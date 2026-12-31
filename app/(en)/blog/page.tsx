import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BLOG_IMAGES } from "@/lib/blog-images";

export const metadata: Metadata = {
  title: { absolute: "Morocco Travel Blog & Driver Guides | Private Morocco Transfers" },
  description: "Expert travel guides for Morocco. Private driver tips, route guides, airport advice and Morocco travel planning from local experts.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/blog` },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
              {"Blog"}
            </span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>
            {"Travel Guides · Driver Tips · Morocco"}
          </span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>
            {"Morocco"}
            <br />
            {"Travel Blog"}
          </h1>
          <p className="hero-sub">
            {"Expert guides to traveling in Morocco with a private driver. Routes, prices, tips and local knowledge from our team."}
          </p>
        </div>
      </div>
      <div className="filter-bar">
        <div className="container">
          <div className="filter-bar-inner">
            <button className="filter-btn active" data-filter="all">
              {"All Articles"}
            </button>
            <button className="filter-btn" data-filter="route">
              {"Route Guides"}
            </button>
            <button className="filter-btn" data-filter="faq">
              {"Driver FAQ"}
            </button>
            <button className="filter-btn" data-filter="tips">
              {"Morocco Tips"}
            </button>
            <button className="filter-btn" data-filter="airport">
              {"Airport Guides"}
            </button>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="blog-grid">
            <div className="blog-card" data-category="airport">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["essaouira-airport-transfer"]})` }}></div>
              <span className="blog-tag">
                {"Airport Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/essaouira-airport-transfer">
                  {"Essaouira Airport (ESU) Transfer Guide: Taxi, Bus or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"ESU arrivals to Essaouira Medina (€50 / 550 MAD), Marrakech (€136), Taghazout (€136), Agadir (€150), airport taxi and bus rates compared."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-31"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="airport">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["fes-airport-transfer"]})` }}></div>
              <span className="blog-tag">
                {"Airport Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/fes-airport-transfer">
                  {"Fes Airport (FEZ) Transfer Guide: Taxi, Bus or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"FEZ arrivals to Fes Medina (€59 / 649 MAD), Chefchaouen (€191), Merzouga (€336), Line 16 bus and grand taxi rates compared."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-30"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="airport">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["casablanca-airport-transfer"]})` }}></div>
              <span className="blog-tag">
                {"Airport Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/casablanca-airport-transfer">
                  {"Casablanca Airport (CMN) Transfer Guide: Taxi, Train or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"CMN Terminal 1 & 2 arrivals: €59 (649 MAD) to Casablanca, €159 to Marrakech, €227 to Fes, ONCF train and grand taxi rates compared."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-29"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["morocco-itinerary-5-days"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/morocco-itinerary-5-days">
                  {"Morocco Itinerary for 5 Days: 3 Routes That Work"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Imperial cities, the Sahara or Marrakech with day trips: day-by-day plans with real driving times and prices per vehicle."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-28"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["fes-to-merzouga"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/fes-to-merzouga">
                  {"Fes to Merzouga & Sahara Desert: Private Driver Guide (2027)"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"460 km (~7h) via Ifrane, Azrou cedar forest and Ziz Valley: €336 (3,696 MAD) sedan, €345 van and €377 minibus per vehicle."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-28"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["imlil-high-atlas-day-trip"]})` }}></div>
              <span className="blog-tag">
                {"Day Trips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/imlil-high-atlas-day-trip">
                  {"Marrakech to Imlil & High Atlas Day Trip: Private Driver Guide (2027)"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"65 km (~1h30) into the Toubkal foothills: €150 (1,650 MAD) full-day return or €86 (946 MAD) one-way per vehicle, Asni souk and Aroumd walk."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-27"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["best-time-to-visit-morocco"]})` }}></div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/best-time-to-visit-morocco">
                  {"Best Time to Visit Morocco in 2027: Weather by Month"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Temperatures for the cities, coast and desert, Ramadan and Eid dates, and when to go for each trip."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-25"}
                </span>
                <span>
                  {"6 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["tipping-in-morocco"]})` }}></div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/tipping-in-morocco">
                  {"Tipping in Morocco: How Much to Tip Drivers, Guides and Hotels"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Usual amounts in dirhams, when to tip, and when you don't need to."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-25"}
                </span>
                <span>
                  {"5 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["marrakech-to-agadir"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/marrakech-to-agadir">
                  {"Marrakech to Agadir: Bus, Taxi or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"240 km, about 3 hours and no train: coach, grand taxi, rental car and private driver compared."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-24"}
                </span>
                <span>
                  {"6 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["taxi-in-marrakech"]})` }}></div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/taxi-in-marrakech">
                  {"Taxis in Marrakech: Fair Prices, Meters, Uber and Scams"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"What a ride should cost by day and at night, and how to avoid overpaying."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-24"}
                </span>
                <span>
                  {"6 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["is-morocco-safe"]})` }}></div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/is-morocco-safe">
                  {"Is Morocco Safe to Visit? What Travellers Should Know"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"What official travel advice says, common scams, tips for women and families, and emergency numbers."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-24"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["ait-ben-haddou-day-trip"]})` }}></div>
              <span className="blog-tag">
                {"Day Trips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/ait-ben-haddou-day-trip">
                  {"Marrakech to Aït Benhaddou & Ouarzazate Day Trip: Private Driver Guide (2026)"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"200 km (~4h) over Tizi n'Tichka pass: €285 (3,140 MAD) return or €159 (1,749 MAD) one-way per vehicle, Telouet route and Ouarzazate studios."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-24"}
                </span>
                <span>
                  {"9 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="airport">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["agadir-to-taghazout-transfer"]})` }}></div>
              <span className="blog-tag">
                {"Airport Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/agadir-to-taghazout-transfer">
                  {"Agadir Airport to Taghazout Transfer: Surf, Taxi & Private Driver Guide (2026)"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"45 km (~45 min) from AGA Airport: fixed sedan & surf-van prices in EUR & MAD, surfboard logistics, Tamraght and Imsouane transfers."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-20"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["ouzoud-waterfalls-day-trip"]})` }}></div>
              <span className="blog-tag">
                {"Day Trips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/ouzoud-waterfalls-day-trip">
                  {"Marrakech to Ouzoud Waterfalls Day Trip: Private Driver Guide (2026)"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"155 km (~2h30) from Marrakech: 2026 per-vehicle return & one-way prices, wooden boat rides, Barbary macaques and timing."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-15"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["morocco-itinerary-private-driver"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/morocco-itinerary-private-driver">
                  {"7-Day & 10-Day Morocco Itinerary with a Private Driver (2026)"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Day-by-day Marrakech, Atlas, Sahara, Fes and Chefchaouen routes plus 2026 private vehicle prices and booking tips."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-14"}
                </span>
                <span>
                  {"9 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="faq">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["private-driver-morocco-guide"]})` }}></div>
              <span className="blog-tag">
                {"Driver FAQ"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/private-driver-morocco-guide">
                  {"Hiring a Private Driver in Morocco: A Guide for US Travelers"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Costs, what's included, arriving in Casablanca, paying in dollars and tipping: what American travelers should know before hiring a driver."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-12"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["rent-a-car-in-morocco"]})` }}></div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/rent-a-car-in-morocco">
                  {"Rent a Car in Morocco or Hire a Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Driving rules, safety, parking near the medina and real costs, and when a rental car or a private driver makes more sense."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-05"}
                </span>
                <span>
                  {"9 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["how-to-get-to-chefchaouen"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/how-to-get-to-chefchaouen">
                  {"How to Get to Chefchaouen: From Tangier, Fes, Casablanca or Marrakech"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"No train to the blue city: coach or private driver from Tangier, Fes, Casablanca or Marrakech, with times and prices."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-12-01"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["marrakech-to-fes"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/marrakech-to-fes">
                  {"Marrakech to Fes: Train, Bus or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Train, coach or private driver compared, plus the scenic Middle Atlas route via Ifrane and the Sahara alternative."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-29"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["casablanca-to-marrakech"]})` }}></div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/casablanca-to-marrakech">
                  {"Casablanca to Marrakech: Train, Bus or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Train, coach, grand taxi or private driver from Casablanca city or airport: times, costs and which to choose."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-26"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["agafay-desert"]})` }}></div>
              <span className="blog-tag">
                {"Day Trips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/agafay-desert">
                  {"Agafay Desert from Marrakech: Day Trip, Camps & How to Get There"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"A stone desert 45 minutes from Marrakech: camel rides, sunset dinners, overnight camps and how to get there."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-14"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["ourika-valley"]})` }}></div>
              <span className="blog-tag">
                {"Day Trips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/ourika-valley">
                  {"Ourika Valley Day Trip from Marrakech: Waterfalls, Villages & Tips"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"The Setti Fatma waterfalls, riverside lunch, Berber villages and the best season to visit."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-14"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["getting-around-morocco"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Transport · 2026 Guide"}
                </div>
              </div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/getting-around-morocco">
                  {"Transportation in Morocco: Train, Bus, Taxi or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Trains, coaches, taxis, car rental and private drivers compared, route by route, with travel times and fixed prices."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-06"}
                </span>
                <span>
                  {"10 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["fes-tanneries-guide"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Fes · Culture"}
                </div>
              </div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/fes-tanneries-guide">
                  {"Fes Tanneries Guide: How to Visit the Chouara Tannery"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"The mint leaf ritual, rooftop terraces, treading vats, avoiding faux guides, and booking day trips to Volubilis, Meknes, and Chefchaouen."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-06"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["grand-taxi-vs-private-driver"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Transport · Morocco"}
                </div>
              </div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/grand-taxi-vs-private-driver">
                  {"Grand Taxi vs Private Driver in Morocco: Which Should You Choose?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Luggage limits, shared seating, air conditioning, and price breakdowns. Everything you need to decide between a grand taxi and a private chauffeur."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-06"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["marrakech-essaouira"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Marrakech · Essaouira"}
                </div>
              </div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/marrakech-essaouira">
                  {"Marrakech to Essaouira: Bus, Day Trip or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Coach vs private driver, argan stops on the way, day trip or overnight, and what to do in Essaouira."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-11-01"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="faq">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["driver-cost"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Pricing · Morocco"}
                </div>
              </div>
              <span className="blog-tag">
                {"Driver FAQ"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/driver-cost">
                  {"How Much Does a Private Driver Cost in Morocco? 2026 Prices"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Real 2026 prices per route, per day and per vehicle, what is included and how to pay."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-10-28"}
                </span>
                <span>
                  {"6 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="tips">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["day-trips"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Day Trips · Marrakech"}
                </div>
              </div>
              <span className="blog-tag">
                {"Morocco Tips"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/day-trips">
                  {"7 Best Day Trips from Marrakech with a Private Driver"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"Essaouira, Ourika, Imlil, Aït Benhaddou, Ouzoud and Agafay: drive times and full-day prices."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-10-20"}
                </span>
                <span>
                  {"7 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="route">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["sahara-merzouga"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Sahara · Merzouga"}
                </div>
              </div>
              <span className="blog-tag">
                {"Route Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/sahara-merzouga">
                  {"Marrakech to Merzouga: Route, Stops and Private Driver Prices"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"The road over the Atlas via Dades and Todra to the Erg Chebbi dunes, in one day or two."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-10-15"}
                </span>
                <span>
                  {"8 min read"}
                </span>
              </div>
            </div>
            <div className="blog-card" data-category="airport">
              <div className="blog-img" style={{ backgroundImage: `url(${BLOG_IMAGES["airport-transfer"]})` }}>
                <div className="blog-img-label" style={{ display: "none" }}>
                  {"Airport · Marrakech"}
                </div>
              </div>
              <span className="blog-tag">
                {"Airport Guides"}
              </span>
              <h2 className="blog-title">
                <Link href="/blog/airport-transfer">
                  {"Marrakech Airport Transfer: Taxi, Bus or Private Driver?"}
                </Link>
              </h2>
              <p className="blog-excerpt">
                {"First time at Marrakech Menara Airport? Here's exactly what to do from the moment you land — including transfer options and prices."}
              </p>
              <div className="blog-meta">
                <span>
                  {"2026-10-10"}
                </span>
                <span>
                  {"5 min read"}
                </span>
              </div>
            </div>
          </div>
          <div className="pagination">
            <div className="page-btn active">
              {"1"}
            </div>
            <div className="page-btn">
              {"2"}
            </div>
            <div className="page-btn">
              {"→"}
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">
                {"Questions"}
              </span>
              <h2 className="heading-lg">
                {"Frequently asked"}
              </h2>
            </div>
          </div>
          <div className="faq-list" style={{ maxWidth: "800px" }}>
            <div className="faq-item">
              <div className="faq-question">
                {"Should I hire a private driver or rent a car in Morocco?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"A private driver is ideal for long inter-city routes, mountain roads, desert tracks and anyone who prefers not to navigate Moroccan traffic. Self-drive works well for coastal routes and shorter stays where you want full flexibility."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"How much does a private driver cost per day in Morocco?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Day rates for a licensed private driver in Morocco typically range from €150 to €220 (approx. 1,650 to 2,420 MAD) for city chauffeur service and short excursions, and €180 to €240 per day for multi-day touring circuits all-inclusive (driver fee, fuel, tolls, and insurance)."}
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                {"Is it safe to travel by private driver in Morocco?"}
                <span className="faq-icon">
                  {"+"}
                </span>
              </div>
              <div className="faq-answer">
                {"Yes. All our drivers are licensed, professional and experienced. Traveling by private driver is one of the safest and most comfortable ways to get around Morocco."}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
