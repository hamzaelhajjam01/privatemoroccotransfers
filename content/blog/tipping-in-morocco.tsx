import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";

/** Tip amounts are guide figures compared across travel guides in December 2026. Keep the driver rows in line with driver-cost.tsx. */
const TIPS: [who: string, amount: string][] = [
  ["Driver, airport or short transfer", "20–50 MAD"],
  ["Driver, long transfer between cities", "50–150 MAD, or 5–10%"],
  ["Driver, full-day trip", "100–200 MAD for the group"],
  ["Driver, tour of several days", "100–200 MAD per day for the group"],
  ["Petit taxi", "Round up"],
  ["Local guide, half day", "50–200 MAD for the group"],
  ["Local guide, full day", "100–400 MAD for the group"],
  ["Restaurant", "5–10% of the bill"],
  ["Café", "A few dirhams"],
  ["Hotel or riad porter", "10–20 MAD per bag"],
  ["Housekeeping", "10–30 MAD per day"],
  ["Hammam attendant", "20–50 MAD"],
  ["Camel guide", "10–20 MAD per person"],
  ["Desert camp staff", "20–50 MAD per person"],
];
const cell = { padding: "12px 8px" } as const;

export const title = "Tipping in Morocco: How Much to Tip Drivers and Guides | Private Morocco Transfers";
export const description = "How much to tip in Morocco: drivers, guides, restaurants, hotels and hammams, in dirhams. When to tip, which currency to use, and when you don't need to.";

export const faqs: GuideFaq[] = [
  {
    q: "How much should I tip a private driver in Morocco?",
    a: "Tips are never required. If you were happy, 20 to 50 MAD is usual for a short transfer, and 100 to 200 MAD for a full day, for the whole group. For a tour of several days, 100 to 200 MAD per day is common, given at the end.",
  },
  {
    q: "Is the tip included in the price of a private transfer?",
    a: "Not with us. Our fixed price covers the car, the driver, fuel and tolls. A tip is extra and always your choice.",
  },
  {
    q: "Can I tip in euros, pounds or dollars?",
    a: "Notes are fine, but dirhams are easier for the person you tip. Avoid foreign coins, because banks and exchange offices don't normally change them.",
  },
  {
    q: "Do you tip taxi drivers in Morocco?",
    a: "It isn't expected. Most people round up the fare or leave the small change.",
  },
  {
    q: "Is it rude not to tip in Morocco?",
    a: "Not if the service was poor or you didn't ask for it. For good service a small tip is polite, because many people in tourism rely on tips.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Tipping in Morocco: How Much to Tip Drivers, Guides and Hotels"
      date="2026-12-25"
      readTime="5 min read"
      image="/img/cities/marrakech-airport.jpg"
      imageAlt="White patterned entrance of Marrakech Menara airport, where drivers meet arriving travellers"
      faqs={faqs}
      cta={{
        title: "Know the price before you travel",
        sub: "One fixed price per vehicle, with driver, fuel and tolls included. The tip is up to you.",
        routeHref: "/calculator",
        routeLabel: "Check Your Price",
        wa: "Hello! I'd like to book a private driver in Morocco.",
      }}
      related={[
        { href: "/blog/taxi-in-marrakech", img: "/img/cities/grand-taxi.jpg", tag: "Morocco Tips", title: "Taxis in Marrakech: Fair Prices, Meters and Uber", excerpt: "What a ride should cost and how to avoid overpaying.", date: "2026-12-24" },
        { href: "/blog/best-time-to-visit-morocco", img: "/img/cities/merzouga.jpg", tag: "Morocco Tips", title: "Best Time to Visit Morocco in 2027", excerpt: "Weather by month, Ramadan dates and when to see the desert.", date: "2026-12-25" },
        { href: "/blog/is-morocco-safe", img: "/img/cities/marrakech.jpg", tag: "Morocco Tips", title: "Is Morocco Safe to Visit?", excerpt: "Official advice, common scams and practical tips.", date: "2026-12-24" },
      ]}
    >
      <p>
        {"Tipping in Morocco confuses many visitors. Nobody tells you the rules, someone always seems to be waiting, and the advice online ranges from nothing to 20%. In practice it is simple: tips are small, in cash, and given for good service."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"tipping is never compulsory, but it is appreciated. Give 5 to 10% in restaurants, 100 to 200 MAD for a driver who spends the whole day with you, and small notes of 10 or 20 MAD for help with bags. A hundred dirhams is about 9 euros."}
      </p>

      <h2>{"How much to tip in Morocco"}</h2>
      <p>
        {"There is no official list. We compared several travel guides in December 2026, including "}
        <a href="https://www.intrepidtravel.com/us/morocco/tipping-in-morocco" target="_blank" rel="noopener">{"Intrepid"}</a>
        {" and "}
        <a href="https://tasteofmaroc.com/tipping-in-morocco/" target="_blank" rel="noopener">{"Taste of Maroc"}</a>
        {", and these are the usual amounts:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Who"}</th>
              <th style={cell}>{"Usual tip"}</th>
            </tr>
          </thead>
          <tbody>
            {TIPS.map(([who, amount], i) => (
              <tr key={who} style={i < TIPS.length - 1 ? { borderBottom: "1px solid var(--rule)" } : undefined}>
                <td style={cell}>{who}</td>
                <td style={cell}>{amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>{"Give more for a large group or a long day, and less, or nothing, if you weren't happy."}</p>

      <h2>{"Tipping a private driver"}</h2>
      <p>
        {"We are a transfer company, so here is the honest version: you don't have to tip our drivers. The price you agreed is the price you pay. A tip is a thank-you for something extra, such as patience with a delayed flight, help with heavy bags, or a good stop you would never have found."}
      </p>
      <ul>
        <li>{"Tip for the car, not per person. A family of five gives one tip."}</li>
        <li>{"Give it at the end, straight to the driver, in cash."}</li>
        <li>{"On a tour of several days, give one amount on the last day instead of a little every evening."}</li>
      </ul>
      <p>
        {"Two examples. For an airport transfer to your riad, 20 to 50 MAD is plenty. For three days to the Sahara and back, 300 to 600 MAD in total for the group is a warm thank-you."}
      </p>

      <h2>{"Drivers and guides are two different tips"}</h2>
      <p>
        {"Your driver takes you from place to place. A licensed guide walks you through the medina or a monument. If you have both, tip them separately. Before you book, ask whether the guide's fee is already paid, so you know which part is the tip."}
      </p>

      <h2>{"Restaurants, cafés and hotels"}</h2>
      <ul>
        <li>{"Check the bill first. Some restaurants for visitors already add a service charge, and then you only need to leave the small change."}</li>
        <li>{"If you pay by card, leave the tip in cash. The card machine often has no option for it."}</li>
        <li>{"In a small riad, ask if there is a shared tip box. It is a fair way to thank the cook and the cleaners you never see."}</li>
      </ul>

      <h2>{"Euros or dirhams?"}</h2>
      <p>
        {"Dirhams, if you can. Euro, pound and dollar notes are accepted, but foreign coins are a problem because banks don't normally exchange them. Ask for small notes when you change money, and keep a few 10 and 20 MAD notes in a separate pocket."}
      </p>

      <h2>{"When you don't need to tip"}</h2>
      <ul>
        <li>{"Someone you didn't ask gives you directions, then wants money. Say \"la, shukran\" (no, thank you) and walk on."}</li>
        <li>{"A person grabs your suitcase before you agree. If you want help, set the price first."}</li>
        <li>{"The service was bad, or the price changed at the end."}</li>
        <li>{"A shared grand taxi. You pay for your seat, and that's all."}</li>
      </ul>
      <p>
        {"Performers and henna artists in Jemaa el-Fna are different: a photo or a drawing isn't free there. Ask the price before you take out your phone. For the common tricks to watch for, see "}
        <Link href="/blog/is-morocco-safe">{"is Morocco safe to visit"}</Link>
        {"."}
      </p>

      <h2>{"How to give a tip politely"}</h2>
      <p>
        {"Fold the note, give it with your right hand and say \"shukran\" (thank you). No speech needed. If someone refuses at first, offer it once more, and then respect the answer."}
      </p>
    </GuidePost>
  );
}
