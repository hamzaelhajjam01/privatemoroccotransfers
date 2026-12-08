import type { Metadata } from "next";
import Fleet from "@/components/Fleet";
import Reviews from "@/components/Reviews";
import { RENTAL_CARS } from "@/content/rental-cars";
import ServicesCarousel from "@/components/ServicesCarousel";
import Link from "next/link";
import HeroCarousel, { HeroLines } from "@/components/HeroCarousel";
import { HeroBookedRoutes, HeroRatingBadge, HeroTrustChecks } from "@/components/HeroTrustBlock";
import MostBookedSection from "@/components/MostBookedSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getReviews } from "@/content/reviews";
import LocationFields from "@/components/LocationFields";
import RoutePriceTable from "@/components/RoutePriceTable";
import TransferIncludes from "@/components/TransferIncludes";

export const metadata: Metadata = {
  title: { absolute: "Autista Privato e Trasferimenti in Marocco — Prezzi Stimati" },
  description: "Servizio di autista privato e transfer in Marocco a prezzi stimati trasparenti. Accoglienza in aeroporto, tratte tra città ed escursioni con autisti esperti. Prenotazione WhatsApp 24/7.",
  alternates: {
    canonical: `${SITE_URL}/it`,
    languages: {
      "it": `${SITE_URL}/it`,
      "en": `${SITE_URL}/`,
      "fr": `${SITE_URL}/fr`,
      "es": `${SITE_URL}/es`,
      "de": `${SITE_URL}/de`,
      "ar": `${SITE_URL}/ar`,
      "pt": `${SITE_URL}/pt`,
      "nl": `${SITE_URL}/nl`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "Autista Privato e Trasferimenti in Marocco — Tariffe Stimate",
    description: "Servizio di noleggio con conducente privato in Marocco. Pick-up aeroporti, collegamenti interurbani e tour nel deserto.",
    url: `${SITE_URL}/it`,
    siteName: SITE_NAME,
    locale: "it_IT",
    type: "website",
  },
};

const homeFaqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Come funzionano i prezzi stimati all-inclusive?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le tariffe mostrate sono stime trasparenti per veicolo, confermate su WhatsApp prima del viaggio e comprensive di autista dedicato, carburante, pedaggi autostradali e aria condizionata.",
      },
    },
    {
      "@type": "Question",
      name: "Cosa succede se il mio volo è in ritardo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Monitoriamo il vostro volo in tempo reale. L'autista adatta l'orario di arrivo e include fino a 45 minuti di attesa gratuita dopo l'atterraggio.",
      },
    },
    {
      "@type": "Question",
      name: "Come si effettua il pagamento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Per trasferimenti ed escursioni sotto i 300 €, nessun anticipo è richiesto. Si paga comodamente in contanti direttamente all'autista all'arrivo (in Euro o Dirham marocchini).",
      },
    },
  ],
};

const RENTAL_FROM_EUR_SVC = Math.min(...RENTAL_CARS.map((c) => c.priceEur));

const ITALIAN_SERVICES = [
  {
    title: "Transfer Aeroporto",
    text: "Accoglienza con cartello personalizzato nella hall arrivi di tutti gli aeroporti marocchini. Monitoraggio voli in tempo reale e 45 minuti di attesa inclusi.",
    meta: ["Da 32 € stima", "RAK · CMN · AGA · ESU · FEZ"],
    image: "/img/blog/airport-transfer.webp",
    href: "/it/airport-transfers",
    cta: "Scopri i transfer aeroporto",
  },
  {
    title: "Collegamenti Tra Città",
    text: "Da Marrakech a Essaouira, da Casablanca a Fes, da Agadir a Marrakech. Servizio porta a porta su veicoli moderni con soste panoramiche incluse.",
    meta: ["Prezzo stimato per auto", "In tutto il Marocco"],
    image: "/img/routes/marrakech-merzouga.webp",
    href: "/it/city-to-city",
    cta: "Visualizza i tragitti",
  },
  {
    title: "Escursioni Giornaliere",
    text: "Valle dell'Ourika, cascate di Ouzoud, Essaouira o il deserto di Agafay: una giornata completa con il vostro autista privato dedicato, rientrando in riad in serata.",
    meta: ["Da Marrakech, Fes, Agadir", "Giornata intera"],
    image: "/img/blog/day-trips.webp",
    href: "/it/day-trips",
    cta: "Esplora le escursioni",
  },
  {
    title: "Tour e Circuiti Privati",
    text: "Viaggi itineranti di 3, 5 o 7 giorni attraverso il Marocco con lo stesso autista e veicolo: Sahara di Merzouga, città imperiali e valli dell'Alto Atlante.",
    meta: ["3 · 5 · 7 giorni", "Su misura"],
    image: "/img/fleet-scenes/toyota-prado.webp",
    href: "/it/transfers",
    cta: "Scopri i tour privati",
  },
  {
    title: "Noleggio auto",
    text: "Noleggia un'auto e guida tu: assicurazione completa, chilometri illimitati e consegna gratuita all'aeroporto di Marrakech, in hotel o al riad.",
    meta: [`Da €${RENTAL_FROM_EUR_SVC}/giorno`, "Economy · Compatta · SUV"],
    image: "/img/rental/03-dacia-duster-black.webp",
    href: "/it/noleggio-auto",
    cta: "Vedi le auto",
  },
];

export default function ItalianHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqLd) }}
      />
      <HeroCarousel>
        <div className="hero-bottom">
          <div className="hero-statement">
            <h1 className="visually-hidden">{"Autista Privato e Trasferimenti in Marocco — Tariffe Stimate"}</h1>
            <HeroLines />
            <HeroRatingBadge lang="it" />
            <p>
              {"Private Morocco Transfers è il servizio di autista privato ideale per vivere il Marocco in totale relax — prezzi stimati trasparenti, autisti professionisti con licenza e viaggi sereni porta a porta dall'aeroporto al Sahara."}
            </p>
            <HeroTrustChecks lang="it" />
            <div className="hero-cta-row">
              <Link href="/it/transfers" className="btn btn-gold">
                {"Tutti i tragitti"}
              </Link>
              <div className="cta-tooltip-wrapper">
                <Link
                  href="/it/trip-finder"
                  className="btn btn-white"
                  title="Trova Viaggio — Calcola percorso, veicolo e tariffa stimata in 30 secondi"
                >
                  {"Trova Viaggio"}
                </Link>
                <div className="cta-tooltip" role="tooltip">
                  <span className="cta-tooltip-badge">{"Tariffa Subito"}</span>
                  <span>{"Trova tragitto, veicolo & tariffa stimata"}</span>
                </div>
              </div>
            </div>
            <HeroBookedRoutes lang="it" />
          </div>
          <div className="booking-widget">
            <div className="booking-widget-tabs">
              <div className="booking-tab active">
                {"Transfer Aeroporto"}
              </div>
              <div className="booking-tab">
                {"Tra Città"}
              </div>
              <div className="booking-tab">
                {"Escursione"}
              </div>
              <Link className="booking-tab" href="/it/calculator">
                {"Calcolatore Tariffe"}
              </Link>
            </div>
            <h2 className="widget-question">
              {"Dove vi veniamo a prendere?"}
            </h2>
            <form id="bookingWidget">
              <LocationFields
                lang="it"
                fromLabel={"Partenza"}
                toLabel={"Destinazione"}
                fromPlaceholder={"es. Aeroporto Marrakech (RAK)"}
                toPlaceholder={"es. Medina di Marrakech, Riad..."}
              />
              <div className="field-row">
                <div>
                  <label className="field-label" htmlFor="bw-date">
                    {"Data"}
                  </label>
                  <input id="bw-date" className="field-input" name="date" type="date" />
                </div>
                <div>
                  <label className="field-label" htmlFor="bw-passengers">
                    {"Passeggeri"}
                  </label>
                  <select id="bw-passengers" className="calc-select" name="passengers">
                    <option>{"1–3 (berlina)"}</option>
                    <option>{"4–5 (SUV)"}</option>
                    <option>{"6–8 (van)"}</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"Richiedi prezzo stimato su WhatsApp"}
              </button>
              <p className="field-note">
                {"Apre WhatsApp con i dettagli del viaggio. Nessun anticipo per confermare la tariffa."}
              </p>
            </form>
          </div>
        </div>
      </HeroCarousel>
      <MostBookedSection lang="it" />

      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Marrakech<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fes<i>—</i></span><span>Tangeri<i>—</i></span><span>Merzouga<i>—</i></span><span>Marrakech<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fes<i>—</i></span><span>Tangeri<i>—</i></span><span>Merzouga<i>—</i></span>
        </div>
      </section>

      <section className="section dark purpose">
        <div className="wrap">
          <div className="purpose-top">
            <div className="purpose-title">
              <h2 className="huge">{"Viaggiamo in Marocco con rigore e serenità"}</h2>
              <Link href="/transfers" className="btn btn-white">
                {"Catalogo transfer"}
              </Link>
            </div>
            <div
              className="ph purpose-photo"
              role="img"
              aria-label="Veicolo di trasferimento privato in Marocco"
              style={{ backgroundImage: "url(/img/routes/marrakech-agadir.webp)" }}
            ></div>
          </div>
          <div className="split">
            <p className="statement">
              {"Un viaggio perfetto è quello in cui non ci sono imprevisti: l'autista è già sul posto ad attendervi, il veicolo è fresco e pulito, e la tariffa corrisponde esattamente a quella preventivata."}
            </p>
            <p className="statement muted">
              {"Tutti i nostri autisti sono muniti di licenza ministeriale di Trasporto Turistico, assicurazione commerciale e parlano fluentemente italiano, francese o inglese."}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"Tratte popolari"}</h2>
            <p className="statement">
              {"Tariffe stimate per veicolo, carburante e pedaggi inclusi. Scegliete solo andata o andata e ritorno e prenotate con un clic."}
            </p>
          </div>
          <RoutePriceTable lang="it" />
          <TransferIncludes lang="it" />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"I nostri servizi"}</h2>
            <p className="statement">
              {"Soluzioni su misura per ogni esigenza di spostamento in Marocco."}
            </p>
          </div>
          <ServicesCarousel items={ITALIAN_SERVICES} />
        </div>
      </section>

      <Fleet lang="it" scroll />

      <Reviews items={getReviews("it")} />

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"Prenotate il vostro transfer privato in Marocco"}</h2>
          <p>{"Conferma immediata su WhatsApp. Nessun anticipo sotto i 300 €."}</p>
          <div className="cta-buttons">
            <a
              href="https://wa.me/212760426269?text=Buongiorno!%20Vorrei%20prenotare%20un%20trasferimento%20privato%20in%20Marocco.%20Potete%20indicarmi%20la%20disponibilit%C3%A0%20%3F"
              target="_blank"
              rel="noopener"
              className="btn btn-gold btn-lg no-ring"
            >
              {"Prenota su WhatsApp"}
            </a>
            <Link href="/transfers" className="btn btn-outline-white btn-lg">
              {"Tutti i collegamenti"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
