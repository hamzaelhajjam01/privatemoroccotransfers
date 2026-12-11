"use client";

import { useState } from "react";
import Link from "next/link";
import { convertPrice } from "@/lib/currency";
import { openWhatsApp } from "@/lib/site";
import {
  ROUTE_TABLE_COPY,
  useSyncedCurrency,
  type RouteTableRow,
} from "@/lib/route-table-copy";

type Props = {
  rows: RouteTableRow[];
  lang?: string;
  linkPrefix: string;
  getPlaceName: (raw: string) => string;
  initialVisible?: number;
  infoLabel?: string;
  analyticsSource: string;
};

export default function RoutePricingTable({
  rows,
  lang = "en",
  linkPrefix,
  getPlaceName,
  initialVisible,
  infoLabel,
  analyticsSource,
}: Props) {
  const c = ROUTE_TABLE_COPY[lang] || ROUTE_TABLE_COPY.en;
  const currency = useSyncedCurrency();
  const [round, setRound] = useState(false);
  const [all, setAll] = useState(false);

  const hasMoreToggle = typeof initialVisible === "number" && rows.length > initialVisible;
  const shown = hasMoreToggle && !all ? rows.slice(0, initialVisible) : rows;
  const eur = (v: number) => (round ? Math.round(v * 1.95) : v);
  const fmt = (v: number) => convertPrice(eur(v), currency).formatted;

  function book(r: RouteTableRow, tier: 0 | 1 | 2) {
    const price = [r.price_sedan, r.price_van, r.price_minibus][tier];
    const from = getPlaceName(r.from);
    const to = getPlaceName(r.to);
    openWhatsApp(
      c.msg({
        from,
        to,
        veh: c.veh[tier],
        trip: round ? c.roundTrip.toLowerCase() : c.oneWay.toLowerCase(),
        price: `€${eur(price)}`,
      }),
      {
        route: `${from} → ${to}`,
        value: eur(price),
        label: `${analyticsSource} (${round ? "round" : "one way"}, ${c.veh[tier]})`,
      }
    );
  }

  return (
    <div className="rpt">
      <div className="rpt-switch" role="tablist" aria-label={`${c.oneWay} / ${c.roundTrip}`}>
        <button type="button" role="tab" aria-selected={!round} className={!round ? "on" : ""} onClick={() => setRound(false)}>
          {c.oneWay}
        </button>
        <button type="button" role="tab" aria-selected={round} className={round ? "on" : ""} onClick={() => setRound(true)}>
          {c.roundTrip} <span className="rpt-off">{c.returnOff}</span>
        </button>
      </div>
      {round && <p className="rpt-note">{c.roundNote}</p>}
      <p className="rpt-tip">{c.tip}</p>

      <div className="rpt-table" role="table">
        <div className="rpt-row rpt-head" role="row">
          <span role="columnheader">{c.route}</span>
          <span role="columnheader">{c.duration}</span>
          {c.pax.map((p, i) => (
            <span role="columnheader" key={p} className="rpt-num">
              {p}
              <small>({c.veh[i]})</small>
            </span>
          ))}
          <span role="columnheader" aria-hidden="true" />
        </div>

        {shown.map((r) => {
          const from = getPlaceName(r.from);
          const to = getPlaceName(r.to);
          const href = `${linkPrefix}${r.slug}`;
          return (
            <div className="rpt-row" role="row" key={r.slug}>
              <span role="cell" className="rpt-route">
                <span className="rpt-to-line">
                  <Link href={href} className="rpt-to">{to}</Link>
                  {r.slug === "marrakech-to-essaouira" && (
                    <span className="rpt-pop">{c.popular}</span>
                  )}
                </span>
                <span className="rpt-from">
                  {c.from} {from} · {r.distance}
                  {infoLabel && (
                    <>
                      {" · "}
                      <Link href={href} className="rpt-info-link">{infoLabel}</Link>
                    </>
                  )}
                </span>
              </span>
              <span role="cell" className="rpt-dur">{r.duration}</span>
              {([0, 1, 2] as const).map((tier) => (
                <span role="cell" key={tier} className={`rpt-num rpt-p${tier}`}>
                  <button
                    type="button"
                    className="rpt-price"
                    onClick={() => book(r, tier)}
                    aria-label={`${c.book}: ${from} → ${to}, ${c.veh[tier]}, ${fmt([r.price_sedan, r.price_van, r.price_minibus][tier])} ${c.est}`}
                  >
                    <span className="rpt-veh">{c.veh[tier]}</span>
                    {fmt([r.price_sedan, r.price_van, r.price_minibus][tier])}{" "}
                    <small style={{ fontSize: "0.7em", fontWeight: 400 }}>{c.est}</small>
                  </button>
                </span>
              ))}
              <span role="cell" className="rpt-act">
                <button type="button" className="btn btn-black rpt-book" onClick={() => book(r, 0)}>
                  {c.book}
                </button>
              </span>
            </div>
          );
        })}
      </div>

      {hasMoreToggle && (
        <button type="button" className="rpt-more" aria-expanded={all} onClick={() => setAll((a) => !a)}>
          {all ? c.less : c.more(rows.length)}
          <span className={`rpt-more-caret${all ? " up" : ""}`} aria-hidden="true" />
        </button>
      )}

      <div className="rpt-group-note">
        <span>{c.groupLead}</span>{" "}
        <button
          type="button"
          className="rpt-group-link"
          onClick={() =>
            openWhatsApp(c.groupMsg, {
              route: "Group 13+ custom quote",
              value: 0,
              label: "Custom group quote",
            })
          }
        >
          {c.groupCta}
        </button>
      </div>
    </div>
  );
}
