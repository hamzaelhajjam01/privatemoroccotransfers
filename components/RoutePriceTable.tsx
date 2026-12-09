"use client";

/**
 * Homepage "Popular routes" price table.
 * - One Way / Round Trip tabs (round trip = 1.95× one way, i.e. 5% off the return).
 * - Sedan / van / minibus prices from content/route-prices.json (always current).
 * - Follows the header currency switcher (pmt_currency).
 * - "Book" (or tapping a price) opens the booking popup with route, vehicle, trip type and price.
 * - Shows the first rows; "Show all routes" expands the rest.
 */
import { useMemo } from "react";
import routeData from "@/content/route-prices.json";
import type { RouteTableRow } from "@/lib/route-table-copy";
import RoutePricingTable from "./RoutePricingTable";
import { LOCATIONS } from "./widget-locations";

const BY_SLUG = new Map((routeData as RouteTableRow[]).map((r) => [r.slug, r]));

/** Order shown on the homepage; the first VISIBLE rows are open, the rest behind "Show all". */
const SLUGS = [
  "marrakech-airport-to-marrakech",
  "marrakech-airport-to-palmeraie-marrakech",
  "marrakech-to-essaouira",
  "marrakech-airport-to-essaouira",
  "marrakech-to-agadir",
  "casablanca-airport-to-marrakech",
  "marrakech-to-agafay-desert",
  "marrakech-to-imlil",
  "marrakech-to-ourika-valley",
  "marrakech-to-casablanca",
  "marrakech-to-fes",
  "marrakech-to-merzouga",
  "marrakech-to-ouarzazate",
  "marrakech-to-ait-ben-haddou",
  "marrakech-to-ouzoud-waterfalls",
  "marrakech-to-taghazout",
  "marrakech-to-oualidia",
  "marrakech-to-imsouane",
  "marrakech-to-oukaimeden-ski-resort",
  "agadir-airport-to-agadir",
  "agadir-airport-to-taghazout",
  "essaouira-airport-esu-to-essaouira",
  "essaouira-to-agadir",
  "casablanca-airport-to-casablanca",
  "casablanca-airport-to-essaouira",
  "fes-airport-to-fes",
  "fes-to-merzouga",
];
const VISIBLE = 5;

/** Route name in the page language (falls back to the English name from routes.json). */
const NAME = new Map<string, Record<string, string>>();
for (const l of LOCATIONS) for (const r of l.routes) NAME.set(r, l.names as Record<string, string>);
const placeName = (raw: string, lang: string) => {
  const n = NAME.get(raw);
  return (n && (n[lang] || n.en)) || raw;
};

export default function RoutePriceTable({ lang = "en" }: { lang?: string }) {
  const rows = useMemo(() => SLUGS.map((s) => BY_SLUG.get(s)).filter((r): r is RouteTableRow => !!r), []);
  const prefix = lang === "en" ? "" : `/${lang}`;

  return (
    <RoutePricingTable
      rows={rows}
      lang={lang}
      linkPrefix={`${prefix}/transfers/`}
      getPlaceName={(raw) => placeName(raw, lang)}
      initialVisible={VISIBLE}
      analyticsSource="Homepage price table"
    />
  );
}
