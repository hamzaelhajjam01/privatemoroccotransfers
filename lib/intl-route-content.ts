import itCity from "@/content/city-i18n/it.json";
import esCity from "@/content/city-i18n/es.json";
import deCity from "@/content/city-i18n/de.json";
import arCity from "@/content/city-i18n/ar.json";
import ptCity from "@/content/city-i18n/pt.json";
import nlCity from "@/content/city-i18n/nl.json";

import itUi from "@/content/route-ui-i18n/it.json";
import esUi from "@/content/route-ui-i18n/es.json";
import deUi from "@/content/route-ui-i18n/de.json";
import arUi from "@/content/route-ui-i18n/ar.json";
import ptUi from "@/content/route-ui-i18n/pt.json";
import nlUi from "@/content/route-ui-i18n/nl.json";

import { getLocalizedPlace, type LanguageCode } from "./i18n";
import { hasDirectRailLink } from "./rail-network";
import type { LocalizedRouteContent, LocalizedRouteFaq } from "./route-i18n";
import type { RouteDirection } from "./route-copy";

export type IntlLang = "es" | "it" | "de" | "ar" | "pt" | "nl";

export type CityEntry = {
  title: string;
  summary: string;
};

export type FaqTemplateKey =
  | "distance_duration"
  | "price"
  | "rail"
  | "per_vehicle"
  | "included"
  | "stops"
  | "booking_payment";

export type RouteUiDict = {
  breadcrumbHome: string;
  breadcrumbTransfers: string;
  meta: {
    titleLong: string;
    titleMedium: string;
    titleShort: string;
    descCandidates: string[];
  };
  hero: {
    tag: string;
    h1: string;
    sub: string;
    durBadge: string;
    distBadge: string;
    priceBadge: string;
    routeBadge: string;
    insuredBadge: string;
  };
  directAnswer: string;
  pricing: {
    vehicleLabel: string;
    ratesTitle: string;
    flatRateNote: string;
    returnDiscountNote: string;
    perVehicle: string;
    priceBadge: string;
    popularBadge: string;
    fromLabel: string;
    sedanCat: string;
    sedan: string;
    sedanPax: string;
    sedanDesc: string;
    sedanSpecs: string[];
    vanCat: string;
    van: string;
    vanPax: string;
    vanDesc: string;
    vanSpecs: string[];
    minibusCat: string;
    minibus: string;
    minibusPax: string;
    minibusDesc: string;
    minibusSpecs: string[];
    bookSedan: string;
    bookVan: string;
    bookMinibus: string;
    waMsg: string;
    guarantees: Array<{ title: string; desc: string }>;
  };
  journey: {
    highlightsLabel: string;
    highlightsTitle: string;
    overviewLabel: string;
    roadDescTemplate?: string;
    directionCopy: Record<
      RouteDirection,
      {
        sectionLabel: string;
        heading: string;
        introParagraph: string;
        bullets?: string[];
      }
    >;
  };
  howItWorks: {
    label: string;
    title: string;
    steps: Array<{ title: string; desc: string }>;
  };
  comparison: {
    label: string;
    title: string;
    columns: string[];
    rows: {
      private: { name: string; pickup: string; schedule: string; pricing: string; comfort: string };
      coach: { name: string; pickup: string; schedule: string; pricing: string; comfort: string };
      taxi: { name: string; pickup: string; schedule: string; pricing: string; comfort: string };
      train: {
        name: string;
        railAvailable: { pickup: string; schedule: string; pricing: string; comfort: string };
        railUnavailable: { pickup: string; schedule: string; pricing: string; comfort: string };
      };
    };
  };
  cities: {
    label: string;
    heading: string;
    originBadge: string;
    destBadge: string;
  };
  multiDay: {
    label: string;
    title: string;
    body: string;
    cta: string;
  };
  faqs: {
    label: string;
    title: string;
    templates: Array<{
      key: FaqTemplateKey;
      q: string;
      a: string;
      aNoRail?: string;
    }>;
  };
  related: {
    label: string;
    title: string;
    viewAll: string;
    badge: string;
    fixedBadge: string;
    vanSedanTag: string;
    bullets: string[];
    fromLabel: string;
    detailsBtn: string;
  };
  cta: {
    title: string;
    sub: string;
    btn: string;
    all: string;
    stickyFromLabel: string;
    stickyBookLabel: string;
    stickyAriaLabel: string;
  };
  highways: Record<string, string>;
  highlightPatterns: {
    doorToDoor: string;
    smoothHighway: string;
    directToPlace: string;
    fixedRateVehicle: string;
    fixedRateAllTaxes: string;
  };
  highlightTexts: Record<string, string>;
};

const CITY_CATALOGS: Record<IntlLang, Record<string, CityEntry>> = {
  it: itCity,
  es: esCity,
  de: deCity,
  ar: arCity,
  pt: ptCity,
  nl: nlCity,
};

const UI_CATALOGS: Record<IntlLang, RouteUiDict> = {
  it: itUi as RouteUiDict,
  es: esUi as RouteUiDict,
  de: deUi as RouteUiDict,
  ar: arUi as RouteUiDict,
  pt: ptUi as RouteUiDict,
  nl: nlUi as RouteUiDict,
};

const PLACE_TO_CITY_KEY: Record<string, string> = {
  "Agadir": "agadir",
  "Agadir Airport": "agadir-airport",
  "Agafay Desert": "agafay-desert",
  "Ait Ben Haddou": "ait-ben-haddou",
  "Casablanca": "casablanca",
  "Casablanca Airport": "casablanca-airport",
  "Casablanca Airport (CMN)": "casablanca-airport",
  "Chefchaouen": "chefchaouen",
  "Essaouira": "essaouira",
  "Essaouira Airport (ESU)": "essaouira-airport",
  "Fes": "fes",
  "Fes Airport (FEZ)": "fes-airport",
  "Imlil": "imlil",
  "Imsouane": "imsouane",
  "Marrakech": "marrakech",
  "Marrakech Airport": "marrakech-airport",
  "Meknes & Volubilis": "meknes-volubilis",
  "Merzouga (Sahara)": "merzouga",
  "Moulay Bouzerktoune": "moulay-bouzerktoune",
  "Oualidia": "oualidia",
  "Ouarzazate": "ouarzazate",
  "Oukaimeden (ski resort)": "oukaimeden",
  "Ourika Valley": "ourika-valley",
  "Ouzoud Waterfalls": "ouzoud",
  "Palmeraie (Marrakech)": "palmeraie",
  "Paradise Valley": "paradise-valley",
  "Rabat": "rabat",
  "Rabat Airport (RBA)": "rabat-airport",
  "Setti Fatma": "setti-fatma",
  "Sidi Kaouki": "sidi-kaouki",
  "Taghazout": "taghazout",
  "Tangier": "tangier",
  "Tangier Airport (TNG)": "tangier-airport",
  "Tangier Med Port": "tangier-med-port",
};

export function getRouteUiDict(lang: IntlLang): RouteUiDict {
  return UI_CATALOGS[lang] || UI_CATALOGS.es;
}

export function formatDistanceForLang(distanceEn: string, lang: IntlLang): string {
  if (lang !== "ar") return distanceEn;
  const m = distanceEn.trim().match(/^(\d+)\s*km$/i);
  return m ? `${m[1]} كم` : distanceEn.replace(/\bkm\b/gi, "كم");
}

function arabicHoursLabel(hours: number): string {
  if (hours === 1) return "1 ساعة";
  if (hours === 2) return "ساعتان";
  if (hours >= 3 && hours <= 10) return `${hours} ساعات`;
  return `${hours} ساعة`;
}

function arabicMinutesLabel(mins: number): string {
  if (mins === 1) return "1 دقيقة";
  if (mins === 2) return "دقيقتان";
  if (mins >= 3 && mins <= 10) return `${mins} دقائق`;
  return `${mins} دقيقة`;
}

export function formatDurationForLang(durationEn: string, lang: IntlLang): string {
  if (lang !== "ar") return durationEn;
  const clean = durationEn.trim();
  const minMatch = clean.match(/^(\d+)\s*min$/i);
  if (minMatch) {
    return arabicMinutesLabel(Number(minMatch[1]));
  }
  const hmMatch = clean.match(/^(\d+)h(?:(\d{2}))?$/i);
  if (hmMatch) {
    const h = Number(hmMatch[1]);
    const m = hmMatch[2] ? Number(hmMatch[2]) : 0;
    const hStr = arabicHoursLabel(h);
    return m > 0 ? `${hStr} و${arabicMinutesLabel(m)}` : hStr;
  }
  return clean;
}

export function getCityDescription(placeEn: string, lang: IntlLang): CityEntry | null {
  const key = PLACE_TO_CITY_KEY[placeEn.trim()];
  if (!key) return null;
  const catalog = CITY_CATALOGS[lang];
  return catalog[key] || null;
}

export function interpolateTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, key: string) => {
    const val = vars[key];
    return val !== undefined ? String(val) : `{${key}}`;
  });
}

export function translateHighway(highwayEn: string | undefined, lang: IntlLang): string {
  const dict = getRouteUiDict(lang);
  if (!highwayEn) {
    return dict.highways["Scenic Moroccan Highway"] || "Scenic Moroccan Highway";
  }
  return dict.highways[highwayEn] || highwayEn;
}

export function translateHighlight(
  rawHighlight: string,
  params: {
    lang: IntlLang;
    distance: string;
    duration: string;
    highway?: string;
    priceSedan: number;
  }
): string {
  const dict = getRouteUiDict(params.lang);
  if (dict.highlightTexts[rawHighlight]) {
    return dict.highlightTexts[rawHighlight];
  }

  // Pattern 1: Door-to-door private transfer between X and Y (dist, ~dur)
  const mDoor = rawHighlight.match(
    /^Door-to-door private transfer between (.+?) and (.+?) \(([^,]+), ~([^)]+)\)$/
  );
  if (mDoor) {
    return interpolateTemplate(dict.highlightPatterns.doorToDoor, {
      from: getLocalizedPlace(mDoor[1], params.lang as LanguageCode),
      to: getLocalizedPlace(mDoor[2], params.lang as LanguageCode),
      distance: mDoor[3],
      duration: mDoor[4],
    });
  }

  // Pattern 2: Smooth toll highway travel on {highway} with optional panoramic or refreshment stops
  const mHwy = rawHighlight.match(
    /^Smooth toll highway travel on (.+?) with optional panoramic or refreshment stops$/
  );
  if (mHwy) {
    return interpolateTemplate(dict.highlightPatterns.smoothHighway, {
      highway: translateHighway(mHwy[1], params.lang),
    });
  }

  // Pattern 3: Direct door-to-door private service to your hotel, riad or residence in {to}
  const mDirect = rawHighlight.match(
    /^Direct door-to-door private service to your hotel, riad or residence in (.+)$/
  );
  if (mDirect) {
    return interpolateTemplate(dict.highlightPatterns.directToPlace, {
      to: getLocalizedPlace(mDirect[1], params.lang as LanguageCode),
    });
  }

  // Pattern 4: Guaranteed fixed rate / Estimated price €X per vehicle with 0% deposit under €500
  const mRate =
    rawHighlight.match(/^Guaranteed fixed rate of €(\d+) per vehicle/) ||
    rawHighlight.match(/^Estimated rate of €(\d+) per vehicle/) ||
    rawHighlight.match(/^Fixed price €(\d+) per vehicle with 0% deposit/) ||
    rawHighlight.match(/^Estimated price €(\d+) per vehicle with 0% deposit/);
  if (mRate) {
    return interpolateTemplate(dict.highlightPatterns.fixedRateVehicle, {
      price: mRate[1],
    });
  }

  // Pattern 5: Estimated/Fixed price €X per vehicle — all taxes, airport parking fees and luggage included
  const mTax =
    rawHighlight.match(/^Fixed price €(\d+) per vehicle — all taxes/) ||
    rawHighlight.match(/^Estimated price €(\d+) per vehicle — all taxes/);
  if (mTax) {
    return interpolateTemplate(dict.highlightPatterns.fixedRateAllTaxes, {
      price: mTax[1],
    });
  }

  return rawHighlight;
}

function compactPlace(name: string): string {
  return name.replace(/\s*\([^)]*\)/g, "").trim();
}

const INTL_TITLE_PRICE_TAG: Record<IntlLang, (p: number) => string> = {
  es: (p) => `€${p} est.`,
  it: (p) => `€${p} stima`,
  de: (p) => `ca. €${p}`,
  ar: (p) => `€${p} تقديري`,
  pt: (p) => `€${p} est.`,
  nl: (p) => `€${p} gesch.`,
};

export function formatIntlTitlePriceTag(price: number, lang: IntlLang): string {
  return (INTL_TITLE_PRICE_TAG[lang] || INTL_TITLE_PRICE_TAG.es)(price);
}

/**
 * Formats <title> as "{H1} | {estimated price}" while keeping total character length <= 60.
 */
export function buildIntlMetaTitle(params: {
  fromLocal: string;
  toLocal: string;
  priceSedan: number;
  lang: IntlLang;
  customH1?: string;
}): string {
  const dict = getRouteUiDict(params.lang);
  const price = params.priceSedan;
  const priceTag = formatIntlTitlePriceTag(price, params.lang);

  if (params.customH1) {
    const withH1 = `${params.customH1} | ${priceTag}`;
    if (withH1.length <= 60) return withH1;
  }

  const fullPairs = [
    [params.fromLocal, params.toLocal],
    [compactPlace(params.fromLocal), compactPlace(params.toLocal)],
  ];

  const patterns = [dict.meta.titleLong, dict.meta.titleMedium, dict.meta.titleShort];

  for (const [f, t] of fullPairs) {
    for (const pat of patterns) {
      const candidate = interpolateTemplate(pat, { from: f, to: t, price });
      if (candidate.length <= 60) return candidate;
    }
  }

  // Fallback: safely shorten the route part while preserving " | {priceTag}"
  const suffix = ` | ${priceTag}`;
  const rawShort = interpolateTemplate(dict.meta.titleShort, {
    from: compactPlace(params.fromLocal),
    to: compactPlace(params.toLocal),
    price,
  });
  const base = rawShort.replace(suffix, "").replace(` | €${price}`, "").trim();
  const maxBaseLen = 60 - suffix.length;
  const trimmed = base.slice(0, maxBaseLen).trim().replace(/[\s→–-]+$/, "");
  return `${trimmed}${suffix}`;
}

const META_PADDING_PHRASES: Record<IntlLang, string[]> = {
  it: [
    "Prenota ora su WhatsApp.",
    "Servizio privato 24/7 porta a porta.",
    "Veicolo climatizzato privato.",
  ],
  es: [
    "Reserva ahora por WhatsApp.",
    "Servicio privado 24/7 puerta a puerta.",
    "Vehículo privado climatizado.",
  ],
  de: [
    "Jetzt per WhatsApp buchen.",
    "Privater 24/7 Tür-zu-Tür-Service.",
    "Modernes klimatisiertes Fahrzeug.",
  ],
  ar: [
    "احجز الآن بسهولة عبر واتساب.",
    "خدمة خاصة 24/7 من الباب إلى الباب.",
    "سيارة حديثة مكيفة.",
  ],
  pt: [
    "Reserve já pelo WhatsApp.",
    "Serviço privado 24/7 porta a porta.",
    "Viatura privada climatizada.",
  ],
  nl: [
    "Boek nu via WhatsApp.",
    "Privé 24/7 deur-tot-deur service.",
    "Moderne auto met airco.",
  ],
};

/**
 * Formats <meta name="description"> to 140–155 characters in the page language,
 * always including localized origin, destination, distance, driving time, and price.
 */
export function buildIntlMetaDescription(params: {
  fromLocal: string;
  toLocal: string;
  distance: string;
  duration: string;
  priceSedan: number;
  lang: IntlLang;
}): string {
  const dict = getRouteUiDict(params.lang);
  const formattedDistance = formatDistanceForLang(params.distance, params.lang);
  const formattedDuration = formatDurationForLang(params.duration, params.lang);
  const placeVariants: Array<[string, string]> = [
    [params.fromLocal, params.toLocal],
    [compactPlace(params.fromLocal), compactPlace(params.toLocal)],
  ];

  const allCandidates: string[] = [];
  for (const [f, t] of placeVariants) {
    for (const tpl of dict.meta.descCandidates) {
      allCandidates.push(
        interpolateTemplate(tpl, {
          from: f,
          to: t,
          distance: formattedDistance,
          duration: formattedDuration,
          price: params.priceSedan,
        })
      );
    }
  }

  const exactFit = allCandidates.find((c) => c.length >= 140 && c.length <= 155);
  if (exactFit) return exactFit;

  // Try appending a clean native tail phrase to any candidate slightly under 140 chars
  const pads = META_PADDING_PHRASES[params.lang];
  for (const cand of allCandidates) {
    if (cand.length < 140) {
      for (const pad of pads) {
        const joined = `${cand} ${pad}`;
        if (joined.length >= 140 && joined.length <= 155) {
          return joined;
        }
      }
    }
  }

  // Try trimming trailing clause of a >155 candidate cleanly at sentence or comma/space boundary
  for (const cand of allCandidates) {
    if (cand.length > 155) {
      const sliced = cand.slice(0, 154);
      const lastPeriod = sliced.lastIndexOf(".");
      if (lastPeriod >= 139) {
        return sliced.slice(0, lastPeriod + 1);
      }
      const lastSpace = sliced.lastIndexOf(" ");
      if (lastSpace >= 139) {
        return `${sliced.slice(0, lastSpace).replace(/[,;:\s]+$/, "")}.`;
      }
    }
  }

  // Last resort: combine candidate + pad and trim cleanly to <= 155
  const base = allCandidates[allCandidates.length - 1];
  if (base.length < 140) {
    const withPad = `${base} ${pads[0]} ${pads[1]}`;
    if (withPad.length <= 155) return withPad;
    const cut = withPad.slice(0, 154);
    const sp = cut.lastIndexOf(" ");
    if (sp >= 139) return `${cut.slice(0, sp).replace(/[,;:\s]+$/, "")}.`;
  }
  return base.slice(0, 155);
}

/**
 * Semantic topic detection across all 6 languages so existing hand-written
 * FAQs on the 20 priority routes are never duplicated when appending template FAQs.
 */
function detectCoveredFaqTopics(faqs: LocalizedRouteFaq[]): Set<FaqTemplateKey> {
  const covered = new Set<FaqTemplateKey>();

  for (const faq of faqs) {
    const q = faq.q.toLowerCase();
    const combined = `${faq.q} ${faq.a}`.toLowerCase();

    // 1. Price question
    if (
      /cost|custa|custo|costa|cuesta|coste|kost|tarif|tarief|tarieven|prezzo|precio|preço|preis|prij|valor|سعر|تكلفة/.test(q)
    ) {
      covered.add("price");
    }

    // 2. Distance / duration question
    if (
      /quanto dura|quanto tempo|quanto dista|cuánto tiempo|cuánto tarda|cuánto dura|cuántas horas|distancia|distância|duración|wie lange|wie viel fahrzeit|wie viel reisezeit|wie viele stunden|wie weit|quanto tempo|quantas horas|duração|hoe lang|hoeveel tijd|hoeveel uur|hoeveel reistijd|hoe ver|كم تستغرق|كم ساعة|كم من الوقت|كم المسافة|كم تبلغ المسافة/.test(
        q
      )
    ) {
      covered.add("distance_duration");
    }

    // 3. Train / rail question
    if (
      /treno|tren|zug|bahn|oncf|comboio|trein|atlas-zug|al boraq|قطار|القطار/.test(q) ||
      (/treno|tren|oncf|zug|comboio|trein|قطار/.test(combined) && /vantaggi|ventajas|vorteil|differenza|diferencia|verschil|الفرق/.test(q))
    ) {
      covered.add("rail");
    }

    // 4. Per person vs per vehicle
    if (
      /per person|per vehicle|a persona|por persona|pro person|pro kopf|por pessoa|per persoon|للشخص|للفرد|للسيارة بالكامل/.test(
        combined
      ) &&
      /per |por |pro |لل/.test(q)
    ) {
      covered.add("per_vehicle");
    }

    // 5. What is included
    if (
      /what is included|cosa.*incluso|cosa comprende|qué incluye|was ist.*enthalten|o que está incluído|wat is inbegrepen|ما الذي يشمله/.test(
        q
      )
    ) {
      covered.add("included");
    }

    // 6. Stops on the way
    if (
      /sosta|soste|fermar|parada|paradas|pausa|pausas|pause|pausen|descanso|descansos|detener|parar|paragem|paragens|anhalten|halten|zwischenstopp|stop|stoppen|pauze|pauzeren|توقف|وقفات/.test(
        q
      )
    ) {
      covered.add("stops");
    }

    // 7. Booking and payment
    if (
      /pagament|pagamento|pagar|anticipo|caparra|depósito|pago|abono|reserva|reservar|reserver|buchen|buchung|bezahl|zahlung|vorauszahlung|anzahlung|aanbetaling|betal|betaal|الحجز|الدفع|دفع|عربون|سداد/.test(
        q
      )
    ) {
      covered.add("booking_payment");
    }
  }

  return covered;
}

export type MergedFaqResult = {
  faqs: LocalizedRouteFaq[];
  appendedKeys: FaqTemplateKey[];
};

export function buildMergedFaqs(params: {
  fromEn: string;
  toEn: string;
  fromLocal: string;
  toLocal: string;
  distance: string;
  duration: string;
  highway?: string;
  priceSedan: number;
  priceVan: number;
  priceMinibus: number;
  lang: IntlLang;
  i18nContent: LocalizedRouteContent | null;
}): MergedFaqResult {
  const dict = getRouteUiDict(params.lang);
  const rail = hasDirectRailLink(params.fromEn, params.toEn);
  const highwayLocal = translateHighway(params.highway, params.lang);

  const vars = {
    from: params.fromLocal,
    to: params.toLocal,
    distance: formatDistanceForLang(params.distance, params.lang),
    duration: formatDurationForLang(params.duration, params.lang),
    highway: highwayLocal,
    price_sedan: params.priceSedan,
    price_van: params.priceVan,
    price_minibus: params.priceMinibus,
  };

  const templateFaqs: Array<{ key: FaqTemplateKey; q: string; a: string }> = dict.faqs.templates.map((tpl) => {
    const rawA = tpl.key === "rail" && !rail && tpl.aNoRail ? tpl.aNoRail : tpl.a;
    return {
      key: tpl.key,
      q: interpolateTemplate(tpl.q, vars),
      a: interpolateTemplate(rawA, vars),
    };
  });

  if (!params.i18nContent || params.i18nContent.faqs.length === 0) {
    return {
      faqs: templateFaqs.map(({ q, a }) => ({ q, a })),
      appendedKeys: templateFaqs.map((t) => t.key),
    };
  }

  const existing = params.i18nContent.faqs;
  const covered = detectCoveredFaqTopics(existing);
  const missing = templateFaqs.filter((t) => !covered.has(t.key));

  return {
    faqs: [...existing, ...missing.map(({ q, a }) => ({ q, a }))],
    appendedKeys: missing.map((m) => m.key),
  };
}
