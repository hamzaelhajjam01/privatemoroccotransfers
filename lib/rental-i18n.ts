import type { LanguageCode } from "@/lib/i18n";

/**
 * Car rental page address per language. The page is new, so each language gets
 * a slug in its own words (Arabic stays Latin: Arabic letters in a URL become long codes).
 */
export const RENTAL_SLUGS: Record<LanguageCode, string> = {
  en: "car-rental",
  fr: "location-voiture",
  es: "alquiler-coches",
  it: "noleggio-auto",
  de: "mietwagen",
  ar: "car-rental",
  pt: "aluguer-carros",
  nl: "auto-huren",
};

export const RENTAL_LANGS = ["fr", "es", "it", "de", "ar", "pt", "nl"] as const;

/** "/car-rental", "/fr/location-voiture", … */
export function rentalPath(lang: LanguageCode): string {
  return lang === "en" ? `/${RENTAL_SLUGS.en}` : `/${lang}/${RENTAL_SLUGS[lang]}`;
}

/** True on any language's car rental page. */
export function isRentalPath(pathname: string): boolean {
  return (Object.keys(RENTAL_SLUGS) as LanguageCode[]).some((l) => pathname === rentalPath(l));
}

/** hreflang map for the 8 rental pages (absolute URLs). */
export function rentalAlternates(siteUrl: string, lang: LanguageCode) {
  const languages: Record<string, string> = { "x-default": `${siteUrl}${rentalPath("en")}` };
  for (const l of Object.keys(RENTAL_SLUGS) as LanguageCode[]) languages[l] = `${siteUrl}${rentalPath(l)}`;
  return { canonical: `${siteUrl}${rentalPath(lang)}`, languages };
}

/** Top bar shown on every page except the rental page itself. */
export const RENT_BAR: Record<LanguageCode, { lead: string; offer: (from: number) => string; extra: string; close: string }> = {
  en: { lead: "Want to drive yourself? ", offer: (f) => `Rent a car from €${f}/day`, extra: " · full insurance · unlimited km", close: "Close" },
  fr: { lead: "Envie de conduire vous-même ? ", offer: (f) => `Louez une voiture dès ${f} €/jour`, extra: " · assurance tous risques · km illimités", close: "Fermer" },
  es: { lead: "¿Prefiere conducir usted mismo? ", offer: (f) => `Alquile un coche desde ${f} €/día`, extra: " · seguro a todo riesgo · km ilimitados", close: "Cerrar" },
  it: { lead: "Vuoi guidare tu? ", offer: (f) => `Noleggia un'auto da ${f} €/giorno`, extra: " · kasko completa · km illimitati", close: "Chiudi" },
  de: { lead: "Lieber selbst fahren? ", offer: (f) => `Mietwagen ab ${f} €/Tag`, extra: " · Vollkasko · unbegrenzte km", close: "Schließen" },
  ar: { lead: "تفضّل القيادة بنفسك؟ ", offer: (f) => `استأجر سيارة ابتداءً من ${f} € لليوم`, extra: " · تأمين شامل · كيلومترات غير محدودة", close: "إغلاق" },
  pt: { lead: "Prefere conduzir? ", offer: (f) => `Alugue um carro desde ${f} €/dia`, extra: " · seguro total · km ilimitados", close: "Fechar" },
  nl: { lead: "Liever zelf rijden? ", offer: (f) => `Huur een auto vanaf € ${f}/dag`, extra: " · all-risk verzekerd · onbeperkt km", close: "Sluiten" },
};

/** Footer link text. */
export const RENTAL_LINK_LABEL: Record<LanguageCode, string> = {
  en: "Car Rental",
  fr: "Location de voiture",
  es: "Alquiler de coches",
  it: "Noleggio auto",
  de: "Mietwagen",
  ar: "كراء السيارات",
  pt: "Aluguer de carros",
  nl: "Auto huren",
};

/** Booking popup labels in rental mode. */
export type RentalUi = {
  pickupDate: string;
  returnDate: string;
  pickupTime: string;
  pickupPlace: string;
  city: string;
  cityPlaceholder: string;
  places: { marrakech: string; airport: string; other: string };
  days: string;
  delivery: string;
  freeDelivery: string;
  minimum: (n: number) => string;
  perDay: string;
  summary: (price: number, min: number) => string;
  total: string;
  trust: [string, string, string];
};

export const RENTAL_UI: Record<LanguageCode, RentalUi> = {
  en: {
    pickupDate: "Pickup date", returnDate: "Return date", pickupTime: "Pickup time", pickupPlace: "Pickup place",
    city: "City", cityPlaceholder: "e.g. Agadir, Casablanca, Fes",
    places: { marrakech: "Marrakech (hotel / riad)", airport: "Marrakech airport (RAK)", other: "Another city" },
    days: "days", delivery: "MAD delivery", freeDelivery: "free delivery in Marrakech", minimum: (n) => `minimum ${n} days`,
    perDay: "/day", summary: (p, m) => `€${p}/day · minimum ${m} days · full insurance & unlimited km included`, total: "total",
    trust: ["Full insurance included", "Unlimited km", "Foreign licences accepted"],
  },
  fr: {
    pickupDate: "Date de prise", returnDate: "Date de retour", pickupTime: "Heure de prise", pickupPlace: "Lieu de prise",
    city: "Ville", cityPlaceholder: "ex. Agadir, Casablanca, Fès",
    places: { marrakech: "Marrakech (hôtel / riad)", airport: "Aéroport de Marrakech (RAK)", other: "Une autre ville" },
    days: "jours", delivery: "MAD de livraison", freeDelivery: "livraison gratuite à Marrakech", minimum: (n) => `minimum ${n} jours`,
    perDay: "/jour", summary: (p, m) => `${p} €/jour · minimum ${m} jours · assurance tous risques et km illimités inclus`, total: "au total",
    trust: ["Assurance tous risques incluse", "Kilométrage illimité", "Permis étrangers acceptés"],
  },
  es: {
    pickupDate: "Fecha de recogida", returnDate: "Fecha de devolución", pickupTime: "Hora de recogida", pickupPlace: "Lugar de recogida",
    city: "Ciudad", cityPlaceholder: "p. ej. Agadir, Casablanca, Fez",
    places: { marrakech: "Marrakech (hotel / riad)", airport: "Aeropuerto de Marrakech (RAK)", other: "Otra ciudad" },
    days: "días", delivery: "MAD de entrega", freeDelivery: "entrega gratis en Marrakech", minimum: (n) => `mínimo ${n} días`,
    perDay: "/día", summary: (p, m) => `${p} €/día · mínimo ${m} días · seguro a todo riesgo y km ilimitados incluidos`, total: "en total",
    trust: ["Seguro a todo riesgo incluido", "Kilometraje ilimitado", "Se aceptan permisos extranjeros"],
  },
  it: {
    pickupDate: "Data di ritiro", returnDate: "Data di riconsegna", pickupTime: "Ora di ritiro", pickupPlace: "Luogo di ritiro",
    city: "Città", cityPlaceholder: "es. Agadir, Casablanca, Fes",
    places: { marrakech: "Marrakech (hotel / riad)", airport: "Aeroporto di Marrakech (RAK)", other: "Un'altra città" },
    days: "giorni", delivery: "MAD di consegna", freeDelivery: "consegna gratuita a Marrakech", minimum: (n) => `minimo ${n} giorni`,
    perDay: "/giorno", summary: (p, m) => `${p} €/giorno · minimo ${m} giorni · kasko completa e km illimitati inclusi`, total: "in totale",
    trust: ["Kasko completa inclusa", "Chilometraggio illimitato", "Patenti straniere accettate"],
  },
  de: {
    pickupDate: "Abholdatum", returnDate: "Rückgabedatum", pickupTime: "Abholzeit", pickupPlace: "Abholort",
    city: "Stadt", cityPlaceholder: "z. B. Agadir, Casablanca, Fès",
    places: { marrakech: "Marrakesch (Hotel / Riad)", airport: "Flughafen Marrakesch (RAK)", other: "Andere Stadt" },
    days: "Tage", delivery: "MAD Zustellung", freeDelivery: "kostenlose Zustellung in Marrakesch", minimum: (n) => `mindestens ${n} Tage`,
    perDay: "/Tag", summary: (p, m) => `${p} €/Tag · mindestens ${m} Tage · Vollkasko und unbegrenzte km inklusive`, total: "gesamt",
    trust: ["Vollkasko inklusive", "Unbegrenzte Kilometer", "Ausländische Führerscheine akzeptiert"],
  },
  ar: {
    pickupDate: "تاريخ الاستلام", returnDate: "تاريخ الإرجاع", pickupTime: "وقت الاستلام", pickupPlace: "مكان الاستلام",
    city: "المدينة", cityPlaceholder: "مثلاً أكادير، الدار البيضاء، فاس",
    places: { marrakech: "مراكش (فندق / رياض)", airport: "مطار مراكش المنارة (RAK)", other: "مدينة أخرى" },
    days: "أيام", delivery: "درهم للتوصيل", freeDelivery: "توصيل مجاني داخل مراكش", minimum: (n) => `الحد الأدنى ${n} أيام`,
    perDay: " لليوم", summary: (p, m) => `${p} € لليوم · الحد الأدنى ${m} أيام · تأمين شامل وكيلومترات غير محدودة`, total: "المجموع",
    trust: ["تأمين شامل", "كيلومترات غير محدودة", "رخص القيادة الأجنبية مقبولة"],
  },
  pt: {
    pickupDate: "Data de levantamento", returnDate: "Data de devolução", pickupTime: "Hora de levantamento", pickupPlace: "Local de levantamento",
    city: "Cidade", cityPlaceholder: "ex. Agadir, Casablanca, Fez",
    places: { marrakech: "Marraquexe (hotel / riad)", airport: "Aeroporto de Marraquexe (RAK)", other: "Outra cidade" },
    days: "dias", delivery: "MAD de entrega", freeDelivery: "entrega grátis em Marraquexe", minimum: (n) => `mínimo ${n} dias`,
    perDay: "/dia", summary: (p, m) => `${p} €/dia · mínimo ${m} dias · seguro total e km ilimitados incluídos`, total: "no total",
    trust: ["Seguro total incluído", "Quilometragem ilimitada", "Cartas de condução estrangeiras aceites"],
  },
  nl: {
    pickupDate: "Ophaaldatum", returnDate: "Inleverdatum", pickupTime: "Ophaaltijd", pickupPlace: "Ophaalplaats",
    city: "Stad", cityPlaceholder: "bijv. Agadir, Casablanca, Fes",
    places: { marrakech: "Marrakech (hotel / riad)", airport: "Luchthaven Marrakech (RAK)", other: "Andere stad" },
    days: "dagen", delivery: "MAD bezorging", freeDelivery: "gratis bezorging in Marrakech", minimum: (n) => `minimaal ${n} dagen`,
    perDay: "/dag", summary: (p, m) => `€ ${p}/dag · minimaal ${m} dagen · all-risk verzekering en onbeperkt km inbegrepen`, total: "totaal",
    trust: ["All-risk verzekering inbegrepen", "Onbeperkt kilometers", "Buitenlandse rijbewijzen geaccepteerd"],
  },
};

/** Car colours as written in content/rental-cars.ts, translated. */
const COLOURS: Record<string, Partial<Record<LanguageCode, string>>> = {
  "blue-grey": { fr: "gris bleu", es: "gris azulado", it: "grigio blu", de: "blaugrau", ar: "رمادي مزرق", pt: "cinzento azulado", nl: "blauwgrijs" },
  "graphite grey": { fr: "gris graphite", es: "gris grafito", it: "grigio grafite", de: "graphitgrau", ar: "رمادي فحمي", pt: "cinzento grafite", nl: "grafietgrijs" },
  blue: { fr: "bleu", es: "azul", it: "blu", de: "blau", ar: "أزرق", pt: "azul", nl: "blauw" },
  black: { fr: "noir", es: "negro", it: "nero", de: "schwarz", ar: "أسود", pt: "preto", nl: "zwart" },
  "silver grey": { fr: "gris argent", es: "gris plata", it: "grigio argento", de: "silbergrau", ar: "رمادي فضي", pt: "cinzento prateado", nl: "zilvergrijs" },
  grey: { fr: "gris", es: "gris", it: "grigio", de: "grau", ar: "رمادي", pt: "cinzento", nl: "grijs" },
  "slate grey": { fr: "gris ardoise", es: "gris pizarra", it: "grigio ardesia", de: "schiefergrau", ar: "رمادي داكن", pt: "cinzento ardósia", nl: "leigrijs" },
  white: { fr: "blanc", es: "blanco", it: "bianco", de: "weiß", ar: "أبيض", pt: "branco", nl: "wit" },
  silver: { fr: "argent", es: "plata", it: "argento", de: "silber", ar: "فضي", pt: "prateado", nl: "zilver" },
  green: { fr: "vert", es: "verde", it: "verde", de: "grün", ar: "أخضر", pt: "verde", nl: "groen" },
};

export function rentalColour(colour: string, lang: LanguageCode): string {
  return COLOURS[colour]?.[lang] ?? colour;
}

const NEW_MODEL: Record<LanguageCode, string> = {
  en: "new model", fr: "nouveau modèle", es: "nuevo modelo", it: "nuovo modello", de: "neues Modell",
  ar: "الطراز الجديد", pt: "novo modelo", nl: "nieuw model",
};

export function rentalModel(model: string, lang: LanguageCode): string {
  return model.replace("(new model)", `(${NEW_MODEL[lang]})`);
}

/** Rental page conversion UI: hero buttons, rating line, colour picker, phone booking bar. */
export type RentalConv = {
  chooseCar: string;
  askWa: string;
  rating: string;
  colour: string;
  week: (total: string) => string;
  sticky: string;
};

export const RENTAL_CONV: Record<LanguageCode, RentalConv> = {
  en: { chooseCar: "Choose your car", askWa: "Ask on WhatsApp", rating: "5.0 rated on Google · 900+ transfers in 2026", colour: "Colour", week: (t) => `7 days: ${t}`, sticky: "Choose a car" },
  fr: { chooseCar: "Choisir ma voiture", askWa: "Demander sur WhatsApp", rating: "Noté 5.0 sur Google · Plus de 900 transferts en 2026", colour: "Couleur", week: (t) => `7 jours : ${t}`, sticky: "Choisir une voiture" },
  es: { chooseCar: "Elegir mi coche", askWa: "Preguntar por WhatsApp", rating: "Valorados con 5.0 en Google · Más de 900 traslados en 2026", colour: "Color", week: (t) => `7 días: ${t}`, sticky: "Elegir un coche" },
  it: { chooseCar: "Scegli la tua auto", askWa: "Chiedi su WhatsApp", rating: "Valutati 5.0 su Google · Oltre 900 transfer nel 2026", colour: "Colore", week: (t) => `7 giorni: ${t}`, sticky: "Scegli un'auto" },
  de: { chooseCar: "Auto auswählen", askWa: "Per WhatsApp fragen", rating: "5,0 bei Google bewertet · Über 900 Transfers im Jahr 2026", colour: "Farbe", week: (t) => `7 Tage: ${t}`, sticky: "Auto auswählen" },
  ar: { chooseCar: "اختر سيارتك", askWa: "اسألنا عبر واتساب", rating: "تقييم 5.0 على Google · أكثر من 900 رحلة توصيل في 2026", colour: "اللون", week: (t) => `7 أيام: ${t}`, sticky: "اختر سيارة" },
  pt: { chooseCar: "Escolher o meu carro", askWa: "Perguntar no WhatsApp", rating: "Avaliados com 5.0 no Google · Mais de 900 transfers em 2026", colour: "Cor", week: (t) => `7 dias: ${t}`, sticky: "Escolher um carro" },
  nl: { chooseCar: "Kies je auto", askWa: "Vraag het via WhatsApp", rating: "Beoordeeld met 5.0 op Google · Meer dan 900 transfers in 2026", colour: "Kleur", week: (t) => `7 dagen: ${t}`, sticky: "Kies een auto" },
};

/** Swatch colours for the colour picker on rental cards. */
export const RENTAL_SWATCH: Record<string, string> = {
  "blue-grey": "#5b6b7a",
  "graphite grey": "#3a3d42",
  blue: "#1f4f8f",
  black: "#111111",
  "silver grey": "#b8bcc2",
  grey: "#7d8187",
  "slate grey": "#4f5964",
  white: "#f4f4f2",
  silver: "#c9ccd1",
  green: "#3f5e45",
};
