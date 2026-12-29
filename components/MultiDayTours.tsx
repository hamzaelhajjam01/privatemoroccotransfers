import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";
import { getLocalizedPlace, type LanguageCode } from "@/lib/i18n";
import { FOUR_DAY_LUXURY_FEATURE, MULTI_DAY_COPY, MULTI_DAY_LANGS, MULTI_DAY_TOURS, multiDayPath } from "@/lib/multi-day-tours";

export function multiDayMetadata(lang: LanguageCode): Metadata {
  const c = MULTI_DAY_COPY[lang];
  const url = `${SITE_URL}${multiDayPath(lang)}`;
  const languages: Record<string, string> = {};
  for (const l of MULTI_DAY_LANGS) languages[l] = `${SITE_URL}${multiDayPath(l)}`;
  languages["x-default"] = `${SITE_URL}${multiDayPath("en")}`;
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: { canonical: url, languages },
    openGraph: { title: c.metaTitle, description: c.metaDesc, url, siteName: SITE_NAME, type: "website" },
  };
}

const NUM: Record<LanguageCode, string> = {
  en: "en-GB", fr: "fr-FR", es: "es-ES", it: "it-IT", de: "de-DE", ar: "en-GB", pt: "pt-PT", nl: "nl-NL",
};

export default function MultiDayTours({ lang }: { lang: LanguageCode }) {
  const c = MULTI_DAY_COPY[lang];
  const lux = FOUR_DAY_LUXURY_FEATURE[lang];
  const prefix = lang === "en" ? "" : `/${lang}`;
  const homeUrl = prefix || "/";
  const calcUrl = `${prefix}/calculator`;
  const pageUrl = `${SITE_URL}${multiDayPath(lang)}`;
  const fmt = (n: number) => n.toLocaleString(NUM[lang]);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: c.home, item: `${SITE_URL}${homeUrl === "/" ? "" : homeUrl}` },
      { "@type": "ListItem", position: 2, name: c.breadcrumb, item: pageUrl },
    ],
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.schemaName,
    description: c.schemaDesc,
    url: pageUrl,
    inLanguage: lang,
    provider: { "@id": `${SITE_URL}/#service` },
    areaServed: { "@type": "Country", name: "Morocco" },
    offers: {
      "@type": "Offer",
      price: Math.min(...MULTI_DAY_TOURS.map((t) => t.priceEur)),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: pageUrl,
    },
  };

  const luxuryTripLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: lux.heading,
    description: lux.lead,
    url: `${pageUrl}#signature-4-day-luxury`,
    inLanguage: lang,
    touristType: "Private Luxury Tour",
    itinerary: {
      "@type": "ItemList",
      numberOfItems: lux.days.length,
      itemListElement: lux.days.map((d, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${d.label}: ${d.title}`,
        description: `${d.desc} (${d.stay})`,
      })),
    },
    offers: [
      {
        "@type": "Offer",
        name: lux.driverLabel,
        price: "740",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: lux.luxuryLabel,
        price: "1910",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
    ],
  };

  return (
    <div dir={lang === "ar" ? "rtl" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(luxuryTripLd) }} />
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={homeUrl}>{c.home}</Link>
            <span className="breadcrumb-sep">{"/"}</span>
            <span>{c.breadcrumb}</span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <h1 className="heading-xl" style={{ color: "var(--white)" }}>
            {c.h1}
          </h1>
          <p className="hero-sub">{c.sub}</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{c.sectionTag}</span>
              <h2 className="heading-lg">{c.sectionH2}</h2>
            </div>
            <Link href={calcUrl} className="btn btn-outline">
              {c.calc}
            </Link>
          </div>
          <div className="listing-grid">
            {MULTI_DAY_TOURS.map((t) => (
              <div className="listing-card" key={t.title.en}>
                <div className="listing-img" data-bg={t.img}>
                  <span className="listing-badge">{t.days[lang]}</span>
                  <span className="listing-fixed-badge">{c.fixed}</span>
                </div>
                <div className="listing-body">
                  <h3 className="listing-title">
                    {lang === "en" && t.enPage ? <Link href={t.enPage}>{t.title.en}</Link> : t.title[lang]}
                  </h3>
                  <div className="listing-features">
                    {t.places.map((p) => (
                      <span className="feature-tag" key={p}>
                        {getLocalizedPlace(p, lang)}
                      </span>
                    ))}
                  </div>
                  <ul className="listing-includes">
                    {t.includes[lang].map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                  {lang === "en" && t.enNote ? (
                    <p style={{ margin: "14px 0 16px", fontSize: "15px" }}>
                      {`${t.enNote.text} `}
                      <Link href={t.enNote.href} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{t.enNote.label}</Link>
                    </p>
                  ) : null}
                  <div className="listing-footer">
                    <div>
                      <div className="listing-price-from">{c.from}</div>
                      <div className="listing-price-amount">
                        {`€${fmt(t.priceEur)} (${fmt(t.priceMad)} MAD)`}
                      </div>
                      <div className="listing-price-unit">{c.perVehicle}</div>
                    </div>
                    <button className="btn btn-black" data-wa={t.wa[lang]} data-route={t.title[lang]}>
                      {c.book}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <p style={{ fontSize: "0.9rem", color: "var(--grey-500)" }}>
              {c.notSee}
              <Link href={calcUrl} style={{ color: "var(--gold-deep)", fontWeight: "500" }}>
                {c.calcLink}
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section id="signature-4-day-luxury" className="section" style={{ background: "var(--sand)", borderTop: "1px solid var(--rule)", scrollMarginTop: "112px" }}>
        <div className="container">
          <div style={{ maxWidth: "780px", marginBottom: "32px" }}>
            <span className="section-label label-gold">{lux.kicker}</span>
            <h2 className="heading-lg" style={{ marginTop: "8px", marginBottom: "12px" }}>{lux.heading}</h2>
            <p style={{ color: "var(--grey-600)", lineHeight: 1.6, margin: 0 }}>{lux.lead}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "18px", marginBottom: "28px" }}>
            {lux.days.map((d) => (
              <div key={d.label} style={{ background: "#fff", border: "1px solid var(--rule)", padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                  <span className="mono" style={{ background: "var(--ink)", color: "#fff", padding: "3px 8px", fontSize: "11px" }}>{d.label}</span>
                  <span className="mono" style={{ color: "var(--gold-deep)", fontSize: "12px" }}>{d.drive}</span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 600, margin: "0 0 8px", lineHeight: 1.35 }}>{d.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--grey-600)", lineHeight: 1.55, margin: "0 0 12px" }}>{d.desc}</p>
                <div style={{ fontSize: "12.5px", fontWeight: 500, color: "var(--gold-deep)", borderTop: "1px solid var(--rule)", paddingTop: "10px" }}>{d.stay}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "#fff", border: "1px solid var(--gold)", padding: "24px" }}>
            <span className="section-label" style={{ display: "block", marginBottom: "14px" }}>{lux.tiersTitle}</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", marginBottom: "16px" }}>
              <div style={{ border: "1px solid var(--rule)", padding: "18px", background: "#fff" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--grey-600)" }}>{lux.driverLabel}</div>
                <div style={{ fontSize: "22px", fontWeight: 600, margin: "6px 0 8px", color: "var(--ink)" }}>{lux.driverPrice}</div>
                <p style={{ fontSize: "13.5px", color: "var(--grey-600)", lineHeight: 1.5, margin: 0 }}>{lux.driverNote}</p>
              </div>
              <div style={{ border: "1px solid var(--gold)", padding: "18px", background: "var(--sand)" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--gold-deep)" }}>{lux.luxuryLabel}</div>
                <div style={{ fontSize: "22px", fontWeight: 600, margin: "6px 0 8px", color: "var(--ink)" }}>{lux.luxuryPrice}</div>
                <p style={{ fontSize: "13.5px", color: "var(--grey-700)", lineHeight: 1.5, margin: "0 0 8px" }}>{lux.luxuryNote}</p>
                <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--gold-deep)", lineHeight: 1.45, margin: 0 }}>{lux.royalNote}</p>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "14px" }}>
              <p style={{ fontSize: "12.5px", color: "var(--grey-500)", margin: 0, maxWidth: "640px" }}>{lux.excludesNote}</p>
              <button className="btn btn-gold" data-wa={lux.waMsg} data-route={lux.heading}>
                {lux.waBtn}
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{c.ctaH2}</h2>
          <p>{c.ctaP}</p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa={c.ctaWaText}>
              {c.ctaWa}
            </button>
            <Link href={calcUrl} className="btn btn-outline-white btn-lg">
              {c.calc}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
