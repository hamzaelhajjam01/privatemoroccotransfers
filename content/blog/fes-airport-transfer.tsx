import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";
import { FES_CHEFCHAOUEN_EUR } from "@/lib/pair-prices";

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

const fezCity = find("fes-airport-to-fes");
const fesCasa = find("fes-to-casablanca");
const fesCmn = find("fes-to-casablanca-airport");
const fesMerzouga = find("fes-to-merzouga");
const fesMarrakech = find("fes-to-marrakech");

const mad = (eur: number) => Math.round(eur * 11).toLocaleString("en-US");
const cell = { padding: "12px 8px" } as const;

export const title = "Fes Airport (FEZ) Transfer Guide: Taxi, Bus & Private Driver (2027) | Private Morocco Transfers";
export const description = `Fes-Saïss Airport (FEZ) to Fes Medina (€${fezCity.price_sedan} / ${mad(fezCity.price_sedan)} MAD), Chefchaouen (€${FES_CHEFCHAOUEN_EUR}), Merzouga (€${fesMerzouga.price_sedan}), Line 16 bus and grand taxi rates compared.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much is a private transfer from Fes Airport (FEZ) to Fes Medina?",
    a: `A fixed-price private transfer from Fes-Saïss Airport (FEZ) to the nearest vehicle gate to your medina riad (or any Ville Nouvelle hotel) costs €${fezCity.price_sedan} (${mad(fezCity.price_sedan)} MAD) for a comfort sedan (1–4 passengers), €${fezCity.price_van} (${mad(fezCity.price_van)} MAD) for a van (5–7 passengers), and €${fezCity.price_minibus} (${mad(fezCity.price_minibus)} MAD) for a minibus (8–12 passengers). Flight tracking, arrivals meet-and-greet, and unlimited free waiting are included.`,
  },
  {
    q: "How much is a taxi from Fes-Saïss Airport to the city center or medina?",
    a: "Official airport grand taxis wait outside arrivals and use regulated zone fares rather than meters—typically 120–170 MAD (€11–€16) during the day, with a night surcharge of around 30%–50% after dark. Confirm the full-car fare in dirhams at the taxi stand or with the driver before loading your luggage.",
  },
  {
    q: "Is there a bus or train from Fes Airport (FEZ)?",
    a: "There is no train station at Fes-Saïss Airport. Public bus Line 16 connects the airport to Fes Ville Nouvelle and the ONCF train station for roughly 4–5 MAD per person, usually stopping around 9:00 pm—and from the station you still need a petit taxi to reach a medina gate.",
  },
  {
    q: "Can a car drop me directly at my riad inside Fes el-Bali?",
    a: "No vehicles can enter the pedestrian alleys of Fes el-Bali. Your private driver stops at the closest car-accessible gate to your riad—such as Bab Boujloud, R'cif, Batha, Ain Azliten, or Bab Guissa—and coordinates with your riad host or a local luggage porter so you are escorted straight to the door.",
  },
  {
    q: "Can I book a direct transfer from Fes Airport to Chefchaouen or Merzouga?",
    a: `Yes. Instead of staying overnight in Fes first, a private driver can pick you up at FEZ arrivals and drive straight to Chefchaouen (200 km, ~3h30, €${FES_CHEFCHAOUEN_EUR} / ${mad(FES_CHEFCHAOUEN_EUR)} MAD sedan), Casablanca Airport (€${fesCmn.price_sedan} / ${mad(fesCmn.price_sedan)} MAD), or Merzouga (€${fesMerzouga.price_sedan} / ${mad(fesMerzouga.price_sedan)} MAD).`,
  },
  {
    q: "What happens if my flight into Fes (FEZ) is delayed?",
    a: "We monitor your flight number in real time and adjust your pickup automatically. Waiting after landing is free with no time limit, whether passport control takes 15 minutes or two hours.",
  },
  {
    q: "Do I pay a deposit for a Fes Airport transfer?",
    a: "No deposit is needed for any trip under €500 (5,500 MAD). You pay your driver on arrival in EUR or MAD cash (or via a secure card link), and cancellation is free up to 24 hours before pickup.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Airport Guides"
      h1="Fes Airport (FEZ) Transfer Guide: Taxi, Bus or Private Driver?"
      date="2026-12-30"
      readTime="7 min read"
      image="/img/cities/fes.jpg"
      imageAlt="View across the historic Fes el-Bali medina rooftops and minarets, 25 minutes from Fes-Saïss Airport (FEZ)"
      faqs={faqs}
      cta={{
        title: "Landing at Fes-Saïss Airport (FEZ)?",
        sub: `Fixed per-vehicle transfers from €${fezCity.price_sedan} (${mad(fezCity.price_sedan)} MAD) to your medina gate or hotel — zero deposit under €500.`,
        routeHref: "/transfers/fes-airport-to-fes",
        routeLabel: "View Fes Airport Transfer",
        wa: "Hello! I am landing at Fes Airport (FEZ) and would like a fixed-price private transfer.",
      }}
      related={[
        { href: "/blog/fes-tanneries-guide", img: "/img/cities/fes-tanneries.jpg", tag: "Morocco Tips", title: "Fes Tanneries Guide: Visiting Chouara Tannery", excerpt: "Best hours, avoiding touts, and day trips from Fes to Volubilis & Meknes.", date: "2026-12-28" },
        { href: "/blog/how-to-get-to-chefchaouen", img: "/img/cities/chefchaouen.jpg", tag: "Route Guides", title: "How to Get to Chefchaouen from Tangier, Fes or Casablanca", excerpt: "3.5 hours through the Rif mountains from Fes with door-to-door gate drop-off.", date: "2026-12-01" },
        { href: "/blog/fes-to-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Fes to Merzouga & Sahara Desert: Private Driver Guide", excerpt: "460 km (~7h) via Ifrane, Azrou cedar forest and Ziz Valley to Erg Chebbi.", date: "2026-12-28" },
      ]}
    >
      <p>
        {"Fes-Saïss Airport (FEZ) sits about 15 km south of Fes—a quick 25-minute drive into Ville Nouvelle or to the gates of Fes el-Bali, the world's largest car-free medieval medina. Because there is no railway station at the airport and cars cannot drive down medina alleys, choosing the right transfer saves you from late-night taxi haggling and wandering narrow streets with suitcases."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`public bus Line 16 (~4–5 MAD) is the cheapest daytime ride to the Fes train station, while official airport grand taxis cost roughly 120–170 MAD by day (higher at night) to a medina gate. A pre-booked private transfer costs `}
        <strong>{`€${fezCity.price_sedan} (${mad(fezCity.price_sedan)} MAD) per sedan`}</strong>
        {` (1–4 passengers), including flight tracking, arrivals meet-and-greet, unlimited free waiting, riad gate coordination, free child seats, and zero deposit under €500.`}
      </p>

      <h2>{"All 4 ways to leave Fes-Saïss Airport (FEZ)"}</h2>
      <p>
        {"Here is how every onward option from Fes Airport compares on fare, luggage handling, and arrival at a medina riad:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"To Fes Medina / City"}</th>
              <th style={cell}>{"Travel Time"}</th>
              <th style={cell}>{"Riad Gate & Night Handling"}</th>
              <th style={cell}>{"Best For"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/fes-airport-to-fes">{"Private Transfer (Sedan / Van)"}</Link>
              </td>
              <td style={cell}>{`€${fezCity.price_sedan} (${mad(fezCity.price_sedan)} MAD) / vehicle`}</td>
              <td style={cell}>{"~25 min door-to-gate"}</td>
              <td style={cell}>{"24/7 flight tracking, riad host call & luggage help"}</td>
              <td style={cell}>{"First-time medina stays, families, groups & night flights"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Official Airport Grand Taxi"}</td>
              <td style={cell}>{"~120–170 MAD day (+30%–50% night)"}</td>
              <td style={cell}>{"~25–30 min"}</td>
              <td style={cell}>{"Drops at main gate; confirm fare before loading"}</td>
              <td style={cell}>{"Daytime travellers comfortable negotiating"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Public Bus Line 16"}</td>
              <td style={cell}>{"~4–5 MAD / person"}</td>
              <td style={cell}>{"~40–50 min to Gare de Fès"}</td>
              <td style={cell}>{"Stops ~9:00 pm; requires 2nd taxi to medina"}</td>
              <td style={cell}>{"Budget solo backpackers arriving midday"}</td>
            </tr>
            <tr>
              <td style={cell}>{"ONCF Train"}</td>
              <td style={cell}>{"No station at FEZ Airport"}</td>
              <td style={cell}>{"Bus or taxi 15 km to Gare de Fès"}</td>
              <td style={cell}>{"Only useful for onward rail after reaching town"}</td>
              <td style={cell}>{"Not a direct airport exit"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"2027 Fes Airport & Fes private transfer prices (per vehicle)"}</h2>
      <p>
        {"Every Private Morocco Transfers rate is fixed per vehicle (never per person) and covers fuel, highway tolls, luggage, free child seats, a complimentary Moroccan SIM card at airport pickups, and our written No-Detour Guarantee:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Route from Fes / FEZ Airport"}</th>
              <th style={cell}>{"Distance & Time"}</th>
              <th style={cell}>{"Sedan (1–4 pax)"}</th>
              <th style={cell}>{"Van (5–7 pax)"}</th>
              <th style={cell}>{"Minibus (8–12 pax)"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/fes-airport-to-fes">{"Fes Airport (FEZ) ↔ Fes Medina / City"}</Link></td>
              <td style={cell}>{`${fezCity.distance} · ${fezCity.duration}`}</td>
              <td style={cell}>{`€${fezCity.price_sedan} (${mad(fezCity.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${fezCity.price_van} (${mad(fezCity.price_van)} MAD)`}</td>
              <td style={cell}>{`€${fezCity.price_minibus} (${mad(fezCity.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/blog/how-to-get-to-chefchaouen">{"Fes ↔ Chefchaouen (Blue City)"}</Link></td>
              <td style={cell}>{"200 km · ~3h30"}</td>
              <td style={cell}>{`€${FES_CHEFCHAOUEN_EUR} (${mad(FES_CHEFCHAOUEN_EUR)} MAD)`}</td>
              <td style={cell}>{`€${FES_CHEFCHAOUEN_EUR} (${mad(FES_CHEFCHAOUEN_EUR)} MAD)`}</td>
              <td style={cell}>{"On calculator"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/fes-to-casablanca">{"Fes ↔ Casablanca City"}</Link></td>
              <td style={cell}>{`${fesCasa.distance} · ${fesCasa.duration}`}</td>
              <td style={cell}>{`€${fesCasa.price_sedan} (${mad(fesCasa.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${fesCasa.price_van} (${mad(fesCasa.price_van)} MAD)`}</td>
              <td style={cell}>{`€${fesCasa.price_minibus} (${mad(fesCasa.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/fes-to-casablanca-airport">{"Fes ↔ Casablanca Airport (CMN)"}</Link></td>
              <td style={cell}>{`${fesCmn.distance} · ${fesCmn.duration}`}</td>
              <td style={cell}>{`€${fesCmn.price_sedan} (${mad(fesCmn.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${fesCmn.price_van} (${mad(fesCmn.price_van)} MAD)`}</td>
              <td style={cell}>{`€${fesCmn.price_minibus} (${mad(fesCmn.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/fes-to-merzouga">{"Fes ↔ Merzouga (Sahara Dunes)"}</Link></td>
              <td style={cell}>{`${fesMerzouga.distance} · ${fesMerzouga.duration}`}</td>
              <td style={cell}>{`€${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${fesMerzouga.price_van} (${mad(fesMerzouga.price_van)} MAD)`}</td>
              <td style={cell}>{`€${fesMerzouga.price_minibus} (${mad(fesMerzouga.price_minibus)} MAD)`}</td>
            </tr>
            <tr>
              <td style={cell}><Link href="/transfers/fes-to-marrakech">{"Fes ↔ Marrakech"}</Link></td>
              <td style={cell}>{`${fesMarrakech.distance} · ${fesMarrakech.duration}`}</td>
              <td style={cell}>{`€${fesMarrakech.price_sedan} (${mad(fesMarrakech.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${fesMarrakech.price_van} (${mad(fesMarrakech.price_van)} MAD)`}</td>
              <td style={cell}>{`€${fesMarrakech.price_minibus} (${mad(fesMarrakech.price_minibus)} MAD)`}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Need a transfer to Meknes & Volubilis, Tangier, or Rabat, or a return pickup back to FEZ Airport (with "}
        <strong>{"5% off the return leg"}</strong>
        {")? Check instant per-vehicle rates on our "}
        <Link href="/calculator">{"Morocco transfer price calculator"}</Link>
        {"."}
      </p>

      <h2>{"What happens when you land at Fes-Saïss Airport (FEZ)"}</h2>
      <ul>
        <li>
          <strong>{"Compact arrivals hall: "}</strong>
          {"FEZ is a single modern terminal, so walking from your gate through passport control and baggage claim usually takes 20–40 minutes."}
        </li>
        <li>
          <strong>{"Cash & mobile data: "}</strong>
          {"ATMs and currency exchange desks are in arrivals. With a pre-booked Private Morocco Transfers pickup, your driver also brings a free Moroccan SIM card plus bottled water and Moroccan cookies."}
        </li>
        <li>
          <strong>{"Meeting your driver: "}</strong>
          {"Step out into the public arrivals hall where your licensed driver holds a clear name sign. We also send your driver's name, photo, WhatsApp number, and licence plate the evening before you fly."}
        </li>
        <li>
          <strong>{"Flight delays covered: "}</strong>
          {"Because we track your flight number live, late arrivals or slow customs queues never incur waiting fees."}
        </li>
      </ul>

      <h2>{"Medina gate drop-off: Bab Boujloud, R'cif, Batha & Ain Azliten"}</h2>
      <p>
        {"If you are staying in Ville Nouvelle (modern hotels near Avenue Hassan II or the train station), your driver pulls right up to the lobby door. Inside historic Fes el-Bali, streets are strictly pedestrian:"}
      </p>
      <ul>
        <li>
          <strong>{"Closest gate matching: "}</strong>
          {"Tell us your riad's name when you book so we drop you at the exact nearest gate—usually Bab Boujloud (Blue Gate), Place R'cif, Place Batha, Ain Azliten, or Bab Guissa—rather than leaving you on the opposite side of the medina."}
        </li>
        <li>
          <strong>{"Riad host & porter handoff: "}</strong>
          {"Before arrival, your driver calls your riad in Arabic or French so a staff member meets you at the gate to walk you through the alleys. Official handcart porters are also available at the main gates (agree 20–50 MAD before moving bags)."}
        </li>
        <li>
          <strong>{"Exploring Fes & beyond: "}</strong>
          {"Once settled in, read our "}
          <Link href="/blog/fes-tanneries-guide">{"Fes tanneries guide"}</Link>
          {" for visiting Chouara without tout pressure, or explore "}
          <Link href="/cities/fes">{"all private driver services in Fes"}</Link>
          {"."}
        </li>
      </ul>

      <h2>{"Going straight from FEZ Airport to Chefchaouen or Merzouga"}</h2>
      <p>
        {"Many travellers fly into Fes specifically to explore northern Morocco or the Sahara Desert without backtracking:"}
      </p>
      <ul>
        <li>
          <strong>{"FEZ Airport to Chefchaouen (200 km · ~3h30): "}</strong>
          {`Skip Fes traffic and drive north through the Rif foothills straight to the nearest gate to your Chefchaouen riad for `}
          <Link href="/blog/how-to-get-to-chefchaouen">{`€${FES_CHEFCHAOUEN_EUR} (${mad(FES_CHEFCHAOUEN_EUR)} MAD)`}</Link>
          {" per sedan."}
        </li>
        <li>
          <strong>{"Fes to Merzouga & Sahara Desert (460 km · ~7h): "}</strong>
          {`Head south along the N13 via Ifrane, Azrou cedar forest, and the Ziz Valley for `}
          <Link href="/blog/fes-to-merzouga">{`€${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD)`}</Link>
          {" per vehicle, or link Merzouga, Todra Gorge, Dades, and Aït Benhaddou on a "}
          <Link href="/multi-day-tours/fes-to-marrakech-desert-tour">{"3–4 day Fes to Marrakech desert tour"}</Link>
          {"."}
        </li>
        <li>
          <strong>{"Flying out of Casablanca or Marrakech instead? "}</strong>
          {"See our "}
          <Link href="/blog/casablanca-airport-transfer">{"Casablanca Airport (CMN) guide"}</Link>
          {" and "}
          <Link href="/blog/airport-transfer">{"Marrakech Airport (RAK) guide"}</Link>
          {", or browse "}
          <Link href="/airport-transfers">{"all Morocco airport transfers"}</Link>
          {"."}
        </li>
      </ul>

      <h2>{"How to book your Fes Airport transfer"}</h2>
      <p>
        {"Send us a WhatsApp message or book through the "}
        <Link href="/transfers/fes-airport-to-fes">{"Fes Airport transfer page"}</Link>
        {" with your flight number, arrival time, passenger count, luggage, and hotel or riad name. We confirm your fixed EUR and MAD price in writing in minutes. Zero deposit is needed for bookings under €500—you pay your driver on the day in cash (EUR or MAD) or by secure card link, with free cancellation up to 24 hours before pickup."}
      </p>
    </GuidePost>
  );
}
