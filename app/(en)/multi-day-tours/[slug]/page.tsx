import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import IncludedPerks from "@/components/IncludedPerks";
import Reviews from "@/components/Reviews";
import StickyDayRateBar from "@/components/StickyDayRateBar";
import { DESERT_TOUR_EUR, DESERT_TOUR_MAD, DESERT_TOUR_SLUGS, DESERT_TOURS } from "@/lib/desert-tours";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DESERT_TOUR_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = DESERT_TOURS.find((t) => t.slug === slug);
  if (!tour) return {};
  const url = `${SITE_URL}/multi-day-tours/${slug}`;
  const images = [{ url: `${tour.hero.src}-1200.webp`, width: 1200, height: 783 }];
  return {
    title: { absolute: tour.metaTitle },
    description: tour.metaDesc,
    alternates: { canonical: url },
    openGraph: { title: tour.metaTitle, description: tour.metaDesc, url, siteName: SITE_NAME, type: "website", images },
    twitter: { card: "summary_large_image", title: tour.metaTitle, description: tour.metaDesc, images: images.map((i) => i.url) },
  };
}

const PRICE = `€${DESERT_TOUR_EUR}`;

const HERO_POINTS = [
  "Only your group, same driver all the way",
  "Fuel, tolls and the driver's room included",
  "No shop stops, or the ride is free",
];
const INCLUDED = [
  "Your own air-conditioned car and driver",
  "The same driver from start to finish, speaking English and French",
  "Fuel and all tolls",
  "The driver's room and meals",
  "Pickup and drop-off at your hotel, or the nearest medina gate",
  "Child seats, free",
  "Photo, coffee and lunch stops where you want them",
];
const NOT_INCLUDED = [
  "Your hotels and desert camp",
  "Your meals",
  "Camel rides, quads and entrance tickets",
  "Local guides inside the medinas",
  "Tips, which are welcome but never required",
];

export default async function DesertTourPage({ params }: Props) {
  const { slug } = await params;
  const tour = DESERT_TOURS.find((t) => t.slug === slug);
  if (!tour) notFound();
  const url = `${SITE_URL}/multi-day-tours/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Multi-Day Tours", item: `${SITE_URL}/multi-day-tours` },
          { "@type": "ListItem", position: 3, name: tour.name, item: url },
        ],
      },
      {
        "@type": "TouristTrip",
        name: tour.name,
        description: tour.metaDesc,
        url,
        image: `${SITE_URL}${tour.hero.src}-1200.webp`,
        inLanguage: "en",
        provider: { "@id": `${SITE_URL}/#service` },
        itinerary: {
          "@type": "ItemList",
          numberOfItems: tour.days.length,
          itemListElement: tour.days.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Day ${i + 1}: ${d.title}`,
            description: d.text,
          })),
        },
        offers: {
          "@type": "Offer",
          price: DESERT_TOUR_EUR,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: tour.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero pd-hero">
        <div className="container pd-hero-grid">
          <div className="breadcrumb">
            <Link href="/">{"Home"}</Link>
            <span className="breadcrumb-sep">{"/"}</span>
            <Link href="/multi-day-tours">{"Tours"}</Link>
            <span className="breadcrumb-sep">{"/"}</span>
            <span>{tour.name}</span>
          </div>
          <div className="pd-hero-text">
            <p className="pd-hero-rating">{"★ 5.0 rated on Google · Private tour, 3 or 4 days"}</p>
            <h1 className="heading-xl" style={{ color: "var(--white)" }}>{tour.h1}</h1>
            <p className="hero-sub">{tour.sub}</p>
            <ul className="pd-hero-points">
              {HERO_POINTS.map((x) => (
                <li key={x}><Icon name="check" size={18} />{x}</li>
              ))}
            </ul>
            <div className="cta-buttons">
              <button className="btn btn-gold btn-lg" data-wa={tour.wa} data-route={tour.name}>{"Book on WhatsApp"}</button>
              <a href="#route" className="btn btn-outline-white btn-lg">{"See the route"}</a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="pd-hero-photo"
            src={`${tour.hero.src}-720.webp`}
            srcSet={[480, 720, 1200].map((w) => `${tour.hero.src}-${w}.webp ${w}w`).join(", ")}
            sizes="(max-width: 900px) calc(100vw - 32px), 46vw"
            width={1200}
            height={783}
            alt={tour.hero.alt}
            fetchPriority="high"
          />
        </div>
      </div>

      <section className="section" id="route" style={{ scrollMarginTop: "80px" }}>
        <div className="container">
          <span className="section-label">{"The route"}</span>
          <h2 className="heading-lg">{tour.routeHeading}</h2>
          <p className="statement pd-lead">{tour.routeLead}</p>
          <ol className="tour-days">
            {tour.days.map((d, i) => (
              <li key={d.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${d.photo.src}-480.webp`}
                  srcSet={`${d.photo.src}-480.webp 480w, ${d.photo.src}-720.webp 720w`}
                  sizes="(max-width: 900px) calc(100vw - 34px), 31vw"
                  width={720}
                  height={470}
                  alt={d.photo.alt}
                  loading="lazy"
                />
                <div className="tour-day-body">
                  <span className="tour-day-label">{`Day ${i + 1}`}</span>
                  <h3>{d.title}</h3>
                  <span className="tour-day-drive">{d.drive}</span>
                  <p>{d.text}</p>
                  <span className="tour-day-night">{d.night}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="pd-two">
            <div>
              <h3>{tour.optionsHeading}</h3>
              <p className="pd-sub">{tour.optionsLead}</p>
            </div>
            <ul className="pd-yes">
              {tour.options.map((o) => (
                <li key={o.title}><b>{o.title}. </b>{o.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="container">
          <span className="section-label">{"Price"}</span>
          <h2 className="heading-lg">{`From ${PRICE} per vehicle`}</h2>
          <p className="statement pd-lead">
            {`That is ${DESERT_TOUR_MAD.toLocaleString("en-GB")} MAD for the car and driver, not per person. Bigger groups travel in a van or minibus. Tell us your dates, your group size and whether you want 3 or 4 days, and we confirm one fixed price in writing before you book.`}
          </p>
          <button className="btn btn-gold btn-lg" data-wa={tour.wa} data-route={tour.name}>{"Book this tour on WhatsApp"}</button>
          <div className="pd-two">
            <div>
              <h3>{"Included in the price"}</h3>
              <ul className="pd-yes">{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>{"Not included"}</h3>
              <ul className="pd-no">{NOT_INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section">
        <div className="container">
          <span className="section-label">{"Plan your trip"}</span>
          <h2 className="heading-lg">{tour.tipsHeading}</h2>
          <div className="pd-two">
            <ul className="pd-yes">
              {tour.tips.map((t) => (
                <li key={t.title}><b>{t.title}. </b>{t.text}</li>
              ))}
            </ul>
            <div>
              <h3>{"Other ways to plan it"}</h3>
              <ul className="pd-list">
                {tour.related.map((r) => (
                  <li key={r.href}>
                    <span><Link href={r.href} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{r.title}</Link><small>{r.note}</small></span>
                  </li>
                ))}
              </ul>
              <Link href="/multi-day-tours" className="btn btn-outline">{"See all tours"}</Link>
            </div>
          </div>
        </div>
      </section>

      <IncludedPerks />

      <section className="section faq" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">{"Common Questions"}</span>
              <h2 className="heading-lg">{`${tour.name}: your questions`}</h2>
            </div>
          </div>
          <div className="faq-list" style={{ maxWidth: "800px" }}>
            {tour.faqs.map((f) => (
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
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"Ready to book your desert tour?"}</h2>
          <p>{"Send us your dates on WhatsApp. We reply in minutes."}</p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa={tour.wa} data-route={tour.name}>{"Book on WhatsApp"}</button>
            <Link href="/multi-day-tours" className="btn btn-outline-white btn-lg">{"See all tours"}</Link>
          </div>
        </div>
      </section>

      <StickyDayRateBar label={tour.name} price={`${PRICE} / vehicle`} message={tour.wa} />
    </>
  );
}
