"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { openWhatsApp, trackWhatsAppLead, whatsappUrl } from "@/lib/site";
import { convertPrice, type Currency } from "@/lib/currency";
import {
  getInitialRouteSelection,
  ROUTE_SELECTION_EVENT,
  type RouteSelection,
} from "@/lib/route-selection";

type Props = {
  from: string;
  to: string;
  priceSedan: number;
  waUrl: string;
  isFr?: boolean;
  fromLabel?: string;
  estLabel?: string;
  bookLabel?: string;
  ariaLabel?: string;
};

export default function StickyMobileBookingBar({
  from,
  to,
  priceSedan,
  waUrl,
  isFr = false,
  fromLabel,
  estLabel = "est.",
  bookLabel,
  ariaLabel,
}: Props) {
  const [visible, setVisible] = useState(false);
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [sel, setSel] = useState<RouteSelection | null>(null);

  useEffect(() => {
    setSel(getInitialRouteSelection());
    const onSel = (e: Event) => setSel((e as CustomEvent<RouteSelection>).detail);
    window.addEventListener(ROUTE_SELECTION_EVENT, onSel);

    try {
      const saved = localStorage.getItem("pmt_currency") as Currency;
      if (saved) setCurrency(saved);
    } catch {
      // ignore
    }

    const onCurrencyChange = (e: Event) => {
      const ce = e as CustomEvent<Currency>;
      if (ce.detail) setCurrency(ce.detail);
    };

    window.addEventListener("pmt_currency_changed", onCurrencyChange);
    return () => {
      window.removeEventListener(ROUTE_SELECTION_EVENT, onSel);
      window.removeEventListener("pmt_currency_changed", onCurrencyChange);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setVisible(y > 350);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const activeEur = sel ? sel.totalEur : priceSedan;
  const converted = convertPrice(activeEur, currency);

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (sel?.message) {
      e.preventDefault();
      openWhatsApp(sel.message, {
        route: sel.route || `${from} → ${to}`,
        label: "Sticky Mobile Booking Bar",
        value: converted.amount,
        currency,
      });
      return;
    }
    trackWhatsAppLead({
      route: `${from} → ${to}`,
      label: "Sticky Mobile Booking Bar",
      value: converted.amount,
      currency,
    });
  };

  return (
    <aside
      className="sticky-booking-bar"
      aria-label={ariaLabel || (isFr ? "Réservation rapide" : "Quick booking")}
    >
      <div className="sticky-booking-inner">
        <div className="sticky-booking-meta">
          <span className="sticky-booking-route">
            {from} → {to}
            {sel ? ` · ${sel.tierLabel}${sel.ret ? " ×2" : ""}` : ""}
          </span>
          <span className="sticky-booking-price">
            <span className="sticky-booking-from">{sel ? "" : `${fromLabel || (isFr ? "Dès" : "From")} `}</span>
            <strong>
              {converted.formatted}
              {estLabel ? (
                <small style={{ fontSize: "0.75em", fontWeight: 400, marginInlineStart: "4px" }}>
                  {estLabel}
                </small>
              ) : null}
            </strong>
            {currency !== "MAD" && (
              <small className="sticky-booking-mad">
                ≈ {Math.round(activeEur * 11)} MAD
              </small>
            )}
          </span>
        </div>
        <a
          href={sel?.message ? whatsappUrl(sel.message) : waUrl}
          target="_blank"
          rel="noopener"
          onClick={handleBookClick}
          className="btn btn-gold btn-sm no-ring sticky-booking-btn"
        >
          <Icon name="whatsapp" size={16} />
          <span>{bookLabel || (isFr ? "Réserver" : "Book")}</span>
        </a>
      </div>
    </aside>
  );
}
