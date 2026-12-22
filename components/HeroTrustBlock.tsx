import Link from "next/link";
import type { LanguageCode } from "@/lib/i18n";
import { getRoutePriceEur } from "@/lib/pricing";

type TrustCopy = {
  ratingText: string;
  verifiedLabel: string;
  checks: [string, string, string, string];
  routesKicker: string;
  routes: [
    { slug: string; fallback: number; label: string },
    { slug: string; fallback: number; label: string },
    { slug: string; fallback: number; label: string },
    { slug: string; fallback: number; label: string },
  ];
  fromWord: string;
};

const HERO_TRUST_COPY: Record<LanguageCode, TrustCopy> = {
  en: {
    ratingText: "5.0 rated on Google",
    verifiedLabel: "900+ transfers in 2026",
    checks: [
      "Driver's name & WhatsApp before pickup",
      "No-Detour Guarantee — no shop stops, or the ride is free",
      "Flights tracked · Unlimited Free Airport Wait",
      "0% deposit < €500 · free 24h cancel",
    ],
    routesKicker: "Most booked routes",
    fromWord: "from",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Airport → Medina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marrakech → Essaouira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marrakech → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marrakech → Agadir" },
    ],
  },
  fr: {
    ratingText: "Noté 5.0 sur Google",
    verifiedLabel: "Plus de 900 transferts en 2026",
    checks: [
      "Nom & WhatsApp du chauffeur avant le départ",
      "Garantie sans détour — aucun arrêt boutique, sinon la course est offerte",
      "Vols suivis · Attente illimitée offerte",
      "0% d'acompte < 500 € · annulation 24h gratuite",
    ],
    routesKicker: "Trajets les plus réservés",
    fromWord: "dès",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Aéroport → Médina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marrakech → Essaouira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marrakech → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marrakech → Agadir" },
    ],
  },
  es: {
    ratingText: "Valorados con 5.0 en Google",
    verifiedLabel: "Más de 900 traslados en 2026",
    checks: [
      "Nombre y WhatsApp del chófer antes del viaje",
      "Garantía sin desvíos — ninguna parada en tiendas, o el trayecto es gratis",
      "Vuelos seguidos · Espera gratuita ilimitada",
      "0% anticipo < 500 € · cancelación gratis 24h",
    ],
    routesKicker: "Rutas más reservadas",
    fromWord: "desde",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Aeropuerto → Medina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marrakech → Esauira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marrakech → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marrakech → Agadir" },
    ],
  },
  it: {
    ratingText: "Valutati 5.0 su Google",
    verifiedLabel: "Oltre 900 transfer nel 2026",
    checks: [
      "Nome e WhatsApp dell'autista prima del viaggio",
      "Garanzia senza deviazioni — nessuna sosta nei negozi, o la corsa è gratis",
      "Voli monitorati · Attesa illimitata inclusa",
      "0% anticipo < 500 € · cancellazione 24h gratis",
    ],
    routesKicker: "Tratte più richieste",
    fromWord: "da",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Aeroporto → Medina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marrakech → Essaouira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marrakech → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marrakech → Agadir" },
    ],
  },
  de: {
    ratingText: "5,0 bei Google bewertet",
    verifiedLabel: "Über 900 Transfers im Jahr 2026",
    checks: [
      "Fahrername & WhatsApp vor der Abholung",
      "Keine-Umwege-Garantie — keine Verkaufsstopps, sonst ist die Fahrt gratis",
      "Flugtracking · Unbegrenzte kostenlose Wartezeit",
      "0% Anzahlung < 500 € · 24h gratis stornierbar",
    ],
    routesKicker: "Meistgebuchte Strecken",
    fromWord: "ab",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Flughafen → Medina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marrakesch → Essaouira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marrakesch → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marrakesch → Agadir" },
    ],
  },
  ar: {
    ratingText: "تقييم 5.0 على Google",
    verifiedLabel: "أكثر من 900 رحلة توصيل في 2026",
    checks: [
      "اسم السائق ورقم واتساب قبل الرحلة",
      "ضمان بدون تحويلات — لا توقف عند المتاجر، وإلا فالرحلة مجانية",
      "تتبع مباشر للرحلات · انتظار مجاني غير محدود",
      "بدون عربون أقل من 500€ · إلغاء مجاني قبل 24 ساعة",
    ],
    routesKicker: "المسارات الأكثر طلباً",
    fromWord: "ابتداءً من",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "المطار ← المدينة" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "مراكش ← الصويرة" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "مراكش ← الدار البيضاء" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "مراكش ← أكادير" },
    ],
  },
  pt: {
    ratingText: "Avaliados com 5.0 no Google",
    verifiedLabel: "Mais de 900 transfers em 2026",
    checks: [
      "Nome e WhatsApp do motorista antes da viagem",
      "Garantia sem desvios — nenhuma paragem em lojas, ou a viagem é grátis",
      "Voos monitorizados · Espera ilimitada grátis",
      "0% sinal < 500 € · cancelamento grátis 24h",
    ],
    routesKicker: "Rotas mais reservadas",
    fromWord: "desde",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Aeroporto → Medina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marraquexe → Essaouira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marraquexe → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marraquexe → Agadir" },
    ],
  },
  nl: {
    ratingText: "Beoordeeld met 5.0 op Google",
    verifiedLabel: "Meer dan 900 transfers in 2026",
    checks: [
      "Naam & WhatsApp van chauffeur voor vertrek",
      "Geen-omweg-garantie — geen winkelstops, anders is de rit gratis",
      "Vluchttracking · Onbeperkte gratis wachttijd",
      "0% aanbetaling < €500 · 24u gratis annuleren",
    ],
    routesKicker: "Meest geboekte routes",
    fromWord: "vanaf",
    routes: [
      { slug: "marrakech-airport-to-marrakech", fallback: 32, label: "Luchthaven → Medina" },
      { slug: "marrakech-to-essaouira", fallback: 127, label: "Marrakech → Essaouira" },
      { slug: "marrakech-to-casablanca", fallback: 177, label: "Marrakech → Casablanca" },
      { slug: "marrakech-to-agadir", fallback: 168, label: "Marrakech → Agadir" },
    ],
  },
};

export function HeroRatingBadge({ lang }: { lang: LanguageCode }) {
  const t = HERO_TRUST_COPY[lang] || HERO_TRUST_COPY.en;
  return (
    <a href="#reviews" className="hero-rating-bar">
      <svg className="hero-rating-star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      <span>
        <strong>{t.ratingText}</strong>
        <span className="hero-rating-sep" aria-hidden="true">{" · "}</span>
        <span className="hero-rating-sub">{t.verifiedLabel}</span>
      </span>
    </a>
  );
}

export function HeroTrustChecks({ lang }: { lang: LanguageCode }) {
  const t = HERO_TRUST_COPY[lang] || HERO_TRUST_COPY.en;
  return (
    <ul className="hero-trust-list">
      {t.checks.map((item) => (
        <li key={item}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function HeroBookedRoutes({ lang }: { lang: LanguageCode }) {
  const t = HERO_TRUST_COPY[lang] || HERO_TRUST_COPY.en;
  const prefix = lang === "en" ? "" : `/${lang}`;
  return (
    <div className="hero-routes">
      <span className="hero-routes-kicker">{t.routesKicker}</span>
      <div className="hero-routes-grid">
        {t.routes.map((r) => {
          const { eur } = getRoutePriceEur(r.slug, r.fallback);
          return (
            <Link key={r.slug} href={`${prefix}/transfers/${r.slug}`} className="hero-route-chip">
              <span>{r.label}</span>
              <strong>{`${t.fromWord} €${eur}`}</strong>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
