import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = {
  slug: string;
  price_sedan: number;
  price_van: number;
  price_minibus: number;
};

const routes = routeData as RoutePrice[];
const ouzoud = routes.find((r) => r.slug === "marrakech-to-ouzoud-waterfalls");
const oneWaySedan = ouzoud?.price_sedan ?? 132;
const oneWayVan = ouzoud?.price_van ?? 141;
const oneWayMinibus = ouzoud?.price_minibus ?? 173;
const mad = (eur: number) => (eur * 11).toLocaleString("en-US");

/** Full-day return excursion rate per vehicle (sedan), matching /day-trips. */
const fullDayReturnEur = 195;
const fullDayReturnMad = mad(fullDayReturnEur);

const cell = { padding: "12px 8px" } as const;

export const title = "Marrakech to Ouzoud Waterfalls Day Trip: Private Driver Guide & 2026 Prices | Private Morocco Transfers";
export const description = `Plan a Marrakech to Ouzoud Waterfalls day trip with a private driver: 155 km (~2h30), €${fullDayReturnEur} est. (${fullDayReturnMad} MAD) return per vehicle, boat rides, macaques and tips.`;

export const faqs: GuideFaq[] = [
  {
    q: "How far are the Ouzoud Waterfalls from Marrakech?",
    a: "Ouzoud Waterfalls (Cascades d'Ouzoud) sit about 155 km north-east of Marrakech in the Middle Atlas foothills near Azilal. The drive takes around 2 hours 30 minutes each way via the R208 road, depending on traffic leaving Marrakech and any photo stops along the way.",
  },
  {
    q: "How much does a private driver from Marrakech to Ouzoud Waterfalls cost?",
    a: `A full-day return excursion with a private driver waiting all day starts at €${fullDayReturnEur} est. (approx. ${fullDayReturnMad} MAD) per vehicle (1–4 passengers in a comfort sedan). A one-way private transfer is €${oneWaySedan} est. (${mad(oneWaySedan)} MAD) for a sedan, €${oneWayVan} est. (${mad(oneWayVan)} MAD) for a van (5–7 passengers), and €${oneWayMinibus} est. (${mad(oneWayMinibus)} MAD) for a minibus (8–12 passengers), fuel included.`,
  },
  {
    q: "Is a private driver better than a group tour to Ouzoud Waterfalls?",
    a: "For couples, families and groups of three or more, a private driver gives you door-to-door riad pickup, your own schedule (leaving earlier to beat midday tour buses) and zero forced shopping stops. Solo travellers on a strict budget save more per seat on a shared minibus tour.",
  },
  {
    q: "Do you need a local guide at Ouzoud Waterfalls?",
    a: "The main paved loop down to the pools and back up past the cafés is easy to follow on your own. Hiring a licensed local guide at the entrance (around 100–200 MAD / €10–€20 per group depending on route length) is helpful if you want the longer olive-grove trail and viewpoints.",
  },
  {
    q: "How much is the boat ride at the bottom of Ouzoud Waterfalls?",
    a: "Small colourful wooden rafts ferry visitors right up to the spray at the base of the 110-metre cascades. Expect to pay roughly 20–30 MAD (€2–€3) per person for a short ride; confirm the price in dirhams before stepping aboard.",
  },
  {
    q: "What is the best time of year and time of day to visit Ouzoud?",
    a: "Spring (March to May) brings the strongest water flow from Atlas snowmelt and lush green olive groves, while autumn (September to November) offers comfortable hiking weather. Departing Marrakech around 8:00 am lets you reach the falls around 10:30 am before the tour buses arrive.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Day Trips"
      h1="Marrakech to Ouzoud Waterfalls Day Trip: Private Driver Guide (2026)"
      date="2026-12-15"
      readTime="8 min read"
      image="/img/cities/ouzoud.jpg"
      imageAlt="The 110-metre Ouzoud Waterfalls plunging into red-rock pools surrounded by olive trees in Morocco"
      faqs={faqs}
      cta={{
        title: "Book a private day trip to Ouzoud Waterfalls",
        sub: `Full-day return from €${fullDayReturnEur} est. (~${fullDayReturnMad} MAD) per vehicle, or one-way transfers from €${oneWaySedan} est. — 0% deposit under €500.`,
        routeHref: "/transfers/marrakech-to-ouzoud-waterfalls",
        routeLabel: "View Ouzoud Route",
        wa: "Hello! I'd like an estimated quote for a private day trip from Marrakech to Ouzoud Waterfalls.",
      }}
      related={[
        { href: "/blog/day-trips", img: "/img/cities/ouarzazate.jpg", tag: "Day Trips", title: "7 Best Day Trips from Marrakech with a Private Driver", excerpt: "Essaouira, Ourika, Imlil, Aït Benhaddou, Ouzoud and Agafay compared.", date: "2026-10-20" },
        { href: "/blog/ourika-valley", img: "/img/cities/ourika.jpg", tag: "Day Trips", title: "Ourika Valley Day Trip from Marrakech: Waterfalls & Tips", excerpt: "Setti Fatma waterfalls, riverside lunch and Berber villages an hour away.", date: "2026-11-14" },
        { href: "/blog/agafay-desert", img: "/img/cities/agafay.jpg", tag: "Day Trips", title: "Agafay Desert from Marrakech: Day Trip, Camps & How to Get There", excerpt: "Stone desert sunsets and dinner camps 45 minutes from Marrakech.", date: "2026-11-14" },
      ]}
    >
      <p>
        {"At 110 metres high, the Ouzoud Waterfalls (Cascades d'Ouzoud) are Morocco's tallest cascades and one of the most rewarding full-day escapes from Marrakech. Surrounded by red cliffs, olive groves and wild Barbary macaques, the falls feel worlds away from the medina—and getting there with your own driver avoids the rigid timetable of group tour buses."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Ouzoud Waterfalls are 155 km (~2h30 each way) north-east of Marrakech. A full-day return trip with a private driver waiting while you hike and eat starts at `}
        <strong>{`€${fullDayReturnEur} est. (~${fullDayReturnMad} MAD) per vehicle`}</strong>
        {` (1–4 passengers), and a one-way private transfer starts at `}
        <strong>{`€${oneWaySedan} est. (~${mad(oneWaySedan)} MAD)`}</strong>
        {". Fuel, licensed chauffeur and door-to-door pickup are included, with zero deposit required under €500."}
      </p>

      <h2>{"2026 Marrakech to Ouzoud transport options & prices"}</h2>
      <p>
        {"There is no train and no direct CTM or Supratours coach to Ouzoud village. Here is how the four real ways to travel compare:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"Capacity"}</th>
              <th style={cell}>{"Estimated Cost"}</th>
              <th style={cell}>{"Wait Time & Flexibility"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/day-trips">{"Private Driver (Full-Day Return)"}</Link>
              </td>
              <td style={cell}>{"1–4 pax (Sedan)"}</td>
              <td style={cell}>{`€${fullDayReturnEur} est. (~${fullDayReturnMad} MAD) / vehicle`}</td>
              <td style={cell}>{"Driver waits all day; custom departure & stops"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/marrakech-to-ouzoud-waterfalls">{"Private Transfer (One-Way)"}</Link>
              </td>
              <td style={cell}>{"1–4 / 5–7 / 8–12 pax"}</td>
              <td style={cell}>{`€${oneWaySedan} / €${oneWayVan} / €${oneWayMinibus} est.`}</td>
              <td style={cell}>{"Ideal if staying overnight near Ouzoud or Azilal"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Shared Minibus Tour"}</td>
              <td style={cell}>{"Per seat (15–18 pax)"}</td>
              <td style={cell}>{"~€20–€35 / person"}</td>
              <td style={cell}>{"Fixed pickup times; busy arrival window"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Grand Taxi (via Azilal)"}</td>
              <td style={cell}>{"Shared 6 seats"}</td>
              <td style={cell}>{"2 connections each way"}</td>
              <td style={cell}>{"Wait for taxi to fill in Marrakech & Azilal"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Prices for Private Morocco Transfers are quoted per vehicle (never per person) and confirmed in writing on WhatsApp before you travel. If your group has 5–7 or 8–12 travellers, check live vehicle pricing on our "}
        <Link href="/calculator">{"route price calculator"}</Link>
        {" or "}
        <Link href="/transfers/marrakech-to-ouzoud-waterfalls">{"Marrakech to Ouzoud Waterfalls transfer page"}</Link>
        {"."}
      </p>

      <h2>{"Drive time, route and optional stops"}</h2>
      <p>
        {"The 155 km drive follows the N8 and R208 east across the Haouz plain before climbing gently through red-earth foothills and olive orchards toward Tanaghmeilt and Ouzoud. Most drivers take roughly "}
        <strong>{"2 hours 30 minutes each way"}</strong>
        {"."}
      </p>
      <ul>
        <li><strong>{"Imi n'Ifri Natural Bridge (Demnate): "}</strong>{"About 15 minutes off the route near Demnate, this dramatic limestone arch carved by the Mehasseur river makes a great 30-minute stretch stop with a private driver."}</li>
        <li><strong>{"Olive groves & roadside cafés: "}</strong>{"Stop for fresh orange juice or mint tea overlooking the Middle Atlas foothills before reaching the falls."}</li>
        <li><strong>{"Self-drive note: "}</strong>{"If you prefer driving yourself, see our "}
          <Link href="/blog/rent-a-car-in-morocco">{"rent a car vs private driver guide"}</Link>
          {"; note that Ouzoud parking attendants charge a small day fee and mountain speed checks are frequent."}
        </li>
      </ul>

      <h2>{"What to do at Ouzoud Waterfalls (and extra local costs)"}</h2>
      <p>
        {"Your private driver drops you at the upper village parking area and waits until you are ready to head back. Plan 3.5 to 4.5 hours on site to enjoy the loop without rushing:"}
      </p>
      <ul>
        <li><strong>{"Follow the scenic waterfall loop: "}</strong>{"Start along the top viewpoints, descend the shaded path past small souvenir stalls and olive trees to the lower basin, and return up the stone steps on the opposite side."}</li>
        <li><strong>{"Take a wooden raft boat ride (20–30 MAD / €2–€3 per person): "}</strong>{"Local boatmen paddle colourful rafts right into the mist below the main cascade."}</li>
        <li><strong>{"Spot wild Barbary macaques: "}</strong>{"Troops of wild monkeys live in the trees along the path, especially in the mid-morning and late afternoon. Keep snacks zipped in your bag and avoid feeding them."}</li>
        <li><strong>{"Riverside lunch (100–160 MAD / €10–€15 per person): "}</strong>{"Terraced cafés line the steps facing the cascades—order a slow-cooked Berber tagine with a front-row view of the rainbows in the mist."}</li>
        <li><strong>{"Optional local guide (100–200 MAD / €10–€20 per group): "}</strong>{"Local guides offer to walk groups down the back trail and explain the olive presses. The main stairs are straightforward without one, so only hire a guide if you want the longer valley loop—and agree the fee beforehand."}</li>
      </ul>

      <h2>{"Suggested full-day timeline from Marrakech"}</h2>
      <ul>
        <li><strong>{"8:00 am: "}</strong>{"Hotel or riad-gate pickup in Marrakech (earlier than standard 8:30–9:00 am tour buses)."}</li>
        <li><strong>{"10:30 am: "}</strong>{"Arrive at Ouzoud while light hits the falls cleanly and paths are still quiet."}</li>
        <li><strong>{"10:30 am – 1:00 pm: "}</strong>{"Descend to the pools, take the boat ride under the cascades, and watch for macaques."}</li>
        <li><strong>{"1:00 pm – 2:30 pm: "}</strong>{"Tagine lunch on a shaded terrace overlooking the waterfalls."}</li>
        <li><strong>{"3:00 pm – 5:30 pm: "}</strong>{"Meet your driver and return smoothly to Marrakech in time for dinner (or add a quick photo stop at Imi n'Ifri)."}</li>
      </ul>

      <h2>{"Best season & practical packing tips"}</h2>
      <ul>
        <li><strong>{"Best months: "}</strong>{"March to May (strongest water volume and green hills) and September to November (pleasant walking temperatures). July and August are hot in the midday sun, though the spray near the lower pools cools the air."}</li>
        <li><strong>{"Footwear: "}</strong>{"Wear closed trainers or sandals with good grip—the stone steps near the spray get slick."}</li>
        <li><strong>{"Cash in MAD: "}</strong>{"ATMs in Ouzoud are limited; carry small Moroccan dirham notes (20, 50 and 100 MAD) for the boat ride, lunch and tips."}</li>
        <li><strong>{"Comparing waterfall day trips: "}</strong>{"Short on time? The "}
          <Link href="/blog/ourika-valley">{"Ourika Valley (Setti Fatma)"}</Link>
          {" is only 1 hour from Marrakech, whereas Ouzoud (2h30 each way) delivers far bigger, 110-metre cascades."}
        </li>
      </ul>
    </GuidePost>
  );
}
