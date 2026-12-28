import { FES_CHEFCHAOUEN_EUR } from "@/lib/pair-prices";
import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; distance: string; duration: string; price_sedan: number };
const routes = routeData as RoutePrice[];
const find = (slug: string) => routes.find((r) => r.slug === slug);
const eur = (slug: string, fallback: number) => find(slug)?.price_sedan ?? fallback;

const airportRak = eur("marrakech-airport-to-marrakech", 40);
const essaouira = eur("marrakech-to-essaouira", 170);
const casaAirport = eur("casablanca-airport-to-marrakech", 175);
const fesChef = eur("fes-to-chefchaouen", FES_CHEFCHAOUEN_EUR);
const marrakechFes = eur("marrakech-to-fes", 300);
const merzouga = eur("marrakech-to-merzouga", 405);

/** Which transport works for each popular trip: [trip, train?, best option, private driver slug or path, fallback price]. */
const TRIPS: { trip: string; train: string; best: string; slug: string; href?: string; fallback: number }[] = [
  { trip: "Casablanca to Marrakech", train: "Yes, about 2h40", best: "Train, or a private driver from the airport", slug: "casablanca-airport-to-marrakech", fallback: 175 },
  { trip: "Tangier to Casablanca", train: "Yes, Al Boraq high-speed", best: "Train", slug: "tangier-to-casablanca", href: "/cities/tangier", fallback: 280 },
  { trip: "Marrakech to Fes", train: "Yes, about 7h", best: "Train, or a driver via the Middle Atlas", slug: "marrakech-to-fes", fallback: 300 },
  { trip: "Marrakech to Essaouira", train: "No", best: "Coach or private driver", slug: "marrakech-to-essaouira", fallback: 170 },
  { trip: "Marrakech to Agadir", train: "No", best: "Coach or private driver", slug: "marrakech-to-agadir", fallback: 170 },
  { trip: "Fes to Chefchaouen", train: "No", best: "Coach or private driver", slug: "fes-to-chefchaouen", href: "/blog/how-to-get-to-chefchaouen", fallback: FES_CHEFCHAOUEN_EUR },
  { trip: "Marrakech to the Sahara (Merzouga)", train: "No", best: "Private driver or a desert tour", slug: "marrakech-to-merzouga", fallback: 405 },
];

export const title = "Transportation in Morocco: How to Get Around in 2026 | Private Morocco Transfers";
export const description = "How to get around Morocco in 2026: trains, CTM buses, grand and petit taxis, car rental and private drivers compared, with travel times and fixed prices.";

export const faqs: GuideFaq[] = [
  {
    q: "What is the best way to get around Morocco?",
    a: "It depends on the route. Trains are the best value between Tangier, Rabat, Casablanca, Marrakech and Fes. For places the train doesn't reach, such as Essaouira, Agadir, Chefchaouen, the Atlas and the Sahara, take a CTM or Supratours coach on a budget, or a private driver for door-to-door comfort and stops on the way.",
  },
  {
    q: "Is there a train from Marrakech to Essaouira or Agadir?",
    a: "No. Morocco's railway ends in Marrakech, so there is no train to Essaouira, Agadir, Ouarzazate, Chefchaouen or the Sahara. Supratours sells combined train and coach tickets to some of these places, or you can use a coach, a grand taxi or a private driver.",
  },
  {
    q: "Is it safe to travel around Morocco by public transport?",
    a: "Yes. Trains and the main coach companies (CTM and Supratours) are generally safe and reliable. The usual precautions apply: keep valuables close in stations and on busy streets, use official taxis, and agree taxi prices or ask for the meter before you set off.",
  },
  {
    q: "How much does a private driver cost in Morocco?",
    a: `Prices are per vehicle, not per person. A Marrakech airport transfer costs from €${airportRak}, Marrakech to Essaouira from €${essaouira}, and Casablanca airport to Marrakech from €${casaAirport}. A driver for a full day costs €150 to €220 in a sedan, with fuel and tolls included.`,
  },
  {
    q: "Should I rent a car in Morocco?",
    a: "You can: the main roads and motorways are good. But driving in the big cities is hectic, medinas are mostly car-free, parking near riads is hard, and mountain roads like the Tizi n'Tichka pass are long and winding. Many travellers prefer a train or driver for city-to-city trips and skip driving altogether.",
  },
  {
    q: "How do taxis work in Moroccan cities?",
    a: "Small petit taxis carry up to three passengers inside a city; their colour depends on the city. Ask for the meter (le compteur) or agree the price before you get in. Larger grand taxis run between towns and are often shared by up to six people.",
  },
  {
    q: "How do I get from the airport to my hotel in Morocco?",
    a: `Most airports have taxis, and some have an airport bus. The easiest option is a pre-booked transfer: a driver waits in arrivals with your name and takes you to your hotel or the nearest point to your riad. From Marrakech airport this costs from €${airportRak} per vehicle.`,
  },
];

const cell = { padding: "12px 8px" } as const;

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Transportation in Morocco: Train, Bus, Taxi or Private Driver?"
      date="2026-11-06"
      readTime="10 min read"
      image="/img/cities/al-boraq.jpg"
      imageAlt="Black Mercedes van with suitcases outside a hotel entrance in Morocco at sunset"
      faqs={faqs}
      cta={{
        title: "Planning how to get around Morocco?",
        sub: "Fixed prices per vehicle on 150+ routes, airport pickups and drivers by the day.",
        routeHref: "/transfers",
        routeLabel: "See All Routes & Prices",
        wa: "Hello! I read your guide to getting around Morocco and would like help planning my transport.",
      }}
      related={[
        { href: "/blog/grand-taxi-vs-private-driver", img: "/img/cities/grand-taxi.jpg", tag: "Morocco Tips", title: "Grand Taxi vs Private Driver in Morocco", excerpt: "Price, comfort and safety compared.", date: "2026-11-06" },
        { href: "/blog/airport-transfer", img: "/img/cities/marrakech-airport.jpg", tag: "Airport Guides", title: "Marrakech Airport Transfer: Taxi, Bus or Private Driver?", excerpt: "Every way from RAK to your riad.", date: "2026-10-10" },
        { href: "/blog/driver-cost", img: "/img/cities/marrakech.jpg", tag: "Driver FAQ", title: "How Much Does a Private Driver Cost in Morocco?", excerpt: "Prices per route, per day and per vehicle.", date: "2026-10-28" },
      ]}
    >
      <p>
        {"Morocco is easy to travel around once you know which transport suits which trip. Trains are fast and cheap between the big northern and central cities, coaches fill most of the gaps, and taxis handle short hops. For the coast, the mountains and the desert, where the railway doesn't go, many travellers use a private driver."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"take the train (ONCF) between Tangier, Rabat, Casablanca, Marrakech and Fes. There is no train to Essaouira, Agadir, Chefchaouen, the Atlas or the Sahara: use a CTM or Supratours coach on a budget, or a "}
        <Link href="/private-driver">{"private driver"}</Link>
        {` from €${airportRak} per vehicle for door-to-door trips, airport pickups and routes with stops on the way.`}
      </p>

      <h2>{"Transport options compared"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"Best for"}</th>
              <th style={cell}>{"Price"}</th>
              <th style={cell}>{"Luggage"}</th>
              <th style={cell}>{"Door to door"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Train (ONCF / Al Boraq)"}</td>
              <td style={cell}>{"Tangier, Rabat, Casablanca, Marrakech, Fes"}</td>
              <td style={cell}>{"Low, per person"}</td>
              <td style={cell}>{"Racks, carry it yourself"}</td>
              <td style={cell}>{"No, station to station"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Coach (CTM, Supratours)"}</td>
              <td style={cell}>{"Cities without a train, on a budget"}</td>
              <td style={cell}>{"Lowest, per person"}</td>
              <td style={cell}>{"Hold, small fee per bag"}</td>
              <td style={cell}>{"No, bus stations"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}><Link href="/blog/grand-taxi-vs-private-driver">{"Grand taxi (shared)"}</Link></td>
              <td style={cell}>{"Short trips between towns"}</td>
              <td style={cell}>{"Low, per seat"}</td>
              <td style={cell}>{"Very limited"}</td>
              <td style={cell}>{"No, taxi stations"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Rental car"}</td>
              <td style={cell}>{"Confident drivers, rural routes"}</td>
              <td style={cell}>{"Medium, plus fuel and parking"}</td>
              <td style={cell}>{"Depends on the car"}</td>
              <td style={cell}>{"Yes, but not into medinas"}</td>
            </tr>
            <tr>
              <td style={cell}><Link href="/private-driver">{"Private driver"}</Link></td>
              <td style={cell}>{"Families, groups, airports, coast, mountains, desert"}</td>
              <td style={cell}>{`From €${airportRak} per vehicle`}</td>
              <td style={cell}>{"Plenty, carried for you"}</td>
              <td style={cell}>{"Yes, hotel or nearest point to your riad"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"Which transport for which trip?"}</h2>
      <p>{"The quickest way to plan is route by route. Private driver prices are fixed per vehicle (sedan, 1 to 4 passengers):"}</p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Trip"}</th>
              <th style={cell}>{"Train?"}</th>
              <th style={cell}>{"Usually best"}</th>
              <th style={cell}>{"Private driver"}</th>
            </tr>
          </thead>
          <tbody>
            {TRIPS.map((t, i) => {
              const r = find(t.slug);
              return (
                <tr key={t.slug} style={i < TRIPS.length - 1 ? { borderBottom: "1px solid var(--rule)" } : undefined}>
                  <td style={cell}>{t.trip}</td>
                  <td style={cell}>{t.train}</td>
                  <td style={cell}>{t.best}</td>
                  <td style={cell}><Link href={t.href ?? `/transfers/${t.slug}`}>{`€${r?.price_sedan ?? t.fallback}${r ? ` · ${r.duration}` : ""}`}</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2>{"Trains (ONCF)"}</h2>
      <p>
        {"Morocco has the best rail network in Africa, run by ONCF. The Al Boraq high-speed line links Tangier, Kenitra, Rabat and Casablanca, with Tangier to Casablanca taking a little over two hours. Regular trains continue from Casablanca to Marrakech (about 2h40) and to Meknes and Fes."}
      </p>
      <ul>
        <li>{"Book first class on busy routes for an assigned seat; it costs only a little more."}</li>
        <li>{"Buy tickets on the ONCF website or app, or at the station."}</li>
        <li>{"Stations are in the new towns, so you still need a taxi to reach a riad in the medina."}</li>
      </ul>
      <p>{"The limit: the line ends in Marrakech. There is no train to Essaouira, Ouarzazate, Chefchaouen or the Sahara, and none "}<Link href="/blog/marrakech-to-agadir">{"from Marrakech to Agadir"}</Link>{"."}</p>

      <h2>{"Coaches: CTM and Supratours"}</h2>
      <p>
        {"Where there's no train, the two main coach companies, CTM and Supratours (run by ONCF), connect almost every town. Coaches are air-conditioned with assigned seats, and they are the cheapest way to cover long distances. Arrive early to check in your bags, which have a small fee each. Departures are from bus stations at fixed times, and there are no stops on the way except the scheduled breaks. For example, our guide to "}
        <Link href="/blog/marrakech-essaouira">{"Marrakech to Essaouira"}</Link>
        {" compares the coach with a private driver."}
      </p>

      <h2>{"Grand taxis and petit taxis"}</h2>
      <p>
        {"Grand taxis are larger cars, often Dacia estates or older Mercedes, that run fixed routes between towns from taxi stations. They leave when full, with up to six passengers, so they are cheap but cramped and have little room for luggage. You can pay for every seat to have the car to yourself. Our "}
        <Link href="/blog/grand-taxi-vs-private-driver">{"grand taxi vs private driver guide"}</Link>
        {" explains prices and when each makes sense."}
      </p>
      <p>
        {"Inside cities, petit taxis carry up to three passengers. Their colour changes from city to city. Ask for the meter or agree the price before you set off, especially from airports and train stations. Our "}
        <Link href="/blog/taxi-in-marrakech">{"guide to taxis in Marrakech"}</Link>
        {" lists fair prices. In Rabat and Casablanca, the tram is also an easy way to get around."}
      </p>

      <h2>{"Renting a car"}</h2>
      <p>
        {"Motorways and main roads are in good condition, and a car gives you freedom in the countryside. But city traffic is busy, medinas are car-free, parking near riads is hard, police speed checks are frequent, and mountain roads such as the Tizi n'Tichka pass take concentration. Check whether your licence needs an International Driving Permit, and read the insurance terms carefully. One-way rentals usually cost extra."}
      </p>
      <p>
        {"Want to drive yourself? Our "}
        <Link href="/car-rental">{"car rental in Marrakech and across Morocco"}</Link>
        {" includes full insurance and unlimited kilometres, with free delivery in Marrakech."}
      </p>

      <h2>{"Private drivers"}</h2>
      <p>
        {"A private driver collects you at your hotel, riad or the airport and takes you directly to your destination, stopping wherever you like. Prices are fixed per vehicle, so they become good value for couples, families and groups. For several stops or several days, you can also "}<Link href="/private-driver">{"hire a private driver in Morocco by the day"}</Link>{", from €150 per vehicle. They are especially useful for:"}
      </p>
      <ul>
        <li>
          <Link href="/airport-transfers">{"Airport arrivals"}</Link>
          {", with a name sign in arrivals, flight tracking and help with luggage."}
        </li>
        <li>
          {"Routes the train doesn't reach, like "}
          <Link href="/transfers/marrakech-to-essaouira">{`Marrakech to Essaouira (€${essaouira})`}</Link>
          {" or "}
          <Link href="/blog/how-to-get-to-chefchaouen">{`Fes to Chefchaouen (€${fesChef})`}</Link>
          {"."}
        </li>
        <li>
          {"Long scenic drives with stops, such as "}
          <Link href="/transfers/marrakech-to-fes">{`Marrakech to Fes (€${marrakechFes})`}</Link>
          {" or the "}
          <Link href="/blog/sahara-merzouga">{`road to the Sahara (€${merzouga})`}</Link>
          {"."}
        </li>
        <li>
          <Link href="/day-trips">{"Day trips"}</Link>
          {" from Marrakech, Fes or Tangier, with the driver waiting while you visit."}
        </li>
      </ul>
      <p>
        {"See what's included and day rates in our "}
        <Link href="/blog/driver-cost">{"private driver price guide"}</Link>
        {", or check any route in the "}
        <Link href="/calculator">{"price calculator"}</Link>
        {"."}
      </p>

      <h2>{"Getting from the airport"}</h2>
      <p>
        {"Marrakech, Casablanca, Agadir, Fes and Tangier airports all have taxis, and some have an airport bus or train link. Casablanca's airport has a train to the city, but going on to Marrakech means changing trains in Casablanca. After a long flight, a pre-booked transfer is the simplest option: "}
        <Link href="/transfers/marrakech-airport-to-marrakech">{`Marrakech airport to the medina from €${airportRak}`}</Link>
        {" or "}
        <Link href="/transfers/casablanca-airport-to-marrakech">{`Casablanca airport straight to Marrakech from €${casaAirport}`}</Link>
        {". Our "}
        <Link href="/blog/airport-transfer">{"Marrakech airport guide"}</Link>
        {" covers every option."}
      </p>

      <h2>{"Tips for getting around Morocco"}</h2>
      <ul>
        <li>{"Medinas are walked, not driven: drivers and taxis stop at the nearest gate or square."}</li>
        <li>{"Carry small notes and coins for taxis, porters and tips."}</li>
        <li>{"Distances look short on a map but mountain roads are slow, so plan no more than five or six hours of driving a day."}</li>
        <li>{"Book trains and drivers ahead in busy periods: Christmas, New Year, Easter and summer."}</li>
        <li>{"Mix and match: many travellers take the train between Casablanca, Rabat and Fes, then use a driver for the desert and the coast."}</li>
      </ul>

      <h2>{"How to book a private driver"}</h2>
      <p>
        {"Send us a WhatsApp message with your route or itinerary, dates, number of passengers and luggage. We reply with a fixed price per vehicle. No deposit is needed for trips under €500, and multi-day trips need a 30% deposit."}
      </p>
    </GuidePost>
  );
}
