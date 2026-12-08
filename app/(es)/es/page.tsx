import type { Metadata } from "next";
import Fleet from "@/components/Fleet";
import Reviews from "@/components/Reviews";
import ServicesCarousel from "@/components/ServicesCarousel";
import Link from "next/link";
import HeroCarousel, { HeroLines } from "@/components/HeroCarousel";
import { HeroBookedRoutes, HeroRatingBadge, HeroTrustChecks } from "@/components/HeroTrustBlock";
import MostBookedSection from "@/components/MostBookedSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getReviews } from "@/content/reviews";
import LocationFields from "@/components/LocationFields";
import RoutePriceTable from "@/components/RoutePriceTable";

export const metadata: Metadata = {
  title: { absolute: "Chófer Privado y Traslados en Marruecos — Precios Estimados" },
  description: "Servicio de chófer privado y traslados en Marruecos a precios estimados. Recogidas en aeropuerto, traslados interurbanos y excursiones con conductores profesionales. WhatsApp 24/7.",
  alternates: {
    canonical: `${SITE_URL}/es`,
    languages: {
      "es": `${SITE_URL}/es`,
      "en": `${SITE_URL}/`,
      "fr": `${SITE_URL}/fr`,
      "it": `${SITE_URL}/it`,
      "de": `${SITE_URL}/de`,
      "ar": `${SITE_URL}/ar`,
      "pt": `${SITE_URL}/pt`,
      "nl": `${SITE_URL}/nl`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "Chófer Privado y Traslados en Marruecos — Precios Estimados",
    description: "Servicio prémium de traslados privados en Marruecos. Aeropuertos, rutas entre ciudades y tours por el desierto.",
    url: `${SITE_URL}/es`,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
  },
};

const homeFaqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cómo funcionan los precios estimados?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Los precios mostrados son estimaciones transparentes por vehículo que se confirman por WhatsApp antes de su viaje e incluyen chófer privado profesional, combustible, todos los peajes de autopista y aire acondicionado.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué ocurre si mi vuelo se retrasa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rastreio su vuelo en tiempo real mediante su número de vuelo. La hora de recogida se ajusta automáticamente e incluimos 45 minutos de espera gratuita tras el aterrizaje.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo se realiza el pago?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Para traslados y excursiones de menos de 300 €, no requerimos anticipo. Paga en efectivo directamente a su conductor a la llegada (en Euros o Dírhams marroquíes).",
      },
    },
  ],
};

const SPANISH_SERVICES = [
  {
    title: "Traslados de Aeropuerto",
    text: "Recibimiento con cartel con su nombre en la sala de llegadas de todos los aeropuertos marroquíes. Rastreio de vuelo en directo y 45 minutos de espera gratuita.",
    meta: ["Desde 32 € est.", "RAK · CMN · AGA · ESU · FEZ"],
    image: "/img/blog/airport-transfer.webp",
    href: "/es/airport-transfers",
    cta: "Ver traslados de aeropuerto",
  },
  {
    title: "Rutas Entre Ciudades",
    text: "De Marrakech a Essaouira, de Casablanca a Marrakech, de Agadir a Taghazout. Servicio puerta a puerta en vehículos modernos con paradas panorámicas incluidas.",
    meta: ["Precio estimado por coche", "Todo Marruecos"],
    image: "/img/routes/marrakech-merzouga.webp",
    href: "/es/city-to-city",
    cta: "Ver rutas interurbanas",
  },
  {
    title: "Excursiones de un Día",
    text: "Valle de Ourika, cascadas de Ouzoud, Essaouira o el desierto de Agafay: una jornada completa con su propio conductor privado, regresando a su hotel por la tarde.",
    meta: ["Desde Marrakech, Fez, Agadir", "Día completo"],
    image: "/img/blog/day-trips.webp",
    href: "/es/day-trips",
    cta: "Descubrir excursiones",
  },
  {
    title: "Rutas y Circuitos Privados",
    text: "Circuitos de 3, 5 o 7 días por Marruecos con el mismo chófer y vehículo: desierto del Sahara de Merzouga, ciudades imperiales y cordillera del Atlas.",
    meta: ["3 · 5 · 7 días", "A medida"],
    image: "/img/fleet-scenes/toyota-prado.webp",
    href: "/transfers",
    cta: "Explorar circuitos",
  },
];

export default function SpanishHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqLd) }}
      />
      <HeroCarousel>
        <div className="hero-bottom">
          <div className="hero-statement">
            <h1 className="visually-hidden">{"Chófer Privado y Traslados en Marruecos — Precios Estimados"}</h1>
            <HeroLines />
            <HeroRatingBadge lang="es" />
            <p>
              {"Private Morocco Transfers es el servicio de chófer privado de referencia para viajar por Marruecos con total tranquilidad — precios estimados transparentes, conductores profesionales y traslados cómodos puerta a puerta desde el aeropuerto hasta el Sahara."}
            </p>
            <HeroTrustChecks lang="es" />
            <div className="hero-cta-row">
              <Link href="/es/transfers" className="btn btn-gold">
                {"Ver todos los trayectos"}
              </Link>
              <div className="cta-tooltip-wrapper">
                <Link
                  href="/es/trip-finder"
                  className="btn btn-white"
                  title="Buscador de Viaje — Calcule su ruta, vehículo y precio estimado en 30 segundos"
                >
                  {"Buscador de Viaje"}
                </Link>
                <div className="cta-tooltip" role="tooltip">
                  <span className="cta-tooltip-badge">{"Precio Directo"}</span>
                  <span>{"Encuentre su ruta, vehículo y precio estimado"}</span>
                </div>
              </div>
            </div>
            <HeroBookedRoutes lang="es" />
          </div>
          <div className="booking-widget">
            <div className="booking-widget-tabs">
              <div className="booking-tab active">
                {"Traslado Aeropuerto"}
              </div>
              <div className="booking-tab">
                {"Interurbano"}
              </div>
              <div className="booking-tab">
                {"Excursión"}
              </div>
              <Link className="booking-tab" href="/es/calculator">
                {"Calculadora Tarifas"}
              </Link>
            </div>
            <h2 className="widget-question">
              {"¿Dónde le recogemos?"}
            </h2>
            <form id="bookingWidget">
              <LocationFields
                lang="es"
                fromLabel={"Origen"}
                toLabel={"Destino"}
                fromPlaceholder={"ej. Aeropuerto Marrakech (RAK)"}
                toPlaceholder={"ej. Medina de Marrakech, Riad..."}
              />
              <div className="field-row">
                <div>
                  <label className="field-label" htmlFor="bw-date">
                    {"Fecha"}
                  </label>
                  <input id="bw-date" className="field-input" name="date" type="date" />
                </div>
                <div>
                  <label className="field-label" htmlFor="bw-passengers">
                    {"Pasajeros"}
                  </label>
                  <select id="bw-passengers" className="calc-select" name="passengers">
                    <option>{"1–3 (berlina)"}</option>
                    <option>{"4–5 (SUV)"}</option>
                    <option>{"6–8 (furgoneta)"}</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"Consultar precio estimado en WhatsApp"}
              </button>
              <p className="field-note">
                {"Abre WhatsApp con los datos de su viaje. Sin pagos previos para recibir presupuesto."}
              </p>
            </form>
          </div>
        </div>
      </HeroCarousel>
      <MostBookedSection lang="es" />

      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Marrakech<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fez<i>—</i></span><span>Tánger<i>—</i></span><span>Merzouga<i>—</i></span><span>Marrakech<i>—</i></span><span>Essaouira<i>—</i></span><span>Agadir<i>—</i></span><span>Casablanca<i>—</i></span><span>Rabat<i>—</i></span><span>Fez<i>—</i></span><span>Tánger<i>—</i></span><span>Merzouga<i>—</i></span>
        </div>
      </section>

      <section className="section dark purpose">
        <div className="wrap">
          <div className="purpose-top">
            <div className="purpose-title">
              <h2 className="huge">
                {"Recorremos Marruecos con profesionalidad y tranquilidad"}
              </h2>
              <Link href="/transfers" className="btn btn-white">
                {"Catálogo de traslados"}
              </Link>
            </div>
            <div
              className="ph purpose-photo"
              role="img"
              aria-label="Vehículo de traslado en la costa marroquí"
              style={{ backgroundImage: "url(/img/routes/marrakech-agadir.webp)" }}
            ></div>
          </div>
          <div className="split">
            <p className="statement">
              {"Un viaje perfecto es aquel en el que todo fluye sin estrés: su chófer ya le espera puntualmente, el coche está climatizado y limpio, y el precio final coincide con exactitud con lo acordado."}
            </p>
            <p className="statement muted">
              {"Nuestros conductores cuentan con licencia oficial de Transporte Turístico, seguro comercial de viajeros y dominan el español, inglés y francés. Conocen las mejores carreteras y miradores."}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"Rutas populares"}</h2>
            <p className="statement">
              {"Tarifas estimadas por vehículo, combustible y peajes incluidos. Elija solo ida o ida y vuelta y reserve con un clic."}
            </p>
          </div>
          <div className="route-cards">
            <Link className="card" href="/es/transfers/marrakech-to-essaouira">
              <div className="ph light" style={{ backgroundImage: "url(/img/routes/marrakech-essaouira.webp)" }}></div>
              <div className="card-bar">
                <span>{"Marrakech → Essaouira"}</span>
                <span className="btn btn-black no-ring" style={{ minWidth: "0", padding: "8px 12px", fontSize: "15px" }}>
                  {"Ver ruta"}
                </span>
              </div>
            </Link>
            <Link className="card" href="/es/transfers/marrakech-to-merzouga">
              <div className="ph light" style={{ backgroundImage: "url(/img/hero-tours.webp)" }}></div>
              <div className="card-bar">
                <span>{"Marrakech → Merzouga"}</span>
                <span className="btn btn-black no-ring" style={{ minWidth: "0", padding: "8px 12px", fontSize: "15px" }}>
                  {"Ver ruta"}
                </span>
              </div>
            </Link>
          </div>

          <RoutePriceTable lang="es" />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"Nuestros servicios de transporte"}</h2>
            <p className="statement">
              {"Soluciones cómodas y fiables para todos sus desplazamientos por Marruecos."}
            </p>
          </div>
          <ServicesCarousel items={SPANISH_SERVICES} />
        </div>
      </section>

      <Fleet lang="es" />

      <Reviews items={getReviews("es")} />

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"Reserve su traslado privado en Marruecos"}</h2>
          <p>
            {"Confirmación inmediata en WhatsApp. 0% de anticipo para viajes de menos de 300 €."}
          </p>
          <div className="cta-buttons">
            <a
              href="https://wa.me/212760426269?text=%C2%A1Hola!%20Deseo%20reservar%20un%20traslado%20privado%20en%20Marruecos.%20%C2%BFPodr%C3%ADan%20indicarme%20la%20disponibilidad%3F"
              target="_blank"
              rel="noopener"
              className="btn btn-gold btn-lg no-ring"
            >
              {"Reservar por WhatsApp"}
            </a>
            <Link href="/transfers" className="btn btn-outline-white btn-lg">
              {"Ver todas las rutas"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
