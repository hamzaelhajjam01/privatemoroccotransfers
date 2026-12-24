import { SITE_URL, SITE_NAME, WHATSAPP_NUMBER } from "@/lib/site";
import { LANGUAGES, type LanguageCode } from "@/lib/i18n";
import { esc } from "./escape";

export type LetterBlock = string | { rows: [label: string, value: string][] } | { title: string; items: string[] };

/** A short, personal-looking email: paragraphs, an optional price list and one WhatsApp button. */
export function letter(lang: LanguageCode, blocks: LetterBlock[], button: { label: string; href: string }, small: string) {
  const dir = LANGUAGES[lang].dir;
  const align = dir === "rtl" ? "right" : "left";
  const p = 'style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#1f1f1f;"';
  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:24px 16px;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<div dir="${dir}" style="max-width:560px;margin:0 auto;text-align:${align};">
${blocks
  .map((b) =>
    typeof b === "string"
      ? `<p ${p}>${esc(b)}</p>`
      : "items" in b
      ? `<p style="margin:0 0 6px;font-size:16px;line-height:1.6;font-weight:700;color:#1f1f1f;">${esc(b.title)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:0 0 16px;">${b.items
          .map(
            (item) =>
              `<tr><td style="width:24px;padding:4px 0;vertical-align:top;font-size:16px;line-height:1.5;color:#7a5c23;text-align:${align};">✓</td><td style="padding:4px 0;font-size:16px;line-height:1.5;color:#1f1f1f;text-align:${align};">${esc(item)}</td></tr>`,
          )
          .join("")}</table>`
      : `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:0 0 16px;">${b.rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:10px 0;border-bottom:1px solid #e6e0d6;font-size:16px;color:#1f1f1f;text-align:${align};">${esc(label)}</td><td style="padding:10px 0;border-bottom:1px solid #e6e0d6;font-size:16px;font-weight:700;color:#1f1f1f;white-space:nowrap;text-align:${dir === "rtl" ? "left" : "right"};">${esc(value)}</td></tr>`,
          )
          .join("")}</table>`,
  )
  .join("\n")}
<p style="margin:24px 0;"><a href="${esc(button.href)}" style="display:inline-block;background:#d6b67e;color:#000000;padding:14px 22px;font-size:16px;font-weight:700;text-decoration:none;border-radius:4px;">${esc(button.label)}</a></p>
<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#666666;">${esc(small)}</p>
<p style="margin:0;font-size:14px;line-height:1.6;color:#1f1f1f;"><strong>${SITE_NAME}</strong><br><span dir="ltr">WhatsApp: +${WHATSAPP_NUMBER}</span><br><a href="${SITE_URL}" style="color:#7a5c23;">privatemoroccotransfers.com</a></p>
</div>
</body>
</html>`;
  const text = [
    ...blocks.map((b) => (typeof b === "string" ? b : "items" in b ? [b.title, ...b.items.map((i) => `- ${i}`)].join("\n") : b.rows.map(([l, v]) => `- ${l}: ${v}`).join("\n"))),
    `${button.label}: ${button.href}`,
    small,
    `${SITE_NAME}\nWhatsApp: +${WHATSAPP_NUMBER}\n${SITE_URL}`,
  ].join("\n\n");
  return { html, text };
}
