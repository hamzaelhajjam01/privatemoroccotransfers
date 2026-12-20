import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = {
  slug: string;
  distance: string;
  duration: string;
  price_sedan: number;
  price_van: number;
  price_minibus: number;
};

const routes = routeData as RoutePrice[];
const find = (slug: string) => routes.find((r) => r.slug === slug);
const mad = (eur: number) => (eur * 11).toLocaleString("en-US");

const agaTag = find("agadir-airport-to-taghazout");
const agaTagSedan = agaTag?.price_sedan ?? 77;
const agaTagVan = agaTag?.price_van ?? 86;
const agaTagMini = agaTag?.price_minibus ?? 114;

const agaCityTag = find("agadir-to-taghazout");
const agaCityTagSedan = agaCityTag?.price_sedan ?? 77;

const agaCity = find("agadir-airport-to-agadir");
const agaCitySedan = agaCity?.price_sedan ?? 77;

const rakTag = find("marrakech-to-taghazout");
const rakTagSedan = rakTag?.price_sedan ?? 195;

const esuTag = find("essaouira-to-taghazout");
const esuTagSedan = esuTag?.price_sedan ?? 127;

const CORRIDORS: { label: string; slug: string; fallback: number; notes: string }[] = [
  { label: "Agadir Airport (AGA) → Taghazout", slug: "agadir-airport-to-taghazout", fallback: 77, notes: "Meet & greet inside arrivals, 45 min free wait" },
  { label: "Agadir City → Taghazout", slug: "agadir-to-taghazout", fallback: 77, notes: "Direct hotel or marina pickup along the N1 coast road" },
  { label: "Agadir Airport (AGA) → Agadir City", slug: "agadir-airport-to-agadir", fallback: 77, notes: "Direct drop-off to beach resorts, Corniche & Marina" },
  { label: "Essaouira → Taghazout", slug: "essaouira-to-taghazout", fallback: 127, notes: "Scenic Atlantic coast drive with optional Tamri / Imsouane stop" },
  { label: "Marrakech → Agadir", slug: "marrakech-to-agadir", fallback: 168, notes: "Direct A7 motorway via Chichaoua; no train south of Marrakech" },
  { label: "Marrakech → Taghazout", slug: "marrakech-to-taghazout", fallback: 195, notes: "Door-to-door from your Marrakech riad to your surf camp" },
];

const cell = { padding: "12px 8px" } as const;

export const title = "Agadir Airport to Taghazout Transfer: Surf & Driver Guide (2026) | Private Morocco Transfers";
export const description = `Agadir Airport (AGA) to Taghazout private transfer: 45 km (~45 min), €${agaTagSedan} (${mad(agaTagSedan)} MAD) sedan or €${agaTagVan} (${mad(agaTagVan)} MAD) van for surfboards. Fixed per-vehicle rates.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much is a private transfer from Agadir Airport (AGA) to Taghazout?",
    a: `A fixed-price private transfer from Agadir Al Massira Airport (AGA) to Taghazout is €${agaTagSedan} (${mad(agaTagSedan)} MAD) for a comfort sedan (1–4 passengers), €${agaTagVan} (${mad(agaTagVan)} MAD) for a Mercedes Vito-class van (5–7 passengers, ideal for surfboards), and €${agaTagMini} (${mad(agaTagMini)} MAD) for a minibus (8–12 passengers). Prices are per vehicle, not per person, with meet & greet and 45 minutes of free waiting included.`,
  },
  {
    q: "How long does the drive from Agadir Airport to Taghazout take?",
    a: "Agadir Al Massira Airport is about 45 km south-east of Taghazout. The drive takes around 45 to 55 minutes via the N11 and N1 coastal road past Agadir and Aourir, depending on coastal traffic.",
  },
  {
    q: "Can I take surfboards in a private transfer to Taghazout?",
    a: `Yes. Mention your board bag lengths and how many bags you are bringing when you book so we assign the right vehicle. Groups with multiple board bags or longboards (8ft–9ft+) should book the Mercedes Vito-class van (€${agaTagVan} / ${mad(agaTagVan)} MAD per vehicle) or a roof-rack equipped vehicle with zero surprise luggage surcharges.`,
  },
  {
    q: "Can red petit taxis in Agadir drive to Taghazout?",
    a: "No. Agadir's orange/red petit taxis are licensed only inside the Agadir municipal boundary and cannot legally carry passengers north to Tamraght or Taghazout. From Agadir city to Taghazout you need a white grand taxi or a pre-booked private transfer.",
  },
  {
    q: "Does Uber, Bolt or inDrive work at Agadir Airport?",
    a: "International ride-hailing apps such as Uber and Bolt do not operate at Agadir Al Massira Airport (AGA). Travellers either negotiate an airport grand taxi at the rank or pre-book a private driver with flight tracking and arrivals meet & greet.",
  },
  {
    q: "Is there a bus from Agadir Airport to Taghazout?",
    a: "There is no direct express bus from Agadir Airport straight to Taghazout village. Public travellers take a shuttle or taxi into Agadir city (Inzegane or Salam) and then transfer onto Alsa coastal bus L32 or L33, which takes 1.5 to 2 hours total and is inconvenient with suitcases or surfboard bags.",
  },
  {
    q: "Do I pay upfront for an Agadir or Taghazout transfer?",
    a: "No deposit is required for bookings under €500 (5,500 MAD). You receive your confirmed fixed price on WhatsApp before travelling and pay the driver on the day in cash (EUR or MAD) or by secure card payment link, with free cancellation up to 48 hours before pickup.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Airport Guides"
      h1="Agadir Airport to Taghazout Transfer: Surf, Taxi & Private Driver Guide (2026)"
      date="2026-12-20"
      readTime="8 min read"
      image="/img/cities/taghazout.jpg"
      imageAlt="Taghazout Atlantic coastline, fishing boats and surf village hillside north of Agadir in Morocco"
      faqs={faqs}
      cta={{
        title: "Book your Agadir or Taghazout transfer",
        sub: `Fixed per-vehicle rates from €${agaTagSedan} (${mad(agaTagSedan)} MAD) for sedans or €${agaTagVan} (${mad(agaTagVan)} MAD) for surf vans — 0% deposit under €500.`,
        routeHref: "/transfers/agadir-airport-to-taghazout",
        routeLabel: "Agadir Airport → Taghazout",
        wa: "Hello! I'd like a fixed price for a private transfer between Agadir Airport and Taghazout.",
      }}
      related={[
        { href: "/blog/airport-transfer", img: "/img/cities/marrakech-airport.jpg", tag: "Airport Guides", title: "Marrakech Airport Transfer: Taxi, Bus or Private Driver?", excerpt: "Arrivals pickup, flight tracking and avoiding airport taxi hassle in Morocco.", date: "2026-10-10" },
        { href: "/blog/marrakech-essaouira", img: "/img/cities/essaouira.jpg", tag: "Route Guides", title: "Marrakech to Essaouira: Bus, Day Trip or Private Driver?", excerpt: "Atlantic coast transfers, argan stops and connecting onward to Taghazout.", date: "2026-11-01" },
        { href: "/blog/grand-taxi-vs-private-driver", img: "/img/cities/grand-taxi.jpg", tag: "Morocco Tips", title: "Grand Taxi vs Private Driver in Morocco: Which Should You Choose?", excerpt: "Shared seats, luggage limits and when a fixed private car makes more sense.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"Taghazout and nearby Tamraght have become Morocco's top year-round surf and remote-work coast, drawing travellers flying into Agadir Al Massira Airport (AGA) as well as surfers arriving overland from Marrakech and Essaouira. Because there is no train to Agadir or Taghazout and app taxis do not operate at the airport, sorting out your transfer before landing saves you haggling at the arrivals kerb—especially if you are travelling with board bags."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Agadir Airport (AGA) is 45 km (~45 minutes) from Taghazout. A fixed-price private transfer starts at `}
        <strong>{`€${agaTagSedan} (${mad(agaTagSedan)} MAD) per sedan`}</strong>
        {` (1–4 passengers) or `}
        <strong>{`€${agaTagVan} (${mad(agaTagVan)} MAD) per van`}</strong>
        {` (5–7 passengers, recommended for surfboard bags). Flight tracking, arrivals meet & greet, 45 minutes of free waiting, fuel and luggage are included, with zero deposit required under €500.`}
      </p>

      <h2>{"2026 Agadir Airport to Taghazout transport options & prices"}</h2>
      <p>
        {"Whether you land at Agadir Airport (AGA) or start from Agadir city, four realistic ways connect you to Taghazout, Taghazout Bay and Tamraght:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"Capacity & Boards"}</th>
              <th style={cell}>{"2026 Price"}</th>
              <th style={cell}>{"Notes"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/agadir-airport-to-taghazout">{"Private Sedan (Pre-booked)"}</Link>
              </td>
              <td style={cell}>{"1–4 pax (suitcases / light luggage)"}</td>
              <td style={cell}>{`€${agaTagSedan} (${mad(agaTagSedan)} MAD) / vehicle`}</td>
              <td style={cell}>{"Meet & greet, flight tracking, 45 min free wait"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/agadir-airport-to-taghazout">{"Private Van (Mercedes Vito)"}</Link>
              </td>
              <td style={cell}>{"5–7 pax or multiple surfboard bags"}</td>
              <td style={cell}>{`€${agaTagVan} (${mad(agaTagVan)} MAD) / vehicle`}</td>
              <td style={cell}>{"Best choice for surf groups & longboards"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/agadir-airport-to-taghazout">{"Private Minibus"}</Link>
              </td>
              <td style={cell}>{"8–12 pax + surf gear"}</td>
              <td style={cell}>{`€${agaTagMini} (${mad(agaTagMini)} MAD) / vehicle`}</td>
              <td style={cell}>{"Ideal for surf camps, retreats & group arrivals"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Airport Grand Taxi (Rank)"}</td>
              <td style={cell}>{"Up to 4–6 pax (tight trunk)"}</td>
              <td style={cell}>{"250–400 MAD negotiated"}</td>
              <td style={cell}>{"No flight tracking; night & surfboard fees common"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Alsa Bus L32 / L33 (via Agadir)"}</td>
              <td style={cell}>{"Per seat (no board racks)"}</td>
              <td style={cell}>{"~10 MAD + airport link"}</td>
              <td style={cell}>{"Requires transfer in Agadir; 1.5–2 hours total"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Every Private Morocco Transfers rate is quoted "}
        <strong>{"per vehicle, never per person"}</strong>
        {", and confirmed in writing on WhatsApp before you fly. For two couples or four friends sharing a van from Agadir Airport, "}
        {`€${agaTagVan} works out to under €22 per person door-to-door—even cheaper if you book a return leg with our 5% round-trip discount.`}
      </p>

      <h2>{"All Taghazout & Agadir transfer corridors (2026 fixed rates)"}</h2>
      <p>
        {"Many surf trips combine Marrakech, Essaouira, Imsouane and Taghazout in one loop. Here are the fixed per-vehicle sedan rates across our main southern Atlantic corridors:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Route"}</th>
              <th style={cell}>{"Distance"}</th>
              <th style={cell}>{"Drive Time"}</th>
              <th style={cell}>{"Sedan (1–4 pax)"}</th>
              <th style={cell}>{"Details"}</th>
            </tr>
          </thead>
          <tbody>
            {CORRIDORS.map((c, i) => {
              const r = find(c.slug);
              const price = r?.price_sedan ?? c.fallback;
              return (
                <tr key={c.slug} style={i < CORRIDORS.length - 1 ? { borderBottom: "1px solid var(--rule)" } : undefined}>
                  <td style={cell}><Link href={`/transfers/${c.slug}`}>{c.label}</Link></td>
                  <td style={cell}>{r?.distance ?? ""}</td>
                  <td style={cell}>{r?.duration ?? ""}</td>
                  <td style={cell}>{`€${price} (${mad(price)} MAD)`}</td>
                  <td style={cell}>{c.notes}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        {"Heading further north to Morocco's favourite beginner longboard bay? Check "}
        <Link href="/transfers/essaouira-to-imsouane">{"Essaouira to Imsouane"}</Link>
        {" or "}
        <Link href="/transfers/marrakech-to-imsouane">{"Marrakech to Imsouane"}</Link>
        {", or calculate any custom pick-up and drop-off point with our "}
        <Link href="/calculator">{"instant Morocco transfer price calculator"}</Link>
        {"."}
      </p>

      <h2>{"Travelling with surfboards: sedan vs van"}</h2>
      <p>
        {"Surfboard bags are the number one reason travellers run into trouble with random taxis at Agadir Airport. Standard Moroccan grand taxi sedans rarely fit a 7'6\"–9'6\" board bag inside the cabin without strapping it precariously to the roof, and drivers frequently ask for an extra 50–100 MAD per board bag on the spot."}
      </p>
      <ul>
        <li>
          <strong>{"Shortboards (under 6'4\") for 1–2 surfers: "}</strong>
          {"A comfort sedan or estate handles 1–2 shortboard travel bags plus backpacks comfortably—just mention your board lengths when messaging on WhatsApp."}
        </li>
        <li>
          <strong>{"Mid-lengths, longboards (7'–9'6\") or 3+ surfers: "}</strong>
          {`Book a Mercedes Vito-class van (€${agaTagVan} / ${mad(agaTagVan)} MAD from AGA to Taghazout) so board bags slide inside safely out of the wind and sun with zero extra board fees.`}
        </li>
        <li>
          <strong>{"Surf camp check: "}</strong>
          {"Some 7-night surf camp packages bundle an airport shuttle on fixed Saturday/Sunday slots. If your flight lands off-schedule, late at night, or at Marrakech (RAK) instead of Agadir, a private transfer avoids waiting hours for a shared shuttle."}
        </li>
      </ul>

      <h2>{"Agadir Airport (AGA) vs Agadir city pickup"}</h2>
      <p>
        {"Agadir Al Massira Airport (AGA) sits about 25 km inland from Agadir beach and 45 km from Taghazout. Your driver tracks your flight number in real time, waits inside the arrivals area holding a sign with your name, and gives you 45 minutes of free waiting time after landing in case passport control or oversized baggage claim runs slow."}
      </p>
      <p>
        {"If you are already staying in "}
        <Link href="/cities/agadir">{"Agadir city"}</Link>
        {" (Marina, Corniche, Founty or Sonaba), remember that red petit taxis cannot drive outside the city limits to Tamraght, Taghazout Bay resorts or Taghazout village. A pre-booked "}
        <Link href="/transfers/agadir-to-taghazout">{"Agadir to Taghazout private transfer"}</Link>
        {` (€${agaCityTagSedan} / ${mad(agaCityTagSedan)} MAD per sedan) picks you up directly from your hotel lobby—saving a detour to the grand taxi rank at Inzegane or Souk El Had.`}
      </p>

      <h2>{"Where we drop off: Tamraght, Taghazout Bay, Taghazout & Paradise Valley"}</h2>
      <p>
        {"Our Agadir–Taghazout transfers cover the entire coastline from "}
        <Link href="/transfers/agadir-airport-to-agadir">{"Agadir Beach"}</Link>
        {" north through "}
        <strong>{"Anza, Aourir (Banana Village), Tamraght, Taghazout Bay resorts (Hyatt, Hilton, Fairmont, Radisson), Taghazout village"}</strong>
        {", and "}
        <strong>{"Anchor Point / Panorama"}</strong>
        {". Narrow hillside lanes in upper Taghazout can be steep for large minibuses, so your driver drops you at your surf house door wherever vehicles fit—or coordinates directly with your host on WhatsApp for the final 50 metres."}
      </p>
      <p>
        {"Planning an inland canyon swim during your stay? We also run direct "}
        <Link href="/transfers/agadir-to-paradise-valley">{"Agadir to Paradise Valley transfers"}</Link>
        {" through the High Atlas foothills—ideal for a morning palm-oasis hike without navigating mountain hairpins yourself."}
      </p>

      <h2>{"Marrakech or Essaouira to Taghazout: connecting by road"}</h2>
      <p>
        {"Because Morocco's ONCF railway terminates in Marrakech, travellers flying into Marrakech Menara (RAK) or coming down from Essaouira travel south by road. A "}
        <Link href="/transfers/marrakech-to-taghazout">{"Marrakech to Taghazout private transfer"}</Link>
        {` takes about 3 hours 15 minutes via the modern A7 toll highway (€${rakTagSedan} / ${mad(rakTagSedan)} MAD per sedan), while `}
        <Link href="/transfers/essaouira-to-taghazout">{"Essaouira to Taghazout"}</Link>
        {` takes roughly 2 hours 30 minutes along the scenic coastal highway (€${esuTagSedan} / ${mad(esuTagSedan)} MAD per sedan), passing argan groves and viewpoints above Imsouane.`}
      </p>
    </GuidePost>
  );
}
