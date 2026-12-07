import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "@/components/Calculator";
import { SITE_NAME, SITE_URL, buildMultilingualAlternates } from "@/lib/site";
import { getRoutePriceEur } from "@/lib/pricing";

const pEss = getRoutePriceEur("marrakech-to-essaouira", 127);
const pAga = getRoutePriceEur("marrakech-to-agadir", 168);
const pCas = getRoutePriceEur("marrakech-to-casablanca", 177);
const pFes = getRoutePriceEur("marrakech-to-fes", 359);
const pMer = getRoutePriceEur("marrakech-to-merzouga", 405);
const pCasEss = getRoutePriceEur("casablanca-to-essaouira", 291);

export const metadata: Metadata = {
  title: { absolute: "Morocco Transfer Price Calculator – Instant Estimated Prices" },
  description: "Get an instant estimated price for a private transfer in Morocco in seconds: airport pickups and city-to-city routes from Marrakech, Casablanca, Agadir and Fes.",
  alternates: buildMultilingualAlternates("/calculator", "en"),
  openGraph: {
    title: "Morocco Private Transfer Price Calculator | Instant Estimated Rates",
    description: "Calculate estimated prices for private airport pickups, city-to-city transfers, and desert tours in Morocco.",
    url: `${SITE_URL}/calculator`,
    siteName: SITE_NAME,
    type: "website",
  },
};

const calcJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Morocco Private Transfer Price Calculator",
  applicationCategory: "TravelApplication",
  operatingSystem: "All",
  url: `${SITE_URL}/calculator`,
  description: "Instant estimated-price calculation tool for private transfers and chauffeurs in Morocco.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
};

export default function CalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calcJsonLd) }}
      />
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">
              {"Home"}
            </Link>
            <span className="breadcrumb-sep">
              {"/"}
            </span>
            <span>
              {"Price Calculator"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"Instant Price · No Commitment"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Price Calculator"}
          </h1>
          <p className="hero-sub">
            {"Calculate your estimated price for any route in Morocco. All prices include driver, fuel, tolls and A/C."}
          </p>
        </div>
      </div>
      <section className="section calc-section">
        <div className="container">
          <Calculator />
          <div style={{ marginTop: "60px" }}>
            <div className="section-header">
              <div>
                <span className="section-label">
                  {"Reference"}
                </span>
                <h2 className="heading-lg">
                  {"Popular route prices"}
                </h2>
              </div>
            </div>
            <div className="routes-grid">
              <div className="route-card">
                <p className="route-from-to">
                  {"Transfer"}
                </p>
                <h3 className="route-name">
                  {"Marrakech → Essaouira"}
                </h3>
                <div className="route-meta">
                  <span>
                    {"176 km · ~2.5h"}
                  </span>
                </div>
                <div className="route-price">
                  {`€${pEss.eur} est. (${pEss.mad.toLocaleString("en-US")} MAD) `}
                  <span>
                    {"sedan / vehicle"}
                  </span>
                </div>
              </div>
              <div className="route-card">
                <p className="route-from-to">
                  {"Transfer"}
                </p>
                <h3 className="route-name">
                  {"Marrakech → Agadir"}
                </h3>
                <div className="route-meta">
                  <span>
                    {"240 km · ~3h"}
                  </span>
                </div>
                <div className="route-price">
                  {`€${pAga.eur} est. (${pAga.mad.toLocaleString("en-US")} MAD) `}
                  <span>
                    {"sedan / vehicle"}
                  </span>
                </div>
              </div>
              <div className="route-card">
                <p className="route-from-to">
                  {"Transfer"}
                </p>
                <h3 className="route-name">
                  {"Marrakech → Casablanca"}
                </h3>
                <div className="route-meta">
                  <span>
                    {"240 km · ~3h"}
                  </span>
                </div>
                <div className="route-price">
                  {`€${pCas.eur} est. (${pCas.mad.toLocaleString("en-US")} MAD) `}
                  <span>
                    {"sedan / vehicle"}
                  </span>
                </div>
              </div>
              <div className="route-card">
                <p className="route-from-to">
                  {"Transfer"}
                </p>
                <h3 className="route-name">
                  {"Marrakech → Fes"}
                </h3>
                <div className="route-meta">
                  <span>
                    {"540 km · ~6h"}
                  </span>
                </div>
                <div className="route-price">
                  {`€${pFes.eur} est. (${pFes.mad.toLocaleString("en-US")} MAD) `}
                  <span>
                    {"sedan / vehicle"}
                  </span>
                </div>
              </div>
              <div className="route-card">
                <p className="route-from-to">
                  {"Desert"}
                </p>
                <h3 className="route-name">
                  {"Marrakech → Merzouga"}
                </h3>
                <div className="route-meta">
                  <span>
                    {"560 km · ~7h"}
                  </span>
                </div>
                <div className="route-price">
                  {`€${pMer.eur} est. (${pMer.mad.toLocaleString("en-US")} MAD) `}
                  <span>
                    {"sedan / vehicle"}
                  </span>
                </div>
              </div>
              <div className="route-card">
                <p className="route-from-to">
                  {"Transfer"}
                </p>
                <h3 className="route-name">
                  {"Casablanca → Essaouira"}
                </h3>
                <div className="route-meta">
                  <span>
                    {"380 km · ~4h15"}
                  </span>
                </div>
                <div className="route-price">
                  {`€${pCasEss.eur} est. (${pCasEss.mad.toLocaleString("en-US")} MAD) `}
                  <span>
                    {"sedan / vehicle"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Need a custom quote?"}
          </h2>
          <p>
            {"Our route not listed? Message us on WhatsApp and we'll price any route in Morocco."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I need a custom price quote for a route in Morocco.">
              {"Message Us on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
