/**
 * Hand-written English content for route pages where the generic route template
 * does not fit. Marrakech Airport to the medina is a 6 km city ride: people
 * search for "medina", "riad" and the taxi price, not highway stops or
 * intercity coaches. The slug stays the same, so links and translations keep working.
 */
export type RouteOverride = {
  /** Destination name shown in headings (booking messages keep the route's own name). */
  toLabel: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  duration: string;
  heroLabel: string;
  road: string;
  freeWait: string;
  highlightsLabel: string;
  highlightsHeading: string;
  highlights: string[];
  helpTitle: string;
  helpText: string;
  comparison: {
    heading: string;
    intro: string;
    columns: string[];
    rows: string[][];
    note: string;
  };
  arrival: { label: string; heading: string; intro: string; bullets: string[] };
  faqs: { q: string; a: string }[];
};

type Prices = { sedan: number; van: number; minibus: number };

const OVERRIDES: Record<string, (p: Prices) => RouteOverride> = {
  "marrakech-airport-to-marrakech": ({ sedan, van, minibus }) => ({
    toLabel: "Marrakech Medina",
    title: `Marrakech Airport to Medina: Taxi & Private Transfer €${sedan}`,
    description: `Marrakech Airport to the medina: €${sedan} per car for 1–4 people. Name sign in arrivals, flight tracking and help to your riad. Taxi and bus compared.`,
    h1: "Marrakech Airport to Medina: Private Transfer",
    answer: `A private transfer from Marrakech Airport (RAK) to the medina costs €${sedan} per car for 1–4 passengers, €${van} for a van (5–7) or €${minibus} for a minibus (8–12). The drive is 6 km and takes 15 to 20 minutes. Your driver meets you in arrivals with your name and takes you to the closest point a car can reach to your riad. Hotels in Gueliz and Hivernage are the same price.`,
    duration: "15–20 min",
    heroLabel: "Fixed Price · Private, Only Your Group",
    road: "Direct city drive",
    freeWait: "unlimited free waiting after landing",
    highlightsLabel: "Arriving at your riad",
    highlightsHeading: "From arrivals to your riad door",
    highlights: [
      "Your driver waits in the arrivals hall with your name on a sign and helps with your bags.",
      "Most riads are in lanes too narrow for cars, so the car stops at the nearest street, square or gate.",
      "Send us your riad's name when you book. We agree the drop-off point with you before you fly.",
      "Many riads send someone to meet you and walk you the last few minutes. Ask yours, and we time it with your driver.",
    ],
    helpTitle: "Help Reaching Your Riad",
    helpText: "We agree the closest drop-off point to your riad before you fly, and your driver helps with your luggage.",
    comparison: {
      heading: "Taxi, bus or private transfer to the medina?",
      intro: `How much is a taxi from Marrakech Airport to the medina? Prices published online mostly range from 70 to 150 MAD (€6 to €14) by day, and more at night. Drivers often don't use the meter, so agree the price before you get in. A private transfer costs more, at €${sedan} per car, but the price is agreed before you fly and someone is waiting for you.`,
      columns: ["", "Private transfer", "Petit taxi", "Airport bus (L19)"],
      rows: [
        ["Price", `€${sedan} per car, fixed`, "Often 70–150 MAD by day, more at night", "Cheapest, ticket per person"],
        ["At the airport", "Driver in arrivals with your name", "Taxi rank outside, agree the price first", "Bus stop outside the terminal"],
        ["Drop-off", "Closest point to your riad, or your hotel", "Nearest street to your address", "Jemaa el-Fna or Gueliz stops"],
        ["Passengers", "1–4 by car, up to 12 by minibus", "Maximum 3", "Shared"],
        ["Luggage", "Driver helps you", "Limited space", "You carry it"],
        ["If your flight is late", "Flight tracked, unlimited free waiting", "Take the next taxi", "Depends on the timetable"],
      ],
      note: "Travelling light in the daytime? A petit taxi or the bus is cheaper and works well. The private transfer makes most sense for a first visit, a late landing, children, several suitcases or groups of 4 or more. Taxi and bus prices change, so check them when you land.",
    },
    arrival: {
      label: "When you land",
      heading: "Your arrival at Marrakech Airport, step by step",
      intro: "Marrakech Menara Airport (RAK) is only 6 km from the medina and Jemaa el-Fna square. The drive is short, so most of your arrival time is passport control and baggage.",
      bullets: [
        "Before you fly: send your flight number and your riad's name on WhatsApp. The evening before, you get your driver's name and number.",
        "After landing: passport control, baggage and customs come first. We track your flight, and waiting is free, however long it takes.",
        "In arrivals: look for the sign with your name. You don't need to stop for the drivers offering rides on the way out.",
        "In the car: 15 to 20 minutes to the medina, a little longer at rush hour. You pay your driver in cash, in euros or dirhams.",
      ],
    },
    faqs: [
      {
        q: "How much is a private transfer from Marrakech Airport to the medina?",
        a: `€${sedan} for a car (1–4 passengers), €${van} for a van (5–7) and €${minibus} for a minibus (8–12). The price is per vehicle, not per person, and includes the meeting in arrivals, flight tracking, luggage help and unlimited free waiting.`,
      },
      {
        q: "How much is a taxi from Marrakech Airport to the medina?",
        a: "Prices published online mostly range from 70 to 150 MAD (€6 to €14) by day, and more at night. Many drivers don't use the meter from the airport, so agree the price for the whole car, in dirhams, before you get in. A petit taxi takes a maximum of three passengers.",
      },
      {
        q: "How long does it take to get from Marrakech Airport to the medina?",
        a: "The airport is 6 km from the medina. The drive usually takes 15 to 20 minutes, and a little longer at rush hour.",
      },
      {
        q: "Can the car drive to my riad?",
        a: "Usually not to the door, because most medina lanes are too narrow for cars. Your driver stops at the closest point a car can reach and helps with your bags. Many riads send someone to walk you the last few minutes.",
      },
      {
        q: "Where do I meet my driver at Marrakech Airport?",
        a: "In the arrivals hall, after baggage reclaim and customs. Your driver holds a sign with your name. You also get their name and WhatsApp number the evening before.",
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Send us your flight number and your driver follows your actual landing time. Waiting after landing is free, however long it takes.",
      },
      {
        q: "Is there a bus from Marrakech Airport to the medina?",
        a: "Yes. The L19 airport bus runs to Jemaa el-Fna and Gueliz. It is the cheapest option, but you carry your bags from the stop to your riad. Check the timetable and fare when you land.",
      },
      {
        q: "Do you have child seats?",
        a: "Yes, baby seats, child seats and boosters are free, as many as you need. Tell us your children's ages when you book.",
      },
      {
        q: "How do I book and pay?",
        a: "Book on WhatsApp. There is no deposit under €500: you pay your driver in cash when you arrive. Book a return trip and you get 5% off.",
      },
    ],
  }),
};

export function getRouteOverride(slug: string, prices: Prices): RouteOverride | null {
  return OVERRIDES[slug]?.(prices) ?? null;
}
