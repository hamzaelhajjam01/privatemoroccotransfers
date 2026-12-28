import { AD_VISIT_KEY, CONSENT_DECLINED, savedConsent } from "./consent";
import { trackOpenAiLead } from "./openai-ads";

/** Site-wide settings. Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (digits only, with country code). */
export const SITE_NAME = "Private Morocco Transfers";
export const SITE_URL = "https://www.privatemoroccotransfers.com";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "212760426269";
export const SUPPORT_EMAIL = "contact@privatemoroccotransfers.com";

/** Google Business Profile (Maps) — the real profile, used for schema sameAs and the review CTA. */
export const GBP_URL = "https://maps.google.com/?cid=4065053668334298253";
export const GBP_REVIEW_URL = "https://g.page/r/CY3k9hXG-Gk4EBI/review";
export const FACEBOOK_URL = "https://www.facebook.com/share/1JUugeGTxW/";
export const INSTAGRAM_URL = "https://www.instagram.com/privatemoroccotransfers/";
export const TIKTOK_URL = "https://www.tiktok.com/@privatemoroccoexpedition";
/** Public social/profile links for JSON-LD sameAs: tells Google these profiles are the same business. */
export const SOCIAL_LINKS: string[] = [GBP_URL, INSTAGRAM_URL, FACEBOOK_URL, TIKTOK_URL];

export const SEO_LANGS = ["fr", "es", "it", "de", "ar", "pt", "nl"] as const;
export type SeoLang = "en" | (typeof SEO_LANGS)[number];

/** Builds symmetric 8-locale canonical + hreflang alternates for a route path (e.g. "/faq" or "/transfers/slug"). */
export function buildMultilingualAlternates(enPath: string, currentLang: SeoLang = "en") {
  const clean = enPath.startsWith("/") ? enPath : `/${enPath}`;
  const isRoot = clean === "/";
  const suffix = isRoot ? "" : clean;
  const enUrl = isRoot ? SITE_URL : `${SITE_URL}${clean}`;
  const languages: Record<string, string> = {
    en: enUrl,
    "x-default": enUrl,
  };
  for (const l of SEO_LANGS) {
    languages[l] = `${SITE_URL}/${l}${suffix}`;
  }
  const canonical = currentLang === "en" ? enUrl : `${SITE_URL}/${currentLang}${suffix}`;
  return { canonical, languages };
}

const TITLE_PREFIX: Record<string, string> = {
  en: "Transfer",
  fr: "Transfert",
  es: "Traslado",
  it: "Transfer",
  de: "Transfer",
  ar: "توصيل",
  pt: "Transfer",
  nl: "Transfer",
};

// Per-language "to" connector. Keeps each language's route titles in its own
// words (no English "to" in a German title) and makes titles distinct across
// languages, so the same route no longer shares one title in 5 languages.
const TITLE_CONNECTOR: Record<string, string> = {
  en: "to",
  fr: "vers",
  es: "a",
  it: "a",
  de: "nach",
  pt: "para",
  nl: "naar",
  ar: "←",
};

function compactPlace(name: string): string {
  return name.replace(/\s*\([^)]*\)/g, "").trim();
}

const TITLE_PRICE_TAG: Record<string, (p: number) => string> = {
  en: (p) => `€${p}`,
  fr: (p) => `€${p}`,
  es: (p) => `€${p}`,
  it: (p) => `€${p}`,
  de: (p) => `€${p}`,
  pt: (p) => `€${p}`,
  nl: (p) => `€${p}`,
  ar: (p) => `€${p}`,
};

export function formatTitlePriceTag(priceEur: number, lang: string = "en"): string {
  return (TITLE_PRICE_TAG[lang] || TITLE_PRICE_TAG.en)(priceEur);
}

/**
 * Route meta title. English and French put "taxi" next to "transfer" because
 * Search Console shows people search both words for the same route
 * ("taxi marrakech to agadir", "transfer marrakech to agadir").
 * Candidates are tried longest first and the first one that fits Google's
 * ~60-char display cap is used. No brand suffix on route pages.
 */
export function buildRouteMetaTitle(from: string, to: string, priceEur: number, lang: string = "en"): string {
  const f = compactPlace(from);
  const t = compactPlace(to);
  const pTag = formatTitlePriceTag(priceEur, lang);
  let candidates: string[];
  if (lang === "en") {
    candidates = [
      `${from} to ${to} Taxi & Private Transfer ${pTag}`,
      `${f} to ${t} Taxi & Private Transfer ${pTag}`,
      `${f} to ${t} Taxi & Transfer ${pTag}`,
      `${f} to ${t} Transfer ${pTag}`,
    ];
  } else if (lang === "fr") {
    candidates = [
      `Taxi & transfert ${from} vers ${to} ${pTag}`,
      `Taxi & transfert ${f} vers ${t} ${pTag}`,
      `Transfert ${f} vers ${t} ${pTag}`,
    ];
  } else {
    const prefix = TITLE_PREFIX[lang] || "Transfer";
    const conn = TITLE_CONNECTOR[lang] || "to";
    candidates = [`${prefix} ${from} ${conn} ${to} ${pTag}`, `${prefix} ${f} ${conn} ${t} ${pTag}`];
  }
  return candidates.find((c) => c.length <= 60) || candidates[candidates.length - 1];
}

// Per-language route meta description: a lead clause always, plus a tail clause
// only when the whole thing still fits under Google's ~160-char display cap.
const META_LEAD: Record<string, (f: string, t: string, p: number) => string> = {
  en: (f, t, p) => `Private transfer or taxi from ${f} to ${t}: €${p} per vehicle`,
  fr: (f, t, p) => `Taxi et transfert privé ${f} vers ${t} : €${p} par véhicule`,
  es: (f, t, p) => `Traslado privado ${f} a ${t}: €${p} por vehículo`,
  it: (f, t, p) => `Transfer privato ${f} a ${t}: €${p} a veicolo`,
  de: (f, t, p) => `Privater Transfer ${f} nach ${t}: €${p} pro Fahrzeug`,
  ar: (f, t, p) => `توصيل خاص ${f} ← ${t}: €${p} للسيارة`,
  pt: (f, t, p) => `Transfer privado ${f} para ${t}: €${p} por veículo`,
  nl: (f, t, p) => `Privétransfer ${f} naar ${t}: €${p} per voertuig`,
};

const META_TAIL: Record<string, string> = {
  en: "Licensed driver, fuel & tolls included. Book on WhatsApp.",
  fr: "Chauffeur pro, carburant et péages inclus. Réservation WhatsApp.",
  es: "Conductor profesional, combustible y peajes incluidos. Reserva por WhatsApp.",
  it: "Autista professionale, carburante e pedaggi inclusi. Prenota su WhatsApp.",
  de: "Lizenzierter Fahrer, Kraftstoff und Maut inklusive. Buchung per WhatsApp.",
  ar: "سائق محترف، الوقود ورسوم الطريق مشمولة. الحجز عبر واتساب.",
  pt: "Motorista profissional, combustível e portagens incluídos. Reserve no WhatsApp.",
  nl: "Ervaren chauffeur, brandstof en tol inbegrepen. Boek via WhatsApp.",
};

// Airport routes: the meet-and-greet and van details people search for
// ("vip airport transfer agadir", "mercedes vito airport transfer").
const META_TAIL_AIRPORT: Record<string, string> = {
  en: "Meet & greet, flight tracking, Mercedes Vito vans. Book on WhatsApp.",
  fr: "Accueil à l'arrivée, suivi de vol, vans Mercedes Vito. Résa WhatsApp.",
};

/** Route meta description kept under 160 characters, in the page's own language. */
export function buildRouteMetaDescription(from: string, to: string, priceEur: number, lang: string = "en"): string {
  const lead = (META_LEAD[lang] || META_LEAD.en)(compactPlace(from), compactPlace(to), priceEur);
  const isAirport = /airport|aéroport/i.test(`${from} ${to}`);
  const tails = [
    isAirport ? META_TAIL_AIRPORT[lang] : undefined,
    isAirport && lang === "en" ? "Meet & greet, flight tracking. Book on WhatsApp." : undefined,
    META_TAIL[lang] || META_TAIL.en,
  ].filter(Boolean) as string[];
  for (const tail of tails) {
    const full = `${lead}. ${tail}`;
    if (full.length <= 160) return full;
  }
  return `${lead}.`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Google Ads counts a lead up to 30 days after the ad click. */
const AD_WINDOW_SECONDS = 30 * 24 * 60 * 60;

/** Google's own ad-click cookies (set by the Google tag) show a client who clicked an ad earlier and came back. */
function hasRecentAdClickCookie(): boolean {
  const now = Date.now() / 1000;
  return document.cookie.split(";").some((part) => {
    const time = /^\s*_gcl_(?:aw|gb|ag)=.*?(?:GCL\.|\$i|%24i)(\d{10})(?!\d)/.exec(part)?.[1];
    return !!time && now - Number(time) < AD_WINDOW_SECONDS;
  });
}

/**
 * True when the visitor came from a Google ad: in this visit (Google adds gclid/gbraid/wbraid to the landing URL)
 * or in the last 30 days. We only keep a yes/no flag for this tab; the click ID itself is never stored by us.
 * Visitors who declined cookies: only the current page URL is checked, nothing is saved or read.
 */
export function isAdVisit(): boolean {
  if (typeof window === "undefined") return false;
  const fromAd = /[?&](gclid|gbraid|wbraid)=[^&]/.test(window.location.search);
  if (savedConsent() === CONSENT_DECLINED) return fromAd;
  try {
    if (fromAd) sessionStorage.setItem(AD_VISIT_KEY, "1");
    return fromAd || sessionStorage.getItem(AD_VISIT_KEY) === "1" || hasRecentAdClickCookie();
  } catch {
    return fromAd;
  }
}

/**
 * Short booking reference (PMT-1224-K4QZ) to match a booking to its Google Ads lead.
 * Only clients who came from a Google ad get one; everyone else gets "" and sees no ref.
 */
export function newBookingRef(): string {
  if (!isAdVisit()) return "";
  const d = new Date();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 4; i++) r += chars[Math.floor(Math.random() * chars.length)];
  return `PMT-${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${r}`;
}

export type LeadDetails = {
  route?: string;
  label?: string;
  value?: number;
  currency?: string;
  /** Count it as a Google Ads lead: only for real enquiries (trip date given, email sent, or call). */
  qualified?: boolean;
  /** Booking reference shown in the message (PMT-…, Google ad clients only); sent as transaction_id so leads can be matched to bookings. */
  ref?: string;
};

/** Google Ads account tag and the "PMT lead - WhatsApp or email quote" conversion action. */
export const GOOGLE_ADS_ID = "AW-587649176";
const GOOGLE_ADS_LEAD_CONVERSION = "AW-587649176/_LXOCJrtl74dEJihm5gC";

/** Fires conversion events to GA4 (gtag), Google Ads (gtag) and GTM (dataLayer) */
export function trackWhatsAppLead(details?: LeadDetails) {
  if (typeof window === "undefined") return;

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };

  const payload = {
    event_category: "lead",
    event_label: details?.label || "WhatsApp Booking Inquiry",
    page_location: window.location.href,
    page_path: window.location.pathname,
    route_name: details?.route || window.location.pathname,
    currency: details?.currency || "EUR",
    value: details?.value,
  };

  // 1. Google Analytics 4 standard conversion event
  if (typeof w.gtag === "function") {
    w.gtag("event", "generate_lead", payload);
    w.gtag("event", "whatsapp_click", payload);

    // Google Ads lead conversion: only qualified enquiries (see LeadDetails.qualified).
    // Plain button clicks still reach GA4 above, but they don't teach Google Ads who to target.
    if (details?.qualified && !/copy phone/i.test(payload.event_label)) {
      w.gtag("event", "qualified_lead", payload);
      w.gtag("event", "conversion", {
        send_to: GOOGLE_ADS_LEAD_CONVERSION,
        value: details?.value ?? 1,
        currency: payload.currency,
        ...(details?.ref ? { transaction_id: details.ref } : {}),
      });
    }
  }

  // ChatGPT Ads: every contact counts, with or without a date (visitors from a ChatGPT ad only).
  if (!/copy phone/i.test(payload.event_label)) trackOpenAiLead();

  // 2. Google Tag Manager custom event
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: "whatsapp_lead_generated",
      ...payload,
    });
  }
}

/** Event the booking popup (components/BookingModal.tsx) listens for. */
export const BOOKING_EVENT = "pmt:book";
/** A self-drive rental car, passed by the car rental page's Book buttons so the popup asks rental questions. */
export type RentalInfo = { model: string; colour: string; priceEur: number; minDays: number; deliveryOutsideMad: number };
export type BookingRequest = { message: string; details?: LeadDetails; rental?: RentalInfo };

/**
 * Opens the "How would you like to book?" popup (WhatsApp / email / phone).
 * Pass { direct: true } to skip the popup and go straight to WhatsApp.
 */
export function openWhatsApp(message: string, details?: LeadDetails, opts?: { direct?: boolean; rental?: RentalInfo }) {
  const w = window as unknown as { __pmtBookingReady?: boolean };
  if (!opts?.direct && w.__pmtBookingReady) {
    window.dispatchEvent(new CustomEvent<BookingRequest>(BOOKING_EVENT, { detail: { message, details, rental: opts?.rental } }));
    return;
  }
  trackWhatsAppLead({
    label: message.slice(0, 60),
    ...details,
  });
  window.open(whatsappUrl(message), "_blank", "noopener");
}

/** Phone number for tel: links (same line as WhatsApp). */
export const PHONE_E164 = `+${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = `+${WHATSAPP_NUMBER.slice(0, 3)} ${WHATSAPP_NUMBER.slice(3, 6)} ${WHATSAPP_NUMBER.slice(6, 9)} ${WHATSAPP_NUMBER.slice(9)}`.trim();
