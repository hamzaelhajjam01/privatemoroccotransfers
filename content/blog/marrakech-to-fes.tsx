import { FES_CHEFCHAOUEN_EUR } from "@/lib/pair-prices";
import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number; price_van: number; price_minibus: number };
const routes = routeData as RoutePrice[];
const find = (slug: string) => routes.find((r) => r.slug === slug);
const r = find("marrakech-to-fes");
const sedan = r?.price_sedan ?? 300;
const van = r?.price_van ?? 345;
const minibus = r?.price_minibus ?? 511;
const fesMerzouga = find("fes-to-merzouga")?.price_sedan ?? 295;
const marrakechMerzouga = find("marrakech-to-merzouga")?.price_sedan ?? 405;
const fesChefchaouen = find("fes-to-chefchaouen")?.price_sedan ?? FES_CHEFCHAOUEN_EUR;
const fesVolubilis = find("fes-to-meknes-volubilis")?.price_sedan ?? 105;

export const title = "Marrakech to Fes: Train, Bus or Private Driver? (2026) | Private Morocco Transfers";
export const description = `Marrakech to Fes: about 530 km. Train, coach or private driver compared, the scenic Middle Atlas route via Ifrane, and fixed prices from €${sedan}`;

export const faqs: GuideFaq[] = [
  {
    q: "How far is Fes from Marrakech?",
    a: "About 530 km on the motorway via Casablanca and Rabat, which takes around 6 to 6.5 hours by car. The scenic route through the Middle Atlas, via Beni Mellal, Azrou and Ifrane, is a little shorter in distance but slower on the road, around 7 to 8 hours with stops.",
  },
  {
    q: "Is there a train from Marrakech to Fes?",
    a: "Yes. ONCF trains run between Marrakech and Fes every day, taking about 7 hours. Some are direct and others need a change in Casablanca. First class is worth it on such a long journey.",
  },
  {
    q: "What is the best way to travel from Marrakech to Fes?",
    a: "The train is the cheapest comfortable option for one or two people. A private driver is better for families, groups and anyone who wants to see the Middle Atlas, the cedar forest at Azrou or Ifrane on the way, because you can stop wherever you like and go door to door.",
  },
  {
    q: "How much is a private driver from Marrakech to Fes?",
    a: `A one-way private transfer costs €${sedan} per sedan (1 to 4 passengers), €${van} for a van (5 to 7) and €${minibus} for a minibus (8 to 12). Prices are per vehicle and include fuel and tolls.`,
  },
  {
    q: "Can I go from Marrakech to Fes through the Sahara?",
    a: `Yes, and many travellers do. Instead of driving straight north, you cross the High Atlas to Merzouga, spend a night in the desert and continue to Fes. It takes at least 3 days. The legs cost from €${marrakechMerzouga} (Marrakech to Merzouga) and €${fesMerzouga} (Merzouga to Fes) per sedan, or ask us for a multi-day price with the same driver.`,
  },
  {
    q: "Should I split the drive from Marrakech to Fes?",
    a: "It isn't necessary on the motorway, but on the Middle Atlas route many travellers stay a night in Ifrane, Azrou or Beni Mellal, or visit the Ouzoud waterfalls on the way. Breaking the journey turns a long transfer into a relaxed road trip.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Route Guides"
      h1="Marrakech to Fes: Train, Bus or Private Driver?"
      date="2026-11-29"
      readTime="8 min read"
      image="/img/cities/fes.jpg"
      imageAlt="Black sedan on a misty road through the Middle Atlas cedar forest near Azrou, with Barbary macaques at the roadside"
      faqs={faqs}
      cta={{
        title: "Travelling from Marrakech to Fes?",
        sub: `Fixed price from €${sedan} per vehicle, door to door, with stops wherever you like.`,
        routeHref: "/transfers/marrakech-to-fes",
        routeLabel: "View Route Details",
        wa: "Hello! I read your Marrakech to Fes guide and would like a private transfer to Fes.",
      }}
      related={[
        { href: "/blog/sahara-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Marrakech to Merzouga: Route, Stops and Prices", excerpt: "Going to Fes via the Sahara instead?", date: "2026-10-15" },
        { href: "/blog/fes-tanneries-guide", img: "/img/cities/fes-tanneries.jpg", tag: "Morocco Tips", title: "Fes Tanneries Guide", excerpt: "Visiting Chouara and the best day trips from Fes.", date: "2026-11-06" },
        { href: "/blog/getting-around-morocco", img: "/img/cities/al-boraq.jpg", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"Marrakech and Fes are Morocco's two great imperial cities, and most first trips include both. They are a long way apart, though, and how you travel between them shapes a whole day of your trip. You can sit on a train for seven hours, take the motorway in a private car, or turn the journey into a road trip through the cedar forests of the Middle Atlas."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Fes is about 530 km from Marrakech. The train takes about 7 hours and is the cheapest comfortable option; the coach is cheaper still but slower. A private driver takes about 6 to 6.5 hours on the motorway, or longer on the scenic Middle Atlas route, and costs from €${sedan} per vehicle door to door.`}
      </p>

      <h2>{"Distance and travel time"}</h2>
      <ul>
        <li>{"Private driver, motorway via Casablanca and Rabat: about 6 to 6.5 hours, plus stops."}</li>
        <li>{"Private driver, Middle Atlas route via Beni Mellal, Azrou and Ifrane: about 7 to 8 hours with photo stops."}</li>
        <li>{"Train (ONCF): about 7 hours, station to station."}</li>
        <li>{"Coach (CTM or Supratours): longer than the train, usually 8 hours or more."}</li>
      </ul>

      <h2>{"Option 1: The train"}</h2>
      <p>
        {"ONCF trains run between Marrakech and Fes every day. Some are direct and others need a change in Casablanca. Book first class for an assigned seat and more space. The train is comfortable and good value for a solo traveller or a couple with light luggage. The downsides: it takes most of the day, you see little beyond the plains, and both stations are in the new towns, so you still need a taxi to a riad in the Fes medina."}
      </p>

      <h2>{"Option 2: The coach"}</h2>
      <p>
        {"CTM and Supratours coaches are the cheapest way to make the trip. They are air-conditioned with assigned seats, but the journey is long, the timetable is fixed, and you depart and arrive at bus stations. Check current departures on the companies' websites."}
      </p>

      <h2>{"Option 3: A private driver"}</h2>
      <p>
        {"Your driver collects you at your riad or hotel in Marrakech and drops you at the closest point to your accommodation in Fes, whose medina is car-free. You choose the departure time and the route, and you can stop for lunch, photos or a visit."}
      </p>
      <p>
        {"A fixed-price "}
        <Link href="/transfers/marrakech-to-fes">{"Marrakech to Fes private transfer"}</Link>
        {` costs €${sedan} per sedan (1 to 4 passengers), €${van} for a van (5 to 7) and €${minibus} for a minibus (8 to 12). Prices are per vehicle, not per person, and include fuel and tolls. Travelling the other way? The `}
        <Link href="/transfers/fes-to-marrakech">{"Fes to Marrakech transfer"}</Link>
        {" is the same price."}
      </p>

      <h2>{"The scenic route through the Middle Atlas"}</h2>
      <p>
        {"With a private driver you don't have to take the motorway. The inland route heads north-east along the foot of the Atlas and climbs into the Middle Atlas, a green landscape of lakes and cedar forest that surprises many visitors. Highlights on the way:"}
      </p>
      <ul>
        <li>{"Ouzoud waterfalls: Morocco's biggest falls, a detour of about an hour from the main road, best on a two-day trip."}</li>
        <li>{"Beni Mellal: a market town below the mountains, with the Ain Asserdoun spring and gardens above the town."}</li>
        <li>{"The cedar forest near Azrou: tall Atlas cedars where Barbary macaques often come close to the road."}</li>
        <li>{"Ifrane: a mountain town with chalet-style houses, often called the \"Switzerland of Morocco\", with snow in some winters."}</li>
      </ul>
      <p>{"In winter the Middle Atlas can see snow, so your driver may advise the motorway on some days."}</p>

      <h2>{"Via Rabat or Meknes"}</h2>
      <p>
        {`The motorway passes Rabat, so you can stop for a couple of hours at the Kasbah of the Udayas or the Hassan Tower. Approaching Fes, a detour to Meknes and the Roman ruins of Volubilis makes a long but rewarding day. Many travellers save Volubilis for a day trip from Fes instead: a `}
        <Link href="/calculator">{`Fes to Meknes and Volubilis transfer`}</Link>
        {` costs from €${fesVolubilis}.`}
      </p>

      <h2>{"Going via the Sahara instead"}</h2>
      <p>
        {"If you have three or more days, consider the long way round: from Marrakech over the High Atlas to the dunes of Merzouga, then north to Fes through the Ziz Valley and Midelt. It's one of the classic Morocco road trips. Read our "}
        <Link href="/blog/sahara-merzouga">{"Marrakech to Merzouga guide"}</Link>
        {" and "}
        <Link href="/blog/fes-to-merzouga">{"Fes to Merzouga guide"}</Link>
        {", see the "}
        <Link href="/transfers/fes-to-merzouga">{`Fes to Merzouga transfer (from €${fesMerzouga})`}</Link>
        {", or see our "}
        <Link href="/multi-day-tours/marrakech-to-fes-desert-tour">{"Marrakech to Fes desert tour"}</Link>
        {" with one driver for the whole trip."}
      </p>

      <h2>{"Quick comparison"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={{ padding: "12px 8px" }}>{"Option"}</th>
              <th style={{ padding: "12px 8px" }}>{"Time"}</th>
              <th style={{ padding: "12px 8px" }}>{"Price"}</th>
              <th style={{ padding: "12px 8px" }}>{"Door to door"}</th>
              <th style={{ padding: "12px 8px" }}>{"Stops on the way"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={{ padding: "12px 8px" }}>{"Train (ONCF)"}</td>
              <td style={{ padding: "12px 8px" }}>{"about 7h"}</td>
              <td style={{ padding: "12px 8px" }}>{"Low, per person"}</td>
              <td style={{ padding: "12px 8px" }}>{"No"}</td>
              <td style={{ padding: "12px 8px" }}>{"No"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={{ padding: "12px 8px" }}>{"Coach (CTM, Supratours)"}</td>
              <td style={{ padding: "12px 8px" }}>{"8h or more"}</td>
              <td style={{ padding: "12px 8px" }}>{"Lowest, per person"}</td>
              <td style={{ padding: "12px 8px" }}>{"No"}</td>
              <td style={{ padding: "12px 8px" }}>{"Scheduled breaks only"}</td>
            </tr>
            <tr>
              <td style={{ padding: "12px 8px" }}><Link href="/transfers/marrakech-to-fes">{"Private driver"}</Link></td>
              <td style={{ padding: "12px 8px" }}>{"6–8h, your choice of route"}</td>
              <td style={{ padding: "12px 8px" }}>{`€${sedan} per vehicle`}</td>
              <td style={{ padding: "12px 8px" }}>{"Yes"}</td>
              <td style={{ padding: "12px 8px" }}>{"Wherever you like"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"Arriving in Fes"}</h2>
      <p>
        {"The Fes medina, Fes el-Bali, is one of the largest car-free areas in the world. Your driver stops at the nearest gate, such as Bab Boujloud or another gate close to your riad, and helps with your bags; many riads send someone to meet you there. Once you've settled in, read our "}
        <Link href="/blog/fes-tanneries-guide">{"Fes tanneries guide"}</Link>
        {", and if Chefchaouen is next, see our "}
        <Link href="/blog/how-to-get-to-chefchaouen">{`Fes to Chefchaouen guide (from €${fesChefchaouen})`}</Link>
        {"."}
      </p>

      <h2>{"How to book"}</h2>
      <p>
        {"Send us a WhatsApp message with your pickup address in Marrakech, your riad or hotel in Fes, your travel date, the number of passengers and bags, and whether you'd like the motorway, the Middle Atlas route or an overnight stop. We confirm a fixed price per vehicle. No deposit is needed for trips under €500; longer trips need a 30% deposit."}
      </p>
    </GuidePost>
  );
}
