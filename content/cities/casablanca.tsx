import Fleet from "@/components/Fleet";
import Link from "next/link";
import { getRoutePriceEur } from "@/lib/pricing";

const cmnRak = getRoutePriceEur("casablanca-airport-to-marrakech", 159);
const casRak = getRoutePriceEur("casablanca-to-marrakech", 177);
const cmnCity = getRoutePriceEur("casablanca-airport-to-casablanca", 59);
const casFes = getRoutePriceEur("casablanca-to-fes", 223);

export const title = "Private Driver in Casablanca, Morocco | Private Morocco Transfers";
export const description = "Professional private driver in Casablanca, Morocco. Fixed prices for airport transfers, city-to-city and day trips. The Economic Capital.";

export const faqs = [
  {
    q: "How much does a private driver cost in Casablanca?",
    a: `Airport transfers from Casablanca Airport (CMN) to Casablanca city start from €${cmnCity.eur} (${cmnCity.mad.toLocaleString("en-US")} MAD) for a comfort sedan, and direct CMN to Marrakech transfers start from €${cmnRak.eur} (${cmnRak.mad.toLocaleString("en-US")} MAD). Use our calculator or ask us on WhatsApp.`,
  },
  {
    q: "Do you cover Casablanca Airport (CMN)?",
    a: "Yes. We provide professional meet-and-greet airport transfers from Casablanca Mohammed V Airport (CMN) with flight tracking and unlimited free waiting time to any hotel, riad or address in Casablanca, Rabat, Marrakech and Fes.",
  },
  {
    q: "Can I book a day trip from Casablanca?",
    a: "Yes. We offer day trips and excursions from Casablanca to Rabat, El Jadida, Marrakech and surrounding destinations. Contact us on WhatsApp for availability and pricing.",
  },
];

export default function Content() {
  return (
    <>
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
              {"Private Driver in Casablanca"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"The Economic Capital"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Private Driver"}
            <br />
            {"in Casablanca"}
          </h1>
          <p className="hero-sub">
            {"Morocco's largest city and economic hub. Home to the famous Hassan II Mosque and a vibrant modern city alongside traditional neighbourhoods. Our Casablanca drivers handle airport transfers, city tours and intercity routes."}
          </p>
          <div className="booking-widget" style={{ marginTop: "48px" }}>
            <h2 className="widget-question">
              {"Get your fixed price"}
            </h2>
            <form id="bookingWidget">
              <label className="field-label" htmlFor="bw-from">
                {"From"}
              </label>
              <input id="bw-from" className="field-input" name="from" type="text" placeholder="e.g. Casablanca Airport (CMN)" />
              <label className="field-label" htmlFor="bw-to">
                {"To"}
              </label>
              <input id="bw-to" className="field-input" name="to" type="text" placeholder="e.g. Your Hotel in Casablanca" />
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
                  <select id="bw-passengers" className="field-input calc-select" name="passengers">
                    <option>
                      {"1–4 (Sedan)"}
                    </option>
                    <option>
                      {"1–4 (SUV)"}
                    </option>
                    <option>
                      {"5–7 (Minivan)"}
                    </option>
                    <option>
                      {"8–12 (Minibus)"}
                    </option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"Get My Fixed Price on WhatsApp"}
              </button>
              <p className="field-note">
                {"Opens WhatsApp with your trip details."}
              </p>
            </form>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">
                {"Popular Routes"}
              </span>
              <h2 className="heading-lg">
                {"Transfers from Casablanca"}
              </h2>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/transfers" className="btn btn-gold">{"View All Transfers"}</Link>
              <Link href="/calculator" className="btn btn-outline">{"Calculator"}</Link>
            </div>
          </div>
          <div className="routes-grid">
            <Link href="/transfers/casablanca-airport-to-marrakech" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Casablanca Airport → Marrakech"}</h3>
              <div className="route-meta"><span>{"220 km"}</span></div>
              <div className="route-price">{`€${cmnRak.eur} (${cmnRak.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/casablanca-to-marrakech" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Casablanca → Marrakech"}</h3>
              <div className="route-meta"><span>{"240 km"}</span></div>
              <div className="route-price">{`€${casRak.eur} (${casRak.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/casablanca-airport-to-casablanca" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Casablanca Airport → City Center"}</h3>
              <div className="route-meta"><span>{"32 km"}</span></div>
              <div className="route-price">{`€${cmnCity.eur} (${cmnCity.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/casablanca-to-fes" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Casablanca → Fes"}</h3>
              <div className="route-meta"><span>{"290 km"}</span></div>
              <div className="route-price">{`€${casFes.eur} (${casFes.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">
                {"Local Knowledge"}
              </span>
              <h2 className="heading-lg">
                {"About Casablanca"}
              </h2>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <p className="body-lg">
                {"Morocco's largest city and economic hub. Home to the famous Hassan II Mosque and a vibrant modern city alongside traditional neighbourhoods. Our Casablanca drivers handle airport transfers, city tours and intercity routes."}
              </p>
              <p className="mt-16" style={{ color: "var(--grey-700)" }}>
                {"Our local drivers know Casablanca and the surrounding region intimately. Whether you need an airport pickup, a city tour, or a long-distance transfer, we provide a transparent fixed-price service."}
              </p>
              <div style={{ marginTop: "32px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn btn-black" data-wa="Hello, I need a private driver in Casablanca.">
                  {"Book in Casablanca"}
                </button>
                <Link href="/blog/casablanca-airport-transfer" className="btn btn-outline">
                  {"Casablanca Airport (CMN) Guide"}
                </Link>
                <Link href="/blog/casablanca-to-marrakech" className="btn btn-outline">
                  {"Casablanca to Marrakech Guide"}
                </Link>
                <Link href="/calculator" className="btn btn-outline">
                  {"Calculate Price"}
                </Link>
              </div>
            </div>
            <div style={{ borderTop: "1px solid var(--rule)", paddingTop: "24px" }}>
              <div className="faq-list">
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
      <section className="section fleet-section">
        <div className="wrap">
          <Fleet city="Casablanca" heading="Vehicles in Casablanca" />
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Book a driver in Casablanca"}
          </h2>
          <p>
            {"Fixed price confirmed on WhatsApp in minutes."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I need a private driver in Casablanca.">
              {"Book on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
