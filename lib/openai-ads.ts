/**
 * ChatGPT Ads measurement (OpenAI Pixel). Loads only for visitors who arrive from a ChatGPT ad
 * (utm_source=chatgpt_ads on the ad link, or OpenAI's own oppref click reference), so nobody else
 * downloads it. Sends one event: lead_created, when the visitor opens WhatsApp, emails or calls.
 * We pass it no names, emails, phone numbers or messages, but OpenAI's "automatic advanced matching"
 * (cannot be switched off for our account) hashes contact details typed into forms on these visits.
 * Docs: https://developers.openai.com/ads/measurement-pixel
 */
import { CONSENT_ACCEPTED, CONSENT_DECLINED, OPENAI_CONSENT_KEY, savedConsent } from "@/lib/consent";

/** Pixel ID from OpenAI Ads Manager > Conversions > Data sources. Empty = switched off. */
export const OPENAI_PIXEL_ID = "V455KpLAgeXucFoXRaUYrJ" as string;

const OPENAI_VISIT_KEY = "pmt_oai";
type Oaiq = ((...args: unknown[]) => void) & { q?: unknown[][] };
const win = () => window as unknown as { oaiq?: Oaiq };

function isChatGptAdVisit(): boolean {
  const p = new URLSearchParams(window.location.search);
  const fromAd = p.get("utm_source") === "chatgpt_ads" || p.has("oppref");
  try {
    if (fromAd) sessionStorage.setItem(OPENAI_VISIT_KEY, "1");
    return fromAd || sessionStorage.getItem(OPENAI_VISIT_KEY) === "1";
  } catch {
    return fromAd;
  }
}

/** Same rule as Google's tags: off in Europe until accepted, on elsewhere until declined. */
function allowed(): boolean {
  const choice = savedConsent();
  if (choice === CONSENT_DECLINED) return false;
  try {
    // Set only by the banner text that names OpenAI, so an older "accept" does not count here.
    if (choice === CONSENT_ACCEPTED && localStorage.getItem(OPENAI_CONSENT_KEY) === "1") return true;
  } catch {
    /* storage blocked */
  }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/";
  return !/^(Europe|Arctic)\/|^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|^Asia\/(Nicosia|Famagusta)/.test(zone);
}

export function startOpenAiPixel() {
  const w = win();
  if (!OPENAI_PIXEL_ID || w.oaiq || !isChatGptAdVisit()) return;
  const queue: Oaiq = (...args) => {
    (queue.q = queue.q || []).push(args);
  };
  w.oaiq = queue;
  queue("consent", allowed());
  queue("init", { pixelId: OPENAI_PIXEL_ID });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
  document.head.appendChild(s);
}

export function setOpenAiConsent(granted: boolean) {
  win().oaiq?.("consent", granted);
}

export function trackOpenAiLead() {
  win().oaiq?.("measure", "lead_created", { type: "customer_action" });
}
