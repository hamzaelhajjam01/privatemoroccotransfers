import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";
import routeData from "@/content/route-prices.json";

type RoutePrice = {
  slug: string;
  distance: string;
  duration: string;
  price_sedan: number;
  price_van: number;
  price_minibus: number;
};

const routes = routeData as RoutePrice[];
const find = (slug: string) => {
  const r = routes.find((x) => x.slug === slug);
  if (!r) throw new Error(`Missing route price: ${slug}`);
  return r;
};

const fesMerzouga = find("fes-to-merzouga");
const fesMarrakech = find("fes-to-marrakech");
const fesAirport = find("fes-airport-to-fes");
const marrakechMerzouga = find("marrakech-to-merzouga");

const mad = (eur: number) => (eur * 11).toLocaleString("en-US");

/** 3–4 day Fes → Azrou → Merzouga → Todra → Marrakech desert circuit per vehicle, matching /multi-day-tours. */
const desertTourEur = 670;
const desertTourMad = mad(desertTourEur);

const cell = { padding: "12px 8px" } as const;

export const title = "Fes to Merzouga & Sahara Desert: Private Driver Guide (2027) | Private Morocco Transfers";
export const description = `Fes to Merzouga (460 km, ~7h via Ifrane, Azrou & Ziz Valley): €${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD) sedan, €${fesMerzouga.price_van} van, €${fesMerzouga.price_minibus} minibus per vehicle.`;

export const faqs: GuideFaq[] = [
  {
    q: "How much does a private driver from Fes to Merzouga cost?",
    a: `A one-way private transfer from Fes to Merzouga (460 km, ~7 hours) costs €${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD) per comfort sedan (1–4 passengers), €${fesMerzouga.price_van} (${mad(fesMerzouga.price_van)} MAD) per van (5–7 passengers), and €${fesMerzouga.price_minibus} (${mad(fesMerzouga.price_minibus)} MAD) per minibus (8–12 passengers). Fuel, driver, luggage and flexible photo stops are included.`,
  },
  {
    q: "How long is the drive from Fes to Merzouga?",
    a: "The drive is roughly 460 km along the N13 route via Ifrane, Azrou, Midelt, the Ziz Valley and Erfoud. Without long breaks it takes about 7 hours; with a stop in the Azrou cedar forest, lunch in Midelt and viewpoints over the Ziz Oasis, plan 8 to 8.5 hours door to door.",
  },
  {
    q: "Is it better to go to Merzouga from Fes or Marrakech?",
    a: `Fes is closer and faster: 460 km (~7 hours) versus 560 km (~8.5 to 9 hours) from Marrakech over the High Atlas. Many travellers turn the crossing into a 3- or 4-day one-way desert tour from Fes to Marrakech (from €${desertTourEur} / ${desertTourMad} MAD per vehicle), entering via the Middle Atlas and leaving through Todra Gorge, Dades and Aït Benhaddou.`,
  },
  {
    q: "Is there a train or direct bus from Fes to Merzouga?",
    a: "There is no train to Merzouga—Morocco's eastern rail line ends before the Atlas. Supratours runs an overnight coach from Fes to Merzouga (around 10 to 11 hours), arriving early in the morning. Shared grand taxis require changing at Midelt, Errachidia or Rissani.",
  },
  {
    q: "What stops are on the road from Fes to Merzouga?",
    a: "Key highlights along the N13 include Ifrane (the chalet-style mountain town), the Cèdre Gouraud cedar forest near Azrou (home to wild Barbary macaques), the Zad Pass (2,178 m), Midelt for lunch, the panoramic Ziz Valley palm gorge, and Erfoud's fossil workshops before reaching the Erg Chebbi dunes.",
  },
  {
    q: "Where does a private driver pick up in Fes and drop off in Merzouga?",
    a: "Because the Fes el-Bali medina is car-free, your driver meets you at the closest vehicle gate to your riad (such as Bab Boujloud, R'cif or Batha) or any Ville Nouvelle hotel. In Merzouga, your driver drops you directly at your desert hotel or at the dune-edge meeting point where your Sahara camp's camels or 4x4 collect you.",
  },
  {
    q: "Do I pay a deposit for a Fes to Merzouga transfer?",
    a: "No deposit is required for bookings under €500 (5,500 MAD), including all one-way Fes to Merzouga transfers: you pay the driver on the day in EUR or MAD cash or via a secure card link, with free cancellation up to 24 hours ahead. Multi-day tours of €500 or more take a 30% deposit to confirm.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Route Guides"
      h1="Fes to Merzouga & Sahara Desert: Private Driver Guide (2027)"
      date="2026-12-28"
      readTime="8 min read"
      image="/img/cities/merzouga.jpg"
      imageAlt="Golden Erg Chebbi sand dunes in Merzouga at sunset, the Sahara destination reached via the Middle Atlas and Ziz Valley from Fes"
      faqs={faqs}
      cta={{
        title: "Book your Fes to Merzouga private transfer",
        sub: `Fixed per-vehicle rate from €${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD) — zero deposit under €500, no forced stops.`,
        routeHref: "/transfers/fes-to-merzouga",
        routeLabel: "View Fes–Merzouga Route",
        wa: "Hello! I'd like to book a private transfer from Fes to Merzouga (Sahara).",
      }}
      related={[
        { href: "/blog/sahara-merzouga", img: "/img/cities/merzouga.jpg", tag: "Route Guides", title: "Marrakech to Merzouga: Route, Stops and Prices", excerpt: "Comparing the High Atlas route via Dades and Todra to Erg Chebbi.", date: "2026-10-15" },
        { href: "/blog/fes-tanneries-guide", img: "/img/cities/fes-tanneries.jpg", tag: "Morocco Tips", title: "Fes Tanneries Guide: Visiting Chouara Tannery", excerpt: "How to see Fes el-Bali without touts, plus Volubilis and Middle Atlas trips.", date: "2026-11-06" },
        { href: "/blog/morocco-itinerary-private-driver", img: "/img/cities/ouarzazate.jpg", tag: "Route Guides", title: "7-Day & 10-Day Morocco Itinerary with a Private Driver", excerpt: "Open-jaw Marrakech, Sahara, Fes and Chefchaouen routes with 2027 prices.", date: "2026-12-14" },
      ]}
    >
      <p>
        {"Heading south from Morocco's cultural capital to the dunes of Erg Chebbi is one of the most dramatic single-day drives in North Africa. In seven hours on the N13, you climb from medieval Fes through Alpine-looking cedar forests in the Middle Atlas, cross high steppe plateaus around Midelt, descend into the vast palm canyon of the Ziz Valley, and arrive at the golden sand sea of Merzouga in time for sunset."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {`Fes to Merzouga is 460 km (~7 hours driving). A one-way private transfer with flexible scenic stops costs `}
        <strong>{`€${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD) per sedan`}</strong>
        {` (1–4 passengers), `}
        <strong>{`€${fesMerzouga.price_van} (${mad(fesMerzouga.price_van)} MAD) per van`}</strong>
        {` (5–7), or `}
        <strong>{`€${fesMerzouga.price_minibus} (${mad(fesMerzouga.price_minibus)} MAD) per minibus`}</strong>
        {` (8–12)—fuel, luggage, free child seats and our No-Detour Guarantee included, with zero deposit under €500.`}
      </p>

      <h2>{"2027 Fes to Merzouga prices & transport options"}</h2>
      <p>
        {"There is no railway to Merzouga or the Tafilalet oasis. Here is how every practical way to travel from Fes to the Sahara compares:"}
      </p>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Option"}</th>
              <th style={cell}>{"Travel Time"}</th>
              <th style={cell}>{"Cost"}</th>
              <th style={cell}>{"Stops & Comfort"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/fes-to-merzouga">{"Private Transfer (Sedan, 1–4 pax)"}</Link>
              </td>
              <td style={cell}>{"~7h (+ scenic stops)"}</td>
              <td style={cell}>{`€${fesMerzouga.price_sedan} (${mad(fesMerzouga.price_sedan)} MAD) / vehicle`}</td>
              <td style={cell}>{"Door-to-door from Fes gate; Azrou & Ziz stops"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/transfers/fes-to-merzouga">{"Private Van (5–7) / Minibus (8–12)"}</Link>
              </td>
              <td style={cell}>{"~7h (+ scenic stops)"}</td>
              <td style={cell}>{`€${fesMerzouga.price_van} (${mad(fesMerzouga.price_van)} MAD) / €${fesMerzouga.price_minibus}`}</td>
              <td style={cell}>{"Roomy luggage bay, A/C, free child seats"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>
                <Link href="/multi-day-tours/fes-to-marrakech-desert-tour">{"3–4 Day Fes → Sahara → Marrakech"}</Link>
              </td>
              <td style={cell}>{"3 or 4 days"}</td>
              <td style={cell}>{`From €${desertTourEur} (${desertTourMad} MAD) / vehicle`}</td>
              <td style={cell}>{"Same driver & driver board included; ends in Marrakech"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Supratours Overnight Coach"}</td>
              <td style={cell}>{"~10–11h (night)"}</td>
              <td style={cell}>{"~250–300 MAD / seat"}</td>
              <td style={cell}>{"Leaves ~8:30 pm, arrives dawn; misses all scenery"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Shared Grand Taxis"}</td>
              <td style={cell}>{"9–11h (with changes)"}</td>
              <td style={cell}>{"~250–350 MAD / seat"}</td>
              <td style={cell}>{"Change in Midelt / Errachidia / Rissani; cramped"}</td>
            </tr>
            <tr>
              <td style={cell}>
                <Link href="/blog/rent-a-car-in-morocco">{"Self-Drive Rental Car"}</Link>
              </td>
              <td style={cell}>{"~7–8h"}</td>
              <td style={cell}>{"Car + fuel + one-way drop fee"}</td>
              <td style={cell}>{"Steep one-way drop fees if returning in Marrakech"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Returning north to Fes afterwards? Our "}
        <Link href="/transfers/merzouga-to-fes">{`Merzouga to Fes transfer (€${fesMerzouga.price_sedan} / ${mad(fesMerzouga.price_sedan)} MAD)`}</Link>
        {" carries a 5% return-leg discount when you book both ways, and "}
        <Link href="/transfers/fes-airport-to-fes">{`Fes-Saïss Airport (FEZ) pickups start at €${fesAirport.price_sedan} (${mad(fesAirport.price_sedan)} MAD)`}</Link>
        {" (see our "}
        <Link href="/blog/fes-airport-transfer">{"Fes Airport transfer guide"}</Link>
        {")."}
      </p>

      <h2>{"The N13 route: Fes to Merzouga stop by stop"}</h2>
      <p>
        {"Unlike the winding Tizi n'Tichka mountain pass out of Marrakech, the road from Fes to Merzouga is mostly wide, well-paved highway and valley road—making it noticeably smoother if anyone in your group gets carsick. Leaving Fes by 08:00 am puts you at the dunes around 04:00 pm, well ahead of sunset:"}
      </p>
      <ul>
        <li>
          <strong>{"Ifrane (65 km · ~1h15): "}</strong>
          {"Known as Morocco's \"Little Switzerland\" at 1,665 metres, Ifrane surprises first-time visitors with sloped red roofs, cedar parks and a stone lion sculpture—a clean coffee stop before climbing higher."}
        </li>
        <li>
          <strong>{"Azrou Cedar Forest (85 km · ~1h40): "}</strong>
          {"South of Ifrane, the N13 enters ancient Atlas cedar woods where wild Barbary macaques live near the Cèdre Gouraud clearing. Your driver can pause 20 minutes so you can stretch your legs and spot them."}
        </li>
        <li>
          <strong>{"Zad Pass & Midelt (205 km · ~3h30): "}</strong>
          {"After crossing Col du Zad (2,178 m), the landscape opens onto high ochre plains ringed by Mount Ayachi. Midelt is the natural halfway lunch stop, famous for apple orchards and riverside cafés."}
        </li>
        <li>
          <strong>{"Ziz Gorge & Ziz Oasis (335 km · ~5h15): "}</strong>
          {"South of Rich and the Legionnaire's Tunnel, the desert suddenly begins: a ribbon of hundreds of thousands of date palms winds along the Ziz River canyon below red cliffs—one of Morocco's best roadside panoramas."}
        </li>
        <li>
          <strong>{"Erfoud & Rissani to Merzouga (420–460 km · ~6h30–7h): "}</strong>
          {"Erfoud is known for polished black fossil marble and dates, while Rissani marks the old Saharan caravan gateway. From there, a straight flat road runs beside the rising orange wall of Erg Chebbi into Merzouga."}
        </li>
      </ul>

      <h2>{"One-way transfer vs. Fes to Marrakech via the Sahara"}</h2>
      <p>
        {"Many travellers ask whether to go back to Fes after Merzouga or continue west to Marrakech. Comparing the numbers helps you choose:"}
      </p>
      <ul>
        <li>
          <strong>{"One-way Fes to Merzouga + return to Fes: "}</strong>
          {`Best if you fly out of Fes (FEZ) or head north to Chefchaouen next. You pay €${fesMerzouga.price_sedan} each way (with 5% off the return leg when booked together).`}
        </li>
        <li>
          <strong>{"Fes → Merzouga → Marrakech (3 or 4 days): "}</strong>
          {`The classic open-jaw crossing: you enter the desert from Fes via Azrou and the Ziz Valley, sleep in an Erg Chebbi camp, then drive west through Todra Gorge, Dades Valley, Ouarzazate and Aït Benhaddou into Marrakech. Our `}
          <Link href="/multi-day-tours/fes-to-marrakech-desert-tour">{`3–4 day Fes to Marrakech desert tour starts at €${desertTourEur} (${desertTourMad} MAD)`}</Link>
          {" per vehicle with the same driver and driver accommodation included."}
        </li>
        <li>
          <strong>{"Skipping the Sahara and going direct? "}</strong>
          {"Compare our "}
          <Link href="/transfers/fes-to-marrakech">{`direct Fes to Marrakech transfer (€${fesMarrakech.price_sedan} / ${mad(fesMarrakech.price_sedan)} MAD)`}</Link>
          {" or our "}
          <Link href="/blog/sahara-merzouga">{`Marrakech to Merzouga guide (€${marrakechMerzouga.price_sedan} / ${mad(marrakechMerzouga.price_sedan)} MAD)`}</Link>
          {" if you prefer starting from the south."}
        </li>
      </ul>

      <h2>{"Pickup in Fes & arrival at your Merzouga camp"}</h2>
      <p>
        {"Cars cannot enter the narrow pedestrian alleys of Fes el-Bali. Share your riad name when you book and we coordinate pickup at the closest accessible gate—typically Bab Boujloud, R'cif, Batha or Ain Azliten—so you only walk a few minutes (or your riad sends a porter). Hotels in Ville Nouvelle are picked up straight at reception."}
      </p>
      <p>
        {"At the Sahara end, the road to Merzouga is paved all the way to the village and dune-edge hotels. If you stay inside the Erg Chebbi dunes at a desert camp, your driver takes you to your camp's designated meeting point where their camels or 4x4 shuttle transfer you across the sand."}
      </p>

      <h2>{"Best season & practical tips for the Fes–Sahara drive"}</h2>
      <ul>
        <li>
          <strong>{"Spring (March–May) & Autumn (September–November): "}</strong>
          {"Warm desert afternoons (22–30°C) and clear skies over both the Middle Atlas and Erg Chebbi."}
        </li>
        <li>
          <strong>{"Winter (December–February): "}</strong>
          {"Crisp sunshine in Merzouga by day, cold desert nights near freezing, and occasional snow around Ifrane and the Zad Pass—having an experienced local driver eliminates stress on high-altitude stretches."}
        </li>
        <li>
          <strong>{"Summer (June–August): "}</strong>
          {"Desert temperatures frequently exceed 40°C midday, so an air-conditioned private vehicle and an early 07:30–08:00 am departure from Fes make a huge difference."}
        </li>
        <li>
          <strong>{"No-Detour Guarantee: "}</strong>
          {"Unlike budget group shuttles that stop at commission carpet or fossil warehouses, Private Morocco Transfers puts our No-Detour Guarantee in writing—we only stop where you ask, or the ride is free."}
        </li>
      </ul>
    </GuidePost>
  );
}
