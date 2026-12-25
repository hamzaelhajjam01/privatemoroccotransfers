"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

/**
 * Bottom bar on phones for /private-driver and /airport-transfers, same look as StickyMobileBookingBar on route pages.
 * The button is a normal data-wa button, so it opens the same booking popup as the main one.
 */
export default function StickyDayRateBar({ label, price, message }: { label: string; price: string; message: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Appears once the main button at the top of the page has scrolled away.
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <aside className="sticky-booking-bar sticky-day-bar" aria-label="Quick booking">
      <div className="sticky-booking-inner">
        <div className="sticky-booking-meta">
          <span className="sticky-booking-route">{label}</span>
          <span className="sticky-booking-price">
            <span className="sticky-booking-from">{"From"}</span>
            <strong>{price}</strong>
          </span>
        </div>
        <button type="button" className="btn btn-gold btn-sm no-ring sticky-booking-btn" data-wa={message}>
          <Icon name="whatsapp" size={16} />
          <span>{"Book"}</span>
        </button>
      </div>
    </aside>
  );
}
