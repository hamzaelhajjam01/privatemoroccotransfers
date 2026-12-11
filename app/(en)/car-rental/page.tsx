import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { rentalAlternates, RENTAL_CONV, RENTAL_SWATCH } from "@/lib/rental-i18n";
import RentalModelCard from "@/components/RentalModelCard";
import RentalStickyBar from "@/components/RentalStickyBar";
import {
  RENTAL_CARS,
  RENTAL_MIN_DAYS,
  RENTAL_DELIVERY_OUTSIDE_MAD,
  type RentalCategory,
} from "@/content/rental-cars";

const MAD_PER_EUR = 11;
const prices = RENTAL_CARS.map((c) => c.priceEur);
const fromPrice = Math.min(...prices);
const maxPrice = Math.max(...prices);
const fmtMad = (n: number) => n.toLocaleString("en-US");
const deliveryEur = Math.round(RENTAL_DELIVERY_OUTSIDE_MAD / MAD_PER_EUR / 5) * 5;
const deliveryText = `${fmtMad(RENTAL_DELIVERY_OUTSIDE_MAD)} MAD (about €${deliveryEur})`;

export const metadata: Metadata = {
  title: { absolute: "Car Rental Marrakech & Morocco – Full Insurance, Unlimited km" },
  description: `Rent a car in Marrakech and across Morocco from €${fromPrice}/day: full insurance, unlimited km, free delivery at Marrakech airport. Foreign licences OK.`,
  alternates: rentalAlternates(SITE_URL, "en"),
  openGraph: {
    title: "Car Rental Marrakech & Morocco – Full Insurance, Unlimited km",
    description: `Rent a car in Marrakech and across Morocco from €${fromPrice}/day with full insurance, unlimited km and free delivery in Marrakech.`,
    url: `${SITE_URL}/car-rental`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/img/rental/06-kia-sportage-silver.webp", width: 900, height: 600, alt: "Kia Sportage rental car in Morocco" }],
  },
};

const faqs: { q: string; a: string }[] = [
  {
    q: "How much does it cost to rent a car in Morocco?",
    a: `Our rental cars cost from €${fromPrice} per day for an economy car (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) up to €${maxPrice} per day for a Kia Sportage SUV. Prices include full insurance and unlimited kilometres. The minimum rental is ${RENTAL_MIN_DAYS} days.`,
  },
  {
    q: "What is included in the rental price?",
    a: "Full insurance, unlimited kilometres and free delivery anywhere in Marrakech, including Marrakech airport, your hotel or the nearest point to your riad. An agent meets you with the car, explains everything and completes the paperwork.",
  },
  {
    q: "Is there a deposit?",
    a: "Yes, a refundable security deposit. It can be held on your credit card (blocked, not charged) or paid in cash, and it is released when you return the car. The amount depends on the car: we confirm it on WhatsApp when you book.",
  },
  {
    q: "Can I rent a car in Morocco with a foreign driving licence?",
    a: "Yes, foreign driving licences are accepted. Bring your licence and passport. If your licence is not in Latin script, an International Driving Permit is recommended. Ask us on WhatsApp about the minimum driver age.",
  },
  {
    q: "Can the car be delivered outside Marrakech?",
    a: `Yes. Delivery is free in Marrakech, including Marrakech airport. Anywhere else in Morocco, for example Casablanca, Agadir or Fes, delivery costs ${deliveryText}. Tell us the address and time when you book.`,
  },
  {
    q: "What is the minimum rental period?",
    a: `${RENTAL_MIN_DAYS} days. For longer rentals, ask us on WhatsApp for a price for your exact dates.`,
  },
  {
    q: "Should I rent a car or hire a private driver in Morocco?",
    a: "Rent a car if you are a confident driver and want full freedom on your own schedule. A private driver is easier in big cities, on long mountain roads and for airport arrivals, and you don't need to find parking near the medina. We offer both, so you can mix them, for example a driver from the airport and a rental car for the coast.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Car Rental", item: `${SITE_URL}/car-rental` },
      ],
    },
    {
      "@type": "Service",
      name: "Car Rental in Morocco",
      serviceType: "Car rental",
      description: "Self-drive car rental in Marrakech and across Morocco with full insurance, unlimited kilometres and delivery to Marrakech airport, hotels and riads.",
      url: `${SITE_URL}/car-rental`,
      areaServed: "Morocco",
      provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "EUR",
        lowPrice: String(fromPrice),
        highPrice: String(maxPrice),
        offerCount: String(RENTAL_CARS.length),
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(fromPrice),
          priceCurrency: "EUR",
          unitCode: "DAY",
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" },
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const CONV = RENTAL_CONV.en;
const HERO = RENTAL_CARS.find((c) => c.id === "renault-clio-5-black") ?? RENTAL_CARS[0];

/** One card per model and price; colours become swatches on the card. */
function groupByModel(cars: typeof RENTAL_CARS) {
  const out: { model: string; priceEur: number; seats: number; cars: typeof RENTAL_CARS }[] = [];
  for (const c of cars) {
    const g = out.find((x) => x.model === c.model && x.priceEur === c.priceEur);
    if (g) g.cars.push(c);
    else out.push({ model: c.model, priceEur: c.priceEur, seats: c.seats, cars: [c] });
  }
  return out;
}

const CATEGORIES: { key: RentalCategory; title: string; note: string }[] = [
  { key: "Economy", title: "Economy cars", note: "Easy to drive and park, ideal for cities and the coast." },
  { key: "Compact", title: "Compact", note: "The newest Renault Clio, comfortable on motorways." },
  { key: "SUV", title: "SUV", note: "Higher driving position, great for the Atlas and rough roads." },
  { key: "Large SUV", title: "Large SUV", note: "More space and comfort for families and long road trips." },
];

export default function CarRentalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero rental-hero">
        <div className="container rental-hero-grid">
          <div className="rental-hero-text">
            <div className="breadcrumb">
              <Link href="/">{"Home"}</Link>
              <span className="breadcrumb-sep">{"/"}</span>
              <span>{"Car Rental"}</span>
            </div>
            <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
            <span className="section-label" style={{ color: "var(--gold)" }}>
              {"Self-drive · Full insurance · Unlimited km"}
            </span>
            <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
              {"Car Rental in Marrakech & Morocco"}
            </h1>
            <p className="hero-sub">
              {`Rent a car from €${fromPrice} per day with full insurance and unlimited kilometres, delivered free to your hotel, riad or Marrakech airport.`}
            </p>
            <div className="rental-hero-cta">
              <a href="#cars" className="btn btn-gold btn-lg">{CONV.chooseCar}</a>
              <button className="btn btn-outline-white btn-lg" data-wa="Hello! I'd like to rent a car in Morocco. My dates are: ... Pickup place: ...">
                {CONV.askWa}
              </button>
            </div>
            <p className="rental-hero-rating"><span aria-hidden="true">★★★★★</span> {CONV.rating}</p>
          </div>
          <div className="rental-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={HERO.img} alt={`${HERO.model} rental car, from €${HERO.priceEur} per day in Marrakech`} width={900} height={600} fetchPriority="high" />
            <span className="rental-hero-price">{`From €${fromPrice}`}<small>{"/day"}</small></span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <p style={{ maxWidth: "820px", fontSize: "17px", lineHeight: 1.7 }}>
            {`Explore Morocco at your own pace. Rent a car in Marrakech and across Morocco from €${fromPrice} per day for a Dacia Logan or Renault Clio, up to €${maxPrice} per day for a Kia Sportage SUV. Full insurance and unlimited kilometres are always included, foreign driving licences are welcome, and we bring the car to you: an agent meets you at Marrakech airport, your hotel or your riad and hands over the keys.`}
          </p>
          <ul className="listing-includes" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "8px 24px", marginTop: "24px", maxWidth: "900px" }}>
            <li>{"Full insurance included"}</li>
            <li>{"Unlimited kilometres"}</li>
            <li>{"Free delivery in Marrakech"}</li>
            <li>{"Delivery anywhere in Morocco"}</li>
            <li>{"Foreign licences accepted"}</li>
            <li>{"Keys handed over by our agent"}</li>
          </ul>
        </div>
      </section>

      <div id="cars" style={{ scrollMarginTop: "90px" }}>
      {CATEGORIES.map((cat) => {
        const models = groupByModel(RENTAL_CARS.filter((c) => c.category === cat.key));
        if (models.length === 0) return null;
        return (
          <section className="section" key={cat.key} style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-label">{`From €${Math.min(...models.map((m) => m.priceEur))} / day`}</span>
                  <h2 className="heading-lg">{cat.title}</h2>
                  <p style={{ color: "var(--muted)", marginTop: "8px" }}>{cat.note}</p>
                </div>
              </div>
              <div className="listing-grid">
                {models.map((m) => (
                  <RentalModelCard
                    key={m.model}
                    title={m.model}
                    badge={cat.title}
                    tags={[`${m.seats} seats`, `Min. ${RENTAL_MIN_DAYS} days`]}
                    includes={["Full insurance", "Unlimited km", "Free delivery in Marrakech"]}
                    fromWord="From"
                    price={`€${m.priceEur} (${fmtMad(m.priceEur * MAD_PER_EUR)} MAD)`}
                    perDayLine={`per day · ${RENTAL_MIN_DAYS} days: €${m.priceEur * RENTAL_MIN_DAYS}`}
                    weekLine={CONV.week(`€${m.priceEur * 7}`)}
                    bookLabel="Book"
                    colourLabel={CONV.colour}
                    variants={m.cars.map((car) => ({
                      id: car.id,
                      colourLabel: car.colour,
                      swatch: RENTAL_SWATCH[car.colour] ?? "#888",
                      img: car.img,
                      alt: `${car.model} rental car in ${car.colour}, available in Marrakech`,
                      wa: `Hello! I'd like to rent the ${car.model} (${car.colour}, €${car.priceEur}/day). My dates are: ... Pickup place: ...`,
                      rental: JSON.stringify({
                        model: car.model,
                        colour: car.colour,
                        priceEur: car.priceEur,
                        minDays: RENTAL_MIN_DAYS,
                        deliveryOutsideMad: RENTAL_DELIVERY_OUTSIDE_MAD,
                      }),
                    }))}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      </div>

      <section className="section" style={{ background: "var(--grey-100)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{"Simple booking"}</span>
              <h2 className="heading-lg">{"How renting with us works"}</h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            <div>
              <h3 style={{ fontSize: "1.05em", marginBottom: "8px" }}>{"1. Book on WhatsApp"}</h3>
              <p style={{ color: "var(--muted)" }}>{"Send us the car you'd like, your dates and where you want to pick it up. We confirm availability and the total price."}</p>
            </div>
            <div>
              <h3 style={{ fontSize: "1.05em", marginBottom: "8px" }}>{"2. Meet the agent"}</h3>
              <p style={{ color: "var(--muted)" }}>{`An agent from our partner rental agency meets you with the car, checks it with you, signs the rental contract and takes the refundable deposit (card hold or cash).`}</p>
            </div>
            <div>
              <h3 style={{ fontSize: "1.05em", marginBottom: "8px" }}>{"3. Drive and return"}</h3>
              <p style={{ color: "var(--muted)" }}>{"Enjoy unlimited kilometres with full insurance. Return the car at the agreed place and time, and your deposit is released."}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <span className="section-label">{"Rent or hire a driver?"}</span>
              <h2 className="heading-lg">{"Not sure about driving in Morocco?"}</h2>
              <p style={{ marginTop: "16px", lineHeight: 1.7 }}>
                {"Main roads and motorways are good, but city traffic is busy, medinas are car-free and mountain roads take concentration. If you'd rather sit back, we also offer "}
                <Link href="/private-driver">{"private drivers"}</Link>
                {", "}
                <Link href="/airport-transfers">{"airport transfers"}</Link>
                {" and "}
                <Link href="/day-trips">{"day trips"}</Link>
                {" at fixed prices. Compare both in our guide "}
                <Link href="/blog/rent-a-car-in-morocco">{"Rent a car in Morocco or hire a driver?"}</Link>
                {"."}
              </p>
            </div>
            <div>
              <span className="section-label">{"Questions"}</span>
              <div className="faq-list mt-24">
                {faqs.map((f) => (
                  <div className="faq-item" key={f.q}>
                    <div className="faq-question">
                      {f.q}
                      <span className="faq-icon">{"+"}</span>
                    </div>
                    <div className="faq-answer">{f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"Ready to rent a car?"}</h2>
          <p>{"Tell us the car, your dates and your pickup place on WhatsApp, and we'll confirm availability and your total price."}</p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello! I'd like to rent a car in Morocco. My dates are: ... Pickup place: ...">
              {"Book on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
      <RentalStickyBar price={`From €${fromPrice}/day`} label={CONV.sticky} />
    </>
  );
}
