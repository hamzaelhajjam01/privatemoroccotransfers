/**
 * Which journal guides to link from each route page. Route pages are the most
 * linked-to pages on the site, so a contextual link from each one passes
 * authority to the guides (and keeps readers on the site). Each route gets its
 * most specific guide first, then the general "grand taxi vs private driver"
 * guide, which matches the "taxi" searches the route pages also target.
 */
import { BLOG_IMAGES } from "./blog-images";

export type RouteGuide = { href: string; img: string; tag: string; title: string; excerpt: string };

const G: Record<string, RouteGuide> = {
  agafay: {
    href: "/blog/agafay-desert",
    img: BLOG_IMAGES["agafay-desert"],
    tag: "Day Trips",
    title: "Agafay Desert guide: things to do, camps and sunset",
    excerpt: "What Agafay is, the best time to go, day trip or overnight, and how to get there.",
  },
  ourika: {
    href: "/blog/ourika-valley",
    img: BLOG_IMAGES["ourika-valley"],
    tag: "Day Trips",
    title: "Ourika Valley day trip: waterfalls, villages and tips",
    excerpt: "The Setti Fatma waterfall walk, stops on the way up and the best season to visit.",
  },
  ouzoud: {
    href: "/blog/ouzoud-waterfalls-day-trip",
    img: BLOG_IMAGES["ouzoud-waterfalls-day-trip"],
    tag: "Day Trips",
    title: "Ouzoud Waterfalls day trip: route, boat rides and prices",
    excerpt: "155 km from Marrakech: private driver cost, Barbary macaques, raft rides and timing.",
  },
  imlil: {
    href: "/blog/imlil-high-atlas-day-trip",
    img: BLOG_IMAGES["imlil-high-atlas-day-trip"],
    tag: "Day Trips",
    title: "Imlil & High Atlas day trip: route, walks and prices",
    excerpt: "65 km from Marrakech: full-day & one-way private driver rates, Asni market and Toubkal views.",
  },
  aitBenHaddou: {
    href: "/blog/ait-ben-haddou-day-trip",
    img: BLOG_IMAGES["ait-ben-haddou-day-trip"],
    tag: "Day Trips",
    title: "Aït Benhaddou & Ouarzazate day trip: route, stops and prices",
    excerpt: "200 km over Tizi n'Tichka: full-day & one-way private driver rates, Telouet and film studios.",
  },
  taghazout: {
    href: "/blog/agadir-to-taghazout-transfer",
    img: BLOG_IMAGES["agadir-to-taghazout-transfer"],
    tag: "Airport Guides",
    title: "Agadir Airport to Taghazout transfer: surf, taxi & prices",
    excerpt: "45 km from AGA: fixed sedan & van rates, surfboard space and coastal drop-offs.",
  },
  marrakechAgadir: {
    href: "/blog/marrakech-to-agadir",
    img: BLOG_IMAGES["marrakech-to-agadir"],
    tag: "Route Guides",
    title: "Marrakech to Agadir: bus, taxi or private driver?",
    excerpt: "240 km and no train: times, prices and the easiest way to travel.",
  },
  essaouira: {
    href: "/blog/marrakech-essaouira",
    img: BLOG_IMAGES["marrakech-essaouira"],
    tag: "Route Guides",
    title: "Marrakech to Essaouira: bus, day trip or private driver?",
    excerpt: "Distance, drive time, what to see on the way and what it costs.",
  },
  sahara: {
    href: "/blog/sahara-merzouga",
    img: BLOG_IMAGES["sahara-merzouga"],
    tag: "Route Guides",
    title: "Marrakech to Merzouga: the Sahara road trip guide",
    excerpt: "The route over the Atlas to the Erg Chebbi dunes, and how to split the drive.",
  },
  fesMerzouga: {
    href: "/blog/fes-to-merzouga",
    img: BLOG_IMAGES["fes-to-merzouga"],
    tag: "Route Guides",
    title: "Fes to Merzouga: Middle Atlas, Ziz Valley & prices",
    excerpt: "460 km (~7h) via Ifrane and Azrou: fixed sedan, van and minibus rates to Erg Chebbi.",
  },
  fes: {
    href: "/blog/fes-tanneries-guide",
    img: BLOG_IMAGES["fes-tanneries-guide"],
    tag: "Morocco Tips",
    title: "Visiting the Fes tanneries without stress",
    excerpt: "Chouara vs Sidi Moussa, how tanning works and tips for your visit.",
  },
  airport: {
    href: "/blog/airport-transfer",
    img: BLOG_IMAGES["airport-transfer"],
    tag: "Airport Guides",
    title: "Marrakech airport transfer: taxi, bus or private driver?",
    excerpt: "What happens after landing at RAK and how to avoid airport taxi hassle.",
  },
  casablancaAirport: {
    href: "/blog/casablanca-airport-transfer",
    img: BLOG_IMAGES["casablanca-airport-transfer"],
    tag: "Airport Guides",
    title: "Casablanca Airport (CMN) transfer: taxi, train or private driver?",
    excerpt: "CMN arrivals to Casablanca (€59), Marrakech (€159), Fes (€227), ONCF train and grand taxis compared.",
  },
  fesAirport: {
    href: "/blog/fes-airport-transfer",
    img: BLOG_IMAGES["fes-airport-transfer"],
    tag: "Airport Guides",
    title: "Fes Airport (FEZ) transfer: taxi, bus or private driver?",
    excerpt: "FEZ arrivals to Fes Medina (€59 / 649 MAD), medina gate drop-offs, Line 16 bus and grand taxis compared.",
  },
  essaouiraAirport: {
    href: "/blog/essaouira-airport-transfer",
    img: BLOG_IMAGES["essaouira-airport-transfer"],
    tag: "Airport Guides",
    title: "Essaouira Airport (ESU) transfer: taxi, bus or private driver?",
    excerpt: "ESU arrivals to Essaouira Medina (€50 / 550 MAD), Marrakech (€136), Taghazout (€136) and surfboard transfers.",
  },
  dayTrips: {
    href: "/blog/day-trips",
    img: BLOG_IMAGES["day-trips"],
    tag: "Day Trips",
    title: "7 best day trips from Marrakech with a private driver",
    excerpt: "Essaouira, Ourika, Ait Benhaddou, Imlil, Ouzoud, Agafay and Ouarzazate.",
  },
  chefchaouen: {
    href: "/blog/how-to-get-to-chefchaouen",
    img: BLOG_IMAGES["how-to-get-to-chefchaouen"],
    tag: "Route Guides",
    title: "How to get to Chefchaouen from Tangier, Fes or Casablanca",
    excerpt: "No train to the blue city: coach or private driver, times and prices.",
  },
  marrakechFes: {
    href: "/blog/marrakech-to-fes",
    img: BLOG_IMAGES["marrakech-to-fes"],
    tag: "Route Guides",
    title: "Marrakech to Fes: train, bus or private driver?",
    excerpt: "Times, costs and the scenic Middle Atlas route via Ifrane.",
  },
  casablanca: {
    href: "/blog/casablanca-to-marrakech",
    img: BLOG_IMAGES["casablanca-to-marrakech"],
    tag: "Route Guides",
    title: "Casablanca to Marrakech: train, bus or private driver?",
    excerpt: "Times, costs and the easiest way from Casablanca city or airport to Marrakech.",
  },
  gettingAround: {
    href: "/blog/getting-around-morocco",
    img: BLOG_IMAGES["getting-around-morocco"],
    tag: "Morocco Tips",
    title: "Transportation in Morocco: train, bus, taxi or private driver?",
    excerpt: "Costs, comfort and luggage space for every way of travelling between cities.",
  },
  taxi: {
    href: "/blog/grand-taxi-vs-private-driver",
    img: BLOG_IMAGES["grand-taxi-vs-private-driver"],
    tag: "Morocco Tips",
    title: "Grand taxi vs private driver in Morocco: which to choose?",
    excerpt: "How shared grand taxis work, what they really cost and when a private driver is worth it.",
  },
};

export function guidesForRoute(slug: string): RouteGuide[] {
  const s = slug.toLowerCase();
  const first =
    /agafay/.test(s) ? G.agafay
    : /ourika|setti-fatma/.test(s) ? G.ourika
    : /ouzoud/.test(s) ? G.ouzoud
    : /marrakech/.test(s) && /agadir/.test(s) ? G.marrakechAgadir
    : /casablanca-airport/.test(s) && !/marrakech/.test(s) ? G.casablancaAirport
    : /essaouira-airport/.test(s) ? G.essaouiraAirport
    : /taghazout|agadir|imsouane|paradise-valley/.test(s) ? G.taghazout
    : /fes.*merzouga|merzouga.*fes/.test(s) ? G.fesMerzouga
    : /merzouga|zagora|sahara|erg-/.test(s) ? G.sahara
    : /essaouira/.test(s) && /marrakech/.test(s) ? G.essaouira
    : /ait-ben|ouarzazate/.test(s) ? G.aitBenHaddou
    : /imlil/.test(s) ? G.imlil
    : /oukaimeden|lalla-takerkoust/.test(s) ? G.dayTrips
    : /chefchaouen/.test(s) ? G.chefchaouen
    : /marrakech/.test(s) && /(^|-)fes(-|$)/.test(s) ? G.marrakechFes
    : /fes-airport/.test(s) ? G.fesAirport
    : /(^|-)fes(-|$)/.test(s) && !/airport/.test(s) ? G.fes
    : /casablanca/.test(s) && /marrakech/.test(s) ? G.casablanca
    : /marrakech-airport/.test(s) ? G.airport
    : G.gettingAround;
  return first === G.taxi ? [G.taxi] : [first, G.taxi];
}
