import { createHmac, timingSafeEqual } from "node:crypto";
import type { Resend } from "resend";
import { getLangFromPathname, type LanguageCode } from "@/lib/i18n";
import { SITE_URL, SUPPORT_EMAIL, whatsappUrl } from "@/lib/site";
import { AUTO_TEXTS, fill, greetingName } from "./auto-texts";
import { letter } from "./templates/plain-letter";
import type { QuoteLeadData } from "./templates/quote-email";

/**
 * One reminder, 24 hours after a website quote. Resend holds the email until then, so there is
 * no database or cron job. It is cancelled when the client writes to us (lib/inbox) or when we
 * press the button in the lead alert (app/api/follow-up).
 */
const DELAY_MS = 24 * 3600_000;

/** Language the visitor used on the site, from the page the request was sent from (/fr/…). */
export const leadLang = (lead: QuoteLeadData): LanguageCode => getLangFromPathname(lead.page || "/");

/**
 * False when there is no price, for car rental (the reminder promises a driver, fuel and tolls),
 * and when the trip starts too soon for a reminder tomorrow to make sense.
 */
export function wantsFollowUp(lead: QuoteLeadData, now = Date.now()): boolean {
  if (!lead.quote?.route || !lead.quote.priceEUR || /rental/i.test(lead.source || "")) return false;
  const day = /^\d{4}-\d{2}-\d{2}/.exec(lead.quote.when || "")?.[0];
  return !day || Date.parse(day) - now >= 2 * 24 * 3600_000;
}

export function followUpEmail(lead: QuoteLeadData) {
  const lang = leadLang(lead);
  const t = AUTO_TEXTS[lang];
  const v = { name: greetingName(lead.name), route: lead.quote?.route || "", price: lead.quote?.priceEUR || 0 };
  return {
    subject: fill(t.remindSubject, v),
    ...letter(
      lang,
      [fill(t.hello, v), fill(t.remindIntro, v), fill(t.remindPrice, v), { title: t.perksTitle, items: t.perks }, t.custom, t.remindBook],
      { label: t.button, href: whatsappUrl(fill(t.waRemind, v)) },
      t.remindLast,
    ),
  };
}

export async function scheduleFollowUp(resend: Resend, from: string, lead: QuoteLeadData): Promise<string | undefined> {
  if (!wantsFollowUp(lead)) return undefined;
  // A new quote replaces the reminder for the previous one.
  await cancelFollowUps(resend, lead.email);
  const { data, error } = await resend.emails.send({
    from,
    to: [lead.email],
    replyTo: SUPPORT_EMAIL,
    scheduledAt: new Date(Date.now() + DELAY_MS).toISOString(),
    ...followUpEmail(lead),
  });
  if (error) throw new Error(`${error.name}: ${error.message}`);
  return data?.id;
}

/** Cancels every reminder still waiting for this address. Reminders are the only emails we schedule. */
export async function cancelFollowUps(resend: Resend, email: string): Promise<number> {
  const { data, error } = await resend.emails.list({ limit: 100 });
  if (error) {
    console.warn("[follow-up] Could not list scheduled emails:", error.message);
    return 0;
  }
  let cancelled = 0;
  for (const e of data?.data || []) {
    if (e.last_event !== "scheduled" || !e.to.some((x) => x.toLowerCase() === email.toLowerCase())) continue;
    const r = await resend.emails.cancel(e.id);
    if (r.error) console.warn("[follow-up] Could not cancel:", r.error.message);
    else cancelled++;
  }
  return cancelled;
}

const sign = (id: string) =>
  createHmac("sha256", process.env.RESEND_API_KEY || "").update(`pmt-follow-up:${id}`).digest("base64url");

/** Link in the lead alert that opens the "don't send the reminder" page. */
export const cancelLink = (id: string) => `${SITE_URL}/api/follow-up?id=${encodeURIComponent(id)}&sig=${sign(id)}`;

export function validCancel(id: string, sig: string): boolean {
  if (!process.env.RESEND_API_KEY || !id || !sig) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(id));
  return a.length === b.length && timingSafeEqual(a, b);
}
