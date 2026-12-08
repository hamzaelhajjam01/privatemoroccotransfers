import Link from "next/link";
import HomeRentalScroller from "./HomeRentalScroller";
import {
  RENTAL_CARS,
  RENTAL_DELIVERY_OUTSIDE_MAD,
  RENTAL_MIN_DAYS,
  type RentalCar,
} from "@/content/rental-cars";

const MAD_PER_EUR = 11;

const FEATURED_IDS = [
  "dacia-sandero-stepway",
  "renault-clio-5-blue",
  "renault-kardian-silver",
  "renault-clio-6",
  "dacia-duster-black",
  "kia-sportage-silver",
] as const;

export const FEATURED_RENTAL_CARS: RentalCar[] = FEATURED_IDS.map((id) =>
  RENTAL_CARS.find((car) => car.id === id)
).filter((car): car is RentalCar => Boolean(car));

const fmtMad = (n: number) => n.toLocaleString("en-US");
const prices = RENTAL_CARS.map((c) => c.priceEur);
const fromPrice = Math.min(...prices);
const deliveryEur = Math.round(RENTAL_DELIVERY_OUTSIDE_MAD / MAD_PER_EUR / 5) * 5;

/** Featured self-drive car rental showcase for the English homepage with SEO/GEO facts. */
export default function HomeCarRental() {
  return (
    <section
      id="car-rental"
      className="section"
      style={{ borderTop: "1px solid var(--rule)" }}
      aria-labelledby="home-car-rental-heading"
    >
      <div className="wrap">
        <div className="head">
          <div>
            <span className="label">{"(03) Self-drive car rental"}</span>
            <h2 id="home-car-rental-heading" className="huge mt-16">
              {"Rent a car in Morocco"}
            </h2>
          </div>
          <p className="statement">
            {`Self-drive car rental in Marrakech and across Morocco from €${fromPrice} per day (≈ ${fmtMad(fromPrice * MAD_PER_EUR)} MAD) — full insurance, unlimited kilometres, and free delivery to Marrakech Airport (RAK), your hotel, or riad.`}
          </p>
        </div>

        <HomeRentalScroller
          cars={[...RENTAL_CARS].sort((a, c) => a.priceEur - c.priceEur)}
          minDays={RENTAL_MIN_DAYS}
          deliveryOutsideMad={RENTAL_DELIVERY_OUTSIDE_MAD}
          madPerEur={MAD_PER_EUR}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
            marginTop: "40px",
            paddingTop: "28px",
            borderTop: "1px solid var(--rule)",
          }}
        >
          <div>
            <h3 className="h3">{"Airport & hotel delivery"}</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px", lineHeight: 1.55 }}>
              {`Free delivery anywhere in Marrakech and at Marrakech Airport (RAK). Nationwide delivery to Casablanca, Agadir, Essaouira, or Rabat is ${fmtMad(RENTAL_DELIVERY_OUTSIDE_MAD)} MAD (about €${deliveryEur}).`}
            </p>
          </div>
          <div>
            <h3 className="h3">{"Flexible deposit & licences"}</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px", lineHeight: 1.55 }}>
              {"Refundable security deposit by credit card hold or cash, confirmed with you on WhatsApp when you book. Foreign driving licences are welcome."}
            </p>
          </div>
          <div>
            <h3 className="h3">{"Self-drive or private driver?"}</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px", lineHeight: 1.55 }}>
              {"Drive yourself on the Atlantic coast, or combine a "}
              <Link href="/airport-transfers" style={{ textDecoration: "underline" }}>
                {"private airport pickup"}
              </Link>
              {" with a "}
              <Link href="/private-driver" style={{ textDecoration: "underline" }}>
                {"dedicated chauffeur"}
              </Link>
              {" for mountain and desert roads."}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "36px" }}>
          <Link href="/car-rental" className="btn btn-gold">
            {`View All ${RENTAL_CARS.length} Rental Cars & Prices →`}
          </Link>
          <Link href="/blog/rent-a-car-in-morocco" className="btn btn-outline">
            {"Rent a Car vs. Private Driver Guide"}
          </Link>
        </div>
      </div>
    </section>
  );
}
