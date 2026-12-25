import Fleet from "@/components/Fleet";
import Link from "next/link";
import { EUR_RATE, quote } from "@/lib/pricing";

const q = (from: string, to: string, fallbackEur: number) =>
  quote(from, to, "sedan") ?? { eur: fallbackEur, mad: Math.round(fallbackEur * EUR_RATE) };

const tngChef = q("Tangier", "Chefchaouen", 83);
const tngRab = q("Tangier", "Rabat", 180);
const tngFes = q("Tangier", "Fes", 180);
const tngCas = q("Tangier", "Casablanca", 245);

export const title = "Private Driver in Tangier, Morocco | Private Morocco Transfers";
export const description = "Professional private driver in Tangier, Morocco. Fixed prices for airport transfers, city-to-city and day trips. Gateway to Africa.";

export const faqs = [
  {
    q: "How much does a private driver cost in Tangier?",
    a: `Private transfers from Tangier start from €${tngChef.eur} (${tngChef.mad.toLocaleString("en-US")} MAD) to Chefchaouen and €${tngRab.eur} (${tngRab.mad.toLocaleString("en-US")} MAD) to Rabat per comfort sedan. Tangier Airport (TNG) and Tangier Med port pickups are confirmed in writing via our calculator or WhatsApp.`,
  },
  {
    q: "Do you cover Tangier Airport (TNG)?",
    a: "Yes. We provide professional meet-and-greet airport transfers from Tangier Ibn Battouta Airport (TNG) and Tangier Med ferry port to any hotel, riad or address in Tangier, Asilah, Tetouan and Chefchaouen.",
  },
  {
    q: "Can I book a day trip from Tangier?",
    a: "Yes. Popular private day trips from Tangier include Chefchaouen (the Blue City), Asilah, Cap Spartel & the Caves of Hercules, and Tetouan. Contact us on WhatsApp for availability and pricing.",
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
              {"Private Driver in Tangier"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"Gateway to Africa"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Private Driver"}
            <br />
            {"in Tangier"}
          </h1>
          <p className="hero-sub">
            {"Where Africa meets Europe. Tangier is a cosmopolitan port city with a rich literary history — beloved by Kerouac, Burroughs and Matisse. Our drivers cover all routes from Tangier, including the ferry port."}
          </p>
          <div className="booking-widget" style={{ marginTop: "48px" }}>
            <h2 className="widget-question">
              {"Get your fixed price"}
            </h2>
            <form id="bookingWidget">
              <label className="field-label" htmlFor="bw-from">
                {"From"}
              </label>
              <input id="bw-from" className="field-input" name="from" type="text" placeholder="e.g. Tangier Airport (TNG)" />
              <label className="field-label" htmlFor="bw-to">
                {"To"}
              </label>
              <input id="bw-to" className="field-input" name="to" type="text" placeholder="e.g. Your Hotel in Tangier" />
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
                {"Transfers from Tangier"}
              </h2>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/transfers" className="btn btn-gold">{"View All Transfers"}</Link>
              <Link href="/calculator" className="btn btn-outline">{"Calculator"}</Link>
            </div>
          </div>
          <div className="routes-grid">
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Tangier → Chefchaouen"}</h3>
              <div className="route-meta"><span>{"115 km"}</span></div>
              <div className="route-price">{`€${tngChef.eur} (${tngChef.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Tangier → Rabat"}</h3>
              <div className="route-meta"><span>{"250 km"}</span></div>
              <div className="route-price">{`€${tngRab.eur} (${tngRab.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Tangier → Fes"}</h3>
              <div className="route-meta"><span>{"250 km"}</span></div>
              <div className="route-price">{`€${tngFes.eur} (${tngFes.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Tangier → Casablanca"}</h3>
              <div className="route-meta"><span>{"340 km"}</span></div>
              <div className="route-price">{`€${tngCas.eur} (${tngCas.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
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
                {"About Tangier"}
              </h2>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <p className="body-lg">
                {"Where Africa meets Europe. Tangier is a cosmopolitan port city with a rich literary history — beloved by Kerouac, Burroughs and Matisse. Our drivers cover all routes from Tangier, including the ferry port."}
              </p>
              <p className="mt-16" style={{ color: "var(--grey-700)" }}>
                {"Our local drivers know Tangier and the surrounding region intimately. Whether you need an airport pickup, a city tour, or a long-distance transfer, we provide a transparent fixed-price service."}
              </p>
              <div style={{ marginTop: "32px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn btn-black" data-wa="Hello, I need a private driver in Tangier.">
                  {"Book in Tangier"}
                </button>
                <Link href="/blog/how-to-get-to-chefchaouen" className="btn btn-outline">
                  {"Tangier to Chefchaouen Guide"}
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
          <Fleet city="Tangier" heading="Vehicles in Tangier" />
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Book a driver in Tangier"}
          </h2>
          <p>
            {"Fixed price confirmed on WhatsApp in minutes."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I need a private driver in Tangier.">
              {"Book on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
