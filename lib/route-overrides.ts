import routePrices from "@/content/route-prices.json";

/**
 * Hand-written English content for route pages where the generic route template
 * does not fit. Each page answers what people search for: what a taxi or bus
 * costs, and when a private car is worth it. Taxi and bus prices were last
 * checked in December 2026.
 *
 * Marrakech Airport to the medina is a 6 km city ride: people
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
  /** Destination as used in the "How it works" sentence: "ride to ...". */
  rideTo: string;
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

const sedanPrice = (slug: string, fallback: number) =>
  (routePrices as { slug: string; price_sedan: number }[]).find((r) => r.slug === slug)?.price_sedan ?? fallback;

/** Full-day return excursion price, as listed on /day-trips. */
const ESSAOUIRA_DAY_TRIP = 215;

const FAQ_CHILD_SEATS = {
  q: "Do you have child seats?",
  a: "Yes, baby seats, child seats and boosters are free, as many as you need. Tell us your children's ages when you book.",
};
const FAQ_BOOK = {
  q: "How do I book and pay?",
  a: "Book on WhatsApp. There is no deposit under €500: you pay your driver in cash when you arrive. Book a return trip and you get 5% off the way back.",
};

const essaouiraComparison = (from: string, to: string, p: Prices, rows: { bus: string; car: string }) => ({
  heading: `Taxi, bus or private transfer from ${from} to ${to}?`,
  intro: `The coach is the cheapest way: tickets are usually 100 to 125 MAD (€9 to €11) per person. For a whole grand taxi, prices published online range from about 500 to 900 MAD (€45 to €82), depending on how you negotiate. Our private transfer costs more, at €${p.sedan} per car, and gives you a fixed price in writing, pickup at or close to your address, and stops when you want them.`,
  columns: ["", "Private transfer", "Grand taxi", "Coach (Supratours or CTM)"],
  rows: [
    ["Price", `€${p.sedan} per car, fixed (1–4 people)`, "About 500–900 MAD for the whole car, negotiated", "Usually 100–125 MAD per person"],
    ["For 4 people", `€${Math.round(p.sedan / 4)} each`, "About 125–225 MAD each", "Usually 100–125 MAD each"],
    ["Time", "2h30 without stops", "Similar, but a shared taxi waits until it is full", "About 3 hours, at fixed times"],
    ["Pickup", rows.car, "Taxi rank, unless you agree otherwise", rows.bus],
    ["Stops on the way", "Photos, coffee or an argan cooperative, your choice", "Agree them before you leave", "None that you choose"],
    ["Luggage", "Included, driver helps you", "Limited when shared", "In the hold, small fee per bag"],
  ],
  note: "Travelling alone or as a couple on a budget? Take the coach: it is comfortable and good value. The private transfer makes most sense for 3 or more people, families, lots of luggage, or if you want to stop on the way. Bus and taxi prices change, so check them before you travel.",
});

const OVERRIDES: Record<string, (p: Prices) => RouteOverride> = {
  "marrakech-airport-to-marrakech": ({ sedan, van, minibus }) => ({
    toLabel: "Marrakech Medina",
    title: `Marrakech Airport to Medina: Taxi & Private Transfer €${sedan}`,
    description: `Marrakech Airport to the medina: €${sedan} per car for 1–4 people. Name sign in arrivals, flight tracking and help to your riad. Taxi and bus compared.`,
    h1: "Marrakech Airport to Medina: Private Transfer",
    answer: `A private transfer from Marrakech Airport (RAK) to the medina costs €${sedan} per car for 1–4 passengers, €${van} for a van (5–7) or €${minibus} for a minibus (8–12). The drive is 6 km and takes 15 to 20 minutes. Your driver meets you in arrivals with your name and takes you to the closest point a car can reach to your riad. Hotels in Gueliz and Hivernage are the same price.`,
    duration: "15–20 min",
    heroLabel: "Fixed Price · Private, Only Your Group",
    rideTo: "the medina",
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

  "marrakech-to-essaouira": (p) => ({
    toLabel: "Essaouira",
    title: `Marrakech to Essaouira Taxi & Private Transfer €${p.sedan}`,
    description: `Marrakech to Essaouira by private car: €${p.sedan} for 1–4 people, 2h30, pickup at your riad or hotel. Taxi and bus prices compared. Pay on arrival.`,
    h1: "Marrakech to Essaouira: Private Transfer",
    answer: `A private transfer from Marrakech to Essaouira costs €${p.sedan} per car for 1–4 passengers, €${p.van} for a van (5–7) or €${p.minibus} for a minibus (8–12). The drive is 180 km and takes 2h30 without stops. Your driver picks you up at your riad or hotel, and you can stop for photos, coffee or an argan cooperative on the way.`,
    rideTo: "Essaouira",
    duration: "2h30",
    heroLabel: "Fixed Price · Private, Only Your Group",
    road: "Via Chichaoua (N8 & R207)",
    freeWait: "unlimited free waiting after landing",
    highlightsLabel: "On the way",
    highlightsHeading: "What you see between Marrakech and Essaouira",
    highlights: [
      "Chichaoua, a small market town about halfway: a good place for a coffee or a fresh orange juice.",
      "Argan forest, which grows only in this part of Morocco. Goats sometimes climb the trees to eat the fruit.",
      "Women's argan oil cooperatives, where you can see how the oil is made. Stopping is your choice, never a sales stop.",
      "The first view of the Atlantic as you come down to Essaouira, usually cooler and windier than Marrakech.",
    ],
    helpTitle: "Stops Are Your Choice",
    helpText: "Stop for photos, coffee or an argan cooperative, or drive straight through. No commission shopping stops.",
    comparison: essaouiraComparison("Marrakech", "Essaouira", p, {
      car: "Your riad, hotel or Marrakech Airport",
      bus: "Coach station near the train station",
    }),
    arrival: {
      label: "Your trip",
      heading: "From your riad in Marrakech to Essaouira",
      intro: "The road runs west across the plain to Chichaoua, then through argan country down to the coast. It is a good road, and most of it is straight.",
      bullets: [
        "Pickup: at your hotel, or at the closest point a car can reach if your riad is in the medina.",
        "Leaving time: you choose. Leave around 8 or 9 am and you are in Essaouira before lunch.",
        "Drop-off: Essaouira's medina is car-free, so your driver stops at the gate closest to your address and helps with your bags.",
        `Day trip instead? A full-day return with the same driver waiting for you is €${ESSAOUIRA_DAY_TRIP} per vehicle, with 5 to 6 hours in Essaouira.`,
      ],
    },
    faqs: [
      {
        q: "How much is a taxi from Marrakech to Essaouira?",
        a: `For a whole grand taxi, prices published online range from about 500 to 900 MAD (€45 to €82), and you negotiate before you leave. Our private transfer is a fixed €${p.sedan} per car for 1–4 passengers, €${p.van} for a van (5–7) or €${p.minibus} for a minibus (8–12), with fuel, tolls and luggage included.`,
      },
      {
        q: "How much is the bus from Marrakech to Essaouira?",
        a: "Usually 100 to 125 MAD (€9 to €11) per person, plus a small fee for bags in the hold. Supratours runs several coaches a day and CTM fewer. Seats sell out in high season, so book ahead and check times with the bus company.",
      },
      {
        q: "How long does it take to get from Marrakech to Essaouira?",
        a: "By private car, 2h30 without stops, or 3 to 3.5 hours with a photo stop and an argan cooperative. The coach takes about 3 hours, plus the time to reach the station.",
      },
      {
        q: "Is there a train from Marrakech to Essaouira?",
        a: "No. The railway ends in Marrakech, so you travel by coach, taxi or private car.",
      },
      {
        q: "Can you pick us up at Marrakech Airport and drive straight to Essaouira?",
        a: `Yes. The transfer from Marrakech Airport to Essaouira is €${sedanPrice("marrakech-airport-to-essaouira", 132)} per car. Your driver waits in arrivals with your name, tracks your flight and waits for free, however long it takes.`,
      },
      {
        q: "Can we visit Essaouira as a day trip from Marrakech?",
        a: `Yes. A full-day return trip with the same driver is €${ESSAOUIRA_DAY_TRIP} per vehicle. You drive about 5 hours in total and have 5 to 6 hours in Essaouira. If you have time, staying one night is more relaxed.`,
      },
      {
        q: "Can the driver drop us at our riad in Essaouira?",
        a: "As close as a car can go. The medina is car-free, so your driver stops at the nearest gate and helps with your bags. Porters with handcarts can take them to your riad for a small fee.",
      },
      FAQ_CHILD_SEATS,
      FAQ_BOOK,
    ],
  }),

  "essaouira-to-marrakech": (p) => ({
    toLabel: "Marrakech",
    title: `Essaouira to Marrakech: Taxi, Bus & Private Transfer €${p.sedan}`,
    description: `Essaouira to Marrakech by private car: €${p.sedan} for 1–4 people, 2h30, to your riad or hotel. Bus and taxi prices compared. Pay on arrival.`,
    h1: "Essaouira to Marrakech: Private Transfer",
    answer: `A private transfer from Essaouira to Marrakech costs €${p.sedan} per car for 1–4 passengers, €${p.van} for a van (5–7) or €${p.minibus} for a minibus (8–12). The drive is 180 km and takes 2h30 without stops. Your driver meets you at the medina gate closest to your riad and takes you to your address in Marrakech. Flying home? We also drive straight to Marrakech Airport.`,
    rideTo: "Marrakech",
    duration: "2h30",
    heroLabel: "Fixed Price · Private, Only Your Group",
    road: "Via Chichaoua (R207 & N8)",
    freeWait: "unlimited free waiting after landing",
    highlightsLabel: "Good to know",
    highlightsHeading: "Leaving Essaouira for Marrakech",
    highlights: [
      "Essaouira's medina is car-free. We agree the closest gate or car park with you before the day.",
      "Going to a riad in the Marrakech medina? The car stops at the nearest point it can reach, and your driver helps with your bags.",
      "You can stop in argan country or in Chichaoua, about halfway, or drive straight through.",
      "Marrakech is often much warmer than Essaouira, so keep water and light clothes within reach.",
    ],
    helpTitle: "Stops Are Your Choice",
    helpText: "Stop for photos, coffee or an argan cooperative, or drive straight through. No commission shopping stops.",
    comparison: essaouiraComparison("Essaouira", "Marrakech", p, {
      car: "Medina gate closest to your riad, or your hotel",
      bus: "Coach stop near the medina",
    }),
    arrival: {
      label: "Your trip",
      heading: "Riad, train station or airport: where we drop you",
      intro: "Tell us where you are going next, and we plan the leaving time with you.",
      bullets: [
        "Riad or hotel in Marrakech: we drive you to the door, or to the closest point a car can reach in the medina.",
        `Marrakech Airport: €${sedanPrice("essaouira-to-marrakech-airport", 132)} per car. For an international flight, leave Essaouira about 5 to 6 hours before take-off.`,
        "Train to Casablanca, Rabat or Fes: we drop you at Marrakech train station. Leave some spare time before your train.",
        "Early start? You choose the leaving time when you book, and your driver confirms it the evening before.",
      ],
    },
    faqs: [
      {
        q: "How do I get from Essaouira to Marrakech?",
        a: "By coach, grand taxi or private car. There is no train from Essaouira. The coach is cheapest and takes about 3 hours. A private car takes 2h30 and goes from the gate closest to your riad to your address in Marrakech.",
      },
      {
        q: "How much is a taxi from Essaouira to Marrakech?",
        a: `For a whole grand taxi, prices published online range from about 500 to 900 MAD (€45 to €82), and you negotiate before you leave. Our private transfer is a fixed €${p.sedan} per car for 1–4 passengers, €${p.van} for a van (5–7) or €${p.minibus} for a minibus (8–12), with fuel, tolls and luggage included.`,
      },
      {
        q: "How much is the bus from Essaouira to Marrakech?",
        a: "Usually 100 to 125 MAD (€9 to €11) per person, plus a small fee for bags in the hold. Supratours runs several coaches a day and CTM fewer. Book ahead in high season and check times with the bus company.",
      },
      {
        q: "How long is the drive from Essaouira to Marrakech?",
        a: "It is 180 km and takes 2h30 by private car without stops. Allow 3 hours or more if you want to stop on the way.",
      },
      {
        q: "What time should I leave Essaouira for a flight from Marrakech?",
        a: "For an international flight, leave about 5 to 6 hours before take-off. That covers the 2h30 drive, some spare time for traffic, and check-in. Send us your flight number and we suggest a pickup time.",
      },
      {
        q: "Where do you pick us up in Essaouira?",
        a: "At your hotel if a car can reach it. If you stay inside the car-free medina, at the closest gate or car park, which we agree with you before the day.",
      },
      FAQ_CHILD_SEATS,
      FAQ_BOOK,
    ],
  }),
};

export function getRouteOverride(slug: string, prices: Prices): RouteOverride | null {
  return OVERRIDES[slug]?.(prices) ?? null;
}
