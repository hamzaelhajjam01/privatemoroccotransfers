"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { FLEET_CITIES, listingFor, vehiclesIn, type FleetCity, type Vehicle } from "@/lib/fleet";
import { EUR_RATE } from "@/lib/currency";
import { openWhatsApp } from "@/lib/site";
import { getLangFromPathname, getLocalizedPlace, LanguageCode } from "@/lib/i18n";

type Props = {
  /** Lock the list to one city (city pages). Omit to show city tabs. */
  city?: FleetCity;
  heading?: string;
  intro?: string;
  /** Slugs that have a photo in public/img/fleet */
  photos?: string[];
  /** Explicit language code override */
  lang?: LanguageCode;
  /** Homepage: one sideways-scrolling row with arrows instead of the full grid. */
  scroll?: boolean;
};

const CATEGORY_NAMES: Record<LanguageCode, Record<string, string>> = {
  en: { Sedan: "Sedan", Business: "Business", SUV: "SUV", Van: "Van", Minibus: "Minibus" },
  fr: { Sedan: "Berline", Business: "Berline Affaires", SUV: "SUV", Van: "Van / Monospace", Minibus: "Minibus" },
  es: { Sedan: "Sedán", Business: "Ejecutivo", SUV: "SUV", Van: "Monovolumen", Minibus: "Minibús" },
  it: { Sedan: "Berlina", Business: "Business Class", SUV: "SUV", Van: "Van / Monovolume", Minibus: "Minibus" },
  de: { Sedan: "Limousine", Business: "Business Class", SUV: "SUV", Van: "Van", Minibus: "Minibus" },
  ar: { Sedan: "سيدان", Business: "درجة رجال الأعمال", SUV: "دفع رباعي", Van: "فان عائلي", Minibus: "حافلة صغيرة" },
  pt: { Sedan: "Sedã", Business: "Executivo", SUV: "SUV", Van: "Carrinha / Van", Minibus: "Miniautocarro" },
  nl: { Sedan: "Sedan", Business: "Business Class", SUV: "SUV", Van: "Minivan", Minibus: "Minibus" },
};

const FLEET_I18N: Record<
  LanguageCode,
  {
    kicker: (where: string) => string;
    passengers: string;
    bags: string;
    ac: string;
    fixedPrice: string;
    cancellation: string;
    from: string;
    trip: string;
    book: string;
    allCities: string;
    defaultHeading: string;
    defaultIntro: string;
    morocco: string;
    waMsg: (model: string, where: string) => string;
  }
> = {
  en: {
    kicker: (w) => `Private driver · ${w}`,
    passengers: "passengers",
    bags: "bags",
    ac: "A/C",
    fixedPrice: "Estimated price",
    cancellation: "Free cancellation up to 48h",
    from: "Est. from",
    trip: "/ trip (est.)",
    book: "Book",
    allCities: "All cities",
    defaultHeading: "Private drivers by city",
    defaultIntro: "Choose your city and vehicle. Every estimated price is per vehicle and includes the driver, fuel, tolls and air conditioning.",
    morocco: "Morocco",
    waMsg: (m, w) => `Hello, I'd like to book a private driver with a ${m} in ${w}. Can you send me an estimated price?`,
  },
  fr: {
    kicker: (w) => `Chauffeur privé · ${w}`,
    passengers: "passagers",
    bags: "valises",
    ac: "Clim",
    fixedPrice: "Tarif estimé",
    cancellation: "Annulation gratuite jusqu'à 48h",
    from: "Est. dès",
    trip: "/ trajet (est.)",
    book: "Réserver",
    allCities: "Toutes les villes",
    defaultHeading: "Chauffeurs privés par ville",
    defaultIntro: "Choisissez votre ville et votre véhicule. Chaque tarif estimé est par véhicule et inclut le chauffeur, le carburant, les péages et la climatisation.",
    morocco: "Maroc",
    waMsg: (m, w) => `Bonjour, je souhaite réserver un chauffeur privé avec un(e) ${m} à ${w}. Pouvez-vous me confirmer le tarif estimé?`,
  },
  es: {
    kicker: (w) => `Chófer privado · ${w}`,
    passengers: "pasajeros",
    bags: "maletas",
    ac: "A/A",
    fixedPrice: "Precio estimado",
    cancellation: "Cancelación gratuita hasta 48h",
    from: "Est. desde",
    trip: "/ trayecto (est.)",
    book: "Reservar",
    allCities: "Todas las ciudades",
    defaultHeading: "Chófer privado por ciudad",
    defaultIntro: "Elija su ciudad y vehículo. Cada tarifa estimada es por vehículo e incluye conductor, combustible, peajes y aire acondicionado.",
    morocco: "Marruecos",
    waMsg: (m, w) => `¡Hola! Me gustaría reservar un chófer privado con un ${m} en ${w}. ¿Podrían confirmarme el precio estimado y la disponibilidad?`,
  },
  it: {
    kicker: (w) => `Autista privato · ${w}`,
    passengers: "passeggeri",
    bags: "bagagli",
    ac: "Clima",
    fixedPrice: "Prezzo stimato",
    cancellation: "Cancellazione gratuita fino a 48h",
    from: "Stima da",
    trip: "/ tratta (stima)",
    book: "Prenota",
    allCities: "Tutte le città",
    defaultHeading: "Autisti privati per città",
    defaultIntro: "Scegliete la vostra città e il veicolo. Ogni tariffa stimata è per auto e include autista, carburante, pedaggi e aria condizionata.",
    morocco: "Marocco",
    waMsg: (m, w) => `Buongiorno! Vorrei prenotare un autista privato con un ${m} a ${w}. Potete confermarmi la tariffa stimata?`,
  },
  de: {
    kicker: (w) => `Privatchauffeur · ${w}`,
    passengers: "Passagiere",
    bags: "Gepäckstücke",
    ac: "Klima",
    fixedPrice: "Richtpreis",
    cancellation: "Kostenlose Stornierung bis 48 Std.",
    from: "Ca. ab",
    trip: "/ Fahrt (ca.)",
    book: "Buchen",
    allCities: "Alle Städte",
    defaultHeading: "Privatchauffeur nach Stadt",
    defaultIntro: "Wählen Sie Ihre Stadt und Ihr Wunschfahrzeug. Jeder Richtpreis gilt pro Fahrzeug inklusive Fahrer, Treibstoff, Maut und Klimaanlage.",
    morocco: "Marokko",
    waMsg: (m, w) => `Guten Tag! Ich möchte einen Privatchauffeur mit einem ${m} in ${w} buchen. Können Sie mir den geschätzten Preis und die Verfügbarkeit bestätigen?`,
  },
  ar: {
    kicker: (w) => `سائق خاص · ${w}`,
    passengers: "ركاب",
    bags: "حقائب",
    ac: "تكييف",
    fixedPrice: "سعر تقديري",
    cancellation: "إلغاء مجاني حتى 48 ساعة",
    from: "ابتداءً من",
    trip: "/ رحلة (تقديري)",
    book: "احجز",
    allCities: "جميع المدن",
    defaultHeading: "خدمة سائق خاص حسب المدينة",
    defaultIntro: "اختر مدينتك وسيارتك المفضلة. جميع الأسعار تقديرية لكل سيارة وتشمل السائق، الوقود، رسوم الطرق السريعة والتكييف.",
    morocco: "المغرب",
    waMsg: (m, w) => `السلام عليكم، أود حجز خدمة سائق خاص بسيارة ${m} في ${w}. هل يمكنكم تأكيد السعر التقديري والتوافر؟`,
  },
  pt: {
    kicker: (w) => `Motorista particular · ${w}`,
    passengers: "passageiros",
    bags: "malas",
    ac: "A/C",
    fixedPrice: "Preço estimado",
    cancellation: "Cancelamento gratuito até 48h",
    from: "Est. desde",
    trip: "/ viagem (est.)",
    book: "Reservar",
    allCities: "Todas as cidades",
    defaultHeading: "Motoristas particulares por cidade",
    defaultIntro: "Escolha a sua cidade e veículo. Todos os preços estimados são por veículo e incluem motorista, combustível, portagens e ar condicionado.",
    morocco: "Marrocos",
    waMsg: (m, w) => `Olá! Gostaria de reservar um motorista privado com um ${m} em ${w}. Poderiam confirmar a disponibilidade e o preço estimado?`,
  },
  nl: {
    kicker: (w) => `Privé chauffeur · ${w}`,
    passengers: "passagiers",
    bags: "koffers",
    ac: "Airco",
    fixedPrice: "Geschatte prijs",
    cancellation: "Gratis annulering tot 48 uur",
    from: "Gesch. vanaf",
    trip: "/ rit (gesch.)",
    book: "Boeken",
    allCities: "Alle steden",
    defaultHeading: "Privé chauffeurs per stad",
    defaultIntro: "Kies uw stad en gewenst voertuig. Elke geschatte prijs is per voertuig inclusief chauffeur, brandstof, tolgelden en airconditioning.",
    morocco: "Marokko",
    waMsg: (m, w) => `Hallo! Ik wil graag een privé chauffeur boeken met een ${m} in ${w}. Kunt u de beschikbaarheid en geschatte prijs bevestigen?`,
  },
};

function VehicleCard({
  v,
  city,
  hasPhoto,
  lang,
}: {
  v: Vehicle;
  city: FleetCity | "all";
  hasPhoto: boolean;
  lang: LanguageCode;
}) {
  const t = FLEET_I18N[lang] || FLEET_I18N.en;
  const rawWhere = city === "all" ? t.morocco : city;
  const where = city === "all" ? t.morocco : getLocalizedPlace(rawWhere, lang);
  const photo = v.scene ?? v.image ?? (hasPhoto ? `/img/fleet/${v.slug}.jpg` : undefined);
  const detail = listingFor(v, city);
  const fleetHubUrl = lang === "en" ? "/fleet" : `/${lang}/fleet`;
  const localizedCat = (CATEGORY_NAMES[lang] && CATEGORY_NAMES[lang][v.category]) || v.category;

  return (
    <article className="vehicle-card">
      <Link
        href={detail && lang === "fr" ? `/fr/details/${detail}` : fleetHubUrl}
        className={`vehicle-img${v.scene ? " scene" : photo ? " has-photo" : " no-photo"}`}
        style={photo ? { backgroundImage: `url(${photo})` } : undefined}
        aria-label={`${v.model} — details`}
      >
        {!photo && <span className="vehicle-ph">{v.model}</span>}
        <span className="vehicle-cat">{localizedCat}</span>
        <span className="vehicle-fixed">{t.fixedPrice}</span>
      </Link>
      <div className="vehicle-body">
        <p className="vehicle-kicker">{t.kicker(where)}</p>
        <h3 className="vehicle-model">
          {detail && lang === "fr" ? (
            <Link href={`/fr/details/${detail}`}>{v.model}</Link>
          ) : (
            <Link href={fleetHubUrl}>{v.model}</Link>
          )}
        </h3>
        <ul className="vehicle-specs">
          <li>
            <Icon name="users" size={14} />
            {v.passengers} {t.passengers}
          </li>
          <li>
            <Icon name="luggage" size={14} />
            {v.bags} {t.bags}
          </li>
          <li>
            <Icon name="snowflake" size={14} />
            {t.ac}
          </li>
          <li>{localizedCat}</li>
        </ul>
        <p className="vehicle-cancel">
          <Icon name="shield-check" size={16} />
          {t.cancellation}
        </p>
        <div className="vehicle-foot">
          <div>
            <span className="vehicle-from">{t.from}</span>
            <span className="vehicle-price">€{v.fromEur} <small style={{ fontSize: "0.5em", fontWeight: 400 }}>{lang === "ar" ? "تقديري" : lang === "de" ? "ca." : lang === "it" ? "stima" : lang === "nl" ? "gesch." : "est."}</small></span>
            <span className="vehicle-eur">
              ≈ {Math.round(v.fromEur * EUR_RATE)} MAD {t.trip}
            </span>
          </div>
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => openWhatsApp(t.waMsg(v.model, where))}
          >
            {t.book}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FleetByCity({
  city,
  heading,
  intro,
  photos = [],
  lang: propLang,
  scroll = false,
}: Props) {
  const pathname = usePathname();
  const lang = propLang || getLangFromPathname(pathname);
  const t = FLEET_I18N[lang] || FLEET_I18N.en;

  const [active, setActive] = useState<FleetCity | "all">(city ?? "all");
  const list = vehiclesIn(active);

  const rowRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const updateArrows = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const x = Math.abs(el.scrollLeft);
    setCanPrev(x > 4);
    setCanNext(x < el.scrollWidth - el.clientWidth - 4);
  }, []);
  useEffect(() => {
    const el = rowRef.current;
    if (!scroll || !el) return;
    el.scrollTo({ left: 0 });
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [scroll, active, updateArrows]);
  const step = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".vehicle-card");
    const w = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: (lang === "ar" ? -dir : dir) * w, behavior: "smooth" });
  };

  const displayHeading = heading || t.defaultHeading;
  const displayIntro = intro || t.defaultIntro;

  return (
    <div className="fleet-by-city">
      <div className="head">
        <h2 className="huge">{displayHeading}</h2>
        <p className="statement">{displayIntro}</p>
      </div>
      {!city && (
        <div className={scroll ? "rent-scroll-bar fleet-scroll-bar" : undefined}>
        <div className="city-tabs" role="tablist">
          {(["all", ...FLEET_CITIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              className={`city-tab${active === c ? " active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c === "all" ? t.allCities : getLocalizedPlace(c, lang)}
            </button>
          ))}
        </div>
        {scroll && (
          <div className="rent-arrows">
            <button type="button" aria-label="Previous" disabled={!canPrev} onClick={() => step(-1)}>
              {lang === "ar" ? "→" : "←"}
            </button>
            <button type="button" aria-label="Next" disabled={!canNext} onClick={() => step(1)}>
              {lang === "ar" ? "←" : "→"}
            </button>
          </div>
        )}
        </div>
      )}
      <div className={scroll ? "fleet-row" : "vehicle-grid"} ref={rowRef}>
        {list.map((v) => (
          <VehicleCard
            key={v.slug}
            v={v}
            city={active}
            hasPhoto={photos.includes(v.slug)}
            lang={lang}
          />
        ))}
      </div>
    </div>
  );
}
