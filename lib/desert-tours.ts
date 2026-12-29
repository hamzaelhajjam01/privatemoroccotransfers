import routeData from "@/content/route-prices.json";
import { MULTI_DAY_TOURS } from "@/lib/multi-day-tours";

/**
 * The two one-way desert tours that have their own page (English only):
 * /multi-day-tours/fes-to-marrakech-desert-tour and /multi-day-tours/marrakech-to-fes-desert-tour.
 * Prices are per vehicle with the driver; travellers book their own hotels and desert camp.
 */

type RoutePrice = { slug: string; price_sedan: number };
const routePrice = (slug: string) => {
  const r = (routeData as RoutePrice[]).find((x) => x.slug === slug);
  if (!r) throw new Error(`Missing route price: ${slug}`);
  return r.price_sedan;
};

const listed = MULTI_DAY_TOURS.find((t) => t.title.en === "Fes to Marrakech Desert Tour");
if (!listed) throw new Error("Missing tour: Fes to Marrakech Desert Tour");

/** Same price in both directions. */
export const DESERT_TOUR_EUR = listed.priceEur;
export const DESERT_TOUR_MAD = listed.priceMad;
const price = `€${DESERT_TOUR_EUR}`;
const mad = `${DESERT_TOUR_MAD.toLocaleString("en-GB")} MAD`;
const deposit = `€${Math.round(DESERT_TOUR_EUR * 0.3)}`;

const directTransfer = `€${routePrice("marrakech-to-fes")}`;
const twoTransfers = `€${routePrice("marrakech-to-merzouga") + routePrice("merzouga-to-fes")}`;

type Photo = { src: string; alt: string };
type Day = { title: string; drive: string; text: string; night: string; photo: Photo };
type Option = { title: string; text: string };
type RelatedLink = { href: string; title: string; note: string };

export type DesertTour = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  sub: string;
  hero: Photo;
  wa: string;
  routeHeading: string;
  routeLead: string;
  days: [Day, Day, Day];
  optionsHeading: string;
  optionsLead: string;
  options: Option[];
  tipsHeading: string;
  tips: Option[];
  faqs: { q: string; a: string }[];
  related: RelatedLink[];
};

const PHOTOS = {
  dunes: { src: "/img/tours/erg-chebbi-dunes", alt: "Orange sand dunes of Erg Chebbi near Merzouga" },
  hairpins: { src: "/img/tours/dades-hairpin-road", alt: "Car on a mountain road with hairpin bends in southern Morocco" },
  ksar: { src: "/img/tours/ait-ben-haddou", alt: "The earth-built village of Aït Ben Haddou above a palm-lined valley" },
  cedars: { src: "/img/tours/middle-atlas-cedar-road", alt: "Car on a forest road in the Middle Atlas with macaques at the roadside" },
} satisfies Record<string, Photo>;

export const DESERT_TOURS: DesertTour[] = [
  {
    slug: "fes-to-marrakech-desert-tour",
    name: "Fes to Marrakech Desert Tour",
    metaTitle: `Fes to Marrakech Desert Tour: 3 or 4 Days from ${price}`,
    metaDesc: `Private Fes to Marrakech desert tour with your own driver: Middle Atlas, a night by the Merzouga dunes, Todra Gorge and Aït Ben Haddou. From ${price} per car.`,
    h1: "Fes to Marrakech Desert Tour",
    sub: `Three or four days from Fes to Marrakech through the Sahara, with your own car and driver. From ${price} per vehicle, not per person.`,
    hero: PHOTOS.dunes,
    wa: `Hello, I'd like to book the Fes to Marrakech desert tour (from ${price} per vehicle).`,
    routeHeading: "The 3-day route, day by day",
    routeLead: "About 1,035 km and 17 hours of driving in total. The longest stage comes first, so you reach the dunes on your very first evening.",
    days: [
      {
        title: "Fes to the Merzouga dunes",
        drive: "460 km · about 7 hours of driving",
        text: "Leave Fes at about 8 am. The road climbs to Ifrane and the cedar forest near Azrou, where wild macaques live, then crosses high plains to Midelt for lunch. After that you follow the palm groves of the Ziz Valley down to Erfoud and the dunes.",
        night: "Night in a desert camp or a hotel by the dunes",
        photo: PHOTOS.cedars,
      },
      {
        title: "Merzouga to the Dades Valley",
        drive: "255 km · 4 to 5 hours of driving",
        text: "Watch the sunrise over Erg Chebbi, have breakfast and leave without a rush. The main stop is the Todra Gorge near Tinghir, where the cliffs rise up to 300 m. You arrive in the Dades Valley in the afternoon, with time for its famous hairpin road.",
        night: "Night in the Dades Valley",
        photo: PHOTOS.hairpins,
      },
      {
        title: "Dades to Marrakech",
        drive: "320 km · about 5h30 of driving",
        text: "Drive through the Valley of Roses and the Skoura palm grove to Ouarzazate, then stop at Aït Ben Haddou, the earth-built village seen in many films. The last stretch crosses the High Atlas at Tizi n'Tichka (2,260 m) before your hotel or riad in Marrakech.",
        night: "Drop-off in Marrakech",
        photo: PHOTOS.ksar,
      },
    ],
    optionsHeading: "3 days or 4 days?",
    optionsLead: "Three days cover the whole route. A fourth day gives you one of these:",
    options: [
      { title: "A second night in the desert", text: "The best choice if the dunes are your reason for coming. You get a full day in Merzouga with no long drive." },
      { title: "A night near Aït Ben Haddou", text: "This cuts the last stage in two. You see the village in the evening light, and only about 4 hours remain to Marrakech." },
    ],
    tipsHeading: "Good to know before you start in Fes",
    tips: [
      { title: "Pickup in the medina", text: "Cars can't enter the old city of Fes. Your driver meets you at the gate closest to your riad, for example Batha, R'cif or Bab Boujloud." },
      { title: "Bring a warm layer", text: "Ifrane is at about 1,665 m and the Zad pass above 2,100 m. In winter there can be snow there, and nights in the desert are cold." },
      { title: "Sleep in Marrakech before you fly", text: "The last stage crosses the mountains and can take longer than planned. Don't book a flight home for the same evening." },
    ],
    faqs: [
      {
        q: "How much does a private desert tour from Fes to Marrakech cost?",
        a: `From ${price} (${mad}) per vehicle, not per person. That covers the car, the driver, fuel, tolls and the driver's room and meals. Hotels, the desert camp and your own meals are extra. We confirm one fixed price in writing before you book.`,
      },
      {
        q: "Is 3 days enough to go from Fes to Marrakech through the Sahara?",
        a: "Yes. Three days are enough for a night by the dunes, the Todra Gorge, the Dades Valley and Aït Ben Haddou. You will drive about 17 hours in total, and the first day is the longest, with about 7 hours on the road. Take 4 days if you want a slower pace.",
      },
      {
        q: "Are hotels and the desert camp included?",
        a: "No. The price is for the car and driver, so you choose your own places, from a simple camp to a luxury one. If you are not sure where to stay, tell us your budget and we suggest options on the route.",
      },
      {
        q: "Can we ride camels in Merzouga?",
        a: "Yes. Camel rides at sunset or sunrise are booked with your camp or hotel and paid there. Your driver brings you to the meeting point where the camp collects you.",
      },
      {
        q: "Is this a shared group tour?",
        a: "No. It is only your group, with the same driver and car from Fes to Marrakech. You decide when to stop for photos, coffee and lunch, and there are no shop stops unless you ask.",
      },
      {
        q: "Do I need to pay a deposit?",
        a: `Yes, 30% to confirm tours of €500 or more, so ${deposit} on ${price}. You pay the rest in Morocco. Cancellation is free up to 24 hours before pickup.`,
      },
    ],
    related: [
      { href: "/multi-day-tours/marrakech-to-fes-desert-tour", title: "Marrakech to Fes desert tour", note: "The same trip in the other direction" },
      { href: "/blog/fes-to-merzouga", title: "Fes to Merzouga guide", note: "Every stop on the first day" },
      { href: "/blog/morocco-itinerary-5-days", title: "5 days in Morocco", note: "Three routes that work in 5 days" },
      { href: "/transfers/fes-to-marrakech", title: "Direct Fes to Marrakech transfer", note: `About 6h30, from ${directTransfer}` },
    ],
  },
  {
    slug: "marrakech-to-fes-desert-tour",
    name: "Marrakech to Fes Desert Tour",
    metaTitle: `Marrakech to Fes Desert Tour: 3 or 4 Days from ${price}`,
    metaDesc: `Private Marrakech to Fes desert tour over 3 or 4 days: Aït Ben Haddou, Dades, Todra Gorge and a night by the Merzouga dunes. Own driver, from ${price} per car.`,
    h1: "Marrakech to Fes Desert Tour",
    sub: `Cross the Atlas, sleep by the Sahara dunes and finish in Fes. Your own car and driver for 3 or 4 days, from ${price} per vehicle.`,
    hero: PHOTOS.hairpins,
    wa: `Hello, I'd like to book the Marrakech to Fes desert tour (from ${price} per vehicle).`,
    routeHeading: "Your 3-day itinerary to Fes",
    routeLead: "The trip builds up slowly: mountains and kasbahs first, gorges and dunes next, then green cedar forest on the way to Fes. In total it is about 1,035 km.",
    days: [
      {
        title: "Marrakech to the Dades Valley",
        drive: "320 km · about 5h30 of driving",
        text: "You start with the Tizi n'Tichka pass, the highest main road over the Atlas, then walk up through Aït Ben Haddou, a UNESCO-listed village of earth and straw. After lunch near Ouarzazate, the road passes the Skoura palm grove and the Valley of Roses.",
        night: "Night in the Dades Valley",
        photo: PHOTOS.ksar,
      },
      {
        title: "Dades to the Merzouga dunes",
        drive: "255 km · 4 to 5 hours of driving",
        text: "Walk into the Todra Gorge in the morning, then cross the open plains to Erfoud and Rissani. You get to Merzouga in the afternoon, early enough for a camel ride and the sunset from the top of a dune.",
        night: "Night in a desert camp or a hotel by the dunes",
        photo: PHOTOS.dunes,
      },
      {
        title: "Merzouga to Fes",
        drive: "460 km · about 7 hours of driving",
        text: "This is the long day, so leave soon after sunrise. The Ziz Valley is the highlight of the morning, Midelt is the usual lunch stop, and near Azrou you can look for macaques in the cedar forest. You reach Fes in the late afternoon.",
        night: "Drop-off in Fes",
        photo: PHOTOS.cedars,
      },
    ],
    optionsHeading: "Should you add a fourth day?",
    optionsLead: "The third day is long. With one more day you can make the trip easier:",
    options: [
      { title: "Stop in Midelt on the way north", text: "Merzouga to Midelt takes about 4 hours, and Fes is another 3h30 the next day. This is the easiest version for children." },
      { title: "Stay two nights in Merzouga", text: "Spend a free day on the dunes, visit the village of Khamlia for its Gnawa music, or simply rest." },
    ],
    tipsHeading: "Why finish in Fes?",
    tips: [
      { title: "You don't drive back", text: "A round trip from Marrakech brings you back over the same mountains. Going on to Fes shows you new landscapes every day." },
      { title: "Fly home from Fes", text: "Many travellers land in Marrakech and leave from Fes (FEZ), so no day is lost on the way back." },
      { title: "One car costs less than two transfers", text: `Marrakech to Merzouga and Merzouga to Fes booked as two separate transfers cost ${twoTransfers}. The tour starts at ${price}, with the same driver and an extra stop overnight in the Dades Valley.` },
    ],
    faqs: [
      {
        q: "What is the price of a private tour from Marrakech to Fes via the desert?",
        a: `The price starts at ${price} (${mad}) per vehicle for your whole group. The driver, fuel, tolls and the driver's own room and meals are included. You pay for your hotels, camp and food yourself. Send us your dates and group size, and we confirm the fixed price in writing.`,
      },
      {
        q: "How long does it take to drive from Marrakech to Fes through Merzouga?",
        a: "About 17 hours of driving, which is why we spread it over at least 3 days. The direct road without the desert is about 530 km and takes about 6h30.",
      },
      {
        q: "Should I choose 3 or 4 days?",
        a: "Choose 3 days if your time is short and you don't mind one long day. Choose 4 days if you travel with children, want a full day at the dunes, or prefer to stop in Midelt on the way to Fes.",
      },
      {
        q: "Where do we sleep in the desert?",
        a: "Most people spend one night in a camp in the Erg Chebbi dunes, or in a hotel at the edge of the sand. You book and pay for it yourself. The camp usually collects guests in Merzouga by camel or 4x4, and your driver takes you to that meeting point.",
      },
      {
        q: "When is the best time for this trip?",
        a: "March to May and September to November are the most comfortable. In July and August the desert often passes 40°C. In winter the days are sunny but the nights are cold, and snow can slow the road over the Atlas passes.",
      },
      {
        q: "Can we start from Marrakech airport?",
        a: "Yes. If you land in the morning, your driver can meet you at arrivals and start straight away. If you land after midday, sleep in Marrakech first, because the road to the Dades Valley takes most of the day.",
      },
      {
        q: "How do I pay?",
        a: `A 30% deposit (${deposit} on ${price}) confirms your dates, and you pay the rest in Morocco. You can cancel free of charge up to 24 hours before pickup.`,
      },
    ],
    related: [
      { href: "/multi-day-tours/fes-to-marrakech-desert-tour", title: "Fes to Marrakech desert tour", note: "Start in Fes and finish in Marrakech" },
      { href: "/blog/sahara-merzouga", title: "Marrakech to Merzouga guide", note: "The road, the stops and the camps" },
      { href: "/blog/morocco-itinerary-5-days", title: "Morocco itinerary for 5 days", note: "How to fit this tour into 5 days" },
      { href: "/transfers/marrakech-to-fes", title: "Direct Marrakech to Fes transfer", note: `About 6h30, from ${directTransfer}` },
    ],
  },
];

export const DESERT_TOUR_SLUGS = DESERT_TOURS.map((t) => t.slug);
