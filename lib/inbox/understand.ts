import { ROUTES, type RouteRecord } from "@/lib/pricing";
import { LOCALIZED_PLACES, getLocalizedPlace, type LanguageCode } from "@/lib/i18n";

/**
 * Reads an incoming email and decides whether it gets an automatic first reply, in which
 * language, and whether a price can be given. Replies go out without anyone checking them, so
 * every rule leans to the safe side:
 *  - unsure whether it's a new travel enquiry → no reply, the email simply waits for us;
 *  - unsure about the route or what is asked → a reply without a price.
 * A price is only ever one of the fixed prices in content/route-prices.json.
 */
export type Reading =
  | { reply: false; reason: string }
  | { reply: true; lang: LanguageCode; route?: RouteRecord; rental?: boolean };

/** Asking for a rental car, in any of the 8 languages (text already passed through normalise). */
const RENTAL =
  /\b(?:rent(?:al|als|ing)?|hire (?:a|the) (?:car|suv|4x4)|car hire|self.?drive|location (?:de |d )?(?:une )?voitures?|en location|louer|alquil\w*|noleggi\w*|mietwagen|mieten|leihwagen|alug\w*|huurauto\w*|huren)\b|كراء|تأجير|استئجار|إيجار/;
const WITH_DRIVER = /\b(?:with (?:a |your |private )*(?:driver|chauffeur)|avec (?:un )?chauffeur|con (?:un )?(?:conductor|chofer|autista)|mit fahrer|com motorista|met (?:een )?chauffeur)\b|مع سائق/;

/** Lowercase, no accents, no quoted earlier messages, single spaces. Arabic letters are kept. */
export function normalise(text: string): string {
  const own = text
    .split(/\n\s*(?:On .{5,120} wrote:|Le .{5,120} a écrit\s*:|El .{5,120} escribió:|Il .{5,120} ha scritto:|Am .{5,120} schrieb|Op .{5,120} schreef|-{2,}\s*(?:Original|Forwarded) Message)/i)[0]
    .replace(/^>.*$/gm, " ")
    .replace(/https?:\/\/\S+/g, " ");
  return own
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u0652]/g, "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’'`´]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const word = (alternatives: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${alternatives})(?![\\p{L}\\p{N}])`, "u");
const wordG = (alternatives: string) => new RegExp(word(alternatives).source, "gu");

// ---------- Language ----------

const STOPWORDS: Record<Exclude<LanguageCode, "ar">, string> = {
  en: "the|and|we|you|is|are|would|like|from|to|for|with|please|hello|hi|need|our|can|how|much|thanks|thank",
  fr: "le|les|et|nous|vous|est|sommes|voudrais|voudrions|pour|avec|bonjour|merci|un|une|des|du|notre|combien|je|souhaite|aeroport",
  es: "el|los|y|nosotros|usted|es|somos|quisiera|queremos|para|con|hola|gracias|una|del|nuestro|cuanto|por|favor|necesito|desde",
  it: "il|gli|e|noi|siamo|vorrei|vorremmo|per|con|buongiorno|salve|grazie|una|della|nostro|quanto|dal|alla|abbiamo",
  de: "der|die|das|und|wir|sie|ist|sind|mochte|mochten|fur|mit|hallo|danke|ein|eine|unser|wie|viel|von|nach|vom|zum|ich|brauchen|guten",
  pt: "o|os|e|nos|voce|somos|gostaria|gostariamos|para|com|ola|obrigado|obrigada|uma|do|nosso|quanto|queremos|bom|dia|preciso|ate",
  nl: "de|het|en|wij|we|u|is|zijn|willen|graag|voor|met|hallo|bedankt|een|onze|hoeveel|van|naar|ik|kunnen|dank",
};

export function detectLang(text: string): LanguageCode {
  if ((text.match(/[\u0600-\u06ff]/g) || []).length > 15) return "ar";
  let best: LanguageCode = "en";
  let top = 0;
  for (const [lang, words] of Object.entries(STOPWORDS)) {
    const score = (text.match(wordG(words)) || []).length;
    if (score > top) {
      top = score;
      best = lang as LanguageCode;
    }
  }
  return best;
}

// ---------- Is it a new travel enquiry? ----------

/** Existing bookings, complaints, invoices, job applications and sales pitches always wait for a person. */
const LEAVE_TO_US = word(
  [
    // existing booking, problem or money
    "cancel\\w*|refund\\w*|complain\\w*|invoice|receipt|my booking|our booking|my reservation|our reservation|already booked|booked with|i booked|we booked|have booked|confirmed booking|booking reference|driver is not|driver isn t|driver hasn t|driver has not|where is|waiting for (?:the|our|my) driver|lost|forgot\\w*|left (?:my|our)|accident|police|lawyer|dispute|payment|deposit paid",
    "annul\\w*|rembours\\w*|reclamation|facture|ma reservation|notre reservation|j ai reserve|nous avons reserve|deja reserve|oublie|perdu",
    "cancelar|cancelacion|reembolso|queja|factura|mi reserva|nuestra reserva|he reservado|hemos reservado|ya reserve|olvide|perdido",
    "cancellare|rimborso|reclamo|fattura|la mia prenotazione|la nostra prenotazione|ho prenotato|abbiamo prenotato|dimenticato|perso",
    "storn\\w*|erstattung|beschwerde|rechnung|meine buchung|unsere buchung|habe gebucht|haben gebucht|bereits gebucht|vergessen|verloren",
    "reembolso|reclamacao|fatura|minha reserva|nossa reserva|reservei|reservamos|ja reservamos|esqueci|perdi",
    "annuleren|terugbetaling|klacht|factuur|mijn boeking|onze boeking|heb geboekt|hebben geboekt|vergeten|verloren",
    "الغاء|إلغاء|استرجاع|شكوى|فاتورة|حجزت|حجزي|نسيت|فقدت",
    // business mail
    "seo|backlinks?|guest post|sponsored|link insertion|domain authority|web design|website design|redesign|marketing|advertis\\w*|partnership|collaborat\\w*|cooperation|b2b|wholesale|supplier|net rates?|commission|our services|our agency|our company|we offer|we provide|unsubscribe|newsletter|webinar|proposal|investors?|loan|crypto|curriculum|cv|resume|vacancy|job|hiring|i am a driver|work (?:with|for) you|press release|influencer",
    "partenariat|collaboration|desabonner|desinscrire|candidature|emploi|je suis chauffeur|referencement|notre agence|notre societe|nous proposons",
    "colaboracion|darse de baja|empleo|nuestra agencia|nuestra empresa|collaborazione|disiscriviti|lavoro|la nostra agenzia|zusammenarbeit|abmelden|bewerbung|unsere agentur|parceria|cancelar subscricao|emprego|samenwerking|uitschrijven|vacature|sollicitatie",
  ].join("|"),
);

const TRAVEL = word(
  [
    "transfers?|drivers?|chauffeurs?|taxis?|pick ?up|pick(?:ed|ing)? (?:us |me )?up|airport|drop ?off|private car|minibus|minivan|van|day trips?|excursions?|tours?|itinerary|trip|ride|drive us|take us",
    "transferts?|aeroport|trajet|voyage|circuit|navette|chauffeur|voiture avec chauffeur|excursion",
    "traslados?|conductor|chofer|aeropuerto|viaje|recogida|excursion(?:es)?|trayecto",
    "trasferiment[oi]|autista|aeroporto|viaggio|escursion[ei]|tragitto|navetta",
    "transfers?|fahrer|flughafen|flughafentransfer|fahrt|reise|abholung|ausflug|rundreise",
    "motorista|viagem|passeio|traslados?|excurs(?:ao|oes)",
    "vervoer|luchthaven|vliegveld|rit|reis|ophalen|dagtocht|excursie|rondreis",
    "نقل|سائق|مطار|رحلة|توصيل|سيارة|تاكسي",
  ].join("|"),
);

const MOROCCO = word("morocco|maroc|marruecos|marocco|marokko|marrocos|[بلو]?ال?مغرب");

// ---------- Places ----------

const AIRPORT = "airport|aeroport|aeropuerto|aeroporto|flughafen|luchthaven|vliegveld|مطار";

const slugOf = (name: string) =>
  ROUTES.map((r) => r.slug.split("-to-")).flatMap(([a, b], i) => [
    [a, ROUTES[i].from],
    [b, ROUTES[i].to],
  ]).find(([, n]) => n === name)?.[0];

/** Other spellings people use, on top of the 8 languages in lib/i18n.ts. */
const EXTRA: Record<string, string> = {
  Marrakech: "marrakesh|marrakesch|marraquech|marraquexe|marrakesj|marakech|marakesh|marakesch",
  Casablanca: "casa blanca",
  Essaouira: "essouira|esaouira|essaouria|essauira|mogador",
  Fes: "fez",
  "Agafay Desert": "agafay",
  "Ait Ben Haddou": "ait benhaddou|ait ben hadou|ait benhadou",
  "Ourika Valley": "ourika",
  "Ouzoud Waterfalls": "ouzoud",
  "Merzouga (Sahara)": "merzouga|erg chebbi",
  "Oukaimeden (ski resort)": "oukaimeden",
  Imlil: "imlil",
  "Palmeraie (Marrakech)": "palmeraie",
};

/** Places without a confirmed fixed price of their own: naming one means no automatic price. */
const OTHER_PLACES =
  "gueliz|hivernage|tangier|tanger|tangeri|tetouan|chefchaouen|chaouen|asilah|larache|rabat|sale|meknes|volubilis|ifrane|azrou|midelt|errachidia|zagora|mhamid|erg chigaga|dades|todra|todgha|tinghir|skoura|telouet|agdz|draa|toubkal|asni|ouirgane|lalla takerkoust|safi|el jadida|mazagan|tamraght|aourir|tamri|paradise valley|taroudant|tiznit|mirleft|legzira|sidi ifni|tafraoute|dakhla|laayoune|nador|al hoceima|oujda|saidia|beni mellal|bin el ouidane|طنجة|الرباط|شفشاون|مكناس|ورزازات تنغير|زاكورة";

type Pattern = { token: string; re: RegExp };

const PATTERNS: Pattern[] = (() => {
  const cities = Object.keys(LOCALIZED_PLACES).filter((n) => !/airport|port/i.test(n));
  const names = (city: string) =>
    [
      ...new Set([
        ...Object.values(LOCALIZED_PLACES[city] || {}).map((n) => normalise(String(n).replace(/\s*\([^)]*\)/g, ""))),
        ...(EXTRA[city] ? EXTRA[city].split("|") : []),
      ]),
    ]
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");
  const out: Pattern[] = [];
  const airports: [string, string, string][] = [
    ["Marrakech", "Marrakech Airport", "rak|menara"],
    ["Casablanca", "Casablanca Airport", "cmn|mohammed v|mohamed v"],
    ["Essaouira", "Essaouira Airport (ESU)", "esu"],
    ["Fes", "Fes Airport (FEZ)", "fes saiss|fes sais"],
    ["Agadir", "Agadir Airport", "aga|al massira"],
  ];
  for (const [city, name, codes] of airports) {
    const token = slugOf(name);
    if (!token) continue;
    const c = names(city);
    const link = "(?: (?:of|in|de|d|di|do|von|van|al))?";
    out.push({
      token,
      re: wordG(
        [
          `(?:${AIRPORT})${link} (?:${codes}) (?:${c})`,
          `(?:${c}) (?:${codes}) (?:${AIRPORT})`,
          `(?:${codes}) (?:${AIRPORT})`,
          `(?:${AIRPORT})${link} (?:${codes})`,
          `(?:${c}) (?:${AIRPORT})`,
          `(?:${AIRPORT})${link} (?:${c})`,
          codes,
        ].join("|"),
      ),
    });
  }
  for (const city of cities) {
    const token = slugOf(city);
    const c = names(city);
    if (token && c) out.push({ token, re: wordG(`[لبو]?(?:${c})`) });
  }
  out.push({ token: "other", re: wordG(OTHER_PLACES) });
  return out;
})();

const FROM = word("from|depuis|de|du|desde|da|dal|dall|von|vom|ab|van|vanaf|من");
const TO: Record<LanguageCode, RegExp> = {
  en: word("to|into|->|→"),
  fr: word("a|au|vers|jusqu a|pour"),
  es: word("a|al|hasta|para|hacia"),
  it: word("a|ad|al|all|alla|verso|per"),
  de: word("nach|zu|zum|zur|bis|in"),
  pt: word("para|a|ao|ate"),
  nl: word("naar|tot"),
  ar: word("الى|إلى"),
};
/** Harmless words allowed between "to" and the place name ("to our riad in the medina of Marrakech"). */
const FILLER =
  /^(the|our|my|a|an|de|del|di|du|van|hotel|riad|city|centre|center|town|downtown|in|of|medina|old|notre|mon|la|le|les|l|ville|centre|dans|nuestro|mi|el|ciudad|centro|en|nostro|mio|il|citta|unser|unserem|mein|meinem|dem|der|die|das|stadt|innenstadt|nosso|meu|o|cidade|no|na|onze|mijn|het|stad|centrum|private|transfer|one|way)$/;

const ARROW = /^\s*(?:→|->|–|—|-|>)\s*$/;

/** Things our per-route price doesn't cover, so the reply must not quote it. */
const NOT_A_SIMPLE_TRANSFER = word(
  [
    "day ?trips?|tours?|excursions?|itinerary|days?|hours?|wait(?:ing)?|stops?|stopover|via|rent(?:al|ing)?|hire a car|disposal|suv|4x4|4wd|luxury|vip|premium|business class|bus|coach|wheelchair|surf ?boards?|bikes?|bicycles?|pets?|dogs?|discount|cheaper",
    "excursions?|circuit|journees?|jours?|heures?|attente|attendre|arrets?|location (?:de |d )?(?:une )?voitures?|en location|louer|luxe|fauteuil|velos?|chiens?",
    "excursion(?:es)?|dias?|horas?|espera\\w*|paradas?|alquil\\w*|lujo|silla de ruedas|perros?",
    "escursion[ei]|giorn[oi]|or[ae]|attesa|aspettare|soste?|fermat[ae]|noleggi\\w*|lusso|cani|cane",
    "ausfl\\w*|rundreise|tage?n?|tagesausflug|stunden?|warte\\w*|stopps?|zwischen\\w*|miete\\w*|mietwagen|rollstuhl|hunde?|luxus",
    "passeios?|excurs(?:ao|oes)|paragens?|alug\\w*|luxo|caes|cao",
    "dagtocht\\w*|rondreis|dagen|dag|uren|uur|wacht\\w*|tussenstop\\w*|huren|huurauto|rolstoel|honden|hond|luxe",
    "جولة|ايام|أيام|يوم|ساعات|انتظار|كراء|تأجير|توقف",
  ].join("|"),
);

const GREETING_DAYS = /\b(good day|buenos dias|bom dia|boa tarde|guten tag|goedendag|goede dag|buon giorno|have a (?:nice|great|good) day)\b/g;
const FLYING = word("flights?|fly|flying|land(?:ing)?|vol|atterriss\\w*|vuelo|aterriz\\w*|volo|atterr\\w*|flug|flieg\\w*|landen|voo|vlucht|vliegen|طائرة|رحلة جوية");
const PEOPLE = /(\d{1,3}) ?(?:people|persons?|pax|passengers?|adults?|guests?|travell?ers?|personnes?|adultes?|passagers?|personas?|adultos?|pasajeros?|persone|adulti|passeggeri|personen|erwachsene|pessoas?|passageiros?|volwassenen|اشخاص|أشخاص|شخص)/g;

/** The one route the email asks about, or undefined when there is any doubt. */
export function findRoute(clean: string, lang: LanguageCode): RouteRecord | undefined {
  const text = clean.replace(GREETING_DAYS, " ");
  if (NOT_A_SIMPLE_TRANSFER.test(text)) return undefined;
  for (const m of text.matchAll(PEOPLE)) if (Number(m[1]) > 12) return undefined;

  let marked = text;
  // Numbered markers (@3@), so that a marker never contains a place name or the word "airport".
  PATTERNS.forEach(({ re }, i) => (marked = marked.replace(re, ` @${i}@ `)));
  marked = marked.replace(/[(),;:!?]|\.(?=\s|$)/g, " ").replace(/\s+/g, " ");
  marked = marked.replace(/@(\d+)@(?: @\1@)+/g, "@$1@");

  const hits = [...marked.matchAll(/@(\d+)@/g)].map((m) => ({ id: PATTERNS[Number(m[1])].token, start: m.index, end: m.index + m[0].length }));
  const ids = new Set(hits.map((h) => h.id));
  if (ids.has("other")) return undefined;
  // An airport or a flight, but no city named with it: the pickup point is unknown.
  if ((word(AIRPORT).test(marked) || FLYING.test(marked)) && ![...ids].some((i) => i.includes("airport"))) return undefined;

  // "Marrakech airport to our riad in the medina": the medina can only be Marrakech's.
  if (ids.size === 1 && ids.has("marrakech-airport") && /(?<!\p{L})medina(?!\p{L})/u.test(marked)) {
    const m = /@\d+@ (.*?)medina/.exec(marked);
    const back = /medina (.*?)@\d+@/.exec(marked);
    const ok = (s: string | undefined) => s !== undefined && connects(s, lang);
    if (ok(m?.[1]) && !ok(back?.[1])) return bySlug("marrakech-airport", "marrakech");
    if (ok(back?.[1]) && !ok(m?.[1])) return bySlug("marrakech", "marrakech-airport");
    return undefined;
  }
  if (ids.size !== 2) return undefined;

  for (let i = 0; i + 1 < hits.length; i++) {
    const [a, b] = [hits[i], hits[i + 1]];
    if (a.id === b.id) continue;
    const between = marked.slice(a.end, b.start);
    const before = marked.slice(Math.max(0, a.start - 40), a.start).trim().split(" ");
    if (connects(between, lang)) return bySlug(a.id, b.id);
    // "to Essaouira from Marrakech"
    const words = between.trim().split(" ");
    const fromBetween = words.some((w) => FROM.test(w)) && words.every((w) => FROM.test(w) || FILLER.test(w));
    const toBefore = before.slice(-3).some((w) => TO[lang].test(w) && !FROM.test(w));
    return fromBetween && toBefore ? bySlug(b.id, a.id) : undefined;
  }
  return undefined;
}

/** True when the words between two places read as "… to …" and nothing else. */
function connects(between: string, lang: LanguageCode): boolean {
  if (ARROW.test(between)) return true;
  const words = between.trim().split(/\s+/).filter(Boolean);
  return words.length > 0 && words.some((w) => TO[lang].test(w) || w === "→") && words.every((w) => TO[lang].test(w) || w === "→" || FILLER.test(w));
}

const bySlug = (from: string, to: string) => ROUTES.find((r) => r.slug === `${from}-to-${to}`);

export const placeName = (name: string, lang: LanguageCode) => getLocalizedPlace(name, lang);

export function readEnquiry(subject: string, body: string): Reading {
  const text = normalise(`${subject}\n${body}`);
  if (text.length < 15) return { reply: false, reason: "too short" };
  if (text.length > 6000) return { reply: false, reason: "too long" };
  if (LEAVE_TO_US.test(text)) return { reply: false, reason: "booking, problem or business email" };
  const place = PATTERNS.some(({ re }) => new RegExp(re.source, "u").test(text));
  if (!TRAVEL.test(text) || !(place || MOROCCO.test(text))) return { reply: false, reason: "not clearly a travel enquiry" };
  const lang = detectLang(text);
  // Read the subject and the message separately: "Marrakech" ending one must not join the start of the other.
  const route = findRoute(`${normalise(subject)} . ${normalise(body)}`, lang);
  const all = `${normalise(subject)} . ${normalise(body)}`;
  return { reply: true, lang, route, rental: !route && RENTAL.test(all) && !WITH_DRIVER.test(all) };
}
