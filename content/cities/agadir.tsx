import Fleet from "@/components/Fleet";
import Link from "next/link";
import { getRoutePriceEur } from "@/lib/pricing";

const agaRak = getRoutePriceEur("agadir-to-marrakech", 168);
const agaEsu = getRoutePriceEur("agadir-to-essaouira", 136);
const agaCity = getRoutePriceEur("agadir-airport-to-agadir", 77);
const agaTag = getRoutePriceEur("agadir-to-taghazout", 77);

export const title = "Private Driver in Agadir, Morocco | Private Morocco Transfers";
export const description = "Professional private driver in Agadir, Morocco. Fixed prices for airport transfers, city-to-city and day trips. The Atlantic Coast.";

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
              {"Private Driver in Agadir"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"The Atlantic Coast"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Private Driver"}
            <br />
            {"in Agadir"}
          </h1>
          <p className="hero-sub">
            {"Morocco's premier beach destination. Agadir offers 300 days of sunshine per year, a long sandy beach and excellent resort hotels. Our drivers cover all routes from Agadir airport and the city."}
          </p>
          <div className="booking-widget" style={{ marginTop: "48px" }}>
            <h2 className="widget-question">
              {"Get your fixed price"}
            </h2>
            <form id="bookingWidget">
              <label className="field-label" htmlFor="bw-from">
                {"From"}
              </label>
              <input id="bw-from" className="field-input" name="from" type="text" placeholder="e.g. Agadir Airport (AGA)" />
              <label className="field-label" htmlFor="bw-to">
                {"To"}
              </label>
              <input id="bw-to" className="field-input" name="to" type="text" placeholder="e.g. Your Hotel in Agadir" />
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
                      {"1–3 (Sedan)"}
                    </option>
                    <option>
                      {"1–5 (SUV)"}
                    </option>
                    <option>
                      {"1–8 (Minivan)"}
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
                {"Transfers from Agadir"}
              </h2>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/transfers" className="btn btn-gold">{"View All Transfers"}</Link>
              <Link href="/calculator" className="btn btn-outline">{"Calculator"}</Link>
            </div>
          </div>
          <div className="routes-grid">
            <Link href="/transfers/agadir-to-marrakech" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Agadir → Marrakech"}</h3>
              <div className="route-meta"><span>{"240 km"}</span></div>
              <div className="route-price">{`€${agaRak.eur} (${agaRak.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/agadir-to-essaouira" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Agadir → Essaouira"}</h3>
              <div className="route-meta"><span>{"175 km"}</span></div>
              <div className="route-price">{`€${agaEsu.eur} (${agaEsu.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/agadir-airport-to-agadir" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Agadir Airport → City Center"}</h3>
              <div className="route-meta"><span>{"25 km"}</span></div>
              <div className="route-price">{`€${agaCity.eur} (${agaCity.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
            </Link>
            <Link href="/transfers/agadir-to-taghazout" className="route-card" style={{ display: "block", textDecoration: "none" }}>
              <p className="route-from-to">{"Direct Private Transfer"}</p>
              <h3 className="route-name">{"Agadir → Taghazout"}</h3>
              <div className="route-meta"><span>{"20 km"}</span></div>
              <div className="route-price">{`€${agaTag.eur} (${agaTag.mad.toLocaleString("en-US")} MAD) `}<span>{"/ vehicle"}</span></div>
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
                {"About Agadir"}
              </h2>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <p className="body-lg">
                {"Morocco's premier beach destination. Agadir offers 300 days of sunshine per year, a long sandy beach and excellent resort hotels. Our drivers cover all routes from Agadir airport and the city."}
              </p>
              <p className="mt-16" style={{ color: "var(--grey-700)" }}>
                {"Our local drivers know Agadir and the surrounding region intimately. Whether you need an airport pickup, a city tour, or a long-distance transfer, we provide a transparent fixed-price service."}
              </p>
              <div style={{ marginTop: "32px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn btn-black" data-wa="Hello, I need a private driver in Agadir.">
                  {"Book in Agadir"}
                </button>
                <Link href="/blog/agadir-to-taghazout-transfer" className="btn btn-outline">
                  {"Agadir & Taghazout Transfer Guide"}
                </Link>
                <Link href="/calculator" className="btn btn-outline">
                  {"Calculate Price"}
                </Link>
              </div>
            </div>
            <div style={{ borderTop: "1px solid var(--rule)", paddingTop: "24px" }}>
              <div className="faq-list">
                <div className="faq-item">
                  <div className="faq-question">
                    {"How much does a private driver cost in Agadir?"}
                    <span className="faq-icon">
                      {"+"}
                    </span>
                  </div>
                  <div className="faq-answer">
                    {`Airport transfers in Agadir start from €${agaCity.eur} (${agaCity.mad.toLocaleString("en-US")} MAD) for a comfort sedan, including Agadir Airport (AGA) to Agadir city or Taghazout. City-to-city transfers are priced by route — use our calculator or ask us on WhatsApp.`}
                  </div>
                </div>
                <div className="faq-item">
                  <div className="faq-question">
                    {"Do you cover Agadir Airport (AGA)?"}
                    <span className="faq-icon">
                      {"+"}
                    </span>
                  </div>
                  <div className="faq-answer">
                    {"Yes. We provide professional meet-and-greet airport transfers from Agadir Airport (AGA) to any hotel, riad or address in the city and surrounding region."}
                  </div>
                </div>
                <div className="faq-item">
                  <div className="faq-question">
                    {"Can I book a day trip from Agadir?"}
                    <span className="faq-icon">
                      {"+"}
                    </span>
                  </div>
                  <div className="faq-answer">
                    {"Yes. We offer day trips and excursions from Agadir to surrounding destinations. Contact us on WhatsApp for availability and pricing."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section fleet-section">
        <div className="wrap">
          <Fleet city="Agadir" heading="Vehicles in Agadir" />
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Book a driver in Agadir"}
          </h2>
          <p>
            {"Fixed price confirmed on WhatsApp within 2 hours."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I need a private driver in Agadir.">
              {"Book on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
