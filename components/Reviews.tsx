import Link from "next/link";
import Icon from "./Icon";
import ReviewSlides from "./ReviewSlides";
import { REVIEWS, GOOGLE_RATING, type Review, type Lang } from "@/content/reviews";
import { GBP_URL } from "@/lib/site";

type Copy = {
  eyebrow: string;
  title: string;
  count: (n: number) => string;
  readFull: string;
  googleReview: string;
  ctaTitle: string;
  ctaSub: string;
  cta: string;
  browse: (n: number) => string;
  show: (n: number) => string;
};

const COPY: Record<Lang, Copy> = {
  en: { eyebrow: "Traveller reviews", title: "Arrive with peace of mind.", count: () => "5-star rated on Google", readFull: "Read full review", googleReview: "Google review", ctaTitle: "Your journey, confirmed before you fly.", ctaSub: "See your estimated price in a minute, then confirm it with us on WhatsApp.", cta: "Get my transfer price", browse: (n) => `Browse all ${n} reviews`, show: (n) => `Show review ${n}` },
  fr: { eyebrow: "Avis voyageurs", title: "Arrivez l'esprit tranquille.", count: () => "Noté 5 étoiles sur Google", readFull: "Lire l'avis complet", googleReview: "Avis Google", ctaTitle: "Votre trajet confirmé avant le départ.", ctaSub: "Voyez votre prix estimé en une minute, puis confirmez-le avec nous sur WhatsApp.", cta: "Voir le prix de mon transfert", browse: (n) => `Voir les ${n} avis`, show: (n) => `Afficher l'avis ${n}` },
  es: { eyebrow: "Opiniones de viajeros", title: "Llega con total tranquilidad.", count: () => "Valorado con 5 estrellas en Google", readFull: "Leer la reseña completa", googleReview: "Reseña de Google", ctaTitle: "Tu trayecto, confirmado antes de volar.", ctaSub: "Mira tu precio estimado en un minuto y confírmalo con nosotros por WhatsApp.", cta: "Ver el precio de mi traslado", browse: (n) => `Ver las ${n} reseñas`, show: (n) => `Ver la reseña ${n}` },
  it: { eyebrow: "Recensioni dei viaggiatori", title: "Arriva in tutta tranquillità.", count: () => "Valutato 5 stelle su Google", readFull: "Leggi la recensione completa", googleReview: "Recensione Google", ctaTitle: "Il tuo viaggio, confermato prima di partire.", ctaSub: "Scopri il prezzo stimato in un minuto, poi confermalo con noi su WhatsApp.", cta: "Scopri il prezzo del transfer", browse: (n) => `Vedi tutte le ${n} recensioni`, show: (n) => `Mostra la recensione ${n}` },
  de: { eyebrow: "Bewertungen von Reisenden", title: "Entspannt ankommen.", count: () => "Mit 5 Sternen auf Google bewertet", readFull: "Ganze Bewertung lesen", googleReview: "Google-Bewertung", ctaTitle: "Ihre Fahrt, bestätigt vor dem Abflug.", ctaSub: "Sehen Sie Ihren geschätzten Preis in einer Minute und bestätigen Sie ihn mit uns auf WhatsApp.", cta: "Meinen Transferpreis sehen", browse: (n) => `Alle ${n} Bewertungen ansehen`, show: (n) => `Bewertung ${n} anzeigen` },
  ar: { eyebrow: "آراء المسافرين", title: "اوصل وأنت مطمئن البال.", count: () => "تقييم 5 نجوم على Google", readFull: "اقرأ التقييم كاملاً", googleReview: "تقييم Google", ctaTitle: "رحلتك مؤكدة قبل أن تسافر.", ctaSub: "اطلع على السعر التقديري في دقيقة، ثم أكّده معنا عبر واتساب.", cta: "اعرف سعر رحلتي", browse: (n) => `تصفح كل التقييمات (${n})`, show: (n) => `عرض التقييم ${n}` },
  pt: { eyebrow: "Avaliações de viajantes", title: "Chegue com tranquilidade.", count: () => "Avaliado com 5 estrelas no Google", readFull: "Ler a avaliação completa", googleReview: "Avaliação Google", ctaTitle: "A sua viagem, confirmada antes de voar.", ctaSub: "Veja o seu preço estimado num minuto e confirme-o connosco no WhatsApp.", cta: "Ver o preço do meu transfer", browse: (n) => `Ver as ${n} avaliações`, show: (n) => `Ver a avaliação ${n}` },
  nl: { eyebrow: "Reviews van reizigers", title: "Kom zorgeloos aan.", count: () => "Beoordeeld met 5 sterren op Google", readFull: "Lees de hele review", googleReview: "Google-review", ctaTitle: "Uw rit, bevestigd voordat u vliegt.", ctaSub: "Zie uw geschatte prijs binnen een minuut en bevestig hem met ons via WhatsApp.", cta: "Bekijk mijn transferprijs", browse: (n) => `Bekijk alle ${n} reviews`, show: (n) => `Toon review ${n}` },
};

function Avatar({ r, size = 48 }: { r: Review; size?: number }) {
  if (r.photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="rev-avatar" src={r.photo} alt="" width={size} height={size} style={{ width: size, height: size }} loading="lazy" />;
  }
  return <span className="rev-avatar rev-initial" style={{ width: size, height: size }} aria-hidden="true">{r.name.charAt(0)}</span>;
}

export function Stars({ n, size = 15 }: { n: number; size?: number }) {
  return (
    <span className="rev-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={size} className={i < n ? "on" : "off"} />)}
    </span>
  );
}

export default function Reviews({ items = REVIEWS, lang = "en" }: { items?: Review[]; lang?: Lang }) {
  const t = COPY[lang];
  const slides = items.filter((r) => r.place === "slide");
  const rest = items.filter((r) => r.place === "list");
  const finder = lang === "en" ? "/trip-finder" : `/${lang}/trip-finder`;
  return (
    <section id="reviews" className="section dark reviews rv2" style={{ scrollMarginTop: "112px" }}>
      <div className="wrap">
        <div className="rv2-head">
          <div>
            <span className="label label-gold">{t.eyebrow}</span>
            <h2 className="rv2-title">{t.title}</h2>
          </div>
          <a className="rv2-badge" href={GBP_URL} target="_blank" rel="noopener">
            <Icon name="google" size={30} />
            <span className="rv2-badge-txt">
              <strong>{GOOGLE_RATING.value} / 5 <Stars n={5} size={14} /></strong>
              <span>{t.count(GOOGLE_RATING.count)}</span>
            </span>
          </a>
        </div>

        <ReviewSlides slides={slides} readFull={t.readFull} showLabels={slides.map((_, n) => t.show(n + 1))}>
          <ul className="rv2-list">
            {rest.map((r) => (
              <li key={r.name}>
                <div className="rv2-who sm">
                  <Avatar r={r} size={48} />
                  <div>
                    <strong>{r.name}</strong>
                    <span className="rv2-g"><Icon name="google" size={14} /> {t.googleReview}</span>
                  </div>
                </div>
                <div className="rv2-ex">
                  <p>“{r.excerpt}”</p>
                  {r.translatedFrom && <p className="rev-translated">{r.translatedFrom}</p>}
                </div>
              </li>
            ))}
          </ul>
        </ReviewSlides>

        <div className="rv2-cta">
          <div>
            <p className="rv2-cta-title">{t.ctaTitle}</p>
            <p className="rv2-cta-sub">{t.ctaSub}</p>
          </div>
          <Link href={finder} className="btn btn-lg no-ring rv2-btn">{t.cta} <span aria-hidden="true">→</span></Link>
          <a href={GBP_URL} target="_blank" rel="noopener" className="link-arrow rv2-all">{t.browse(GOOGLE_RATING.count)}</a>
        </div>
      </div>
    </section>
  );
}
