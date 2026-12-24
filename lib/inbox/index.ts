import { open } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Resend } from "resend";
import { SUPPORT_EMAIL, whatsappUrl } from "@/lib/site";
import { AUTO_TEXTS, fill, greetingName } from "@/lib/email/auto-texts";
import { cancelFollowUps } from "@/lib/email/follow-up";
import { letter, type LetterBlock } from "@/lib/email/templates/plain-letter";
import { placeName, readEnquiry, type Reading } from "./understand";

/**
 * Automatic first reply to new enquiries in the contact@ mailbox (Hostinger Mail API).
 * Hostinger calls app/api/inbox when an email arrives; we then look at the mailbox ourselves
 * and never trust the content of that call.
 *
 * AUTO_REPLY_MODE: "send" sends the reply, "draft" only saves it in Drafts, anything else = off.
 */
const API = "https://api.mail.hostinger.com/api/v1";
const FLAG = "$pmtauto"; // marks an email we've already answered, so it is never answered twice
const MAX_AGE_MS = 2 * 3600_000; // older mail is left alone, e.g. when this is first switched on
const MAX_PER_DAY = 40;

type Address = { name: string; address: string };
type Message = {
  uid: number;
  date: string;
  flags: string[];
  subject: string | null;
  from: Address | null;
  inReplyTo: string | null;
  size: number;
};

export type AutoReplyMode = "send" | "draft" | "off";
export const autoReplyMode = (): AutoReplyMode => {
  const m = (process.env.AUTO_REPLY_MODE || "").trim().toLowerCase();
  return m === "send" || m === "draft" ? m : "off";
};

async function api(path: string, init: { method?: string; body?: unknown } = {}): Promise<Response> {
  const res = await fetch(`${API}${path}`, {
    method: init.method || "GET",
    headers: {
      Authorization: `Bearer ${process.env.HOSTINGER_MAIL_TOKEN}`,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    signal: AbortSignal.timeout(20_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Mail API ${init.method || "GET"} ${path.split("?")[0]}: ${res.status}`);
  return res;
}
const json = async <T>(path: string, init?: { method?: string; body?: unknown }) => ((await (await api(path, init)).json()) as { data: T }).data;

const domainOf = (address: string) => address.split("@")[1] || "";
const OWN_DOMAIN = domainOf(SUPPORT_EMAIL);

/** Machines, platforms and our own addresses. */
export function isAutomatedSender(address: string): boolean {
  const a = address.toLowerCase();
  return (
    domainOf(a).endsWith(OWN_DOMAIN) ||
    /^(no-?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?|alerts?|newsletter|news|support|billing|abuse|noc)\b/.test(a) ||
    /no-?reply|donotreply/.test(a) ||
    /(^|[.@])(google|youtube|facebook|facebookmail|instagram|tiktok|linkedin|tripadvisor|viator|getyourguide|booking|airbnb|expedia|hostinger|resend|paypal|stripe|trustpilot|semrush|mailchimp)\.[a-z.]+$/.test(a)
  );
}

/** Headers that show a mailing list, another robot, a forged sender or a different reply address. */
export function headerProblem(source: string, from: string): string | undefined {
  const head = source.split(/\r?\n\r?\n/)[0].replace(/\r?\n[ \t]+/g, " ");
  const get = (name: string) => new RegExp(`^${name}:\\s*(.+)$`, "im").exec(head)?.[1]?.trim();
  const auto = get("Auto-Submitted");
  if (auto && !/^no\b/i.test(auto)) return "automatic email";
  if (get("List-Unsubscribe") || get("List-Id")) return "mailing list";
  if (/bulk|junk|list|auto_reply/i.test(get("Precedence") || "") || get("X-Auto-Response-Suppress") === "All" || get("X-Autoreply")) return "automatic email";
  if (/dmarc=fail/i.test(head.match(/^Authentication-Results:.*$/gim)?.join(" ") || "")) return "sender not verified";
  const replyTo = get("Reply-To");
  if (replyTo && !replyTo.toLowerCase().includes(from.toLowerCase())) return "different reply address";
  return undefined;
}

export function buildReply(reading: Extract<Reading, { reply: true }>, senderName: string | undefined, subject: string | null) {
  const { lang, route, rental } = reading;
  const t = AUTO_TEXTS[lang];
  const v = {
    name: greetingName(senderName),
    from: route ? placeName(route.from, lang) : "",
    to: route ? placeName(route.to, lang) : "",
  };
  const blocks: LetterBlock[] = [fill(t.hello, v)];
  if (route) {
    blocks.push(
      fill(t.replyPrice, v),
      {
        rows: [
          [t.sedan, `€${route.price_sedan}`],
          [t.van, `€${route.price_van}`],
          [t.minibus, `€${route.price_minibus}`],
        ],
      },
      `${t.included} ${t.returnTrip}`,
    );
  } else {
    blocks.push(t.replyNoPrice);
  }
  // The benefits belong to trips with a driver; a rental car comes without one.
  if (!rental) blocks.push({ title: t.perksTitle, items: t.perks }, t.custom);
  blocks.push(t.needed, t.whatsapp);
  const s = (subject || "").replace(/[\r\n]+/g, " ").trim().slice(0, 200);
  return {
    subject: /^re:/i.test(s) ? s : `Re: ${s || "Private Morocco Transfers"}`,
    ...letter(lang, blocks, { label: t.button, href: whatsappUrl(fill(route ? t.waReply : t.waGeneral, v)) }, t.auto),
  };
}

/**
 * The host runs the site as two processes side by side. Creating this file succeeds in only one
 * of them, so an email that both are looking at is still answered once.
 */
async function claim(uid: number): Promise<boolean> {
  try {
    await (await open(join(tmpdir(), `pmt-inbox-${uid}`), "wx")).close();
    return true;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "EEXIST") return false;
    throw err;
  }
}

// In-memory only: the flag on the message is what really prevents a second reply.
const looked = new Set<number>();
let sentToday: number[] = [];

async function handle(box: string, m: Message, mode: "send" | "draft"): Promise<string> {
  const from = m.from?.address?.trim().toLowerCase();
  if (!from || isAutomatedSender(from)) return "automated or own sender";

  // The client is talking to us: the quote reminder isn't needed any more.
  if (mode === "send" && process.env.RESEND_API_KEY) {
    await cancelFollowUps(new Resend(process.env.RESEND_API_KEY), from).catch((e) => console.warn("[inbox] Reminder not cancelled:", e));
  }

  if (m.inReplyTo || /^\s*(re|aw|sv|fwd?|tr|wg|rif|antw)\s*:/i.test(m.subject || "")) return "part of a conversation";
  if (m.flags.some((f) => f.toLowerCase() === FLAG || f === "\\Answered")) return "already answered";
  if (m.size > 15_000_000) return "too large";

  const folder = `/mailboxes/${box}/folders/INBOX/messages`;
  const problem = headerProblem(await (await api(`${folder}/${m.uid}/source`)).text(), from);
  if (problem) return problem;

  const body = await json<{ text: string; html: string }>(`${folder}/${m.uid}/text`);
  const text = body.text?.trim() || (body.html || "").replace(/<(style|script)[\s\S]*?<\/\1>/gi, " ").replace(/<br\s*\/?>|<\/(p|div)>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ");
  const reading = readEnquiry(m.subject || "", text);
  if (!reading.reply) return reading.reason;

  // One automatic reply per person per week.
  const since = new Date(Date.now() - 7 * 24 * 3600_000).toISOString().slice(0, 10);
  const earlier = await json<Message[]>(`${folder}/search?perPage=5`, { method: "POST", body: { from, since, flags: [FLAG] } });
  if (earlier.length) return "already had an automatic reply this week";

  const now = Date.now();
  sentToday = sentToday.filter((t) => now - t < 24 * 3600_000);
  if (sentToday.length >= MAX_PER_DAY) return "daily limit reached";

  if (!(await claim(m.uid))) return "handled by the other process";

  // Mark first, then answer: if marking fails we stay silent rather than risk answering twice.
  const marked = await json<Message>(`${folder}/${m.uid}`, { method: "PATCH", body: { addFlags: [FLAG] } });
  if (!marked.flags.some((f) => f.toLowerCase() === FLAG)) return "could not mark the email";

  sentToday.push(now);
  await api(`/mailboxes/${box}/${mode === "send" ? "send" : "drafts"}`, {
    method: "POST",
    body: {
      to: [from],
      displayName: "Private Morocco Transfers",
      ...buildReply(reading, m.from?.name, m.subject),
      inReplyTo: { uid: m.uid, folder: "INBOX" },
    },
  });
  return `${mode === "send" ? "answered" : "draft saved"} (${reading.lang}, ${reading.route?.slug || "no price"})`;
}

async function checkInbox(): Promise<void> {
  const mode = autoReplyMode();
  if (mode === "off" || !process.env.HOSTINGER_MAIL_TOKEN) return;
  const me = await json<{ mailboxes: { resourceId: string; address: string }[] }>("/me");
  const box = me.mailboxes.find((b) => b.address.toLowerCase() === SUPPORT_EMAIL)?.resourceId;
  if (!box) throw new Error(`The mail token has no access to ${SUPPORT_EMAIL}`);

  const since = new Date(Date.now() - 24 * 3600_000).toISOString().slice(0, 10);
  const recent = await json<Message[]>(`/mailboxes/${box}/folders/INBOX/messages/search?perPage=25&sort=-uid`, { method: "POST", body: { since } });
  for (const m of recent.reverse()) {
    if (looked.has(m.uid) || Date.now() - Date.parse(m.date) > MAX_AGE_MS) continue;
    looked.add(m.uid);
    try {
      // The log never contains the sender or the text.
      console.log(`[inbox] #${m.uid}: ${await handle(box, m, mode)}`);
    } catch (err) {
      console.error(`[inbox] #${m.uid} failed:`, (err as Error).message);
    }
  }
  if (looked.size > 2000) looked.clear();
}

let running: Promise<void> | null = null;
let again = false;

/** Checks the mailbox; calls that arrive during a check lead to one more check afterwards. */
export function processInbox(): Promise<void> {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    try {
      do {
        again = false;
        await checkInbox();
      } while (again);
    } catch (err) {
      console.error("[inbox] Check failed:", (err as Error).message);
    } finally {
      running = null;
    }
  })();
  return running;
}
