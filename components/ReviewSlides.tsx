"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";
import type { Review } from "@/content/reviews";

const EVERY_MS = 3000;

/**
 * The headline review and its photo, switching to the next review every 3 seconds.
 * Stops while the visitor hovers, focuses or opens "Read full review", and does not move
 * on its own for people who ask for reduced motion (the dots still switch it).
 */
export default function ReviewSlides({ slides, readFull, showLabels, children }: { slides: Review[]; readFull: string; showLabels: string[]; children?: ReactNode }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [open, setOpen] = useState(false);
  const still = useRef(false);

  useEffect(() => { still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  useEffect(() => {
    if (slides.length < 2 || hold || open) return;
    const t = window.setInterval(() => { if (!still.current && !document.hidden) setI((n) => (n + 1) % slides.length); }, EVERY_MS);
    return () => window.clearInterval(t);
  }, [slides.length, hold, open]);

  const go = (n: number) => { setOpen(false); setI(n); };

  return (
    <div className="rev-feature" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="rev-feature-text">
        <div className="rv2-slides" aria-live={hold || open ? "polite" : "off"}>
          {slides.map((r, n) => (
            <div key={r.name} className={`rv2-slide${n === i ? " on" : ""}`} aria-hidden={n !== i} inert={n !== i}>
              <span className="rev-stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, k) => <Icon key={k} name="star" size={20} className={k < r.rating ? "on" : "off"} />)}
              </span>
              <p className="rv2-quote">“{r.highlight ? `${r.highlight}…` : r.excerpt}”</p>
              {r.translatedFrom && <p className="rev-translated">{r.translatedFrom}</p>}
              <div className="rv2-who">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {r.photo && <img className="rev-avatar" src={r.photo} alt={`${r.name}, Google reviewer`} width={64} height={64} style={{ width: 64, height: 64 }} loading="lazy" />}
                <div>
                  <strong>{r.name}</strong>
                  {r.route && <span>{r.route}</span>}
                </div>
              </div>
              <details className="rv2-full" open={n === i && open} onToggle={(e) => n === i && setOpen((e.target as HTMLDetailsElement).open)}>
                <summary>{readFull} <span aria-hidden="true">→</span></summary>
                <p>“{r.text}”</p>
              </details>
            </div>
          ))}
        </div>
        {slides.length > 1 && (
          <div className="rv2-dots">
            {slides.map((r, n) => (
              <button key={r.name} type="button" className={n === i ? "on" : ""} aria-label={showLabels[n]} aria-pressed={n === i} onClick={() => go(n)} />
            ))}
          </div>
        )}
        {children}
      </div>
      <figure className="rv2-media">
        {slides.map((r, n) => r.image && (
          <div key={r.name} className={`rv2-img${n === i ? " on" : ""}`} aria-hidden={n !== i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rev-feature-img" src={r.image.src} alt={r.image.alt} width={1400} height={1050} loading="lazy" />
            {r.image.credit && <figcaption>{r.image.credit}</figcaption>}
          </div>
        ))}
      </figure>
    </div>
  );
}
