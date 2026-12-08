import type { Metadata } from "next";
import Fleet from "@/components/Fleet";
import Reviews from "@/components/Reviews";
import { RENTAL_CARS } from "@/content/rental-cars";
import ServicesCarousel from "@/components/ServicesCarousel";
import Link from "next/link";
import HeroCarousel, { HeroLines } from "@/components/HeroCarousel";
import { HeroBookedRoutes, HeroRatingBadge, HeroTrustChecks } from "@/components/HeroTrustBlock";
import MostBookedSection from "@/components/MostBookedSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getReviews } from "@/content/reviews";
import LocationFields from "@/components/LocationFields";
import RoutePriceTable from "@/components/RoutePriceTable";
import TransferIncludes from "@/components/TransferIncludes";

export const metadata: Metadata = {
  title: { absolute: "Privatchauffeur & Transfers in Marokko — Richtpreise" },
  description: "Zuverlässiger Chauffeurservice und Transfers in Marokko zu transparenten Richtpreisen. Flughafen-Abholung, Fernstrecken und Wüstentouren mit lizenzierten Fahrern. 24/7 WhatsApp Buchung.",
  alternates: {
    canonical: `${SITE_URL}/de`,
    languages: {
      "de": `${SITE_URL}/de`,
      "en": `${SITE_URL}/`,
      "fr": `${SITE_URL}/fr`,
      "es": `${SITE_URL}/es`,
      "it": `${SITE_URL}/it`,
      "ar": `${SITE_URL}/ar`,
      "pt": `${SITE_URL}/pt`,
      "nl": `${SITE_URL}/nl`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "Privatchauffeur & Transfers in Marokko — Transparente Richtpreise",
    description: "Premium Tür-zu-Tür Transfers in ganz Marokko. Flughäfen, Fernstrecken und Atlas-Touren.",
    url: `${SITE_URL}/de`,
    siteName: SITE_NAME,
    locale: "de_DE",
    type: "website",
  },
};

const homeFaqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie funktionieren die geschätzten Preise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die gezeigten Preise sind transparente Richtwerte pro Fahrzeug, die vor Fahrtantritt über WhatsApp bestätigt werden und Chauffeur, Kraftstoff, alle Autobahngebühren und Klimaanlage beinhalten.",
      },
    },
    {
      "@type": "Question",
      name: "Was passiert bei Flugverspätung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wir verfolgen Ihren Flug live anhand der Flugnummer. Die Abholzeit wird automatisch angepasst und bis zu 45 Minuten Wartezeit nach der Landung sind kostenlos inklusive.",
      },
    },
    {
      "@type": "Question",
      name: "Wie erfolgt die Bezahlung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Für Fahrten unter 300 € ist keine Anzahlung erforderlich. Sie bezahlen bei Ankunft direkt in bar beim Fahrer (in Euro oder marokkanischen Dirham).",
      },
    },
  ],
};

const RENTAL_FROM_EUR_SVC = Math.min(...RENTAL_CARS.map((c) => c.priceEur));

const GERMAN_SERVICES = [
  {
    title: "Flughafentransfer",
    text: "Persönlicher Empfang mit Namensschild in der Ankunftshalle aller marokkanischen Flughäfen. Live-Flugverfolgung und 45 Minuten kostenlose Wartezeit.",
    meta: ["Ab ca. 32 €", "RAK · CMN · AGA · ESU · FEZ"],
    image: "/img/blog/airport-transfer.webp",
    href: "/de/airport-transfers",
    cta: "Flughafentransfers ansehen",
  },
  {
    title: "Fernstrecken & Stadt-zu-Stadt",
    text: "Marrakesch nach Essaouira, Casablanca nach Fès, Agadir nach Marrakesch. Tür-zu-Tür-Service in modernen Fahrzeugen mit Fotostopps nach Wunsch.",
    meta: ["Richtpreis pro Auto", "Ganz Marokko"],
    image: "/img/routes/marrakech-merzouga.webp",
    href: "/de/city-to-city",
    cta: "Strecken ansehen",
  },
  {
    title: "Tagesausflüge",
    text: "Ourika-Tal, Ouzoud-Wasserfälle, Essaouira oder die Agafay-Steinwüste: ein ganzer Tag mit eigenem Fahrer, Rückkehr zum Hotel am Abend.",
    meta: ["Ab Marrakesch, Fès, Agadir", "Ganztägig"],
    image: "/img/blog/day-trips.webp",
    href: "/de/day-trips",
    cta: "Ausflüge entdecken",
  },
  {
    title: "Mehrtägige Rundreisen",
    text: "3, 5 oder 7 Tage quer durch Marokko mit demselben Fahrer und Fahrzeug: Sahara-Wüste, Königsstädte und Hoher Atlas.",
    meta: ["3 · 5 · 7 Tage", "Individuell"],
    image: "/img/fleet-scenes/toyota-prado.webp",
    href: "/de/transfers",
    cta: "Rundreisen erkunden",
  },
  {
    title: "Mietwagen",
    text: "Mieten Sie ein Auto und fahren Sie selbst: Vollkasko, unbegrenzte Kilometer und kostenlose Zustellung am Flughafen Marrakesch, im Hotel oder Riad.",
    meta: [`Ab €${RENTAL_FROM_EUR_SVC}/Tag`, "Kleinwagen · Kompakt · SUV"],
    image: "/img/rental/03-dacia-duster-black.webp",
    href: "/de/mietwagen",
    cta: "Autos ansehen",
  },
];

export default function GermanHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqLd) }}
      />
      <HeroCarousel>
        <div className="hero-bottom">
          <div className="hero-statement">
            <h1 className="visually-hidden">{"Privatchauffeur und Transfers in Marokko — Richtpreise"}</h1>
            <HeroLines />
            <HeroRatingBadge lang="de" />
            <p>
              {"Private Morocco Transfers ist Ihr verlässlicher privater Chauffeurservice für entspanntes Reisen durch Marokko — transparente Richtpreise, lizenzierte Fahrer und erstklassiger Komfort von den Flughäfen bis in die Sahara."}
            </p>
            <HeroTrustChecks lang="de" />
            <div className="hero-cta-row">
              <Link href="/de/transfers" className="btn btn-gold">
                {"Alle Strecken ansehen"}
              </Link>
              <div className="cta-tooltip-wrapper">
                <Link
                  href="/de/trip-finder"
                  className="btn btn-white"
                  title="Reise-Finder — Route, Fahrzeug und geschätzten Preis in 30 Sekunden berechnen"
                >
                  {"Reise-Finder"}
                </Link>
                <div className="cta-tooltip" role="tooltip">
                  <span className="cta-tooltip-badge">{"Sofortpreis"}</span>
                  <span>{"Finden Sie Route, Fahrzeug & geschätzten Preis"}</span>
                </div>
              </div>
            </div>
            <HeroBookedRoutes lang="de" />
          </div>
          <div className="booking-widget">
            <div className="booking-widget-tabs">
              <div className="booking-tab active">
                {"Flughafentransfer"}
              </div>
              <div className="booking-tab">
                {"Fernstrecke"}
              </div>
              <div className="booking-tab">
                {"Tagesausflug"}
              </div>
              <Link className="booking-tab" href="/de/calculator">
                {"Tarifrechner"}
              </Link>
            </div>
            <h2 className="widget-question">
              {"Wo dürfen wir Sie abholen?"}
            </h2>
            <form id="bookingWidget">
              <LocationFields
                lang="de"
                fromLabel={"Abfahrtsort"}
                toLabel={"Zielort"}
                fromPlaceholder={"z.B. Flughafen Marrakesch (RAK)"}
                toPlaceholder={"z.B. Medina Marrakesch, Hotel, Riad..."}
              />
              <div className="field-row">
                <div>
                  <label className="field-label" htmlFor="bw-date">
                    {"Datum"}
                  </label>
                  <input id="bw-date" className="field-input" name="date" type="date" />
                </div>
                <div>
                  <label className="field-label" htmlFor="bw-passengers">
                    {"Passagiere"}
                  </label>
                  <select id="bw-passengers" className="calc-select" name="passengers">
                    <option>{"1–3 (Limousine)"}</option>
                    <option>{"4–5 (SUV)"}</option>
                    <option>{"6–8 (Van)"}</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"Richtpreis auf WhatsApp anfragen"}
              </button>
              <p className="field-note">
                {"Öffnet WhatsApp mit Ihren Reisedaten. Keine Vorauszahlung für ein Angebot erforderlich."}
              </p>
            </form>
          </div>
        </div>
      </HeroCarousel>
      <MostBookedSection lang="de" />

      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Marrakesch<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fès<i>—</i></span><span>Tanger<i>—</i></span><span>Merzouga<i>—</i></span><span>Marrakesch<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fès<i>—</i></span><span>Tanger<i>—</i></span><span>Merzouga<i>—</i></span>
        </div>
      </section>

      <section className="section dark purpose">
        <div className="wrap">
          <div className="purpose-top">
            <div className="purpose-title">
              <h2 className="huge">{"Wir fahren Marokko mit Verlässlichkeit und Komfort"}</h2>
              <Link href="/transfers" className="btn btn-white">
                {"Transfer-Katalog"}
              </Link>
            </div>
            <div
              className="ph purpose-photo"
              role="img"
              aria-label="Transferfahrzeug in Marokko"
              style={{ backgroundImage: "url(/img/routes/marrakech-agadir.webp)" }}
            ></div>
          </div>
          <div className="split">
            <p className="statement">
              {"Ein gelungener Transfer zeichnet sich dadurch aus, dass Sie sich um nichts sorgen müssen: Der Fahrer wartet bereits pünktlich, das Auto ist klimatisiert und gepflegt, und der Preis entspricht exakt dem Angebot."}
            </p>
            <p className="statement muted">
              {"Unsere Fahrer besitzen die offizielle marokkanische Lizenz für Touristentransport, sind umfassend versichert und sprechen fließend Englisch und Französisch."}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"Beliebte Routen"}</h2>
            <p className="statement">
              {"Geschätzte Preise pro Fahrzeug, Treibstoff und Maut inklusive. Einfach oder Hin- und Rückfahrt wählen und mit einem Klick buchen."}
            </p>
          </div>
          <RoutePriceTable lang="de" />
          <TransferIncludes lang="de" />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"Unsere Transportservices"}</h2>
            <p className="statement">
              {"Individuelle Fahrlösungen für Ihre Reise durch Marokko."}
            </p>
          </div>
          <ServicesCarousel items={GERMAN_SERVICES} />
        </div>
      </section>

      <Fleet lang="de" scroll />

      <Reviews items={getReviews("de")} />

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"Buchen Sie Ihren privaten Chauffeur in Marokko"}</h2>
          <p>{"Sofortige Bestätigung über WhatsApp. 0% Anzahlung für Fahrten unter 300 €."}</p>
          <div className="cta-buttons">
            <a
              href="https://wa.me/212760426269?text=Guten%20Tag!%20Ich%20m%C3%B6chte%20einen%20privaten%20Transfer%20in%20Marokko%20buchen.%20K%C3%B6nnen%20Sie%20die%20Verf%C3%BCgbarkeit%20best%C3%A4tigen%3F"
              target="_blank"
              rel="noopener"
              className="btn btn-gold btn-lg no-ring"
            >
              {"Über WhatsApp buchen"}
            </a>
            <Link href="/transfers" className="btn btn-outline-white btn-lg">
              {"Alle Strecken anzeigen"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
