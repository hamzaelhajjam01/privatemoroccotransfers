import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import routesData from "@/content/routes.json";
import {
  SITE_NAME,
  SITE_URL,
  whatsappUrl,
  buildMultilingualAlternates,
} from "@/lib/site";
import { detectRouteDirection } from "@/lib/route-copy";
import { getLocalizedRouteContent } from "@/lib/route-i18n";
import {
  type IntlLang,
  getRouteUiDict,
  getCityDescription,
  formatDistanceForLang,
  formatDurationForLang,
  interpolateTemplate,
  translateHighway,
  translateHighlight,
  buildIntlMetaTitle,
  buildIntlMetaDescription,
  buildMergedFaqs,
} from "@/lib/intl-route-content";
import { hasDirectRailLink } from "@/lib/rail-network";
import { EUR_RATE } from "@/lib/pricing";
import Icon from "@/components/Icon";
import VehiclePriceTag from "@/components/VehiclePriceTag";
import Reviews from "@/components/Reviews";
import { getReviews } from "@/content/reviews";
import RouteBookingCard from "@/components/RouteBookingCard";
import StickyMobileBookingBar from "@/components/StickyMobileBookingBar";
import { LanguageCode, getLocalizedPlace } from "@/lib/i18n";

export type RouteItem = {
  slug: string;
  from: string;
  to: string;
  fromRaw?: string;
  toRaw?: string;
  distance: string;
  duration: string;
  price_sedan: number;
  price_van: number;
  price_minibus: number;
  highway?: string;
  highlights?: string[];
  faqs?: { q: string; a: string }[];
  popular?: boolean;
};

const ALL_ROUTES = routesData as RouteItem[];
const SUPPORTED_LANGS: IntlLang[] = ["es", "it", "de", "ar", "pt", "nl"];

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export const dynamicParams = true;

export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  const popularRoutes = ALL_ROUTES.filter((r) => r.popular);
  for (const lang of SUPPORTED_LANGS) {
    for (const r of popularRoutes) {
      params.push({ lang, slug: r.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!SUPPORTED_LANGS.includes(lang as IntlLang)) return {};

  const route = ALL_ROUTES.find((r) => r.slug === slug);
  if (!route) return {};

  const intlLang = lang as IntlLang;
  const fromName = getLocalizedPlace(route.from, intlLang as LanguageCode);
  const toName = getLocalizedPlace(route.to, intlLang as LanguageCode);
  const i18nContent = getLocalizedRouteContent(lang, route.slug, route);

  const title = buildIntlMetaTitle({
    fromLocal: fromName,
    toLocal: toName,
    priceSedan: route.price_sedan,
    lang: intlLang,
    customH1: i18nContent?.h1,
  });

  const description = buildIntlMetaDescription({
    fromLocal: fromName,
    toLocal: toName,
    distance: route.distance,
    duration: route.duration,
    priceSedan: route.price_sedan,
    lang: intlLang,
  });

  const canonicalUrl = `${SITE_URL}/${intlLang}/transfers/${route.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: buildMultilingualAlternates(`/transfers/${route.slug}`, intlLang as LanguageCode),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: "/img/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${fromName} → ${toName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/img/og-image.jpg"],
    },
  };
}

export default async function LocalizedRoutePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!SUPPORTED_LANGS.includes(lang as IntlLang)) notFound();

  const route = ALL_ROUTES.find((r) => r.slug === slug);
  if (!route) notFound();

  const intlLang = lang as IntlLang;
  const u = getRouteUiDict(intlLang);
  const isRtl = intlLang === "ar";
  const fromName = getLocalizedPlace(route.from, intlLang as LanguageCode);
  const toName = getLocalizedPlace(route.to, intlLang as LanguageCode);
  const highwayLocal = translateHighway(route.highway, intlLang);
  const distanceLocal = formatDistanceForLang(route.distance, intlLang);
  const durationLocal = formatDurationForLang(route.duration, intlLang);
  const i18nContent = getLocalizedRouteContent(intlLang, route.slug, route);

  const tplVars = {
    from: fromName,
    to: toName,
    distance: distanceLocal,
    duration: durationLocal,
    highway: highwayLocal,
    price: route.price_sedan,
    price_sedan: route.price_sedan,
    price_van: route.price_van,
    price_minibus: route.price_minibus,
  };

  const h1Text = i18nContent?.h1 || interpolateTemplate(u.hero.h1, tplVars);
  const heroSubText = i18nContent?.heroSub || interpolateTemplate(u.hero.sub, tplVars);
  const directAnswerText = interpolateTemplate(u.directAnswer, tplVars);

  const direction = detectRouteDirection(route.from, route.to);
  const dirBlock = u.journey.directionCopy[direction];
  const translatedHighlights = (route.highlights || []).map((h) =>
    translateHighlight(h, {
      lang: intlLang,
      distance: route.distance,
      duration: route.duration,
      highway: route.highway,
      priceSedan: route.price_sedan,
    })
  );

  const originCity = getCityDescription(route.from, intlLang);
  const destCity = getCityDescription(route.to, intlLang);
  const estLabel =
    intlLang === "ar"
      ? "تقديري"
      : intlLang === "de"
      ? "ca."
      : intlLang === "it"
      ? "stima"
      : intlLang === "nl"
      ? "gesch."
      : "est.";
  const hasRail = hasDirectRailLink(route.from, route.to);
  const trainRowData = hasRail
    ? u.comparison.rows.train.railAvailable
    : u.comparison.rows.train.railUnavailable;

  const { faqs: finalFaqs } = buildMergedFaqs({
    fromEn: route.from,
    toEn: route.to,
    fromLocal: fromName,
    toLocal: toName,
    distance: route.distance,
    duration: route.duration,
    highway: route.highway,
    priceSedan: route.price_sedan,
    priceVan: route.price_van,
    priceMinibus: route.price_minibus,
    lang: intlLang,
    i18nContent,
  });

  // Related transfers: prioritize routes starting from the same city, then destination matches, then popular routes
  const fromMatches = ALL_ROUTES.filter(
    (r) => r.slug !== route.slug && r.from.toLowerCase() === route.from.toLowerCase()
  );
  const toMatches = ALL_ROUTES.filter(
    (r) =>
      r.slug !== route.slug &&
      r.from.toLowerCase() !== route.from.toLowerCase() &&
      r.to.toLowerCase() === route.to.toLowerCase()
  );
  const combinedMatches = [...fromMatches, ...toMatches].slice(0, 4);
  const fallbackRoutes =
    combinedMatches.length < 4
      ? [
          ...combinedMatches,
          ...ALL_ROUTES.filter(
            (r) =>
              r.popular &&
              r.slug !== route.slug &&
              !combinedMatches.some((rel) => rel.slug === r.slug)
          ),
        ].slice(0, 4)
      : combinedMatches;

  const routeUrl = `${SITE_URL}/${intlLang}/transfers/${route.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: finalFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: u.breadcrumbHome, item: `${SITE_URL}/${intlLang}` },
          { "@type": "ListItem", position: 2, name: u.breadcrumbTransfers, item: `${SITE_URL}/${intlLang}/transfers` },
          { "@type": "ListItem", position: 3, name: `${fromName} → ${toName}`, item: routeUrl },
        ],
      },
      {
        "@type": "Service",
        name: h1Text,
        description: heroSubText,
        image: `${SITE_URL}/cars/mercedes-vito.webp`,
        url: routeUrl,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_NAME,
        },
        offers: [
          {
            "@type": "Offer",
            name: `${u.pricing.sedan} (${u.pricing.sedanPax}) — ${fromName} → ${toName}`,
            price: route.price_sedan,
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: routeUrl,
          },
          {
            "@type": "Offer",
            name: `${u.pricing.van} (${u.pricing.vanPax}) — ${fromName} → ${toName}`,
            price: route.price_van,
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: routeUrl,
          },
          {
            "@type": "Offer",
            name: `${u.pricing.minibus} (${u.pricing.minibusPax}) — ${fromName} → ${toName}`,
            price: route.price_minibus,
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: routeUrl,
          },
        ],
      },
      {
        "@type": "TaxiService",
        name: h1Text,
        description: heroSubText,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Morocco",
        },
      },
    ],
  };

  const thAlign = isRtl ? "right" : "left";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Hero Header */}
      <div className="page-hero rh">
        <div className="container rh-grid">
          <div className="breadcrumb">
            <Link href={`/${intlLang}`}>{u.breadcrumbHome}</Link>
            <span className="breadcrumb-sep">/</span>
            <Link href={`/${intlLang}/transfers`}>{u.breadcrumbTransfers}</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{fromName} → {toName}</span>
          </div>
          <div className="hero-rule" style={{ marginBottom: "24px" }}></div>
          <span className="section-label label-gold" style={{ marginBottom: "16px", display: "inline-block" }}>
            {u.hero.tag}
          </span>
          <h1 className="heading-xl" style={{ color: "var(--white)", maxWidth: "980px" }}>
            {h1Text}
          </h1>
          <RouteBookingCard
            lang={intlLang}
            from={fromName}
            to={toName}
            routeEn={`${route.from} → ${route.to}`}
            prices={[route.price_sedan, route.price_van, route.price_minibus]}
          />
          <p className="hero-sub" style={{ maxWidth: "750px", marginTop: "18px" }}>
            {heroSubText}
          </p>

          {/* Quick Route Facts Strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px 32px",
              marginTop: "32px",
              padding: "18px 24px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid var(--rule-dark)",
              maxWidth: "850px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Icon name="clock" size={16} />
              <span style={{ fontSize: "15px", color: "var(--muted)" }}>
                {u.hero.durBadge}: <strong style={{ color: "var(--white)" }}>~{durationLocal}</strong>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Icon name="map-pin" size={16} />
              <span style={{ fontSize: "15px", color: "var(--muted)" }}>
                {u.hero.distBadge}: <strong style={{ color: "var(--white)" }}>{distanceLocal}</strong>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Icon name="car" size={16} />
              <span style={{ fontSize: "15px", color: "var(--muted)" }}>
                {u.hero.routeBadge}: <strong style={{ color: "var(--white)" }}>{highwayLocal}</strong>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Icon name="shield-check" size={16} />
              <span style={{ fontSize: "15px", color: "var(--white)" }}>
                {u.hero.insuredBadge}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Direct-Answer AEO / GEO Summary */}
      <section className="section-sm" style={{ background: "var(--sand)", borderBottom: "1px solid var(--rule)" }}>
        <div className="container">
          <p style={{ fontSize: "17px", lineHeight: 1.65, color: "var(--ink)", maxWidth: "920px", margin: 0 }}>
            {directAnswerText}
          </p>
        </div>
      </section>

      {/* 3. Fixed Price Cards & Guarantees */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{u.pricing.vehicleLabel}</span>
              <h2 className="heading-lg">
                {interpolateTemplate(u.pricing.ratesTitle, tplVars)}
              </h2>
            </div>
            <div style={{ textAlign: isRtl ? "left" : "right" }}>
              <span className="mono muted">{u.pricing.flatRateNote}</span>
              <br />
              <span className="mono" style={{ color: "var(--ink)" }}>{u.pricing.returnDiscountNote}</span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "28px",
              marginBottom: "48px",
            }}
          >
            {/* Card 1: Sedan */}
            <article className="vehicle-card" style={{ display: "flex", flexDirection: "column" }}>
              <div
                className="vehicle-img has-photo"
                style={{ backgroundImage: "url(/img/fleet-scenes/skoda-octavia.webp)", minHeight: "200px" }}
              >
                <span className="vehicle-cat">{u.pricing.sedanCat}</span>
                <span className="vehicle-fixed">{u.pricing.priceBadge}</span>
              </div>
              <div className="vehicle-body" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <p className="vehicle-kicker">{u.pricing.sedanPax}</p>
                <h3 className="vehicle-model">{u.pricing.sedan}</h3>
                <p style={{ fontSize: "15px", color: "var(--muted)", marginBottom: "18px" }}>
                  {u.pricing.sedanDesc}
                </p>
                <ul className="vehicle-specs" style={{ marginBottom: "24px" }}>
                  <li><Icon name="users" size={14} /> {u.pricing.sedanSpecs[0]}</li>
                  <li><Icon name="luggage" size={14} /> {u.pricing.sedanSpecs[1]}</li>
                  <li><Icon name="snowflake" size={14} /> {u.pricing.sedanSpecs[2]}</li>
                </ul>
                <div className="vehicle-foot" style={{ marginTop: "auto" }}>
                  <div>
                    <span className="vehicle-from">{u.pricing.perVehicle}</span>
                    <VehiclePriceTag priceEur={route.price_sedan} estLabel={estLabel} />
                  </div>
                  <a
                    href={whatsappUrl(
                      interpolateTemplate(u.pricing.waMsg, {
                        from: fromName,
                        to: toName,
                        veh: u.pricing.sedan,
                        price: route.price_sedan,
                      })
                    )}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-black"
                  >
                    {u.pricing.bookSedan}
                  </a>
                </div>
              </div>
            </article>

            {/* Card 2: Van */}
            <article
              className="vehicle-card"
              style={{
                display: "flex",
                flexDirection: "column",
                border: "2px solid var(--ink)",
                position: "relative",
                overflow: "visible",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-14px",
                  ...(isRtl ? { left: "24px" } : { right: "24px" }),
                  background: "var(--ink)",
                  color: "var(--paper)",
                  fontFamily: "var(--mono)",
                  fontWeight: 500,
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "5px 14px",
                  zIndex: 2,
                }}
              >
                {u.pricing.popularBadge}
              </div>
              <div
                className="vehicle-img has-photo"
                style={{ backgroundImage: "url(/img/fleet-scenes/mercedes-vito.webp)", minHeight: "200px" }}
              >
                <span className="vehicle-cat">{u.pricing.vanCat}</span>
                <span className="vehicle-fixed">{u.pricing.priceBadge}</span>
              </div>
              <div className="vehicle-body" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <p className="vehicle-kicker">{u.pricing.vanPax}</p>
                <h3 className="vehicle-model">{u.pricing.van}</h3>
                <p style={{ fontSize: "15px", color: "var(--muted)", marginBottom: "18px" }}>
                  {u.pricing.vanDesc}
                </p>
                <ul className="vehicle-specs" style={{ marginBottom: "24px" }}>
                  <li><Icon name="users" size={14} /> {u.pricing.vanSpecs[0]}</li>
                  <li><Icon name="luggage" size={14} /> {u.pricing.vanSpecs[1]}</li>
                  <li><Icon name="snowflake" size={14} /> {u.pricing.vanSpecs[2]}</li>
                </ul>
                <div className="vehicle-foot" style={{ marginTop: "auto" }}>
                  <div>
                    <span className="vehicle-from">{u.pricing.perVehicle}</span>
                    <VehiclePriceTag priceEur={route.price_van} estLabel={estLabel} />
                  </div>
                  <a
                    href={whatsappUrl(
                      interpolateTemplate(u.pricing.waMsg, {
                        from: fromName,
                        to: toName,
                        veh: u.pricing.van,
                        price: route.price_van,
                      })
                    )}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-black"
                  >
                    {u.pricing.bookVan}
                  </a>
                </div>
              </div>
            </article>

            {/* Card 3: Minibus */}
            <article className="vehicle-card" style={{ display: "flex", flexDirection: "column" }}>
              <div
                className="vehicle-img has-photo"
                style={{ backgroundImage: "url(/img/fleet-scenes/mercedes-sprinter.webp)", minHeight: "200px" }}
              >
                <span className="vehicle-cat">{u.pricing.minibusCat}</span>
                <span className="vehicle-fixed">{u.pricing.priceBadge}</span>
              </div>
              <div className="vehicle-body" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <p className="vehicle-kicker">{u.pricing.minibusPax}</p>
                <h3 className="vehicle-model">{u.pricing.minibus}</h3>
                <p style={{ fontSize: "15px", color: "var(--muted)", marginBottom: "18px" }}>
                  {u.pricing.minibusDesc}
                </p>
                <ul className="vehicle-specs" style={{ marginBottom: "24px" }}>
                  <li><Icon name="users" size={14} /> {u.pricing.minibusSpecs[0]}</li>
                  <li><Icon name="luggage" size={14} /> {u.pricing.minibusSpecs[1]}</li>
                  <li><Icon name="snowflake" size={14} /> {u.pricing.minibusSpecs[2]}</li>
                </ul>
                <div className="vehicle-foot" style={{ marginTop: "auto" }}>
                  <div>
                    <span className="vehicle-from">{u.pricing.perVehicle}</span>
                    <VehiclePriceTag priceEur={route.price_minibus} estLabel={estLabel} />
                  </div>
                  <a
                    href={whatsappUrl(
                      interpolateTemplate(u.pricing.waMsg, {
                        from: fromName,
                        to: toName,
                        veh: u.pricing.minibus,
                        price: route.price_minibus,
                      })
                    )}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-black"
                  >
                    {u.pricing.bookMinibus}
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* 4 Guarantees Strip */}
          <div
            style={{
              padding: "32px 36px",
              background: "var(--sand)",
              border: "1px solid var(--rule)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "28px",
            }}
          >
            {u.pricing.guarantees.map((g, idx) => (
              <div key={g.title}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <Icon name={idx === 0 ? "check" : idx === 1 ? "shield-check" : idx === 2 ? "clock" : "refresh"} size={16} />
                  <h4 style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500, margin: 0 }}>
                    {g.title}
                  </h4>
                </div>
                <p style={{ fontSize: "14px", color: "var(--muted)", margin: 0, lineHeight: 1.5 }}>
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Journey Details & Door-to-Door Route (Merged single section for template routes; preserves 20 hand-written routes intact) */}
      {i18nContent ? (
        <>
          {i18nContent.highlights && i18nContent.highlights.length > 0 && (
            <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
              <div className="container">
                <div className="section-header">
                  <div>
                    <span className="section-label">{i18nContent.highlightsTitle}</span>
                    <h2 className="heading-lg">{`${fromName} → ${toName}`}</h2>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "24px",
                  }}
                >
                  {i18nContent.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "24px",
                        background: "var(--sand)",
                        border: "1px solid var(--rule)",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--mono)",
                          fontSize: "14px",
                          color: "var(--gold-ink)",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <p style={{ fontSize: "15px", color: "var(--ink)", margin: 0, lineHeight: 1.5 }}>
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
            <div className="container">
              <div style={{ maxWidth: "820px", marginBottom: "28px" }}>
                <span className="section-label">{u.journey.overviewLabel}</span>
                <h2 className="heading-lg mt-12">{i18nContent.routeOverviewTitle}</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "18px" }}>
                  {i18nContent.routeOverview.map((paragraph, idx) => (
                    <p key={idx} style={{ fontSize: "16px", color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {i18nContent.whatToSeeItems && i18nContent.whatToSeeItems.length > 0 && (
            <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
              <div className="container">
                <div className="section-header">
                  <div>
                    <span className="section-label">{u.journey.highlightsLabel}</span>
                    <h2 className="heading-lg">{i18nContent.whatToSeeTitle}</h2>
                  </div>
                </div>
                {i18nContent.whatToSeeIntro && (
                  <p style={{ fontSize: "16px", color: "var(--muted)", maxWidth: "820px", marginBottom: "28px", lineHeight: 1.65 }}>
                    {i18nContent.whatToSeeIntro}
                  </p>
                )}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "24px",
                  }}
                >
                  {i18nContent.whatToSeeItems.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "24px",
                        background: "var(--sand)",
                        border: "1px solid var(--rule)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <span style={{ fontFamily: "var(--mono)", fontSize: "13px", color: "var(--gold-ink)" }}>
                        0{idx + 1}
                      </span>
                      <h3 style={{ fontSize: "17px", fontWeight: 500, color: "var(--ink)", margin: 0 }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: 1.55, margin: 0 }}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="container">
            <div style={{ maxWidth: "820px", marginBottom: "28px" }}>
              <span className="section-label">{dirBlock.sectionLabel}</span>
              <h2 className="heading-lg mt-12">{interpolateTemplate(dirBlock.heading, tplVars)}</h2>
              <p style={{ fontSize: "16px", color: "var(--muted)", lineHeight: 1.65, marginTop: "14px" }}>
                {interpolateTemplate(dirBlock.introParagraph, tplVars)}
              </p>
            </div>
            {translatedHighlights.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "24px",
                }}
              >
                {translatedHighlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "24px",
                      background: "var(--sand)",
                      border: "1px solid var(--rule)",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "14px",
                        color: "var(--gold-ink)",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <p style={{ fontSize: "15px", color: "var(--ink)", margin: 0, lineHeight: 1.5 }}>
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. How Your Transfer Works (3 Steps) */}
      <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{u.howItWorks.label}</span>
              <h2 className="heading-lg">{u.howItWorks.title}</h2>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "28px",
            }}
          >
            {u.howItWorks.steps.map((step, idx) => (
              <div key={idx} style={{ padding: "32px", background: "var(--sand)", border: "1px solid var(--rule)" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: "28px", color: "var(--ink)", display: "block", marginBottom: "16px" }}>
                  0{idx + 1}
                </span>
                <h3 style={{ fontSize: "18px", fontWeight: 500, marginBottom: "12px", color: "var(--ink)" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>
                  {interpolateTemplate(step.desc, tplVars)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Travel Comparison Table (Private vs Coach vs Grand Taxi vs ONCF Train) */}
      <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{u.comparison.label}</span>
              <h2 className="heading-lg">{interpolateTemplate(u.comparison.title, tplVars)}</h2>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "680px",
                fontSize: "14px",
              }}
            >
              <thead>
                <tr style={{ background: "var(--ink)", color: "var(--paper)" }}>
                  {u.comparison.columns.map((col) => (
                    <th
                      key={col}
                      style={{
                        padding: "16px 18px",
                        textAlign: thAlign,
                        fontFamily: "var(--mono)",
                        fontWeight: 500,
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid var(--rule)", background: "rgba(184, 150, 92, 0.08)" }}>
                  <td style={{ padding: "16px 18px", fontWeight: 600, color: "var(--ink)" }}>
                    {u.comparison.rows.private.name}
                  </td>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>
                    {interpolateTemplate(u.comparison.rows.private.pickup, tplVars)}
                  </td>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>
                    {interpolateTemplate(u.comparison.rows.private.schedule, tplVars)}
                  </td>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>
                    {interpolateTemplate(u.comparison.rows.private.pricing, tplVars)}
                  </td>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>
                    {interpolateTemplate(u.comparison.rows.private.comfort, tplVars)}
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--rule)" }}>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>{u.comparison.rows.coach.name}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.coach.pickup}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.coach.schedule}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.coach.pricing}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.coach.comfort}</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--rule)" }}>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>{u.comparison.rows.taxi.name}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.taxi.pickup}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.taxi.schedule}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.taxi.pricing}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>{u.comparison.rows.taxi.comfort}</td>
                </tr>
                <tr>
                  <td style={{ padding: "16px 18px", fontWeight: 500 }}>{u.comparison.rows.train.name}</td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>
                    {interpolateTemplate(trainRowData.pickup, tplVars)}
                  </td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>
                    {interpolateTemplate(trainRowData.schedule, tplVars)}
                  </td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>
                    {interpolateTemplate(trainRowData.pricing, tplVars)}
                  </td>
                  <td style={{ padding: "16px 18px", color: "var(--muted)" }}>
                    {interpolateTemplate(trainRowData.comfort, tplVars)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Origin & Destination City Overview */}
      {(originCity || destCity) && (
        <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-label">{u.cities.label}</span>
                <h2 className="heading-lg">{interpolateTemplate(u.cities.heading, tplVars)}</h2>
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "24px",
              }}
            >
              {originCity && (
                <div style={{ padding: "28px", background: "var(--sand)", border: "1px solid var(--rule)" }}>
                  <span className="section-label" style={{ marginBottom: "10px", display: "inline-block" }}>
                    {u.cities.originBadge}
                  </span>
                  <h3 style={{ fontSize: "22px", fontWeight: 500, marginBottom: "12px", color: "var(--ink)" }}>
                    {originCity.title}
                  </h3>
                  <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>
                    {originCity.summary}
                  </p>
                </div>
              )}
              {destCity && (
                <div style={{ padding: "28px", background: "var(--sand)", border: "1px solid var(--rule)" }}>
                  <span className="section-label" style={{ marginBottom: "10px", display: "inline-block" }}>
                    {u.cities.destBadge}
                  </span>
                  <h3 style={{ fontSize: "22px", fontWeight: 500, marginBottom: "12px", color: "var(--ink)" }}>
                    {destCity.title}
                  </h3>
                  <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>
                    {destCity.summary}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 8. Multi-Day / Sahara CTA Band */}
      <section className="section dark" style={{ borderTop: "1px solid var(--rule-dark)" }}>
        <div className="container">
          <div style={{ maxWidth: "780px" }}>
            <span className="section-label" style={{ color: "var(--muted)", marginBottom: "16px", display: "inline-block" }}>
              {u.multiDay.label}
            </span>
            <h2 className="heading-lg" style={{ color: "var(--white)", marginBottom: "20px" }}>
              {u.multiDay.title}
            </h2>
            <p className="statement muted" style={{ fontSize: "18px", lineHeight: 1.45, marginBottom: "28px" }}>
              {u.multiDay.body}
            </p>
            <div>
              <Link
                href={`/${intlLang}/multi-day-tours`}
                className="btn btn-white"
                style={{ minWidth: "240px" }}
              >
                {u.multiDay.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Real Google reviews (content/reviews.ts) */}
      <Reviews items={getReviews(intlLang)} />

      {/* 9. FAQ Section (1:1 synced with FAQPage JSON-LD) */}
      {finalFaqs.length > 0 && (
        <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <div className="section-header" style={{ display: "block", paddingBottom: "24px", marginBottom: "32px" }}>
              <span className="section-label" style={{ display: "block", marginBottom: "12px" }}>
                {u.faqs.label}
              </span>
              <h2 className="heading-lg">
                {i18nContent?.faqsTitle || interpolateTemplate(u.faqs.title, tplVars)}
              </h2>
            </div>
            <div className="faq-list">
              {finalFaqs.map((faq, idx) => (
                <div key={idx} className="faq-item">
                  <div className="faq-question">
                    <span>{faq.q}</span>
                    <span className="faq-icon">+</span>
                  </div>
                  <div className="faq-answer">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Other Transfers From X */}
      {fallbackRoutes.length > 0 && (
        <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-label">{u.related.label}</span>
                <h2 className="heading-lg">{interpolateTemplate(u.related.title, tplVars)}</h2>
              </div>
              <Link href={`/${intlLang}/transfers`} className="btn btn-outline">
                {u.related.viewAll}
              </Link>
            </div>
            <div className="listing-grid">
              {fallbackRoutes.map((rel) => {
                const relFrom = getLocalizedPlace(rel.from, intlLang as LanguageCode);
                const relTo = getLocalizedPlace(rel.to, intlLang as LanguageCode);
                return (
                  <div key={rel.slug} className="listing-card">
                    <div
                      className="listing-img"
                      style={{
                        backgroundImage: rel.slug.includes("essaouira")
                          ? "url(/img/routes/marrakech-essaouira.webp)"
                          : rel.slug.includes("agadir")
                          ? "url(/img/routes/marrakech-agadir.webp)"
                          : "url(/img/hero-city-to-city.webp)",
                      }}
                    >
                      <span className="listing-badge">{u.related.badge}</span>
                      <span className="listing-fixed-badge">{u.related.fixedBadge}</span>
                    </div>
                    <div className="listing-body">
                      <h3 className="listing-title">
                        <Link href={`/${intlLang}/transfers/${rel.slug}`}>
                          {relFrom} → {relTo}
                        </Link>
                      </h3>
                      <div className="listing-features">
                        <span className="feature-tag">{formatDistanceForLang(rel.distance, intlLang)}</span>
                        <span className="feature-tag">~{formatDurationForLang(rel.duration, intlLang)}</span>
                        <span className="feature-tag">{u.related.vanSedanTag}</span>
                      </div>
                      <ul className="listing-includes">
                        {u.related.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div className="listing-footer">
                        <div>
                          <div className="listing-price-from">{u.related.fromLabel}</div>
                          <div className="listing-price-amount">
                            €{rel.price_sedan} {estLabel} ({Math.round(rel.price_sedan * EUR_RATE)} MAD)
                          </div>
                        </div>
                        <Link
                          href={`/${intlLang}/transfers/${rel.slug}`}
                          className="btn btn-gold"
                          style={{ padding: "10px 18px", fontSize: "0.72rem" }}
                        >
                          {u.related.detailsBtn}
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 11. Bottom Booking CTA Band */}
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{u.cta.title}</h2>
          <p>{u.cta.sub}</p>
          <div className="cta-buttons">
            <a
              href={whatsappUrl(
                interpolateTemplate(u.pricing.waMsg, {
                  from: fromName,
                  to: toName,
                  veh: u.pricing.sedan,
                  price: route.price_sedan,
                })
              )}
              target="_blank"
              rel="noopener"
              className="btn btn-gold btn-lg no-ring"
            >
              <Icon name="whatsapp" size={18} /> {u.cta.btn}
            </a>
            <Link href={`/${intlLang}/transfers`} className="btn btn-outline-white btn-lg">
              {u.cta.all}
            </Link>
          </div>
        </div>
      </section>

      <StickyMobileBookingBar
        from={fromName}
        to={toName}
        priceSedan={route.price_sedan}
        waUrl={whatsappUrl(
          interpolateTemplate(u.pricing.waMsg, {
            from: fromName,
            to: toName,
            veh: u.pricing.sedan,
            price: route.price_sedan,
          })
        )}
        fromLabel={u.cta.stickyFromLabel}
        estLabel={estLabel}
        bookLabel={u.cta.stickyBookLabel}
        ariaLabel={u.cta.stickyAriaLabel}
      />
    </div>
  );
}
