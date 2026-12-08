"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { openWhatsApp } from "@/lib/site";
import Icon from "./Icon";

const OPTIONS = [
  { label: "Airport transfer", msg: "Hello, I need an airport transfer in Morocco." },
  { label: "City-to-city", msg: "Hello, I need a city-to-city transfer in Morocco." },
  { label: "Day trip", msg: "Hello, I'd like to book a day trip." },
  { label: "Private tour", msg: "Hello, I'm interested in a private tour of Morocco." },
];

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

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
      const hasHeroWidget = !!document.querySelector(".hero .booking-widget");
      if (hasHeroWidget && window.scrollY < 320) {
        setHidden(true);
        return;
      }

      // Corner box covering the 48x48 FAB (right: 14px, bottom: 14px) with a 12px buffer
      const pad = 12;
      const x1 = vw - 14 - 48 - pad;
      const y1 = vh - 14 - 48 - pad;
      const x2 = vw - 14 + pad;
      const y2 = vh - 14 + pad;

      const targets = document.querySelectorAll<HTMLElement>(
        "main a.btn, main button.btn, main [data-wa], main .rpt-book, .booking-widget"
      );
      let overlaps = false;
      for (const el of targets) {
        if (ref.current?.contains(el)) continue;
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
  }, [pathname, open]);

  if (/^\/(?:[a-z]{2}\/)?trip-finder\/?$/.test(pathname || "")) {
    return null;
  }

  return (
    <div className={`wa-float${hidden ? " wa-hidden" : ""}`} ref={ref}>
      <button type="button" className="wa-float-btn" title="Chat with us on WhatsApp" aria-label="Chat with us on WhatsApp" aria-expanded={open} onClick={() => setOpen((o) => !o)}><Icon name="whatsapp" size={22} /><span className="sr-only">WhatsApp</span></button>
      <div className={`wa-popup${open ? " open" : ""}`}>
        <div className="wa-popup-title">Select a service</div>
        {OPTIONS.map((o) => (
          <div
            key={o.label}
            className="wa-popup-link"
            role="button"
            tabIndex={0}
            onClick={() =>
              openWhatsApp(o.msg, {
                label: `WhatsApp Float: ${o.label}`,
                route: typeof window !== "undefined" ? window.location.pathname : "/",
              }, { direct: true })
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
