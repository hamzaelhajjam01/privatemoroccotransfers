import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; distance: string; duration: string; price_sedan: number; price_van: number; price_minibus: number };
const routes = routeData as RoutePrice[];
const find = (slug: string) => routes.find((r) => r.slug === slug);
const sedan = (slug: string, fallback: number) => find(slug)?.price_sedan ?? fallback;

const rak = sedan("marrakech-airport-to-marrakech", 32);
const cmnToRak = sedan("casablanca-airport-to-marrakech", 159);
const essaouira = sedan("marrakech-to-essaouira", 127);

/** Example routes for the price table, read from the live route prices. */
const EXAMPLES: { slug: string; label: string; km: string; time: string; sedan: number; van: number; minibus: number }[] = [
  { slug: "marrakech-airport-to-marrakech", label: "Marrakech airport (RAK) to the medina", km: "6 km", time: "15 min", sedan: 32, van: 37, minibus: 64 },
  { slug: "casablanca-airport-to-marrakech", label: "Casablanca airport (CMN) to Marrakech", km: "220 km", time: "2h45", sedan: 159, van: 168, minibus: 200 },
  { slug: "marrakech-to-essaouira", label: "Marrakech to Essaouira", km: "180 km", time: "2h30", sedan: 127, van: 136, minibus: 164 },
  { slug: "marrakech-to-fes", label: "Marrakech to Fes", km: "530 km", time: "6h30", sedan: 359, van: 368, minibus: 400 },
  { slug: "marrakech-to-merzouga", label: "Marrakech to Merzouga (Sahara)", km: "560 km", time: "8h30", sedan: 405, van: 414, minibus: 445 },
].map((e) => {
  const r = find(e.slug);
  return r ? { ...e, km: r.distance, time: r.duration, sedan: r.price_sedan, van: r.price_van, minibus: r.price_minibus } : e;
});

const cell = { padding: "12px 8px" } as const;

export const title = "Private Driver in Morocco: Guide for US Travelers (2026) | Private Morocco Transfers";
export const description = `How to hire a private driver in Morocco as an American traveler: costs, what's included, tipping, paying in dollars, arriving in Casablanca, and booking tips. From €${rak}.`;

export const faqs: GuideFaq[] = [
  {
    q: "Is it worth hiring a private driver in Morocco?",
    a: "For most first-time visitors from the US, yes. Distances are long, mountain roads are slow, and train and bus lines don't reach many highlights such as the Sahara, the Atlas valleys or Aït Ben Haddou. A driver takes you door to door, stops where you want, and handles traffic, parking and directions.",
  },
  {
    q: "How much does a private driver cost in Morocco?",
    a: `Prices are estimated per vehicle, not per person. A Marrakech airport pickup starts at €${rak}, Casablanca airport to Marrakech at €${cmnToRak}, and a full day with a driver from around €150. Fuel, tolls and the driver are included.`,
  },
  {
    q: "Can I pay my driver in US dollars?",
    a: "Yes. For trips under €500 there is no deposit and you pay your driver on arrival in euros, Moroccan dirhams, US dollars or British pounds. Bring clean, recent bills. Multi-day trips of €500 or more need a 30% deposit to confirm.",
  },
  {
    q: "How much should I tip a private driver in Morocco?",
    a: "Tipping is never required, but it is appreciated. Travelers who were happy often give around 5 to 10% of the trip price, or about 100 to 200 MAD per day on multi-day trips. It's lower than the 15 to 20% Americans are used to at home.",
  },
  {
    q: "Do Moroccan private drivers speak English?",
    a: "Our drivers are licensed professionals who speak English and French, and several also speak Spanish or Arabic. Tell us your language when you book.",
  },
  {
    q: "Is a private driver the same as a tour guide?",
    a: "No. A driver takes you between places, shares local tips and suggests stops, but doesn't guide you inside medinas or monuments. For a guided visit of the Fes or Marrakech medina, book a licensed local guide for those hours.",
  },
  {
    q: "I'm flying from the US into Casablanca. How do I get to Marrakech?",
    a: `Many flights from the US land at Casablanca Mohammed V airport (CMN). A private transfer straight from arrivals to your hotel or riad in Marrakech takes about 2h45 and costs from €${cmnToRak} per vehicle. The alternative is a train from the airport with a change in Casablanca, then a taxi to your riad.`,
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Driver FAQ"
      h1="Hiring a Private Driver in Morocco: A Guide for US Travelers"
      date="2026-12-12"
      readTime="8 min read"
      image="/img/cities/imlil.jpg"
      imageAlt="Imlil village in the High Atlas, a popular trip by private driver from Marrakech"
      faqs={faqs}
      cta={{
        title: "Get your private driver quote",
        sub: `Your own car and English-speaking driver, from €${rak}. Pay on arrival in dollars, euros or dirhams.`,
        routeHref: "/private-driver",
        routeLabel: "Private Driver Prices",
        wa: "Hello! I'm traveling from the US and I'd like a quote for a private driver in Morocco.",
      }}
      related={[
        { href: "/blog/driver-cost", img: "/img/cities/marrakech.jpg", tag: "Driver FAQ", title: "How Much Does a Private Driver Cost in Morocco?", excerpt: "Prices per route, per day and per vehicle.", date: "2026-10-28" },
        { href: "/blog/casablanca-to-marrakech", img: "/img/cities/casablanca.jpg", tag: "Route Guides", title: "Casablanca to Marrakech: Train, Bus or Private Transfer", excerpt: "Every way to make the trip, compared.", date: "2026-11-26" },
        { href: "/blog/rent-a-car-in-morocco", img: "/img/cities/tizi-ntichka.jpg", tag: "Morocco Tips", title: "Rent a Car in Morocco or Hire a Driver?", excerpt: "Driving rules, safety and real costs.", date: "2026-12-05" },
      ]}
    >
      <p>
        {"Morocco is one of the most rewarding trips you can take from the US, and also one of the most spread out. Marrakech, Fes, the Sahara and the coast are hours apart, and some of the best places have no train at all. That's why many American travelers hire a private driver for part or all of their trip. This guide explains how it works, what it costs, and the details that are different from home."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`a private driver in Morocco means your own car and driver, priced per vehicle with fuel and tolls included. Expect from €${rak} for a Marrakech airport pickup, from €${cmnToRak} from Casablanca airport to Marrakech, and around €150 for a full day. You can pay on arrival in US dollars for trips under €500.`}
      </p>

      <h2>{"Why Americans hire a driver in Morocco"}</h2>
      <ul>
        <li>{"Long distances: Marrakech to Fes is about 6h30 by road, and the Sahara is a full day's drive over the Atlas."}</li>
        <li>{"Places trains don't reach: Essaouira by rail isn't possible, and the desert, Atlas valleys, Aït Ben Haddou and Chefchaouen need a road trip."}</li>
        <li>{"No driving stress: city traffic, scooters, mountain passes and parking outside car-free medinas are handled for you."}</li>
        <li>{"Stops on your terms: viewpoints, argan cooperatives, coffee, photos. Ask and your driver pulls over."}</li>
        <li>{"Families and groups: the price is per vehicle, so it gets cheaper per person the more of you there are."}</li>
      </ul>

      <h2>{"Arriving from the US: Casablanca or Marrakech?"}</h2>
      <p>
        {"Many flights from the US land at Casablanca Mohammed V airport (CMN), while connecting flights through Europe often land directly in Marrakech (RAK). Either works with a driver:"}
      </p>
      <ul>
        <li>
          <strong>{"Landing in Casablanca: "}</strong>
          {`a driver meets you in arrivals with a name sign and takes you straight to Marrakech in about 2h45, from €${cmnToRak} per vehicle. After an overnight flight, that's much easier than a train with a change in Casablanca. See the `}
          <Link href="/transfers/casablanca-airport-to-marrakech">{"Casablanca airport to Marrakech transfer"}</Link>
          {"."}
        </li>
        <li>
          <strong>{"Landing in Marrakech: "}</strong>
          {`the airport is 15 minutes from the medina. A private pickup starts at €${rak}, and the driver takes you as close to your riad as cars can go. More on our `}
          <Link href="/airport-transfers">{"airport transfers page"}</Link>
          {"."}
        </li>
      </ul>
      <p>
        {"We track your flight, so a delay doesn't cost you anything, and there's 45 minutes of free waiting at every Moroccan airport."}
      </p>

      <h2>{"What a private driver costs"}</h2>
      <p>
        {"Prices are estimates per vehicle, for the whole car, not per person. A sedan takes 1 to 4 people, a van 5 to 7 and a minibus 8 to 12. The driver, fuel and highway tolls are included. Examples from our current rates:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Trip"}</th>
              <th style={cell}>{"Distance / time"}</th>
              <th style={cell}>{"Sedan (1–4)"}</th>
              <th style={cell}>{"Van (5–7)"}</th>
              <th style={cell}>{"Minibus (8–12)"}</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((e, i) => (
              <tr key={e.slug} style={i < EXAMPLES.length - 1 ? { borderBottom: "1px solid var(--rule)" } : undefined}>
                <td style={cell}>
                  <Link href={`/transfers/${e.slug}`}>{e.label}</Link>
                </td>
                <td style={cell}>{`${e.km} · ${e.time}`}</td>
                <td style={cell}>{`€${e.sedan} est.`}</td>
                <td style={cell}>{`€${e.van} est.`}</td>
                <td style={cell}>{`€${e.minibus} est.`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        {"A full day with a driver, for example a day trip into the Atlas, starts at around €150 in a sedan. Multi-day private tours with the same driver start at around €555 for a 3-day Sahara trip. Our "}
        <Link href="/blog/driver-cost">{"private driver price guide"}</Link>
        {" breaks this down further, and the "}
        <Link href="/calculator">{"price calculator"}</Link>
        {" gives you an estimate for any route in seconds."}
      </p>

      <h2>{"Paying, tipping and money"}</h2>
      <ul>
        <li>
          <strong>{"Paying in dollars: "}</strong>
          {"for trips under €500 there's no deposit. You pay your driver on arrival in euros, dirhams, US dollars or British pounds. Bring clean, recent bills."}
        </li>
        <li>
          <strong>{"Longer trips: "}</strong>
          {"multi-day tours of €500 or more need a 30% deposit to confirm, with the rest paid in Morocco."}
        </li>
        <li>
          <strong>{"Tipping: "}</strong>
          {"never required, but appreciated. Around 5 to 10% of the trip price, or about 100 to 200 MAD per day on multi-day trips, is a common thank-you. That's less than the 15 to 20% you'd leave in the US."}
        </li>
        <li>
          <strong>{"Cash in general: "}</strong>
          {"Morocco is still very cash-based. ATMs are easy to find in cities, but small shops, souks and cafés often take cash only."}
        </li>
      </ul>

      <h2>{"Driver or guide? Know the difference"}</h2>
      <p>
        {"A private driver gets you from place to place safely and comfortably, suggests stops and shares local knowledge on the way. A licensed guide walks you through a medina, a palace or a kasbah and explains the history. They're different jobs. Many travelers combine them: a driver for the road, and a local guide for a few hours in Fes or Marrakech."}
      </p>

      <h2>{"How to book a private driver"}</h2>
      <ol>
        <li>{"Send us your route, dates, number of travelers and luggage on WhatsApp, or use the price calculator."}</li>
        <li>{"We reply, usually within about 2 hours, with an estimated price per vehicle."}</li>
        <li>{"Confirm on WhatsApp, and we agree the pickup time and place with you."}</li>
        <li>{"Your driver meets you at the airport, hotel or riad, and you pay on arrival (or the balance, for multi-day trips)."}</li>
      </ol>
      <p>
        {"Free cancellation up to 48 hours before pickup, and a child seat is free on request: just tell us the age of your children."}
      </p>

      <h2>{"Tips that make the trip smoother"}</h2>
      <ul>
        <li>{"Share your hotel or riad's exact location and phone number. Medina riads are often down lanes cars can't enter, so the driver arranges the last few minutes on foot."}</li>
        <li>{"Plan long drives for the morning and avoid driving after dark on mountain roads."}</li>
        <li>{"Pack a light layer: Atlas passes are much cooler than Marrakech, even in summer."}</li>
        <li>{"Keep small bills in dirhams for coffee stops, parking attendants and tips."}</li>
        <li>{"Get a local SIM or eSIM so you can message your driver on WhatsApp."}</li>
      </ul>

      <h2>{"Ready to plan?"}</h2>
      <p>
        {"Whether you need one airport pickup or a driver for your whole trip, see what's possible on our "}
        <Link href="/private-driver">{"private driver in Morocco"}</Link>
        {" page, browse "}
        <Link href="/day-trips">{"day trips from Marrakech"}</Link>
        {" and "}
        <Link href="/multi-day-tours">{"multi-day tours"}</Link>
        {`, or start with a classic like `}
        <Link href="/transfers/marrakech-to-essaouira">{`Marrakech to Essaouira from €${essaouira}`}</Link>
        {"."}
      </p>
    </GuidePost>
  );
}
