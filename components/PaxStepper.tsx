"use client";

/**
 * Passenger counter for the hero booking card: "Passengers · Sedan / SUV   (−) 2 (+)".
 * Vehicle follows the group size: 1–4 sedan / SUV, 5–7 van, 8–12 minibus, 13+ price on request.
 * Keeps a hidden #bw-passengers select in step with the vehicle tier, because the From / To
 * fields (LocationFields) read its selectedIndex to price the right vehicle
 * (0 sedan, 2 van, 3 minibus, 4 = large group, no price shown).
 * The form sends name="passengers" as e.g. "2 (sedan / SUV)".
 */
import { useEffect, useRef, useState } from "react";

const MAX = 60;
/** Index in the hidden select (LocationFields tiers): 0 sedan · 2 van · 3 minibus · 4 large group. */
const tierOf = (n: number) => (n <= 4 ? 0 : n <= 7 ? 2 : n <= 12 ? 3 : 4);

const WORDS: Record<string, { car: string; van: string; bus: string; group: string; less: string; more: string }> = {
  en: { car: "Sedan / SUV", van: "Van", bus: "Minibus", group: "Large group · price on request", less: "Fewer passengers", more: "More passengers" },
  fr: { car: "Berline / SUV", van: "Van", bus: "Minibus", group: "Grand groupe · prix sur demande", less: "Moins de passagers", more: "Plus de passagers" },
  es: { car: "Sedán / SUV", van: "Van", bus: "Minibús", group: "Grupo grande · precio a consultar", less: "Menos pasajeros", more: "Más pasajeros" },
  it: { car: "Berlina / SUV", van: "Van", bus: "Minibus", group: "Gruppo numeroso · prezzo su richiesta", less: "Meno passeggeri", more: "Più passeggeri" },
  de: { car: "Limousine / SUV", van: "Van", bus: "Minibus", group: "Große Gruppe · Preis auf Anfrage", less: "Weniger Passagiere", more: "Mehr Passagiere" },
  ar: { car: "سيدان / SUV", van: "فان", bus: "ميني باص", group: "مجموعة كبيرة · السعر عند الطلب", less: "ركاب أقل", more: "ركاب أكثر" },
  pt: { car: "Sedan / SUV", van: "Carrinha", bus: "Minibus", group: "Grupo grande · preço sob consulta", less: "Menos passageiros", more: "Mais passageiros" },
  nl: { car: "Sedan / SUV", van: "Van", bus: "Minibus", group: "Grote groep · prijs op aanvraag", less: "Minder passagiers", more: "Meer passagiers" },
};

export default function PaxStepper({ lang, label }: { lang: string; label: string }) {
  const w = WORDS[lang] || WORDS.en;
  const [n, setN] = useState(2);
  const [draft, setDraft] = useState("2");
  const tier = tierOf(n);
  const vehicle = tier === 0 ? w.car : tier === 2 ? w.van : tier === 3 ? w.bus : w.group;
  const sel = useRef<HTMLSelectElement>(null);
  const num = useRef<HTMLInputElement>(null);
  const first = useRef(true);

  // Small bump on the number each time it changes (skipped with reduce motion).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    num.current?.animate([{ transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 220, easing: "cubic-bezier(.3,1.6,.5,1)" });
  }, [n]);

  const clamp = (v: number) => Math.min(MAX, Math.max(1, Number.isFinite(v) ? Math.round(v) : 1));
  const commit = (v: number) => {
    const c = clamp(v);
    setN(c);
    setDraft(String(c));
  };
  const step = (d: number) =>
    setN((prev) => {
      const c = clamp(prev + d);
      setDraft(String(c));
      return c;
    });

  useEffect(() => {
    const s = sel.current;
    if (!s || s.selectedIndex === tier) return;
    s.selectedIndex = tier;
    s.dispatchEvent(new Event("change", { bubbles: true }));
  }, [tier]);

  return (
    <div className="pax-row">
      <div className="pax-words">
        <span className="pax-label" id="bw-pax-label">{label}</span>
        <span className="pax-veh" key={vehicle}>· {vehicle}</span>
      </div>
      <div className="pax-step" role="group" aria-labelledby="bw-pax-label">
        <button type="button" className="pax-btn" aria-label={w.less} disabled={n <= 1} onClick={() => step(-1)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <input
          ref={num}
          className="pax-n"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX}
          aria-labelledby="bw-pax-label"
          value={draft}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            setDraft(e.target.value);
            const v = Number(e.target.value);
            if (e.target.value !== "" && v >= 1 && v <= MAX) setN(Math.round(v));
          }}
          onBlur={() => commit(Number(draft))}
        />
        <button type="button" className="pax-btn pax-plus" aria-label={w.more} disabled={n >= MAX} onClick={() => step(1)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5v10M5 10h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
      <select id="bw-passengers" ref={sel} name="passengers-tier" hidden aria-hidden="true" tabIndex={-1} defaultValue="0">
        <option value="0">sedan</option>
        <option value="1">suv</option>
        <option value="2">van</option>
        <option value="3">minibus</option>
        <option value="4">group</option>
      </select>
      <input type="hidden" name="passengers" value={`${n} (${vehicle.split(" · ")[0].toLowerCase()})`} />
    </div>
  );
}
