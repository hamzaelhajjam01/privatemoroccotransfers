import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { LanguageCode } from "@/lib/i18n";
import { RENTAL_LANGS, RENTAL_SLUGS, rentalAlternates, rentalColour, rentalModel, rentalPath } from "@/lib/rental-i18n";
import { RENTAL_PAGE, type RentalPageText } from "@/content/rental-page-i18n";
import {
  RENTAL_CARS,
  RENTAL_MIN_DAYS,
  RENTAL_DEPOSIT_MAD,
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
  depositEur: Math.round(RENTAL_DEPOSIT_MAD / MAD_PER_EUR / 5) * 5,
  deliveryEur: Math.round(RENTAL_DELIVERY_OUTSIDE_MAD / MAD_PER_EUR / 5) * 5,
};
const CATEGORY_ORDER: RentalCategory[] = ["Economy", "Compact", "SUV", "Large SUV"];

function resolve(lang: string, rental: string): { lang: Lang; t: RentalPageText } | null {
  if (!(RENTAL_LANGS as readonly string[]).includes(lang)) return null;
  const l = lang as Lang;
  if (RENTAL_SLUGS[l] !== rental) return null;
  const locale = l === "ar" ? "en-US" : l;
  const fmt = (n: number) => n.toLocaleString(locale);
  return { lang: l, t: RENTAL_PAGE[l]({ ...VALS, deposit: fmt(RENTAL_DEPOSIT_MAD), delivery: fmt(RENTAL_DELIVERY_OUTSIDE_MAD) }) };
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
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={home}>{t.home}</Link>
            <span className="breadcrumb-sep">{"/"}</span>
            <span>{t.crumb}</span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label" style={{ color: "var(--gold)" }}>{t.label}</span>
          <h1 className="heading-xl mt-16" style={{ color: "var(--white)" }}>{t.h1}</h1>
          <p className="hero-sub">{t.sub}</p>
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

      {CATEGORY_ORDER.map((key) => {
        const cars = RENTAL_CARS.filter((c) => c.category === key);
        if (cars.length === 0) return null;
        const cat = t.cats[key];
        return (
          <section className="section" key={key} style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-label">{t.fromPerDay(Math.min(...cars.map((c) => c.priceEur)))}</span>
                  <h2 className="heading-lg">{cat.title}</h2>
                  <p style={{ color: "var(--muted)", marginTop: "8px" }}>{cat.note}</p>
                </div>
              </div>
              <div className="listing-grid">
                {cars.map((car) => {
                  const model = rentalModel(car.model, L);
                  const colour = rentalColour(car.colour, L);
                  return (
                    <div className="listing-card" key={car.id}>
                      <div className="listing-img" style={{ aspectRatio: "3 / 2", backgroundColor: "#141414", overflow: "hidden" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={car.img}
                          alt={t.alt(model, colour)}
                          width={900}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <span className="listing-badge" style={{ zIndex: 1 }}>{cat.title}</span>
                      </div>
                      <div className="listing-body">
                        <h3 className="listing-title">{`${model} · ${colour}`}</h3>
                        <div className="listing-features">
                          <span className="feature-tag">{t.seats(car.seats)}</span>
                          <span className="feature-tag">{colour}</span>
                          <span className="feature-tag">{t.minDaysTag}</span>
                        </div>
                        <ul className="listing-includes">
                          {t.cardIncludes.map((i) => (
                            <li key={i}>{i}</li>
                          ))}
                        </ul>
                        <div className="listing-footer">
                          <div>
                            <div className="listing-price-from">{t.fromWord}</div>
                            <div className="listing-price-amount">{`${t.eur(car.priceEur)} (${fmtMad(car.priceEur * MAD_PER_EUR)} MAD)`}</div>
                            <div className="listing-price-unit">{t.perDayLine(car.priceEur, car.priceEur * RENTAL_MIN_DAYS)}</div>
                          </div>
                          <button
                            className="btn btn-black"
                            data-wa={t.waCar(model, colour, car.priceEur)}
                            data-rental={JSON.stringify({
                              model,
                              colour,
                              priceEur: car.priceEur,
                              minDays: RENTAL_MIN_DAYS,
                              deliveryOutsideMad: RENTAL_DELIVERY_OUTSIDE_MAD,
                            })}
                          >
                            {t.book}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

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
    </div>
  );
}
