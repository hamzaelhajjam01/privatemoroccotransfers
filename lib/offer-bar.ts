import type { LanguageCode } from "./i18n";
import { RENT_BAR } from "./rental-i18n";

/** Rotating offers shown in the gold top bar. Only real, standing offers here. */
export type OfferKey = "return" | "rental" | "airport" | "deposit";
export type Offer = { key: OfferKey; lead: string; strong: string; extra: string };

type Copy = Record<Exclude<OfferKey, "rental">, [lead: string, strong: string, extra: string]>;

const COPY: Record<LanguageCode, Copy> = {
  en: {
    return: ["Booking a round trip? ", "Save 5% on the return", " · any route in Morocco"],
    airport: ["Airport pickup: ", "45 min free waiting", " · we track your flight"],
    deposit: ["Transfers & day trips: ", "no deposit, pay your driver on arrival", " · bookings under €300"],
  },
  fr: {
    return: ["Aller-retour ? ", "−5 % sur le trajet retour", " · sur tous les trajets au Maroc"],
    airport: ["Accueil aéroport : ", "45 min d'attente offertes", " · nous suivons votre vol"],
    deposit: ["Transferts et excursions : ", "aucun acompte, payez le chauffeur à l'arrivée", " · réservations de moins de 300 €"],
  },
  es: {
    return: ["¿Ida y vuelta? ", "5% de descuento en la vuelta", " · en cualquier ruta de Marruecos"],
    airport: ["Recogida en el aeropuerto: ", "45 min de espera gratis", " · seguimos su vuelo"],
    deposit: ["Traslados y excursiones: ", "sin anticipo, pague al conductor a la llegada", " · reservas de menos de 300 €"],
  },
  it: {
    return: ["Andata e ritorno? ", "5% di sconto sul ritorno", " · su ogni tratta in Marocco"],
    airport: ["Arrivo in aeroporto: ", "45 min di attesa gratuita", " · monitoriamo il tuo volo"],
    deposit: ["Transfer ed escursioni: ", "nessun acconto, paghi l'autista all'arrivo", " · prenotazioni sotto i 300 €"],
  },
  de: {
    return: ["Hin- und Rückfahrt? ", "5 % Rabatt auf die Rückfahrt", " · auf jeder Strecke in Marokko"],
    airport: ["Flughafenabholung: ", "45 Min. kostenlose Wartezeit", " · wir verfolgen Ihren Flug"],
    deposit: ["Transfers & Tagesausflüge: ", "keine Anzahlung, Sie zahlen beim Fahrer", " · Buchungen unter 300 €"],
  },
  ar: {
    return: ["رحلة ذهاب وعودة؟ ", "خصم 5% على رحلة العودة", " · على جميع المسارات في المغرب"],
    airport: ["الاستقبال في المطار: ", "45 دقيقة انتظار مجاناً", " · نتابع رحلتك الجوية"],
    deposit: ["التوصيلات والرحلات اليومية: ", "بدون عربون، ادفع للسائق عند الوصول", " · للحجوزات الأقل من 300 €"],
  },
  pt: {
    return: ["Ida e volta? ", "5% de desconto no regresso", " · em qualquer rota em Marrocos"],
    airport: ["Chegada ao aeroporto: ", "45 min de espera grátis", " · acompanhamos o seu voo"],
    deposit: ["Transferes e excursões: ", "sem sinal, pague ao motorista à chegada", " · reservas abaixo de 300 €"],
  },
  nl: {
    return: ["Retourrit? ", "5% korting op de terugreis", " · op elke route in Marokko"],
    airport: ["Ophalen op de luchthaven: ", "45 min gratis wachttijd", " · we volgen uw vlucht"],
    deposit: ["Transfers & dagtrips: ", "geen aanbetaling, betaal de chauffeur bij aankomst", " · boekingen onder € 300"],
  },
};

export function offersFor(lang: LanguageCode, rentalFromEur: number, includeRental: boolean): Offer[] {
  const c = COPY[lang] ?? COPY.en;
  const r = RENT_BAR[lang] ?? RENT_BAR.en;
  const mk = (key: Exclude<OfferKey, "rental">): Offer => ({ key, lead: c[key][0], strong: c[key][1], extra: c[key][2] });
  const list: Offer[] = [mk("return")];
  if (includeRental) list.push({ key: "rental", lead: r.lead, strong: r.offer(rentalFromEur), extra: r.extra });
  list.push(mk("airport"), mk("deposit"));
  return list;
}
