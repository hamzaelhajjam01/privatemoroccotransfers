import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number; price_van: number };
const routes = routeData as RoutePrice[];
const find = (slug: string) => routes.find((r) => r.slug === slug);
const essaouira = find("marrakech-to-essaouira")?.price_sedan ?? 170;
const casaAirport = find("casablanca-airport-to-marrakech")?.price_sedan ?? 175;
const agadir = find("marrakech-to-agadir")?.price_sedan ?? 170;
const airportRak = find("marrakech-airport-to-marrakech")?.price_sedan ?? 40;
const mad = (eur: number) => (eur * 11).toLocaleString("en-US");

export const title = "Grand Taxi vs Private Driver in Morocco: Which to Choose? | Private Morocco Transfers";
export const description = "Grand taxi vs private driver in Morocco: how shared taxis work, real costs, comfort, luggage and safety compared, and when a private driver is worth it.";

export const faqs: GuideFaq[] = [
  {
    q: "What is a grand taxi in Morocco?",
    a: "A grand taxi is a shared long-distance taxi that runs between towns and villages on fixed routes. It leaves from a taxi station when all six passenger seats are sold, so it is cheap per person but cramped, with little space for luggage.",
  },
  {
    q: "What is the difference between a petit taxi and a grand taxi?",
    a: "Petit taxis are small city taxis that carry up to three passengers within one city and should use a meter. Grand taxis are larger cars that travel between towns, usually shared by up to six passengers at a fixed price per seat.",
  },
  {
    q: "Can I hire a whole grand taxi for myself?",
    a: "Yes. You can pay for all six seats to have the car to yourself and leave straight away. You still depart from a taxi station, the car may have no air conditioning, and luggage space is limited, so for longer routes a private driver is often similar in price and far more comfortable.",
  },
  {
    q: "Is a private driver much more expensive than a grand taxi?",
    a: `For one person, yes. For a couple, family or group, the gap narrows quickly, because a private driver is priced per vehicle and goes door to door. For example, Marrakech to Essaouira costs €${essaouira} per sedan for up to four people, including fuel and tolls.`,
  },
  {
    q: "Are grand taxis safe for tourists?",
    a: "Grand taxis are an everyday form of transport for Moroccans and are generally safe, but cars vary a lot in age and comfort, and rear seatbelts are not always available. Families with children, travellers with luggage and anyone on long mountain roads usually feel more comfortable in a private vehicle.",
  },
  {
    q: "How do I book a private driver in Morocco?",
    a: "Send us a WhatsApp message with your route, date, number of passengers and luggage. We confirm an estimated price per vehicle. No deposit is needed for trips under €500; you pay the driver in cash in euros or dirhams.",
  },
];

const cell = { padding: "12px 8px" } as const;

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Grand Taxi vs Private Driver in Morocco: Which Should You Choose?"
      date="2026-11-06"
      readTime="8 min read"
      image="/img/blog/grand-taxi-vs-private-driver.webp"
      imageAlt="Black Mercedes private-transfer van with suitcases outside a hotel entrance in Marrakech at sunset"
      faqs={faqs}
      cta={{
        title: "Compare it with a fixed-price private driver",
        sub: "Per vehicle, door to door, with fuel and tolls included.",
        routeHref: "/city-to-city",
        routeLabel: "See City-to-City Prices",
        wa: "Hello! I read your grand taxi vs private driver guide and would like a price for a private transfer.",
      }}
      related={[
        { href: "/blog/getting-around-morocco", img: "/img/blog/getting-around-morocco-card.webp", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
        { href: "/blog/driver-cost", img: "/img/blog/driver-cost-card.webp", tag: "Driver FAQ", title: "How Much Does a Private Driver Cost in Morocco?", excerpt: "Prices per route, per day and per vehicle.", date: "2026-10-28" },
        { href: "/blog/airport-transfer", img: "/img/blog/airport-transfer-card.webp", tag: "Airport Guides", title: "Marrakech Airport Transfer: Taxi, Bus or Private Driver?", excerpt: "Every way from RAK to your riad.", date: "2026-10-10" },
      ]}
    >
      <p>
        {"Sooner or later every traveller in Morocco faces the same choice: squeeze into a shared grand taxi, or book a private driver? Both will get you between cities, but the experience, comfort and real cost are very different. Here is how they compare, so you can pick the right one for each leg of your trip."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`a grand taxi is the cheapest way for a solo traveller with a small bag to make a short trip between towns. A private driver costs more per trip but is priced per vehicle, goes door to door, has air conditioning and space for luggage, and lets you stop on the way. For couples, families and anyone arriving with suitcases, the difference in price per person is often small: Marrakech to Essaouira is €${essaouira} for the whole car.`}
      </p>

      <h2>{"Petit taxis and grand taxis explained"}</h2>
      <p>{"Morocco has two kinds of taxi, and first-time visitors often mix them up:"}</p>
      <ul>
        <li>
          <strong>{"Petit taxi: "}</strong>
          {"a small car for trips inside one city, carrying up to three passengers. Each city has its own colour (beige in Marrakech, red in Casablanca and Fes, blue in Rabat and Chefchaouen). Ask for the meter (le compteur) or agree the price before you get in."}
        </li>
        <li>
          <strong>{"Grand taxi: "}</strong>
          {"a larger car for trips between towns and villages. Older Mercedes saloons are being replaced by seven-seat Dacia and similar models. They run on fixed routes from grand taxi stations and are usually shared."}
        </li>
      </ul>

      <h2>{"How a grand taxi works"}</h2>
      <p>
        {"You go to the grand taxi station for your destination, which is often on the edge of the city, and buy a seat. The car leaves when all six passenger seats are taken: two passengers in the front, four in the back. On busy routes that can be minutes; on quiet ones it can be an hour or more."}
      </p>
      <p>
        {"If you don't want to wait or share, you can buy all six seats and leave straight away. Even then, the car may have no working air conditioning, rear seatbelts are not always available, and there is little room for modern suitcases, which sometimes go on the roof."}
      </p>

      <h2>{"How a private driver works"}</h2>
      <p>
        {"A private driver is booked in advance with a transparent estimated price for your group only. Your driver collects you at your hotel, riad or the airport, helps with your luggage and takes you directly to your destination."}
      </p>
      <ul>
        <li>{"Door to door: from your accommodation or the arrivals hall, with a name sign for airport pickups."}</li>
        <li>{"Modern, air-conditioned vehicles: sedans for up to four passengers, vans for five to seven, minibuses for larger groups."}</li>
        <li>{"Space for luggage, strollers and child seats."}</li>
        <li>{"Stops whenever you like for photos, coffee or lunch."}</li>
        <li>{"An estimated price confirmed before you travel, with no meter and no bargaining."}</li>
      </ul>

      <h2>{"Grand taxi vs private driver at a glance"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{""}</th>
              <th style={cell}>{"Grand taxi"}</th>
              <th style={cell}>{"Private driver"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Booking"}</td>
              <td style={cell}>{"Turn up at the station"}</td>
              <td style={cell}>{"In advance, on WhatsApp"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Pickup"}</td>
              <td style={cell}>{"Taxi station"}</td>
              <td style={cell}>{"Your hotel, riad or airport arrivals"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Departure"}</td>
              <td style={cell}>{"When all six seats are sold"}</td>
              <td style={cell}>{"At the time you choose"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Space"}</td>
              <td style={cell}>{"Shared, six passengers"}</td>
              <td style={cell}>{"Private to your group"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Luggage"}</td>
              <td style={cell}>{"Very limited"}</td>
              <td style={cell}>{"Suitcases, strollers, child seats"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Air conditioning"}</td>
              <td style={cell}>{"Not guaranteed"}</td>
              <td style={cell}>{"Yes"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Stops on the way"}</td>
              <td style={cell}>{"No"}</td>
              <td style={cell}>{"Whenever you like"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Price"}</td>
              <td style={cell}>{"Low, per seat, cash"}</td>
              <td style={cell}>{"Fixed, per vehicle"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"What it really costs: three example routes"}</h2>
      <p>
        {"Grand taxi fares are set per seat and vary by route and season, so check locally. Remember to add the petit taxi to and from the stations. Private prices below are our estimated prices per sedan (1 to 4 passengers)."}
      </p>
      <h3>{"Marrakech to Essaouira (about 180 km)"}</h3>
      <p>
        {"A grand taxi seat is cheap, but you start from a station outside the medina and arrive at one in Essaouira. A "}
        <Link href="/transfers/marrakech-to-essaouira">{"private transfer"}</Link>
        {` costs €${essaouira} (about ${mad(essaouira)} MAD) for the whole car, from your riad to your hotel, with a stop at an argan cooperative if you like.`}
      </p>
      <h3>{"Casablanca airport to Marrakech (about 220 km)"}</h3>
      <p>
        {"Grand taxis rarely make this trip directly from the airport, and the train means changing in Casablanca with your luggage. A "}
        <Link href="/transfers/casablanca-airport-to-marrakech">{"private transfer"}</Link>
        {` costs €${casaAirport} (about ${mad(casaAirport)} MAD), with a driver waiting in arrivals and tracking your flight. See our `}
        <Link href="/blog/casablanca-to-marrakech">{"Casablanca to Marrakech guide"}</Link>
        {" for every option."}
      </p>
      <h3>{"Marrakech to Agadir (about 240 km)"}</h3>
      <p>
        {"Grand taxis between the two cities are possible but not always direct. A "}
        <Link href="/transfers/marrakech-to-agadir">{"private transfer"}</Link>
        {` costs €${agadir} (about ${mad(agadir)} MAD) along the motorway, straight to your hotel in Agadir or Taghazout.`}
      </p>

      <h2>{"Safety"}</h2>
      <p>
        {"Grand taxis are part of everyday life in Morocco and are generally safe, but cars vary widely in age and condition, and long mountain or night drives in a crowded car are tiring. Licensed private drivers use maintained vehicles with seatbelts for every passenger, drive at your pace and can provide child seats on request. For families, long distances and airport arrivals, that peace of mind is usually worth it."}
      </p>

      <h2>{"Which should you choose?"}</h2>
      <p><strong>{"Choose a grand taxi if:"}</strong></p>
      <ul>
        <li>{"you travel alone on a tight budget with a small bag;"}</li>
        <li>{"it's a short hop between nearby towns, such as Fes to Sefrou or Tangier to Asilah;"}</li>
        <li>{"you speak some French or Darija and don't mind waiting at the station."}</li>
      </ul>
      <p><strong>{"Choose a private driver if:"}</strong></p>
      <ul>
        <li>{"you're arriving at an airport with luggage;"}</li>
        <li>{"you travel as a couple, family or group, especially with children;"}</li>
        <li>{"you want air conditioning, space and seatbelts on long drives;"}</li>
        <li>{"you'd like to stop on the way for photos or lunch."}</li>
      </ul>
      <p>
        {`Arriving in Marrakech? A private airport transfer to the medina costs from €${airportRak}. See all `}
        <Link href="/city-to-city">{"city-to-city transfers"}</Link>
        {", "}
        <Link href="/airport-transfers">{"airport pickups"}</Link>
        {", or "}
        <Link href="/private-driver">{"hire a driver by the day"}</Link>
        {"."}
      </p>
    </GuidePost>
  );
}
