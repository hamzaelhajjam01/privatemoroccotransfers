import type { MetadataRoute } from "next";
import routesData from "@/content/routes.json";
import { DESERT_TOUR_SLUGS } from "@/lib/desert-tours";
import { LISTINGS } from "@/lib/listings";
import { SITE_URL } from "@/lib/site";
import { PRIORITY_ROUTE_SLUGS, isPriorityRoute } from "@/lib/priority-routes";
import { RENTAL_LANGS, rentalPath } from "@/lib/rental-i18n";

const ALL_ROUTES = routesData as Array<{ slug: string }>;

const STATIC_HUBS = [
  { path: "", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/fr", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/es", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/it", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/de", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/ar", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/pt", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/nl", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/transfers", priority: 0.95, changeFrequency: "daily" as const },
  { path: "/fr/transfers", priority: 0.95, changeFrequency: "daily" as const },
  { path: "/airport-transfers", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/city-to-city", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/day-trips", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/private-driver", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/car-rental", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/multi-day-tours", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/calculator", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/fleet", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/trip-finder", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/become-a-driver", priority: 0.65, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/support", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/cookie", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/cancellation", priority: 0.4, changeFrequency: "yearly" as const },
];

const CITIES = [
  "agadir",
  "casablanca",
  "essaouira",
  "fes",
  "marrakech",
  "rabat",
  "tangier",
];

const BLOG_SLUGS = [
  "airport-transfer",
  "day-trips",
  "driver-cost",
  "grand-taxi-vs-private-driver",
  "marrakech-essaouira",
  "sahara-merzouga",
  "getting-around-morocco",
  "fes-tanneries-guide",
  "agafay-desert",
  "ourika-valley",
  "casablanca-to-marrakech",
  "marrakech-to-fes",
  "how-to-get-to-chefchaouen",
  "rent-a-car-in-morocco",
  "private-driver-morocco-guide",
  "morocco-itinerary-private-driver",
  "ouzoud-waterfalls-day-trip",
  "agadir-to-taghazout-transfer",
  "ait-ben-haddou-day-trip",
  "marrakech-to-agadir",
  "is-morocco-safe",
  "taxi-in-marrakech",
  "best-time-to-visit-morocco",
  "tipping-in-morocco",
  "imlil-high-atlas-day-trip",
  "fes-to-merzouga",
  "morocco-itinerary-5-days",
  "casablanca-airport-transfer",
  "fes-airport-transfer",
  "essaouira-airport-transfer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Real dates per URL: today for updated intl route pages, stable date for unchanged pages.
  const BASE_DATE = new Date("2026-11-12");
  const TODAY = new Date("2026-12-31");
  const INTL_ROUTE_UPDATE_DATE = new Date("2026-12-07");

  const hubs: MetadataRoute.Sitemap = STATIC_HUBS.map((h) => ({
    url: `${SITE_URL}${h.path}`,
    lastModified: /transfers|day-trips|city-to-city|multi-day-tours|calculator|private-driver|faq|blog/.test(h.path) || h.path === "" ? TODAY : BASE_DATE,
    changeFrequency: h.changeFrequency,
    priority: h.priority,
  }));

  const routes: MetadataRoute.Sitemap = ALL_ROUTES.map((r) => ({
    url: `${SITE_URL}/transfers/${r.slug}`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Focus non-English route pages on the 17 priority corridors with enriched translations
  const frRoutes: MetadataRoute.Sitemap = PRIORITY_ROUTE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/fr/transfers/${slug}`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const frListings: MetadataRoute.Sitemap = LISTINGS.map((l) => ({
    url: `${SITE_URL}/fr/details/${l.slug}`,
    lastModified: BASE_DATE,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const cities: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${SITE_URL}/cities/${c}`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogPosts: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified:
      slug === "essaouira-airport-transfer" ||
      slug === "airport-transfer" ||
      slug === "marrakech-essaouira"
        ? TODAY
        : slug === "fes-airport-transfer" ||
          slug === "fes-to-merzouga" ||
          slug === "fes-tanneries-guide"
        ? new Date("2026-12-30")
        : slug === "casablanca-airport-transfer" ||
          slug === "casablanca-to-marrakech"
        ? new Date("2026-12-29")
        : slug === "morocco-itinerary-5-days" ||
          slug === "morocco-itinerary-private-driver" ||
          slug === "marrakech-to-fes" ||
          slug === "sahara-merzouga"
        ? new Date("2026-12-28")
        : slug === "imlil-high-atlas-day-trip" ||
          slug === "day-trips"
        ? new Date("2026-12-27")
        : slug === "best-time-to-visit-morocco" ||
          slug === "tipping-in-morocco"
        ? new Date("2026-12-25")
        : slug === "ait-ben-haddou-day-trip" ||
          slug === "marrakech-to-agadir" ||
          slug === "is-morocco-safe" ||
          slug === "taxi-in-marrakech" ||
          slug === "agadir-to-taghazout-transfer" ||
          slug === "getting-around-morocco" ||
          slug === "how-to-get-to-chefchaouen"
        ? new Date("2026-12-24")
        : slug === "ouzoud-waterfalls-day-trip"
        ? new Date("2026-12-15")
        : new Date("2026-12-12"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const desertTours: MetadataRoute.Sitemap = DESERT_TOUR_SLUGS.map((slug) => ({
    url: `${SITE_URL}/multi-day-tours/${slug}`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const LOCALIZED_HUBS = ["airport-transfers", "city-to-city", "day-trips", "multi-day-tours", "trip-finder", "fleet", "calculator", "faq", "about", "contact"];
  const ALL_LANGS = ["fr", "es", "it", "de", "ar", "pt", "nl"];

  const localizedHubEntries: MetadataRoute.Sitemap = ALL_LANGS.flatMap((lang) =>
    LOCALIZED_HUBS.map((hub) => ({
      url: `${SITE_URL}/${lang}/${hub}`,
      lastModified: /transfers|day-trips|city-to-city|multi-day-tours|calculator|faq/.test(hub) ? TODAY : BASE_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }))
  );

  const OTHER_LANGS = ["es", "it", "de", "ar", "pt", "nl"];

  const localizedRoutes: MetadataRoute.Sitemap = OTHER_LANGS.flatMap((lang) => [
    {
      url: `${SITE_URL}/${lang}/transfers`,
      lastModified: TODAY,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    ...PRIORITY_ROUTE_SLUGS.map((slug) => ({
      url: `${SITE_URL}/${lang}/transfers/${slug}`,
      lastModified: INTL_ROUTE_UPDATE_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ]);

  const rentalPages: MetadataRoute.Sitemap = RENTAL_LANGS.map((lang) => ({
    url: `${SITE_URL}${rentalPath(lang)}`,
    lastModified: new Date("2026-12-05"),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...hubs, ...localizedHubEntries, ...rentalPages, ...routes, ...frRoutes, ...localizedRoutes, ...frListings, ...cities, ...desertTours, ...blogPosts];
}
