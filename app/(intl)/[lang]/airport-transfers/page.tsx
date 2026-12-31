import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { LanguageCode } from "@/lib/i18n";
import { getRoutePriceEur } from "@/lib/pricing";

const SUPPORTED_LANGS: LanguageCode[] = ["es", "it", "de", "ar", "pt", "nl"];

type Props = {
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

const AIRPORT_LISTINGS = [
  {
    category: "marrakech",
    title: {
      es: "Aeropuerto de Marrakech (RAK) → Médina / Guéliz",
      it: "Aeroporto di Marrakech (RAK) → Médina / Guéliz",
      de: "Flughafen Marrakesch (RAK) → Medina / Guéliz",
      ar: "مطار مراكش المنارة (RAK) ← المدينة العتيقة / كليز",
      pt: "Aeroporto de Marraquexe (RAK) → Medina / Guéliz",
      nl: "Luchthaven Marrakech (RAK) → Medina / Guéliz",
    },
    slug: "marrakech-airport-to-marrakech",
    tag: "RAK Airport",
    priceEur: 32,
    priceMad: 352,
    bg: "/img/blog/airport-transfer.webp",
  },
  {
    category: "marrakech",
    title: {
      es: "Aeropuerto de Marrakech (RAK) → Palmeraie",
      it: "Aeroporto di Marrakech (RAK) → Palmeraie",
      de: "Flughafen Marrakesch (RAK) → Palmeraie",
      ar: "مطار مراكش (RAK) ← النخيل (Palmeraie)",
      pt: "Aeroporto de Marraquexe (RAK) → Palmeraie",
      nl: "Luchthaven Marrakech (RAK) → Palmeraie",
    },
    slug: "marrakech-airport-to-palmeraie-marrakech",
    tag: "RAK Airport",
    priceEur: 50,
    priceMad: 550,
    bg: "/img/fleet-scenes/mercedes-e-class.webp",
  },
  {
    category: "casablanca",
    title: {
      es: "Aeropuerto de Casablanca (CMN) → Centro Ciudad",
      it: "Aeroporto di Casablanca (CMN) → Centro Città",
      de: "Flughafen Casablanca (CMN) → Stadtzentrum",
      ar: "مطار محمد الخامس (CMN) ← وسط الدار البيضاء",
      pt: "Aeroporto de Casablanca (CMN) → Centro da Cidade",
      nl: "Luchthaven Casablanca (CMN) → Stadscentrum",
    },
    slug: "casablanca-airport-to-casablanca",
    tag: "CMN Airport",
    priceEur: 59,
    priceMad: 649,
    bg: "/img/fleet-scenes/bmw-5-series.webp",
  },
  {
    category: "casablanca",
    title: {
      es: "Aeropuerto de Casablanca (CMN) → Marrakech",
      it: "Aeroporto di Casablanca (CMN) → Marrakech",
      de: "Flughafen Casablanca (CMN) → Marrakesch",
      ar: "مطار محمد الخامس (CMN) ← مراكش مباشرة",
      pt: "Aeroporto de Casablanca (CMN) → Marraquexe",
      nl: "Luchthaven Casablanca (CMN) → Marrakech",
    },
    slug: "casablanca-airport-to-marrakech",
    tag: "CMN Airport",
    priceEur: 159,
    priceMad: 1749,
    bg: "/img/hero-city-to-city.webp",
  },
  {
    category: "agadir",
    title: {
      es: "Aeropuerto de Agadir (AGA) → Agadir Playa / Taghazout",
      it: "Aeroporto di Agadir (AGA) → Agadir Mare / Taghazout",
      de: "Flughafen Agadir (AGA) → Agadir Strand / Taghazout",
      ar: "مطار أكادير المسيرة (AGA) ← شاطئ أكادير / تغازوت",
      pt: "Aeroporto de Agadir (AGA) → Praia de Agadir / Taghazout",
      nl: "Luchthaven Agadir (AGA) → Agadir Strand / Taghazout",
    },
    slug: "agadir-airport-to-agadir",
    tag: "AGA Airport",
    priceEur: 77,
    priceMad: 847,
    bg: "/img/routes/marrakech-agadir.webp",
  },
  {
    category: "fes",
    title: {
      es: "Aeropuerto de Fez (FEZ) → Médina de Fez",
      it: "Aeroporto di Fes (FEZ) → Médina di Fes",
      de: "Flughafen Fès (FEZ) → Fès Medina",
      ar: "مطار فاس سايس (FEZ) ← المدينة القديمة بفاس",
      pt: "Aeroporto de Fez (FEZ) → Medina de Fez",
      nl: "Luchthaven Fes (FEZ) → Medina van Fes",
    },
    slug: "fes-airport-to-fes",
    tag: "FEZ Airport",
    priceEur: 59,
    priceMad: 649,
    bg: "/img/fleet-scenes/skoda-octavia.webp",
  },
  {
    category: "essaouira",
    title: {
      es: "Aeropuerto de Essaouira (ESU) → Médina / Hotel",
      it: "Aeroporto di Essaouira (ESU) → Médina / Hotel",
      de: "Flughafen Essaouira (ESU) → Medina / Hotel",
      ar: "مطار الصويرة موكادور (ESU) ← المدينة العتيقة / الفندق",
      pt: "Aeroporto de Essaouira (ESU) → Medina / Hotel",
      nl: "Luchthaven Essaouira (ESU) → Medina / Hotel",
    },
    slug: "essaouira-airport-esu-to-essaouira",
    tag: "ESU Airport",
    priceEur: 50,
    priceMad: 550,
    bg: "/img/cities/essaouira.jpg",
  },
];

const AIRPORT_CONTENT: Record<
  string,
  {
    title: string;
    desc: string;
    home: string;
    breadcrumb: string;
    tag: string;
    h1: string;
    h1Sub: string;
    sub: string;
    sectionTag: string;
    sectionH2: string;
    btnDirectory: string;
    badgeAirport: string;
    badgeFixed: string;
    estShort: string;
    viewTransfer: string;
    pax: string;
    vehicleType: string;
    incDriver: string;
    incMeet: string;
    incWait: string;
    incCancel: string;
    from: string;
    perVehicle: string;
    ctaH2: string;
    ctaP: string;
    ctaWa: string;
    waText: string;
  }
> = {
  es: {
    title: `Traslados de Aeropuerto en Marruecos — Precio Fijo`,
    desc: "Traslados de aeropuerto en Marruecos (RAK, CMN, AGA, ESU, FEZ) con cartel con su nombre. Seguimiento de vuelo y espera gratuita ilimitada.",
    home: "Inicio",
    breadcrumb: "Traslados de Aeropuerto",
    tag: "Precio Fijo · Bienvenida con Cartel Incluida",
    h1: "Traslados de Aeropuerto",
    h1Sub: "en Marruecos",
    sub: "Servicio profesional de recogida y traslado en todos los aeropuertos marroquíes. Su chófer le espera en llegadas con un cartel con su nombre. Espera gratuita ilimitada.",
    sectionTag: "Conexiones de Aeropuerto",
    sectionH2: "Recogidas disponibles en aeropuertos",
    btnDirectory: "Ver catálogo de 119 traslados ↗",
    badgeAirport: "Traslado Aeropuerto",
    badgeFixed: "Precio Fijo",
    estShort: "",
    viewTransfer: "Ver ruta y reservar",
    pax: "1–4 pax",
    vehicleType: "Berlina / SUV",
    incDriver: "Chófer y gasolina incluidos",
    incMeet: "Bienvenida con cartel en llegadas",
    incWait: "Espera gratuita ilimitada",
    incCancel: "Cancelación gratuita hasta 24h",
    from: "Desde",
    perVehicle: "por vehículo",
    ctaH2: "¿Su vuelo llega pronto a Marruecos?",
    ctaP: "Envíenos su número de vuelo y hotel en WhatsApp para confirmar su recogida al precio fijo.",
    ctaWa: "Reservar recogida en WhatsApp",
    waText: "¡Hola! Quisiera reservar un traslado de aeropuerto en Marruecos con chófer privado",
  },
  it: {
    title: `Transfer Aeroporto in Marocco — Prezzi Fissi`,
    desc: "Transfer aeroporto in Marocco (RAK, CMN, AGA, ESU, FEZ) con cartello con il vostro nome. Monitoraggio voli e attesa gratuita illimitata.",
    home: "Home",
    breadcrumb: "Transfer Aeroporto",
    tag: "Tariffa Fissa · Accoglienza con Cartello Inclusa",
    h1: "Transfer Aeroportuali",
    h1Sub: "in Marocco",
    sub: "Accoglienza personalizzata in arrivo in tutti gli aeroporti del Marocco. Il vostro autista vi aspetta con un cartello con il vostro nome. Attesa gratuita illimitata.",
    sectionTag: "Collegamenti Aeroportuali",
    sectionH2: "Transfer aeroportuali disponibili",
    btnDirectory: "Visualizza tutte le 119 tratte ↗",
    badgeAirport: "Transfer Aeroporto",
    badgeFixed: "Prezzo Fisso",
    estShort: "",
    viewTransfer: "Dettagli tratta e prenotazione",
    pax: "1–4 pax",
    vehicleType: "Berlina / SUV",
    incDriver: "Autista e carburante inclusi",
    incMeet: "Accoglienza con cartello agli arrivi",
    incWait: "Attesa gratuita illimitata",
    incCancel: "Cancellazione gratuita fino a 24h",
    from: "Da",
    perVehicle: "per veicolo",
    ctaH2: "Arrivate a breve in Marocco?",
    ctaP: "Inviateci il vostro numero di volo e la destinazione su WhatsApp per confermare il vostro transfer in pochi minuti.",
    ctaWa: "Prenota transfer su WhatsApp",
    waText: "Buongiorno! Vorrei prenotare un transfer aeroporto in Marocco",
  },
  de: {
    title: `Flughafentransfer Marokko — Transparente Festpreise`,
    desc: "Flughafentransfer in Marokko (RAK, CMN, AGA, ESU, FEZ) mit Namensschild. Flugverfolgung und unbegrenzte kostenlose Wartezeit inklusive.",
    home: "Startseite",
    breadcrumb: "Flughafentransfers",
    tag: "Festpreis · Persönlicher Empfang Inklusive",
    h1: "Flughafentransfers",
    h1Sub: "in Marokko",
    sub: "Professioneller Chauffeur-Abholservice an allen marokkanischen Flughäfen. Ihr Fahrer erwartet Sie mit Namensschild in der Ankunftshalle. Unbegrenzte kostenlose Wartezeit.",
    sectionTag: "Flughafen-Routen",
    sectionH2: "Verfügbare Flughafen-Pickups",
    btnDirectory: "Alle 119 Strecken ansehen ↗",
    badgeAirport: "Flughafentransfer",
    badgeFixed: "Festpreis",
    estShort: "",
    viewTransfer: "Streckendetails & Buchen",
    pax: "1–4 Pax",
    vehicleType: "Limousine / SUV",
    incDriver: "Chauffeur & Treibstoff inklusive",
    incMeet: "Empfang mit Namensschild bei Ankunft",
    incWait: "Unbegrenzte kostenlose Wartezeit",
    incCancel: "Kostenlose Stornierung bis 24 Std.",
    from: "Ab",
    perVehicle: "pro Fahrzeug",
    ctaH2: "Landen Sie demnächst in Marokko?",
    ctaP: "Senden Sie uns Flugnummer und Zielort einfach per WhatsApp für eine schnelle Festpreisbestätigung.",
    ctaWa: "Transfer per WhatsApp buchen",
    waText: "Guten Tag! Ich möchte einen Flughafentransfer in Marokko buchen",
  },
  ar: {
    title: `خدمات استقبال وتوصيل المطارات في المغرب — أسعار ثابتة`,
    desc: "استقبال وتوصيل فاخر في جميع مطارات المغرب. مراكش (RAK)، الدار البيضاء (CMN)، أكادير (AGA)، الصويرة (ESU)، فاس (FEZ). متابعة الرحلات وانتظار مجاني غير محدود.",
    home: "الرئيسية",
    breadcrumb: "استقبال وتوصيل المطارات",
    tag: "أسعار ثابتة · استقبال بلافتة اسمية",
    h1: "خدمات التوصيل",
    h1Sub: "من وإلى مطارات المغرب",
    sub: "استقبال راقٍ واحترافي في جميع صالات الوصول بالمغرب. ينتظرك السائق بلافتة تحمل اسمك، مع تتبع دقيق لموعد هبوط طائرتك وانتظار مجاني غير محدود.",
    sectionTag: "خطوط المطارات",
    sectionH2: "خدمات الاستقبال المتوفرة",
    btnDirectory: "عرض دليل كافة الرحلات (119 مساراً) ↗",
    badgeAirport: "توصيل مطار",
    badgeFixed: "سعر ثابت",
    estShort: "",
    viewTransfer: "تفاصيل المسار والحجز",
    pax: "1–4 ركاب",
    vehicleType: "صالون / SUV",
    incDriver: "السائق والوقود مشمولان",
    incMeet: "استقبال بلافتة اسمية بصالة الوصول",
    incWait: "انتظار مجاني غير محدود",
    incCancel: "إلغاء مجاني حتى 24 ساعة",
    from: "ابتداءً من",
    perVehicle: "لكل سيارة",
    ctaH2: "هل تصل قريباً إلى المغرب؟",
    ctaP: "أرسل لنا رقم رحلتك الجوية واسم الفندق عبر واتساب لتأكيد الاستقبال بأفضل سعر ثابت.",
    ctaWa: "حجز التوصيل عبر واتساب",
    waText: "السلام عليكم، أود حجز استقبال وتوصيل من المطار في المغرب",
  },
  pt: {
    title: `Transfers de Aeroporto em Marrocos — Preços Fixos`,
    desc: "Transfer de aeroporto em Marrocos (RAK, CMN, AGA, ESU, FEZ) com placa com o seu nome. Rastreio de voo e espera gratuita ilimitada.",
    home: "Início",
    breadcrumb: "Transfers de Aeroporto",
    tag: "Preço Fixo · Receção com Placa Incluída",
    h1: "Transfers de Aeroporto",
    h1Sub: "em Marrocos",
    sub: "Serviço de motorista profissional em todos os aeroportos marroquinos. O seu condutor espera por si nas chegadas com o seu nome. Espera gratuita ilimitada.",
    sectionTag: "Linhas de Aeroporto",
    sectionH2: "Recolhas disponíveis em aeroportos",
    btnDirectory: "Ver catálogo de 119 rotas ↗",
    badgeAirport: "Transfer Aeroporto",
    badgeFixed: "Preço Fixo",
    estShort: "",
    viewTransfer: "Ver rota e reservar",
    pax: "1–4 pax",
    vehicleType: "Berlina / SUV",
    incDriver: "Motorista e combustível incluídos",
    incMeet: "Receção com placa com nome nas chegadas",
    incWait: "Espera gratuita ilimitada",
    incCancel: "Cancelamento gratuito até 24h",
    from: "Desde",
    perVehicle: "por veículo",
    ctaH2: "Vai aterrar em breve em Marrocos?",
    ctaP: "Envie-nos o número do voo e o destino no WhatsApp para garantir o seu transfer com tarifa fija.",
    ctaWa: "Reservar transfer no WhatsApp",
    waText: "Olá! Gostaria de reservar um transfer de aeroporto em Marrocos",
  },
  nl: {
    title: `Luchthaven Transfers Marokko — Vaste Prijzen`,
    desc: "Luchthaventransfer in Marokko (RAK, CMN, AGA, ESU, FEZ) met naambord. Vluchtmonitoring en onbeperkte gratis wachttijd inbegrepen.",
    home: "Home",
    breadcrumb: "Luchthaven Transfers",
    tag: "Vaste Prijs · Persoonlijk Ontvangst Inbegrepen",
    h1: "Luchthaven Transfers",
    h1Sub: "in Marokko",
    sub: "Professionele ophaalservice op alle Marokkaanse luchthavens. Uw privéchauffeur staat voor u klaar in de aankomsthal met een naambordje. Inclusief onbeperkte wachttijd.",
    sectionTag: "Vliegveld Routes",
    sectionH2: "Beschikbare vliegveld pick-ups",
    btnDirectory: "Bekijk alle 119 routes ↗",
    badgeAirport: "Luchthaventransfer",
    badgeFixed: "Vaste Prijs",
    estShort: "",
    viewTransfer: "Route bekijken & boeken",
    pax: "1–4 pax",
    vehicleType: "Sedan / SUV",
    incDriver: "Chauffeur & brandstof inbegrepen",
    incMeet: "Ontvangst met naambordje bij aankomst",
    incWait: "Onbeperkte gratis wachttijd",
    incCancel: "Gratis annuleren tot 24 uur",
    from: "Vanaf",
    perVehicle: "per voertuig",
    ctaH2: "Landt u binnenkort in Marokko?",
    ctaP: "Deel uw vluchtnummer en hotel via WhatsApp voor een directe ritbevestiging tegen de vaste prijs.",
    ctaWa: "Boek transfer via WhatsApp",
    waText: "Hallo! Ik wil graag een vliegveldtransfer boeken in Marokko",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!SUPPORTED_LANGS.includes(lang as LanguageCode)) return {};

  const info = AIRPORT_CONTENT[lang] || AIRPORT_CONTENT.es;
  const canonicalUrl = `${SITE_URL}/${lang}/airport-transfers`;

  return {
    title: { absolute: info.title },
    description: info.desc,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/airport-transfers`,
        fr: `${SITE_URL}/fr/airport-transfers`,
        es: `${SITE_URL}/es/airport-transfers`,
        it: `${SITE_URL}/it/airport-transfers`,
        de: `${SITE_URL}/de/airport-transfers`,
        ar: `${SITE_URL}/ar/airport-transfers`,
        pt: `${SITE_URL}/pt/airport-transfers`,
        nl: `${SITE_URL}/nl/airport-transfers`,
        "x-default": `${SITE_URL}/airport-transfers`,
      },
    },
    openGraph: {
      title: info.title,
      description: info.desc,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
    },
  };
}

export default async function LocalizedAirportTransfersPage({ params }: Props) {
  const { lang } = await params;
  if (!SUPPORTED_LANGS.includes(lang as LanguageCode)) notFound();

  const c = AIRPORT_CONTENT[lang] || AIRPORT_CONTENT.es;
  const homeUrl = `/${lang}`;
  const isRtl = lang === "ar";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={homeUrl}>{c.home}</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{c.breadcrumb}</span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {c.tag}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {c.h1}
            <br />
            {c.h1Sub}
          </h1>
          <p className="hero-sub">{c.sub}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "32px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <span className="section-label">{c.sectionTag}</span>
              <h2 className="heading-lg" style={{ margin: 0 }}>
                {c.sectionH2}
              </h2>
            </div>
            <Link href={`/${lang}/transfers`} className="btn btn-outline">
              {c.btnDirectory}
            </Link>
          </div>

          <div className="listing-grid">
            {AIRPORT_LISTINGS.map((item) => {
              const localizedTitle =
                item.title[lang as keyof typeof item.title] || item.title.es;
              const routeUrl = `/${lang}/transfers/${item.slug}`;
              const live = getRoutePriceEur(item.slug, item.priceEur);

              return (
                <div key={item.slug} className="listing-card">
                  <div className="listing-card-head">
                    <span className="listing-badge">{c.badgeAirport}</span>
                    <span className="listing-fixed-badge">{c.badgeFixed}</span>
                  </div>
                  <div className="listing-body">
                    <h3 className="listing-title">
                      <Link href={routeUrl}>{localizedTitle}</Link>
                    </h3>
                    <div className="listing-features">
                      <span className="feature-tag">{item.tag}</span>
                      <span className="feature-tag">{c.pax}</span>
                      <span className="feature-tag">{c.vehicleType}</span>
                    </div>
                    <ul className="listing-includes">
                      <li>{c.incDriver}</li>
                      <li>{c.incMeet}</li>
                      <li>{c.incWait}</li>
                      <li>{c.incCancel}</li>
                    </ul>
                    <div className="listing-footer">
                      <div>
                        <div className="listing-price-from">{c.from}</div>
                        <div className="listing-price-amount">
                          €{live.eur} ({live.mad} MAD)
                        </div>
                        <div className="listing-price-unit">{c.perVehicle}</div>
                      </div>
                      <Link
                        href={routeUrl}
                        className="btn btn-gold"
                        style={{ padding: "10px 20px", fontSize: "0.72rem" }}
                      >
                        {c.viewTransfer}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{c.ctaH2}</h2>
          <p>{c.ctaP}</p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa={c.waText}>
              {c.ctaWa}
            </button>
            <Link href={`/${lang}/transfers`} className="btn btn-outline-white btn-lg">
              {c.viewTransfer}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
