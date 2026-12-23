"use client";

/**
 * Homepage "Routes and prices": plain links to about 40 transfer pages, grouped
 * by where the trip starts, so visitors and search engines can reach them directly.
 * - Prices come from content/route-prices.json and follow the header currency switcher.
 * - Every link is in the HTML. On phones, all groups but the first start closed.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import routeData from "@/content/route-prices.json";
import { convertPrice, type Currency } from "@/lib/currency";

type Row = { slug: string; from: string; to: string; price_sedan: number };
const BY_SLUG = new Map((routeData as Row[]).map((r) => [r.slug, r]));

const GROUPS: { title: string; slugs: string[] }[] = [
  {
    title: "From Marrakech Airport",
    slugs: [
      "marrakech-airport-to-marrakech",
      "marrakech-airport-to-palmeraie-marrakech",
      "marrakech-airport-to-essaouira",
      "marrakech-airport-to-agafay-desert",
      "marrakech-airport-to-imlil",
      "marrakech-airport-to-agadir",
      "marrakech-airport-to-taghazout",
    ],
  },
  {
    title: "From Marrakech",
    slugs: [
      "marrakech-to-essaouira",
      "marrakech-to-agadir",
      "marrakech-to-casablanca",
      "marrakech-to-casablanca-airport",
      "marrakech-to-fes",
      "marrakech-to-ouarzazate",
      "marrakech-to-merzouga",
    ],
  },
  {
    title: "Atlas Mountains and desert",
    slugs: [
      "marrakech-to-agafay-desert",
      "marrakech-to-ourika-valley",
      "marrakech-to-imlil",
      "marrakech-to-setti-fatma",
      "marrakech-to-oukaimeden-ski-resort",
      "marrakech-to-ouzoud-waterfalls",
      "marrakech-to-ait-ben-haddou",
    ],
  },
  {
    title: "To Marrakech",
    slugs: [
      "essaouira-to-marrakech",
      "essaouira-to-marrakech-airport",
      "agadir-to-marrakech",
      "agadir-airport-to-marrakech",
      "casablanca-to-marrakech",
      "casablanca-airport-to-marrakech",
      "fes-to-marrakech",
    ],
  },
  {
    title: "Essaouira and the coast",
    slugs: [
      "essaouira-airport-esu-to-essaouira",
      "essaouira-to-agadir",
      "essaouira-to-taghazout",
      "agadir-airport-to-taghazout",
      "agadir-airport-to-essaouira",
      "marrakech-to-taghazout",
      "marrakech-to-oualidia",
    ],
  },
  {
    title: "Casablanca, Agadir and Fes",
    slugs: [
      "casablanca-airport-to-casablanca",
      "casablanca-airport-to-essaouira",
      "casablanca-airport-to-fes",
      "casablanca-to-agadir",
      "agadir-airport-to-agadir",
      "fes-airport-to-fes",
      "fes-to-merzouga",
    ],
  },
];

export default function RouteLinks() {
  const [currency, setCurrency] = useState<Currency>("EUR");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      root.current?.querySelectorAll("details").forEach((d, i) => { d.open = i === 0; });
    }
    try {
      const saved = localStorage.getItem("pmt_currency") as Currency | null;
      if (saved) setCurrency(saved);
    } catch {
      // ignore
    }
    const onChange = (e: Event) => {
      const c = (e as CustomEvent<Currency>).detail;
      if (c) setCurrency(c);
    };
    window.addEventListener("pmt_currency_changed", onChange);
    return () => window.removeEventListener("pmt_currency_changed", onChange);
  }, []);

  return (
    <div className="rl-grid" ref={root}>
      {GROUPS.map((g) => (
        <details className="rl-group" key={g.title} open>
          <summary><h3>{g.title}</h3></summary>
          <ul>
            {g.slugs.map((slug) => {
              const r = BY_SLUG.get(slug);
              if (!r) return null;
              const to = slug === "marrakech-airport-to-marrakech" ? "Marrakech Medina" : r.to;
              return (
                <li key={slug}>
                  <Link href={`/transfers/${slug}`} prefetch={false}>
                    <span>{r.from} to {to}</span>
                    <b>{convertPrice(r.price_sedan, currency).formatted}</b>
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </div>
  );
}
