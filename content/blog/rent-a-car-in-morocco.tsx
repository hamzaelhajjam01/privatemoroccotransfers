import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import { RENTAL_CARS, RENTAL_MIN_DAYS, RENTAL_DELIVERY_OUTSIDE_MAD } from "@/content/rental-cars";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number };
const routes = routeData as RoutePrice[];
const eur = (slug: string, fallback: number) => routes.find((r) => r.slug === slug)?.price_sedan ?? fallback;

const rentFrom = Math.min(...RENTAL_CARS.map((c) => c.priceEur));
const suvFrom = Math.min(...RENTAL_CARS.filter((c) => c.category === "SUV" || c.category === "Large SUV").map((c) => c.priceEur));
const airportRak = eur("marrakech-airport-to-marrakech", 40);
const essaouira = eur("marrakech-to-essaouira", 170);

const cell = { padding: "12px 8px" } as const;

export const title = "Rent a Car in Morocco or Hire a Driver? (2026 Guide) | Private Morocco Transfers";
export const description = `Should you rent a car in Morocco or hire a driver? Driving rules, safety, parking, real costs and when each makes sense. Rental cars from €${rentFrom}/day.`;

export const faqs: GuideFaq[] = [
  {
    q: "Is it safe to drive in Morocco?",
    a: "Yes, for confident drivers. Motorways and main roads are in good condition and well signposted. The challenges are busy city traffic, scooters and pedestrians, winding mountain roads such as the Tizi n'Tichka pass, and unlit rural roads at night. Most visitors who drive avoid driving after dark and inside the old medinas.",
  },
  {
    q: "Can I rent a car in Morocco with a foreign driving licence?",
    a: "Yes. Rental companies accept most foreign licences, together with your passport. If your licence is not in Latin script, carry an International Driving Permit as well, and check the rental company's minimum age.",
  },
  {
    q: "How much does it cost to rent a car in Morocco?",
    a: `Small cars start at around €${rentFrom} per day with full insurance and unlimited kilometres in our fleet, and SUVs such as the Dacia Duster from €${suvFrom}. On top of that you pay fuel, motorway tolls and parking. Our minimum rental is ${RENTAL_MIN_DAYS} days.`,
  },
  {
    q: "Which side of the road do they drive on in Morocco?",
    a: "On the right, as in mainland Europe and North America. Roundabouts are common; in practice, take extra care because priority is not always respected.",
  },
  {
    q: "What are the speed limits in Morocco?",
    a: "Generally 120 km/h on motorways, 100 km/h on main roads and 60 km/h in towns, lower where signs say so. Police speed checks are frequent, especially at town entrances, so follow the signs closely.",
  },
  {
    q: "Is it cheaper to rent a car or hire a driver in Morocco?",
    a: "Renting is usually cheaper per day, especially on long trips. A private driver costs more but includes the driver, fuel and tolls, and saves you parking, navigation and the stress of city traffic. For airport arrivals and one-way trips a driver is often the better deal; for a week touring at your own pace a rental car usually wins on price.",
  },
  {
    q: "Can I drive into the medina in Marrakech or Fes?",
    a: "No. The old medinas are mostly car-free. You park outside, often in a guarded car park or with a parking attendant for a small fee, and walk in. Many riads can tell you the nearest place to park.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Rent a Car in Morocco or Hire a Driver?"
      date="2026-12-05"
      readTime="9 min read"
      image="/img/blog/rent-a-car-in-morocco.webp"
      imageAlt="Kia Sportage SUV available for car rental in Morocco"
      faqs={faqs}
      cta={{
        title: "Rent a car or book a driver",
        sub: `Rental cars from €${rentFrom}/day with full insurance, or a private driver with fuel and tolls included. Your choice.`,
        routeHref: "/car-rental",
        routeLabel: "See Rental Cars",
        wa: "Hello! I read your guide on renting a car in Morocco and I'd like to know more.",
      }}
      related={[
        { href: "/blog/getting-around-morocco", img: "/img/blog/getting-around-morocco-card.webp", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
        { href: "/blog/driver-cost", img: "/img/blog/driver-cost-card.webp", tag: "Driver FAQ", title: "How Much Does a Private Driver Cost in Morocco?", excerpt: "Prices per route, per day and per vehicle.", date: "2026-10-28" },
        { href: "/blog/sahara-merzouga", img: "/img/blog/sahara-merzouga-card.webp", tag: "Route Guides", title: "Marrakech to Merzouga: Route, Stops and Prices", excerpt: "The road over the Atlas to the Sahara.", date: "2026-10-15" },
      ]}
    >
      <p>
        {"Morocco is a wonderful country for a road trip: good motorways, dramatic mountain passes, palm valleys and the edge of the Sahara. The big question is whether to drive yourself or let someone else do it. Both work well, for different travellers. Here's an honest comparison, with real prices, so you can choose."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`rent a car if you're a confident driver who wants freedom and the lowest daily cost, from about €${rentFrom} per day with full insurance in our fleet. Hire a private driver if you're arriving at an airport, travelling as a family or group, heading over mountain roads or into big cities, or simply don't want to drive. Many travellers mix both.`}
      </p>

      <h2>{"Renting a car vs hiring a driver at a glance"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{""}</th>
              <th style={cell}>{"Rental car"}</th>
              <th style={cell}>{"Private driver"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Daily price"}</td>
              <td style={cell}>{`From €${rentFrom}/day (min. ${RENTAL_MIN_DAYS} days)`}</td>
              <td style={cell}>{"About €150–220/day in a sedan"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Fuel, tolls, parking"}</td>
              <td style={cell}>{"You pay"}</td>
              <td style={cell}>{"Included"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Freedom"}</td>
              <td style={cell}>{"Total: go anywhere, any time"}</td>
              <td style={cell}>{"High: stop where you like, plan agreed in advance"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"City traffic & parking"}</td>
              <td style={cell}>{"Your job"}</td>
              <td style={cell}>{"Driver handles it, door to door"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Airport arrival"}</td>
              <td style={cell}>{"Paperwork, then drive tired"}</td>
              <td style={cell}>{"Name sign in arrivals"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Best for"}</td>
              <td style={cell}>{"Confident drivers, couples, long self-guided trips"}</td>
              <td style={cell}>{"Families, groups, first visits, mountains and desert"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"What driving in Morocco is really like"}</h2>
      <ul>
        <li>{"Motorways (autoroutes) link Tangier, Rabat, Casablanca, Marrakech, Fes and Agadir. They're tolled, well maintained and the easiest driving in the country."}</li>
        <li>{"Main roads are generally in good condition, but they pass through villages with speed bumps, roundabouts, donkeys, scooters and pedestrians."}</li>
        <li>{"Mountain roads like the Tizi n'Tichka pass over the High Atlas are spectacular but slow and winding, with lorries to overtake."}</li>
        <li>{"City driving in Marrakech, Casablanca and Fes is hectic, with scooters weaving through traffic and priority rules not always respected."}</li>
        <li>{"Police checkpoints and speed checks are common. Keep your licence, passport and rental papers in the car."}</li>
        <li>{"Driving at night on rural roads is best avoided: many roads are unlit, and people and animals use them after dark."}</li>
      </ul>

      <h2>{"Rules and documents"}</h2>
      <ul>
        <li>{"You drive on the right."}</li>
        <li>{"Speed limits are generally 120 km/h on motorways, 100 km/h on main roads and 60 km/h in towns, unless signs say otherwise."}</li>
        <li>{"Everyone should wear a seatbelt, front and back."}</li>
        <li>{"Bring your driving licence and passport. If your licence isn't in Latin script, carry an International Driving Permit too."}</li>
        <li>{"Don't use your phone while driving, and never drink and drive."}</li>
      </ul>

      <h2>{"Parking near the medina"}</h2>
      <p>
        {"The old medinas of Marrakech, Fes and Chefchaouen are car-free. You'll park outside the walls, usually in a guarded car park or a street watched by a parking attendant (gardien) who asks for a small fee. Ask your riad where to park before you arrive, and don't leave valuables visible in the car. This is the main reason travellers staying in a medina riad often prefer a driver or "}
        <Link href="/airport-transfers">{"airport transfer"}</Link>
        {` for the first day: a Marrakech airport transfer costs from €${airportRak}.`}
      </p>

      <h2>{"What a rental car really costs"}</h2>
      <p>
        {`In our fleet, small cars such as the Dacia Logan and Renault Clio start at €${rentFrom} per day, and SUVs such as the Dacia Duster at €${suvFrom}, with full insurance and unlimited kilometres included. The minimum rental is ${RENTAL_MIN_DAYS} days. Delivery is free in Marrakech, including the airport, and ${RENTAL_DELIVERY_OUTSIDE_MAD} MAD elsewhere in Morocco. A refundable deposit is held on your card or paid in cash.`}
      </p>
      <p>
        {"Add to that fuel, motorway tolls and parking. On a road trip covering long distances, fuel is the biggest extra. Even so, for a week of touring, renting is usually the cheapest way to travel with your own car. See all cars and prices on our "}
        <Link href="/car-rental">{"car rental page"}</Link>
        {"."}
      </p>

      <h2>{"What a private driver costs"}</h2>
      <p>
        {"A driver for a full day usually costs about €150 to €220 in a sedan, with the driver, fuel and tolls included. Single transfers have fixed estimated prices per vehicle, for example "}
        <Link href="/transfers/marrakech-to-essaouira">{`Marrakech to Essaouira from €${essaouira}`}</Link>
        {". Prices are per vehicle, so they become good value for families and groups. Our "}
        <Link href="/blog/driver-cost">{"private driver price guide"}</Link>
        {" has all the details."}
      </p>

      <h2>{"Which is better for your trip?"}</h2>
      <p><strong>{"Rent a car if:"}</strong></p>
      <ul>
        <li>{"you're a confident driver and enjoy road trips;"}</li>
        <li>{"you want to explore at your own pace over several days, for example the coast or the Atlas valleys;"}</li>
        <li>{"you're staying outside the medinas, in hotels or guesthouses with parking;"}</li>
        <li>{"keeping the daily cost low matters most."}</li>
      </ul>
      <p><strong>{"Hire a driver if:"}</strong></p>
      <ul>
        <li>{"you're arriving at an airport after a long flight, especially at night;"}</li>
        <li>{"you're travelling with children, older relatives or a group;"}</li>
        <li>{"your route crosses the High Atlas or goes to the Sahara, like the "}<Link href="/blog/sahara-merzouga">{"road to Merzouga"}</Link>{";"}</li>
        <li>{"you're staying in medina riads and don't want to deal with parking;"}</li>
        <li>{"you'd rather look at the scenery than the road."}</li>
      </ul>

      <h2>{"The best of both: mix them"}</h2>
      <p>
        {"You don't have to choose one for the whole trip. A common plan: a "}
        <Link href="/transfers/marrakech-airport-to-marrakech">{"private transfer from the airport"}</Link>
        {" to your riad, a few days exploring Marrakech on foot, then a "}
        <Link href="/car-rental">{"rental car"}</Link>
        {" for the coast or the valleys, or a "}
        <Link href="/private-driver">{"private driver"}</Link>
        {" for the long desert circuit. We arrange both, so one WhatsApp message covers everything."}
      </p>
    </GuidePost>
  );
}
