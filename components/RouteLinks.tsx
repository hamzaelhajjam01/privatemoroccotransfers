"use client";

/**
 * Homepages (all 8 languages): "Routes and prices", plain links to about 40 transfer pages, grouped
 * by where the trip starts, so visitors and search engines can reach them directly.
 * - Prices come from content/route-prices.json and follow the header currency switcher.
 * - Every link is in the HTML. On phones, all groups but the first start closed.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import routeData from "@/content/route-prices.json";
import { convertPrice, type Currency } from "@/lib/currency";
import { LOCATIONS } from "./widget-locations";

type Lang = "en" | "fr" | "es" | "it" | "de" | "ar" | "pt" | "nl";
type Row = { slug: string; from: string; to: string; fromRaw: string; toRaw: string; price_sedan: number };
const BY_SLUG = new Map((routeData as Row[]).map((r) => [r.slug, r]));

/** Place name in the page language, without the airport code ("Aéroport de Marrakech"). */
const NAME = new Map<string, Record<string, string>>();
for (const l of LOCATIONS) for (const n of l.routes) NAME.set(n, l.names as Record<string, string>);
const placeName = (r: Row, end: "from" | "to", lang: Lang) => {
  if (lang === "en") return r[end];
  const n = NAME.get(r[end]) || NAME.get(end === "from" ? r.fromRaw : r.toRaw);
  return ((n && (n[lang] || n.en)) || r[end]).replace(/ \([A-Z]{3}\)$/, "");
};

type Copy = { title: string; sub: string; medina: string; groups: string[] };
const COPY: Record<Lang, Copy> = {
  en: {
    title: "Routes and prices",
    sub: "Fixed price per car for 1–4 passengers, one way. Open a route for van and minibus prices.",
    medina: "Marrakech Medina",
    groups: ["From Marrakech Airport", "From Marrakech", "Atlas Mountains and desert", "To Marrakech", "Essaouira and the coast", "Casablanca, Agadir and Fes"],
  },
  fr: {
    title: "Trajets et tarifs",
    sub: "Prix fixe par voiture pour 1 à 4 passagers, aller simple. Ouvrez un trajet pour voir les prix en van et minibus.",
    medina: "Médina de Marrakech",
    groups: ["Depuis l'aéroport de Marrakech", "Depuis Marrakech", "Atlas et désert", "Vers Marrakech", "Essaouira et la côte", "Casablanca, Agadir et Fès"],
  },
  es: {
    title: "Rutas y precios",
    sub: "Precio fijo por coche para 1 a 4 pasajeros, solo ida. Abra una ruta para ver los precios en van y minibús.",
    medina: "Medina de Marrakech",
    groups: ["Desde el aeropuerto de Marrakech", "Desde Marrakech", "Montañas del Atlas y desierto", "Hacia Marrakech", "Esauira y la costa", "Casablanca, Agadir y Fez"],
  },
  it: {
    title: "Tratte e prezzi",
    sub: "Prezzo fisso per auto da 1 a 4 passeggeri, sola andata. Aprite una tratta per i prezzi di van e minibus.",
    medina: "Medina di Marrakech",
    groups: ["Dall'aeroporto di Marrakech", "Da Marrakech", "Monti dell'Atlante e deserto", "Verso Marrakech", "Essaouira e la costa", "Casablanca, Agadir e Fès"],
  },
  de: {
    title: "Strecken und Preise",
    sub: "Festpreis pro Auto für 1–4 Personen, einfache Fahrt. Preise für Van und Minibus finden Sie auf der Seite der Strecke.",
    medina: "Medina von Marrakesch",
    groups: ["Ab Flughafen Marrakesch", "Ab Marrakesch", "Atlasgebirge und Wüste", "Nach Marrakesch", "Essaouira und die Küste", "Casablanca, Agadir und Fès"],
  },
  ar: {
    title: "الرحلات والأسعار",
    sub: "سعر ثابت للسيارة من راكب إلى 4 ركاب، ذهاب فقط. افتح الرحلة لمعرفة أسعار الفان والميني باص.",
    medina: "مدينة مراكش القديمة",
    groups: ["من مطار مراكش", "من مراكش", "جبال الأطلس والصحراء", "إلى مراكش", "الصويرة والساحل", "الدار البيضاء وأكادير وفاس"],
  },
  pt: {
    title: "Rotas e preços",
    sub: "Preço fixo por carro para 1 a 4 passageiros, só ida. Abra uma rota para ver os preços em van e minibus.",
    medina: "Medina de Marraquexe",
    groups: ["Do aeroporto de Marraquexe", "De Marraquexe", "Montanhas do Atlas e deserto", "Para Marraquexe", "Essaouira e a costa", "Casablanca, Agadir e Fez"],
  },
  nl: {
    title: "Routes en prijzen",
    sub: "Vaste prijs per auto voor 1–4 personen, enkele reis. Open een route voor de prijzen van een van of minibus.",
    medina: "Medina van Marrakech",
    groups: ["Vanaf de luchthaven van Marrakech", "Vanuit Marrakech", "Atlasgebergte en woestijn", "Naar Marrakech", "Essaouira en de kust", "Casablanca, Agadir en Fez"],
  },
};

/** Same order as `groups` in COPY. */
const GROUPS: string[][] = [
  [
    "marrakech-airport-to-marrakech",
    "marrakech-airport-to-palmeraie-marrakech",
    "marrakech-airport-to-essaouira",
    "marrakech-airport-to-agafay-desert",
    "marrakech-airport-to-imlil",
    "marrakech-airport-to-agadir",
    "marrakech-airport-to-taghazout",
  ],
  [
    "marrakech-to-essaouira",
    "marrakech-to-agadir",
    "marrakech-to-casablanca",
    "marrakech-to-casablanca-airport",
    "marrakech-to-fes",
    "marrakech-to-ouarzazate",
    "marrakech-to-merzouga",
  ],
  [
    "marrakech-to-agafay-desert",
    "marrakech-to-ourika-valley",
    "marrakech-to-imlil",
    "marrakech-to-setti-fatma",
    "marrakech-to-oukaimeden-ski-resort",
    "marrakech-to-ouzoud-waterfalls",
    "marrakech-to-ait-ben-haddou",
  ],
  [
    "essaouira-to-marrakech",
    "essaouira-to-marrakech-airport",
    "agadir-to-marrakech",
    "agadir-airport-to-marrakech",
    "casablanca-to-marrakech",
    "casablanca-airport-to-marrakech",
    "fes-to-marrakech",
  ],
  [
    "essaouira-airport-esu-to-essaouira",
    "essaouira-to-agadir",
    "essaouira-to-taghazout",
    "agadir-airport-to-taghazout",
    "agadir-airport-to-essaouira",
    "marrakech-to-taghazout",
    "marrakech-to-oualidia",
  ],
  [
    "casablanca-airport-to-casablanca",
    "casablanca-airport-to-essaouira",
    "casablanca-airport-to-fes",
    "casablanca-to-agadir",
    "agadir-airport-to-agadir",
    "fes-airport-to-fes",
    "fes-to-merzouga",
  ],
];

export default function RouteLinks({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];
  const prefix = lang === "en" ? "" : `/${lang}`;
  const sep = lang === "en" ? "to" : lang === "ar" ? "←" : "→";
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
    <>
      <div className="rl-head">
        <h2 className="heading-lg">{t.title}</h2>
        <p>{t.sub}</p>
      </div>
      <div className="rl-grid" ref={root}>
        {GROUPS.map((slugs, i) => (
          <details className="rl-group" key={t.groups[i]} open>
            <summary><h3>{t.groups[i]}</h3></summary>
            <ul>
              {slugs.map((slug) => {
                const r = BY_SLUG.get(slug);
                if (!r) return null;
                const to = slug === "marrakech-airport-to-marrakech" ? t.medina : placeName(r, "to", lang);
                return (
                  <li key={slug}>
                    <Link href={`${prefix}/transfers/${slug}`} prefetch={false}>
                      <span>{placeName(r, "from", lang)} {sep} {to}</span>
                      <b>{convertPrice(r.price_sedan, currency).formatted}</b>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
