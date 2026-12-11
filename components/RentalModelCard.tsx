"use client";

import { useState } from "react";

/** One colour of a rental model. `wa` and `rental` feed the booking pop-up (see SiteScripts). */
export type RentalVariant = {
  id: string;
  colourLabel: string;
  swatch: string;
  img: string;
  alt: string;
  wa: string;
  rental: string;
};

type Props = {
  title: string;
  badge: string;
  tags: string[];
  includes: string[];
  fromWord: string;
  price: string;
  perDayLine: string;
  weekLine: string;
  bookLabel: string;
  colourLabel: string;
  variants: RentalVariant[];
};

/** A rental car model card; colours are picked with swatches instead of separate cards. */
export default function RentalModelCard({
  title,
  badge,
  tags,
  includes,
  fromWord,
  price,
  perDayLine,
  weekLine,
  bookLabel,
  colourLabel,
  variants,
}: Props) {
  const [i, setI] = useState(0);
  const v = variants[i] ?? variants[0];

  return (
    <div className="listing-card">
      <div className="listing-img" style={{ aspectRatio: "3 / 2", backgroundColor: "#141414", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={v.id}
          src={v.img}
          alt={v.alt}
          width={900}
          height={600}
          loading="lazy"
          decoding="async"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <span className="listing-badge" style={{ zIndex: 1 }}>{badge}</span>
      </div>
      <div className="listing-body">
        <h3 className="listing-title">{title}</h3>
        <div className="listing-features">
          {tags.map((t) => (
            <span className="feature-tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="rent-colours" role="radiogroup" aria-label={colourLabel}>
          <span className="rent-colours-label">
            {colourLabel}: <strong>{v.colourLabel}</strong>
          </span>
          {variants.length > 1 && (
            <span className="rent-swatches">
              {variants.map((x, idx) => (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={idx === i}
                  aria-label={x.colourLabel}
                  title={x.colourLabel}
                  className={`rent-swatch${idx === i ? " on" : ""}`}
                  style={{ background: x.swatch }}
                  onClick={() => setI(idx)}
                />
              ))}
            </span>
          )}
        </div>
        <ul className="listing-includes">
          {includes.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="listing-footer">
          <div>
            <div className="listing-price-from">{fromWord}</div>
            <div className="listing-price-amount">{price}</div>
            <div className="listing-price-unit">{perDayLine}</div>
            <div className="listing-price-unit">{weekLine}</div>
          </div>
          <button className="btn btn-black" data-wa={v.wa} data-rental={v.rental}>
            {bookLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
