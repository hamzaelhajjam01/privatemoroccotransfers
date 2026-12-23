import type { Metadata } from "next";
import Fleet from "@/components/Fleet";
import Reviews from "@/components/Reviews";
import HeroBookingSteps from "@/components/HeroBookingSteps";
import PaxStepper from "@/components/PaxStepper";
import ServicesCarousel from "@/components/ServicesCarousel";
import Link from "next/link";
import HeroCarousel, { HeroLines } from "@/components/HeroCarousel";
import { HeroRatingBadge, HeroTrustChecks } from "@/components/HeroTrustBlock";
import MostBookedSection from "@/components/MostBookedSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import LocationFields from "@/components/LocationFields";
import RoutePriceTable from "@/components/RoutePriceTable";
import RouteLinks from "@/components/RouteLinks";
import routePrices from "@/content/route-prices.json";
import CompareTable from "@/components/CompareTable";
import TransferIncludes from "@/components/TransferIncludes";
import HomeCarRental, { FEATURED_RENTAL_CARS } from "@/components/HomeCarRental";
import { RENTAL_CARS, RENTAL_MIN_DAYS } from "@/content/rental-cars";
import ConsentCheck from "@/components/ConsentCheck";

const RENTAL_PRICES = RENTAL_CARS.map((c) => c.priceEur);
const RENTAL_FROM_EUR = Math.min(...RENTAL_PRICES);
const RENTAL_MAX_EUR = Math.max(...RENTAL_PRICES);

/** Marrakech Airport to the medina, the cheapest airport pickup. */
const AIRPORT_FROM_EUR = routePrices.find((r) => r.slug === "marrakech-airport-to-marrakech")?.price_sedan ?? 32;

export const metadata: Metadata = {
  title: { absolute: "Morocco Airport Transfers & Private Driver | Fixed Prices" },
  description: `Private transfers across Morocco at fixed prices. Airport pickups from €${AIRPORT_FROM_EUR} per car, city-to-city rides and day trips. Book on WhatsApp, free cancellation.`,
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
    description: "Reliable private driver and transfers across Morocco with transparent fixed prices. Airport pickups, intercity routes, and day trips. Licensed English-speaking drivers, 24/7 WhatsApp booking.",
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
        text: "All prices shown are fixed prices per vehicle and are confirmed on WhatsApp before your trip, covering the driver, fuel, tolls and air conditioning.",
      },
    },
    {
      "@type": "Question",
      name: "What if my flight is delayed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We follow your flight in real time and adjust pickup automatically. Waiting after landing is free, however long it takes.",
      },
    },
    {
      "@type": "Question",
      name: "Will the driver take us to shops or carpet sellers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Never. Our No-Detour Guarantee means your driver only goes where you asked, with no shopping or commission stops. If he makes a stop you did not ask for, your ride is free.",
      },
    },
    {
      "@type": "Question",
      name: "Are child seats free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Baby seats, child seats and boosters are free, as many as you need. Tell us your children's ages when you book.",
      },
    },
    {
      "@type": "Question",
      name: "How do I pay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Transfers and day trips under €500 require zero deposit (pay cash in EUR or MAD directly to your driver upon arrival). For multi-day itineraries of €500 or more, a transparent 30% deposit secures your vehicle.",
      },
    },
    {
      "@type": "Question",
      name: "Can I cancel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Free cancellation up to 24 hours before pickup.",
      },
    },
    {
      "@type": "Question",
      name: "Do the drivers speak English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — English and French, and many also speak Spanish or Italian.",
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
        text: `Bring a valid foreign driving licence (an International Driving Permit is recommended if not in Latin script), your passport, and a refundable security deposit by credit card hold or cash (we confirm the amount when you book). An agent delivers the car directly at Marrakech Airport (RAK), your hotel, or riad.`,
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
            <HeroLines />
            <HeroRatingBadge lang="en" />
            <h1 className="hero-title">
              {"Your private driver in Morocco, "}
              <span>{"waiting at arrivals with your name."}</span>
            </h1>
            <p className="hero-lead">
              {"One fixed price per car, confirmed on WhatsApp before you travel. Pay your driver in cash, euros or dirhams."}
            </p>
            <HeroTrustChecks lang="en" />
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
                <PaxStepper lang="en" label={"Passengers"} />
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"Book now"}
              </button>
              <p className="field-note">
                {"Free quote, no payment needed. We reply with your fixed price on WhatsApp."}
              </p>
            </form>
            <HeroBookingSteps lang="en" />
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
              {"We believe travel in Morocco should feel calm and certain. One driver, one vehicle, and fixed upfront prices confirmed on WhatsApp before you leave."}
            </p>
            <p className="statement muted">
              {"Every journey is planned around your flight, your hotel and your pace. Our drivers know the medinas, the mountain passes and the desert tracks, so you can simply look out of the window."}
            </p>
          </div>
        </div>
        <div className="wrap img-row">
          <div className="ph" data-bg="/img/routes/marrakech-essaouira.webp"></div>
          <div className="ph" data-bg="/img/textures/zellige.webp"></div>
          <div className="ph" data-bg="/img/textures/brass-lantern.webp?v=2"></div>
        </div>
      </section>
      <section id="prices" style={{ scrollMarginTop: "112px" }} className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">
              {"Popular routes"}
            </h2>
            <p className="statement">
              {"Fixed prices per vehicle, fuel and tolls included. Pick one way or round trip and book in one tap."}
            </p>
          </div>
          <RoutePriceTable lang="en" />
          <p style={{ marginTop: "20px", fontSize: "15px", color: "var(--muted)" }}>
            {"Route guides: "}
            <Link href="/blog/marrakech-essaouira">{"Marrakech to Essaouira"}</Link>
            {" · "}
            <Link href="/blog/sahara-merzouga">{"Marrakech to the Sahara (Merzouga)"}</Link>
          </p>
          <TransferIncludes lang="en" />
          <div className="rl-head">
            <h2 className="heading-lg">{"Routes and prices"}</h2>
            <p>{"Fixed price per car for 1–4 passengers, one way. Open a route for van and minibus prices."}</p>
          </div>
          <RouteLinks />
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
      <CompareTable />
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">
              {"Our services"}
            </h2>
            <p className="statement">
              {"Four ways to travel with us — every one with a fixed price per vehicle, fuel, tolls and air conditioning included."}
            </p>
          </div>
          <ServicesCarousel />
        </div>
      </section>
      <section className="section fleet-section">
        <div className="wrap">
          <Fleet scroll />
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
            <div className="ph purpose-photo" role="img" aria-label="Black Ford Tourneo on the Atlantic coast road near Agadir at sunset" data-bg="/img/routes/marrakech-agadir.webp"></div>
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
            <div className="ph light" data-bg="/img/blog/agafay-desert-card.webp"></div>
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
            <div className="ph light" data-bg="/img/blog/driver-cost-card.webp"></div>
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
            <div className="ph light" data-bg="/img/blog/day-trips-card.webp"></div>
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
                {"All prices shown are fixed prices per vehicle and are confirmed on WhatsApp before your trip, covering the driver, fuel, tolls and air conditioning."}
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
                {"We follow your flight and adjust. Waiting after landing is free, however long it takes."}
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
                {"Transfers and day trips under €500 require zero deposit (pay cash in EUR or MAD directly to your driver upon arrival). For multi-day itineraries of €500 or more, a transparent 30% deposit secures your vehicle."}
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
                {"Free cancellation up to 24 hours before pickup."}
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
                {"Yes — English and French, and many also speak Spanish or Italian."}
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
                {`Bring a valid foreign driving licence (an International Driving Permit is recommended if not in Latin script), your passport, and a refundable security deposit by credit card hold or cash (we confirm the amount when you book). An agent delivers the car directly at Marrakech Airport (RAK), your hotel, or riad.`}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"Will the driver take us to shops or carpet sellers?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Never. Our No-Detour Guarantee means your driver only goes where you asked, with no shopping or commission stops. If he makes a stop you did not ask for, your ride is free."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"Are child seats free?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Yes. Baby seats, child seats and boosters are free, as many as you need. Tell us your children's ages when you book."}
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
            <div className="ph light" data-bg="/img/textures/tadelakt.webp" style={{ minHeight: "420px" }}></div>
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
              <ConsentCheck lang="en" id="bf-consent" />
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
