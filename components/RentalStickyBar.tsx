"use client";

import { useEffect, useState } from "react";

/** Phone-only bar on rental pages: appears after the first screen and jumps to the car list. */
export default function RentalStickyBar({ price, label }: { price: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Hidden while the car list fills the screen: the bar only jumps there.
      const r = document.getElementById("cars")?.getBoundingClientRect();
      const mid = window.innerHeight * 0.5;
      const inCars = r ? r.top < mid && r.bottom > mid : false;
      setShow(window.scrollY > 500 && !inCars);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`rent-sticky${show ? " on" : ""}`} aria-hidden={!show}>
      <span className="rent-sticky-price">{price}</span>
      <a href="#cars" className="btn btn-gold" tabIndex={show ? 0 : -1}>
        {label}
      </a>
    </div>
  );
}
