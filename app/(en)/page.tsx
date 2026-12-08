import type { Metadata } from "next";
import Fleet from "@/components/Fleet";
import Reviews from "@/components/Reviews";
import ServicesCarousel from "@/components/ServicesCarousel";
import Link from "next/link";
import HeroCarousel, { HeroLines } from "@/components/HeroCarousel";
import { HeroBookedRoutes, HeroRatingBadge, HeroTrustChecks } from "@/components/HeroTrustBlock";
import MostBookedSection from "@/components/MostBookedSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import LocationFields from "@/components/LocationFields";
import RoutePriceTable from "@/components/RoutePriceTable";
import HomeCarRental, { FEATURED_RENTAL_CARS } from "@/components/HomeCarRental";
import { RENTAL_CARS, RENTAL_DEPOSIT_MAD, RENTAL_MIN_DAYS } from "@/content/rental-cars";

const RENTAL_PRICES = RENTAL_CARS.map((c) => c.priceEur);
const RENTAL_FROM_EUR = Math.min(...RENTAL_PRICES);
const RENTAL_MAX_EUR = Math.max(...RENTAL_PRICES);
const RENTAL_DEPOSIT_EUR = Math.round(RENTAL_DEPOSIT_MAD / 11 / 5) * 5;

export const metadata: Metadata = {
  title: { absolute: "Private Morocco Transfers | Private Driver, Airport Transfers & Car Rental" },
  description: `Private Morocco Transfers: private drivers, airport transfers, and Marrakech car rental from €${RENTAL_FROM_EUR}/day (full insurance, unlimited km) across Morocco.`,
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en": SITE_URL,
      "fr": `${SITE_URL}/fr`,
      "es": `${SITE_URL}/es`,
      "it": `${SITE_URL}/it`,
      "de": `${SITE_URL}/de`,
      "ar": `${SITE_URL}/ar`,
      "pt": `${SITE_URL}/pt`,
      "nl": `${SITE_URL}/nl`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title: "Private Morocco Transfers | Private Driver & Airport Transfers",
    description: "Reliable private driver and transfers across Morocco with transparent estimated prices. Airport pickups, intercity routes, and day trips. Licensed English-speaking drivers, 24/7 WhatsApp booking.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: "/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Private Morocco Transfers Chauffeur Service",
      },
    ],
  },
};

const homeFaqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do transfer prices work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All prices shown are transparent estimates per vehicle and are confirmed on WhatsApp before your trip, covering the driver, fuel, tolls and air conditioning.",
      },
    },
    {
      "@type": "Question",
      name: "What if my flight is delayed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We follow your flight in real time and adjust pickup automatically. Up to 45 minutes of waiting after landing is included free.",
      },
    },
    {
      "@type": "Question",
      name: "How do I pay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Transfers and day trips under €300 require zero deposit (pay cash in EUR or MAD directly to your driver upon arrival). For multi-day itineraries exceeding €300, a transparent 30% deposit secures your vehicle.",
      },
    },
    {
      "@type": "Question",
      name: "Can I cancel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Free cancellation up to 48 hours before pickup.",
      },
    },
    {
      "@type": "Question",
      name: "Do the drivers speak English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — English and French, and many also speak Spanish.",
      },
    },
    {
      "@type": "Question",
      name: "How much does it cost to rent a car in Morocco?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Self-drive car rental in Marrakech starts from €${RENTAL_FROM_EUR} per day for economy cars (Dacia Logan, Dacia Sandero Stepway, Renault Clio 5) up to €${RENTAL_MAX_EUR} per day for a Kia Sportage SUV, with a ${RENTAL_MIN_DAYS}-day minimum. Full insurance, unlimited kilometres, and free Marrakech or RAK airport delivery are included.`,
      },
    },
    {
      "@type": "Question",
      name: "What do I need to rent a car at Marrakech Airport?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Bring a valid foreign driving licence (an International Driving Permit is recommended if not in Latin script), your passport, and a refundable ${RENTAL_DEPOSIT_MAD.toLocaleString("en-US")} MAD (about €${RENTAL_DEPOSIT_EUR}) deposit by credit card hold or cash. An agent delivers the car directly at Marrakech Airport (RAK), your hotel, or riad.`,
      },
    },
  ],
};

const homeCarRentalLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRental",
      name: `${SITE_NAME} — Car Rental in Marrakech & Morocco`,
      url: `${SITE_URL}/car-rental`,
      telephone: "+212760426269",
      image: `${SITE_URL}/img/rental/06-kia-sportage-silver.webp`,
      priceRange: `€${RENTAL_FROM_EUR} - €${RENTAL_MAX_EUR} / day`,
      areaServed: [
        { "@type": "City", name: "Marrakech" },
        { "@type": "Airport", name: "Marrakech Menara Airport (RAK)" },
        { "@type": "City", name: "Casablanca" },
        { "@type": "City", name: "Agadir" },
        { "@type": "City", name: "Essaouira" },
        { "@type": "City", name: "Rabat" },
        { "@type": "Country", name: "Morocco" },
      ],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "EUR",
        lowPrice: String(RENTAL_FROM_EUR),
        highPrice: String(RENTAL_MAX_EUR),
        offerCount: String(RENTAL_CARS.length),
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/car-rental`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Self-Drive Rental Cars in Marrakech & Morocco",
        itemListElement: FEATURED_RENTAL_CARS.map((car) => ({
          "@type": "Offer",
          price: String(car.priceEur),
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/car-rental`,
          itemOffered: {
            "@type": "Car",
            name: `${car.model} (${car.colour})`,
            vehicleSeatingCapacity: car.seats,
            image: `${SITE_URL}${car.img}`,
            description: `${car.model} self-drive rental in Marrakech with full insurance, unlimited kilometres, and free airport or hotel delivery.`,
          },
        })),
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeCarRentalLd) }}
      />
      <HeroCarousel>
        <div className="hero-bottom">
          <div className="hero-statement">
            <h1 className="visually-hidden">{"Private Driver in Morocco &amp; Estimated-Price Airport Transfers"}</h1>
            <HeroLines />
            <HeroRatingBadge lang="en" />
            <p>
              {"Private Morocco Transfers is a premier private chauffeur service for travelers who want Morocco to feel effortless — transparent estimated prices, licensed drivers and calm, comfortable door-to-door journeys from the airport to the Sahara."}
            </p>
            <HeroTrustChecks lang="en" />
            <div className="hero-cta-row">
              <Link href="/car-rental" className="btn btn-gold">
                {"Rent a Car"}
              </Link>
              <div className="cta-tooltip-wrapper">
                <Link
                  href="/trip-finder"
                  className="btn btn-white"
                  title="Interactive Trip Finder — Find your route, vehicle & get an instant estimated price quote in 30 seconds"
                >
                  {"Trip Finder"}
                </Link>
                <div className="cta-tooltip" role="tooltip">
                  <span className="cta-tooltip-badge">{"Instant Quote"}</span>
                  <span>{"Find your route, vehicle & estimated price"}</span>
                </div>
              </div>
            </div>
            <HeroBookedRoutes lang="en" />
          </div>
          <div className="booking-widget">
            <div className="booking-widget-tabs">
              <div className="booking-tab active">
                {"Airport Transfer"}
              </div>
              <div className="booking-tab">
                {"City-to-City"}
              </div>
              <div className="booking-tab">
                {"Day Trip"}
              </div>
              <Link className="booking-tab" href="/calculator">
                {"Price Calculator"}
              </Link>
            </div>
            <h2 className="widget-question">
              {"Where are we picking you up?"}
            </h2>
            <form id="bookingWidget">
              <LocationFields
                lang="en"
                fromLabel={"From"}
                toLabel={"To"}
                fromPlaceholder={"e.g. Marrakech Airport (RAK)"}
                toPlaceholder={"e.g. Marrakech Medina"}
              />
              <div className="field-row">
                <div>
                  <label className="field-label" htmlFor="bw-date">
                    {"Date"}
                  </label>
                  <input id="bw-date" className="field-input" name="date" type="date" />
                </div>
                <div>
                  <label className="field-label" htmlFor="bw-passengers">
                    {"Passengers"}
                  </label>
                  <select id="bw-passengers" className="calc-select" name="passengers">
                    <option>
                      {"1–3 (car)"}
                    </option>
                    <option>
                      {"4–5 (SUV)"}
                    </option>
                    <option>
                      {"6–8 (van)"}
                    </option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"Get my estimated price on WhatsApp"}
              </button>
              <p className="field-note">
                {"Opens WhatsApp with your trip details. No payment needed to get an estimate."}
              </p>
            </form>
          </div>
        </div>
      </HeroCarousel>
      <MostBookedSection lang="en" />
      <section className="section dark intro">
        <div className="wrap split">
          <span className="label">
            {"(02) The service"}
          </span>
          <div>
            <p className="statement">
              {"We believe travel in Morocco should feel calm and certain. One driver, one vehicle, and transparent upfront price estimates confirmed on WhatsApp before you leave."}
            </p>
            <p className="statement muted">
              {"Every journey is planned around your flight, your hotel and your pace. Our drivers know the medinas, the mountain passes and the desert tracks, so you can simply look out of the window."}
            </p>
          </div>
        </div>
        <div className="wrap img-row">
          <div className="ph" style={{ backgroundImage: "url(/img/routes/marrakech-essaouira.webp)" }}></div>
          <div className="ph" style={{ backgroundImage: "url(/img/textures/zellige.webp)" }}></div>
          <div className="ph" style={{ backgroundImage: "url(/img/textures/brass-lantern.webp?v=2)" }}></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">
              {"Popular routes"}
            </h2>
            <p className="statement">
              {"Estimated prices per vehicle, fuel and tolls included. Pick one way or round trip and book in one tap."}
            </p>
          </div>
          <div className="route-cards">
            <Link className="card" href="/blog/marrakech-essaouira">
              <div className="ph light" style={{ backgroundImage: "url(/img/routes/marrakech-essaouira.webp)" }}></div>
              <div className="card-bar">
                <span>
                  {"Marrakech → Essaouira"}
                </span>
                <span className="btn btn-black no-ring" style={{ minWidth: "0", padding: "8px 12px", fontSize: "15px" }}>
                  {"Explore Route"}
                </span>
              </div>
            </Link>
            <Link className="card" href="/blog/sahara-merzouga">
              <div className="ph light" style={{ backgroundImage: "url(/img/hero-tours.webp)" }}></div>
              <div className="card-bar">
                <span>
                  {"Marrakech → Merzouga"}
                </span>
                <span className="btn btn-black no-ring" style={{ minWidth: "0", padding: "8px 12px", fontSize: "15px" }}>
                  {"Explore Route"}
                </span>
              </div>
            </Link>
          </div>
          <RoutePriceTable lang="en" />
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "36px" }}>
            <Link href="/transfers" className="btn btn-gold">
              {"Browse All 119 Route Prices"}
            </Link>
            <Link href="/calculator" className="btn btn-outline">
              {"Open Price Calculator"}
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">
              {"Our services"}
            </h2>
            <p className="statement">
              {"Four ways to travel with us — every one with an estimated price per vehicle, fuel, tolls and air conditioning included."}
            </p>
          </div>
          <ServicesCarousel />
        </div>
      </section>
      <section className="section fleet-section">
        <div className="wrap">
          <Fleet />
        </div>
      </section>
      <HomeCarRental />
      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Marrakech<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fes<i>—</i></span><span>Tangier<i>—</i></span><span>Merzouga<i>—</i></span><span>Marrakech<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fes<i>—</i></span><span>Tangier<i>—</i></span><span>Merzouga<i>—</i></span>
        </div>
      </section>
      <section className="section dark purpose">
        <div className="wrap">
          <div className="purpose-top">
            <div className="purpose-title">
              <h2 className="huge">
                {"We drive Morocco with intention"}
              </h2>
              <Link href="/about" className="btn btn-white">
                {"About us"}
              </Link>
            </div>
            <div className="ph purpose-photo" role="img" aria-label="Black Ford Tourneo on the Atlantic coast road near Agadir at sunset" style={{ backgroundImage: "url(/img/routes/marrakech-agadir.webp)" }}></div>
          </div>
          <div className="split">
            <p className="statement">
              {"A good transfer is one you barely notice: the driver is already waiting, the car is cool and clean, and the price is exactly what you were told."}
            </p>
            <p className="statement muted">
              {"Our drivers are licensed, insured and based in the cities they serve. They speak English and French, and they know which road is quickest — and which one is worth the detour."}
            </p>
          </div>
        </div>
      </section>
      <Reviews />
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">
              {"Notes from the road"}
            </h2>
            <div>
              <p className="statement">
                {"Route guides, prices and practical advice for travelling Morocco with a private driver."}
              </p>
              <Link href="/blog" className="btn btn-black mt-24">
                {"View posts"}
              </Link>
            </div>
          </div>
          <Link className="post-row" href="/blog/agafay-desert">
            <div className="ph light" style={{ backgroundImage: "url(/img/blog/agafay-desert-card.webp)" }}></div>
            <div className="post-right">
              <div>
                <span className="label">
                  {"Day Trips · 2026-11-14"}
                </span>
                <h3 className="mt-16">
                  {"Agafay Desert from Marrakech: day trip, camps and how to get there"}
                </h3>
              </div>
              <div className="read">
                <span>
                  {"Read post"}
                </span>
                <span>
                  {"→"}
                </span>
              </div>
            </div>
          </Link>
          <Link className="post-row" href="/blog/driver-cost">
            <div className="ph light" style={{ backgroundImage: "url(/img/blog/driver-cost-card.webp)" }}></div>
            <div className="post-right">
              <div>
                <span className="label">
                  {"Prices · 2026-10-28"}
                </span>
                <h3 className="mt-16">
                  {"How much does a private driver cost in Morocco?"}
                </h3>
              </div>
              <div className="read">
                <span>
                  {"Read post"}
                </span>
                <span>
                  {"→"}
                </span>
              </div>
            </div>
          </Link>
          <Link className="post-row" href="/blog/day-trips">
            <div className="ph light" style={{ backgroundImage: "url(/img/blog/day-trips-card.webp)" }}></div>
            <div className="post-right">
              <div>
                <span className="label">
                  {"Day Trips · 2026-10-20"}
                </span>
                <h3 className="mt-16">
                  {"Seven day trips from Marrakech with a private driver"}
                </h3>
              </div>
              <div className="read">
                <span>
                  {"Read post"}
                </span>
                <span>
                  {"→"}
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap split">
          <h2 className="heading-lg">
            {"Questions"}
          </h2>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question">
                {"How do transfer prices work?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"All prices shown are transparent estimates per vehicle and are confirmed on WhatsApp before your trip, covering the driver, fuel, tolls and air conditioning."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"What if my flight is delayed?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"We follow your flight and adjust. Up to 45 minutes of waiting after landing is included free."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"How do I pay?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Transfers and day trips under €300 require zero deposit (pay cash in EUR or MAD directly to your driver upon arrival). For multi-day itineraries exceeding €300, a transparent 30% deposit secures your vehicle."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"Can I cancel?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Free cancellation up to 48 hours before pickup."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"Do the drivers speak English?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Yes — English and French, and many also speak Spanish."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"How much does it cost to rent a car in Morocco?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {`Self-drive car rental in Marrakech starts from €${RENTAL_FROM_EUR} per day for economy cars (Dacia Logan, Dacia Sandero Stepway, Renault Clio 5) up to €${RENTAL_MAX_EUR} per day for a Kia Sportage SUV, with a ${RENTAL_MIN_DAYS}-day minimum. Full insurance, unlimited kilometres, and free Marrakech or RAK airport delivery are included.`}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"What do I need to rent a car at Marrakech Airport?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {`Bring a valid foreign driving licence (an International Driving Permit is recommended if not in Latin script), your passport, and a refundable ${RENTAL_DEPOSIT_MAD.toLocaleString("en-US")} MAD (about €${RENTAL_DEPOSIT_EUR}) deposit by credit card hold or cash. An agent delivers the car directly at Marrakech Airport (RAK), your hotel, or riad.`}
              </div>
            </div>
            <Link href="/faq" className="link-arrow mt-24">
              {"All questions →"}
            </Link>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="head" style={{ borderTop: "1px solid var(--rule)", paddingTop: "24px" }}>
            <h2 className="huge">
              {"Start a conversation about your journey."}
            </h2>
            <p className="statement">
              {"Whether you land tomorrow or are planning a week across Morocco, tell us the route and we'll reply on WhatsApp with your quote."}
            </p>
          </div>
          <div className="split">
            <div className="ph light" style={{ backgroundImage: "url(/img/textures/tadelakt.webp)", minHeight: "420px" }}></div>
            <form className="brief" id="briefForm">
              <div className="brief-head">
                <span>
                  {"TRIP BRIEF"}
                </span>
                <span>
                  {"Private Morocco Transfers"}
                </span>
              </div>
              <label className="brief-field">
                <span>
                  {"01)"}
                </span>
                <input name="name" placeholder="Name" required />
              </label>
              <label className="brief-field">
                <span>
                  {"02)"}
                </span>
                <input name="email" type="email" placeholder="Email" />
              </label>
              <label className="brief-field">
                <span>
                  {"03)"}
                </span>
                <select name="service">
                  <option>
                    {"Airport transfer"}
                  </option>
                  <option>
                    {"City-to-city"}
                  </option>
                  <option>
                    {"Day trip"}
                  </option>
                  <option>
                    {"Private tour"}
                  </option>
                </select>
              </label>
              <label className="brief-field">
                <span>
                  {"04)"}
                </span>
                <input name="route" placeholder="Route — from / to" required />
              </label>
              <label className="brief-field">
                <span>
                  {"05)"}
                </span>
                <input name="date" placeholder="Date and passengers" />
              </label>
              <label className="brief-field">
                <span>
                  {"06)"}
                </span>
                <textarea name="notes" placeholder="Tell us more"></textarea>
              </label>
              <button type="submit" className="btn btn-black btn-lg">
                {"Submit on WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
