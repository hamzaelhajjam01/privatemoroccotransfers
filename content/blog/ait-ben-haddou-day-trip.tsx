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

const abh = find("marrakech-to-ait-ben-haddou");
const oneWaySedan = abh?.price_sedan ?? 159;
const oneWayVan = abh?.price_van ?? 168;
const oneWayMinibus = abh?.price_minibus ?? 200;

const abhAirport = find("marrakech-airport-to-ait-ben-haddou");
const airportSedan = abhAirport?.price_sedan ?? 168;
const airportVan = abhAirport?.price_van ?? 177;

const ouarzazate = find("marrakech-to-ouarzazate");
const ouarzSedan = ouarzazate?.price_sedan ?? 159;

/** Full-day return excursion rate per vehicle (sedan), matching /day-trips. */
const fullDayReturnEur = 285;
const fullDayReturnMad = "3,140";

const cell = { padding: "12px 8px" } as const;

export const title = "Marrakech to Aït Benhaddou & Ouarzazate Day Trip: Private Driver Guide (2026) | Private Morocco Transfers";
export const description = `Marrakech to Aït Benhaddou & Ouarzazate day trip with a private driver: 200 km (~4h) via Tizi n'Tichka pass, €${fullDayReturnEur} (${fullDayReturnMad} MAD) return or €${oneWaySedan} (${mad(oneWaySedan)} MAD) one-way per vehicle.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much does a private driver from Marrakech to Aït Benhaddou cost?",
    a: `A full-day return day trip from Marrakech to Aït Benhaddou and Ouarzazate with a private driver waiting all day starts at €${fullDayReturnEur} (approx. ${fullDayReturnMad} MAD) per vehicle (1–4 passengers in a comfort sedan). A one-way private transfer from Marrakech to Aït Benhaddou or Ouarzazate is €${oneWaySedan} (${mad(oneWaySedan)} MAD) for a sedan, €${oneWayVan} (${mad(oneWayVan)} MAD) for a Mercedes Vito-class van (5–7 passengers), and €${oneWayMinibus} (${mad(oneWayMinibus)} MAD) for a minibus (8–12 passengers), including fuel and driver.`,
  },
  {
    q: "How long is the drive from Marrakech to Aït Benhaddou?",
    a: "Aït Benhaddou sits about 185 to 200 km south-east of Marrakech across the High Atlas Mountains via the Tizi n'Tichka pass (2,260 m). The drive takes approximately 3 hours 30 minutes to 4 hours each way, depending on mountain traffic and photo stops along the pass.",
  },
  {
    q: "Is Aït Benhaddou worth doing as a day trip from Marrakech?",
    a: "Yes, if you only have time for one excursion across the High Atlas. Expect an 11-to-12-hour day (around 7.5–8 hours of driving plus 3–4 hours exploring the ksar and having lunch). If you plan to continue toward Dades Valley or Merzouga, booking a one-way transfer or multi-day tour saves you doubling back over the mountains.",
  },
  {
    q: "Is a private driver better than a shared group tour to Aït Benhaddou?",
    a: "Shared minibus day tours are cheaper per person for solo travellers (€25–€45 per seat) but run 13+ hours with multiple hotel pickups and scheduled shopping stops. With Private Morocco Transfers, you depart at your preferred time, travel door-to-door with our No-Detour Guarantee (zero forced carpet or argan stops), and split one fixed per-vehicle rate across your group.",
  },
  {
    q: "Can we visit Telouet Kasbah or Ouarzazate on the same day trip?",
    a: "Yes. Most travellers combine Ksar Aït Benhaddou with either Ouarzazate (30 km further east for Atlas Film Studios and Kasbah Taourirt) or the scenic P1506 Ounila Valley road via Telouet Kasbah on one leg of the journey. Tell us your preferred stops on WhatsApp when booking so we factor them into your confirmed fixed price.",
  },
  {
    q: "Do I need a local guide inside Ksar Aït Benhaddou?",
    a: "Exploring the main uphill path to the granary (agadir) at the summit of Aït Benhaddou is easy on your own—there is no general entrance ticket for the village itself, though a few private kasbah houses ask 10–20 MAD. If you want historical and film-set context, licensed local guides at the footbridge charge roughly 100–200 MAD (€10–€20) per group; agree the fee before starting.",
  },
  {
    q: "Do I pay a deposit in advance for an Aït Benhaddou day trip?",
    a: "No deposit is required for bookings under €500 (5,500 MAD). You receive your confirmed fixed price in writing on WhatsApp before travelling and pay the driver on the day in cash (EUR or MAD) or by secure card payment link, with free cancellation up to 24 hours before pickup.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Day Trips"
      h1="Marrakech to Aït Benhaddou & Ouarzazate Day Trip: Private Driver Guide (2026)"
      date="2026-12-24"
      readTime="9 min read"
      image="/img/cities/ouarzazate.jpg"
      imageAlt="Panoramic view of the earthen kasbah village of Ksar Aït Benhaddou and palm oasis in the High Atlas foothills, Morocco"
      faqs={faqs}
      cta={{
        title: "Book your Aït Benhaddou & Ouarzazate private driver",
        sub: `Full-day return from €${fullDayReturnEur} (${fullDayReturnMad} MAD) per vehicle, or one-way from €${oneWaySedan} (${mad(oneWaySedan)} MAD) — 0% deposit under €500.`,
        routeHref: "/transfers/marrakech-to-ait-ben-haddou",
        routeLabel: "View Route & Book",
        wa: "Hello! I'd like to book a private day trip from Marrakech to Aït Benhaddou and Ouarzazate.",
      }}
      related={[
        { href: "/blog/day-trips", img: "/img/cities/ouzoud.jpg", tag: "Day Trips", title: "7 Best Day Trips from Marrakech with a Private Driver", excerpt: "Essaouira, Ourika, Imlil, Aït Benhaddou, Ouzoud and Agafay compared.", date: "2026-10-20" },
        { href: "/blog/sahara-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Marrakech to Merzouga: Route, Stops and Private Driver Prices", excerpt: "Continuing past Aït Benhaddou and Ouarzazate to Dades, Todra and Erg Chebbi.", date: "2026-10-15" },
        { href: "/blog/morocco-itinerary-private-driver", img: "/img/cities/ouarzazate.jpg", tag: "Route Guides", title: "7-Day & 10-Day Morocco Itinerary with a Private Driver (2026)", excerpt: "How Aït Benhaddou fits into a multi-day High Atlas, Sahara and Fes circuit.", date: "2026-12-14" },
      ]}
    >
      <p>
        {"Crossing the High Atlas Mountains from Marrakech to Ksar Aït Benhaddou and Ouarzazate is one of Morocco's most dramatic road journeys. Climbing over the 2,260-metre Tizi n'Tichka pass into red-earth valleys and desert oasis towns takes you to a UNESCO-listed fortified village made famous by Gladiator, Lawrence of Arabia and Game of Thrones—and hiring your own private driver turns a demanding 400 km round trip into a comfortable, unhurried day."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Aït Benhaddou is roughly 200 km (~3h30–4h each way) from Marrakech across the Tizi n'Tichka pass. A full-day return excursion with a private driver waiting while you explore costs `}
        <strong>{`€${fullDayReturnEur} (approx. ${fullDayReturnMad} MAD) per vehicle`}</strong>
        {` (1–4 passengers in a comfort sedan). A one-way transfer if you are staying overnight or heading onward toward the Sahara starts at `}
        <strong>{`€${oneWaySedan} (${mad(oneWaySedan)} MAD)`}</strong>
        {` for a sedan, €${oneWayVan} (${mad(oneWayVan)} MAD) for a van, and €${oneWayMinibus} (${mad(oneWayMinibus)} MAD) for a minibus—with our No-Detour Guarantee and zero deposit under €500.`}
      </p>

      <h2>{"2026 Marrakech to Aït Benhaddou & Ouarzazate prices"}</h2>
      <p>
        {"Every Private Morocco Transfers quote is per vehicle (never per person), includes fuel, driver, luggage and free child seats, and is confirmed in writing on WhatsApp before you travel:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option / Corridor"}</th>
              <th style={cell}>{"Vehicle & Capacity"}</th>
              <th style={cell}>{"Estimated Fixed Price"}</th>
              <th style={cell}>{"Best For"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/day-trips">{"Full-Day Return Excursion"}</Link>
              </td>
              <td style={cell}>{"Comfort Sedan (1–4 pax)"}</td>
              <td style={cell}>{`€${fullDayReturnEur} (${fullDayReturnMad} MAD) / vehicle`}</td>
              <td style={cell}>{"Marrakech → Aït Benhaddou & Ouarzazate → Marrakech"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/marrakech-to-ait-ben-haddou">{"One-Way: Marrakech → Aït Benhaddou"}</Link>
              </td>
              <td style={cell}>{"Sedan (1–4) / Van (5–7) / Minibus (8–12)"}</td>
              <td style={cell}>{`€${oneWaySedan} / €${oneWayVan} / €${oneWayMinibus}`}</td>
              <td style={cell}>{"Overnight stays near the ksar or continuing east"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/marrakech-airport-to-ait-ben-haddou">{"One-Way: Marrakech Airport (RAK) → Aït Benhaddou"}</Link>
              </td>
              <td style={cell}>{"Sedan (1–4) / Van (5–7)"}</td>
              <td style={cell}>{`€${airportSedan} (${mad(airportSedan)} MAD) / €${airportVan} (${mad(airportVan)} MAD)`}</td>
              <td style={cell}>{"Direct arrivals pickup with unlimited free waiting"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/marrakech-to-ouarzazate">{"One-Way: Marrakech → Ouarzazate"}</Link>
              </td>
              <td style={cell}>{"Sedan (1–4) / Van (5–7) / Minibus (8–12)"}</td>
              <td style={cell}>{`€${ouarzSedan} (${mad(ouarzSedan)} MAD) / €${ouarzazate?.price_van ?? 168} / €${ouarzazate?.price_minibus ?? 200}`}</td>
              <td style={cell}>{"Hotel drop-off, film studios or Desert gateway"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Shared Group Minibus Tour"}</td>
              <td style={cell}>{"Per seat (14–18 pax)"}</td>
              <td style={cell}>{"€25–€45 / person"}</td>
              <td style={cell}>{"Solo budget travellers; fixed stops & 13+ hour day"}</td>
            </tr>
            <tr>
              <td style={cell}>{"CTM / Supratours Coach (to Ouarzazate)"}</td>
              <td style={cell}>{"Per seat + local taxi"}</td>
              <td style={cell}>{"~100–130 MAD / person"}</td>
              <td style={cell}>{"Drops in Ouarzazate centre; needs taxi back to Aït Benhaddou"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Need a van or minibus for a full-day return excursion, or want to check reverse corridors? Use our "}
        <Link href="/calculator">{"live price calculator"}</Link>
        {" or "}
        <Link href="/multi-day-tours">{"multi-day private desert tours"}</Link>
        {" if you prefer splitting the High Atlas and Sahara across 2 to 4 days."}
      </p>

      <h2>{"Private driver vs shared group tour vs public bus"}</h2>
      <p>
        {"Because Aït Benhaddou is a full-day 400 km mountain circuit, the transport option you pick makes a huge difference to how tired you feel at the end of the day:"}
      </p>
      <ul>
        <li><strong>{"Private driver (best for 2–12 travellers): "}</strong>{"Door-to-door pickup at your Marrakech hotel or nearest riad gate at your chosen time, air-conditioned Mercedes sedan or Vito van, and flexible coffee or viewpoint stops. Under our No-Detour Guarantee, your driver never pushes commission carpet or argan cooperative stops unless you ask."}</li>
        <li><strong>{"Shared group minibus tours: "}</strong>{"Inexpensive for a single traveller, but expect 30–45 minutes of hotel pickups in the morning, tighter seats over 8 hours of winding mountain bends, and fixed restaurant/cooperative stops where groups are hurried through."}</li>
        <li><strong>{"CTM or Supratours coaches: "}</strong>{"There is no train across the High Atlas. Coaches run to Ouarzazate (~4h30) rather than dropping you at Aït Benhaddou village, requiring an extra grand taxi from the Ouarzazate junction (roughly 30 km each way), which is impractical for a same-day return."}</li>
        <li><strong>{"Self-drive car rental: "}</strong>{"The N9 across Tizi n'Tichka has been widened in recent years, but heavy lorries, tight hairpin curves and frequent speed radar traps make self-driving tiring if you also want to enjoy the views. See our "}
          <Link href="/blog/rent-a-car-in-morocco">{"rent a car vs private driver guide"}</Link>
          {" before deciding."}
        </li>
      </ul>

      <h2>{"Route highlights: Tizi n'Tichka, Ounila Valley & Ouarzazate"}</h2>
      <p>
        {"The journey itself is half the experience. Leaving Marrakech via the N9 south-east across the Haouz plain, the road climbs steadily into the High Atlas:"}
      </p>
      <ul>
        <li><strong>{"Tizi n'Tichka Pass (2,260 m): "}</strong>{"Morocco's highest paved mountain pass offers sweeping terraced valleys, Berber villages built into red-ochre slopes and roadside panoramas—ideal for a mint tea and leg-stretch."}</li>
        <li><strong>{"Optional Ounila Valley & Telouet Kasbah (P1506): "}</strong>{"Instead of staying solely on the main N9 highway both ways, a private driver can route one leg along the quieter P1506 valley road past salt-mine terraces and the historic Glaoui Kasbah of Telouet (check local opening status before entering)."}</li>
        <li><strong>{"Ksar Aït Benhaddou (UNESCO World Heritage Site): "}</strong>{"Cross the Ounila riverbed via the pedestrian footbridge or stepping stones and climb through the mud-brick alleys to the hilltop granary (agadir) overlooking the palm oasis and surrounding desert plateau."}</li>
        <li><strong>{"Ouarzazate (30 km east): "}</strong>{"Known as Morocco's film capital, Ouarzazate pairs easily with Aït Benhaddou—stop to visit "}
          <strong>{"Atlas Film Studios"}</strong>
          {" (sets from Kingdom of Heaven and Asterix, entry around 60 MAD / €6) or the restored 17th-century "}
          <strong>{"Kasbah Taourirt"}</strong>
          {" in town before heading back over the mountains."}
        </li>
      </ul>

      <h2>{"Suggested full-day timeline from Marrakech"}</h2>
      <ul>
        <li><strong>{"7:30 am – 8:00 am: "}</strong>{"Early pickup from your Marrakech hotel or riad gate so you clear city traffic and beat tour-bus convoys up Tizi n'Tichka."}</li>
        <li><strong>{"9:45 am: "}</strong>{"Coffee and panoramic viewpoint stop near the Tizi n'Tichka summit (2,260 m)."}</li>
        <li><strong>{"11:30 am – 1:45 pm: "}</strong>{"Arrive at Ksar Aït Benhaddou. Walk up to the hilltop agadir before peak afternoon heat, browse small earthen studios and enjoy a rooftop tagine lunch overlooking the ksar."}</li>
        <li><strong>{"2:00 pm – 3:30 pm: "}</strong>{"Continue 30 minutes to Ouarzazate for Atlas Film Studios or Kasbah Taourirt (or spend longer in Aït Benhaddou and return via the scenic Ounila Valley / Telouet road)."}</li>
        <li><strong>{"3:30 pm – 7:15 pm: "}</strong>{"Cross back over the High Atlas in golden late-afternoon light and arrive back at your Marrakech accommodation in time for dinner."}</li>
      </ul>

      <h2>{"Practical tips & extra costs on the day"}</h2>
      <ul>
        <li><strong>{"Local costs in MAD: "}</strong>{"Bring Moroccan dirhams in cash for lunch (around 100–160 MAD / €10–€15 per person), optional Atlas Studios entry (~60 MAD), or a licensed local guide at Aït Benhaddou (100–200 MAD per group if you want historical commentary)."}</li>
        <li><strong>{"Motion sickness & temperature layers: "}</strong>{"Even when Marrakech is warm, the 2,260 m Tizi n'Tichka pass can be crisp or windy—pack a light jacket, plus motion-sickness tablets if anyone in your party dislikes winding mountain roads."}</li>
        <li><strong>{"Day trip vs overnight to the Sahara: "}</strong>{"If Merzouga's Erg Chebbi sand dunes are also on your wish list, avoid driving 8 hours back to Marrakech only to repeat the pass later. Book a "}
          <Link href="/blog/sahara-merzouga">{"Marrakech to Merzouga transfer or desert circuit"}</Link>
          {" instead."}
        </li>
      </ul>
    </GuidePost>
  );
}
