import { SITE_NAME, whatsappUrl } from "@/lib/site";
import { EUR_RATE } from "@/lib/pricing";
import { getLangFromPathname } from "@/lib/i18n";
import { AUTO_TEXTS, fill, greetingName } from "../auto-texts";
import { QUOTE_TEXTS } from "../quote-texts";
import { num } from "./escape";
import { letter, type LetterBlock } from "./plain-letter";

export type QuoteLeadData = {
  name: string;
  email: string;
  marketingConsent: boolean;
  consentText: string | null;
  createdAt: string;
  quote?: {
    trip?: string;
    route?: string;
    km?: number;
    travellers?: number;
    vehicle?: string;
    comfort?: string;
    when?: string;
    priceEUR?: number;
    /** Fee on top of the price, e.g. "+ 500 MAD delivery" for a rental car. */
    extra?: string;
  } | null;
  source?: string;
  /** Page the request was sent from, e.g. /transfers/marrakech-to-essaouira (team email only). */
  page?: string;
  /** Visit started from a Google ad (team email only, never shown to the customer). */
  fromAd?: boolean;
  /** Phone / WhatsApp number left in the booking popup (optional). */
  phone?: string;
  /** Free-text trip details from the booking popup (optional). */
  message?: string;
};

/**
 * The email a visitor gets right after using a form on the site, in the language of the page they used.
 * Without a price it only confirms the request: it never shows "€0". Rental cars come without a driver,
 * so they never get the driver, fuel or free-waiting promises. The price stays out of the subject and
 * the layout is a plain letter, so Gmail doesn't treat it as advertising (see plain-letter.ts).
 */
export function quoteEmail(lead: QuoteLeadData): { subject: string; html: string; text: string } {
  const lang = getLangFromPathname(lead.page || "/");
  const t = AUTO_TEXTS[lang];
  const x = QUOTE_TEXTS[lang];
  const q = lead.quote || {};
  const rental = /rental/.test(lead.source || "");
  const price = num(q.priceEUR);
  const mad = Math.round(price * (EUR_RATE || 11)).toLocaleString("en-US");
  const route = String(q.route || "").replace(/[\r\n]+/g, " ").trim();
  const v = { name: greetingName(lead.name), route, price };
  const travellers = Math.floor(num(q.travellers));

  const facts = [
    [x.fixedPrice, price ? `€${price} (≈ ${mad} MAD)${q.extra ? ` ${q.extra}` : ""}` : ""],
    [x.vehicle, q.vehicle],
    [x.passengers, travellers ? String(travellers) : ""],
    [x.distance, num(q.km) ? `${num(q.km)} km` : ""],
    [x.date, q.when],
  ].filter(([, value]) => value) as [string, string][];

  const blocks: LetterBlock[] = [
    fill(t.hello, v),
    !price ? t.replyNoPrice : rental ? x.introRental : x.intro,
    ...(route || facts.length ? [{ title: route || x.request, rows: facts }] : []),
    ...(price && !rental ? [price < 500 ? `${t.included} ${x.pay}` : t.included] : []),
    ...(rental ? [] : [{ title: t.perksTitle, items: t.perks }, t.custom]),
    t.whatsapp,
  ];
  return {
    subject: route ? fill(price ? x.subject : x.subjectNoPrice, v) : `${x.request}: ${SITE_NAME}`,
    ...letter(
      lang,
      blocks,
      { label: x.button, href: whatsappUrl(fill(price && route ? t.waRemind : t.waGeneral, v)) },
      [x.why, ...(lead.marketingConsent ? [x.optedIn] : [])].join(" "),
    ),
  };
}
