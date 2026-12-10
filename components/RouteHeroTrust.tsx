import Link from "next/link";
import { detectRouteDirection, type RouteDirection } from "@/lib/route-copy";

type Copy = {
  rating: string;
  privateLabel: string;
  summary: string;
  faqJump: string;
  vehiclesJump: string;
  objectionQ: Record<RouteDirection, string>;
  objectionA: Record<RouteDirection, string>;
};

const COPY: Record<string, Copy> = {
  en: {
    rating: "5.0 rated on Google · 900+ transfers in 2026",
    privateLabel: "Private · only your group",
    summary:
      "Your chauffeur collects you right at your hotel, riad gate, or arrivals hall with a name sign and handles all luggage. Brief stops along the road for photos, tea, or lunch are always yours to request — never a forced sales detour.",
    faqJump: "More FAQs ↓",
    vehiclesJump: "Compare vehicles ↓",
    objectionQ: {
      airport_arrival: "Will my driver wait if my flight is delayed?",
      airport_departure: "Can you pick us up from our hotel or Medina riad?",
      port_transfer: "Do you coordinate pickup if our ferry docks late?",
      intercity: "Are scenic stops or direct airport drop-offs included?",
    },
    objectionA: {
      airport_arrival:
        "Yes. Share your flight number and your driver tracks your landing in real time and waits in arrivals with your nameboard.",
      airport_departure:
        "Yes. We collect at your hotel lobby or the closest accessible Medina gate with luggage assistance, timed safely for check-in.",
      port_transfer:
        "Yes. Your driver monitors ferry docking times and waits at the port exit with a name sign.",
      intercity:
        "Yes. Brief café/photo stops are always free (no sales stops), and central hotels or airports are served directly door-to-door.",
    },
  },
  fr: {
    rating: "Noté 5.0 sur Google · Plus de 900 transferts en 2026",
    privateLabel: "Privé · votre groupe uniquement",
    summary:
      "Votre chauffeur vous retrouve devant votre hôtel, la porte de votre riad ou au hall des arrivées avec une pancarte nominative et s'occupe des bagages. Les arrêts photo, café ou déjeuner en route sont toujours à votre convenance — sans aucun arrêt commercial.",
    faqJump: "Questions fréquentes ↓",
    vehiclesJump: "Comparer les véhicules ↓",
    objectionQ: {
      airport_arrival: "Le chauffeur attend-il si mon vol a du retard ?",
      airport_departure: "Pouvez-vous me récupérer devant mon riad en médina ?",
      port_transfer: "Ajustez-vous la prise en charge en cas de retard du ferry ?",
      intercity: "Les arrêts photo ou la dépose aéroport sont-ils compris ?",
    },
    objectionA: {
      airport_arrival:
        "Oui. Indiquez votre numéro de vol : votre chauffeur suit l'atterrissage en direct et vous attend aux arrivées avec votre nom.",
      airport_departure:
        "Oui. Prise en charge devant votre hôtel ou à la porte de médina la plus proche avec aide aux bagages.",
      port_transfer:
        "Oui. Votre chauffeur suit l'accostage du navire et vous retrouve directement à la sortie du port.",
      intercity:
        "Oui. Les pauses photo ou café rapides sont offertes (zéro arrêt commercial) et la dépose se fait à votre hôtel ou aéroport.",
    },
  },
  es: {
    rating: "Valorados con 5.0 en Google · Más de 900 traslados en 2026",
    privateLabel: "Privado · solo tu grupo",
    summary:
      "Su chófer le recoge directamente en la puerta de su hotel, riad o sala de llegadas con un cartel con su nombre y se encarga del equipaje. Puede pedir paradas breves para fotos, té o almorzar en ruta — nunca paradas comerciales.",
    faqJump: "Ver preguntas frecuentes ↓",
    vehiclesJump: "Ver vehículos ↓",
    objectionQ: {
      airport_arrival: "¿Espera el chófer si mi vuelo llega con retraso?",
      airport_departure: "¿Recogéis en hoteles o riads de la medina?",
      port_transfer: "¿Coordináis la recogida si el ferry se retrasa?",
      intercity: "¿Están incluidas las paradas para fotos o entrega en aeropuerto?",
    },
    objectionA: {
      airport_arrival:
        "Sí. Seguimos su vuelo en tiempo real y su conductor le espera dentro de llegadas con cartel nominativo.",
      airport_departure:
        "Sí. Recogemos en su hotel o en la puerta accesible más cercana a su riad con ayuda para el equipaje.",
      port_transfer:
        "Sí. Monitorizamos la llegada del ferry y el chófer espera en la terminal con su nombre.",
      intercity:
        "Sí. Las paradas breves para café o fotos son gratuitas y dejamos directamente en hotel o aeropuerto.",
    },
  },
  it: {
    rating: "Valutati 5.0 su Google · Oltre 900 transfer nel 2026",
    privateLabel: "Privato · solo il vostro gruppo",
    summary:
      "L'autista vi accoglie davanti al vostro hotel, riad o agli arrivi con cartello nominativo e si occupa dei bagagli. Brevi soste lungo il tragitto per foto, tè o pranzo sono sempre a vostra scelta — mai deviazioni commerciali.",
    faqJump: "Domande frequenti ↓",
    vehiclesJump: "Confronta i veicoli ↓",
    objectionQ: {
      airport_arrival: "L'autista aspetta se il volo è in ritardo?",
      airport_departure: "Venite a prenderci davanti al nostro riad o hotel?",
      port_transfer: "Seguite eventuali ritardi del traghetto?",
      intercity: "Le soste fotografiche o il drop-off in aeroporto sono inclusi?",
    },
    objectionA: {
      airport_arrival:
        "Sì. Monitoriamo il volo in tempo reale e l'autista vi attende agli arrivi con il vostro nome.",
      airport_departure:
        "Sì. Ritiro al vostro hotel o alla porta carrabile più vicina al riad con aiuto per i bagagli.",
      port_transfer:
        "Sì. L'autista adatta l'attesa all'attracco effettivo della nave al porto.",
      intercity:
        "Sì. Brevi soste per caffè o foto sono sempre gratuite e la consegna è diretta porta a porta.",
    },
  },
  de: {
    rating: "5,0 bei Google bewertet · Über 900 Transfers im Jahr 2026",
    privateLabel: "Privat · nur Ihre Gruppe",
    summary:
      "Ihr Fahrer holt Sie direkt am Hotel, am Riad-Eingang oder in der Ankunftshalle mit Namensschild ab und kümmert sich um das Gepäck. Kurze Fotostopps oder Kaffeepausen unterwegs richten sich ganz nach Ihren Wünschen — niemals Verkaufsstopps.",
    faqJump: "Häufige Fragen ↓",
    vehiclesJump: "Fahrzeuge vergleichen ↓",
    objectionQ: {
      airport_arrival: "Wartet mein Fahrer, wenn mein Flug Verspätung hat?",
      airport_departure: "Holen Sie uns direkt vom Hotel oder Medina-Riad ab?",
      port_transfer: "Passt sich der Fahrer bei Fährverspätung an?",
      intercity: "Sind Fotostopps oder Flughafen-Ziele inklusive?",
    },
    objectionA: {
      airport_arrival:
        "Ja. Wir verfolgen Ihren Flug live und Ihr Fahrer empfängt Sie mit Namensschild direkt im Ankunftsbereich.",
      airport_departure:
        "Ja. Abholung an Ihrem Hotel oder am nächsten befahrbaren Medina-Tor samt Gepäckhilfe.",
      port_transfer:
        "Ja. Ihr Chauffeur richtet sich nach der tatsächlichen Ankunftszeit am Terminal.",
      intercity:
        "Ja. Kurze Foto- oder Kaffeestopps unterwegs kosten nichts extra und Hotels/Flughäfen werden direkt angefahren.",
    },
  },
  ar: {
    rating: "تقييم 5.0 على Google · أكثر من 900 رحلة توصيل في 2026",
    privateLabel: "خاص · لمجموعتكم فقط",
    summary:
      "يستقبلكم السائق أمام باب الفندق أو الرياض أو في صالة الوصول حاملاً لافتة باسمكم مع المساعدة في الأمتعة. يمكنكم طلب توقفات قصيرة للصور أو الشاي أو الغداء في الطريق بكل حرية — دون أي توقفات تجارية.",
    faqJump: "الأسئلة الشائعة ↓",
    vehiclesJump: "مقارنة السيارات ↓",
    objectionQ: {
      airport_arrival: "هل ينتظر السائق إذا تأخرت رحلتي الجوية؟",
      airport_departure: "هل يمكن الاستقبال من باب الفندق أو الرياض؟",
      port_transfer: "هل يتم تنسيق الاستقبال إذا تأخرت الباخرة؟",
      intercity: "هل التوقفات السريعة أو التوصيل للمطار مشمولة؟",
    },
    objectionA: {
      airport_arrival:
        "نعم. نتابع رحلتكم لحظة بلحظة وينتظركم السائق في صالة الوصول حاملاً لافتة باسمكم.",
      airport_departure:
        "نعم. نلتقي بكم أمام الفندق أو أقرب باب للسيارات في المدينة العتيقة مع المساعدة بالحقائب.",
      port_transfer:
        "نعم. يتابع السائق موعد رسو العبارة وينتظركم عند مخرج الميناء.",
      intercity:
        "نعم. التوقفات القصيرة للصور أو الاستراحة مجانية دائماً والتوصيل مباشر من الباب للباب.",
    },
  },
  pt: {
    rating: "Avaliados com 5.0 no Google · Mais de 900 transfers em 2026",
    privateLabel: "Privado · apenas o seu grupo",
    summary:
      "O seu motorista encontra-o à porta do hotel, riad ou na sala de chegadas com placa nominativa e trata das malas. Breves paragens no caminho para fotos, chá ou almoço são sempre ao seu ritmo — nunca paragens comerciais.",
    faqJump: "Perguntas frequentes ↓",
    vehiclesJump: "Comparar veículos ↓",
    objectionQ: {
      airport_arrival: "O motorista espera se o meu voo atrasar?",
      airport_departure: "Fazem recolha direta no nosso riad ou hotel?",
      port_transfer: "Acompanham atrasos do ferry?",
      intercity: "Paragens para fotos ou entrega no aeroporto estão incluídas?",
    },
    objectionA: {
      airport_arrival:
        "Sim. Acompanhamos o seu voo em tempo real e o motorista aguarda nas chegadas com placa nominativa.",
      airport_departure:
        "Sim. Recolhemos no hotel ou na porta de medina acessível mais próxima com apoio às malas.",
      port_transfer:
        "Sim. O motorista ajusta a chegada consoante o horário real do ferry.",
      intercity:
        "Sim. Breves paragens para café ou fotos são gratuitas e o serviço é porta a porta.",
    },
  },
  nl: {
    rating: "Beoordeeld met 5.0 op Google · Meer dan 900 transfers in 2026",
    privateLabel: "Privé · alleen uw gezelschap",
    summary:
      "Uw chauffeur haalt u op bij uw hotel, riad of in de aankomsthal met een naambordje en helpt met de bagage. Korte stops onderweg voor foto's, koffie of lunch zijn altijd op uw verzoek — nooit verplichte winkelstops.",
    faqJump: "Veelgestelde vragen ↓",
    vehiclesJump: "Voertuigen bekijken ↓",
    objectionQ: {
      airport_arrival: "Wacht mijn chauffeur als mijn vlucht vertraagd is?",
      airport_departure: "Halen jullie ook op bij een riad in de medina?",
      port_transfer: "Houden jullie rekening met ferryvertraging?",
      intercity: "Zijn fotostops onderweg of luchthavenafzetting inbegrepen?",
    },
    objectionA: {
      airport_arrival:
        "Ja. Wij volgen uw vlucht live en uw chauffeur staat met naambordje klaar in de aankomsthal.",
      airport_departure:
        "Ja. Ophalen kan bij uw hotel of bij de dichtstbijzijnde toegankelijke medina-poort inclusief bagagehulp.",
      port_transfer:
        "Ja. De chauffeur stemt de ophaaltijd af op de werkelijke aankomst van de veerboot.",
      intercity:
        "Ja. Korte koffie- of fotostops zijn gratis en afzetten kan bij elk centraal hotel of luchthaven.",
    },
  },
};

export default function RouteHeroTrust({
  lang = "en",
  fromEn = "",
  toEn = "",
  hasFaqs = true,
}: {
  lang?: string;
  fromEn?: string;
  toEn?: string;
  hasFaqs?: boolean;
}) {
  const c = COPY[lang] || COPY.en;
  const reviewsHref = lang === "en" ? "/#reviews" : `/${lang}#reviews`;
  const dir = detectRouteDirection(fromEn, toEn);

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
      <div className="rh-obj">
        <div className="rh-obj-q">{c.objectionQ[dir]}</div>
        <p className="rh-obj-a">{c.objectionA[dir]}</p>
        <div className="rh-obj-links">
          {hasFaqs && <a href="#route-faq">{c.faqJump}</a>}
          <a href="#vehicles">{c.vehiclesJump}</a>
        </div>
      </div>
      <p className="rh-trust-copy">{c.summary}</p>
    </div>
  );
}
