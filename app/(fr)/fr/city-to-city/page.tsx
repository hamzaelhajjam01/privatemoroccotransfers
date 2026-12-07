import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, WHATSAPP_NUMBER, buildMultilingualAlternates } from "@/lib/site";
import { getRoutePriceEur } from "@/lib/pricing";

export const metadata: Metadata = {
  title: { absolute: "Transferts Intervilles Maroc — Tarifs Estimés" },
  description: "Transferts intervilles privés à tarifs estimés entre toutes les villes du Maroc. Marrakech à Essaouira, Casablanca à Marrakech, Agadir, Ouarzazate et Sahara. Péages, carburant et arrêts photos inclus.",
  alternates: buildMultilingualAlternates("/city-to-city", "fr"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/fr` },
        { "@type": "ListItem", position: 2, name: "Transferts Intervilles", item: `${SITE_URL}/fr/city-to-city` },
      ],
    },
    {
      "@type": "Service",
      name: "Transferts Intervilles au Maroc",
      description: "Liaisons privées directes de ville à ville au Maroc avec chauffeurs professionnels agréés, carburant et péages inclus.",
      image: `${SITE_URL}/cars/mercedes-vito.webp`,
      url: `${SITE_URL}/fr/city-to-city`,
      provider: {
        "@type": "LocalBusiness",
        name: SITE_NAME,
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "EUR",
        lowPrice: "50",
        highPrice: "405",
        offerCount: "35",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/fr/city-to-city`,
      },
    },
    {
      "@type": "TaxiService",
      name: "Service Intervilles Chauffeur Privé Maroc",
      provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL, telephone: `+${WHATSAPP_NUMBER}` },
      areaServed: "Morocco",
      description: "Liaisons privées directes de ville à ville au Maroc avec chauffeurs professionnels agréés.",
    },
  ],
};

const CITY_LISTINGS = [
  {
    category: "marrakech",
    title: "Marrakech → Essaouira",
    slug: "marrakech-to-essaouira",
    distance: "180 km",
    duration: "2h30",
    priceEur: 90,
    priceMad: 980,
    desc: "Autoroute et route côtière. Arrêt photo possible auprès des chèvres sur les arganiers.",
    bg: "/img/routes/marrakech-essaouira.webp",
  },
  {
    category: "marrakech",
    title: "Marrakech → Agadir / Taghazout",
    slug: "marrakech-to-agadir",
    distance: "240 km",
    duration: "3h00",
    priceEur: 135,
    priceMad: 1480,
    desc: "Autoroute moderne A3 traversant le Haut Atlas. Dépose directe à votre surf camp ou resort.",
    bg: "/img/routes/marrakech-agadir.webp",
  },
  {
    category: "casablanca",
    title: "Casablanca → Marrakech",
    slug: "casablanca-to-marrakech",
    distance: "240 km",
    duration: "2h45",
    priceEur: 150,
    priceMad: 1650,
    desc: "Liaison autoroutière A7 de centre-ville à centre-ville ou vers votre riad dans la médina.",
    bg: "/img/routes/marrakech-casablanca.webp",
  },
  {
    category: "marrakech",
    title: "Marrakech → Désert de Merzouga (Sahara)",
    slug: "marrakech-to-merzouga",
    distance: "560 km",
    duration: "8h30",
    priceEur: 475,
    priceMad: 5225,
    desc: "Traversée du Haut Atlas et vallée du Dadès jusqu'aux dunes d'Erg Chebbi à Merzouga.",
    bg: "/img/hero-tours.webp",
  },
  {
    category: "marrakech",
    title: "Marrakech → Fès",
    slug: "marrakech-to-fes",
    distance: "530 km",
    duration: "6h00",
    priceEur: 415,
    priceMad: 4565,
    desc: "Grande liaison autoroutière via Casablanca ou via Beni Mellal avec arrêts déjeuner.",
    bg: "/img/routes/marrakech-fes.webp",
  },
  {
    category: "marrakech",
    title: "Marrakech → Ouarzazate / Aït Ben Haddou",
    slug: "marrakech-to-ouarzazate",
    distance: "200 km",
    duration: "4h00",
    priceEur: 175,
    priceMad: 1925,
    desc: "Franchissement mythique du col du Tizi n'Tichka (2 260 m). Arrêts panoramiques garantis.",
    bg: "/img/routes/marrakech-merzouga.webp",
  },
  {
    category: "fes",
    title: "Fès → Désert de Merzouga",
    slug: "fes-to-merzouga",
    distance: "460 km",
    duration: "7h00",
    priceEur: 390,
    priceMad: 4290,
    desc: "Descente à travers le Moyen Atlas, Ifrane et la vallée du Ziz jusqu'aux dunes du Sahara.",
    bg: "/img/blog/sahara-merzouga.webp",
  },
  {
    category: "casablanca",
    title: "Casablanca → Essaouira",
    slug: "casablanca-to-essaouira",
    distance: "380 km",
    duration: "4h15",
    priceEur: 330,
    priceMad: 3630,
    desc: "Liaison directe le long de la côte atlantique via El Jadida et Safi jusqu'à la médina d'Essaouira.",
    bg: "/img/routes/marrakech-essaouira.webp",
  },
];

export default function FrenchCityToCityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/fr">Accueil</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Transferts Intervilles</span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            Service Porte-à-Porte · Péages &amp; Carburant Inclus
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            Transferts Intervilles
            <br />
            au Maroc
          </h1>
          <p className="hero-sub">
            Voyagez entre toutes les villes du Maroc en toute quiétude. Véhicules confortables et climatisés, chauffeurs expérimentés, arrêts panoramiques flexibles et tarifs estimés par véhicule.
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="container">
          <div className="filter-bar-inner">
            <button className="filter-btn active" data-filter="all">Tous les Trajets</button>
            <button className="filter-btn" data-filter="marrakech">Depuis Marrakech</button>
            <button className="filter-btn" data-filter="casablanca">Depuis Casablanca</button>
            <button className="filter-btn" data-filter="fes">Depuis Fès</button>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <span className="section-label">Liaisons Nationales</span>
              <h2 className="heading-lg" style={{ margin: 0 }}>Trajets Intervilles les Plus Demandés</h2>
            </div>
            <Link href="/fr/transfers" className="btn btn-outline">
              Annuaire Complet 150+ Liaisons ↗
            </Link>
          </div>

          <div className="listing-grid">
            {CITY_LISTINGS.map((item) => {
              const live = getRoutePriceEur(item.slug, item.priceEur);
              return (
              <div key={item.slug} className="listing-card" data-category={item.category}>
                <div className="listing-img" style={{ backgroundImage: `url(${item.bg})` }}>
                  <span className="listing-badge">Interville</span>
                  <span className="listing-fixed-badge">Tarif Estimé</span>
                </div>
                <div className="listing-body">
                  <h3 className="listing-title">
                    <Link href={`/fr/transfers/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <div className="listing-features">
                    <span className="feature-tag">{item.distance}</span>
                    <span className="feature-tag">~{item.duration}</span>
                    <span className="feature-tag">Berline / Van</span>
                  </div>
                  <p style={{ fontSize: "14px", color: "var(--muted)", margin: "12px 0", lineHeight: "1.5" }}>
                    {item.desc}
                  </p>
                  <ul className="listing-includes">
                    <li>Chauffeur professionnel bilingue</li>
                    <li>Service porte-à-porte &amp; tous péages inclus</li>
                    <li>Paiement à l'arrivée (0% acompte &lt; 300 €)</li>
                  </ul>
                  <div className="listing-footer">
                    <div>
                      <div className="listing-price-from">Dès</div>
                      <div className="listing-price-amount">
                        €{live.eur} est. ({live.mad} MAD)
                      </div>
                      <div className="listing-price-unit">par voiture</div>
                    </div>
                    <Link href={`/fr/transfers/${item.slug}`} className="btn btn-gold" style={{ padding: "10px 20px" }}>
                      Tarifs &amp; Détails
                    </Link>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">Votre trajet n'est pas dans la liste ?</h2>
          <p>
            Nous couvrons l'intégralité du réseau routier marocain. Envoyez-nous simplement vos villes de départ et d'arrivée sur WhatsApp pour un devis estimé immédiat.
          </p>
          <div className="cta-buttons">
            <a
              href="https://wa.me/212760426269?text=Bonjour!%20Je%20cherche%20un%20transfert%20interville%20au%20Maroc.%20Pouvez-vous%20me%20proposer%20un%20tarif%20estim%C3%A9%20?"
              target="_blank"
              rel="noopener"
              className="btn btn-gold btn-lg no-ring"
            >
              Demander un devis sur WhatsApp
            </a>
            <Link href="/fr/calculator" className="btn btn-outline-white btn-lg">
              Calculateur de Prix en Ligne
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
