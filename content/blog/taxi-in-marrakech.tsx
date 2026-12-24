import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number; price_van: number };
const routes = routeData as RoutePrice[];
const airport = routes.find((r) => r.slug === "marrakech-airport-to-marrakech");
if (!airport) throw new Error("Missing route price: marrakech-airport-to-marrakech");
const sedan = airport.price_sedan;
const van = airport.price_van;

/** Taxi fares are guide prices compared across travel guides in December 2026, not an official tariff. */
const cell = { padding: "12px 8px" } as const;

export const title = "Taxis in Marrakech: Fair Prices, Meters, Uber and Scams | Private Morocco Transfers";
export const description = "What a taxi in Marrakech should cost: short rides from about 15 to 35 MAD, airport fares, the night rate, whether Uber works, and how to avoid overpaying.";

export const faqs: GuideFaq[] = [
  {
    q: "How much is a taxi in Marrakech?",
    a: "A short daytime ride in a petit taxi with the meter on usually costs around 15 to 35 MAD. From the airport to the medina or Gueliz, expect roughly 70 to 150 MAD by day and 100 to 200 MAD at night. These are guide prices: agree yours before you get in.",
  },
  {
    q: "Is there Uber in Marrakech?",
    a: "Yes. Uber came back to Morocco in November 2025, starting with Casablanca and Marrakech, and works with licensed transport companies. Careem and inDrive are also used. Morocco still has no specific law for ride-hailing apps, so check the plate and the driver's name before you get in.",
  },
  {
    q: "Do taxis in Marrakech use a meter?",
    a: "Petit taxis are supposed to use one for rides in the city. Ask \"compteur, s'il vous plaît\" before you set off. From the airport, taxis normally charge a flat price instead.",
  },
  {
    q: "How many people can ride in a Marrakech taxi?",
    a: "A petit taxi takes a maximum of three passengers and has little space for suitcases. For four or more people you need two petit taxis, a grand taxi or a private car.",
  },
  {
    q: "Are taxis more expensive at night in Marrakech?",
    a: "Yes. The night rate is about 50% higher and starts at around 8 or 9 pm.",
  },
  {
    q: "Can a taxi take me to my riad?",
    a: "Only to the nearest gate or square that cars can reach, because most lanes in the medina are too narrow. Ask your riad which gate to use and whether someone can meet you there.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Taxis in Marrakech: Fair Prices, Meters, Uber and Scams"
      date="2026-12-24"
      readTime="6 min read"
      image="/img/cities/grand-taxi.jpg"
      imageAlt="White shared grand taxis lined up at a taxi station in Morocco"
      faqs={faqs}
      cta={{
        title: "Landing at Marrakech airport?",
        sub: `Fixed price: €${sedan} per car for 1 to 4 people. Your driver waits in arrivals with your name.`,
        routeHref: "/transfers/marrakech-airport-to-marrakech",
        routeLabel: "View Airport Transfer",
        wa: `Hello! I'd like to book a transfer from Marrakech airport to the medina at the fixed price of €${sedan}.`,
      }}
      related={[
        { href: "/blog/airport-transfer", img: "/img/cities/marrakech-airport.jpg", tag: "Airport Guides", title: "Marrakech Airport Transfer: Taxi, Bus or Private Driver?", excerpt: "Every way from RAK to your riad.", date: "2026-10-10" },
        { href: "/blog/is-morocco-safe", img: "/img/cities/marrakech.jpg", tag: "Morocco Tips", title: "Is Morocco Safe to Visit?", excerpt: "Official advice, common scams and practical tips.", date: "2026-12-24" },
        { href: "/blog/day-trips", img: "/img/cities/ouarzazate.jpg", tag: "Day Trips", title: "Top 7 Day Trips from Marrakech", excerpt: "Essaouira, Ourika, Agafay and more.", date: "2026-10-20" },
      ]}
    >
      <p>
        {"Taxis in Marrakech are everywhere, cheap by European standards and useful once you know the rules. The trouble is that nobody explains those rules, and many visitors pay two or three times the normal price on their first day. Here is what to expect."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"use the small beige petit taxis for short rides and ask for the meter. A daytime ride across town is usually about 15 to 35 MAD. From the airport, taxis charge a flat price, roughly 70 to 150 MAD by day and more at night, so agree it before you get in."}
      </p>

      <h2>{"What a taxi should cost"}</h2>
      <p>{"There is no easy official price list for visitors, so these are guide prices, compared across several travel guides in December 2026:"}</p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Ride"}</th>
              <th style={cell}>{"By day"}</th>
              <th style={cell}>{"At night"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Short ride in the city, with the meter"}</td>
              <td style={cell}>{"15–35 MAD"}</td>
              <td style={cell}>{"About 50% more"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Airport to the medina or Gueliz, up to 3 people"}</td>
              <td style={cell}>{"70–150 MAD"}</td>
              <td style={cell}>{"100–200 MAD"}</td>
            </tr>
            <tr>
              <td style={cell}><Link href="/transfers/marrakech-airport-to-marrakech">{"Private airport transfer, 1 to 4 people"}</Link></td>
              <td style={cell}>{`€${sedan} (${sedan * 11} MAD)`}</td>
              <td style={cell}>{"Same price"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{"The night rate starts at around 8 or 9 pm. Late arrivals, big events and heavy luggage push prices up."}</p>

      <h2>{"Petit taxi or grand taxi?"}</h2>
      <ul>
        <li>{"Petit taxi: small and beige in Marrakech, for rides inside the city. Three passengers at most. The driver may pick up other people going the same way, which is normal."}</li>
        <li>{"Grand taxi: a bigger car for longer trips and other towns, either shared by the seat or hired whole for a price you agree. Useful for four or more people."}</li>
      </ul>
      <p>
        {"For trips to other cities, read our "}
        <Link href="/blog/grand-taxi-vs-private-driver">{"comparison of grand taxis and private drivers"}</Link>
        {"."}
      </p>

      <h2>{"Uber, Careem and inDrive"}</h2>
      <p>
        {"Uber returned to Marrakech in November 2025 and works with licensed transport companies. Careem and inDrive are used too, and on inDrive you suggest a price and drivers accept it or make an offer. The advantage is that you see the price first. The drawbacks: there may be few cars at busy times, and drivers can't enter the medina, so set your pickup at a gate or a large square."}
      </p>
      <p>
        {"The law on these apps isn't settled in Morocco, and "}
        <a href="https://www.gov.uk/foreign-travel-advice/morocco/safety-and-security" target="_blank" rel="noopener">{"UK travel advice"}</a>
        {" warns that some cars may be unlicensed or not insured for passengers. Always check the plate and the driver's name."}
      </p>

      <h2>{"How to take a taxi without overpaying"}</h2>
      <ol>
        <li>{"Walk a little. Taxis waiting outside big hotels and Jemaa el-Fna usually ask for more than one you stop in the street."}</li>
        <li>{"Before you get in, say where you are going and ask for the meter: \"Compteur, s'il vous plaît.\""}</li>
        <li>{"If the driver refuses, agree the total in dirhams, for the whole car, not per person."}</li>
        <li>{"If the price is silly, smile and take the next one."}</li>
        <li>{"Carry small notes. Many drivers have no change for 200 MAD, or say they don't."}</li>
      </ol>

      <h2>{"Common tricks"}</h2>
      <ul>
        <li>{"\"The meter is broken.\" Agree a price first or choose another taxi."}</li>
        <li>{"A price that turns out to be per person, or in euros. Repeat it back: \"100 dirhams, for everyone.\""}</li>
        <li>{"\"Your riad is closed\" or \"I know a better hotel.\" Phone your riad."}</li>
        <li>{"A stop at a cousin's shop. Say no at the start of the ride."}</li>
        <li>{"People offering a taxi inside the arrivals hall. Go to the official rank outside."}</li>
      </ul>
      <p>
        {"None of this is dangerous, just tiring. For the wider picture, see "}
        <Link href="/blog/is-morocco-safe">{"is Morocco safe to visit"}</Link>
        {"."}
      </p>

      <h2>{"Taxi or private driver?"}</h2>
      <p>
        {"For short rides in the city, take a taxi. It is cheaper, and you don't need us for that. A private car makes sense when:"}
      </p>
      <ul>
        <li>{`you land with luggage, with children or late in the evening. An airport transfer is €${sedan} for up to 4 people or €${van} in a van for 5 to 7, day or night, and the wait is free if your flight is late`}</li>
        <li>{"you are four or more people, too many for one petit taxi"}</li>
        <li>
          {"you want to leave the city for the day. Our "}
          <Link href="/day-trips">{"day trips from Marrakech"}</Link>
          {" have one fixed price per vehicle, and the driver waits for you"}
        </li>
        <li>
          {"you are going to another city, such as "}
          <Link href="/blog/marrakech-to-agadir">{"Agadir"}</Link>
          {" or "}
          <Link href="/blog/marrakech-essaouira">{"Essaouira"}</Link>
        </li>
      </ul>
    </GuidePost>
  );
}
