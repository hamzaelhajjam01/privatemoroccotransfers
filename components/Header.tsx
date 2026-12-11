"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import routeData from "@/content/route-prices.json";
import { convertPrice, type Currency } from "@/lib/currency";
import {
  getLangFromPathname,
  getLocalizedPath,
  LANGUAGES,
  LANGUAGE_CODES,
  TRANSLATIONS,
  LanguageCode,
} from "@/lib/i18n";
import { RENTAL_CARS } from "@/content/rental-cars";
import { RENT_BAR, isRentalPath, rentalPath } from "@/lib/rental-i18n";
import { offersFor, type OfferKey } from "@/lib/offer-bar";

const CAR_RENTAL_LABEL: Record<LanguageCode, string> = {
  en: "Car Rental",
  fr: "Location de voiture",
  es: "Alquiler de coches",
  it: "Noleggio auto",
  de: "Mietwagen",
  ar: "تأجير السيارات",
  pt: "Rent-a-car",
  nl: "Autohuur",
};

const RENTAL_FROM_EUR = Math.min(...RENTAL_CARS.map((c) => c.priceEur));

const ROUTE_SEDAN_EUR = new Map<string, number>(
  (routeData as Array<{ slug: string; price_sedan: number }>).map((r) => [r.slug, r.price_sedan])
);

const DROPDOWN_COPY: Record<
  LanguageCode,
  {
    popularHeading: string;
    airportHeading: string;
    allFooter: string;
    est: string;
    routes: {
      essaouira: string;
      casablanca: string;
      agadir: string;
      airportMedina: string;
      airportPalmeraie: string;
    };
  }
> = {
  en: {
    popularHeading: "Popular routes",
    airportHeading: "Airport transfers",
    allFooter: "All 119 routes · custom quote",
    est: "est.",
    routes: {
      essaouira: "Marrakech → Essaouira",
      casablanca: "Marrakech → Casablanca",
      agadir: "Marrakech → Agadir",
      airportMedina: "Marrakech Airport → Medina",
      airportPalmeraie: "Marrakech Airport → Palmeraie",
    },
  },
  fr: {
    popularHeading: "Trajets populaires",
    airportHeading: "Transferts aéroport",
    allFooter: "Les 119 trajets · devis sur mesure",
    est: "est.",
    routes: {
      essaouira: "Marrakech → Essaouira",
      casablanca: "Marrakech → Casablanca",
      agadir: "Marrakech → Agadir",
      airportMedina: "Aéroport Marrakech → Médina",
      airportPalmeraie: "Aéroport Marrakech → Palmeraie",
    },
  },
  es: {
    popularHeading: "Rutas populares",
    airportHeading: "Traslados aeropuerto",
    allFooter: "Las 119 rutas · presupuesto a medida",
    est: "est.",
    routes: {
      essaouira: "Marrakech → Essaouira",
      casablanca: "Marrakech → Casablanca",
      agadir: "Marrakech → Agadir",
      airportMedina: "Aeropuerto Marrakech → Medina",
      airportPalmeraie: "Aeropuerto Marrakech → Palmeraie",
    },
  },
  it: {
    popularHeading: "Tratte popolari",
    airportHeading: "Transfer aeroporto",
    allFooter: "Tutte le 119 tratte · preventivo",
    est: "stima",
    routes: {
      essaouira: "Marrakech → Essaouira",
      casablanca: "Marrakech → Casablanca",
      agadir: "Marrakech → Agadir",
      airportMedina: "Aeroporto Marrakech → Medina",
      airportPalmeraie: "Aeroporto Marrakech → Palmeraie",
    },
  },
  de: {
    popularHeading: "Beliebte Strecken",
    airportHeading: "Flughafentransfers",
    allFooter: "Alle 119 Strecken · Wunschquote",
    est: "ca.",
    routes: {
      essaouira: "Marrakesch → Essaouira",
      casablanca: "Marrakesch → Casablanca",
      agadir: "Marrakesch → Agadir",
      airportMedina: "Flughafen Marrakesch → Medina",
      airportPalmeraie: "Flughafen Marrakesch → Palmeraie",
    },
  },
  ar: {
    popularHeading: "المسارات الأكثر طلباً",
    airportHeading: "توصيلات المطار",
    allFooter: "جميع الـ 119 مساراً · عرض مخصص",
    est: "تقديري",
    routes: {
      essaouira: "مراكش ← الصويرة",
      casablanca: "مراكش ← الدار البيضاء",
      agadir: "مراكش ← أكادير",
      airportMedina: "مطار مراكش ← المدينة العتيقة",
      airportPalmeraie: "مطار مراكش ← النخيل",
    },
  },
  pt: {
    popularHeading: "Rotas populares",
    airportHeading: "Transferes aeroporto",
    allFooter: "Todas as 119 rotas · orçamento",
    est: "est.",
    routes: {
      essaouira: "Marraquexe → Essaouira",
      casablanca: "Marraquexe → Casablanca",
      agadir: "Marraquexe → Agadir",
      airportMedina: "Aeroporto Marraquexe → Medina",
      airportPalmeraie: "Aeroporto Marraquexe → Palmeraie",
    },
  },
  nl: {
    popularHeading: "Populaire routes",
    airportHeading: "Luchthaventransfers",
    allFooter: "Alle 119 routes · offerte op maat",
    est: "gesch.",
    routes: {
      essaouira: "Marrakech → Essaouira",
      casablanca: "Marrakech → Casablanca",
      agadir: "Marrakech → Agadir",
      airportMedina: "Luchthaven Marrakech → Medina",
      airportPalmeraie: "Luchthaven Marrakech → Palmeraie",
    },
  },
};

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/" || LANGUAGE_CODES.some((l) => pathname === `/${l}`);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Shown in the first HTML so it doesn't push the page down after load; a visitor who closed it
  // this session is hidden before paint by the "rb-closed" class set in SiteShell.
  const [rentBarClosed, setRentBarClosed] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [currency, setCurrency] = useState<string>("EUR");
  const [offerIdx, setOfferIdx] = useState(0);
  const [offerPaused, setOfferPaused] = useState(false);
  const [transfersOpen, setTransfersOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  const currentLang = getLangFromPathname(pathname);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const ddCopy = DROPDOWN_COPY[currentLang] || DROPDOWN_COPY.en;

  // desktopHidden: only in the phone menu (keeps the top bar from overflowing on laptops).
  const navLinks: { href: string; label: string; desktopHidden?: boolean }[] = [
    {
      href: currentLang === "en" ? "/transfers" : `/${currentLang}/transfers`,
      label: t.nav.transfers,
    },
    {
      href: rentalPath(currentLang),
      label: CAR_RENTAL_LABEL[currentLang],
    },
    {
      href: currentLang === "en" ? "/day-trips" : `/${currentLang}/day-trips`,
      label: t.nav.day_trips,
    },
    {
      href: currentLang === "en" ? "/calculator" : `/${currentLang}/calculator`,
      label: t.nav.prices,
    },
    {
      href: currentLang === "en" ? "/trip-finder" : `/${currentLang}/trip-finder`,
      label: (t.nav as Record<string, string>).trip_finder || "Trip Finder",
    },
    {
      href: "/blog",
      label: t.nav.journal,
      desktopHidden: true,
    },
  ];

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 10);
        if (Math.abs(y - last) > 6) setHidden(y > last && y > 400);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setTransfersOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!transfersOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setTransfersOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTransfersOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [transfersOpen]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("pmt_rent_bar_closed") === "1") setRentBarClosed(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pmt_currency");
      if (saved) setCurrency(saved);
    } catch {
      // ignore
    }
  }, []);

  const handleCurrencyChange = (c: string) => {
    setCurrency(c);
    try {
      localStorage.setItem("pmt_currency", c);
      window.dispatchEvent(new CustomEvent("pmt_currency_changed", { detail: c }));
    } catch {
      // ignore
    }
  };

  const handleLanguageChange = (targetLang: LanguageCode) => {
    const targetUrl = getLocalizedPath(pathname, targetLang);
    router.push(targetUrl);
  };

  const onRentalPage = isRentalPath(pathname);
  const hideRentalOffer =
    onRentalPage ||
    /^\/(?:[a-z]{2}\/)?(?:transfers|airport-transfers|city-to-city)(?:\/|$)/.test(pathname || "");
  const offers = offersFor(currentLang, RENTAL_FROM_EUR, !hideRentalOffer);
  const offer = offers[offerIdx % offers.length];
  const lp = (p: string) => (currentLang === "en" ? `/${p}` : `/${currentLang}/${p}`);
  const offerHref: Record<OfferKey, string> = {
    return: lp("calculator"),
    rental: rentalPath(currentLang),
    airport: lp("airport-transfers"),
    deposit: lp("transfers"),
  };

  useEffect(() => {
    if (rentBarClosed || offerPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setOfferIdx((i) => i + 1), 5000);
    return () => window.clearInterval(id);
  }, [rentBarClosed, offerPaused]);

  const homeUrl = currentLang === "en" ? "/" : `/${currentLang}`;
  const contactUrl = currentLang === "en" ? "/contact" : `/${currentLang}/contact`;

  if (/^\/(?:[a-z]{2}\/)?trip-finder\/?$/.test(pathname || "")) {
    return null;
  }

  const cls = [
    "site-header",
    isHome && "overlay",
    scrolled && "scrolled",
    hidden && !open && "hide",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={cls}>
        {!rentBarClosed && !onRentalPage && (
          <div
            className="rent-bar"
            role="region"
            aria-label="Offers"
            onMouseEnter={() => setOfferPaused(true)}
            onMouseLeave={() => setOfferPaused(false)}
            onFocus={() => setOfferPaused(true)}
            onBlur={() => setOfferPaused(false)}
          >
            <Link prefetch={false} href={offerHref[offer.key]} className="rent-bar-link" key={offer.key} aria-live="polite">
              <span>{offer.lead}</span>
              <strong>{offer.strong}</strong>
              <span className="rent-bar-extra">{offer.extra}</span>
              <span aria-hidden="true">{currentLang === "ar" ? " ←" : " →"}</span>
            </Link>
            <button
              type="button"
              className="rent-bar-close"
              aria-label={RENT_BAR[currentLang].close}
              onClick={() => {
                setRentBarClosed(true);
                try {
                  sessionStorage.setItem("pmt_rent_bar_closed", "1");
                } catch {
                  // ignore
                }
              }}
            >
              {"×"}
            </button>
          </div>
        )}
        <nav className="nav-inner">
          <Link prefetch={false} href={homeUrl} className="logo" aria-label="Private Morocco Transfers — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-white.svg" alt="Private Morocco Transfers" width={209} height={40} />
          </Link>
          <div className="nav-links">
            {navLinks.filter((n) => !n.desktopHidden).map((n, idx) => {
              if (idx === 0) {
                const cur = (currency as Currency) || "EUR";
                const fmt = (slug: string) => convertPrice(ROUTE_SEDAN_EUR.get(slug) ?? 0, cur).formatted;
                const popularItems = [
                  { slug: "marrakech-to-essaouira", label: ddCopy.routes.essaouira },
                  { slug: "marrakech-to-casablanca", label: ddCopy.routes.casablanca },
                  { slug: "marrakech-to-agadir", label: ddCopy.routes.agadir },
                ];
                const airportItems = [
                  { slug: "marrakech-airport-to-marrakech", label: ddCopy.routes.airportMedina },
                  { slug: "marrakech-airport-to-palmeraie-marrakech", label: ddCopy.routes.airportPalmeraie },
                ];
                return (
                  <div
                    key={n.href}
                    ref={ddRef}
                    className={`nav-dd${transfersOpen ? " open" : ""}`}
                    onMouseEnter={() => setTransfersOpen(true)}
                    onMouseLeave={() => setTransfersOpen(false)}
                  >
                    <button
                      type="button"
                      className={`nav-dd-btn${pathname.startsWith(n.href) ? " active" : ""}`}
                      aria-expanded={transfersOpen}
                      aria-haspopup="true"
                      onClick={() => setTransfersOpen((v) => !v)}
                    >
                      <span>{n.label}</span>
                      <span className="nav-dd-caret" aria-hidden="true" />
                    </button>
                    <div className="nav-dd-menu" role="menu">
                      <div className="nav-dd-group">
                        <span className="nav-dd-kicker">{ddCopy.popularHeading}</span>
                        {popularItems.map((item) => (
                          <Link
                            key={item.slug}
                            prefetch={false}
                            role="menuitem"
                            href={lp(`transfers/${item.slug}`)}
                            className="nav-dd-item"
                            onClick={() => setTransfersOpen(false)}
                          >
                            <span>{item.label}</span>
                            <strong className="nav-dd-price">
                              {fmt(item.slug)} <small>{ddCopy.est}</small>
                            </strong>
                          </Link>
                        ))}
                      </div>
                      <div className="nav-dd-group">
                        <span className="nav-dd-kicker">{ddCopy.airportHeading}</span>
                        {airportItems.map((item) => (
                          <Link
                            key={item.slug}
                            prefetch={false}
                            role="menuitem"
                            href={lp(`transfers/${item.slug}`)}
                            className="nav-dd-item"
                            onClick={() => setTransfersOpen(false)}
                          >
                            <span>{item.label}</span>
                            <strong className="nav-dd-price">
                              {fmt(item.slug)} <small>{ddCopy.est}</small>
                            </strong>
                          </Link>
                        ))}
                      </div>
                      <Link
                        prefetch={false}
                        role="menuitem"
                        href={n.href}
                        className="nav-dd-footer"
                        onClick={() => setTransfersOpen(false)}
                      >
                        <span>{ddCopy.allFooter}</span>
                        <span aria-hidden="true">{currentLang === "ar" ? "←" : "→"}</span>
                      </Link>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  prefetch={false}
                  key={n.href}
                  href={n.href}
                  className={pathname.startsWith(n.href) ? "active" : undefined}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
          <div className="nav-right">
            <div className="currency-toggle">
              <select
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                aria-label="Select Currency"
                className="currency-select"
              >
                <option value="EUR">EUR (€)</option>
                <option value="USD">USD ($)</option>
                <option value="GBP">GBP (£)</option>
                <option value="MAD">MAD (DH)</option>
              </select>
            </div>
            <div className="lang-toggle">
              <select
                value={currentLang}
                onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
                aria-label="Select Language"
                className="currency-select"
              >
                {LANGUAGE_CODES.map((code) => (
                  <option key={code} value={code}>
                    {LANGUAGES[code].flag} {code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
            <Link prefetch={false} href={contactUrl} className="btn">
              {t.nav.book}
            </Link>
            <button
              type="button"
              className="hamburger"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            />
          </div>
        </nav>
      </header>

      <div className={`mobile-nav${open ? " open" : ""}`} aria-hidden={!open}>
        <button
          type="button"
          className="mobile-nav-close"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
        <Link prefetch={false} href={homeUrl}>Home</Link>
        {navLinks.map((n) => (
          <Link prefetch={false} key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <Link prefetch={false} href={contactUrl}>{t.nav.book}</Link>
        <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ fontSize: "14px", color: "var(--muted)" }}>Language:</span>
            <select
              value={currentLang}
              onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
              className="currency-select"
              style={{ fontSize: "14px", padding: "6px 10px" }}
            >
              {LANGUAGE_CODES.map((code) => (
                <option key={code} value={code}>
                  {LANGUAGES[code].flag} {LANGUAGES[code].nativeName} ({code.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ fontSize: "14px", color: "var(--muted)" }}>Currency:</span>
            <select
              value={currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              className="currency-select"
              style={{ fontSize: "14px", padding: "6px 10px" }}
            >
              <option value="EUR">EUR (€)</option>
              <option value="USD">USD ($)</option>
              <option value="GBP">GBP (£)</option>
              <option value="MAD">MAD (DH)</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}
