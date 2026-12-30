import { FES_CHEFCHAOUEN_EUR } from "@/lib/pair-prices";
import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = { slug: string; price_sedan: number };
const routes = routeData as RoutePrice[];
const eur = (slug: string, fallback: number) => routes.find((r) => r.slug === slug)?.price_sedan ?? fallback;
const volubilis = eur("fes-to-meknes-volubilis", 105);
const chefchaouen = eur("fes-to-chefchaouen", FES_CHEFCHAOUEN_EUR);
const merzouga = eur("fes-to-merzouga", 336);
const fesAirport = eur("fes-airport-to-fes", 59);
const marrakech = eur("fes-to-marrakech", 359);

export const title = "Fes Tanneries Guide: Visiting Chouara Tannery (2027) | Private Morocco Transfers";
export const description = "How to visit the Chouara Tannery in Fes in 2027: best terraces and time of day, how the dyeing works, avoiding touts, and day trips from Fes.";

export const faqs: GuideFaq[] = [
  {
    q: "How much does it cost to visit the Chouara Tannery?",
    a: "There is no official ticket. You watch the tannery from the terraces of the leather shops around it. Entry to the terraces is free, but you are expected to look around the shop, and a small tip for the person who shows you the view is customary if you don't buy anything.",
  },
  {
    q: "What is the best time to visit the Fes tanneries?",
    a: "Morning, ideally from about 9 to 11 am. The workers are busy in the vats, the light is better for photos and it's cooler. In summer the smell is stronger in the afternoon heat.",
  },
  {
    q: "Do the Fes tanneries smell bad?",
    a: "Yes, the smell can be strong, especially on hot days, because traditional tanning uses natural materials such as pigeon droppings and lime. Shops hand out sprigs of fresh mint to hold under your nose, which helps a lot.",
  },
  {
    q: "How do I find the Chouara Tannery?",
    a: "It's in the heart of the Fes el-Bali medina, near Place Seffarine and the Rue Chouara. The alleys are confusing, so follow signs to the tanneries, use an offline map, or visit with a licensed guide. Politely ignore people who say the tannery is closed or offer to lead you somewhere else.",
  },
  {
    q: "Should I hire a guide in Fes?",
    a: "For a first visit, a licensed guide is worth it. The Fes medina is one of the largest car-free medieval cities in the world, and a guide saves time, explains what you're seeing and keeps touts away. Ask for an official guide through your riad.",
  },
  {
    q: "What are the best day trips from Fes?",
    a: `Volubilis and Meknes are the classic day trip, about 1h15 away (private transfer from €${volubilis}). The Middle Atlas towns of Ifrane and Azrou are another favourite. Chefchaouen is 3.5 hours away, so it's better as an overnight stop (from €${chefchaouen}).`,
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Fes Tanneries Guide: How to Visit the Chouara Tannery"
      date="2026-11-06"
      readTime="8 min read"
      image="/img/cities/fes-tanneries.jpg"
      imageAlt="The Chouara Tannery in Fes seen from a rooftop terrace, with round stone dye vats and the old medina houses around it"
      faqs={faqs}
      cta={{
        title: "Travelling to or from Fes?",
        sub: `Fes airport pickups from €${fesAirport}, day trips and transfers across Morocco with transparent fixed prices.`,
        routeHref: "/transfers/fes-airport-to-fes",
        routeLabel: "Fes Airport & City Transfers",
        wa: "Hello! I read your Fes tanneries guide and would like to book a transfer from Fes.",
      }}
      related={[
        { href: "/blog/marrakech-to-fes", img: "/img/cities/fes.jpg", tag: "Route Guides", title: "Marrakech to Fes: Train, Bus or Private Driver?", excerpt: "Every way to get to Fes, including the Middle Atlas route.", date: "2026-11-29" },
        { href: "/blog/sahara-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Marrakech to Merzouga: Route, Stops and Prices", excerpt: "Heading to the Sahara from Fes or Marrakech.", date: "2026-10-15" },
        { href: "/blog/getting-around-morocco", img: "/img/cities/al-boraq.jpg", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"Deep inside Fes el-Bali, the medieval medina of Fes and a UNESCO World Heritage site, the Chouara Tannery is one of Morocco's most famous sights: hundreds of round stone vats filled with dyes, where leather has been made by hand in much the same way for centuries. It's spectacular, but it can also be overwhelming, with touts, shop pressure and a strong smell. Here's how to enjoy it."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"you see the Chouara Tannery from the terraces of the surrounding leather shops. There's no ticket; go in the morning, accept the mint sprig for the smell, leave a small tip if you don't buy, and ignore anyone who says the tannery is closed. A licensed guide makes the visit much easier."}
      </p>

      <h2>{"The tanneries of Fes"}</h2>
      <p>{"Fes has three historic tanneries:"}</p>
      <ul>
        <li>
          <strong>{"Chouara: "}</strong>
          {"the largest, oldest and most photographed, next to the Oued Fes river, with its famous honeycomb of dye vats."}
        </li>
        <li>
          <strong>{"Sidi Moussa: "}</strong>
          {"smaller and quieter, with far fewer tour groups."}
        </li>
        <li>
          <strong>{"Ain Azliten: "}</strong>
          {"in the northern part of the medina, also less visited."}
        </li>
      </ul>

      <h2>{"How traditional tanning works"}</h2>
      <ol>
        <li>
          <strong>{"Cleaning and softening: "}</strong>
          {"raw hides are soaked for days in the white vats, in a mixture that traditionally includes lime and pigeon droppings, which loosens the hair and softens the skin. Workers tread the hides by hand and foot."}
        </li>
        <li>
          <strong>{"Dyeing: "}</strong>
          {"the hides then go into the coloured vats. Natural dyes have long been used, such as poppy for red, indigo for blue, saffron for yellow and henna for orange-brown, although some colours today use modern dyes."}
        </li>
        <li>
          <strong>{"Drying and crafting: "}</strong>
          {"the dyed leather dries in the sun on the surrounding roofs before artisans turn it into babouche slippers, bags, poufs and jackets."}
        </li>
      </ol>

      <h2>{"Tips for visiting without stress"}</h2>
      <ul>
        <li>
          <strong>{"Take the mint: "}</strong>
          {"shops hand you a sprig of fresh mint at the door. Hold it under your nose; it really helps."}
        </li>
        <li>
          <strong>{"Viewing is free, buying is not required: "}</strong>
          {"you'll be shown around the shop after the terrace. Say no politely if you don't want anything, and leave a small tip for the view."}
        </li>
        <li>
          <strong>{"Go in the morning: "}</strong>
          {"the vats are busiest, the light is best and it's cooler."}
        </li>
        <li>
          <strong>{"Ignore touts: "}</strong>
          {"anyone who says the tannery is closed, or that there's a special festival today, wants to take you somewhere else. Keep walking towards Rue Chouara."}
        </li>
        <li>
          <strong>{"Check prices in more than one shop "}</strong>
          {"before buying leather, and expect to bargain."}
        </li>
      </ul>

      <h2>{"Getting to Fes"}</h2>
      <p>
        {"The Fes medina is car-free, so taxis and drivers stop at the nearest gate, such as Bab Boujloud. Fes is about 6 to 6.5 hours from Marrakech by road; our "}
        <Link href="/blog/marrakech-to-fes">{"Marrakech to Fes guide"}</Link>
        {` compares the train, coach and a private driver (from €${marrakech}). Flying in? A `}
        <Link href="/transfers/fes-airport-to-fes">{"Fes airport transfer"}</Link>
        {` costs from €${fesAirport}—see our `}
        <Link href="/blog/fes-airport-transfer">{"Fes Airport (FEZ) arrival guide"}</Link>
        {" for Line 16 bus, grand taxi and medina gate drop-off details."}
      </p>

      <h2>{"Day trips and onward journeys from Fes"}</h2>
      <h3>{"Volubilis and Meknes"}</h3>
      <p>
        {"The best-preserved Roman ruins in Morocco, with beautiful mosaics, plus the holy town of Moulay Idriss and the imperial city of Meknes with its monumental Bab Mansour gate. About 80 km from Fes. A "}
        <Link href="/calculator">{"private transfer to Meknes and Volubilis"}</Link>
        {` costs from €${volubilis} one way; ask us for a full-day return price.`}
      </p>
      <h3>{"Ifrane and the Azrou cedar forest"}</h3>
      <p>
        {"A Middle Atlas day out: Ifrane, a mountain town with chalet-style houses, and the cedar forest near Azrou, where Barbary macaques often come close to the road. Ask us for a fixed day-trip price."}
      </p>
      <h3>{"Chefchaouen, the blue city"}</h3>
      <p>
        {"About 200 km and 3.5 hours north through the Rif mountains. It's possible as a long day trip, but most travellers stay a night or two. See our "}
        <Link href="/blog/how-to-get-to-chefchaouen">{"Fes to Chefchaouen transfer guide"}</Link>
        {` (from €${chefchaouen} per vehicle).`}
      </p>
      <h3>{"The Sahara"}</h3>
      <p>
        {"Fes is closer to the Erg Chebbi dunes than Marrakech: about 7 hours via Ifrane, Midelt and the Ziz Valley. A "}
        <Link href="/transfers/fes-to-merzouga">{"Fes to Merzouga transfer"}</Link>
        {` costs from €${merzouga}; read our `}
        <Link href="/blog/fes-to-merzouga">{"Fes to Merzouga Sahara guide"}</Link>
        {" to plan the drive and stops, or cross to the south on our "}
        <Link href="/multi-day-tours/fes-to-marrakech-desert-tour">{"Fes to Marrakech desert tour"}</Link>
        {"."}
      </p>
    </GuidePost>
  );
}
