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

const imlil = find("marrakech-to-imlil");
const imlilAirport = find("marrakech-airport-to-imlil");
const imlilEssaouira = find("imlil-to-essaouira");
const oukaimeden = find("marrakech-to-oukaimeden-ski-resort");

const mad = (eur: number) => (eur * 11).toLocaleString("en-US");

/** Full-day return excursion rate per vehicle (sedan), matching /day-trips. */
const fullDayReturnEur = 150;
const fullDayReturnMad = mad(fullDayReturnEur);

const cell = { padding: "12px 8px" } as const;

export const title = "Marrakech to Imlil & High Atlas Day Trip: Private Driver (2027) | Private Morocco Transfers";
export const description = `Marrakech to Imlil & the High Atlas (65 km, ~1h30): €${fullDayReturnEur} (${fullDayReturnMad} MAD) full-day return or €${imlil.price_sedan} (${mad(imlil.price_sedan)} MAD) one-way per vehicle. Asni, Toubkal & tips.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much does a private driver from Marrakech to Imlil cost?",
    a: `A full-day return day trip from Marrakech to Imlil and the High Atlas with the driver waiting all day starts at €${fullDayReturnEur} (approx. ${fullDayReturnMad} MAD) per vehicle for 1–4 passengers in a comfort sedan. A one-way private transfer from Marrakech to Imlil is €${imlil.price_sedan} (${mad(imlil.price_sedan)} MAD) for a sedan, €${imlil.price_van} (${mad(imlil.price_van)} MAD) for a van (5–7 passengers), and €${imlil.price_minibus} (${mad(imlil.price_minibus)} MAD) for a minibus (8–12 passengers), with fuel included.`,
  },
  {
    q: "How far is Imlil from Marrakech and how long is the drive?",
    a: "Imlil sits 65 km south of Marrakech at 1,740 metres above sea level in the Toubkal National Park foothills. The drive via Tahannaout and Asni takes about 1 hour 30 minutes each way.",
  },
  {
    q: "How do you get from Marrakech Airport (RAK) directly to Imlil?",
    a: `A direct private transfer from Marrakech Menara Airport (RAK) to Imlil costs €${imlilAirport.price_sedan} (${mad(imlilAirport.price_sedan)} MAD) for a sedan (1–4 passengers), €${imlilAirport.price_van} (${mad(imlilAirport.price_van)} MAD) for a van (5–7), or €${imlilAirport.price_minibus} (${mad(imlilAirport.price_minibus)} MAD) for a minibus (8–12), including flight tracking and unlimited free waiting at arrivals.`,
  },
  {
    q: "Do you need a mountain guide in Imlil?",
    a: "For a relaxed village walk up to Aroumd (Armed) or lunch on a terrace overlooking the valley, you do not need a guide—the paths are well used. If you plan to hike up toward the Toubkal refuge, cross high mountain passes, or summit Jebel Toubkal (4,167 m), hiring a licensed mountain guide is strongly recommended and mandatory inside the upper Toubkal National Park zone.",
  },
  {
    q: "Is Imlil better than the Ourika Valley for a High Atlas day trip?",
    a: "Both are easy day trips from Marrakech. Imlil is higher (1,740 m), cooler in summer, quieter than Setti Fatma on weekends, and gives dramatic views of North Africa's highest peaks around Mount Toubkal. The Ourika Valley is slightly closer (45–60 km) and focuses on riverside cafés and waterfall walks.",
  },
  {
    q: "Can a car drive up to Kasbah du Toubkal or Aroumd village?",
    a: "Vehicles drop you in central Imlil village. From there, Kasbah du Toubkal and the neighbouring hamlets of Aroumd, Tagadirt and Mazik sit a short 10-to-25-minute uphill walk away along mule tracks; most lodges arrange a mule or porter for heavy trekking bags on request.",
  },
  {
    q: "Do I pay a deposit when booking a Marrakech to Imlil transfer?",
    a: "No deposit is needed for bookings under €500 (5,500 MAD). Your fixed per-vehicle price is confirmed in writing on WhatsApp before you travel, and you pay the driver on the day in cash (EUR or MAD) or via a secure card payment link, with free cancellation up to 24 hours ahead.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Day Trips"
      h1="Marrakech to Imlil & High Atlas Day Trip: Private Driver Guide (2027)"
      date="2026-12-27"
      readTime="8 min read"
      image="/img/cities/imlil.jpg"
      imageAlt="Mountain village of Imlil surrounded by terraced walnut groves and snowy High Atlas peaks near Mount Toubkal"
      faqs={faqs}
      cta={{
        title: "Book your Marrakech to Imlil private driver",
        sub: `Full-day return from €${fullDayReturnEur} (${fullDayReturnMad} MAD) per vehicle, or one-way transfers from €${imlil.price_sedan} (${mad(imlil.price_sedan)} MAD) — zero deposit under €500.`,
        routeHref: "/transfers/marrakech-to-imlil",
        routeLabel: "View Imlil Route",
        wa: "Hello! I'd like to book a private driver from Marrakech to Imlil in the High Atlas.",
      }}
      related={[
        { href: "/blog/ourika-valley", img: "/img/cities/ourika.jpg", tag: "Day Trips", title: "Ourika Valley Day Trip from Marrakech", excerpt: "Setti Fatma waterfalls, riverside cafés and Berber villages an hour south.", date: "2026-11-14" },
        { href: "/blog/day-trips", img: "/img/cities/ouarzazate.jpg", tag: "Day Trips", title: "7 Best Day Trips from Marrakech with a Private Driver", excerpt: "Essaouira, Ourika, Imlil, Aït Benhaddou, Ouzoud and Agafay compared.", date: "2026-10-20" },
        { href: "/blog/ait-ben-haddou-day-trip", img: "/img/cities/ouarzazate.jpg", tag: "Day Trips", title: "Marrakech to Aït Benhaddou & Ouarzazate Day Trip", excerpt: "Crossing the High Atlas via Tizi n'Tichka pass with a private chauffeur.", date: "2026-12-24" },
      ]}
    >
      <p>
        {"Just 90 minutes south of Marrakech, the road climbs out of the red Haouz plain through Tahannaout and the market town of Asni into Imlil—a stone-and-terracotta Berber village perched at 1,740 metres beneath Jebel Toubkal (4,167 m), the highest peak in North Africa. Whether you are escaping Marrakech's heat for a day of mountain air and walnut-grove walks or starting a multi-day trek, hiring a private driver lets you travel door-to-door on your own schedule."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Imlil is 65 km (~1h30) from Marrakech. A full-day return excursion with your driver waiting all day costs `}
        <strong>{`€${fullDayReturnEur} (approx. ${fullDayReturnMad} MAD) per vehicle`}</strong>
        {` (1–4 passengers in a comfort sedan). A one-way private transfer costs `}
        <strong>{`€${imlil.price_sedan} (${mad(imlil.price_sedan)} MAD)`}</strong>
        {` from Marrakech city or `}
        <strong>{`€${imlilAirport.price_sedan} (${mad(imlilAirport.price_sedan)} MAD)`}</strong>
        {" from Marrakech Menara Airport (RAK)—with fuel, luggage, free child seats and our No-Detour Guarantee included, and zero deposit under €500."}
      </p>

      <h2>{"2027 Marrakech to Imlil prices & transport options"}</h2>
      <p>
        {"There is no train or direct CTM/Supratours coach to Imlil. Here is how the four real ways to travel compare:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"Capacity"}</th>
              <th style={cell}>{"Estimated Cost"}</th>
              <th style={cell}>{"Flexibility & Comfort"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/day-trips">{"Private Driver (Full-Day Return)"}</Link>
              </td>
              <td style={cell}>{"1–4 pax (Sedan)"}</td>
              <td style={cell}>{`€${fullDayReturnEur} (${fullDayReturnMad} MAD) / vehicle`}</td>
              <td style={cell}>{"Riad pickup, Asni market stop, driver waits all day"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/marrakech-to-imlil">{"Private Transfer (One-Way)"}</Link>
              </td>
              <td style={cell}>{"1–4 / 5–7 / 8–12 pax"}</td>
              <td style={cell}>{`€${imlil.price_sedan} (${mad(imlil.price_sedan)} MAD) / €${imlil.price_van} / €${imlil.price_minibus}`}</td>
              <td style={cell}>{"Ideal for hikers staying overnight in Imlil or Aroumd"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/marrakech-airport-to-imlil">{"RAK Airport → Imlil (Direct)"}</Link>
              </td>
              <td style={cell}>{"1–4 / 5–7 / 8–12 pax"}</td>
              <td style={cell}>{`€${imlilAirport.price_sedan} (${mad(imlilAirport.price_sedan)} MAD) / €${imlilAirport.price_van} / €${imlilAirport.price_minibus}`}</td>
              <td style={cell}>{"Arrivals name sign, flight tracking, unlimited free wait"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Shared Grand Taxi (via Asni)"}</td>
              <td style={cell}>{"Per seat (6 pax shared)"}</td>
              <td style={cell}>{"~50–70 MAD / seat (two legs)"}</td>
              <td style={cell}>{"Change in Asni; wait for car to fill; tight legroom"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Shared Group Day Tour"}</td>
              <td style={cell}>{"Per seat (minibus)"}</td>
              <td style={cell}>{"~€25–€45 / person"}</td>
              <td style={cell}>{"Fixed timetable, hotel loop pickups, forced shop stops"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Need to connect Imlil directly with the coast or another mountain valley without returning to Marrakech first? Check our "}
        <Link href="/transfers/imlil-to-essaouira">{`Imlil to Essaouira (€${imlilEssaouira.price_sedan} / ${mad(imlilEssaouira.price_sedan)} MAD sedan)`}</Link>
        {", "}
        <Link href="/transfers/imlil-to-marrakech">{`Imlil to Marrakech (€${imlil.price_sedan} / ${mad(imlil.price_sedan)} MAD)`}</Link>
        {", and "}
        <Link href="/transfers/marrakech-to-oukaimeden-ski-resort">{`Marrakech to Oukaïmeden (€${oukaimeden.price_sedan} / ${mad(oukaimeden.price_sedan)} MAD)`}</Link>
        {" fixed-price routes."}
      </p>

      <h2>{"The drive: Marrakech, Tahannaout, Asni & Moulay Brahim"}</h2>
      <p>
        {"The S501 / R203 road south from Marrakech climbs steadily into the foothills of the High Atlas. Unlike the busier "}
        <Link href="/blog/ourika-valley">{"Ourika Valley"}</Link>
        {" road, the approach to Imlil opens up broad mountain panoramas once you pass the red-earth gorge of Moulay Brahim and enter the Asni valley."}
      </p>
      <ul>
        <li>
          <strong>{"Tahannaout (35 km): "}</strong>
          {"Good spot for a morning coffee stop or to see the roadside Berber pottery workshops; Tuesday is its weekly market day."}
        </li>
        <li>
          <strong>{"Asni Saturday Market (47 km): "}</strong>
          {"If you travel on a Saturday, Asni hosts one of the liveliest rural souks in the High Atlas, where mountain families trade apples, walnuts, livestock and spices. Ask your driver to stop for 30–45 minutes."}
        </li>
        <li>
          <strong>{"The final 17 km climb to Imlil: "}</strong>
          {"The road narrows as it winds beside the Ait Mizane river past terraced orchards, cherry and walnut trees, reaching Imlil's village square at 1,740 m."}
        </li>
      </ul>

      <h2>{"What to do in Imlil on a day trip (without trekking Toubkal)"}</h2>
      <p>
        {"You do not need mountaineering boots or a multi-day permit to enjoy Imlil. A well-paced full-day trip from Marrakech leaves plenty of time for an easy walk, village viewpoints and a slow mountain lunch:"}
      </p>
      <ul>
        <li>
          <strong>{"Walk to Aroumd (Armed) village: "}</strong>
          {"A scenic 45-minute uphill walk from Imlil centre leads to Aroumd (1,900 m), a traditional stone village built above the rocky flood plain with clear views straight toward the Toubkal massif."}
        </li>
        <li>
          <strong>{"Irhoulidene waterfalls: "}</strong>
          {"A small cascade sits on the far side of the valley between Imlil and Aroumd—an easy detour to combine into a 2-hour circular walk."}
        </li>
        <li>
          <strong>{"Terrace lunch overlooking the peaks: "}</strong>
          {"Guesthouses and hillside terraces around Imlil and Tamatert serve slow-cooked Berber tagines and mint tea facing the snow-dusted ridges."}
        </li>
        <li>
          <strong>{"Tizi n'Tamatert viewpoint: "}</strong>
          {"If you are with a private driver, ask to continue 10 minutes past Imlil up toward the Tamatert pass (2,279 m) for wide views over both the Imlil and Imnane valleys before heading back down."}
        </li>
      </ul>

      <h2>{"Suggested day-trip timeline from Marrakech"}</h2>
      <ul>
        <li>
          <strong>{"08:30 am: "}</strong>
          {"Private driver picks you up from your Marrakech riad gate or hotel."}
        </li>
        <li>
          <strong>{"09:30 am: "}</strong>
          {"Short coffee or photo stop near Tahannaout or Asni (longer on Saturdays for the Asni souk)."}
        </li>
        <li>
          <strong>{"10:15 am: "}</strong>
          {"Arrive in Imlil (1,740 m); walk up through walnut orchards to Aroumd and the valley waterfall."}
        </li>
        <li>
          <strong>{"01:00 pm: "}</strong>
          {"Tagine lunch on a sunny mountain terrace overlooking the Toubkal valley."}
        </li>
        <li>
          <strong>{"02:45 pm: "}</strong>
          {"Optional short drive to the Tamatert pass viewpoint or visit a local village cooperative (only if you ask)."}
        </li>
        <li>
          <strong>{"04:30 pm: "}</strong>
          {"Return arrival at your riad or hotel in Marrakech."}
        </li>
      </ul>

      <h2>{"Best season & practical mountain tips"}</h2>
      <ul>
        <li>
          <strong>{"Spring (March–May) & Autumn (September–November): "}</strong>
          {"The clearest mountain air and best walking temperatures (15–24°C in the valley). Cherry and apple blossoms cover the slopes in April."}
        </li>
        <li>
          <strong>{"Summer (June–August): "}</strong>
          {"While Marrakech hits 38–40°C, Imlil stays roughly 10°C cooler thanks to the altitude—making it the best summer escape near the city."}
        </li>
        <li>
          <strong>{"Winter (December–February): "}</strong>
          {"Bright, crisp days and snow on the Toubkal peaks, but temperatures drop quickly after 4 pm. Pack a warm jacket and waterproof layer."}
        </li>
        <li>
          <strong>{"Cash & gear: "}</strong>
          {"Carry dirhams in cash for mountain lunch, snacks, local guides or mule hire (ATMs in Imlil can run out), and wear trainers or hiking shoes with grip. See our "}
          <Link href="/blog/tipping-in-morocco">{"Morocco tipping guide"}</Link>
          {" for customary amounts for drivers and mountain guides."}
        </li>
      </ul>

      <h2>{"Why book Imlil with Private Morocco Transfers"}</h2>
      <p>
        {"Every booking includes a licensed, English- and French-speaking driver, an air-conditioned sedan, Mercedes Vito van or minibus, fuel, free child seats on request, and our "}
        <Link href="/private-driver">{"No-Detour Guarantee"}</Link>
        {"—meaning zero unrequested carpet or argan shopping stops. If you are planning a wider mountain or desert circuit, compare options on our "}
        <Link href="/multi-day-tours">{"multi-day tours page"}</Link>
        {" or check custom routes in the "}
        <Link href="/calculator">{"price calculator"}</Link>
        {"."}
      </p>
    </GuidePost>
  );
}
