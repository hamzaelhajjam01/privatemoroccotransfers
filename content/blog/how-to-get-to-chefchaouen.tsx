import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; distance: string; duration: string; price_sedan: number; price_van: number; price_minibus: number };
const routes = routeData as RoutePrice[];
const find = (slug: string) => routes.find((r) => r.slug === slug);
const eur = (slug: string, fallback: number) => find(slug)?.price_sedan ?? fallback;
const tangier = eur("tangier-to-chefchaouen", 135);
const fes = eur("fes-to-chefchaouen", 220);
const casablanca = eur("casablanca-to-chefchaouen", 260);
const marrakech = eur("marrakech-to-chefchaouen", 295);
const tangierVan = find("tangier-to-chefchaouen")?.price_van ?? 160;

/** Origins compared in the table: [label, slug, fallback price, best for]. */
const FROM: { label: string; slug: string; fallback: number; best: string }[] = [
  { label: "Tangier", slug: "tangier-to-chefchaouen", fallback: 135, best: "Closest city and airport; the easiest way in" },
  { label: "Fes", slug: "fes-to-chefchaouen", fallback: 220, best: "Popular stop between Fes and the north" },
  { label: "Casablanca", slug: "casablanca-to-chefchaouen", fallback: 260, best: "Long-haul flights landing at CMN" },
  { label: "Marrakech", slug: "marrakech-to-chefchaouen", fallback: 295, best: "Long day; many split it or go via Fes" },
];

export const title = "How to Get to Chefchaouen from Tangier, Fes or Casablanca | Private Morocco Transfers";
export const description = `How to get to Chefchaouen, the blue city: no train, so bus or private driver from Tangier (2h), Fes (3.5h) or Casablanca. Times, tips and prices from €${tangier}.`;

export const faqs: GuideFaq[] = [
  {
    q: "Is there a train to Chefchaouen?",
    a: "No. Chefchaouen has no railway station. The nearest stations are in Tangier and Fes, so the last part of the journey is always by road: a CTM coach, a grand taxi or a private driver.",
  },
  {
    q: "What is the closest airport to Chefchaouen?",
    a: `Tangier Ibn Battouta airport (TNG), about 2 hours by road. Fes Saiss airport is about 3.5 to 4 hours away. A private transfer from Tangier to Chefchaouen costs from €${tangier} per vehicle.`,
  },
  {
    q: "How long is the drive from Fes to Chefchaouen?",
    a: `About 200 km, which takes around 3.5 hours through the Rif foothills via Ouazzane. A private transfer costs from €${fes} per vehicle; the CTM coach takes longer.`,
  },
  {
    q: "Can you do Chefchaouen as a day trip?",
    a: "From Tangier, yes: it's about 2 hours each way, leaving 4 to 5 hours in town. From Fes it's possible but long, with about 7 hours of driving in one day, so most travellers stay at least one night in Chefchaouen.",
  },
  {
    q: "Can cars drive into the Chefchaouen medina?",
    a: "No. The blue medina is a maze of stepped, car-free alleys. Drivers stop at the nearest gate or square, such as near Bab el-Ain, and many guesthouses send someone to help with luggage, which is useful as some streets are steep.",
  },
  {
    q: "How many days do you need in Chefchaouen?",
    a: "One night is enough to see the medina, the Ras el-Ma spring and the sunset from the Spanish Mosque. With two nights you can add a hike to the Akchour waterfalls in the Rif mountains.",
  },
];

const cell = { padding: "12px 8px" } as const;

export default function Content() {
  return (
    <GuidePost
      category="Route Guides"
      h1="How to Get to Chefchaouen: From Tangier, Fes, Casablanca or Marrakech"
      date="2026-12-01"
      readTime="8 min read"
      image="/img/blog/how-to-get-to-chefchaouen.webp"
      imageAlt="Stepped blue alley with flower pots in the Chefchaouen medina, with the green Rif mountains rising behind"
      faqs={faqs}
      cta={{
        title: "Travelling to Chefchaouen?",
        sub: `Estimated prices from €${tangier} est. per vehicle from Tangier, door to door to the nearest gate to your guesthouse.`,
        routeHref: "/transfers/tangier-to-chefchaouen",
        routeLabel: "Tangier to Chefchaouen Transfer",
        wa: "Hello! I read your Chefchaouen guide and would like a private transfer to Chefchaouen.",
      }}
      related={[
        { href: "/blog/fes-tanneries-guide", img: "/img/blog/fes-tanneries-guide-card.webp", tag: "Morocco Tips", title: "Fes Tanneries Guide", excerpt: "Visiting Chouara and the best day trips from Fes.", date: "2026-11-06" },
        { href: "/blog/marrakech-to-fes", img: "/img/blog/marrakech-to-fes-card.webp", tag: "Route Guides", title: "Marrakech to Fes: Train, Bus or Private Driver?", excerpt: "Every way to get to Fes, including the Middle Atlas route.", date: "2026-11-29" },
        { href: "/blog/getting-around-morocco", img: "/img/blog/getting-around-morocco-card.webp", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"Chefchaouen, the blue city tucked into the Rif mountains, is one of the most photographed places in Morocco. It's also one of the harder ones to reach: there's no train and no airport, so every trip ends on a mountain road. Here's how to get there from each of the main cities, and which option suits your trip."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`there is no train to Chefchaouen. The easiest way in is from Tangier, about 2 hours by road; Fes is about 3.5 hours. CTM coaches are the cheapest option, while a private driver goes door to door from €${tangier} per vehicle from Tangier or €${fes} from Fes.`}
      </p>

      <h2>{"Getting to Chefchaouen from each city"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"From"}</th>
              <th style={cell}>{"Distance"}</th>
              <th style={cell}>{"Drive time"}</th>
              <th style={cell}>{"Private driver (sedan)"}</th>
              <th style={cell}>{"Good to know"}</th>
            </tr>
          </thead>
          <tbody>
            {FROM.map((f, i) => {
              const r = find(f.slug);
              return (
                <tr key={f.slug} style={i < FROM.length - 1 ? { borderBottom: "1px solid var(--rule)" } : undefined}>
                  <td style={cell}>{f.label}</td>
                  <td style={cell}>{r?.distance ?? ""}</td>
                  <td style={cell}>{r?.duration ?? ""}</td>
                  <td style={cell}><Link href={`/transfers/${f.slug}`}>{`€${r?.price_sedan ?? f.fallback}`}</Link></td>
                  <td style={cell}>{f.best}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>{"Prices are per vehicle for 1 to 4 passengers, including fuel and tolls. Vans and minibuses are available for larger groups."}</p>

      <h2>{"From Tangier"}</h2>
      <p>
        {"Tangier is the closest city and has the nearest airport, Tangier Ibn Battouta (TNG), plus the Al Boraq high-speed train from Rabat and Casablanca. The road heads south-east through Tetouan and climbs into the Rif, about 2 hours in total."}
      </p>
      <p>
        {"A "}
        <Link href="/transfers/tangier-to-chefchaouen">{"Tangier to Chefchaouen private transfer"}</Link>
        {` costs €${tangier} per sedan or €${tangierVan} for a van, from your hotel or the airport. CTM coaches also run the route from Tangier's bus station. Arriving by train? Your driver can meet you at Tanger Ville station.`}
      </p>

      <h2>{"From Fes"}</h2>
      <p>
        {"Fes to Chefchaouen is a classic leg of a Morocco trip. The drive takes about 3.5 hours through olive groves and the Rif foothills, passing the market town of Ouazzane. A "}
        <Link href="/transfers/fes-to-chefchaouen">{"Fes to Chefchaouen transfer"}</Link>
        {` costs from €${fes} per vehicle. Coaches are cheaper but slower and leave from the bus station. Our `}
        <Link href="/blog/fes-tanneries-guide">{"Fes guide"}</Link>
        {" covers what to see before you go."}
      </p>

      <h2>{"From Casablanca or Rabat"}</h2>
      <p>
        {`Casablanca is about 340 km and 5 hours by road. A `}
        <Link href="/transfers/casablanca-to-chefchaouen">{"Casablanca to Chefchaouen transfer"}</Link>
        {` costs from €${casablanca}. Alternatively, take the Al Boraq high-speed train north to Tangier and continue by road, which works well if you're travelling light.`}
      </p>

      <h2>{"From Marrakech"}</h2>
      <p>
        {`Marrakech is the furthest, about 580 km and 6.5 hours of driving. A direct `}
        <Link href="/transfers/marrakech-to-chefchaouen">{"Marrakech to Chefchaouen transfer"}</Link>
        {` costs from €${marrakech}, but most travellers break the journey: Marrakech to Fes first (see our `}
        <Link href="/blog/marrakech-to-fes">{"Marrakech to Fes guide"}</Link>
        {"), then Fes to Chefchaouen a few days later."}
      </p>

      <h2>{"Coach, grand taxi or private driver?"}</h2>
      <ul>
        <li>
          <strong>{"CTM coach: "}</strong>
          {"the cheapest option per person, with fixed departures from bus stations in Tangier, Fes and Casablanca. Book ahead in busy periods, as seats sell out."}
        </li>
        <li>
          <strong>{"Grand taxi: "}</strong>
          {"possible from Tetouan and some nearby towns, usually shared by six passengers with little luggage space. See our "}
          <Link href="/blog/grand-taxi-vs-private-driver">{"grand taxi guide"}</Link>
          {"."}
        </li>
        <li>
          <strong>{"Private driver: "}</strong>
          {"door to door at the time you choose, with space for luggage and stops on the way. Best value for couples, families and groups, and the easiest option from the airport."}
        </li>
      </ul>

      <h2>{"Arriving in Chefchaouen"}</h2>
      <p>
        {"The blue medina is car-free and built on a slope, with many stepped alleys. Your driver stops at the nearest gate or square, such as near Bab el-Ain, and many guesthouses send someone to meet you and carry bags. Pack light if you can, or use a bag that's easy to carry up steps."}
      </p>

      <h2>{"What to do in Chefchaouen"}</h2>
      <ul>
        <li>{"Wander the blue-washed alleys early in the morning, before the day visitors arrive."}</li>
        <li>{"Visit the kasbah and its garden on Place Outa el-Hammam, the main square."}</li>
        <li>{"Walk up to the Spanish Mosque for the sunset view over the town."}</li>
        <li>{"See the Ras el-Ma spring at the edge of the medina."}</li>
        <li>{"With an extra day, hike to the Akchour waterfalls and the God's Bridge rock arch in Talassemtane National Park."}</li>
      </ul>

      <h2>{"Popular routes through the north"}</h2>
      <p>
        {"A common plan is to land in Tangier, spend a night or two in Chefchaouen, then continue to Fes and on to the Sahara via "}
        <Link href="/transfers/fes-to-merzouga">{"Fes to Merzouga"}</Link>
        {". Or do it in reverse, ending with a flight home from Tangier. Ask us for an estimated price for the whole route with one driver, or see our "}
        <Link href="/multi-day-tours">{"multi-day tours"}</Link>
        {"."}
      </p>

      <h2>{"How to book"}</h2>
      <p>
        {"Send us a WhatsApp message with your pickup point (hotel, airport or train station), your guesthouse in Chefchaouen, the date, and the number of passengers and bags. We confirm an estimated price per vehicle. No deposit is needed for trips under €500."}
      </p>
    </GuidePost>
  );
}
