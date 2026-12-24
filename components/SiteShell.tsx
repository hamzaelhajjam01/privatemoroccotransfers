import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Mono, Inter_Tight } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterGate from "@/components/FooterGate";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CookieBanner from "@/components/CookieBanner";
import SiteScripts from "@/components/SiteScripts";
import LazyBackgrounds from "@/components/LazyBackgrounds";
import Motion from "@/components/Motion";
import BookingModal from "@/components/BookingModal";
import { SITE_URL, WHATSAPP_NUMBER, SOCIAL_LINKS, GBP_URL } from "@/lib/site";
import "@/app/globals.css";
import "@/components/booking-modal.css";
import type { LanguageCode } from "@/lib/i18n";
import { CONSENT_ACCEPTED, CONSENT_DECLINED, CONSENT_KEY, CONSENT_REQUIRED_REGIONS, consentState } from "@/lib/consent";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter-tight" });
// Plex Mono is monospaced: a monospaced stand-in (same letter widths) keeps lines from re-wrapping
// when the font arrives. The default Arial-based stand-in caused a layout jump on mobile.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-mono",
  adjustFontFallback: false,
  fallback: ["Courier New", "ui-monospace", "monospace"],
});

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Private Morocco Transfers — Fixed Price Chauffeur Services",
    template: "%s | Private Morocco Transfers",
  },
  description:
    "Reliable private transfers across Morocco with transparent fixed prices. Airport pickups, intercity routes, and day trips. Licensed drivers, 24/7 WhatsApp booking.",
  openGraph: {
    siteName: "Private Morocco Transfers",
    type: "website",
    url: SITE_URL,
    title: "Private Morocco Transfers — Fixed Price Chauffeur Services",
    description:
      "Door-to-door private transfers and chauffeur service across Morocco. Transparent fixed prices, licensed English-speaking drivers, 24/7 WhatsApp confirmation.",
    images: [
      {
        url: "/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Private Morocco Transfers — Chauffeur Services in Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Morocco Transfers — Fixed Price Chauffeurs",
    description: "Door-to-door private transfers across Morocco. Instant WhatsApp booking.",
    images: ["/img/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TaxiService", "LocalBusiness"],
      "@id": `${SITE_URL}/#service`,
      name: "Private Morocco Transfers",
      alternateName: ["PMT", "PMT Private Morocco Transfers"],
      sameAs: SOCIAL_LINKS,
      hasMap: GBP_URL,
      url: SITE_URL,
      telephone: `+${WHATSAPP_NUMBER}`,
      email: "contact@privatemoroccotransfers.com",
      image: `${SITE_URL}/brand/logo-gold.svg`,
      priceRange: "€30 - €660",
      currenciesAccepted: "EUR, MAD, USD, GBP",
      paymentAccepted: "Cash, Credit Card",
      areaServed: [
        {
          "@type": "Country",
          name: "Morocco",
        },
        {
          "@type": "AdministrativeArea",
          name: "Marrakech-Safi",
        },
        {
          "@type": "AdministrativeArea",
          name: "Casablanca-Settat",
        },
        {
          "@type": "AdministrativeArea",
          name: "Fès-Meknès",
        },
        {
          "@type": "AdministrativeArea",
          name: "Tanger-Tétouan-Al Hoceïma",
        },
        {
          "@type": "AdministrativeArea",
          name: "Souss-Massa",
        },
        {
          "@type": "AdministrativeArea",
          name: "Rabat-Salé-Kénitra",
        },
        {
          "@type": "AdministrativeArea",
          name: "Drâa-Tafilalet",
        },
      ],
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.6295,
        longitude: -7.9811,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Marrakech",
        addressRegion: "Marrakech-Safi",
        addressCountry: "MA",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Private Transfers in Morocco",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Airport Transfers",
              description: "Door-to-door airport pickups with flight tracking and unlimited free waiting.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "City-to-City Intercity Transfers",
              description: "Private highway transfers between all Moroccan cities with scenic photo stops.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Day Excursions & Day Trips",
              description: "Private full-day trips to Ourika Valley, Ouzoud Waterfalls, Essaouira, and Agafay.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Private Morocco Transfers",
      description: "Private transfers and chauffeur service across Morocco with transparent fixed prices.",
      publisher: {
        "@id": `${SITE_URL}/#service`,
      },
    },
  ],
};

/** Shared <html> shell. Each language has its own root layout so <html lang> matches the page. */
export default function SiteShell({ lang, children }: { lang: LanguageCode; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${interTight.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide the offer bar before paint if it was closed this session (no layout jump). */}
        <Script id="rent-bar-state" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("pmt_rent_bar_closed")==="1")document.documentElement.classList.add("rb-closed")}catch(e){}`}
        </Script>
        {/* Google tags (GTM, Analytics, Ads) are ~550 KB and block the phone for ~0.8 s,
            so they load on the visitor's first scroll, tap or key press (or after 15 s).
            gtag() is defined straight away, so events sent before that are queued, not lost.
            Consent Mode v2 comes first: Google cookies are off in the EU/EEA, UK and Switzerland until
            the visitor accepts, and on elsewhere; a saved choice from the cookie banner always wins. */}
        <Script id="google-tags" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', ${JSON.stringify({ ...consentState("denied"), region: CONSENT_REQUIRED_REGIONS })});
            gtag('consent', 'default', ${JSON.stringify(consentState("granted"))});
            gtag('set', 'ads_data_redaction', true);
            try {
              var choice = localStorage.getItem('${CONSENT_KEY}');
              if (choice === '${CONSENT_ACCEPTED}') gtag('consent', 'update', ${JSON.stringify(consentState("granted"))});
              if (choice === '${CONSENT_DECLINED}') gtag('consent', 'update', ${JSON.stringify(consentState("denied"))});
            } catch (e) {}
            gtag('js', new Date());
            gtag('config', 'G-8GZHQFFZ4Z', { page_path: window.location.pathname });
            gtag('config', 'AW-587649176');
            (function () {
              var done = false, evs = ['scroll', 'pointerdown', 'keydown', 'touchstart'];
              function load() {
                if (done) return; done = true;
                evs.forEach(function (e) { removeEventListener(e, load, true); });
                ['https://www.googletagmanager.com/gtm.js?id=GTM-TM2P4CWT',
                 'https://www.googletagmanager.com/gtag/js?id=G-8GZHQFFZ4Z'].forEach(function (src) {
                  var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
                });
              }
              evs.forEach(function (e) { addEventListener(e, load, { capture: true, passive: true, once: true }); });
              setTimeout(load, 15000);
            })();
          `}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TM2P4CWT"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <FooterGate>
          <Footer lang={lang} />
        </FooterGate>
        <WhatsAppFloat />
        <CookieBanner lang={lang} />
        <SiteScripts />
        <LazyBackgrounds />
        <BookingModal />
        <Motion />
      </body>
    </html>
  );
}
