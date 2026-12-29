import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import { DESERT_TOUR_EUR } from "@/lib/desert-tours";
import { MULTI_DAY_TOURS } from "@/lib/multi-day-tours";

const imperial = MULTI_DAY_TOURS.find((t) => t.title.en === "Imperial Cities");
if (!imperial) throw new Error("Missing tour: Imperial Cities");
const imperialEur = imperial.priceEur;
const imperialMad = imperial.priceMad.toLocaleString("en-GB");
const desertMad = (DESERT_TOUR_EUR * 11).toLocaleString("en-GB");

const cell = { padding: "12px 6px" } as const;
const row = { borderBottom: "1px solid var(--rule)" } as const;

export const title = "Morocco Itinerary for 5 Days: 3 Routes That Work | Private Morocco Transfers";
export const description = `Plan 5 days in Morocco with three day-by-day routes: imperial cities, the Sahara from Marrakech to Fes, or Marrakech with day trips. Drive times and prices.`;

export const faqs: GuideFaq[] = [
  {
    q: "Is 5 days enough for Morocco?",
    a: "Yes, if you choose one region. Five days are enough for the imperial cities, for a desert crossing from Marrakech to Fes, or for Marrakech with two day trips. They are not enough for the north, the desert and the coast in one trip.",
  },
  {
    q: "Can I see the Sahara in 5 days?",
    a: "Yes. The dunes of Merzouga are about 560 km from Marrakech, so plan 3 days for the desert part. The easiest way is to go from Marrakech to Fes through the desert, with one night in each city.",
  },
  {
    q: "How much does a 5-day private tour of Morocco cost?",
    a: `Our 5-day imperial cities tour starts at €${imperialEur} (${imperialMad} MAD) per vehicle, with the driver, fuel, tolls and the driver's accommodation. It is a price for the car, not per person. Hotels, meals and entrance tickets are extra.`,
  },
  {
    q: "Should I fly into Casablanca, Marrakech or Fes?",
    a: "Casablanca is best for the imperial cities. Marrakech is best for the desert route and for day trips. If you can, fly out of a different city from the one you land in, so you don't lose a day driving back.",
  },
  {
    q: "Can I do this route without a car?",
    a: "The imperial cities, yes: trains link Casablanca, Rabat, Meknes, Fes and Marrakech, and they cost less if you travel alone. There is no train to the desert, the Atlas or Aït Ben Haddou.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Route Guides"
      h1="Morocco Itinerary for 5 Days: 3 Routes That Work"
      date="2026-12-28"
      readTime="8 min read"
      image="/img/cities/casablanca.jpg"
      imageAlt="The Hassan II Mosque in Casablanca, first stop on a 5-day route through Morocco's imperial cities"
      faqs={faqs}
      cta={{
        title: "Book your 5 days with one driver",
        sub: `Imperial cities, 5 days: from €${imperialEur} per vehicle, fuel, tolls and driver's room included.`,
        routeHref: "/multi-day-tours",
        routeLabel: "See All Tours",
        wa: `Hello, I'd like to book the 5-day Imperial Cities tour (from €${imperialEur} per vehicle).`,
      }}
      related={[
        { href: "/blog/morocco-itinerary-private-driver", img: "/img/cities/ouarzazate.jpg", tag: "Route Guides", title: "7-Day & 10-Day Morocco Itinerary with a Private Driver", excerpt: "More time? Add the Sahara, Fes and Chefchaouen in one trip.", date: "2026-12-14" },
        { href: "/blog/best-time-to-visit-morocco", img: "/img/cities/merzouga.jpg", tag: "Morocco Tips", title: "Best Time to Visit Morocco", excerpt: "Weather by month for Marrakech, Fes, the coast and the desert.", date: "2026-12-25" },
        { href: "/blog/getting-around-morocco", img: "/img/cities/al-boraq.jpg", tag: "Morocco Tips", title: "Getting Around Morocco", excerpt: "Train, bus, grand taxi or private driver compared.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"Five days in Morocco is enough for a great trip, but not for the whole country. The distances are bigger than they look on a map, and the mountain roads are slow. So pick one of the three routes below, and leave the rest for next time."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"for history and cities, go from Casablanca to Marrakech through Rabat, Meknes and Fes. For the desert, cross from Marrakech to Fes by the dunes of Merzouga. For an easy trip with one hotel, stay in Marrakech and take two day trips."}
      </p>

      <h2>{"Which 5-day route is right for you?"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Route"}</th>
              <th style={cell}>{"Best for"}</th>
              <th style={cell}>{"Longest drive"}</th>
              <th style={cell}>{"Car and driver"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={row}>
              <td style={cell}>{"1. Imperial cities"}</td>
              <td style={cell}>{"History, food, medinas"}</td>
              <td style={cell}>{"6h30"}</td>
              <td style={cell}>{`€${imperialEur}`}</td>
            </tr>
            <tr style={row}>
              <td style={cell}>{"2. Sahara crossing"}</td>
              <td style={cell}>{"Dunes and mountains"}</td>
              <td style={cell}>{"7h"}</td>
              <td style={cell}>{`€${DESERT_TOUR_EUR} (3 days)`}</td>
            </tr>
            <tr>
              <td style={cell}>{"3. Marrakech base"}</td>
              <td style={cell}>{"Families, slow trips"}</td>
              <td style={cell}>{"4h"}</td>
              <td style={cell}>{"from €140 a trip"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"These are starting prices per vehicle, not per person, with the driver and fuel. Hotels, meals and tickets are not included. For the Marrakech base, the longest drive is one way."}
      </p>

      <h2>{"Route 1: the imperial cities, Casablanca to Marrakech"}</h2>
      <p>
        {"Rabat, Meknes, Fes and Marrakech were all capitals of Morocco at some time, which is why they are called the imperial cities. This route links all four without doubling back."}
      </p>
      <h3>{"Day 1: Casablanca and Rabat"}</h3>
      <p>
        {"Start with the Hassan II Mosque, one of the few mosques in Morocco that non-Muslims can enter, on a guided visit. Then drive to Rabat (about 95 km, 1h15) for the Hassan Tower and the blue and white lanes of the Kasbah of the Udayas, above the ocean. Sleep in Rabat."}
      </p>
      <h3>{"Day 2: Meknes, Volubilis and Fes"}</h3>
      <p>
        {"Meknes is about 145 km from Rabat, less than two hours away. See its old walls and gates, then continue 30 km to Volubilis, the best-known Roman ruins in the country, with mosaics still in place. Fes is another 70 km, about 1h15. Sleep in Fes."}
      </p>
      <h3>{"Day 3: a full day in Fes"}</h3>
      <p>
        {"Leave the car. The old city, Fes el-Bali, has thousands of narrow lanes and no traffic, so a licensed local guide for the morning is worth the money. Don't miss the Bou Inania school and the "}
        <Link href="/blog/fes-tanneries-guide">{"Chouara tannery"}</Link>
        {", seen from the terraces above. Sleep in Fes again."}
      </p>
      <h3>{"Day 4: Fes to Marrakech"}</h3>
      <p>
        {"This is the long day. By motorway it is about 530 km and 6h30. The road through Ifrane, the cedar forest near Azrou and Beni Mellal is prettier but takes about 8 hours. Our "}
        <Link href="/blog/marrakech-to-fes">{"Marrakech to Fes guide"}</Link>
        {" compares both, and the train. Sleep in Marrakech."}
      </p>
      <h3>{"Day 5: Marrakech"}</h3>
      <p>
        {"Visit the Bahia Palace and the Saadian Tombs early, before the groups arrive, then the souks. If you want to see the Majorelle Garden, buy your ticket online a few days before. End the day on a terrace above Jemaa el-Fnaa square."}
      </p>
      <p>
        {"This is our "}
        <Link href="/multi-day-tours">{"5-day Imperial Cities tour"}</Link>
        {`. It starts at `}
        <strong>{`€${imperialEur} (${imperialMad} MAD) per vehicle`}</strong>
        {", with the same driver throughout, fuel, tolls and the driver's accommodation."}
      </p>

      <h2>{"Route 2: Marrakech to Fes through the Sahara"}</h2>
      <p>
        {"If the desert is your dream, use three of your five days for it and end in a different city. You will be on the road for part of every desert day, but the views change all the time."}
      </p>
      <ul>
        <li><strong>{"Day 1: Marrakech. "}</strong>{"Arrive, see the medina and sleep well before the mountains."}</li>
        <li><strong>{"Day 2: Marrakech to the Dades Valley. "}</strong>{"Over the Tizi n'Tichka pass, with a stop at Aït Ben Haddou. About 320 km, 5h30 of driving."}</li>
        <li><strong>{"Day 3: Todra Gorge and the dunes. "}</strong>{"About 255 km, 4 to 5 hours. Sunset on the sand and a night in a desert camp."}</li>
        <li><strong>{"Day 4: Merzouga to Fes. "}</strong>{"Through the Ziz Valley and the cedar forest. About 460 km, 7 hours."}</li>
        <li><strong>{"Day 5: Fes. "}</strong>{"A morning in the old city, then your flight or train."}</li>
      </ul>
      <p>
        {"Days 2 to 4 are our "}
        <Link href="/multi-day-tours/marrakech-to-fes-desert-tour">{"Marrakech to Fes desert tour"}</Link>
        {`, from `}
        <strong>{`€${DESERT_TOUR_EUR} (${desertMad} MAD) per vehicle`}</strong>
        {". Landing in Fes instead? Take the "}
        <Link href="/multi-day-tours/fes-to-marrakech-desert-tour">{"Fes to Marrakech desert tour"}</Link>
        {" and follow the same plan backwards."}
      </p>

      <h2>{"Route 3: Marrakech with two day trips"}</h2>
      <p>
        {"With children, or if you don't want to change hotels, stay in Marrakech for all five days. Keep days 1, 3 and 5 for the city and use days 2 and 4 to get out of it. Prices are for a return trip with a driver who waits for you:"}
      </p>
      <ul>
        <li><Link href="/blog/imlil-high-atlas-day-trip">{"Imlil and the High Atlas"}</Link>{": mountain villages and an easy walk, about 1h30 each way, €150."}</li>
        <li><Link href="/blog/ouzoud-waterfalls-day-trip">{"Ouzoud Waterfalls"}</Link>{": the highest falls in the region, €195."}</li>
        <li><Link href="/blog/ait-ben-haddou-day-trip">{"Aït Ben Haddou and Ouarzazate"}</Link>{": the famous earth-built village, about 4 hours each way, €285."}</li>
        <li><Link href="/blog/agafay-desert">{"Agafay Desert"}</Link>{": a rocky desert 45 minutes away, good for a sunset, €140."}</li>
      </ul>
      <p>
        {"See "}
        <Link href="/day-trips">{"all day trips from Marrakech"}</Link>
        {" with their fixed prices."}
      </p>

      <h2>{"What to leave out of a 5-day trip"}</h2>
      <ul>
        <li><strong>{"Chefchaouen and the desert together. "}</strong>{"They are at opposite ends of the country. With 7 days it works: see our "}<Link href="/blog/morocco-itinerary-private-driver">{"7-day and 10-day itineraries"}</Link>{"."}</li>
        <li><strong>{"The desert and back to Marrakech, plus Fes. "}</strong>{"You would cross the Atlas twice and see Fes for only a few hours."}</li>
        <li><strong>{"A new hotel every night. "}</strong>{"Try to stay two nights in at least one place, especially in Fes."}</li>
      </ul>

      <h2>{"Before you book"}</h2>
      <ul>
        <li>{"Spring and autumn are the easiest seasons. Our "}<Link href="/blog/best-time-to-visit-morocco">{"month-by-month weather guide"}</Link>{" shows what to expect."}</li>
        <li>{"Count your arrival day. If you land in the evening, you have four days, not five."}</li>
        <li>{"Travelling alone or as a couple between big cities only? The train is the cheaper choice. See "}<Link href="/blog/getting-around-morocco">{"how to get around Morocco"}</Link>{"."}</li>
        <li>{"Tours of €500 or more need a 30% deposit to confirm. You pay the rest in Morocco, and you can cancel free of charge up to 24 hours before pickup."}</li>
      </ul>
    </GuidePost>
  );
}
