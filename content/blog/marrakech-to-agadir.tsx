import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number; price_van: number; price_minibus: number };
const routes = routeData as RoutePrice[];
const find = (slug: string) => {
  const r = routes.find((x) => x.slug === slug);
  if (!r) throw new Error(`Missing route price: ${slug}`);
  return r;
};
const { price_sedan: sedan, price_van: van, price_minibus: minibus } = find("marrakech-to-agadir");
const airport = find("marrakech-airport-to-agadir").price_sedan;
const taghazout = find("marrakech-to-taghazout").price_sedan;
const essaouira = find("marrakech-to-essaouira").price_sedan;
const essaouiraAgadir = find("essaouira-to-agadir").price_sedan;

const cell = { padding: "12px 8px" } as const;

export const title = "Marrakech to Agadir: Bus, Taxi or Private Driver? (2026) | Private Morocco Transfers";
export const description = `Marrakech to Agadir: 240 km, about 3 hours, and no train. Coach, grand taxi, rental car and private driver compared, with a fixed price of €${sedan} per car.`;

export const faqs: GuideFaq[] = [
  {
    q: "How far is Agadir from Marrakech?",
    a: "About 240 km by motorway, which takes around 3 hours by car. Roadworks on the mountain section can add time, so leave a margin if you have a flight to catch.",
  },
  {
    q: "Is there a train from Marrakech to Agadir?",
    a: "No. Morocco's railway stops in Marrakech. To reach Agadir you take a coach (CTM or Supratours), a shared grand taxi, a rental car or a private driver.",
  },
  {
    q: "How long is the bus from Marrakech to Agadir?",
    a: "About 3 to 3.5 hours with CTM or Supratours, plus the time to reach the bus station and a taxi at the other end. Seats usually cost roughly 100 to 200 MAD per person. Check the current fare and timetable with the company.",
  },
  {
    q: "How much is a private driver from Marrakech to Agadir?",
    a: `€${sedan} for a sedan (1 to 4 passengers), €${van} for a van (5 to 7) and €${minibus} for a minibus (8 to 12). The price is per vehicle, one way, with fuel and tolls included. It is the same from the city and from Marrakech airport.`,
  },
  {
    q: "Can I visit Agadir as a day trip from Marrakech?",
    a: "You can, but it means about 6 hours on the road for a few hours at the beach. Staying at least one night is much more relaxed. If you only have one day and want the ocean, Essaouira is closer, at about 2.5 hours each way.",
  },
  {
    q: "Can I stop in Essaouira on the way to Agadir?",
    a: `Yes, but it is a longer route, not a short stop: about 2.5 hours from Marrakech to Essaouira, then about 3 hours down the coast to Agadir. Booked as two transfers it costs €${essaouira} plus €${essaouiraAgadir} for a sedan. Most people spend a night in Essaouira.`,
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Route Guides"
      h1="Marrakech to Agadir: Bus, Taxi or Private Driver?"
      date="2026-12-24"
      readTime="6 min read"
      image="/img/cities/agadir.jpg"
      imageAlt="Agadir seen from above, with its long curved beach and the Atlantic Ocean"
      faqs={faqs}
      cta={{
        title: "Travelling from Marrakech to Agadir?",
        sub: `Fixed price: €${sedan} per car for 1 to 4 people, door to door, tolls included.`,
        routeHref: "/transfers/marrakech-to-agadir",
        routeLabel: "View Route Details",
        wa: `Hello! I'd like to book a private transfer from Marrakech to Agadir at the fixed price of €${sedan}.`,
      }}
      related={[
        { href: "/blog/agadir-to-taghazout-transfer", img: "/img/cities/taghazout.jpg", tag: "Airport Guides", title: "Agadir Airport to Taghazout Transfer", excerpt: "Continuing to the surf villages? Times and prices.", date: "2026-12-20" },
        { href: "/blog/marrakech-essaouira", img: "/img/cities/essaouira.jpg", tag: "Route Guides", title: "Marrakech to Essaouira: Bus, Day Trip or Private Driver?", excerpt: "The closest stretch of coast to Marrakech.", date: "2026-11-01" },
        { href: "/blog/getting-around-morocco", img: "/img/cities/al-boraq.jpg", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"Going from Marrakech to the beach in Agadir is one of the easier long trips in Morocco: a motorway links the two cities and crosses the western end of the High Atlas. The catch is that there is no train, so you need to choose between a coach, a shared taxi, a rental car and a private driver."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Agadir is about 240 km from Marrakech, around 3 hours by car. The coach is the cheapest comfortable option at roughly 100 to 200 MAD per person. A private driver costs €${sedan} per car for up to 4 people, from your door to your hotel, and makes most sense for families, groups and anyone with luggage or a flight.`}
      </p>

      <h2>{"All the options compared"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"Time"}</th>
              <th style={cell}>{"Price"}</th>
              <th style={cell}>{"Door to door"}</th>
              <th style={cell}>{"Best for"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Coach (CTM, Supratours)"}</td>
              <td style={cell}>{"3h to 3h30"}</td>
              <td style={cell}>{"Roughly 100–200 MAD per person"}</td>
              <td style={cell}>{"No"}</td>
              <td style={cell}>{"Solo travellers and couples"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Shared grand taxi"}</td>
              <td style={cell}>{"About 3h, once full"}</td>
              <td style={cell}>{"Per seat, agreed at the station"}</td>
              <td style={cell}>{"No"}</td>
              <td style={cell}>{"Light packers with flexible plans"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Rental car"}</td>
              <td style={cell}>{"About 3h"}</td>
              <td style={cell}>{"Daily rate, plus fuel, tolls and often a one-way fee"}</td>
              <td style={cell}>{"Yes"}</td>
              <td style={cell}>{"Exploring the coast afterwards"}</td>
            </tr>
            <tr>
              <td style={cell}><Link href="/transfers/marrakech-to-agadir">{"Private driver"}</Link></td>
              <td style={cell}>{"About 3h, plus your stops"}</td>
              <td style={cell}>{`€${sedan} per car, 1–4 people`}</td>
              <td style={cell}>{"Yes"}</td>
              <td style={cell}>{"Families, groups, luggage, flights"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>{"By coach: CTM or Supratours"}</h2>
      <p>
        {"Both companies run several coaches a day between Marrakech and Agadir. Seats are numbered, the coaches are air-conditioned and large bags travel in the hold. Buy your ticket a day or two ahead in school holidays and summer, and arrive early to check in your bags."}
      </p>
      <p>
        {"Remember to count the whole trip. You need a taxi to the station in Marrakech, you travel at a fixed time, and you need another taxi in Agadir, especially if your hotel is along the beach or in Taghazout."}
      </p>

      <h2>{"By grand taxi"}</h2>
      <p>
        {"Shared grand taxis leave from a taxi station when all the seats are sold, usually six passengers. It is a normal way for Moroccans to travel, but three hours is a long time in a full car and there is little room for suitcases. You can pay for all the seats and leave at once. Our "}
        <Link href="/blog/grand-taxi-vs-private-driver">{"grand taxi guide"}</Link>
        {" explains how it works."}
      </p>

      <h2>{"By rental car"}</h2>
      <p>
        {"The route is easy to follow and the motorway has tolls, so keep some dirhams with you. The mountain section has long climbs, slow lorries and, at times, roadworks. Avoid driving it at night if you can. A car is a good choice if you plan to explore the coast around Agadir, less so if it will sit at the hotel. See our "}
        <Link href="/blog/rent-a-car-in-morocco">{"guide to renting a car in Morocco"}</Link>
        {" before you decide."}
      </p>

      <h2>{"By private driver"}</h2>
      <p>
        {"Your driver collects you at your hotel, or at the closest point a car can reach if your riad is inside the medina, and drops you at the door in Agadir. You choose the time and can stop for coffee, lunch or photos."}
      </p>
      <p>
        {"The "}
        <Link href="/transfers/marrakech-to-agadir">{"Marrakech to Agadir transfer"}</Link>
        {` costs €${sedan} for a sedan (1 to 4 passengers), €${van} for a van (5 to 7) and €${minibus} for a minibus (8 to 12). Fuel, tolls and child seats are included. Four people sharing a sedan pay €${sedan / 4} each.`}
      </p>
      <ul>
        <li>
          <Link href="/transfers/marrakech-airport-to-agadir">{"From Marrakech airport"}</Link>
          {`: also €${airport}. The driver waits in arrivals with your name and you don't go through the city.`}
        </li>
        <li>
          <Link href="/transfers/marrakech-to-taghazout">{"To Taghazout"}</Link>
          {`: €${taghazout} direct to your surf camp or hotel, with room for boards if you tell us when you book.`}
        </li>
        <li>
          <Link href="/transfers/agadir-to-marrakech">{"From Agadir to Marrakech"}</Link>
          {": the same price. Book both ways and you save 5% on the return."}
        </li>
      </ul>

      <h2>{"Catching a flight from Agadir"}</h2>
      <p>
        {"Agadir Al Massira airport is about 25 km from the city, so tell your driver or taxi if you are going straight there. The motorway between Marrakech and Agadir had long-running roadworks in 2026, which slowed traffic in the mountains. Plan to leave Marrakech at least 6 to 7 hours before an international flight."}
      </p>

      <h2>{"Motorway or coast?"}</h2>
      <p>
        {"The motorway is the fast way and the views are pleasant rather than spectacular. If you have an extra day, go through Essaouira instead: about 2.5 hours to the coast, a night in the old port town, then about 3 hours south past argan trees and surf beaches. Our "}
        <Link href="/blog/marrakech-essaouira">{"Marrakech to Essaouira guide"}</Link>
        {" covers the first part."}
      </p>

      <h2>{"How to choose"}</h2>
      <ul>
        <li>{"Travelling alone or as a couple with one bag each: take the coach."}</li>
        <li>{"Three or more people, children, or late arrival: a private driver is easier and the cost per person drops quickly."}</li>
        <li>{"Planning to explore beaches and villages for several days: rent a car."}</li>
      </ul>

      <h2>{"How to book"}</h2>
      <p>
        {"Send us your date, pickup address, hotel in Agadir, number of people and bags on WhatsApp. We reply in minutes. There is no deposit for this trip: you pay your driver on the day, and you can cancel free of charge up to 24 hours before pickup."}
      </p>
    </GuidePost>
  );
}
