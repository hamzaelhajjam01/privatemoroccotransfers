import Link from "next/link";

type Copy = {
  rating: string;
  privateLabel: string;
  summary: string;
};

const COPY: Record<string, Copy> = {
  en: {
    rating: "5.0 rated on Google · 900+ transfers in 2026",
    privateLabel: "Private · only your group",
    summary:
      "Your chauffeur collects you right at your hotel, riad gate, or arrivals hall with a name sign and handles all luggage. Brief stops along the road for photos, tea, or lunch are always yours to request — never a forced sales detour.",
  },
  fr: {
    rating: "Noté 5.0 sur Google · Plus de 900 transferts en 2026",
    privateLabel: "Privé · votre groupe uniquement",
    summary:
      "Votre chauffeur vous retrouve devant votre hôtel, la porte de votre riad ou au hall des arrivées avec une pancarte nominative et s'occupe des bagages. Les arrêts photo, café ou déjeuner en route sont toujours à votre convenance — sans aucun arrêt commercial.",
  },
  es: {
    rating: "Valorados con 5.0 en Google · Más de 900 traslados en 2026",
    privateLabel: "Privado · solo tu grupo",
    summary:
      "Su chófer le recoge directamente en la puerta de su hotel, riad o sala de llegadas con un cartel con su nombre y se encarga del equipaje. Puede pedir paradas breves para fotos, té o almorzar en ruta — nunca paradas comerciales.",
  },
  it: {
    rating: "Valutati 5.0 su Google · Oltre 900 transfer nel 2026",
    privateLabel: "Privato · solo il vostro gruppo",
    summary:
      "L'autista vi accoglie davanti al vostro hotel, riad o agli arrivi con cartello nominativo e si occupa dei bagagli. Brevi soste lungo il tragitto per foto, tè o pranzo sono sempre a vostra scelta — mai deviazioni commerciali.",
  },
  de: {
    rating: "5,0 bei Google bewertet · Über 900 Transfers im Jahr 2026",
    privateLabel: "Privat · nur Ihre Gruppe",
    summary:
      "Ihr Fahrer holt Sie direkt am Hotel, am Riad-Eingang oder in der Ankunftshalle mit Namensschild ab und kümmert sich um das Gepäck. Kurze Fotostopps oder Kaffeepausen unterwegs richten sich ganz nach Ihren Wünschen — niemals Verkaufsstopps.",
  },
  ar: {
    rating: "تقييم 5.0 على Google · أكثر من 900 رحلة توصيل في 2026",
    privateLabel: "خاص · لمجموعتكم فقط",
    summary:
      "يستقبلكم السائق أمام باب الفندق أو الرياض أو في صالة الوصول حاملاً لافتة باسمكم مع المساعدة في الأمتعة. يمكنكم طلب توقفات قصيرة للصور أو الشاي أو الغداء في الطريق بكل حرية — دون أي توقفات تجارية.",
  },
  pt: {
    rating: "Avaliados com 5.0 no Google · Mais de 900 transfers em 2026",
    privateLabel: "Privado · apenas o seu grupo",
    summary:
      "O seu motorista encontra-o à porta do hotel, riad ou na sala de chegadas com placa nominativa e trata das malas. Breves paragens no caminho para fotos, chá ou almoço são sempre ao seu ritmo — nunca paragens comerciais.",
  },
  nl: {
    rating: "Beoordeeld met 5.0 op Google · Meer dan 900 transfers in 2026",
    privateLabel: "Privé · alleen uw gezelschap",
    summary:
      "Uw chauffeur haalt u op bij uw hotel, riad of in de aankomsthal met een naambordje en helpt met de bagage. Korte stops onderweg voor foto's, koffie of lunch zijn altijd op uw verzoek — nooit verplichte winkelstops.",
  },
};

export default function RouteHeroTrust({ lang = "en" }: { lang?: string }) {
  const c = COPY[lang] || COPY.en;
  const reviewsHref = lang === "en" ? "/#reviews" : `/${lang}#reviews`;

  return (
    <div className="rh-trust-block">
      <div className="rh-trust-meta">
        <Link href={reviewsHref} className="rh-trust-rating">
          <span className="rbc-star" aria-hidden="true">★★★★★</span>
          <strong>{c.rating}</strong>
        </Link>
        <span className="rh-trust-dot" aria-hidden="true">·</span>
        <span>{c.privateLabel}</span>
      </div>
      <p className="rh-trust-copy">{c.summary}</p>
    </div>
  );
}
