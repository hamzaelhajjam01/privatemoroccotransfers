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
const find = (slug: string) => {
  const r = routes.find((x) => x.slug === slug);
  if (!r) throw new Error(`Missing route price: ${slug}`);
  return r;
};

const esuCity = find("essaouira-airport-esu-to-essaouira");
const esuMarrakech = find("essaouira-airport-esu-to-marrakech");
const esuRak = find("essaouira-airport-esu-to-marrakech-airport");
const esuTaghazout = find("essaouira-airport-esu-to-taghazout");
const esuAgadir = find("essaouira-airport-esu-to-agadir");
const esuSidiKaouki = find("essaouira-to-sidi-kaouki");
const esuAgafay = find("essaouira-airport-esu-to-agafay-desert");
const esuImlil = find("essaouira-airport-esu-to-imlil");

const mad = (eur: number) => Math.round(eur * 11).toLocaleString("en-US");
const cell = { padding: "12px 8px" } as const;

export const title = "Essaouira Airport (ESU) Transfer: Taxi, Bus & Driver (2027) | Private Morocco Transfers";
export const description = `Essaouira-Mogador Airport (ESU) to Essaouira Medina (€${esuCity.price_sedan} / ${mad(esuCity.price_sedan)} MAD), Marrakech (€${esuMarrakech.price_sedan}), Taghazout (€${esuTaghazout.price_sedan}), Agadir (€${esuAgadir.price_sedan}), airport grand taxi and bus options compared.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much is a private transfer from Essaouira Airport (ESU) to Essaouira Medina?",
    a: `A fixed-price private transfer from Essaouira-Mogador Airport (ESU) to the closest vehicle gate to your medina riad or beachfront hotel costs €${esuCity.price_sedan} (${mad(esuCity.price_sedan)} MAD) for a comfort sedan (1–4 passengers), €${esuCity.price_van} (${mad(esuCity.price_van)} MAD) for a van (5–7 passengers), and €${esuCity.price_minibus} (${mad(esuCity.price_minibus)} MAD) for a minibus (8–12 passengers). Flight tracking, arrivals meet-and-greet, and unlimited free waiting are included.`,
  },
  {
    q: "How much is a taxi from Essaouira Airport (ESU) to the city center?",
    a: "Official airport grand taxis at Essaouira-Mogador Airport operate on regulated flat fares (not meters)—typically around 150 MAD (~€14–€15) by day in cash dirhams, and up to ~200 MAD for late-night arrivals or extra passengers. Because ESU is a small seasonal airport, taxi availability can thin out after delayed flights if you have not pre-booked.",
  },
  {
    q: "Is there a public bus or train from Essaouira Airport (ESU)?",
    a: "There is no train station in Essaouira or at ESU Airport. Public buses do not provide reliable direct terminal pickups aligned with flight arrivals—travellers typically have to walk out to the main road junction with luggage. Most visitors use a pre-booked private driver or an official airport taxi.",
  },
  {
    q: "Can a car drop me directly at my riad inside Essaouira Medina?",
    a: "Essaouira's UNESCO-listed medina is completely pedestrian-only. Your private driver stops at the nearest vehicle-accessible gate—typically Bab Doukkala, Bab Sbaa, Bab Marrakech, or Place Moulay Hassan—and coordinates with your riad host or a local luggage porter so you reach your door smoothly.",
  },
  {
    q: "Can I book a direct transfer from Essaouira Airport to Marrakech, Taghazout, or Agadir?",
    a: `Yes. Instead of backtracking into Essaouira town, your driver can pick you up at ESU arrivals and drive straight to Marrakech (€${esuMarrakech.price_sedan} / ${mad(esuMarrakech.price_sedan)} MAD, ~2h30), Taghazout (€${esuTaghazout.price_sedan} / ${mad(esuTaghazout.price_sedan)} MAD, ~2h40), or Agadir (€${esuAgadir.price_sedan} / ${mad(esuAgadir.price_sedan)} MAD, ~3h).`,
  },
  {
    q: "Do your vehicles fit surfboards and kitesurf gear at Essaouira Airport?",
    a: "Yes. Essaouira and Sidi Kaouki are major kitesurf and surf hubs. Mention board bags when booking so we assign a spacious van or vehicle with roof/trunk space at your confirmed fixed price.",
  },
  {
    q: "Do I pay a deposit for an Essaouira Airport transfer?",
    a: "No deposit is required for any transfer under €500 (5,500 MAD). You pay your driver on arrival in EUR or MAD cash (or via secure card link), and cancellation is free up to 24 hours before pickup.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Airport Guides"
      h1="Essaouira Airport (ESU) Transfer Guide: Taxi, Bus or Private Driver?"
      date="2026-12-31"
      readTime="7 min read"
      image="/img/cities/essaouira.jpg"
      imageAlt="Coastal view of Essaouira ramparts and Atlantic ocean, 20 minutes from Essaouira-Mogador Airport (ESU)"
      faqs={faqs}
      cta={{
        title: "Landing at Essaouira-Mogador Airport (ESU)?",
        sub: `Fixed per-vehicle transfers from €${esuCity.price_sedan} (${mad(esuCity.price_sedan)} MAD) to your medina gate or hotel — zero deposit under €500.`,
        routeHref: "/transfers/essaouira-airport-esu-to-essaouira",
        routeLabel: "View Essaouira Airport Transfer",
        wa: "Hello! I am landing at Essaouira Airport (ESU) and would like a fixed-price private transfer.",
      }}
      related={[
        { href: "/blog/marrakech-essaouira", img: "/img/cities/essaouira.jpg", tag: "Route Guides", title: "Marrakech to Essaouira: Bus, Day Trip or Private Driver?", excerpt: "180 km (~2h30) through argan country with fixed per-vehicle pricing.", date: "2026-11-01" },
        { href: "/blog/agadir-to-taghazout-transfer", img: "/img/cities/taghazout.jpg", tag: "Airport Guides", title: "Agadir Airport to Taghazout Transfer: Surf, Taxi & Private Driver", excerpt: "45 km surf transfers, board bags, Tamraght and coastal routes.", date: "2026-12-20" },
        { href: "/blog/airport-transfer", img: "/img/cities/marrakech-airport.jpg", tag: "Airport Guides", title: "Marrakech Airport (RAK) Transfer: Taxi, Bus or Private Driver?", excerpt: "RAK arrivals pickup, flight tracking, and direct coastal transfers.", date: "2026-10-10" },
      ]}
    >
      <p>
        {"Essaouira-Mogador Airport (ESU) sits roughly 15 km southeast of Essaouira along the N1 coastal road—a quick 20-minute drive to the Atlantic ramparts or beachfront hotels. Because ESU is a compact regional airport with no rail link, sparse public bus connections, and a pedestrian-only medina, arranging your transfer in advance avoids waiting on the forecourt after a delayed flight."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`official airport grand taxis charge a cash flat rate of roughly 150 MAD (~€15) by day (higher late at night) to a medina gate, while public buses rarely align with flight arrivals. A pre-booked private transfer costs `}
        <strong>{`€${esuCity.price_sedan} (${mad(esuCity.price_sedan)} MAD) per sedan`}</strong>
        {` (1–4 passengers) or €${esuCity.price_van} (${mad(esuCity.price_van)} MAD) per van for surfers and families, including flight tracking, arrivals meet-and-greet, unlimited free waiting, medina gate coordination, and zero deposit under €500.`}
      </p>

      <h2>{"All 4 ways to leave Essaouira-Mogador Airport (ESU)"}</h2>
      <p>
        {"Here is how every airport exit option at ESU compares on fare, flight delays, luggage or board-bag space, and drop-off near your riad:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"To Essaouira Medina / Beach"}</th>
              <th style={cell}>{"Travel Time"}</th>
              <th style={cell}>{"Delays, Surf Gear & Night Arrivals"}</th>
              <th style={cell}>{"Best For"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/essaouira-airport-esu-to-essaouira">{"Private Transfer (Sedan / Van)"}</Link>
              </td>
              <td style={cell}>{`€${esuCity.price_sedan} (${mad(esuCity.price_sedan)} MAD) / vehicle`}</td>
              <td style={cell}>{"~20 min door-to-gate"}</td>
              <td style={cell}>{"Flight tracked, unlimited free waiting, board bags accommodated"}</td>
              <td style={cell}>{"Medina riads, families, surfers & direct coastal transfers"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Official Airport Grand Taxi"}</td>
              <td style={cell}>{"~150 MAD day (~200 MAD night)"}</td>
              <td style={cell}>{"~20–25 min"}</td>
              <td style={cell}>{"Cash MAD only; fewer taxis if flight lands late"}</td>
              <td style={cell}>{"Daytime arrivals with light luggage"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Local Public Bus"}</td>
              <td style={cell}>{"Few MAD / person"}</td>
              <td style={cell}>{"~35–45 min + walk"}</td>
              <td style={cell}>{"Does not wait at terminal door; walk to main road"}</td>
              <td style={cell}>{"Daytime backpackers without board bags"}</td>
            </tr>
            <tr>
              <td style={cell}>{"ONCF Train"}</td>
              <td style={cell}>{"No rail line to Essaouira"}</td>
              <td style={cell}>{"Nearest station is Marrakech (180 km)"}</td>
              <td style={cell}>{"Road transfer required for the entire coast"}</td>
              <td style={cell}>{"Not available at ESU"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"2027 Essaouira Airport (ESU) private transfer prices (per vehicle)"}</h2>
      <p>
        {"Every Private Morocco Transfers fare is fixed per vehicle (never per person) and covers fuel, highway tolls, luggage, free child seats, a complimentary Moroccan SIM card at airport pickups, and our written No-Detour Guarantee:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Route from Essaouira / ESU Airport"}</th>
              <th style={cell}>{"Distance & Time"}</th>
              <th style={cell}>{"Sedan (1–4 pax)"}</th>
              <th style={cell}>{"Van (5–7 pax)"}</th>
              <th style={cell}>{"Minibus (8–12 pax)"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-essaouira">{"Essaouira Airport (ESU) ↔ Essaouira"}</Link></td>
              <td style={cell}>{`${esuCity.distance} · ${esuCity.duration}`}</td>
              <td style={cell}>{`€${esuCity.price_sedan} (${mad(esuCity.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuCity.price_van} (${mad(esuCity.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuCity.price_minibus} (${mad(esuCity.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-to-sidi-kaouki">{"Essaouira ↔ Sidi Kaouki"}</Link></td>
              <td style={cell}>{`${esuSidiKaouki.distance} · ${esuSidiKaouki.duration}`}</td>
              <td style={cell}>{`€${esuSidiKaouki.price_sedan} (${mad(esuSidiKaouki.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuSidiKaouki.price_van} (${mad(esuSidiKaouki.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuSidiKaouki.price_minibus} (${mad(esuSidiKaouki.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-marrakech">{"Essaouira Airport (ESU) ↔ Marrakech"}</Link></td>
              <td style={cell}>{`${esuMarrakech.distance} · ${esuMarrakech.duration}`}</td>
              <td style={cell}>{`€${esuMarrakech.price_sedan} (${mad(esuMarrakech.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuMarrakech.price_van} (${mad(esuMarrakech.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuMarrakech.price_minibus} (${mad(esuMarrakech.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-marrakech-airport">{"Essaouira Airport (ESU) ↔ Marrakech Airport (RAK)"}</Link></td>
              <td style={cell}>{`${esuRak.distance} · ${esuRak.duration}`}</td>
              <td style={cell}>{`€${esuRak.price_sedan} (${mad(esuRak.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuRak.price_van} (${mad(esuRak.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuRak.price_minibus} (${mad(esuRak.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-taghazout">{"Essaouira Airport (ESU) ↔ Taghazout"}</Link></td>
              <td style={cell}>{`${esuTaghazout.distance} · ${esuTaghazout.duration}`}</td>
              <td style={cell}>{`€${esuTaghazout.price_sedan} (${mad(esuTaghazout.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuTaghazout.price_van} (${mad(esuTaghazout.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuTaghazout.price_minibus} (${mad(esuTaghazout.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-agadir">{"Essaouira Airport (ESU) ↔ Agadir"}</Link></td>
              <td style={cell}>{`${esuAgadir.distance} · ${esuAgadir.duration}`}</td>
              <td style={cell}>{`€${esuAgadir.price_sedan} (${mad(esuAgadir.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuAgadir.price_van} (${mad(esuAgadir.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuAgadir.price_minibus} (${mad(esuAgadir.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-agafay-desert">{"Essaouira Airport (ESU) ↔ Agafay Desert"}</Link></td>
              <td style={cell}>{`${esuAgafay.distance} · ${esuAgafay.duration}`}</td>
              <td style={cell}>{`€${esuAgafay.price_sedan} (${mad(esuAgafay.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuAgafay.price_van} (${mad(esuAgafay.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuAgafay.price_minibus} (${mad(esuAgafay.price_minibus)} MAD)`}</td>
            </tr>
            <tr>
              <td style={cell}><Link href="/transfers/essaouira-airport-esu-to-imlil">{"Essaouira Airport (ESU) ↔ Imlil (High Atlas)"}</Link></td>
              <td style={cell}>{`${esuImlil.distance} · ${esuImlil.duration}`}</td>
              <td style={cell}>{`€${esuImlil.price_sedan} (${mad(esuImlil.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${esuImlil.price_van} (${mad(esuImlil.price_van)} MAD)`}</td>
              <td style={cell}>{`€${esuImlil.price_minibus} (${mad(esuImlil.price_minibus)} MAD)`}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Booking both your arrival and departure transfers to ESU Airport? You automatically get "}
        <strong>{"5% off the return leg"}</strong>
        {". You can also check custom coastal routes such as Imsouane, Oualidia, or Casablanca on our "}
        <Link href="/calculator">{"Morocco transfer price calculator"}</Link>
        {"."}
      </p>

      <h2>{"What happens when you land at Essaouira Airport (ESU)"}</h2>
      <ul>
        <li>
          <strong>{"Single-terminal arrivals: "}</strong>
          {"ESU is small and straightforward—passport control and luggage reclaim usually take 15–30 minutes after landing."}
        </li>
        <li>
          <strong>{"Name sign & driver details: "}</strong>
          {"Your licensed driver meets you in the arrivals hall holding a clear sign with your name. The evening before your flight, we send their name, photo, WhatsApp number, and car plate."}
        </li>
        <li>
          <strong>{"Free welcome pack & flight tracking: "}</strong>
          {"We track your flight in real time with unlimited free waiting for delays, and your driver brings a complimentary Moroccan SIM card, cold water, and Moroccan cookies."}
        </li>
        <li>
          <strong>{"Surf & kite gear space: "}</strong>
          {"Heading straight to Essaouira Bay, Moulay Bouzerktoune, or Sidi Kaouki with board bags? Book a van or note your bag dimensions on WhatsApp so the right vehicle arrives."}
        </li>
      </ul>

      <h2>{"Medina gate drop-off: Bab Doukkala, Bab Sbaa & Bab Marrakech"}</h2>
      <p>
        {"Beachfront hotels along Boulevard Mohammed V and resorts outside town have direct driveway access. Inside Essaouira's walled UNESCO medina, vehicles are not allowed:"}
      </p>
      <ul>
        <li>
          <strong>{"Closest gate matching: "}</strong>
          {"Share your riad name when booking so your driver stops at the exact nearest gate—usually Bab Doukkala (north), Bab Marrakech (southeast), Bab Sbaa (ocean side), or Place Moulay Hassan by the port."}
        </li>
        <li>
          <strong>{"Riad host & handcart porters: "}</strong>
          {"Your driver calls your riad ahead of arrival so a staff member can meet you at the gate, or helps connect you with an official handcart porter (agree 20–40 MAD before setting off)."}
        </li>
        <li>
          <strong>{"Exploring Essaouira & the coast: "}</strong>
          {"Read our "}
          <Link href="/cities/essaouira">{"Private Driver in Essaouira hub"}</Link>
          {" or our "}
          <Link href="/blog/marrakech-essaouira">{"Marrakech to Essaouira travel guide"}</Link>
          {" for coastal stops, argan cooperatives, and day-trip ideas."}
        </li>
      </ul>

      <h2>{"Continuing straight from ESU to Marrakech, Taghazout or Agadir"}</h2>
      <p>
        {"Many travellers fly into Essaouira to pair the Atlantic coast with Marrakech or southern surf towns:"}
      </p>
      <ul>
        <li>
          <strong>{"ESU Airport to Marrakech (180 km · ~2h30): "}</strong>
          {`Direct door-to-door transfer across the Haouz plain and argan country for `}
          <Link href="/transfers/essaouira-airport-esu-to-marrakech">{`€${esuMarrakech.price_sedan} (${mad(esuMarrakech.price_sedan)} MAD)`}</Link>
          {" per sedan, with optional coffee or argan cooperative stops."}
        </li>
        <li>
          <strong>{"ESU Airport to Taghazout & Agadir (175–185 km · ~2h40–3h): "}</strong>
          {`Follow the Atlantic surf highway south through Imsouane and Tamraght to Taghazout (`}
          <Link href="/transfers/essaouira-airport-esu-to-taghazout">{`€${esuTaghazout.price_sedan} / ${mad(esuTaghazout.price_sedan)} MAD`}</Link>
          {`) or Agadir (`}
          <Link href="/transfers/essaouira-airport-esu-to-agadir">{`€${esuAgadir.price_sedan} / ${mad(esuAgadir.price_sedan)} MAD`}</Link>
          {"). See also our "}
          <Link href="/blog/agadir-to-taghazout-transfer">{"Agadir Airport to Taghazout surf transfer guide"}</Link>
          {"."}
        </li>
        <li>
          <strong>{"Landing at another Moroccan airport? "}</strong>
          {"Compare arrivals at "}
          <Link href="/blog/airport-transfer">{"Marrakech (RAK)"}</Link>
          {", "}
          <Link href="/blog/casablanca-airport-transfer">{"Casablanca (CMN)"}</Link>
          {", "}
          <Link href="/blog/fes-airport-transfer">{"Fes (FEZ)"}</Link>
          {", or view "}
          <Link href="/airport-transfers">{"all Morocco airport transfers"}</Link>
          {"."}
        </li>
      </ul>

      <h2>{"How to book your Essaouira Airport transfer"}</h2>
      <p>
        {"Message us on WhatsApp or use the booking form on our "}
        <Link href="/transfers/essaouira-airport-esu-to-essaouira">{"Essaouira Airport transfer page"}</Link>
        {" with your flight number, landing time, passenger count, surfboard or luggage details, and riad or hotel name. We confirm your fixed EUR and MAD price in writing in minutes. Zero deposit is needed under €500—pay your driver on arrival in EUR or MAD cash (or via secure card link), with free cancellation up to 24 hours before pickup."}
      </p>
    </GuidePost>
  );
}
