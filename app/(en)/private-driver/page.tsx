import type { Metadata } from "next";
import Link from "next/link";
import CompareTable from "@/components/CompareTable";
import Icon from "@/components/Icon";
import IncludedPerks from "@/components/IncludedPerks";
import Reviews from "@/components/Reviews";
import StickyDayRateBar from "@/components/StickyDayRateBar";
import routeData from "@/content/route-prices.json";
import { SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Private Driver in Morocco from €150 a Day | Fixed Prices" },
  description:
    "Hire a private driver in Morocco from €150 a day per vehicle, with fuel, tolls and an English-speaking driver included. One transfer, a day or your whole trip.",
  alternates: {
    canonical: `${SITE_URL}/private-driver`,
  },
};

type RoutePrice = { slug: string; duration: string; price_sedan: number; price_van: number; price_minibus: number };
const routes = routeData as RoutePrice[];
const route = (slug: string) => {
  const r = routes.find((x) => x.slug === slug);
  if (!r) throw new Error(`Missing route price: ${slug}`);
  return r;
};
const airport = route("marrakech-airport-to-marrakech");
const essaouira = route("marrakech-to-essaouira");

/** Day rates: the same figures as the driver cost guide (content/blog/driver-cost.tsx). */
const DAY_RATES = [
  { car: "Comfort sedan", pax: "1–4 passengers", day: "€150–220", airport: `€${airport.price_sedan}`, essaouira: `€${essaouira.price_sedan}` },
  { car: "SUV / 4x4", pax: "1–4 passengers", day: "€185–240", airport: "On request", essaouira: "On request" },
  { car: "Van (e.g. Mercedes Vito)", pax: "5–7 passengers", day: "€190–240", airport: `€${airport.price_van}`, essaouira: `€${essaouira.price_van}` },
  { car: "Minibus (e.g. Mercedes Sprinter)", pax: "8–12 passengers", day: "€260–300", airport: `€${airport.price_minibus}`, essaouira: `€${essaouira.price_minibus}` },
];

/** Same prices as /day-trips and /multi-day-tours. */
const DAY_TRIPS = [
  { name: "Ourika Valley", note: "Half or full day", price: "€140" },
  { name: "Agafay Desert", note: "Afternoon to sunset", price: "€140" },
  { name: "Imlil and the High Atlas", note: "Full day", price: "€150" },
  { name: "Ouzoud Waterfalls", note: "Full day", price: "€195" },
  { name: "Essaouira", note: "Full day", price: "€215" },
  { name: "Aït Ben Haddou and Ouarzazate", note: "Full day over the Tizi n'Tichka pass", price: "€285" },
];
const TOURS = [
  { name: "Marrakech, Merzouga dunes, Marrakech", note: "3 days", price: "€555" },
  { name: "Fes to Marrakech through the desert", note: "3 or 4 days", price: "€670" },
  { name: "Draa Valley and the Sahara, slower pace", note: "4 days", price: "€740" },
  { name: "Imperial cities: Rabat, Meknes, Fes", note: "5 days", price: "€920" },
  { name: "Grand circuit: Sahara, Fes, Chefchaouen", note: "7 days", price: "€1,290" },
];

const BOOK_MESSAGE = "Hello, I'd like to book a private driver in Morocco.";

const HERO_POINTS = [
  "No shop stops, or the ride is free",
  "Free drinks and Moroccan cookies on board",
  "Free cancellation up to 24h, no deposit under €500",
];

const INCLUDED = [
  "A licensed driver who speaks English and French",
  "Fuel and all motorway tolls",
  "Your own air-conditioned car, never shared",
  "Child seats, free, as many as you need",
  "Photo, coffee and lunch stops where you want them",
  "Free drinks and Moroccan cookies",
  "Same price day or night",
  "Driver's name, photo, WhatsApp and plate number the evening before",
  "On multi-day trips, the driver's room and meals",
];
const NOT_INCLUDED = [
  "Entrance tickets and licensed local guides",
  "Your own hotels and meals",
  "Tips, which are welcome but never required",
];

const FAQ = [
  {
    q: "How much does a private driver in Morocco cost?",
    a: `A full day costs €150 to €220 in a sedan for 1 to 4 people, €190 to €240 in a van for 5 to 7, and €260 to €300 in a minibus for 8 to 12. One-way transfers start at €${airport.price_sedan} from Marrakech airport to the medina and €${essaouira.price_sedan} from Marrakech to Essaouira. Prices are per vehicle, with the driver, fuel and tolls included.`,
  },
  {
    q: "Why does the day rate vary?",
    a: "Distance. A day close to Marrakech is at the lower end, and a long mountain or desert stage is at the upper end. Send us your plan and we confirm one fixed price in writing before you travel.",
  },
  {
    q: "Can I hire the same driver for my whole trip?",
    a: "Yes. The same driver and car stay with you from the first day to the last. The driver's accommodation and meals are included in the fixed price, so you don't need to arrange anything for them.",
  },
  {
    q: "Do your drivers speak English?",
    a: "Yes. Our drivers speak English and French, and Spanish- or Italian-speaking drivers are available on request. Tell us your language when you book.",
  },
  {
    q: "Is a private driver the same as a tour guide?",
    a: "No. Your driver takes you from place to place, suggests stops and waits while you visit. Inside a medina or a monument you need a licensed local guide, which you can book for a few hours in cities like Fes and Marrakech.",
  },
  {
    q: "Can I change the plan during the trip?",
    a: "Small changes, such as an extra viewpoint or a longer lunch, are fine: just ask your driver. If a change adds a lot of distance or another day, message us first and we agree the price with you before you go.",
  },
  {
    q: "Will the driver take me to shops?",
    a: "Not unless you ask. Our No-Detour Guarantee means no carpet shops and no commission stops. If your driver makes a stop you didn't ask for, the ride is free.",
  },
  {
    q: "Do I need to pay a deposit?",
    a: "Not for bookings under €500: you pay your driver on the day. Bookings of €500 or more need a 30% deposit to confirm, and you pay the rest in Morocco. Cancellation is free up to 24 hours before pickup.",
  },
];

const USE_CASES = [
  {
    href: "/airport-transfers",
    title: "Airport pickups",
    desc: "Meet & greet with a name sign, free flight tracking and unlimited free waiting at every Moroccan airport.",
    img: "/img/blog/airport-transfer.webp",
  },
  {
    href: "/city-to-city",
    title: "City-to-city journeys",
    desc: "Direct private transfers between Marrakech, Casablanca, Fes, Agadir, Essaouira and Ouarzazate, with photo stops on the way.",
    img: "/img/routes/marrakech-essaouira.webp",
  },
  {
    href: "/day-trips",
    title: "Day trips with a driver",
    desc: "A driver for the whole day — Ourika Valley, Ouzoud Waterfalls, Agafay Desert or Aït Ben Haddou — back to your hotel by evening.",
    img: "/img/blog/day-trips.webp",
  },
  {
    href: "/multi-day-tours",
    title: "Multi-day private tours",
    desc: "The same driver for 3 to 10 days across the Sahara, the imperial cities and the Atlas, at a fixed price per vehicle.",
    img: "/img/routes/marrakech-merzouga.webp",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Private Driver in Morocco", item: `${SITE_URL}/private-driver` },
      ],
    },
    {
      "@type": "Service",
      name: "Private Driver in Morocco",
      serviceType: "Private chauffeur hire",
      description:
        "Hire a private driver and vehicle in Morocco for one transfer, a full day from €150 or a multi-day tour. Fixed price per vehicle, licensed English-speaking drivers.",
      url: `${SITE_URL}/private-driver`,
      provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL, telephone: `+${WHATSAPP_NUMBER}` },
      areaServed: { "@type": "Country", name: "Morocco" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "EUR",
        lowPrice: "27",
        highPrice: "1475",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/private-driver`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function PrivateDriverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero pd-hero">
        <div className="container pd-hero-grid">
          <div className="breadcrumb">
            <Link href="/">{"Home"}</Link>
            <span className="breadcrumb-sep">{"/"}</span>
            <span>{"Private Driver in Morocco"}</span>
          </div>
          <div className="pd-hero-text">
            <p className="pd-hero-rating">{"★ 5.0 rated on Google · 900+ transfers in 2026"}</p>
            <h1 className="heading-xl" style={{ color: "var(--white)" }}>
              {"Private Driver in Morocco"}
            </h1>
            <p className="hero-sub">
              {"Your own car and English-speaking driver, from €150 a day. One price per car, fuel and tolls included."}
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
              <Link href="/calculator" className="btn btn-outline-white btn-lg">
                {"Price Calculator"}
              </Link>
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

      <IncludedPerks />

      <section className="section">
        <div className="container">
          <span className="section-label">{"Prices"}</span>
          <h2 className="heading-lg">{"What a private driver costs"}</h2>
          <p className="statement pd-lead">
            {"You pay for the car, not per person, so four people in a sedan pay the same as one. The day rate depends on how far you drive, and we confirm your exact price in writing before you travel."}
          </p>
          <div className="pd-scroll">
            <table className="pd-table">
              <thead>
                <tr>
                  <th scope="col">{"Vehicle"}</th>
                  <th scope="col">{"Full day"}</th>
                  <th scope="col">
                    <Link href="/transfers/marrakech-airport-to-marrakech">{"Marrakech airport to medina"}</Link>
                  </th>
                  <th scope="col">
                    <Link href="/transfers/marrakech-to-essaouira">{"Marrakech to Essaouira"}</Link>
                  </th>
                </tr>
              </thead>
              <tbody>
                {DAY_RATES.map((r) => (
                  <tr key={r.car}>
                    <th scope="row">
                      {r.car}
                      <small>{r.pax}</small>
                    </th>
                    <td data-col="Full day"><b>{r.day}</b></td>
                    <td data-col="Marrakech airport to medina">{r.airport}</td>
                    <td data-col="Marrakech to Essaouira">{r.essaouira}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pd-note">
            {"Looking for another route? See "}
            <Link href="/transfers">{"all 119 route prices"}</Link>
            {" or read the full "}
            <Link href="/blog/driver-cost">{"private driver cost guide"}</Link>
            {"."}
          </p>

          <div className="pd-two">
            <div>
              <h3>{"Included in the price"}</h3>
              <ul className="pd-yes">{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>{"Not included"}</h3>
              <ul className="pd-no">{NOT_INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section">
        <div className="container">
          <span className="section-label">{"Trip ideas"}</span>
          <h2 className="heading-lg">{"Where a driver can take you"}</h2>
          <div className="pd-two">
            <div>
              <h3>{"Day trips from Marrakech"}</h3>
              <p className="pd-sub">{"Starting return price per vehicle. The driver waits while you visit."}</p>
              <ul className="pd-list">
                {DAY_TRIPS.map((d) => (
                  <li key={d.name}><span>{d.name}<small>{d.note}</small></span><b>{d.price}</b></li>
                ))}
              </ul>
              <Link href="/day-trips" className="btn btn-outline">{"See day trips"}</Link>
            </div>
            <div>
              <h3>{"Several days, same driver"}</h3>
              <p className="pd-sub">{"Starting price per vehicle. The driver's room and meals are included; you choose your own hotels."}</p>
              <ul className="pd-list">
                {TOURS.map((d) => (
                  <li key={d.name}><span>{d.name}<small>{d.note}</small></span><b>{d.price}</b></li>
                ))}
              </ul>
              <Link href="/multi-day-tours" className="btn btn-outline">{"See multi-day tours"}</Link>
            </div>
          </div>
          <p className="pd-note">
            {"Still planning? Our "}
            <Link href="/blog/morocco-itinerary-private-driver">{"Morocco itineraries with a private driver"}</Link>
            {" show realistic driving times day by day."}
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <span className="section-label">{"Driver or rental car?"}</span>
          <h2 className="heading-lg">{"When a driver makes sense, and when it doesn't"}</h2>
          <div className="pd-two">
            <div>
              <h3>{"Hire a driver if"}</h3>
              <ul className="pd-yes">
                <li>{"You are visiting the Sahara, the Atlas or Essaouira, where there is no train."}</li>
                <li>{"You are a family or a group sharing one car."}</li>
                <li>{"You land late, or with a lot of luggage."}</li>
                <li>{"You would rather not drive in medina traffic or on mountain passes."}</li>
              </ul>
            </div>
            <div>
              <h3>{"Choose something else if"}</h3>
              <ul className="pd-no">
                <li>
                  {"You travel alone between Casablanca, Rabat, Fes and Marrakech: the train costs less. See "}
                  <Link href="/blog/getting-around-morocco">{"transportation in Morocco"}</Link>
                  {"."}
                </li>
                <li>
                  {"You enjoy driving abroad and want the lowest daily cost: "}
                  <Link href="/car-rental">{"rent a car"}</Link>
                  {" instead."}
                </li>
                <li>{"You are staying inside one medina for a few days: you will walk everywhere."}</li>
              </ul>
            </div>
          </div>
          <p className="pd-note">
            {"Coming from the US? Read our "}
            <Link href="/blog/private-driver-morocco-guide">{"guide to hiring a driver for American travelers"}</Link>
            {", with tips on paying in dollars and landing in Casablanca."}
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <span className="section-label">{"How it works"}</span>
          <h2 className="heading-lg">{"Book your driver on WhatsApp"}</h2>
          <ol className="pd-steps">
            <li><b>{"Send your plan"}</b>{"Your dates, places, number of people and bags. A rough idea is enough."}</li>
            <li><b>{"Get one fixed price"}</b>{"We reply in minutes, and help with the route if you are not sure."}</li>
            <li><b>{"Meet your driver"}</b>{"You receive the driver's name, photo, WhatsApp number and plate number the evening before."}</li>
          </ol>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{"Services"}</span>
              <h2 className="heading-lg">{"Hire a driver for any part of your trip"}</h2>
            </div>
            <Link href="/transfers" className="btn btn-outline">
              {"All 119 Routes & Rates"}
            </Link>
          </div>
          <div className="listing-grid">
            {USE_CASES.map((u) => (
              <div className="listing-card" key={u.href}>
                <div className="listing-img" data-bg={u.img}>
                  <span className="listing-fixed-badge">{"Fixed Price"}</span>
                </div>
                <div className="listing-body">
                  <h3 className="listing-title">
                    <Link href={u.href}>{u.title}</Link>
                  </h3>
                  <p style={{ color: "var(--grey-500)", fontSize: "0.9rem", marginBottom: "16px" }}>{u.desc}</p>
                  <Link href={u.href} className="btn btn-black" style={{ padding: "10px 18px", fontSize: "0.72rem", minWidth: "0" }}>
                    {`See ${u.title.toLowerCase()}`}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CompareTable />
      <section className="section faq" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{"Common Questions"}</span>
              <h2 className="heading-lg">{"Hiring a private driver in Morocco: your questions"}</h2>
            </div>
          </div>
          <div className="faq-list" style={{ maxWidth: "800px" }}>
            {FAQ.map((f) => (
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
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"Get your fixed price now"}</h2>
          <p>{"No obligation, no payment needed. We reply in minutes."}</p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa={BOOK_MESSAGE}>
              {"Message Us on WhatsApp"}
            </button>
            <Link href="/calculator" className="btn btn-outline-white btn-lg">
              {"Price Calculator"}
            </Link>
          </div>
        </div>
      </section>

      <StickyDayRateBar label="Private driver" price="€150 / day" message={BOOK_MESSAGE} />
    </>
  );
}
