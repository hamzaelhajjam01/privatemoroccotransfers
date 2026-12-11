import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { LanguageCode } from "@/lib/i18n";
import { RENTAL_LANGS, RENTAL_SLUGS, rentalAlternates, rentalColour, rentalModel, rentalPath, RENTAL_CONV, RENTAL_SWATCH } from "@/lib/rental-i18n";
import RentalModelCard from "@/components/RentalModelCard";
import RentalStickyBar from "@/components/RentalStickyBar";
import { RENTAL_PAGE, type RentalPageText } from "@/content/rental-page-i18n";
import {
  RENTAL_CARS,
  RENTAL_MIN_DAYS,
  RENTAL_DELIVERY_OUTSIDE_MAD,
  type RentalCategory,
} from "@/content/rental-cars";

/** Translated car rental pages: /fr/location-voiture, /es/alquiler-coches, /it/noleggio-auto, … */
type Lang = (typeof RENTAL_LANGS)[number];
type Props = { params: Promise<{ lang: string; rental: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return RENTAL_LANGS.map((lang) => ({ lang, rental: RENTAL_SLUGS[lang] }));
}

const MAD_PER_EUR = 11;
const prices = RENTAL_CARS.map((c) => c.priceEur);
const VALS = {
  from: Math.min(...prices),
  max: Math.max(...prices),
  minDays: RENTAL_MIN_DAYS,
  deliveryEur: Math.round(RENTAL_DELIVERY_OUTSIDE_MAD / MAD_PER_EUR / 5) * 5,
};
const CATEGORY_ORDER: RentalCategory[] = ["Economy", "Compact", "SUV", "Large SUV"];
const HERO = RENTAL_CARS.find((c) => c.id === "renault-clio-5-black") ?? RENTAL_CARS[0];

/** One card per model and price; colours become swatches on the card. */
function groupByModel(cars: typeof RENTAL_CARS) {
  const out: { model: string; priceEur: number; seats: number; cars: typeof RENTAL_CARS }[] = [];
  for (const c of cars) {
    const g = out.find((x) => x.model === c.model && x.priceEur === c.priceEur);
    if (g) g.cars.push(c);
    else out.push({ model: c.model, priceEur: c.priceEur, seats: c.seats, cars: [c] });
  }
  return out;
}

function resolve(lang: string, rental: string): { lang: Lang; t: RentalPageText } | null {
  if (!(RENTAL_LANGS as readonly string[]).includes(lang)) return null;
  const l = lang as Lang;
  if (RENTAL_SLUGS[l] !== rental) return null;
  const locale = l === "ar" ? "en-US" : l;
  const fmt = (n: number) => n.toLocaleString(locale);
  return { lang: l, t: RENTAL_PAGE[l]({ ...VALS, delivery: fmt(RENTAL_DELIVERY_OUTSIDE_MAD) }) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, rental } = await params;
  const r = resolve(lang, rental);
  if (!r) return {};
  const url = `${SITE_URL}${rentalPath(r.lang)}`;
  return {
    title: { absolute: r.t.title },
    description: r.t.description,
    alternates: rentalAlternates(SITE_URL, r.lang),
    openGraph: {
      title: r.t.title,
      description: r.t.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: r.lang,
      images: [{ url: "/img/rental/06-kia-sportage-silver.webp", width: 900, height: 600, alt: r.t.alt("Kia Sportage", rentalColour("silver", r.lang)) }],
    },
  };
}

export default async function LocalizedCarRentalPage({ params }: Props) {
  const { lang, rental } = await params;
  const r = resolve(lang, rental);
  if (!r) notFound();
  const { t } = r;
  const L = r.lang as LanguageCode;
  const home = `/${L}`;
  const pageUrl = `${SITE_URL}${rentalPath(L)}`;
  const fmtMad = (n: number) => n.toLocaleString(L === "ar" ? "en-US" : L);
  const C = RENTAL_CONV[L];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}${home}` },
          { "@type": "ListItem", position: 2, name: t.crumb, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        name: t.serviceName,
        serviceType: "Car rental",
        description: t.serviceDesc,
        url: pageUrl,
        inLanguage: L,
        areaServed: "Morocco",
        provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice: String(VALS.from),
          highPrice: String(VALS.max),
          offerCount: String(RENTAL_CARS.length),
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(VALS.from),
            priceCurrency: "EUR",
            unitCode: "DAY",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" },
          },
        },
      },
      {
        "@type": "FAQPage",
        inLanguage: L,
        mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div dir={L === "ar" ? "rtl" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero rental-hero">
        <div className="container rental-hero-grid">
          <div className="rental-hero-text">
            <div className="breadcrumb">
              <Link href={home}>{t.home}</Link>
              <span className="breadcrumb-sep">{"/"}</span>
              <span>{t.crumb}</span>
            </div>
            <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
            <span className="section-label" style={{ color: "var(--gold)" }}>{t.label}</span>
            <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>{t.h1}</h1>
            <p className="hero-sub">{t.sub}</p>
            <div className="rental-hero-cta">
              <a href="#cars" className="btn btn-gold btn-lg">{C.chooseCar}</a>
              <button className="btn btn-outline-white btn-lg" data-wa={t.waGeneric}>{C.askWa}</button>
            </div>
            <p className="rental-hero-rating"><span aria-hidden="true">★★★★★</span> {C.rating}</p>
          </div>
          <div className="rental-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={HERO.img} alt={t.alt(rentalModel(HERO.model, L), rentalColour(HERO.colour, L))} width={900} height={600} fetchPriority="high" />
            <span className="rental-hero-price">{t.fromPerDay(VALS.from)}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <p style={{ maxWidth: "820px", fontSize: "17px", lineHeight: 1.7 }}>{t.intro}</p>
          <ul className="listing-includes" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "8px 24px", marginTop: "24px", maxWidth: "900px" }}>
            {t.includes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <div id="cars" style={{ scrollMarginTop: "90px" }}>
      {CATEGORY_ORDER.map((key) => {
        const models = groupByModel(RENTAL_CARS.filter((c) => c.category === key));
        if (models.length === 0) return null;
        const cat = t.cats[key];
        return (
          <section className="section" key={key} style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-label">{t.fromPerDay(Math.min(...models.map((m) => m.priceEur)))}</span>
                  <h2 className="heading-lg">{cat.title}</h2>
                  <p style={{ color: "var(--muted)", marginTop: "8px" }}>{cat.note}</p>
                </div>
              </div>
              <div className="listing-grid">
                {models.map((m) => {
                  const model = rentalModel(m.model, L);
                  return (
                    <RentalModelCard
                      key={m.model}
                      title={model}
                      badge={cat.title}
                      tags={[t.seats(m.seats), t.minDaysTag]}
                      includes={t.cardIncludes}
                      fromWord={t.fromWord}
                      price={`${t.eur(m.priceEur)} (${fmtMad(m.priceEur * MAD_PER_EUR)} MAD)`}
                      perDayLine={t.perDayLine(m.priceEur, m.priceEur * RENTAL_MIN_DAYS)}
                      weekLine={C.week(t.eur(m.priceEur * 7))}
                      bookLabel={t.book}
                      colourLabel={C.colour}
                      variants={m.cars.map((car) => {
                        const colour = rentalColour(car.colour, L);
                        return {
                          id: car.id,
                          colourLabel: colour,
                          swatch: RENTAL_SWATCH[car.colour] ?? "#888",
                          img: car.img,
                          alt: t.alt(model, colour),
                          wa: t.waCar(model, colour, car.priceEur),
                          rental: JSON.stringify({
                            model,
                            colour,
                            priceEur: car.priceEur,
                            minDays: RENTAL_MIN_DAYS,
                            deliveryOutsideMad: RENTAL_DELIVERY_OUTSIDE_MAD,
                          }),
                        };
                      })}
                    />
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
      </div>

      <section className="section" style={{ background: "var(--grey-100)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{t.howLabel}</span>
              <h2 className="heading-lg">{t.howH2}</h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            {t.steps.map((s) => (
              <div key={s.h}>
                <h3 style={{ fontSize: "1.05em", marginBottom: "8px" }}>{s.h}</h3>
                <p style={{ color: "var(--muted)" }}>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "60px", alignItems: "start" }}>
            <div>
              <span className="section-label">{t.rentLabel}</span>
              <h2 className="heading-lg">{t.rentH2}</h2>
              <p style={{ marginTop: "16px", lineHeight: 1.7 }}>
                {t.rentText.before}
                <Link href={`/${L}/airport-transfers`}>{t.rentText.airport}</Link>
                {t.rentText.mid}
                <Link href={`/${L}/day-trips`}>{t.rentText.dayTrips}</Link>
                {t.rentText.mid2}
                <Link href={`/${L}/multi-day-tours`}>{t.rentText.tours}</Link>
                {t.rentText.after}
              </p>
            </div>
            <div>
              <span className="section-label">{t.faqLabel}</span>
              <div className="faq-list mt-24">
                {t.faqs.map((f) => (
                  <div className="faq-item" key={f.q}>
                    <div className="faq-question">
                      {f.q}
                      <span className="faq-icon">{"+"}</span>
                    </div>
                    <div className="faq-answer">{f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{t.ctaH2}</h2>
          <p>{t.ctaP}</p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa={t.waGeneric}>
              {t.ctaBtn}
            </button>
          </div>
        </div>
      </section>
      <RentalStickyBar price={t.fromPerDay(VALS.from)} label={C.sticky} />
    </div>
  );
}
