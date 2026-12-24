import { SITE_URL, SITE_NAME, WHATSAPP_NUMBER } from "@/lib/site";
import { LANGUAGES, type LanguageCode } from "@/lib/i18n";
import { esc } from "./escape";

export type LetterBlock = string | { title?: string; rows: [label: string, value: string][] } | { title: string; items: string[] };

/**
 * A short, personal-looking email: paragraphs, "label: value" lines, a list and a WhatsApp link.
 * Keep it plain (no brand colours, button, large price or images): Gmail filed the designed
 * version of the quote email under Promotions, where clients don't see it.
 */
export function letter(lang: LanguageCode, blocks: LetterBlock[], link: { label: string; href: string }, small: string) {
  const dir = LANGUAGES[lang].dir;
  const align = dir === "rtl" ? "right" : "left";
  const title = (s?: string) => (s ? `<strong>${esc(s)}</strong><br>\n` : "");
  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;">
<div dir="${dir}" style="text-align:${align};">
${blocks
  .map((b) =>
    typeof b === "string"
      ? `<p>${esc(b)}</p>`
      : "items" in b
        ? `<p>${title(b.title)}${b.items.map((i) => `- ${esc(i)}`).join("<br>\n")}</p>`
        : `<p>${title(b.title)}${b.rows.map(([l, v]) => `${esc(l)}: <strong dir="auto">${esc(v)}</strong>`).join("<br>\n")}</p>`,
  )
  .join("\n")}
<p><a href="${esc(link.href)}">${esc(link.label)}</a></p>
<p>${SITE_NAME}<br>
<span dir="ltr">WhatsApp: +${WHATSAPP_NUMBER}</span><br>
<a href="${SITE_URL}">privatemoroccotransfers.com</a></p>
<p style="font-size:13px;color:#666666;">${esc(small)}</p>
</div>
</body>
</html>`;
  const text = [
    ...blocks.map((b) =>
      typeof b === "string"
        ? b
        : [...(b.title ? [b.title] : []), ...("items" in b ? b.items.map((i) => `- ${i}`) : b.rows.map(([l, v]) => `${l}: ${v}`))].join("\n"),
    ),
    `${link.label}: ${link.href}`,
    `${SITE_NAME}\nWhatsApp: +${WHATSAPP_NUMBER}\n${SITE_URL}`,
    small,
  ].join("\n\n");
  return { html, text };
}
