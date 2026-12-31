import Fleet from "@/components/Fleet";
import Link from "next/link";
import { getRoutePriceEur } from "@/lib/pricing";

const esuRak = getRoutePriceEur("essaouira-to-marrakech", 127);
const esuAga = getRoutePriceEur("essaouira-to-agadir", 136);
const esuCas = getRoutePriceEur("essaouira-to-casablanca", 291);
const esuCity = getRoutePriceEur("essaouira-airport-esu-to-essaouira", 50);

export const title = "Private Driver in Essaouira, Morocco | Private Morocco Transfers";
export const description = "Professional private driver in Essaouira, Morocco. Fixed prices for airport transfers, city-to-city and day trips. The Blue City.";

export const faqs = [
  {
    q: "How much does a private driver cost in Essaouira?",
    a: `Airport transfers from Essaouira Airport (ESU) start from €${esuCity.eur} (${esuCity.mad.toLocaleString("en-US")} MAD) for a comfort sedan, and Essaouira to Marrakech transfers start from €${esuRak.eur} (${esuRak.mad.toLocaleString("en-US")} MAD). Use our calculator or ask us on WhatsApp.`,
  },
  {
    q: "Do you cover Essaouira Airport (ESU)?",
    a: "Yes. We provide professional meet-and-greet airport transfers from Essaouira Mogador Airport (ESU) to any hotel, riad or address in the city, Sidi Kaouki and surrounding region.",
  },
  {
    q: "Can I book a day trip from Essaouira?",
    a: "Yes. We offer day trips and coastal transfers from Essaouira to Sidi Kaouki, Imsouane, Taghazout, Agadir and Marrakech. Contact us on WhatsApp for availability and pricing.",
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
              {"Private Driver in Essaouira"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"The Blue City"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Private Driver"}
            <br />
            {"in Essaouira"}
          </h1>
          <p className="hero-sub">
            {"A UNESCO-listed port city and world-class kitesurfing destination on the Atlantic coast. Essaouira's blue-and-white medina, ramparts and fishing port are among the most photographed in Morocco."}
          </p>
          <div className="booking-widget" style={{ marginTop: "48px" }}>
            <h2 className="widget-question">
              {"Get your fixed price"}
            </h2>
            <form id="bookingWidget">
              <label className="field-label" htmlFor="bw-from">
                {"From"}
              </label>
              <input id="bw-from" className="field-input" name="from" type="text" placeholder="e.g. Essaouira Airport (ESU)" />
              <label className="field-label" htmlFor="bw-to">
                {"To"}
              </label>
              <input id="bw-to" className="field-input" name="to" type="text" placeholder="e.g. Your Hotel in Essaouira" />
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
                {"Transfers from Essaouira"}
              </h2>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/transfers" className="btn btn-gold">{"View All Transfers"}</Link>
              <Link href="/calculator" className="btn btn-outline">{"Calculator"}</Link>
            </div>
          </div>
          <div className="routes-grid">
            <Link href="/transfers/essaouira-to-marrakech" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Essaouira → Marrakech"}</h3>
              <div className="route-meta"><span>{"180 km"}</span></div>
              <div className="route-price">{`€${esuRak.eur} (${esuRak.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/essaouira-to-agadir" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Essaouira → Agadir"}</h3>
              <div className="route-meta"><span>{"175 km"}</span></div>
              <div className="route-price">{`€${esuAga.eur} (${esuAga.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/essaouira-to-casablanca" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Essaouira → Casablanca"}</h3>
              <div className="route-meta"><span>{"380 km"}</span></div>
              <div className="route-price">{`€${esuCas.eur} (${esuCas.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/essaouira-airport-esu-to-essaouira" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Essaouira Airport → Medina"}</h3>
              <div className="route-meta"><span>{"15 km"}</span></div>
              <div className="route-price">{`€${esuCity.eur} (${esuCity.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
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
                {"About Essaouira"}
              </h2>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <p className="body-lg">
                {"A UNESCO-listed port city and world-class kitesurfing destination on the Atlantic coast. Essaouira's blue-and-white medina, ramparts and fishing port are among the most photographed in Morocco."}
              </p>
              <p className="mt-16" style={{ color: "var(--grey-700)" }}>
                {"Our local drivers know Essaouira and the surrounding region intimately. Whether you need an airport pickup, a city tour, or a long-distance transfer, we provide a transparent fixed-price service."}
              </p>
              <div style={{ marginTop: "32px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn btn-black" data-wa="Hello, I need a private driver in Essaouira.">
                  {"Book in Essaouira"}
                </button>
                <Link href="/blog/marrakech-essaouira" className="btn btn-outline">
                  {"Marrakech & Essaouira Guide"}
                </Link>
                <Link href="/blog/essaouira-airport-transfer" className="btn btn-outline">
                  {"Essaouira Airport (ESU) Guide"}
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
          <Fleet city="Essaouira" heading="Vehicles in Essaouira" />
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Book a driver in Essaouira"}
          </h2>
          <p>
            {"Fixed price confirmed on WhatsApp in minutes."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I need a private driver in Essaouira.">
              {"Book on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
