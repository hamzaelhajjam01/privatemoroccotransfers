"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RentalCar, RentalCategory } from "@/content/rental-cars";

type Cat = "All" | RentalCategory;

const TABS: { key: Cat; label: string }[] = [
  { key: "All", label: "All cars" },
  { key: "Economy", label: "Economy" },
  { key: "Compact", label: "Compact" },
  { key: "SUV", label: "SUV" },
  { key: "Large SUV", label: "Large SUV" },
];

const fmtMad = (n: number) => n.toLocaleString("en-US");

/**
 * Homepage rental cars: category tabs over one horizontally scrollable row.
 * Every car is in the HTML (filtered with `hidden`), so search engines see them all.
 */
export default function HomeRentalScroller({
  cars,
  minDays,
  deliveryOutsideMad,
  madPerEur,
}: {
  cars: RentalCar[];
  minDays: number;
  deliveryOutsideMad: number;
  madPerEur: number;
}) {
  const [cat, setCat] = useState<Cat>("All");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const rowRef = useRef<HTMLDivElement>(null);

  const update = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const x = Math.abs(el.scrollLeft);
    setCanPrev(x > 4);
    setCanNext(x < max - 4);
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [cat, update]);

  const step = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".listing-card:not([hidden])");
    const w = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  const count = (c: Cat) => (c === "All" ? cars.length : cars.filter((x) => x.category === c).length);

  return (
    <div className="rent-scroll">
      <div className="rent-scroll-bar">
        <div className="rent-tabs" role="tablist" aria-label="Car categories">
          {TABS.filter((t) => count(t.key) > 0).map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={cat === t.key}
              className={cat === t.key ? "on" : ""}
              onClick={() => setCat(t.key)}
            >
              {t.label}
              <span className="rent-tab-n">{count(t.key)}</span>
            </button>
          ))}
        </div>
        <div className="rent-arrows">
          <button type="button" aria-label="Previous cars" disabled={!canPrev} onClick={() => step(-1)}>
            {"←"}
          </button>
          <button type="button" aria-label="Next cars" disabled={!canNext} onClick={() => step(1)}>
            {"→"}
          </button>
        </div>
      </div>

      <div className="rent-row" ref={rowRef}>
        {cars.map((car) => (
          <article className="listing-card" key={car.id} hidden={cat !== "All" && car.category !== cat}>
            <div className="listing-img" style={{ aspectRatio: "3 / 2", backgroundColor: "#141414", overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={car.img}
                alt={`${car.model} (${car.colour}) self-drive rental car in Marrakech, Morocco`}
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span className="listing-badge" style={{ zIndex: 1 }}>{car.category}</span>
              <span className="listing-fixed-badge" style={{ zIndex: 1 }}>{"Full insurance"}</span>
            </div>
            <div className="listing-body">
              <h3 className="listing-title">{`${car.model} · ${car.colour}`}</h3>
              <div className="listing-features">
                <span className="feature-tag">{`${car.seats} seats`}</span>
                <span className="feature-tag">{"Unlimited km"}</span>
                <span className="feature-tag">{`Min. ${minDays} days`}</span>
              </div>
              <ul className="listing-includes">
                <li>{"Full insurance included"}</li>
                <li>{"Free Marrakech & RAK Airport delivery"}</li>
                <li>{"Foreign driving licences accepted"}</li>
              </ul>
              <div className="listing-footer">
                <div>
                  <div className="listing-price-from">{"From"}</div>
                  <div className="listing-price-amount">{`€${car.priceEur} (${fmtMad(car.priceEur * madPerEur)} MAD)`}</div>
                  <div className="listing-price-unit">{`per day · ${minDays} days: €${car.priceEur * minDays}`}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-black"
                  data-wa={`Hello! I'd like to rent the ${car.model} (${car.colour}, €${car.priceEur}/day). My dates are: ... Pickup place: ...`}
                  data-rental={JSON.stringify({
                    model: car.model,
                    colour: car.colour,
                    priceEur: car.priceEur,
                    minDays,
                    deliveryOutsideMad,
                  })}
                >
                  {"Book"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
