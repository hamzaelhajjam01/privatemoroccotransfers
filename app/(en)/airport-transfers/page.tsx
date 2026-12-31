import type { Metadata } from "next";
import Link from "next/link";
import CompareTable from "@/components/CompareTable";
import Icon from "@/components/Icon";
import IncludedPerks from "@/components/IncludedPerks";
import Reviews from "@/components/Reviews";
import StickyDayRateBar from "@/components/StickyDayRateBar";
import { SITE_NAME, SITE_URL, WHATSAPP_NUMBER, buildMultilingualAlternates } from "@/lib/site";
import { getRoutePriceEur, ROUTES } from "@/lib/pricing";

const rakPrice = getRoutePriceEur("marrakech-airport-to-marrakech", 32);
const rakVanPrice = ROUTES.find((r) => r.slug === "marrakech-airport-to-marrakech")?.price_van ?? 37;
const cmnPrice = getRoutePriceEur("casablanca-airport-to-casablanca", 59);
const agaPrice = getRoutePriceEur("agadir-airport-to-agadir", 77);
const fezPrice = getRoutePriceEur("fes-airport-to-fes", 59);
const esuPrice = getRoutePriceEur("essaouira-airport-esu-to-essaouira", 50);

const BOOK_MESSAGE = "Hello, I'd like to book an airport transfer in Morocco.";

const HERO_POINTS = [
  "Unlimited free waiting, even if your flight is late",
  "Free Moroccan SIM card, drinks and cookies",
  "Free cancellation up to 24h, no deposit under €500",
];

export const metadata: Metadata = {
  title: { absolute: "Airport Transfers Morocco — Fixed Prices & Flight Tracking" },
  description: "Morocco airport transfers from RAK, CMN, AGA, ESU and FEZ with a driver holding your name. Flight tracking, unlimited free waiting, pay on arrival.",
  alternates: buildMultilingualAlternates("/airport-transfers", "en"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Airport Transfers", item: `${SITE_URL}/airport-transfers` },
      ],
    },
    {
      "@type": "Service",
      name: "Morocco Airport Transfers",
      description: "Fixed-price private airport transfers across Morocco with flight tracking and unlimited free waiting included.",
      image: `${SITE_URL}/cars/mercedes-vito.webp`,
      url: `${SITE_URL}/airport-transfers`,
      provider: { "@id": `${SITE_URL}/#service` },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "EUR",
        lowPrice: "27",
        highPrice: "314",
        offerCount: "18",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/airport-transfers`,
      },
    },
    {
      "@type": "TaxiService",
      name: "Morocco Airport Chauffeur Service",
      provider: { "@id": `${SITE_URL}/#service` },
      areaServed: "Morocco",
      description: "Fixed-price private airport transfers with flight tracking and unlimited free waiting.",
    },
  ],
};

export default function AirportTransfersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero pd-hero">
        <div className="container pd-hero-grid">
          <div className="breadcrumb">
            <Link href="/">
              {"Home"}
            </Link>
            <span className="breadcrumb-sep">
              {"/"}
            </span>
            <span>
              {"Airport Transfers"}
            </span>
          </div>
          <div className="pd-hero-text">
            <p className="pd-hero-rating">{"★ 5.0 rated on Google · 900+ transfers in 2026"}</p>
            <h1 className="heading-xl" style={{ color: "var(--white)" }}>
              {"Airport Transfers"}
              <br />
              {"in Morocco"}
            </h1>
            <p className="hero-sub">
              {`Your driver waits at arrivals with your name on a sign. From €${rakPrice.eur} per car in Marrakech, fuel and luggage included.`}
            </p>
            <ul className="pd-hero-points">
              {HERO_POINTS.map((x) => (
                <li key={x}><Icon name="check" size={18} />{x}</li>
              ))}
            </ul>
            <div className="cta-buttons">
              <button className="btn btn-gold btn-lg" data-wa={BOOK_MESSAGE}>
                {"Book on WhatsApp"}
              </button>
              <a href="#airport-prices" className="btn btn-outline-white btn-lg">
                {"See airport prices"}
              </a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="pd-hero-photo"
            src="/img/private-driver-group-720.webp"
            srcSet="/img/private-driver-group-480.webp 480w, /img/private-driver-group-720.webp 720w, /img/private-driver-group-1200.webp 1200w"
            sizes="(max-width: 900px) calc(100vw - 32px), 46vw"
            width={1200}
            height={783}
            alt="Our driver with a group of travellers and their van at the airport in Morocco"
            fetchPriority="high"
          />
        </div>
      </div>
      <IncludedPerks airportFirst />
      <div className="filter-bar">
        <div className="container">
          <div className="filter-bar-inner">
            <button className="filter-btn active" data-filter="all">
              {"All Airports"}
            </button>
            <button className="filter-btn" data-filter="marrakech">
              {"Marrakech"}
            </button>
            <button className="filter-btn" data-filter="casablanca">
              {"Casablanca"}
            </button>
            <button className="filter-btn" data-filter="agadir">
              {"Agadir"}
            </button>
            <button className="filter-btn" data-filter="fes">
              {"Fes"}
            </button>
            <button className="filter-btn" data-filter="essaouira">
              {"Essaouira"}
            </button>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div id="airport-prices" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <span className="section-label">{"Airport Corridors"}</span>
              <h2 className="heading-lg" style={{ margin: 0 }}>{"Available Airport Pickups"}</h2>
            </div>
            <Link href="/transfers" className="btn btn-outline">
              {"View All 119 Transfers Directory ↗"}
            </Link>
          </div>
          <div className="listing-grid">
            <div className="listing-card" data-category="marrakech">
              <div className="listing-card-head">
                <span className="listing-badge">
                  {"Airport Transfer"}
                </span>
                <span className="listing-fixed-badge">
                  {"Fixed Price"}
                </span>
              </div>
              <div className="listing-body">
                <h3 className="listing-title"><Link href="/transfers/marrakech-airport-to-marrakech">{"Marrakech Airport → Medina"}</Link></h3>
                <div className="listing-features">
                  <span className="feature-tag">
                    {"RAK Airport"}
                  </span>
                  <span className="feature-tag">
                    {"1–4 pax"}
                  </span>
                  <span className="feature-tag">
                    {"Sedan"}
                  </span>
                </div>
                <ul className="listing-includes">
                  <li>
                    {"Driver & fuel included"}
                  </li>
                  <li>
                    {"Meet & greet at arrivals"}
                  </li>
                  <li>
                    {"Unlimited free waiting"}
                  </li>
                  <li>
                    {"Free cancellation 24h"}
                  </li>
                </ul>
                <div className="listing-footer">
                  <div>
                    <div className="listing-price-from">
                      {"From"}
                    </div>
                    <div className="listing-price-amount">
                      {`€${rakPrice.eur} (${rakPrice.mad.toLocaleString("en-US")} MAD)`}
                    </div>
                    <div className="listing-price-unit">
                      {"per vehicle"}
                    </div>
                  </div>
                  <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: "0.72rem" }} data-wa={`Hello, I'd like to book a private transfer from Marrakech Airport to Marrakech Medina (€${rakPrice.eur}).`}>
                    {"Book Now"}
                  </button>
                </div>
              </div>
            </div>
            <div className="listing-card" data-category="marrakech">
              <div className="listing-card-head">
                <span className="listing-badge">
                  {"Airport Transfer"}
                </span>
                <span className="listing-fixed-badge">
                  {"Fixed Price"}
                </span>
              </div>
              <div className="listing-body">
                <h3 className="listing-title">
                  {"Marrakech Airport → Any Hotel (Van)"}
                </h3>
                <div className="listing-features">
                  <span className="feature-tag">
                    {"RAK Airport"}
                  </span>
                  <span className="feature-tag">
                    {"5–7 pax"}
                  </span>
                  <span className="feature-tag">
                    {"Van"}
                  </span>
                </div>
                <ul className="listing-includes">
                  <li>
                    {"Driver & fuel included"}
                  </li>
                  <li>
                    {"Meet & greet at arrivals"}
                  </li>
                  <li>
                    {"Unlimited free waiting"}
                  </li>
                  <li>
                    {"More luggage space"}
                  </li>
                </ul>
                <div className="listing-footer">
                  <div>
                    <div className="listing-price-from">
                      {"From"}
                    </div>
                    <div className="listing-price-amount">
                      {`€${rakVanPrice} (${Math.round(rakVanPrice * 11).toLocaleString("en-US")} MAD)`}
                    </div>
                    <div className="listing-price-unit">
                      {"per vehicle"}
                    </div>
                  </div>
                  <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: "0.72rem" }} data-wa="Hello, I need a van airport transfer in Marrakech.">
                    {"Book Now"}
                  </button>
                </div>
              </div>
            </div>
            <div className="listing-card" data-category="casablanca">
              <div className="listing-card-head">
                <span className="listing-badge">
                  {"Airport Transfer"}
                </span>
                <span className="listing-fixed-badge">
                  {"Fixed Price"}
                </span>
              </div>
              <div className="listing-body">
                <h3 className="listing-title"><Link href="/transfers/casablanca-airport-to-casablanca">{"Casablanca Airport → City Center"}</Link></h3>
                <div className="listing-features">
                  <span className="feature-tag">
                    {"CMN Airport"}
                  </span>
                  <span className="feature-tag">
                    {"1–4 pax"}
                  </span>
                  <span className="feature-tag">
                    {"Sedan"}
                  </span>
                </div>
                <ul className="listing-includes">
                  <li>
                    {"Driver & fuel included"}
                  </li>
                  <li>
                    {"Meet & greet at arrivals"}
                  </li>
                  <li>
                    {"Unlimited free waiting"}
                  </li>
                  <li>
                    {"Free cancellation 24h"}
                  </li>
                </ul>
                <div className="listing-footer">
                  <div>
                    <div className="listing-price-from">
                      {"From"}
                    </div>
                    <div className="listing-price-amount">
                      {`€${cmnPrice.eur} (${cmnPrice.mad.toLocaleString("en-US")} MAD)`}
                    </div>
                    <div className="listing-price-unit">
                      {"per vehicle"}
                    </div>
                  </div>
                  <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: "0.72rem" }} data-wa="Hello, I need an airport transfer from Casablanca Airport.">
                    {"Book Now"}
                  </button>
                </div>
              </div>
            </div>
            <div className="listing-card" data-category="agadir">
              <div className="listing-card-head">
                <span className="listing-badge">
                  {"Airport Transfer"}
                </span>
                <span className="listing-fixed-badge">
                  {"Fixed Price"}
                </span>
              </div>
              <div className="listing-body">
                <h3 className="listing-title"><Link href="/transfers/agadir-airport-to-agadir">{"Agadir Airport → City / Hotel"}</Link></h3>
                <div className="listing-features">
                  <span className="feature-tag">
                    {"AGA Airport"}
                  </span>
                  <span className="feature-tag">
                    {"1–4 pax"}
                  </span>
                  <span className="feature-tag">
                    {"Sedan"}
                  </span>
                </div>
                <ul className="listing-includes">
                  <li>
                    {"Driver & fuel included"}
                  </li>
                  <li>
                    {"Meet & greet"}
                  </li>
                  <li>
                    {"Unlimited free waiting"}
                  </li>
                  <li>
                    {"Free cancellation"}
                  </li>
                </ul>
                <div className="listing-footer">
                  <div>
                    <div className="listing-price-from">
                      {"From"}
                    </div>
                    <div className="listing-price-amount">
                      {`€${agaPrice.eur} (${agaPrice.mad.toLocaleString("en-US")} MAD)`}
                    </div>
                    <div className="listing-price-unit">
                      {"per vehicle"}
                    </div>
                  </div>
                  <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: "0.72rem" }} data-wa="Hello, I need an airport transfer from Agadir Airport.">
                    {"Book Now"}
                  </button>
                </div>
              </div>
            </div>
            <div className="listing-card" data-category="fes">
              <div className="listing-card-head">
                <span className="listing-badge">
                  {"Airport Transfer"}
                </span>
                <span className="listing-fixed-badge">
                  {"Fixed Price"}
                </span>
              </div>
              <div className="listing-body">
                <h3 className="listing-title"><Link href="/transfers/fes-airport-to-fes">{"Fes Airport → Medina / Hotel"}</Link></h3>
                <div className="listing-features">
                  <span className="feature-tag">
                    {"FEZ Airport"}
                  </span>
                  <span className="feature-tag">
                    {"1–4 pax"}
                  </span>
                  <span className="feature-tag">
                    {"Sedan"}
                  </span>
                </div>
                <ul className="listing-includes">
                  <li>
                    {"Driver & fuel included"}
                  </li>
                  <li>
                    {"Meet & greet"}
                  </li>
                  <li>
                    {"Unlimited free waiting"}
                  </li>
                  <li>
                    {"Free cancellation"}
                  </li>
                </ul>
                <div className="listing-footer">
                  <div>
                    <div className="listing-price-from">
                      {"From"}
                    </div>
                    <div className="listing-price-amount">
                      {`€${fezPrice.eur} (${fezPrice.mad.toLocaleString("en-US")} MAD)`}
                    </div>
                    <div className="listing-price-unit">
                      {"per vehicle"}
                    </div>
                  </div>
                  <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: "0.72rem" }} data-wa="Hello, I need an airport transfer from Fes Airport.">
                    {"Book Now"}
                  </button>
                </div>
              </div>
            </div>
            <div className="listing-card" data-category="essaouira">
              <div className="listing-card-head">
                <span className="listing-badge">
                  {"Airport Transfer"}
                </span>
                <span className="listing-fixed-badge">
                  {"Fixed Price"}
                </span>
              </div>
              <div className="listing-body">
                <h3 className="listing-title"><Link href="/transfers/essaouira-airport-esu-to-essaouira">{"Essaouira Airport → Medina / Hotel"}</Link></h3>
                <div className="listing-features">
                  <span className="feature-tag">
                    {"ESU Airport"}
                  </span>
                  <span className="feature-tag">
                    {"1–4 pax"}
                  </span>
                  <span className="feature-tag">
                    {"Sedan"}
                  </span>
                </div>
                <ul className="listing-includes">
                  <li>
                    {"Driver & fuel included"}
                  </li>
                  <li>
                    {"Meet & greet"}
                  </li>
                  <li>
                    {"Unlimited free waiting"}
                  </li>
                  <li>
                    {"Free cancellation"}
                  </li>
                </ul>
                <div className="listing-footer">
                  <div>
                    <div className="listing-price-from">
                      {"From"}
                    </div>
                    <div className="listing-price-amount">
                      {`€${esuPrice.eur} (${esuPrice.mad.toLocaleString("en-US")} MAD)`}
                    </div>
                    <div className="listing-price-unit">
                      {"per vehicle"}
                    </div>
                  </div>
                  <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: "0.72rem" }} data-wa={`Hello, I need an airport transfer from Essaouira Airport (ESU) (€${esuPrice.eur}).`}>
                    {"Book Now"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-24" style={{ color: "var(--grey-700)", fontSize: "0.95rem" }}>
            {"Arrival guides: "}
            <Link href="/blog/airport-transfer">{"Marrakech Airport (RAK)"}</Link>
            {" · "}
            <Link href="/blog/casablanca-airport-transfer">{"Casablanca Airport (CMN)"}</Link>
            {" · "}
            <Link href="/blog/agadir-to-taghazout-transfer">{"Agadir Airport (AGA)"}</Link>
            {" · "}
            <Link href="/blog/fes-airport-transfer">{"Fes Airport (FEZ)"}</Link>
            {" · "}
            <Link href="/blog/essaouira-airport-transfer">{"Essaouira Airport (ESU)"}</Link>
          </p>
        </div>
      </section>
      <Reviews />
      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">
                {"What's Included"}
              </span>
              <h2 className="heading-lg">
                {"Every airport transfer includes"}
              </h2>
            </div>
          </div>
          <div className="steps-grid">
            <div className="step-item">
              <div className="step-num" aria-hidden="true" data-n="01" />
              <h3 className="step-title">
                {"Meet & Greet"}
              </h3>
              <p className="step-body">
                {"Your driver waits at the arrivals hall with a sign bearing your name. No searching, no stress."}
              </p>
            </div>
            <div className="step-item">
              <div className="step-num" aria-hidden="true" data-n="02" />
              <h3 className="step-title">
                {"Unlimited Free Waiting"}
              </h3>
              <p className="step-body">
                {"Delayed flight? No problem. We track your flight and your driver waits for free, however long it takes."}
              </p>
            </div>
            <div className="step-item">
              <div className="step-num" aria-hidden="true" data-n="03" />
              <h3 className="step-title">
                {"All-Inclusive Price"}
              </h3>
              <p className="step-body">
                {"Driver, fuel, tolls and A/C are all included. The price you see is the price you pay."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">
                {"Common Questions"}
              </span>
              <h2 className="heading-lg">
                {"Airport transfer FAQ"}
              </h2>
            </div>
          </div>
          <div className="faq-list" style={{ maxWidth: "800px" }}>
            <div className="faq-item">
              <div className="faq-question">
                {"What happens if my flight is delayed?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"We monitor your flight in real time. If your flight is delayed, your driver adjusts. Waiting is free, however long it takes."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"How will I recognise my driver?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Your driver will be in the arrivals hall holding a sign with your name. You'll also receive your driver's phone number in advance."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"Can I pay in cash?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Yes. Airport transfers under €500 require zero deposit (pay cash in EUR or MAD directly to your driver upon arrival). Fixed price per vehicle including luggage, meet & greet and flight delay monitoring."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"How far in advance should I book?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"We recommend booking at least 24 hours ahead, though we can often accommodate same-day bookings subject to availability."}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CompareTable />
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Book your airport transfer"}
          </h2>
          <p>
            {"Fixed price confirmed on WhatsApp — no payment needed upfront."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa={BOOK_MESSAGE}>
              {"Book on WhatsApp"}
            </button>
            <Link href="/calculator" className="btn btn-outline-white btn-lg">
              {"Try the Calculator"}
            </Link>
          </div>
        </div>
      </section>
      <StickyDayRateBar label="Airport transfer" price={`€${rakPrice.eur}`} message={BOOK_MESSAGE} />
    </>
  );
}
