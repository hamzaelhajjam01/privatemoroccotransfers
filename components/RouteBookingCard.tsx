"use client";

/**
 * Price card at the top of every route page (/transfers/[slug], all 8 languages).
 * Google rating, 3 vehicle tiles to tap (car / van / minibus), 13+ quote link, return-trip
 * checkbox with the group total, one "Book now — €X" button that opens the booking popup,
 * and the reasons to trust us right under the button.
 * Prices follow the header currency selector (pmt_currency).
 */
import { useEffect, useState } from "react";
import Icon from "./Icon";
import CountUp from "./CountUp";
import { GBP_URL, openWhatsApp } from "@/lib/site";
import { CURRENCIES, type Currency } from "@/lib/currency";
import { BOOKING_EXTRAS } from "./booking-i18n";

type L = {
  rating: string;
  tiers: [string, string, string];
  pax: [string, string, string];
  bags: [string, string, string];
  group: string;
  est: string;
  large: string;
  quote: string;
  ret: string;
  retSub: string;
  book: string;
  trust: [string, string, string];
  note: string;
  hello: string;
  from: string;
  to: string;
  paxLabel: string;
  priceLabel: string;
  thanks: string;
  roundLabel: string;
  largeMsg: string;
};

const T: Record<string, L> = {
  en: {
    rating: "5.0 on Google",
    tiers: ["Car", "Van", "Minibus"],
    pax: ["1–4 passengers", "5–7 passengers", "8–12 passengers"],
    bags: ["About 3 suitcases", "About 6 large bags", "About 14 suitcases"],
    group: "for your group · per vehicle, not per person",
    est: "est.",
    large: "13+ passengers",
    quote: "Get a quote",
    ret: "Add the return trip",
    retSub: "Save 5% on the way back: {one} + {back} = {total} for your group",
    book: "Book now",
    trust: ["Free cancellation up to 48h before", "No deposit under €500: pay your driver on arrival", "Driver's name and WhatsApp before pickup"],
    note: "Your exact price is confirmed in writing before you travel.",
    hello: "Hello, I'd like to book this transfer:",
    from: "From",
    to: "To",
    paxLabel: "Passengers",
    priceLabel: "Estimated price",
    thanks: "Thank you!",
    roundLabel: "Round trip",
    largeMsg: "13 or more (please quote)",
  },
  fr: {
    rating: "5,0 sur Google",
    tiers: ["Berline", "Van", "Minibus"],
    pax: ["1 à 4 passagers", "5 à 7 passagers", "8 à 12 passagers"],
    bags: ["Environ 3 valises", "Environ 6 grands sacs", "Environ 14 valises"],
    group: "pour votre groupe · par véhicule, pas par personne",
    est: "est.",
    large: "13 passagers et plus",
    quote: "Demander un devis",
    ret: "Ajouter le retour",
    retSub: "−5 % sur le retour : {one} + {back} = {total} pour votre groupe",
    book: "Réserver",
    trust: ["Annulation gratuite jusqu'à 48 h avant", "Sans acompte sous 500 € : payez le chauffeur à l'arrivée", "Nom et WhatsApp du chauffeur avant la prise en charge"],
    note: "Votre prix exact est confirmé par écrit avant le départ.",
    hello: "Bonjour, je souhaite réserver ce transfert :",
    from: "Départ",
    to: "Arrivée",
    paxLabel: "Passagers",
    priceLabel: "Prix estimé",
    thanks: "Merci !",
    roundLabel: "Aller-retour",
    largeMsg: "13 ou plus (merci pour le devis)",
  },
  es: {
    rating: "5,0 en Google",
    tiers: ["Coche", "Van", "Minibús"],
    pax: ["1–4 pasajeros", "5–7 pasajeros", "8–12 pasajeros"],
    bags: ["Unas 3 maletas", "Unas 6 maletas grandes", "Unas 14 maletas"],
    group: "para tu grupo · por vehículo, no por persona",
    est: "est.",
    large: "13+ pasajeros",
    quote: "Pedir presupuesto",
    ret: "Añadir la vuelta",
    retSub: "Ahorra un 5% en la vuelta: {one} + {back} = {total} para tu grupo",
    book: "Reservar",
    trust: ["Cancelación gratuita hasta 48 h antes", "Sin depósito por debajo de 500 €: pagas al conductor al llegar", "Nombre y WhatsApp del conductor antes de la recogida"],
    note: "Tu precio exacto se confirma por escrito antes del viaje.",
    hello: "Hola, quiero reservar este traslado:",
    from: "Desde",
    to: "Hasta",
    paxLabel: "Pasajeros",
    priceLabel: "Precio estimado",
    thanks: "¡Gracias!",
    roundLabel: "Ida y vuelta",
    largeMsg: "13 o más (pido presupuesto)",
  },
  it: {
    rating: "5,0 su Google",
    tiers: ["Auto", "Van", "Minibus"],
    pax: ["1–4 passeggeri", "5–7 passeggeri", "8–12 passeggeri"],
    bags: ["Circa 3 valigie", "Circa 6 borse grandi", "Circa 14 valigie"],
    group: "per il vostro gruppo · a veicolo, non a persona",
    est: "stim.",
    large: "13+ passeggeri",
    quote: "Chiedi un preventivo",
    ret: "Aggiungi il ritorno",
    retSub: "Risparmia il 5% sul ritorno: {one} + {back} = {total} per il gruppo",
    book: "Prenota",
    trust: ["Cancellazione gratuita fino a 48 h prima", "Nessun acconto sotto i 500 €: paghi l'autista all'arrivo", "Nome e WhatsApp dell'autista prima del ritiro"],
    note: "Il prezzo esatto è confermato per iscritto prima della partenza.",
    hello: "Buongiorno, vorrei prenotare questo transfer:",
    from: "Da",
    to: "A",
    paxLabel: "Passeggeri",
    priceLabel: "Prezzo stimato",
    thanks: "Grazie!",
    roundLabel: "Andata e ritorno",
    largeMsg: "13 o più (chiedo un preventivo)",
  },
  de: {
    rating: "5,0 bei Google",
    tiers: ["Pkw", "Van", "Minibus"],
    pax: ["1–4 Personen", "5–7 Personen", "8–12 Personen"],
    bags: ["Etwa 3 Koffer", "Etwa 6 große Taschen", "Etwa 14 Koffer"],
    group: "für Ihre Gruppe · pro Fahrzeug, nicht pro Person",
    est: "ca.",
    large: "Ab 13 Personen",
    quote: "Angebot anfragen",
    ret: "Rückfahrt hinzufügen",
    retSub: "5 % Rabatt auf die Rückfahrt: {one} + {back} = {total} für Ihre Gruppe",
    book: "Jetzt buchen",
    trust: ["Kostenlose Stornierung bis 48 h vorher", "Keine Anzahlung unter 500 €: Sie zahlen den Fahrer bei Ankunft", "Name und WhatsApp des Fahrers vor der Abholung"],
    note: "Ihr genauer Preis wird vor der Reise schriftlich bestätigt.",
    hello: "Hallo, ich möchte diesen Transfer buchen:",
    from: "Von",
    to: "Nach",
    paxLabel: "Personen",
    priceLabel: "Geschätzter Preis",
    thanks: "Danke!",
    roundLabel: "Hin- und Rückfahrt",
    largeMsg: "13 oder mehr (bitte um Angebot)",
  },
  ar: {
    rating: "5.0 على Google",
    tiers: ["سيارة", "فان", "ميني باص"],
    pax: ["1–4 ركاب", "5–7 ركاب", "8–12 راكباً"],
    bags: ["حوالي 3 حقائب", "حوالي 6 حقائب كبيرة", "حوالي 14 حقيبة"],
    group: "لمجموعتك · للسيارة وليس للشخص",
    est: "تقديري",
    large: "13 راكباً أو أكثر",
    quote: "اطلب عرض سعر",
    ret: "أضف رحلة العودة",
    retSub: "وفّر 5% على العودة: {one} + {back} = {total} لمجموعتك",
    book: "احجز الآن",
    trust: ["إلغاء مجاني حتى 48 ساعة قبل الرحلة", "بدون عربون أقل من 500€: ادفع للسائق عند الوصول", "اسم السائق ورقم واتساب قبل الاستقبال"],
    note: "يتم تأكيد سعرك النهائي كتابياً قبل السفر.",
    hello: "مرحباً، أود حجز هذا التوصيل:",
    from: "من",
    to: "إلى",
    paxLabel: "الركاب",
    priceLabel: "السعر التقديري",
    thanks: "شكراً!",
    roundLabel: "ذهاب وعودة",
    largeMsg: "13 أو أكثر (أرجو عرض سعر)",
  },
  pt: {
    rating: "5,0 no Google",
    tiers: ["Carro", "Carrinha", "Minibus"],
    pax: ["1–4 passageiros", "5–7 passageiros", "8–12 passageiros"],
    bags: ["Cerca de 3 malas", "Cerca de 6 malas grandes", "Cerca de 14 malas"],
    group: "para o seu grupo · por veículo, não por pessoa",
    est: "est.",
    large: "13+ passageiros",
    quote: "Pedir orçamento",
    ret: "Adicionar o regresso",
    retSub: "Poupe 5% no regresso: {one} + {back} = {total} para o grupo",
    book: "Reservar",
    trust: ["Cancelamento grátis até 48 h antes", "Sem depósito abaixo de 500 €: paga ao motorista à chegada", "Nome e WhatsApp do motorista antes da recolha"],
    note: "O preço exato é confirmado por escrito antes da viagem.",
    hello: "Olá, gostaria de reservar este transfer:",
    from: "De",
    to: "Para",
    paxLabel: "Passageiros",
    priceLabel: "Preço estimado",
    thanks: "Obrigado!",
    roundLabel: "Ida e volta",
    largeMsg: "13 ou mais (peço orçamento)",
  },
  nl: {
    rating: "5,0 op Google",
    tiers: ["Auto", "Van", "Minibus"],
    pax: ["1–4 passagiers", "5–7 passagiers", "8–12 passagiers"],
    bags: ["Ongeveer 3 koffers", "Ongeveer 6 grote tassen", "Ongeveer 14 koffers"],
    group: "voor je groep · per voertuig, niet per persoon",
    est: "ca.",
    large: "13+ passagiers",
    quote: "Offerte vragen",
    ret: "Terugrit toevoegen",
    retSub: "5% korting op de terugrit: {one} + {back} = {total} voor je groep",
    book: "Nu boeken",
    trust: ["Gratis annuleren tot 48 uur vooraf", "Geen aanbetaling onder €500: je betaalt de chauffeur bij aankomst", "Naam en WhatsApp van de chauffeur vóór het ophalen"],
    note: "Je exacte prijs wordt vóór de reis schriftelijk bevestigd.",
    hello: "Hallo, ik wil deze transfer boeken:",
    from: "Van",
    to: "Naar",
    paxLabel: "Passagiers",
    priceLabel: "Geschatte prijs",
    thanks: "Dank je!",
    roundLabel: "Retourrit",
    largeMsg: "13 of meer (graag een offerte)",
  },
};

const round = (eur: number) => Math.round(eur * 1.95);

type Props = {
  lang: string;
  /** City names as shown on this page (local language). */
  from: string;
  to: string;
  /** English route name for analytics, e.g. "Marrakech → Casablanca". */
  routeEn: string;
  prices: [number, number, number];
};

export default function RouteBookingCard({ lang, from, to, routeEn, prices }: Props) {
  const t = T[lang] || T.en;
  const x = BOOKING_EXTRAS[lang] || BOOKING_EXTRAS.en;
  const [tier, setTier] = useState(0);
  const [ret, setRet] = useState(false);
  const [cur, setCur] = useState<Currency>("EUR");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pmt_currency") as Currency | null;
      if (saved && CURRENCIES[saved]) setCur(saved);
    } catch {
      /* private mode */
    }
    const on = (e: Event) => {
      const c = (e as CustomEvent<Currency>).detail;
      if (c && CURRENCIES[c]) setCur(c);
    };
    window.addEventListener("pmt_currency_changed", on);
    return () => window.removeEventListener("pmt_currency_changed", on);
  }, []);

  const c = CURRENCIES[cur];
  const conv = (eur: number) => Math.round(eur * c.rate);
  const money = (eur: number) => (cur === "MAD" ? `${conv(eur).toLocaleString()} MAD` : `${c.symbol}${conv(eur)}`);
  // Plain function (not a component) so CountUp keeps its state between renders.
  const moneyEl = (eur: number) =>
    cur === "MAD" ? (
      <>
        <CountUp value={conv(eur)} /> MAD
      </>
    ) : (
      <>
        {c.symbol}
        <CountUp value={conv(eur)} />
      </>
    );

  const one = prices[tier];
  const total = ret ? round(one) : one;

  const book = (large = false) => {
    const lines = [
      t.hello,
      "",
      `${t.from}: ${from}`,
      `${t.to}: ${to}`,
      `${t.paxLabel}: ${large ? t.largeMsg : `${t.pax[tier]} (${t.tiers[tier].toLowerCase()})`}`,
    ];
    if (!large) {
      lines.push(`${t.priceLabel}: €${one} ${t.est}`);
      if (ret) lines.push(`${t.roundLabel}: ${x.mReturnVal.replace("{total}", String(round(one)))}`);
    }
    lines.push("", t.thanks);
    openWhatsApp(lines.join("\n"), {
      route: `${from} → ${to}`,
      label: `Route card: ${routeEn}${large ? " (13+)" : ret ? " (round trip)" : ""}`,
      value: large ? undefined : total,
      currency: "EUR",
    });
  };

  return (
    <aside className="rbc" aria-label={`${from} → ${to}`}>
      <a className="rbc-rating" href={GBP_URL} target="_blank" rel="noopener">
        <span className="rbc-star" aria-hidden="true">★</span> {t.rating}
      </a>

      <div className="rbc-tiles" role="radiogroup" aria-label={t.paxLabel}>
        {prices.map((p, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={tier === i}
            className={`rbc-tile${tier === i ? " on" : ""}`}
            onClick={() => setTier(i)}
          >
            <span className="rbc-tile-pax">{t.pax[i]}</span>
            <strong>{money(p)}</strong>
            <span className="rbc-tile-veh">{t.tiers[i]}</span>
          </button>
        ))}
      </div>

      <div className="rbc-price">
        <strong>
          {moneyEl(total)}
        </strong>{" "}
        <em>{t.est}</em>
        <span>{t.group}</span>
        <span>{t.bags[tier]}</span>
      </div>

      <div className="rbc-large">
        <span>{t.large}</span>
        <button type="button" onClick={() => book(true)}>{t.quote}</button>
      </div>

      <button type="button" className={`rbc-ret${ret ? " on" : ""}`} aria-pressed={ret} onClick={() => setRet(!ret)}>
        <span className="hb-box" aria-hidden="true">
          {ret && (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 6.5l2.5 2.5L10 3" /></svg>
          )}
        </span>
        <span className="rbc-ret-txt">
          <strong>{t.ret}</strong>
          <small>{t.retSub.replace("{one}", money(one)).replace("{back}", money(round(one) - one)).replace("{total}", money(round(one)))}</small>
        </span>
      </button>

      <button type="button" className="btn btn-gold rbc-book" onClick={() => book()}>
        <span>{t.book} — {moneyEl(total)}</span>
      </button>

      <ul className="rbc-trust">
        {t.trust.map((s) => (
          <li key={s}>
            <Icon name="check" size={14} /> {s}
          </li>
        ))}
      </ul>
      <p className="rbc-note">{t.note}</p>
    </aside>
  );
}
