import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";

/**
 * Average daily high / low in °C, 1991-2020, rounded, from climatestotravel.com.
 * Errachidia stands in for the desert: it is the nearest city with long records to Merzouga.
 */
const WEATHER: [month: string, marrakech: string, essaouira: string, fes: string, desert: string][] = [
  ["January", "19 / 6", "19 / 11", "16 / 4", "16 / 3"],
  ["February", "21 / 8", "19 / 12", "17 / 5", "18 / 5"],
  ["March", "24 / 10", "20 / 14", "20 / 7", "22 / 9"],
  ["April", "26 / 12", "19 / 14", "22 / 8", "26 / 14"],
  ["May", "30 / 15", "20 / 16", "27 / 11", "30 / 18"],
  ["June", "34 / 18", "21 / 17", "31 / 15", "35 / 22"],
  ["July", "38 / 21", "22 / 18", "35 / 18", "39 / 26"],
  ["August", "37 / 21", "22 / 18", "35 / 18", "38 / 25"],
  ["September", "32 / 18", "22 / 18", "30 / 16", "33 / 20"],
  ["October", "28 / 15", "22 / 17", "26 / 13", "27 / 15"],
  ["November", "23 / 11", "21 / 15", "20 / 8", "21 / 8"],
  ["December", "20 / 7", "20 / 12", "17 / 5", "17 / 4"],
];
const cell = { padding: "12px 5px" } as const;

export const title = "Best Time to Visit Morocco in 2027: Weather by Month | Private Morocco Transfers";
export const description = "The best time to visit Morocco is mid-March to May or mid-September to November. Weather by month, Ramadan 2027 dates, and when to go for the desert or coast.";

export const faqs: GuideFaq[] = [
  {
    q: "What is the best month to visit Morocco?",
    a: "April and October suit most trips: around 26 to 28°C in Marrakech by day, cool evenings, and comfortable days in the desert. October usually has less rain than April.",
  },
  {
    q: "When is Ramadan in Morocco in 2027?",
    a: "It is expected to start around 8 February 2027 and end around 9 March, with Eid al-Fitr around 10 March. The dates depend on the moon and can move by a day.",
  },
  {
    q: "Is Morocco too hot in summer?",
    a: "Inland, often yes. July averages about 38°C by day in Marrakech and 39°C near the Sahara. The coast is much cooler: Essaouira averages about 22°C.",
  },
  {
    q: "Is Morocco warm in December and January?",
    a: "By day it is mild, about 19 to 20°C in Marrakech. Nights are cold, around 6 or 7°C, and close to freezing in the desert. Bring a warm jacket.",
  },
  {
    q: "When is the best time to visit the Sahara in Morocco?",
    a: "March to early May, and late September to November. Summer days are dangerously hot for walking, and winter nights are very cold.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Best Time to Visit Morocco in 2027: Weather by Month"
      date="2026-12-25"
      readTime="6 min read"
      image="/img/cities/merzouga.jpg"
      imageAlt="Orange sand dunes of Erg Chebbi near Merzouga under a clear blue sky"
      faqs={faqs}
      cta={{
        title: "Know your dates?",
        sub: "Choose your trip and see one fixed price per vehicle, with driver and fuel included.",
        routeHref: "/trip-finder",
        routeLabel: "Plan Your Trip",
        wa: "Hello! I'd like to book a private driver for a trip in Morocco.",
      }}
      related={[
        { href: "/blog/morocco-itinerary-private-driver", img: "/img/cities/ouarzazate.jpg", tag: "Route Guides", title: "7-Day & 10-Day Morocco Itinerary with a Private Driver", excerpt: "Day-by-day routes through the cities, the Atlas and the Sahara.", date: "2026-12-14" },
        { href: "/blog/sahara-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Marrakech to Merzouga: the Sahara by Car", excerpt: "The road, the stops and how many days you need.", date: "2026-10-15" },
        { href: "/blog/tipping-in-morocco", img: "/img/cities/marrakech-airport.jpg", tag: "Morocco Tips", title: "Tipping in Morocco: How Much to Give", excerpt: "Drivers, guides, hotels and restaurants, in dirhams.", date: "2026-12-25" },
      ]}
    >
      <p>
        {"Morocco has a coast, high mountains and a desert, so there is no single best season for the whole country. The month you choose decides whether you need a swimsuit or a winter coat. Here is what to expect, month by month, with the dates that matter in 2027."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"come between mid-March and mid-May, or between mid-September and mid-November. Days are warm, nights are cool, and you can combine cities, mountains and desert in one trip. In summer, stay near the coast. In winter, expect mild days and cold nights."}
      </p>

      <h2>{"Weather in Morocco by month"}</h2>
      <p>{"Average daytime high and night-time low, in °C:"}</p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Month"}</th>
              <th style={cell}>{"Marrakech"}</th>
              <th style={cell}>{"Essaouira (coast)"}</th>
              <th style={cell}>{"Fes"}</th>
              <th style={cell}>{"Errachidia (desert)"}</th>
            </tr>
          </thead>
          <tbody>
            {WEATHER.map((row, i) => (
              <tr key={row[0]} style={i < WEATHER.length - 1 ? { borderBottom: "1px solid var(--rule)" } : undefined}>
                {row.map((value, j) => (
                  <td key={j} style={{ ...cell, whiteSpace: "nowrap" }}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        {"These are averages for 1991 to 2020, from "}
        <a href="https://www.climatestotravel.com/climate/morocco" target="_blank" rel="noopener">{"Climates to Travel"}</a>
        {". Errachidia is the nearest city to the Merzouga dunes with long weather records. A heatwave can be far hotter than the average, and the dunes are usually hotter than the city in summer."}
      </p>

      <h2>{"Spring: March to May"}</h2>
      <p>
        {"This is the favourite season for good reason. The valleys are green, there is still snow on the High Atlas, and Marrakech climbs from about 24°C in March to 30°C in May. March and April can bring a few showers. By late May the desert is getting hot."}
      </p>
      <p>
        {"It is also busy. Easter falls on 28 March 2027, and good riads fill early around it. Roses bloom in the Dades Valley, usually from late April to mid-May."}
      </p>

      <h2>{"Summer: June to August"}</h2>
      <p>
        {"Marrakech, Fes and the desert are very hot, often close to 40°C in the afternoon. If summer is your only choice, do your sightseeing early, rest after lunch and book a place with a pool. Better still, go to the coast: Essaouira stays near 22°C, although it is windy, and "}
        <Link href="/blog/agadir-to-taghazout-transfer">{"Agadir and Taghazout"}</Link>
        {" are good for the beach."}
      </p>
      <p>
        {"We don't recommend a Sahara trip in July or August, especially with children or older travellers."}
      </p>

      <h2>{"Autumn: September to November"}</h2>
      <p>
        {"September is still hot inland, then October is close to perfect: about 28°C in Marrakech and 27°C on the edge of the desert, with little rain. The sea is at its warmest, about 21°C at Essaouira. November is quieter and cooler, with a higher chance of rain and cold nights in the desert."}
      </p>

      <h2>{"Winter: December to February"}</h2>
      <p>
        {"Days are often sunny and mild, and prices for rooms are usually lower outside Christmas and New Year. Nights are the surprise. Many riads are cooler inside than visitors expect, so ask about heating before you book."}
      </p>
      <p>
        {"Snow can close the Tizi n'Tichka pass between Marrakech and Ouarzazate for a few hours or longer. If you cross the Atlas in winter, keep a spare day in your plan."}
      </p>

      <h2>{"Ramadan and the holidays in 2027"}</h2>
      <p>{"Religious dates follow the moon, so they are confirmed only a day or two before:"}</p>
      <ul>
        <li>{"Ramadan: expected from about 8 February to 9 March 2027."}</li>
        <li>{"Eid al-Fitr, the end of Ramadan: around 10 March."}</li>
        <li>{"Eid al-Adha: around 16 or 17 May. Many shops and restaurants close for two or three days, and trains and buses are full."}</li>
      </ul>
      <p>
        {"You can visit during Ramadan. Monuments open, often with shorter hours, and hotels and restaurants for visitors usually serve lunch. Many local cafés close until sunset, which in Marrakech is roughly between 6:10 and 6:35 pm that month. Avoid eating, drinking or smoking in the street by day. Taxis are hard to find just before sunset, because drivers go home to eat, so arrange an evening transfer in advance."}
      </p>
      <p>
        {"In return, you see the country at its most relaxed. After sunset the streets fill up, and many people will offer you a date or a bowl of soup."}
      </p>

      <h2>{"When to go for each kind of trip"}</h2>
      <ul>
        <li>
          <strong>{"Sahara: "}</strong>
          {"March to early May, or late September to November. "}
          <Link href="/blog/sahara-merzouga">{"See our Merzouga guide"}</Link>
          {"."}
        </li>
        <li>
          <strong>{"Marrakech and Fes: "}</strong>
          {"March to May, October and November."}
        </li>
        <li>
          <strong>{"Atlas walks: "}</strong>
          {"April to June, September and October. The highest paths can have snow until late spring."}
        </li>
        <li>
          <strong>{"Waterfalls: "}</strong>
          {"spring, when "}
          <Link href="/blog/ouzoud-waterfalls-day-trip">{"Ouzoud"}</Link>
          {" has the most water."}
        </li>
        <li>
          <strong>{"Beach: "}</strong>
          {"June to September in Agadir. The Atlantic is fresh even in August."}
        </li>
        <li>
          <strong>{"Music: "}</strong>
          {"the "}
          <a href="https://www.festival-gnaoua.net/en/home/" target="_blank" rel="noopener">{"Gnaoua festival"}</a>
          {" in Essaouira is announced for 24 to 26 June 2027. Book your room and transfer early."}
        </li>
      </ul>

      <h2>{"What to pack"}</h2>
      <ul>
        <li>{"All year: comfortable closed shoes, sunscreen, and a scarf or light layer that covers your shoulders."}</li>
        <li>{"October to April: a warm jacket for evenings, and more layers if you sleep in the desert."}</li>
        <li>{"May to September: a hat, loose clothes and a refillable water bottle."}</li>
        <li>{"For Essaouira, a windproof jacket, even in summer."}</li>
      </ul>
      <p>
        {"Still choosing where to go? Start with our "}
        <Link href="/blog/morocco-itinerary-private-driver">{"7-day and 10-day itineraries"}</Link>
        {", or tell us your month on WhatsApp and we'll say honestly whether the route makes sense."}
      </p>
    </GuidePost>
  );
}
