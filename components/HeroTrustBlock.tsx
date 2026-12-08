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
    ratingText: "5.0 · 7 Google reviews",
    verifiedLabel: "Licensed Morocco Chauffeurs",
    checks: [
      "Driver's name & WhatsApp before pickup",
      "Stops are yours — never a sales stop",
      "Flights tracked · 45-min free airport wait",
      "0% deposit < €300 · free 48h cancel",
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
    ratingText: "5.0 · 7 avis Google",
    verifiedLabel: "Chauffeurs Agréés au Maroc",
    checks: [
      "Nom & WhatsApp du chauffeur avant le départ",
      "Vos arrêts au choix — aucun arrêt commercial",
      "Vols suivis · 45 min d'attente offerte",
      "0% d'acompte < 300 € · annulation 48h gratuite",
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
    ratingText: "5.0 · 7 reseñas en Google",
    verifiedLabel: "Chóferes con Licencia en Marruecos",
    checks: [
      "Nombre y WhatsApp del chófer antes del viaje",
      "Sus paradas a medida — nunca paradas comerciales",
      "Vuelos seguidos · 45 min de espera gratis",
      "0% anticipo < 300 € · cancelación gratis 48h",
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
    ratingText: "5.0 · 7 recensioni Google",
    verifiedLabel: "Autisti con Licenza in Marocco",
    checks: [
      "Nome e WhatsApp dell'autista prima del viaggio",
      "Soste a vostra scelta — mai soste commerciali",
      "Voli monitorati · 45 min attesa inclusa",
      "0% anticipo < 300 € · cancellazione 48h gratis",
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
    ratingText: "5.0 · 7 Google-Bewertungen",
    verifiedLabel: "Lizenzierte Chauffeure in Marokko",
    checks: [
      "Fahrername & WhatsApp vor der Abholung",
      "Ihre Wunschstopps — keine Verkaufsstopps",
      "Flugtracking · 45 Min. kostenlose Wartezeit",
      "0% Anzahlung < 300 € · 48h gratis stornierbar",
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
    ratingText: "5.0 · 7 تقييمات على Google",
    verifiedLabel: "سائقون مرخصون في المغرب",
    checks: [
      "اسم السائق ورقم واتساب قبل الرحلة",
      "الوقفات باختيارك — بدون أي توقف تسويقي",
      "تتبع مباشر للرحلات · 45 دقيقة انتظار مجاني",
      "بدون عربون أقل من 300€ · إلغاء مجاني قبل 48 ساعة",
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
    ratingText: "5.0 · 7 avaliações Google",
    verifiedLabel: "Motoristas Licenciados em Marrocos",
    checks: [
      "Nome e WhatsApp do motorista antes da viagem",
      "Paragens à sua escolha — nunca paragens comerciais",
      "Voos monitorizados · 45 min espera grátis",
      "0% sinal < 300 € · cancelamento grátis 48h",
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
    ratingText: "5.0 · 7 Google-reviews",
    verifiedLabel: "Erkende Chauffeurs in Marokko",
    checks: [
      "Naam & WhatsApp van chauffeur voor vertrek",
      "Uw eigen stops — nooit een verkoopstop",
      "Vluchttracking · 45 min gratis wachttijd",
      "0% aanbetaling < €300 · 48u gratis annuleren",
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
