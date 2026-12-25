import type { IconName } from "@/lib/icons";
import Icon from "./Icon";

/**
 * "Everything included in your price" block, shown right after the hero on /private-driver,
 * /airport-transfers and the English route pages. Lists only things PMT really includes.
 * `airportFirst` puts the airport strip above the grid (airport page).
 */
const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield-check", title: "No-Detour Guarantee", text: "No shops, no commission stops, or the ride is free." },
  { icon: "coffee", title: "Free drinks and Moroccan cookies", text: "In the car, on every trip." },
  { icon: "baby", title: "Free child seats", text: "As many as you need." },
  { icon: "fuel", title: "Fuel and tolls included", text: "One price per car, driver and luggage too." },
  { icon: "moon", title: "Same price day or night", text: "No extra for early or late trips." },
  { icon: "phone", title: "Driver details the evening before", text: "Name, photo, WhatsApp and plate number." },
  { icon: "calendar", title: "Free cancellation up to 24h", text: "No deposit under €500." },
  { icon: "camera", title: "Free photo and coffee stops", text: "Where you want them." },
];

const AIRPORT: { icon: IconName; text: string }[] = [
  { icon: "clock", text: "Unlimited free waiting, even if your flight is late" },
  { icon: "sim", text: "Free Moroccan SIM card" },
  { icon: "plane", text: "Driver at arrivals with your name sign" },
  { icon: "refresh", text: "Free rebooking if your flight changes" },
];

export default function IncludedPerks({ airportFirst = false }: { airportFirst?: boolean }) {
  const strip = (
    <div className="perks-airport">
      <h3>{"At airport pickups"}</h3>
      <ul>
        {AIRPORT.map((a) => (
          <li key={a.text}><Icon name={a.icon} size={20} />{a.text}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="section perks">
      <div className="container">
        <h2 className="heading-lg">{"Everything included in your price"}</h2>
        <p className="perks-intro">
          {"Other drivers may look cheaper. Here is what you get with us, at no extra cost."}
        </p>
        {airportFirst && strip}
        <ul className="perks-grid">
          {ITEMS.map((p) => (
            <li key={p.title}>
              <Icon name={p.icon} size={24} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        {!airportFirst && strip}
      </div>
    </section>
  );
}
