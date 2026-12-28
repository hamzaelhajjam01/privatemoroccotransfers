/**
 * Cookie choice + Google Consent Mode v2.
 * The banner (components/CookieBanner.tsx) saves the choice; the "google-tags" script in
 * components/SiteShell.tsx reads it on every page load, before any Google tag runs.
 */
export const CONSENT_KEY = "mpd_cookie";
/** "accepted" (without -v2) was given to the old text, which did not mention Google: those visitors are asked again. */
export const CONSENT_ACCEPTED = "accepted-v2";
export const CONSENT_DECLINED = "declined";
/** Set when the visitor accepted the banner text that also names OpenAI (see lib/openai-ads.ts). */
export const OPENAI_CONSENT_KEY = "pmt_oai_ok";
export type ConsentChoice = typeof CONSENT_ACCEPTED | typeof CONSENT_DECLINED;

/** Set for one tab when the visitor came from a Google ad (see isAdVisit in lib/site.ts). */
export const AD_VISIT_KEY = "pmt_ad";

/** EU/EEA + UK + Switzerland: Google cookies stay off until the visitor accepts. */
export const CONSENT_REQUIRED_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", // EU
  "IS", "LI", "NO", // EEA
  "GB", "CH",
];

type ConsentValue = "granted" | "denied";
export function consentState(value: ConsentValue) {
  return { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value };
}

/** The visitor's current choice, or null if they have not answered the current banner text yet. */
export function savedConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === CONSENT_ACCEPTED || v === CONSENT_DECLINED ? v : null;
  } catch {
    return null;
  }
}

/** Deletes Google's cookies (_ga…, _gcl…) and its _gcl… copies in browser storage, plus our own ad-visit flag. */
export function clearGoogleCookies() {
  const domains = ["", `;domain=${location.hostname}`, ";domain=.privatemoroccotransfers.com"];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!/^_(ga|gcl)/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d}`;
  }
  try {
    sessionStorage.removeItem(AD_VISIT_KEY);
    for (const key of Object.keys(localStorage)) if (key.startsWith("_gcl")) localStorage.removeItem(key);
  } catch {
    /* storage blocked: nothing saved there */
  }
}

/** Saves the choice and tells Google about it straight away. */
export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
    if (choice === CONSENT_ACCEPTED) localStorage.setItem(OPENAI_CONSENT_KEY, "1");
    else localStorage.removeItem(OPENAI_CONSENT_KEY);
  } catch {
    /* storage blocked: the choice still counts for this page */
  }
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", consentState(choice === CONSENT_ACCEPTED ? "granted" : "denied"));
  if (choice === CONSENT_DECLINED) clearGoogleCookies();
}
