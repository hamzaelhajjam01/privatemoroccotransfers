"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { convertPrice } from "@/lib/currency";
import { openWhatsApp } from "@/lib/site";
import { useSyncedCurrency } from "@/lib/route-table-copy";
import {
  getInitialRouteSelection,
  ROUTE_SELECTION_EVENT,
  type RouteSelection,
} from "@/lib/route-selection";

type Props = {
  lang?: string;
  from: string;
  to: string;
  priceSedan: number;
  title: string;
  body: string;
  waLabel: string;
  allRoutesLabel: string;
  allRoutesHref: string;
};

const RET_LABEL: Record<string, string> = {
  en: "Round trip (−5%)",
  fr: "Aller-retour (−5 %)",
  es: "Ida y vuelta (−5%)",
  it: "Andata e ritorno (−5%)",
  de: "Hin & zurück (−5%)",
  ar: "ذهاب وعودة (−5%)",
  pt: "Ida e volta (−5%)",
  nl: "Retourrit (−5%)",
};

export default function RouteBottomCta({
  lang = "en",
  from,
  to,
  priceSedan,
  title,
  body,
  waLabel,
  allRoutesLabel,
  allRoutesHref,
}: Props) {
  const [sel, setSel] = useState<RouteSelection | null>(null);
  const cur = useSyncedCurrency();

  useEffect(() => {
    setSel(getInitialRouteSelection());
    const onSel = (e: Event) => setSel((e as CustomEvent<RouteSelection>).detail);
    window.addEventListener(ROUTE_SELECTION_EVENT, onSel);
    return () => window.removeEventListener(ROUTE_SELECTION_EVENT, onSel);
  }, []);

  const activeEur = sel ? sel.totalEur : priceSedan;
  const formatted = convertPrice(activeEur, cur).formatted;
  const arrow = lang === "ar" ? "←" : "→";

  const handleBook = () => {
    const msg =
      sel?.message ||
      `Hello, I'd like to book a private transfer from ${from} to ${to} (€${priceSedan}).`;
    openWhatsApp(msg, {
      route: sel?.route || `${from} → ${to}`,
      value: activeEur,
      currency: "EUR",
      label: "Route bottom CTA band",
    });
  };

  return (
    <section className="cta-band">
      <div className="container">
        <h2 className="heading-xl">{title}</h2>
        <p>{body}</p>
        {sel && (
          <p
            className="rbc-cta-sel"
            style={{
              fontFamily: "var(--mono)",
              fontSize: "13px",
              color: "var(--gold)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              marginTop: "20px",
              marginBottom: "0",
            }}
          >
            {sel.tierLabel} ({sel.paxLabel})
            {sel.ret ? ` · ${RET_LABEL[lang] || RET_LABEL.en}` : ""}
            {sel.pickupDate ? ` · ${sel.pickupDate}` : ""} · {formatted}
          </p>
        )}
        <div className="cta-buttons">
          <button type="button" className="btn btn-gold btn-lg no-ring" onClick={handleBook}>
            <Icon name="whatsapp" size={18} />
            <span>
              {waLabel} — {formatted} {arrow}
            </span>
          </button>
          <Link href={allRoutesHref} className="btn btn-outline-white btn-lg">
            {allRoutesLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
