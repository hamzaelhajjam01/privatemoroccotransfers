import type { LanguageCode } from "@/lib/i18n";

/**
 * A short, factual answer shown near the top of every route page.
 * Search engines and AI assistants (Google AI Overviews, ChatGPT, Perplexity) quote blocks like this,
 * so it is built from the route data and always matches the prices on the page.
 */
type RouteFacts = {
  from: string;
  to: string;
  duration: string;
  distance: string;
  sedan: number;
  van: number;
  minibus: number;
};

const T: Record<LanguageCode, string> = {
  en: "{from} → {to} by private transfer: about {duration} ({distance}), from €{s} est. per car for 1–4 passengers, €{v} for a van (5–7) or €{m} for a minibus (8–12). One price per vehicle, not per person, with fuel, tolls and luggage included. Your price is confirmed on WhatsApp before you travel.",
  fr: "{from} → {to} en transfert privé : environ {duration} de route ({distance}), à partir de €{s} est. par voiture pour 1 à 4 passagers, €{v} en van (5 à 7) ou €{m} en minibus (8 à 12). Un prix par véhicule, pas par personne, carburant, péages et bagages compris. Votre prix est confirmé sur WhatsApp avant le départ.",
  es: "{from} → {to} en traslado privado: unos {duration} de trayecto ({distance}), desde €{s} est. por coche para 1 a 4 pasajeros, €{v} en van (5 a 7) o €{m} en minibús (8 a 12). Un precio por vehículo, no por persona, con combustible, peajes y equipaje incluidos. Te confirmamos el precio por WhatsApp antes del viaje.",
  it: "{from} → {to} con transfer privato: circa {duration} di viaggio ({distance}), da €{s} est. per auto da 1 a 4 passeggeri, €{v} in van (da 5 a 7) o €{m} in minibus (da 8 a 12). Un prezzo per veicolo, non a persona, con carburante, pedaggi e bagagli inclusi. Il prezzo ti viene confermato su WhatsApp prima della partenza.",
  de: "{from} → {to} mit privatem Transfer: etwa {duration} Fahrzeit ({distance}), ab €{s} est. pro Auto für 1–4 Personen, €{v} im Van (5–7) oder €{m} im Minibus (8–12). Ein Preis pro Fahrzeug, nicht pro Person, inklusive Kraftstoff, Maut und Gepäck. Ihr Preis wird vor der Reise per WhatsApp bestätigt.",
  ar: "من {from} إلى {to} بنقل خاص: حوالي {duration} ({distance})، ابتداءً من €{s} تقديرياً للسيارة (1–4 ركاب)، و€{v} للفان (5–7) أو €{m} للحافلة الصغيرة (8–12). سعر واحد للمركبة وليس للشخص، يشمل الوقود ورسوم الطريق والأمتعة. نؤكد لك السعر عبر واتساب قبل السفر.",
  pt: "{from} → {to} em transfer privado: cerca de {duration} de viagem ({distance}), a partir de €{s} est. por carro para 1 a 4 passageiros, €{v} numa carrinha (5 a 7) ou €{m} num minibus (8 a 12). Um preço por veículo, não por pessoa, com combustível, portagens e bagagem incluídos. Confirmamos o preço por WhatsApp antes da viagem.",
  nl: "{from} → {to} met een privétransfer: ongeveer {duration} rijden ({distance}), vanaf €{s} est. per auto voor 1–4 personen, €{v} met een busje (5–7) of €{m} met een minibus (8–12). Eén prijs per voertuig, niet per persoon, inclusief brandstof, tol en bagage. We bevestigen je prijs via WhatsApp vóór vertrek.",
};

export function routeAnswer(lang: LanguageCode, r: RouteFacts): string {
  return (T[lang] ?? T.en)
    .replace("{from}", r.from)
    .replace("{to}", r.to)
    .replace("{duration}", r.duration)
    .replace("{distance}", r.distance)
    .replace("{s}", String(r.sedan))
    .replace("{v}", String(r.van))
    .replace("{m}", String(r.minibus));
}
