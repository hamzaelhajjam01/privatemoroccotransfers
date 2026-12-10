"use client";

/**
 * Conversion-optimized booking card at the top of every route page (/transfers/[slug], all 8 languages).
 * Features: Google rating + review count, 3 vehicle tiles (car / van / minibus), 13+ quote link,
 * optional pickup date, cash/card payment preference, −5% return-trip toggle, Book CTA,
 * evening-before driver reassurance, and a verified Google review snippet.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import CountUp from "./CountUp";
import { GBP_URL, openWhatsApp } from "@/lib/site";
import { CURRENCIES, type Currency } from "@/lib/currency";
import { getReviews, type Lang } from "@/content/reviews";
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
  dateField: string;
  dateLabel: string;
  payCash: string;
  payCard: string;
  payNoteCash: string;
  payNoteCard: string;
  payLabel: string;
  ret: string;
  retSub: string;
  book: string;
  trust: [string, string, string];
  evening: string;
  reviewBy: string;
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
    rating: "5.0 rated on Google · 900+ transfers in 2026",
    tiers: ["Car", "Van", "Minibus"],
    pax: ["1–4 passengers", "5–7 passengers", "8–12 passengers"],
    bags: ["About 3 suitcases", "About 6 large bags", "About 14 suitcases"],
    group: "for your group · per vehicle, not per person",
    est: "est.",
    large: "13+ passengers",
    quote: "Get a quote",
    dateField: "Pickup date (optional)",
    dateLabel: "Date",
    payCash: "Cash to driver",
    payCard: "Card via secure link",
    payNoteCash: "Pay cash in EUR or MAD on the day — zero deposit under €500.",
    payNoteCard: "Request a secure card payment link when your ride is confirmed.",
    payLabel: "Payment",
    ret: "Add the return trip",
    retSub: "Save 5% on the way back: {one} + {back} = {total} for your group",
    book: "Book now",
    trust: [
      "Free cancellation up to 48h before",
      "No deposit under €500 · EUR or MAD cash",
      "Confirmed price before you travel",
    ],
    evening:
      "The evening before pickup, your driver sends his name, WhatsApp number and car details.",
    reviewBy: "Max B. · Google review",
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
    rating: "Noté 5.0 sur Google · 900+ transferts en 2026",
    tiers: ["Berline", "Van", "Minibus"],
    pax: ["1 à 4 passagers", "5 à 7 passagers", "8 à 12 passagers"],
    bags: ["Environ 3 valises", "Environ 6 grands sacs", "Environ 14 valises"],
    group: "pour votre groupe · par véhicule, pas par personne",
    est: "est.",
    large: "13 passagers et plus",
    quote: "Demander un devis",
    dateField: "Date souhaitée (optionnel)",
    dateLabel: "Date",
    payCash: "Espèces au chauffeur",
    payCard: "Carte (lien sécurisé)",
    payNoteCash: "Réglez en espèces (EUR ou MAD) le jour même — aucun acompte < 500 €.",
    payNoteCard: "Recevez un lien de paiement par carte sécurisé dès la confirmation.",
    payLabel: "Paiement",
    ret: "Ajouter le retour",
    retSub: "−5 % sur le retour : {one} + {back} = {total} pour votre groupe",
    book: "Réserver",
    trust: [
      "Annulation gratuite jusqu'à 48 h avant",
      "Sans acompte < 500 € · Espèces EUR ou MAD",
      "Tarif confirmé avant votre départ",
    ],
    evening:
      "La veille au soir, votre chauffeur vous envoie son nom, son WhatsApp et son véhicule.",
    reviewBy: "Max B. · Avis Google",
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
    rating: "Valorados con 5.0 en Google · +900 traslados",
    tiers: ["Coche", "Van", "Minibús"],
    pax: ["1–4 pasajeros", "5–7 pasajeros", "8–12 pasajeros"],
    bags: ["Unas 3 maletas", "Unas 6 maletas grandes", "Unas 14 maletas"],
    group: "para tu grupo · por vehículo, no por persona",
    est: "est.",
    large: "13+ pasajeros",
    quote: "Pedir presupuesto",
    dateField: "Fecha de recogida (opcional)",
    dateLabel: "Fecha",
    payCash: "Efectivo al chófer",
    payCard: "Tarjeta (enlace seguro)",
    payNoteCash: "Paga al chófer en EUR o MAD el día del viaje — sin depósito < 500 €.",
    payNoteCard: "Recibe un enlace seguro de pago con tarjeta al confirmar.",
    payLabel: "Pago",
    ret: "Añadir la vuelta",
    retSub: "Ahorra un 5% en la vuelta: {one} + {back} = {total} para tu grupo",
    book: "Reservar",
    trust: [
      "Cancelación gratuita hasta 48 h antes",
      "Sin depósito < 500 € · Efectivo EUR o MAD",
      "Precio confirmado antes de viajar",
    ],
    evening:
      "La tarde anterior, tu chófer te envía su nombre, WhatsApp y los datos del coche.",
    reviewBy: "Max B. · Reseña Google",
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
    rating: "Valutati 5.0 su Google · +900 transfer",
    tiers: ["Auto", "Van", "Minibus"],
    pax: ["1–4 passeggeri", "5–7 passeggeri", "8–12 passeggeri"],
    bags: ["Circa 3 valigie", "Circa 6 borse grandi", "Circa 14 valigie"],
    group: "per il vostro gruppo · a veicolo, non a persona",
    est: "stim.",
    large: "13+ passeggeri",
    quote: "Chiedi un preventivo",
    dateField: "Data di ritiro (opzionale)",
    dateLabel: "Data",
    payCash: "Contanti all'autista",
    payCard: "Carta (link sicuro)",
    payNoteCash: "Paga in contanti (EUR o MAD) il giorno stesso — nessun acconto < 500 €.",
    payNoteCard: "Ricevi un link sicuro per pagare con carta alla conferma.",
    payLabel: "Pagamento",
    ret: "Aggiungi il ritorno",
    retSub: "Risparmia il 5% sul ritorno: {one} + {back} = {total} per il gruppo",
    book: "Prenota",
    trust: [
      "Cancellazione gratuita fino a 48 h prima",
      "Nessun acconto < 500 € · Contanti EUR/MAD",
      "Prezzo confermato prima della partenza",
    ],
    evening:
      "La sera prima, l'autista ti invia nome, numero WhatsApp e modello dell'auto.",
    reviewBy: "Max B. · Recensione Google",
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
    rating: "5,0 bei Google · 900+ Transfers in 2026",
    tiers: ["Pkw", "Van", "Minibus"],
    pax: ["1–4 Personen", "5–7 Personen", "8–12 Personen"],
    bags: ["Etwa 3 Koffer", "Etwa 6 große Taschen", "Etwa 14 Koffer"],
    group: "für Ihre Gruppe · pro Fahrzeug, nicht pro Person",
    est: "ca.",
    large: "Ab 13 Personen",
    quote: "Angebot anfragen",
    dateField: "Abholdatum (optional)",
    dateLabel: "Datum",
    payCash: "Bar beim Fahrer",
    payCard: "Karte (sicherer Link)",
    payNoteCash: "Barzahlung in EUR oder MAD am Reisetag — keine Anzahlung unter 500 €.",
    payNoteCard: "Auf Wunsch sicherer Kartenzahlungs-Link bei Bestätigung.",
    payLabel: "Zahlung",
    ret: "Rückfahrt hinzufügen",
    retSub: "5 % Rabatt auf die Rückfahrt: {one} + {back} = {total} für Ihre Gruppe",
    book: "Jetzt buchen",
    trust: [
      "Kostenlose Stornierung bis 48 h vorher",
      "Keine Anzahlung < 500 € · Bar EUR/MAD",
      "Preis schriftlich vorab bestätigt",
    ],
    evening:
      "Am Vorabend sendet Ihr Fahrer Ihnen seinen Namen, WhatsApp & das Fahrzeug.",
    reviewBy: "Max B. · Google-Bewertung",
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
    rating: "تقييم 5.0 على Google · +900 رحلة في 2026",
    tiers: ["سيارة", "فان", "ميني باص"],
    pax: ["1–4 ركاب", "5–7 ركاب", "8–12 راكباً"],
    bags: ["حوالي 3 حقائب", "حوالي 6 حقائب كبيرة", "حوالي 14 حقيبة"],
    group: "لمجموعتك · للسيارة وليس للشخص",
    est: "تقديري",
    large: "13 راكباً أو أكثر",
    quote: "اطلب عرض سعر",
    dateField: "تاريخ الاستقبال (اختياري)",
    dateLabel: "التاريخ",
    payCash: "نقداً للسائق",
    payCard: "بطاقة عبر رابط آمن",
    payNoteCash: "ادفع نقداً باليورو أو الدرهم يوم الرحلة — بدون عربون أقل من 500€.",
    payNoteCard: "نرسل لك رابط دفع آمن بالبطاقة فور تأكيد الحجز.",
    payLabel: "الدفع",
    ret: "أضف رحلة العودة",
    retSub: "وفّر 5% على العودة: {one} + {back} = {total} لمجموعتك",
    book: "احجز الآن",
    trust: [
      "إلغاء مجاني حتى 48 ساعة قبل الرحلة",
      "بدون عربون < 500€ · نقداً عند الوصول",
      "سعر مؤكد قبل السفر",
    ],
    evening:
      "في مساء اليوم السابق للرحلة، يرسل لك السائق اسمه ورقم الواتساب ونوع السيارة.",
    reviewBy: "Max B. · تقييم Google",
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
    rating: "5.0 no Google · +900 transfers em 2026",
    tiers: ["Carro", "Carrinha", "Minibus"],
    pax: ["1–4 passageiros", "5–7 passageiros", "8–12 passageiros"],
    bags: ["Cerca de 3 malas", "Cerca de 6 malas grandes", "Cerca de 14 malas"],
    group: "para o seu grupo · por veículo, não por pessoa",
    est: "est.",
    large: "13+ passageiros",
    quote: "Pedir orçamento",
    dateField: "Data de recolha (opcional)",
    dateLabel: "Data",
    payCash: "Numerário ao motorista",
    payCard: "Cartão (link seguro)",
    payNoteCash: "Pague ao motorista em EUR ou MAD no próprio dia — sem sinal < 500 €.",
    payNoteCard: "Receba um link seguro de pagamento com cartão após confirmação.",
    payLabel: "Pagamento",
    ret: "Adicionar o regresso",
    retSub: "Poupe 5% no regresso: {one} + {back} = {total} para o grupo",
    book: "Reservar",
    trust: [
      "Cancelamento grátis até 48 h antes",
      "Sem sinal < 500 € · EUR ou MAD no dia",
      "Preço confirmado antes da viagem",
    ],
    evening:
      "Na véspera à noite, o motorista envia o nome, WhatsApp e os dados do carro.",
    reviewBy: "Max B. · Avaliação Google",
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
    rating: "5.0 op Google · 900+ transfers in 2026",
    tiers: ["Auto", "Van", "Minibus"],
    pax: ["1–4 passagiers", "5–7 passagiers", "8–12 passagiers"],
    bags: ["Ongeveer 3 koffers", "Ongeveer 6 grote tassen", "Ongeveer 14 koffers"],
    group: "voor je groep · per voertuig, niet per persoon",
    est: "ca.",
    large: "13+ passagiers",
    quote: "Offerte vragen",
    dateField: "Ophaaldatum (optioneel)",
    dateLabel: "Datum",
    payCash: "Contant bij chauffeur",
    payCard: "Kaart (veilige link)",
    payNoteCash: "Betaal contant in EUR of MAD op de reisdag — geen aanbetaling < €500.",
    payNoteCard: "Ontvang bij bevestiging een veilige betaallink per kaart.",
    payLabel: "Betaling",
    ret: "Terugrit toevoegen",
    retSub: "5% korting op de terugrit: {one} + {back} = {total} voor je groep",
    book: "Nu boeken",
    trust: [
      "Gratis annuleren tot 48 uur vooraf",
      "Geen aanbetaling < €500 · EUR of MAD",
      "Exacte prijs vooraf bevestigd",
    ],
    evening:
      "De avond vooraf stuurt uw chauffeur zijn naam, WhatsApp-nummer en auto.",
    reviewBy: "Max B. · Google-review",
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
  const [pickupDate, setPickupDate] = useState("");
  const [todayIso, setTodayIso] = useState("");
  const [payment, setPayment] = useState<"cash" | "card">("cash");

  useEffect(() => {
    setTodayIso(new Date().toISOString().slice(0, 10));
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
  const safeLang = (lang in T ? lang : "en") as Lang;
  const quoteItem = getReviews(safeLang).find((r) => r.name.startsWith("Max")) || getReviews(safeLang)[0];

  const book = (large = false) => {
    const lines = [
      t.hello,
      "",
      `${t.from}: ${from}`,
      `${t.to}: ${to}`,
      `${t.paxLabel}: ${large ? t.largeMsg : `${t.pax[tier]} (${t.tiers[tier].toLowerCase()})`}`,
    ];
    if (pickupDate) lines.push(`${t.dateLabel}: ${pickupDate}`);
    lines.push(`${t.payLabel}: ${payment === "cash" ? t.payCash : t.payCard}`);
    if (!large) {
      lines.push(`${t.priceLabel}: €${one} ${t.est}`);
      if (ret) lines.push(`${t.roundLabel}: ${x.mReturnVal.replace("{total}", String(round(one)))}`);
    }
    lines.push("", t.thanks);
    openWhatsApp(lines.join("\n"), {
      route: `${from} → ${to}`,
      label: `Route card: ${routeEn}${large ? " (13+)" : ret ? " (round trip)" : ""} [${payment}]`,
      value: large ? undefined : total,
      currency: "EUR",
    });
  };

  return (
    <aside className="rbc" aria-label={`${from} → ${to}`}>
      <Link className="rbc-rating" href={lang === "en" ? "/#reviews" : `/${lang}#reviews`}>
        <span className="rbc-star" aria-hidden="true">★</span> {t.rating}
      </Link>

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
        <strong>{moneyEl(total)}</strong> <em>{t.est}</em>
        <span>{t.group}</span>
        <span>{t.bags[tier]}</span>
      </div>

      <div className="rbc-large">
        <span>{t.large}</span>
        <button type="button" onClick={() => book(true)}>{t.quote}</button>
      </div>

      <div className="rbc-controls">
        <div className="rbc-field">
          <label htmlFor={`rbc-date-${lang}`}>{t.dateField}</label>
          <input
            id={`rbc-date-${lang}`}
            type="date"
            className="rbc-date"
            min={todayIso || undefined}
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
          />
        </div>

        <div>
          <div className="rbc-pay" role="radiogroup" aria-label={t.payLabel}>
            <button
              type="button"
              role="radio"
              aria-checked={payment === "cash"}
              className={payment === "cash" ? "on" : ""}
              onClick={() => setPayment("cash")}
            >
              {t.payCash}
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={payment === "card"}
              className={payment === "card" ? "on" : ""}
              onClick={() => setPayment("card")}
            >
              {t.payCard}
            </button>
          </div>
          <p className="rbc-pay-sub">
            {payment === "cash" ? t.payNoteCash : t.payNoteCard}
          </p>
        </div>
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

      <p className="rbc-evening">{t.evening}</p>

      {quoteItem && (
        <a href={GBP_URL} target="_blank" rel="noopener" className="rbc-quote">
          <span className="rbc-quote-txt">&ldquo;{quoteItem.text}&rdquo;</span>
          <span className="rbc-quote-meta">
            <span className="rbc-star" aria-hidden="true">★★★★★</span> {t.reviewBy}
          </span>
        </a>
      )}
    </aside>
  );
}
