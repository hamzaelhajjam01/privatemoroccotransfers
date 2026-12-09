"use client";

/**
 * A number that counts to its new value (≈350 ms) and gives a short gold flash when it changes.
 * Used for the estimated price and the total in the hero booking card.
 * Visitors with "reduce motion" on get the new number at once, with no flash.
 */
import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CountUp({ value, className }: { value: number; className?: string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const start = from.current;
    from.current = value;
    if (start === value) return;
    if (reduced()) {
      setShown(value);
      return;
    }
    el.current?.animate(
      [{ color: "#8C6D3C", transform: "translateY(-2px)" }, { color: "inherit", transform: "none" }],
      { duration: 600, easing: "ease-out" },
    );
    const t0 = performance.now();
    const dur = 350;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(start + (value - start) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className={className}>
      <span ref={el} aria-hidden="true" style={{ display: "inline-block", fontVariantNumeric: "tabular-nums" }}>{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
