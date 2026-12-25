import Fleet from "@/components/Fleet";
import Link from "next/link";
import { EUR_RATE, quote } from "@/lib/pricing";

const q = (from: string, to: string, fallbackEur: number) =>
  quote(from, to, "sedan") ?? { eur: fallbackEur, mad: Math.round(fallbackEur * EUR_RATE) };

const rabCas = q("Rabat", "Casablanca", 65);
const rabFes = q("Rabat", "Fes", 144);
const rabTng = q("Rabat", "Tangier", 180);
const rabRak = q("Rabat", "Marrakech", 230);

export const title = "Private Driver in Rabat, Morocco | Private Morocco Transfers";
export const description = "Professional private driver in Rabat, Morocco. Fixed prices for airport transfers, city-to-city and day trips. The Capital.";

export const faqs = [
  {
    q: "How much does a private driver cost in Rabat?",
    a: `Intercity transfers from Rabat start from €${rabCas.eur} (${rabCas.mad.toLocaleString("en-US")} MAD) to Casablanca and €${rabFes.eur} (${rabFes.mad.toLocaleString("en-US")} MAD) to Fes per comfort sedan. Local Rabat-Sale Airport (RBA) transfers are confirmed in writing via our calculator or WhatsApp.`,
  },
  {
    q: "Do you cover Rabat Airport (RBA)?",
    a: "Yes. We provide professional meet-and-greet airport transfers from Rabat-Sale Airport (RBA) and Casablanca Mohammed V Airport (CMN) to any hotel, embassy, riad or address in Rabat and the surrounding region.",
  },
  {
    q: "Can I book a day trip from Rabat?",
    a: "Yes. We offer private day trips and intercity transfers from Rabat to Casablanca, Meknes & Volubilis, Fes, Tangier and Chefchaouen. Contact us on WhatsApp for availability and pricing.",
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
              {"Private Driver in Rabat"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"The Capital"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Private Driver"}
            <br />
            {"in Rabat"}
          </h1>
          <p className="hero-sub">
            {"Morocco's administrative capital is a refined, European-influenced city of wide boulevards, the medieval Chellah ruins and the Kasbah of the Udayas. Our Rabat drivers cover the capital and all intercity routes."}
          </p>
          <div className="booking-widget" style={{ marginTop: "48px" }}>
            <h2 className="widget-question">
              {"Get your fixed price"}
            </h2>
            <form id="bookingWidget">
              <label className="field-label" htmlFor="bw-from">
                {"From"}
              </label>
              <input id="bw-from" className="field-input" name="from" type="text" placeholder="e.g. Rabat Airport (RBA)" />
              <label className="field-label" htmlFor="bw-to">
                {"To"}
              </label>
              <input id="bw-to" className="field-input" name="to" type="text" placeholder="e.g. Your Hotel in Rabat" />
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
                {"Transfers from Rabat"}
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
              <h3 className="route-name">{"Rabat → Casablanca"}</h3>
              <div className="route-meta"><span>{"90 km"}</span></div>
              <div className="route-price">{`€${rabCas.eur} (${rabCas.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Rabat → Fes"}</h3>
              <div className="route-meta"><span>{"200 km"}</span></div>
              <div className="route-price">{`€${rabFes.eur} (${rabFes.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Rabat → Tangier"}</h3>
              <div className="route-meta"><span>{"250 km"}</span></div>
              <div className="route-price">{`€${rabTng.eur} (${rabTng.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/calculator" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Rabat → Marrakech"}</h3>
              <div className="route-meta"><span>{"320 km"}</span></div>
              <div className="route-price">{`€${rabRak.eur} (${rabRak.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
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
                {"About Rabat"}
              </h2>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <p className="body-lg">
                {"Morocco's administrative capital is a refined, European-influenced city of wide boulevards, the medieval Chellah ruins and the Kasbah of the Udayas. Our Rabat drivers cover the capital and all intercity routes."}
              </p>
              <p className="mt-16" style={{ color: "var(--grey-700)" }}>
                {"Our local drivers know Rabat and the surrounding region intimately. Whether you need an airport pickup, a city tour, or a long-distance transfer, we provide a transparent fixed-price service."}
              </p>
              <div style={{ marginTop: "32px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn btn-black" data-wa="Hello, I need a private driver in Rabat.">
                  {"Book in Rabat"}
                </button>
                <Link href="/blog/getting-around-morocco" className="btn btn-outline">
                  {"Getting Around Morocco Guide"}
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
          <Fleet city="Rabat" heading="Vehicles in Rabat" />
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Book a driver in Rabat"}
          </h2>
          <p>
            {"Fixed price confirmed on WhatsApp in minutes."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I need a private driver in Rabat.">
              {"Book on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
