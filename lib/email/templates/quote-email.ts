import { SITE_NAME, SITE_URL, WHATSAPP_NUMBER, whatsappUrl } from "@/lib/site";
import { EUR_RATE } from "@/lib/pricing";
import { LANGUAGES, getLangFromPathname } from "@/lib/i18n";
import { AUTO_TEXTS, fill, greetingName } from "../auto-texts";
import { QUOTE_TEXTS } from "../quote-texts";
import { esc, num } from "./escape";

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
 * so they never get the driver, fuel or free-waiting promises.
 */
export function quoteEmail(lead: QuoteLeadData): { subject: string; html: string; text: string } {
  const lang = getLangFromPathname(lead.page || "/");
  const { dir } = LANGUAGES[lang];
  const [start, end] = dir === "rtl" ? ["right", "left"] : ["left", "right"];
  const t = AUTO_TEXTS[lang];
  const x = QUOTE_TEXTS[lang];
  const q = lead.quote || {};
  const rental = /rental/.test(lead.source || "");
  const price = num(q.priceEUR);
  const mad = Math.round(price * (EUR_RATE || 11)).toLocaleString("en-US");
  const route = String(q.route || "").replace(/[\r\n]+/g, " ").trim();
  const v = { name: greetingName(lead.name), route, price };

  const intro = !price
    ? [t.replyNoPrice]
    : rental
      ? [x.introRental]
      : [x.intro, t.included, ...(price < 500 ? [x.pay] : [])];
  const travellers = Math.floor(num(q.travellers));
  const facts = [
    [x.vehicle, q.vehicle],
    [x.passengers, travellers || ""],
    [x.distance, num(q.km) ? `${num(q.km)} km` : ""],
    [x.date, q.when],
  ].filter(([, value]) => value) as [string, string | number][];
  const href = whatsappUrl(fill(price && route ? t.waRemind : t.waGeneral, v));
  const heading = route || x.request;
  const footer = [x.why, ...(lead.marketingConsent ? [x.optedIn] : [])];
  const subject = route
    ? `${fill(price ? x.subject : x.subjectNoPrice, v)}${price ? ` (€${price})` : ""}`
    : `${x.request}: ${SITE_NAME}`;

  const p = 'style="margin:0 0 12px;font-size:16px;line-height:1.6;color:#d6d6d6;"';
  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light dark">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0b0b0b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color:#0b0b0b;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" dir="${dir}" width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#141414;border:1px solid #28241f;border-radius:14px;text-align:${start};">
<tr><td style="padding:28px 24px 20px;text-align:center;border-bottom:1px solid #2a241c;">
${rental ? "" : `<div style="font-size:13px;color:#d6b67e;margin-bottom:6px;">${esc(x.tagline)}</div>`}
<div style="font-size:24px;font-weight:700;line-height:1.25;color:#d6b67e;">${SITE_NAME}</div>
</td></tr>
<tr><td style="padding:28px 24px 8px;">
<p ${p}>${esc(fill(t.hello, v))}</p>
${intro.map((line) => `<p ${p}>${esc(line)}</p>`).join("\n")}
</td></tr>
<tr><td style="padding:8px 24px 24px;">
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color:#1a1a1a;border:1px solid #332d24;border-radius:10px;">
<tr><td colspan="2" style="padding:18px 20px;font-size:20px;font-weight:700;line-height:1.3;color:#d6b67e;border-bottom:1px solid #332d24;text-align:${start};">${esc(heading)}</td></tr>
${facts
  .map(
    ([label, value]) =>
      `<tr><td style="padding:12px 20px;font-size:14px;color:#a5a5a5;text-align:${start};">${esc(label)}</td><td style="padding:12px 20px;font-size:15px;color:#ffffff;text-align:${end};">${esc(value)}</td></tr>`,
  )
  .join("\n")}
${
  price
    ? `<tr><td colspan="2" style="padding:22px 20px;text-align:center;border-top:1px solid #332d24;">
<div style="font-size:14px;font-weight:600;color:#d6b67e;margin-bottom:6px;">${esc(x.fixedPrice)}</div>
<div dir="ltr" style="font-size:42px;font-weight:700;line-height:1;color:#d6b67e;">€${price}</div>
<div dir="ltr" style="font-size:14px;color:#c4b091;margin-top:8px;">≈ ${mad} MAD</div>${q.extra ? `
<div style="font-size:16px;font-weight:600;color:#ffffff;margin-top:8px;">${esc(q.extra)}</div>` : ""}
</td></tr>`
    : ""
}
</table>
</td></tr>
${
  rental
    ? ""
    : `<tr><td style="padding:0 24px 12px;">
<p style="margin:0 0 6px;font-size:16px;font-weight:700;color:#d6b67e;">${esc(t.perksTitle)}</p>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:0 0 16px;">${t.perks
        .map(
          (item) =>
            `<tr><td style="width:24px;padding:4px 0;vertical-align:top;font-size:15px;line-height:1.5;color:#d6b67e;text-align:${start};">✓</td><td style="padding:4px 0;font-size:15px;line-height:1.5;color:#d6d6d6;text-align:${start};">${esc(item)}</td></tr>`,
        )
        .join("")}</table>
<p ${p}>${esc(t.custom)}</p>
</td></tr>`
}
<tr><td style="padding:8px 24px 28px;text-align:center;">
<a href="${esc(href)}" style="display:block;background-color:#d6b67e;color:#000000;padding:16px 20px;font-size:16px;font-weight:700;text-decoration:none;border-radius:8px;text-align:center;">${esc(x.button)}</a>
<p style="margin:14px 0 0;font-size:14px;line-height:1.5;color:#a5a5a5;">${esc(t.whatsapp)}</p>
</td></tr>
<tr><td style="padding:20px 24px;border-top:1px solid #28241f;text-align:center;font-size:13px;line-height:1.6;color:#9c9c9c;">
<span dir="ltr">WhatsApp: +${WHATSAPP_NUMBER}</span> · <a href="${SITE_URL}" style="color:#c4b091;">privatemoroccotransfers.com</a><br>
${footer.map(esc).join("<br>")}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    fill(t.hello, v),
    intro.join("\n"),
    [heading, ...facts.map(([label, value]) => `${label}: ${value}`), ...(price ? [`${x.fixedPrice}: €${price} (≈ ${mad} MAD)${q.extra ? ` ${q.extra}` : ""}`] : [])].join("\n"),
    ...(rental ? [] : [[t.perksTitle, ...t.perks.map((item) => `- ${item}`)].join("\n"), t.custom]),
    `${x.button}: ${href}`,
    t.whatsapp,
    `${SITE_NAME}\nWhatsApp: +${WHATSAPP_NUMBER}\n${SITE_URL}`,
    footer.join("\n"),
  ].join("\n\n");

  return { subject, html, text };
}
