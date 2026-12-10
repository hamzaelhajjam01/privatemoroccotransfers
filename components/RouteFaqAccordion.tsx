"use client";

import { useEffect, useState } from "react";
import { convertPrice } from "@/lib/currency";
import { openWhatsApp } from "@/lib/site";
import { useSyncedCurrency } from "@/lib/route-table-copy";
import {
  getInitialRouteSelection,
  ROUTE_SELECTION_EVENT,
  type RouteSelection,
} from "@/lib/route-selection";

type FaqItem = { q: string; a: string };

const UI: Record<string, { book: string; perVeh: string; retTag: string; defTier: string }> = {
  en: { book: "Book now", perVeh: "Private · pay on arrival", retTag: "Round trip (−5%)", defTier: "Car (1–4 pax)" },
  fr: { book: "Réserver", perVeh: "Privé · paiement à l'arrivée", retTag: "Aller-retour (−5 %)", defTier: "Berline (1–4 pax)" },
  es: { book: "Reservar", perVeh: "Privado · pago al llegar", retTag: "Ida y vuelta (−5%)", defTier: "Coche (1–4 pax)" },
  it: { book: "Prenota", perVeh: "Privato · paghi all'arrivo", retTag: "Andata e ritorno (−5%)", defTier: "Auto (1–4 pax)" },
  de: { book: "Jetzt buchen", perVeh: "Privat · Zahlung bei Ankunft", retTag: "Hin & zurück (−5%)", defTier: "Pkw (1–4 Pers.)" },
  ar: { book: "احجز الآن", perVeh: "خاص · الدفع عند الوصول", retTag: "ذهاب وعودة (−5%)", defTier: "سيارة (1–4 ركاب)" },
  pt: { book: "Reservar", perVeh: "Privado · pague à chegada", retTag: "Ida e volta (−5%)", defTier: "Carro (1–4 pax)" },
  nl: { book: "Nu boeken", perVeh: "Privé · betaal bij aankomst", retTag: "Retourrit (−5%)", defTier: "Auto (1–4 pers.)" },
};

export default function RouteFaqAccordion({
  faqs,
  lang = "en",
  from,
  to,
  priceSedan,
}: {
  faqs: FaqItem[];
  lang?: string;
  from: string;
  to: string;
  priceSedan: number;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [sel, setSel] = useState<RouteSelection | null>(null);
  const cur = useSyncedCurrency();

  useEffect(() => {
    setSel(getInitialRouteSelection());
    const onSel = (e: Event) => setSel((e as CustomEvent<RouteSelection>).detail);
    window.addEventListener(ROUTE_SELECTION_EVENT, onSel);
    return () => window.removeEventListener(ROUTE_SELECTION_EVENT, onSel);
  }, []);

  if (!faqs || faqs.length === 0) return null;

  const u = UI[lang] || UI.en;
  const activeEur = sel ? sel.totalEur : priceSedan;
  const activeFormatted = convertPrice(activeEur, cur).formatted;
  const activeLabel = sel ? `${sel.tierLabel} (${sel.paxLabel})` : u.defTier;
  const arrow = lang === "ar" ? "←" : "→";

  const triggerBook = (slot: number) => {
    const msg =
      sel?.message ||
      `Hello, I'd like to book a private transfer from ${from} to ${to} (${u.defTier}, €${priceSedan}).`;
    openWhatsApp(msg, {
      route: sel?.route || `${from} → ${to}`,
      value: activeEur,
      currency: "EUR",
      label: `FAQ inline CTA #${slot}`,
    });
  };

  return (
    <div className="faq-list">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const showBanner =
          (idx + 1) % 3 === 0 || (idx === faqs.length - 1 && (idx + 1) % 3 !== 0 && faqs.length >= 2);
        return (
          <div key={idx}>
            <div className={`faq-item${isOpen ? " open" : ""}`}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                style={{ width: "100%", textAlign: "start", cursor: "pointer" }}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <span>{faq.q}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="faq-answer" style={{ display: isOpen ? "block" : "none" }}>
                {faq.a}
              </div>
            </div>

            {showBanner && (
              <div className="faq-cta-strip">
                <div className="faq-cta-strip-txt">
                  <strong>
                    {from} {arrow} {to} · {activeLabel}
                    {sel?.ret ? ` · ${u.retTag}` : ""}
                  </strong>
                  <small>{u.perVeh}</small>
                </div>
                <button
                  type="button"
                  className="btn btn-gold no-ring"
                  style={{ minWidth: "0", padding: "11px 18px", fontSize: "14px" }}
                  onClick={() => triggerBook(idx + 1)}
                >
                  <span>{u.book} — {activeFormatted} {arrow}</span>
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
