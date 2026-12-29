import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number };
const routes = routeData as RoutePrice[];
const eur = (slug: string, fallback: number) => routes.find((r) => r.slug === slug)?.price_sedan ?? fallback;

const cmnToRak = eur("casablanca-airport-to-marrakech", 157);
const essaouira = eur("marrakech-to-essaouira", 97);
const cell = { padding: "12px 8px" } as const;

export const title = "7-Day & 10-Day Morocco Itinerary with a Private Driver (2026 Routes & Costs) | Private Morocco Transfers";
export const description = "Plan a 7-day or 10-day Morocco road trip with a private driver: day-by-day Marrakech, Atlas, Sahara, Fes, and Chefchaouen routes plus 2026 vehicle prices.";

export const faqs: GuideFaq[] = [
  {
    q: "How many days do you need in Morocco with a private driver?",
    a: "Seven days is the sweet spot for a first visit linking Marrakech, the High Atlas, Aït Ben Haddou, the Erg Chebbi dunes in Merzouga, Fes and Chefchaouen. Ten days lets you slow down in the Sahara and imperial cities and add Rabat, Volubilis, Casablanca or coastal Essaouira.",
  },
  {
    q: "How much does a 7-day private driver tour in Morocco cost?",
    a: "Private transport with an English-speaking driver starts at €1,290 (approx. 14,190 MAD) per vehicle for our 7-day Grand Morocco Circuit, including fuel, highway tolls and the driver's accommodation and meals. Shorter 3-day Sahara circuits start at €555, 4-day Draa Valley tours at €740, and 5-day Imperial Cities circuits at €920",
  },
  {
    q: "Should a 7-day Morocco trip loop back to Marrakech or finish in Fes/Casablanca?",
    a: "Starting in Marrakech and ending in Fes or Casablanca (an open-jaw route) saves an entire driving day compared with looping back across the Atlas Mountains to Marrakech, leaving more time in the Sahara, Fes medina and Chefchaouen.",
  },
  {
    q: "Is driver accommodation and meals included on multi-day Morocco trips?",
    a: "Yes. On multi-day private circuits with Private Morocco Transfers, the driver's meals and overnight accommodation are covered inside the fixed per-vehicle price quoted in writing on WhatsApp before you travel.",
  },
  {
    q: "Can you customize stops along a 7-day or 10-day private driver itinerary?",
    a: "Yes. Every multi-day itinerary is private to your group (1–4 in a sedan, 5–7 in a van, or 8–12 in a minibus) with flexible photo stops, viewpoints, coffee breaks and your choice of riads or hotels along the route.",
  },
  {
    q: "How do deposits and payments work for multi-day private driver tours?",
    a: "Trips under €500 require zero deposit (pay the driver on arrival). Multi-day circuits of €500 or more require a 30% deposit to confirm your dates and vehicle, with the remaining balance paid on arrival in Morocco (EUR, MAD, USD or GBP cash, or via secure card link).",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Route Guides"
      h1="7-Day & 10-Day Morocco Itinerary with a Private Driver (2026)"
      date="2026-12-14"
      readTime="9 min read"
      image="/img/cities/ouarzazate.jpg"
      imageAlt="Aït Ben Haddou fortified ksar in the Ouarzazate desert valley along the classic Morocco multi-day driving circuit"
      faqs={faqs}
      cta={{
        title: "Want a custom 7-day or 10-day driver quote?",
        sub: "Fixed vehicle prices include fuel, tolls and driver accommodation — confirmed in writing on WhatsApp.",
        routeHref: "/multi-day-tours",
        routeLabel: "View Multi-Day Tours",
        wa: "Hello! I'd like a quote for a custom multi-day Morocco itinerary with a private driver.",
      }}
      related={[
        { href: "/blog/private-driver-morocco-guide", img: "/img/cities/imlil.jpg", tag: "Driver FAQ", title: "Hiring a Private Driver in Morocco: A Guide for US Travelers", excerpt: "Costs, paying in dollars, tipping and arriving in Casablanca or Marrakech.", date: "2026-12-12" },
        { href: "/blog/sahara-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Marrakech to Merzouga: Route, Stops and Prices", excerpt: "The Atlas and Dades Valley route to the Erg Chebbi dunes.", date: "2026-10-15" },
        { href: "/blog/how-to-get-to-chefchaouen", img: "/img/cities/chefchaouen.jpg", tag: "Route Guides", title: "How to Get to Chefchaouen: Tangier, Fes, Casablanca or Marrakech", excerpt: "No train to the Blue City: coach vs private transfer times and costs.", date: "2026-12-01" },
      ]}
    >
      <p>
        {"Morocco rewards road travel more than rail alone. While trains link Casablanca, Rabat, Tangier, Fes and Marrakech, they do not reach the High Atlas passes, Aït Ben Haddou, the Erg Chebbi dunes in Merzouga, Chefchaouen or Essaouira. Having the same private driver across 7 or 10 days lets you travel door to door between riads without changing buses or managing luggage at stations."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"a 7-day private driver circuit covering Marrakech, the Sahara (Merzouga), Fes, Chefchaouen and Casablanca starts at "}
        <strong>{"€1,290 (~14,190 MAD) per vehicle"}</strong>
        {" — including your air-conditioned car or van, English-speaking chauffeur, fuel, highway tolls and the driver's accommodation and meals. Shorter 3-day Sahara tours start at €555, and 5-day Imperial Cities loops start at €920"}
      </p>

      <h2>{"2026 private driver circuit prices at a glance"}</h2>
      <p>
        {"Rates below cover your private vehicle and licensed driver (not per person). Travelers book their own hotels and desert camps at their preferred budget, or ask us for suggested riad stops along the way:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Circuit"}</th>
              <th style={cell}>{"Key Stops"}</th>
              <th style={cell}>{"Duration"}</th>
              <th style={cell}>{"Fixed Price (per vehicle)"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Marrakech · Sahara · Marrakech"}</td>
              <td style={cell}>{"Aït Ben Haddou, Dades Valley, Merzouga"}</td>
              <td style={cell}>{"3 days"}</td>
              <td style={cell}>{"€555 (6,105 MAD)"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/multi-day-tours/fes-to-marrakech-desert-tour">{"Fes to Marrakech Desert Tour"}</Link></td>
              <td style={cell}>{"Azrou cedar forest, Merzouga, Todra, Marrakech"}</td>
              <td style={cell}>{"3–4 days"}</td>
              <td style={cell}>{"€670 (7,370 MAD)"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Marrakech · Draa Valley · Sahara"}</td>
              <td style={cell}>{"Aït Ben Haddou, Draa Valley, Merzouga, Todra, Dades"}</td>
              <td style={cell}>{"4 days"}</td>
              <td style={cell}>{"€740 (8,140 MAD)"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/blog/morocco-itinerary-5-days">{"Imperial Cities Circuit"}</Link></td>
              <td style={cell}>{"Casablanca, Rabat, Meknes, Fes, Marrakech"}</td>
              <td style={cell}>{"5 days"}</td>
              <td style={cell}>{"€920 (10,120 MAD)"}</td>
            </tr>
            <tr>
              <td style={cell}>
                <Link href="/multi-day-tours">{"The Grand Morocco Circuit"}</Link>
              </td>
              <td style={cell}>{"Marrakech, Sahara, Fes, Chefchaouen, Casablanca"}</td>
              <td style={cell}>{"7 days"}</td>
              <td style={cell}>{"€1,290 (14,190 MAD)"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Want to see single-leg pricing between cities first? Check our "}
        <Link href="/transfers">{"119-route transfer directory"}</Link>
        {" or test custom stops in the "}
        <Link href="/calculator">{"trip price calculator"}</Link>
        {"."}
      </p>

      <h2>{"Classic 7-day Morocco private driver itinerary"}</h2>
      <p>
        {"This open-jaw routing minimizes backtracking: fly into Marrakech (RAK) or Casablanca (CMN — "}
        <Link href="/transfers/casablanca-airport-to-marrakech">{`from €${cmnToRak}`}</Link>
        {" straight to your Marrakech riad) and fly out of Casablanca or Tangier."}
      </p>
      <ul>
        <li><strong>{"Day 1 — Marrakech arrival: "}</strong>{"Meet & greet inside Marrakech Menara arrivals, riad drop-off, afternoon walk through Jemaa el-Fna and the souks."}</li>
        <li><strong>{"Day 2 — High Atlas & Aït Ben Haddou to Dades Valley (~320 km, ~5h30 driving): "}</strong>{"Cross the Tizi n'Tichka pass (2,260 m), stop at the UNESCO ksar of Aït Ben Haddou and Ouarzazate, then continue through Skoura palm oasis to Dades."}</li>
        <li><strong>{"Day 3 — Todra Gorge to Merzouga / Erg Chebbi (~255 km, ~4h driving): "}</strong>{"Walk the canyon walls at Todra Gorge, pass through Erfoud and reach the Erg Chebbi dunes before sunset."}</li>
        <li><strong>{"Day 4 — Sahara sunrise to Fes via Ziz Valley & Azrou (~465 km, ~7h driving): "}</strong>{"Cross the Middle Atlas through the Ziz palm canyon, Midelt and the Barbary macaque cedar forests near Azrou, arriving at your Fes riad late afternoon."}</li>
        <li><strong>{"Day 5 — Fes medina day: "}</strong>{"Car-free exploration of Fes el-Bali and the Chouara tanneries (your driver drops you at Bab Bou Jeloud or your riad gate and can pick you up for evening viewpoints). See our "}
          <Link href="/blog/fes-tanneries-guide">{"Fes tanneries guide"}</Link>{"."}
        </li>
        <li><strong>{"Day 6 — Fes to Chefchaouen (~200 km, ~3h30 driving): "}</strong>{"Drive north into the Rif Mountains with an optional detour via Volubilis and Meknes, reaching Chefchaouen for afternoon light in the blue alleys."}</li>
        <li><strong>{"Day 7 — Chefchaouen to Casablanca (~340 km, ~4h30) or Tangier (~115 km, ~2h): "}</strong>{"Morning departure straight to Casablanca Mohammed V Airport (CMN) or Tangier Airport/ferry."}</li>
      </ul>

      <h2>{"10-day Grand Morocco loop (slower pace + Atlantic coast)"}</h2>
      <p>
        {"With 10 days you keep every highlight of the 7-day route without long consecutive driving days, and add two relaxed days on the Atlantic coast or in Marrakech."}
      </p>
      <ul>
        <li><strong>{"Days 1–2 — Marrakech & Essaouira option: "}</strong>{"Settle into Marrakech and add a coastal break to "}
          <Link href="/transfers/marrakech-to-essaouira">{`Essaouira (from €${essaouira} one way)`}</Link>
          {" or our Ourika Valley excursion."}
        </li>
        <li><strong>{"Days 3–5 — Atlas, Aït Ben Haddou, Dades & Two Nights Near Merzouga: "}</strong>{"Break the desert crossing into relaxed 4-hour legs via the Draa Valley oasis or Dades Gorge."}</li>
        <li><strong>{"Days 6–7 — Middle Atlas to Fes + Meknes & Volubilis: "}</strong>{"Drive north to Fes with a full day for medina crafts and a half-day road excursion to Roman Volubilis and Meknes."}</li>
        <li><strong>{"Days 8–9 — Chefchaouen & Rabat: "}</strong>{"Explore Morocco's Blue City in the Rif Mountains before descending along the Atlantic highway to Rabat's Kasbah of the Udayas."}</li>
        <li><strong>{"Day 10 — Casablanca Hassan II Mosque & Departure: "}</strong>{"Morning visit along Casablanca's corniche before a stress-free airport drop-off."}</li>
      </ul>

      <h2>{"What's included vs. excluded with a private driver"}</h2>
      <ul>
        <li><strong>{"Included: "}</strong>{"Modern air-conditioned vehicle (sedan, Mercedes Vito-class van or minibus), licensed English- and French-speaking driver, all fuel, highway tolls, luggage handling, pickup/drop-off at hotels or riads and the driver's overnight board on multi-day trips."}</li>
        <li><strong>{"Excluded (you choose your own level): "}</strong>{"Your hotels/riads, desert camp stays, lunches/drinks, monument tickets and optional local medina walking guides. Ask us for suggested mid-range or luxury riad pairings if you want recommendations. "}<Link href="/blog/tipping-in-morocco">{"Tips"}</Link>{" are up to you."}</li>
      </ul>

      <h2>{"Tips for booking a multi-day driver in Morocco"}</h2>
      <ul>
        <li>{"Avoid cramming Marrakech → Sahara → Marrakech back-and-forth if you also plan to visit Fes — finish in Fes or Casablanca instead."}</li>
        <li>
          {"Travel in spring (March–May) or autumn (September–November) for mild temperatures in both the Atlas passes and the dunes. Our "}
          <Link href="/blog/best-time-to-visit-morocco">{"month-by-month weather guide"}</Link>
          {" has the details."}
        </li>
        <li>{"For groups of 5 or more, upgrading to a Mercedes van or minibus keeps everyone comfortable with suitcase room on mountain legs."}</li>
        <li>{"Confirm your pickup riad's street access: drivers coordinate with riad staff so a porter meets you at the nearest gate."}</li>
      </ul>
    </GuidePost>
  );
}
