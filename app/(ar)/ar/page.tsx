import type { Metadata } from "next";
import Fleet from "@/components/Fleet";
import Reviews from "@/components/Reviews";
import { RENTAL_CARS } from "@/content/rental-cars";
import ServicesCarousel from "@/components/ServicesCarousel";
import Link from "next/link";
import HeroCarousel, { HeroLines } from "@/components/HeroCarousel";
import { HeroBookedRoutes, HeroRatingBadge, HeroTrustChecks } from "@/components/HeroTrustBlock";
import MostBookedSection from "@/components/MostBookedSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getReviews } from "@/content/reviews";
import LocationFields from "@/components/LocationFields";
import RoutePriceTable from "@/components/RoutePriceTable";
import TransferIncludes from "@/components/TransferIncludes";

export const metadata: Metadata = {
  title: { absolute: "سائق خاص وتوصيل VIP في المغرب — أسعار تقديرية شفافة" },
  description: "خدمة سائق خاص وتوصيل فندقي ومطارات في المغرب بأسعار تقديرية شفافة. استقبال بالمطارات، جولات سياحية بين المدن ورحلات صحراوية بسيارات فخمة وسائقين مرخصين. حجز فوري عبر واتساب.",
  alternates: {
    canonical: `${SITE_URL}/ar`,
    languages: {
      "ar": `${SITE_URL}/ar`,
      "en": `${SITE_URL}/`,
      "fr": `${SITE_URL}/fr`,
      "es": `${SITE_URL}/es`,
      "it": `${SITE_URL}/it`,
      "de": `${SITE_URL}/de`,
      "pt": `${SITE_URL}/pt`,
      "nl": `${SITE_URL}/nl`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "سائق خاص وتوصيل VIP في المغرب — أسعار تقديرية شاملة",
    description: "خدمات التوصيل الخاص الفاخر وسيارات مرسيدس بسائق خاص في المغرب من المطار إلى الصحراء.",
    url: `${SITE_URL}/ar`,
    siteName: SITE_NAME,
    locale: "ar_MA",
    type: "website",
  },
};

const RENTAL_FROM_EUR_SVC = Math.min(...RENTAL_CARS.map((c) => c.priceEur));

const ARABIC_SERVICES = [
  {
    title: "استقبال وتوصيل المطارات",
    text: "استقبال شخصي مع لوحة باسمكم في صالة الوصول بجميع مطارات المغرب (مراكش، كازابلانكا، الصويرة، أكادير، فاس). متابعة مباشرة للرحلات و45 دقيقة انتظار مجاني.",
    meta: ["ابتداءً من 32€ تقديري", "مراكش · كازا · الصويرة · أكادير · فاس"],
    image: "/img/blog/airport-transfer.webp",
    href: "/ar/airport-transfers",
    cta: "تفاصيل توصيل المطارات",
  },
  {
    title: "تنقلات خاصة بين المدن",
    text: "من مراكش إلى الصويرة، من الدار البيضاء إلى مراكش، ومن أكادير إلى تغازوت وورزازات. سيارات حديثة ومريحة من الباب إلى الباب مع وقفات استراحة وتصوير حسب رغبتكم.",
    meta: ["سعر تقديري للسيارة بالكامل", "جميع مدن المغرب"],
    image: "/img/routes/marrakech-merzouga.webp",
    href: "/ar/city-to-city",
    cta: "عرض خطوط السير",
  },
  {
    title: "رحلات يومية خاصة",
    text: "وادي أوريكا، شلالات أوزود، صحراء أكافاي، أو جبال الأطلس الكبير: يوم كامل مع سائقكم الخاص المخصص لكم ولعائلتكم مع العودة للفندق مساءً.",
    meta: ["من مراكش، فاس، أكادير", "يوم كامل خاص"],
    image: "/img/blog/day-trips.webp",
    href: "/ar/day-trips",
    cta: "استكشف الرحلات اليومية",
  },
  {
    title: "جولات وسياحة صحراوية VIP",
    text: "برامج 3 أو 5 أو 7 أيام مع نفس السائق والمركبة الفاخرة: كثبان مرزوكة، القرى التاريخية وقصور الأطلس.",
    meta: ["3 · 5 · 7 أيام", "برامج مخصصة بالكامل"],
    image: "/img/fleet-scenes/toyota-prado.webp",
    href: "/ar/transfers",
    cta: "عرض البرامج الخاصة",
  },
  {
    title: "كراء السيارات",
    text: "استأجر سيارة وقُدها بنفسك: تأمين شامل، كيلومترات غير محدودة وتوصيل مجاني إلى مطار مراكش أو فندقك أو رياضك.",
    meta: [`ابتداءً من ${RENTAL_FROM_EUR_SVC}€ لليوم`, "اقتصادية · مدمجة · SUV"],
    image: "/img/rental/03-dacia-duster-black.webp",
    href: "/ar/car-rental",
    cta: "عرض السيارات",
  },
];

export default function ArabicHomePage() {
  return (
    <div dir="rtl" style={{ fontFamily: "inherit" }}>
      <HeroCarousel>
        <div className="hero-bottom">
          <div className="hero-statement">
            <h1 className="visually-hidden">{"خدمة سائق خاص وتوصيل في المغرب — أسعار تقديرية شفافة"}</h1>
            <HeroLines />
            <HeroRatingBadge lang="ar" />
            <p>
              {"برايفت مورو ترانسفيرز هي وجهتكم الأولى لخدمات السائق الخاص والتوصيل الراقي في المغرب — أسعار تقديرية واضحة، سائقون محترفون ومرخصون، ورحلات مريحة وآمنة من المطارات إلى أعماق الصحراء."}
            </p>
            <HeroTrustChecks lang="ar" />
            <div className="hero-cta-row">
              <Link href="/ar/transfers" className="btn btn-gold">
                {"جميع خطوط السير"}
              </Link>
              <div className="cta-tooltip-wrapper">
                <Link
                  href="/ar/trip-finder"
                  className="btn btn-white"
                  title="محدد الرحلات — احسب مسارك ونوع السيارة والسعر التقديري خلال 30 ثانية"
                >
                  {"محدد الرحلات"}
                </Link>
                <div className="cta-tooltip" role="tooltip">
                  <span className="cta-tooltip-badge">{"سعر فوري"}</span>
                  <span>{"اختر مسارك، سيارتك واحصل على السعر التقديري"}</span>
                </div>
              </div>
            </div>
            <HeroBookedRoutes lang="ar" />
          </div>
          <div className="booking-widget">
            <div className="booking-widget-tabs">
              <div className="booking-tab active">
                {"توصيل المطار"}
              </div>
              <div className="booking-tab">
                {"بين المدن"}
              </div>
              <div className="booking-tab">
                {"جولة يومية"}
              </div>
              <Link className="booking-tab" href="/ar/calculator">
                {"حاسبة الأسعار"}
              </Link>
            </div>
            <h2 className="widget-question">
              {"من أين تود أن نبدأ رحلتك؟"}
            </h2>
            <form id="bookingWidget">
              <LocationFields
                lang="ar"
                fromLabel={"نقطة الانطلاق"}
                toLabel={"الوجهة"}
                fromPlaceholder={"مثال: مطار مراكش (RAK)"}
                toPlaceholder={"مثال: فندق، رياض، أو مدينة أخرى..."}
              />
              <div className="field-row">
                <div>
                  <label className="field-label" htmlFor="bw-date">
                    {"التاريخ"}
                  </label>
                  <input id="bw-date" className="field-input" name="date" type="date" />
                </div>
                <div>
                  <label className="field-label" htmlFor="bw-passengers">
                    {"عدد الركاب"}
                  </label>
                  <select id="bw-passengers" className="calc-select" name="passengers">
                    <option>{"1–3 (صالون فاخرة)"}</option>
                    <option>{"4–5 (SUV)"}</option>
                    <option>{"6–8 (فان عائلي)"}</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp">
                {"الحصول على سعر تقديري عبر واتساب"}
              </button>
              <p className="field-note">
                {"يفتح واتساب مباشرة مع تفاصيل رحلتك. لا يلزم دفع أي عربون للحصول على السعر."}
              </p>
            </form>
          </div>
        </div>
      </HeroCarousel>
      <MostBookedSection lang="ar" />

      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>مراكش<i>—</i></span><span>الصويرة<i>—</i></span><span>أكادير<i>—</i></span><span>الدار البيضاء<i>—</i></span><span>الرباط<i>—</i></span><span>فاس<i>—</i></span><span>طنجة<i>—</i></span><span>مرزوكة<i>—</i></span><span>مراكش<i>—</i></span><span>الصويرة<i>—</i></span><span>أكادير<i>—</i></span><span>الدار البيضاء<i>—</i></span><span>الرباط<i>—</i></span><span>فاس<i>—</i></span><span>طنجة<i>—</i></span><span>مرزوكة<i>—</i></span>
        </div>
      </section>

      <section className="section dark purpose">
        <div className="wrap">
          <div className="purpose-top">
            <div className="purpose-title">
              <h2 className="huge">{"نسافر بكم في أرجاء المغرب بأعلى معايير الراحة والأمان"}</h2>
              <Link href="/transfers" className="btn btn-white">
                {"دليل الأسعار والمسارات"}
              </Link>
            </div>
            <div
              className="ph purpose-photo"
              role="img"
              aria-label="سيارة توصيل فاخرة في المغرب"
              style={{ backgroundImage: "url(/img/routes/marrakech-agadir.webp)" }}
            ></div>
          </div>
          <div className="split">
            <p className="statement">
              {"الرحلة المميزة هي التي تسير بكل هدوء واطمئنان: السائق بانتظاركم في الموعد تماماً، والسيارة باردة ونظيفة، والسعر المتفق عليه هو ذاته دون أي زيادة."}
            </p>
            <p className="statement muted">
              {"جميع سائقينا مرخصون ومؤمنون رسمياً لدى وزارة النقل السياحي، ويتحدثون العربية والفرنسية والإنجليزية بطلاقة."}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"أشهر المسارات والتنقلات"}</h2>
            <p className="statement">
              {"أسعار تقديرية للمركبة بالكامل، شاملة الوقود ورسوم الطرق السيارة. اختر الذهاب فقط أو الذهاب والعودة واحجز بنقرة واحدة."}
            </p>
          </div>
          <RoutePriceTable lang="ar" />
          <TransferIncludes lang="ar" />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head">
            <h2 className="huge">{"خدماتنا في المغرب"}</h2>
            <p className="statement">{"حلول نقل وتوصيل راقية تناسب كافة متطلباتكم."}</p>
          </div>
          <ServicesCarousel items={ARABIC_SERVICES} />
        </div>
      </section>

      <Fleet lang="ar" scroll />

      <Reviews items={getReviews("ar")} />

      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">{"احجز سائقك الخاص الآن في المغرب"}</h2>
          <p>{"تأكيد فوري عبر واتساب. الدفع نقداً عند الوصول وبدون أي عربون للرحلات تحت 300 يورو."}</p>
          <div className="cta-buttons">
            <a
              href="https://wa.me/212760426269?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85!%20%D8%A3%D9%88%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D8%B3%D8%A7%D8%A6%D9%82%20%D8%AE%D8%A7%D8%B5%20%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8.%20%D9%87%D9%84%20%D9%8A%D9%85%D9%83%D9%86%D9%83%D9%85%20%D8%AA%D8%A3%D9%83%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D9%81%D8%B1%D8%9F"
              target="_blank"
              rel="noopener"
              className="btn btn-gold btn-lg no-ring"
            >
              {"احجز عبر واتساب"}
            </a>
            <Link href="/transfers" className="btn btn-outline-white btn-lg">
              {"عرض جميع المسارات"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
