"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { openWhatsApp } from "@/lib/site";
import { convertPrice } from "@/lib/currency";
import { useSyncedCurrency } from "@/lib/route-table-copy";
import {
  getInitialRouteSelection,
  ROUTE_SELECTION_EVENT,
  type RouteSelection,
} from "@/lib/route-selection";
import { getLangFromPathname } from "@/lib/i18n";
import Icon from "./Icon";

const OPTIONS = [
  { label: "Airport transfer", msg: "Hello, I need an airport transfer in Morocco." },
  { label: "City-to-city", msg: "Hello, I need a city-to-city transfer in Morocco." },
  { label: "Day trip", msg: "Hello, I'd like to book a day trip." },
  { label: "Private tour", msg: "Hello, I'm interested in a private tour of Morocco." },
];

const ROUTE_CTA_LABEL: Record<string, string> = {
  en: "Book",
  fr: "Réserver",
  es: "Reservar",
  it: "Prenota",
  de: "Buchen",
  ar: "احجز",
  pt: "Reservar",
  nl: "Boeken",
};

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const lang = getLangFromPathname(pathname);
  const isRoutePage = /^\/(?:[a-z]{2}\/)?transfers\/[^/]+$/.test(pathname || "");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [sel, setSel] = useState<RouteSelection | null>(null);
  const cur = useSyncedCurrency();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  useEffect(() => {
    setSel(getInitialRouteSelection());
    const onSel = (e: Event) => setSel((e as CustomEvent<RouteSelection>).detail);
    window.addEventListener(ROUTE_SELECTION_EVENT, onSel);
    return () => window.removeEventListener(ROUTE_SELECTION_EVENT, onSel);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      setHidden(false);
      return;
    }

    let raf = 0;
    const check = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setPastHero(window.scrollY > 420);

      const hasHeroWidget = !!document.querySelector(".hero .booking-widget");
      if ((hasHeroWidget && window.scrollY < 320) || (isRoutePage && window.scrollY < 420)) {
        setHidden(true);
        return;
      }

      const pad = 12;
      const w = isRoutePage && sel ? 140 : 48;
      const x1 = vw - 14 - w - pad;
      // On /private-driver and /airport-transfers the button sits above the phone booking bar (0 when there is no bar).
      const lift = document.querySelector<HTMLElement>(".sticky-day-bar")?.offsetHeight ?? 0;
      const y1 = vh - 14 - 48 - pad - lift;
      const x2 = vw - 14 + pad;
      const y2 = vh - 14 + pad - lift;

      const targets = document.querySelectorAll<HTMLElement>(
        "main a.btn, main button.btn, main [data-wa], main .rpt-book, .booking-widget"
      );
      let overlaps = false;
      for (const el of targets) {
        if (ref.current?.contains(el) || el.closest(".sticky-day-bar")) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right >= x1 && r.left <= x2 && r.bottom >= y1 && r.top <= y2) {
          overlaps = true;
          break;
        }
      }
      setHidden(overlaps);
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname, open, isRoutePage, sel]);

  if (/^\/(?:[a-z]{2}\/)?trip-finder\/?$/.test(pathname || "")) {
    return null;
  }

  if (isRoutePage && sel) {
    const formatted = convertPrice(sel.totalEur, cur).formatted;
    const label = ROUTE_CTA_LABEL[lang] || ROUTE_CTA_LABEL.en;
    return (
      <div className={`wa-float${hidden || !pastHero ? " wa-hidden" : ""}`} ref={ref}>
        <button
          type="button"
          className="wa-float-btn wa-route-pill"
          title={`${label} — ${formatted}`}
          aria-label={`${label} — ${formatted}`}
          onClick={() =>
            openWhatsApp(sel.message, {
              label: `Floating Route Pill: ${sel.routeEn}`,
              route: sel.route,
              value: sel.totalEur,
              currency: "EUR",
            })
          }
        >
          <Icon name="whatsapp" size={18} />
          <span>{label} — {formatted}</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`wa-float${hidden ? " wa-hidden" : ""}`} ref={ref}>
      <button
        type="button"
        className="wa-float-btn"
        title="Chat with us on WhatsApp"
        aria-label="Chat with us on WhatsApp"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="whatsapp" size={22} />
        <span className="sr-only">WhatsApp</span>
      </button>
      <div className={`wa-popup${open ? " open" : ""}`}>
        <div className="wa-popup-title">Select a service</div>
        {OPTIONS.map((o) => (
          <div
            key={o.label}
            className="wa-popup-link"
            role="button"
            tabIndex={0}
            onClick={() =>
              openWhatsApp(
                o.msg,
                {
                  label: `WhatsApp Float: ${o.label}`,
                  route: typeof window !== "undefined" ? window.location.pathname : "/",
                },
                { direct: true }
              )
            }
          >
            <span>{o.label}</span>
            <span className="wa-badge">Fast reply</span>
          </div>
        ))}
      </div>
    </div>
  );
}
