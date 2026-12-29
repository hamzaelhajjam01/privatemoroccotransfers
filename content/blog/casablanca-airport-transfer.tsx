import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";
import { quote } from "@/lib/pricing";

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

const cmnCasa = find("casablanca-airport-to-casablanca");
const cmnRak = find("casablanca-airport-to-marrakech");
const cmnOua = find("casablanca-airport-to-oualidia");
const cmnFes = find("casablanca-airport-to-fes");
const cmnEsu = find("casablanca-airport-to-essaouira");
const cmnRabat = quote("Casablanca Airport (CMN)", "Rabat", "sedan") ?? { eur: 85, mad: 935, km: 90, hours: 1.2 };

const mad = (eur: number) => Math.round(eur * 11).toLocaleString("en-US");
const cell = { padding: "12px 8px" } as const;

export const title = "Casablanca Airport (CMN) Transfer Guide: Taxi, Train & Private Driver (2027) | Private Morocco Transfers";
export const description = `Casablanca Mohammed V Airport (CMN) to downtown (€${cmnCasa.price_sedan} / ${mad(cmnCasa.price_sedan)} MAD), Marrakech (€${cmnRak.price_sedan}), Fes (€${cmnFes.price_sedan}), ONCF train & grand taxi compared.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much is a private transfer from Casablanca Airport (CMN) to downtown Casablanca?",
    a: `A fixed-price private transfer from Casablanca Mohammed V Airport (CMN) to any hotel or address in Casablanca costs €${cmnCasa.price_sedan} (${mad(cmnCasa.price_sedan)} MAD) for a comfort sedan (1–4 passengers), €${cmnCasa.price_van} (${mad(cmnCasa.price_van)} MAD) for a van (5–7 passengers), and €${cmnCasa.price_minibus} (${mad(cmnCasa.price_minibus)} MAD) for a minibus (8–12 passengers). Flight tracking, arrivals meet-and-greet, and unlimited free waiting are included.`,
  },
  {
    q: "How much is a taxi from Casablanca Airport to the city center?",
    a: "Official airport grand taxis outside Terminal 1 and Terminal 2 do not use meters. Typical negotiated rates to central Casablanca (Casa-Voyageurs, Casa-Port, Maarif, or Corniche) are 250–350 MAD (€23–€33) by day and 300–400 MAD at night. Agree the full-car fare in dirhams before loading your luggage.",
  },
  {
    q: "Is there a train from Casablanca Airport (CMN) to Casablanca and Marrakech?",
    a: "Yes for Casablanca, no direct train to Marrakech. The ONCF airport station sits on level -1 beneath Terminal 1 and takes 30–45 minutes to reach Casa-Voyageurs (roughly 50 MAD in second class or 70 MAD in first class, continuing to Casa-Port). To reach Marrakech, Rabat, or Fes by rail, you must change trains at Casa-Voyageurs.",
  },
  {
    q: "How much is a private transfer from Casablanca Airport to Marrakech, Fes, or Essaouira?",
    a: `Direct door-to-door sedan transfers from CMN Airport cost €${cmnRak.price_sedan} (${mad(cmnRak.price_sedan)} MAD) to Marrakech (~2h45), €${cmnOua.price_sedan} (${mad(cmnOua.price_sedan)} MAD) to Oualidia (~2h30), €${cmnFes.price_sedan} (${mad(cmnFes.price_sedan)} MAD) to Fes (~3h), and €${cmnEsu.price_sedan} (${mad(cmnEsu.price_sedan)} MAD) to Essaouira (~4h) per vehicle.`,
  },
  {
    q: "Where do I meet my private driver at Casablanca Mohammed V Airport?",
    a: "After passport control, baggage reclaim, and customs at Terminal 1 or Terminal 2, your driver waits in the main arrivals hall holding a sign with your name. The evening before your flight, we also send your driver's name, photo, WhatsApp number, and car registration plate.",
  },
  {
    q: "What happens if my flight into Casablanca (CMN) is delayed?",
    a: "We track your flight number in real time and adjust your pickup automatically. Waiting after landing is free with no time limit, whether passport control takes 20 minutes or two hours.",
  },
  {
    q: "Do I pay a deposit for a Casablanca Airport transfer?",
    a: "No deposit is required for any booking under €500 (5,500 MAD)—including CMN to Casablanca, Marrakech, Oualidia, Fes, and Essaouira. You pay your driver on arrival in EUR or MAD cash (or via a secure card link), and cancellation is free up to 24 hours before pickup.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Airport Guides"
      h1="Casablanca Airport (CMN) Transfer Guide: Taxi, Train, Bus or Private Driver?"
      date="2026-12-29"
      readTime="8 min read"
      image="/img/cities/casablanca.jpg"
      imageAlt="Hassan II Mosque overlooking the Atlantic coast in Casablanca, reached in 40 minutes from Mohammed V International Airport (CMN)"
      faqs={faqs}
      cta={{
        title: "Landing at Casablanca Airport (CMN)?",
        sub: `Fixed per-vehicle transfers from €${cmnCasa.price_sedan} (${mad(cmnCasa.price_sedan)} MAD) to Casablanca or €${cmnRak.price_sedan} (${mad(cmnRak.price_sedan)} MAD) straight to Marrakech — zero deposit.`,
        routeHref: "/transfers/casablanca-airport-to-casablanca",
        routeLabel: "View CMN Airport Transfer",
        wa: "Hello! I am landing at Casablanca Airport (CMN) and would like a fixed-price private transfer.",
      }}
      related={[
        { href: "/blog/casablanca-to-marrakech", img: "/img/cities/casablanca.jpg", tag: "Route Guides", title: "Casablanca to Marrakech: Train, Bus or Private Driver?", excerpt: "Full breakdown of the 220 km A7 motorway trip vs ONCF rail connections.", date: "2026-11-26" },
        { href: "/blog/airport-transfer", img: "/img/cities/marrakech-airport.jpg", tag: "Airport Guides", title: "Marrakech Airport (RAK) Transfer Guide", excerpt: "Arrivals pickup, petit taxi rates, L19 bus and riad drop-off in Marrakech.", date: "2026-10-10" },
        { href: "/blog/morocco-itinerary-5-days", img: "/img/cities/casablanca.jpg", tag: "Route Guides", title: "Morocco Itinerary for 5 Days: 3 Routes That Work", excerpt: "Starting in Casablanca? Link Rabat, Meknes, Fes and Marrakech in 5 days.", date: "2026-12-28" },
      ]}
    >
      <p>
        {"Casablanca Mohammed V International Airport (CMN) is Morocco's main long-haul hub, handling flights from North America, Europe, the Middle East, and West Africa. Located in Nouaceur about 32 km south of downtown Casablanca, it sits right beside the motorway network—which means you can either head 40 minutes north into Casablanca or bypass the city completely and drive straight to Marrakech, Rabat, Oualidia, Fes, or Essaouira."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`the ONCF airport train (~50–70 MAD) is the cheapest way into central Casablanca during the day, while official airport grand taxis cost roughly 250–350 MAD by day (300–400 MAD at night) with no meter. A pre-booked private transfer costs `}
        <strong>{`€${cmnCasa.price_sedan} (${mad(cmnCasa.price_sedan)} MAD) per sedan`}</strong>
        {` into Casablanca or `}
        <strong>{`€${cmnRak.price_sedan} (${mad(cmnRak.price_sedan)} MAD)`}</strong>
        {` straight to Marrakech, with arrivals meet-and-greet, flight tracking, unlimited free waiting, free child seats, and zero deposit under €500.`}
      </p>

      <h2>{"All 4 ways to leave Casablanca Airport (CMN)"}</h2>
      <p>
        {"Every arrival at Terminal 1 or Terminal 2 has four realistic onward transport options. Here is how they compare on price, luggage, and late-night reliability:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"To Casablanca City"}</th>
              <th style={cell}>{"Travel Time"}</th>
              <th style={cell}>{"Night & Delay Handling"}</th>
              <th style={cell}>{"Best For"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/casablanca-airport-to-casablanca">{"Private Transfer (Sedan / Van)"}</Link>
              </td>
              <td style={cell}>{`€${cmnCasa.price_sedan} (${mad(cmnCasa.price_sedan)} MAD) / vehicle`}</td>
              <td style={cell}>{"~40 min door-to-door"}</td>
              <td style={cell}>{"Flight tracked, unlimited free waiting 24/7"}</td>
              <td style={cell}>{"Families, groups, direct intercity & night flights"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Official Airport Grand Taxi"}</td>
              <td style={cell}>{"~250–350 MAD day / 300–400 MAD night"}</td>
              <td style={cell}>{"~35–50 min"}</td>
              <td style={cell}>{"Available 24/7 at rank; negotiate before loading"}</td>
              <td style={cell}>{"Spontaneous daytime rides into Casablanca"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"ONCF Airport Train (Level -1)"}</td>
              <td style={cell}>{"~50 MAD (2nd) / ~70 MAD (1st)"}</td>
              <td style={cell}>{"~30–45 min to Casa-Voyageurs"}</td>
              <td style={cell}>{"Hourly daytime service; no late-night trains"}</td>
              <td style={cell}>{"Solo travellers with light bags going to Casa-Port / Voyageurs"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Aérobus Shuttle"}</td>
              <td style={cell}>{"~50 MAD / person"}</td>
              <td style={cell}>{"~45–60 min to Casa-Port"}</td>
              <td style={cell}>{"Runs outside train hours; stop-to-stop only"}</td>
              <td style={cell}>{"Budget solo travellers staying near Casa-Port"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"2027 CMN Airport private transfer prices (per vehicle)"}</h2>
      <p>
        {"Unlike per-person shuttles or metered city taxis, Private Morocco Transfers charges one fixed price per vehicle—including fuel, highway tolls, luggage, free child seats, a welcome Moroccan SIM card at airport pickups, and our No-Detour Guarantee:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Destination from CMN Airport"}</th>
              <th style={cell}>{"Distance & Time"}</th>
              <th style={cell}>{"Sedan (1–4 pax)"}</th>
              <th style={cell}>{"Van (5–7 pax)"}</th>
              <th style={cell}>{"Minibus (8–12 pax)"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/casablanca-airport-to-casablanca">{"Casablanca City / Hotels"}</Link></td>
              <td style={cell}>{`${cmnCasa.distance} · ${cmnCasa.duration}`}</td>
              <td style={cell}>{`€${cmnCasa.price_sedan} (${mad(cmnCasa.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${cmnCasa.price_van} (${mad(cmnCasa.price_van)} MAD)`}</td>
              <td style={cell}>{`€${cmnCasa.price_minibus} (${mad(cmnCasa.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/calculator">{"Rabat (City / Kasbah / Hotels)"}</Link></td>
              <td style={cell}>{`${cmnRabat.km} km · ~1h10`}</td>
              <td style={cell}>{`From €${cmnRabat.eur} (${cmnRabat.mad.toLocaleString("en-US")} MAD)`}</td>
              <td style={cell}>{"On calculator"}</td>
              <td style={cell}>{"On calculator"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/casablanca-airport-to-marrakech">{"Marrakech (Medina / Gueliz)"}</Link></td>
              <td style={cell}>{`${cmnRak.distance} · ${cmnRak.duration}`}</td>
              <td style={cell}>{`€${cmnRak.price_sedan} (${mad(cmnRak.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${cmnRak.price_van} (${mad(cmnRak.price_van)} MAD)`}</td>
              <td style={cell}>{`€${cmnRak.price_minibus} (${mad(cmnRak.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/casablanca-airport-to-oualidia">{"Oualidia (Lagoon Coast)"}</Link></td>
              <td style={cell}>{`${cmnOua.distance} · ${cmnOua.duration}`}</td>
              <td style={cell}>{`€${cmnOua.price_sedan} (${mad(cmnOua.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${cmnOua.price_van} (${mad(cmnOua.price_van)} MAD)`}</td>
              <td style={cell}>{`€${cmnOua.price_minibus} (${mad(cmnOua.price_minibus)} MAD)`}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/transfers/casablanca-airport-to-fes">{"Fes (Medina Gate / Hotels)"}</Link></td>
              <td style={cell}>{`${cmnFes.distance} · ${cmnFes.duration}`}</td>
              <td style={cell}>{`€${cmnFes.price_sedan} (${mad(cmnFes.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${cmnFes.price_van} (${mad(cmnFes.price_van)} MAD)`}</td>
              <td style={cell}>{`€${cmnFes.price_minibus} (${mad(cmnFes.price_minibus)} MAD)`}</td>
            </tr>
            <tr>
              <td style={cell}><Link href="/transfers/casablanca-airport-to-essaouira">{"Essaouira (Medina / Coast)"}</Link></td>
              <td style={cell}>{`${cmnEsu.distance} · ${cmnEsu.duration}`}</td>
              <td style={cell}>{`€${cmnEsu.price_sedan} (${mad(cmnEsu.price_sedan)} MAD)`}</td>
              <td style={cell}>{`€${cmnEsu.price_van} (${mad(cmnEsu.price_van)} MAD)`}</td>
              <td style={cell}>{`€${cmnEsu.price_minibus} (${mad(cmnEsu.price_minibus)} MAD)`}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Flying back out of Casablanca at the end of your stay? Booking both ways gives you "}
        <strong>{"5% off the return leg"}</strong>
        {", and you can price any custom CMN drop-off—including Tangier or Chefchaouen—in seconds with our "}
        <Link href="/calculator">{"Morocco transfer price calculator"}</Link>
        {"."}
      </p>

      <h2>{"What happens when you land at CMN (Terminal 1 & Terminal 2)"}</h2>
      <ul>
        <li>
          <strong>{"Passport control & customs: "}</strong>
          {"Allow 25 to 60 minutes after landing, especially when wide-body flights from North America or Paris arrive together."}
        </li>
        <li>
          <strong>{"Cash & SIM cards: "}</strong>
          {"ATMs and bureaux de change sit right in arrivals. If you book a private transfer with us, your airport pickup also includes a complimentary Moroccan SIM card plus bottled water and local cookies in the car."}
        </li>
        <li>
          <strong>{"Meeting your driver: "}</strong>
          {"Walk out into the arrivals hall past the unofficial touts—your licensed driver stands with a clear sign showing your name, and we send their photo, WhatsApp number, and licence plate the evening before."}
        </li>
        <li>
          <strong>{"Flight delays covered: "}</strong>
          {"We monitor your flight number live. Even if your plane is delayed by two hours or immigration queues move slowly, waiting after landing is 100% free."}
        </li>
      </ul>

      <h2>{"ONCF Airport Train vs. Taxi vs. Private Driver"}</h2>
      <p>
        {"The ONCF train station sits underneath Terminal 1 on level -1 and connects smoothly to Casa-Voyageurs (roughly 30–45 minutes) and Casa-Port. For a solo traveller with a backpack arriving midday and staying near a station, it is fast and great value at around 50–70 MAD."}
      </p>
      <p>
        {"Where the train loses its edge is when you are continuing out of Casablanca—or arriving with family and suitcases:"}
      </p>
      <ul>
        <li>
          <strong>{"Heading to Marrakech or Fes: "}</strong>
          {"There is no direct airport train to Marrakech, Rabat, or Fes. You must carry your bags onto the shuttle train, change platforms at Casa-Voyageurs, and take another taxi from the destination station—turning a 2h45–3h motorway drive into a 4.5- to 5-hour multi-step trip. See our "}
          <Link href="/blog/casablanca-to-marrakech">{"Casablanca to Marrakech comparison"}</Link>
          {" for the full breakdown."}
        </li>
        <li>
          <strong>{"Heading into Casablanca neighbourhoods: "}</strong>
          {"If your hotel is along the Ain Diab Corniche, in Anfa, Gauthier, or near the Hassan II Mosque, you still need a petit taxi after the train. A pre-booked private sedan takes you straight to reception for "}
          <Link href="/transfers/casablanca-airport-to-casablanca">{`€${cmnCasa.price_sedan} (${mad(cmnCasa.price_sedan)} MAD)`}</Link>
          {" with no meter guesswork."}
        </li>
        <li>
          <strong>{"Comparing grand taxis: "}</strong>
          {"Official airport grand taxis wait outside arrivals 24/7, but fares are negotiated per ride (typically 250–350 MAD by day and 300–400 MAD at night) and child seats are not provided. Read our "}
          <Link href="/blog/grand-taxi-vs-private-driver">{"grand taxi vs private driver guide"}</Link>
          {" if you are weighing local taxis against a pre-booked chauffeur."}
        </li>
      </ul>

      <h2>{"Going straight from CMN Airport to Marrakech, Fes, or Rabat"}</h2>
      <p>
        {"Because Mohammed V Airport sits south of Casablanca right next to the A3/A7 motorway interchange, skipping central Casablanca saves 45–60 minutes of urban traffic:"}
      </p>
      <ul>
        <li>
          <strong>{"CMN to Marrakech (220 km · ~2h45): "}</strong>
          {`Direct on the A7 toll motorway for `}
          <Link href="/transfers/casablanca-airport-to-marrakech">{`€${cmnRak.price_sedan} (${mad(cmnRak.price_sedan)} MAD)`}</Link>
          {" per sedan—your driver drops you at your hotel or the nearest vehicle gate to your Marrakech riad."}
        </li>
        <li>
          <strong>{"CMN to Fes (290 km · ~3h): "}</strong>
          {`Fast A1/A2 motorway via Rabat and Meknes for `}
          <Link href="/transfers/casablanca-airport-to-fes">{`€${cmnFes.price_sedan} (${mad(cmnFes.price_sedan)} MAD)`}</Link>
          {" per sedan, dropping you at your Fes el-Bali gate (such as Bab Boujloud or R'cif) or Ville Nouvelle hotel."}
        </li>
        <li>
          <strong>{"CMN to Oualidia or Essaouira: "}</strong>
          {`Coastal drives south to `}
          <Link href="/transfers/casablanca-airport-to-oualidia">{`Oualidia (€${cmnOua.price_sedan})`}</Link>
          {` or `}
          <Link href="/transfers/casablanca-airport-to-essaouira">{`Essaouira (€${cmnEsu.price_sedan})`}</Link>
          {" avoid changing buses or trains with beach or surf luggage."}
        </li>
        <li>
          <strong>{"Starting a multi-day tour from Casablanca: "}</strong>
          {"Landing at CMN for a 5-, 7-, or 10-day circuit? Check our "}
          <Link href="/blog/morocco-itinerary-5-days">{"5-day Morocco itineraries"}</Link>
          {" or "}
          <Link href="/multi-day-tours">{"private multi-day tours"}</Link>
          {" with one driver from arrival to departure."}
        </li>
      </ul>

      <h2>{"How to book your Casablanca Airport transfer"}</h2>
      <p>
        {"Message us on WhatsApp or use any route page with your flight number, arrival terminal (if known), passenger count, luggage, and hotel or riad address. We confirm your fixed EUR and MAD price in writing in minutes. Zero deposit is needed for any trip under €500—you pay your driver on the day in cash (EUR or MAD) or by card link, with free cancellation up to 24 hours before pickup."}
      </p>
    </GuidePost>
  );
}
