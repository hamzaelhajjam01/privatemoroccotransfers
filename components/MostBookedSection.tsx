import Link from "next/link";
import type { LanguageCode } from "@/lib/i18n";
import { getRoutePriceEur } from "@/lib/pricing";
import Icon from "./Icon";

type CardDef = { slug: string; fallback: number; title: string; meta: string };
type ReturnLinkDef = { slug: string; label: string };
type TrustItemDef = { icon: "shield-check" | "check" | "banknote" | "whatsapp"; title: string; sub: string };

type SectionCopy = {
  kicker: string;
  heading: string;
  sub: string;
  fromWord: string;
  estWord: string;
  cards: [CardDef, CardDef, CardDef, CardDef, CardDef, CardDef];
  returnLabel: string;
  returnLinks: [ReturnLinkDef, ReturnLinkDef, ReturnLinkDef];
  dayLabel: string;
  dayHref: string;
  dayLinkLabel: string;
  tripsHref: string;
  tripsLinkLabel: string;
  trust: [TrustItemDef, TrustItemDef, TrustItemDef, TrustItemDef];
};

const COPY: Record<LanguageCode, SectionCopy> = {
  en: {
    kicker: "(01) Quick Booking",
    heading: "Our most booked transfers",
    sub: "Per vehicle, with fuel, highway tolls and luggage included.",
    fromWord: "from",
    estWord: "est.",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Marrakech to Essaouira transfer", meta: "2h30 · door to door" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Marrakech Airport to Medina transfer", meta: "About 15 min · arrivals meet & greet" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Marrakech Airport to Essaouira transfer", meta: "2h30 · from the arrivals hall" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Marrakech to Agadir transfer", meta: "About 3h · door to door" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Marrakech to Casablanca transfer", meta: "About 3h · door to door" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Casablanca Airport to Marrakech transfer", meta: "Name sign in CMN arrivals" },
    ],
    returnLabel: "Going back?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Essaouira to Marrakech Airport transfer" },
      { slug: "essaouira-to-marrakech", label: "Essaouira to Marrakech transfer" },
      { slug: "agadir-to-marrakech", label: "Agadir to Marrakech transfer" },
    ],
    dayLabel: "Want your own driver for the day?",
    dayHref: "/private-driver",
    dayLinkLabel: "Morocco private driver: day rates & itineraries",
    tripsHref: "/day-trips",
    tripsLinkLabel: "Day trips from Marrakech",
    trust: [
      { icon: "shield-check", title: "Licensed drivers", sub: "Background-checked & insured" },
      { icon: "check", title: "Insured vehicles", sub: "Clean, modern A/C fleet" },
      { icon: "banknote", title: "Pay on arrival", sub: "Cash in EUR or MAD · 0% deposit < €300" },
      { icon: "whatsapp", title: "Write to us on WhatsApp", sub: "English, French & Spanish" },
    ],
  },
  fr: {
    kicker: "Réservation Rapide",
    heading: "Nos transferts les plus réservés",
    sub: "Par véhicule, avec carburant, péages autoroutiers et bagages inclus.",
    fromWord: "dès",
    estWord: "est.",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Transfert Marrakech → Essaouira", meta: "2h30 · porte à porte" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Transfert Aéroport Marrakech → Médina", meta: "Environ 15 min · accueil pancarte" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Transfert Aéroport Marrakech → Essaouira", meta: "2h30 · dès le hall des arrivées" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Transfert Marrakech → Agadir", meta: "Environ 3h · porte à porte" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Transfert Marrakech → Casablanca", meta: "Environ 3h · porte à porte" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Transfert Aéroport Casablanca → Marrakech", meta: "Accueil nominatif à CMN" },
    ],
    returnLabel: "Trajet retour ?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Essaouira → Aéroport Marrakech" },
      { slug: "essaouira-to-marrakech", label: "Essaouira → Marrakech" },
      { slug: "agadir-to-marrakech", label: "Agadir → Marrakech" },
    ],
    dayLabel: "Besoin d'un chauffeur à la journée ?",
    dayHref: "/fr/multi-day-tours",
    dayLinkLabel: "Circuits privés au Maroc : tarifs & itinéraires",
    tripsHref: "/fr/day-trips",
    tripsLinkLabel: "Excursions depuis Marrakech",
    trust: [
      { icon: "shield-check", title: "Chauffeurs agréés", sub: "Vérifiés & licenciés tourisme" },
      { icon: "check", title: "Véhicules assurés", sub: "Climatisation & entretien récent" },
      { icon: "banknote", title: "Paiement à l'arrivée", sub: "Espèces EUR / MAD · 0% acompte < 300 €" },
      { icon: "whatsapp", title: "Écrivez-nous sur WhatsApp", sub: "Français, anglais et espagnol" },
    ],
  },
  es: {
    kicker: "Reserva Rápida",
    heading: "Nuestros traslados más reservados",
    sub: "Por vehículo, con combustible, peajes y equipaje incluidos.",
    fromWord: "desde",
    estWord: "est.",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Traslado Marrakech → Esauira", meta: "2h30 · puerta a puerta" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Aeropuerto Marrakech → Medina", meta: "Unos 15 min · cartel en llegadas" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Aeropuerto Marrakech → Esauira", meta: "2h30 · desde la terminal" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Traslado Marrakech → Agadir", meta: "Unas 3h · puerta a puerta" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Traslado Marrakech → Casablanca", meta: "Unas 3h · puerta a puerta" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Aeropuerto Casablanca → Marrakech", meta: "Cartel con su nombre en CMN" },
    ],
    returnLabel: "¿Viaje de regreso?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Esauira → Aeropuerto Marrakech" },
      { slug: "essaouira-to-marrakech", label: "Esauira → Marrakech" },
      { slug: "agadir-to-marrakech", label: "Agadir → Marrakech" },
    ],
    dayLabel: "¿Quiere un chófer privado todo el día?",
    dayHref: "/es/multi-day-tours",
    dayLinkLabel: "Rutas privadas en Marruecos: tarifas y circuitos",
    tripsHref: "/es/day-trips",
    tripsLinkLabel: "Excursiones desde Marrakech",
    trust: [
      { icon: "shield-check", title: "Chóferes con licencia", sub: "Verificados y profesionales" },
      { icon: "check", title: "Vehículos asegurados", sub: "Aire acondicionado y confort" },
      { icon: "banknote", title: "Pago el mismo día", sub: "Efectivo EUR o MAD · 0% señal < 300 €" },
      { icon: "whatsapp", title: "Escríbanos por WhatsApp", sub: "Español, inglés y francés" },
    ],
  },
  it: {
    kicker: "Prenotazione Rapida",
    heading: "I nostri transfer più richiesti",
    sub: "Per veicolo, con carburante, pedaggi autostradali e bagagli inclusi.",
    fromWord: "da",
    estWord: "stima",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Transfer Marrakech → Essaouira", meta: "2h30 · porta a porta" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Aeroporto Marrakech → Medina", meta: "Circa 15 min · accoglienza arrivi" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Aeroporto Marrakech → Essaouira", meta: "2h30 · dalla sala arrivi" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Transfer Marrakech → Agadir", meta: "Circa 3h · porta a porta" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Transfer Marrakech → Casablanca", meta: "Circa 3h · porta a porta" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Aeroporto Casablanca → Marrakech", meta: "Cartello nominativo a CMN" },
    ],
    returnLabel: "Viaggio di ritorno?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Essaouira → Aeroporto Marrakech" },
      { slug: "essaouira-to-marrakech", label: "Essaouira → Marrakech" },
      { slug: "agadir-to-marrakech", label: "Agadir → Marrakech" },
    ],
    dayLabel: "Desiderate un autista per l'intera giornata?",
    dayHref: "/it/multi-day-tours",
    dayLinkLabel: "Tour privati in Marocco: tariffe e itinerari",
    tripsHref: "/it/day-trips",
    tripsLinkLabel: "Escursioni da Marrakech",
    trust: [
      { icon: "shield-check", title: "Autisti con licenza", sub: "Qualificati e verificati" },
      { icon: "check", title: "Veicoli assicurati", sub: "Aria condizionata e comfort" },
      { icon: "banknote", title: "Pagamento all'arrivo", sub: "Contanti EUR o MAD · 0% anticipo < 300 €" },
      { icon: "whatsapp", title: "Scriveteci su WhatsApp", sub: "Italiano, inglese e francese" },
    ],
  },
  de: {
    kicker: "Schnellbuchung",
    heading: "Unsere meistgebuchten Transfers",
    sub: "Pro Fahrzeug, inklusive Treibstoff, Autobahnmaut und Gepäck.",
    fromWord: "ab",
    estWord: "ca.",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Transfer Marrakesch → Essaouira", meta: "2h30 · Tür-zu-Tür" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Flughafen Marrakesch → Medina", meta: "Ca. 15 Min. · Empfang in Ankunftshalle" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Flughafen Marrakesch → Essaouira", meta: "2h30 · direkt ab Ankunftshalle" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Transfer Marrakesch → Agadir", meta: "Ca. 3 Std. · Tür-zu-Tür" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Transfer Marrakesch → Casablanca", meta: "Ca. 3 Std. · Tür-zu-Tür" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Flughafen Casablanca → Marrakesch", meta: "Namensschild bei Ankunft in CMN" },
    ],
    returnLabel: "Rückfahrt benötigt?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Essaouira → Flughafen Marrakesch" },
      { slug: "essaouira-to-marrakech", label: "Essaouira → Marrakesch" },
      { slug: "agadir-to-marrakech", label: "Agadir → Marrakesch" },
    ],
    dayLabel: "Eigenen Fahrer für den ganzen Tag?",
    dayHref: "/de/multi-day-tours",
    dayLinkLabel: "Private Marokko-Rundreisen: Preise & Routen",
    tripsHref: "/de/day-trips",
    tripsLinkLabel: "Tagesausflüge ab Marrakesch",
    trust: [
      { icon: "shield-check", title: "Lizenzierte Fahrer", sub: "Geprüft & zugelassen" },
      { icon: "check", title: "Versicherte Fahrzeuge", sub: "Modern & voll klimatisiert" },
      { icon: "banknote", title: "Zahlung bei Ankunft", sub: "Bar in EUR / MAD · 0% Anzahlung < 300 €" },
      { icon: "whatsapp", title: "Schreiben Sie auf WhatsApp", sub: "Englisch, Französisch & Spanisch" },
    ],
  },
  ar: {
    kicker: "حجز سريع",
    heading: "المسارات والتوصيلات الأكثر طلباً",
    sub: "السعر للمركبة بالكامل، شاملاً الوقود ورسوم الطرق السريعة والأمتعة.",
    fromWord: "ابتداءً من",
    estWord: "تقديري",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "توصيل مراكش ← الصويرة", meta: "2 س 30 د · من الباب إلى الباب" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "توصيل مطار مراكش ← المدينة", meta: "حوالي 15 دقيقة · استقبال في الصالة" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "توصيل مطار مراكش ← الصويرة", meta: "2 س 30 د · من قاعة الوصول" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "توصيل مراكش ← أكادير", meta: "حوالي 3 ساعات · من الباب إلى الباب" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "توصيل مراكش ← الدار البيضاء", meta: "حوالي 3 ساعات · من الباب إلى الباب" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "مطار الدار البيضاء ← مراكش", meta: "استقبال بالاسم في مطار محمد الخامس" },
    ],
    returnLabel: "تحتاج رحلة عودة؟",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "الصويرة ← مطار مراكش" },
      { slug: "essaouira-to-marrakech", label: "الصويرة ← مراكش" },
      { slug: "agadir-to-marrakech", label: "أكادير ← مراكش" },
    ],
    dayLabel: "تريد سائقاً خاصاً ليوم كامل؟",
    dayHref: "/ar/multi-day-tours",
    dayLinkLabel: "جولات خاصة في المغرب: الأسعار والمسارات",
    tripsHref: "/ar/day-trips",
    tripsLinkLabel: "رحلات يومية من مراكش",
    trust: [
      { icon: "shield-check", title: "سائقون مرخصون", sub: "معتمدون وذوو خبرة طويلة" },
      { icon: "check", title: "مركبات مؤمنة بالكامل", sub: "سيارات حديثة ومكيفة" },
      { icon: "banknote", title: "الدفع يوم الوصول", sub: "نقداً باليورو أو الدرهم · بدون عربون أقل من 300€" },
      { icon: "whatsapp", title: "راسلنا على واتساب", sub: "العربية، الإنجليزية والفرنسية" },
    ],
  },
  pt: {
    kicker: "Reserva Rápida",
    heading: "Os nossos transfers mais reservados",
    sub: "Por veículo, com combustível, portagens e bagagem incluídos.",
    fromWord: "desde",
    estWord: "est.",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Transfer Marraquexe → Essaouira", meta: "2h30 · porta a porta" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Aeroporto Marraquexe → Medina", meta: "Cerca de 15 min · receção na chegada" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Aeroporto Marraquexe → Essaouira", meta: "2h30 · saída direta das chegadas" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Transfer Marraquexe → Agadir", meta: "Cerca de 3h · porta a porta" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Transfer Marraquexe → Casablanca", meta: "Cerca de 3h · porta a porta" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Aeroporto Casablanca → Marraquexe", meta: "Placa com o seu nome em CMN" },
    ],
    returnLabel: "Viagem de regresso?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Essaouira → Aeroporto Marraquexe" },
      { slug: "essaouira-to-marrakech", label: "Essaouira → Marraquexe" },
      { slug: "agadir-to-marrakech", label: "Agadir → Marraquexe" },
    ],
    dayLabel: "Quer o seu motorista para o dia inteiro?",
    dayHref: "/pt/multi-day-tours",
    dayLinkLabel: "Circuitos privados em Marrocos: tarifas e rotas",
    tripsHref: "/pt/day-trips",
    tripsLinkLabel: "Excursões desde Marraquexe",
    trust: [
      { icon: "shield-check", title: "Motoristas licenciados", sub: "Verificados e certificados" },
      { icon: "check", title: "Viaturas seguradas", sub: "Frota moderna com A/C" },
      { icon: "banknote", title: "Pague no dia", sub: "Dinheiro EUR ou MAD · 0% sinal < 300 €" },
      { icon: "whatsapp", title: "Escreva-nos no WhatsApp", sub: "Português, inglês e francês" },
    ],
  },
  nl: {
    kicker: "Snel Boeken",
    heading: "Onze meest geboekte transfers",
    sub: "Per voertuig, inclusief brandstof, tolkosten en bagage.",
    fromWord: "vanaf",
    estWord: "gesch.",
    cards: [
      { slug: "marrakech-to-essaouira", fallback: 127, title: "Transfer Marrakech → Essaouira", meta: "2u30 · deur-tot-deur" },
      { slug: "marrakech-airport-to-marrakech", fallback: 32, title: "Luchthaven Marrakech → Medina", meta: "Ca. 15 min · ontvangst in aankomsthal" },
      { slug: "marrakech-airport-to-essaouira", fallback: 132, title: "Luchthaven Marrakech → Essaouira", meta: "2u30 · vanaf aankomsthal" },
      { slug: "marrakech-to-agadir", fallback: 168, title: "Transfer Marrakech → Agadir", meta: "Ca. 3u · deur-tot-deur" },
      { slug: "marrakech-to-casablanca", fallback: 177, title: "Transfer Marrakech → Casablanca", meta: "Ca. 3u · deur-tot-deur" },
      { slug: "casablanca-airport-to-marrakech", fallback: 159, title: "Luchthaven Casablanca → Marrakech", meta: "Naambordje op CMN luchthaven" },
    ],
    returnLabel: "Terugreis nodig?",
    returnLinks: [
      { slug: "essaouira-to-marrakech-airport", label: "Essaouira → Luchthaven Marrakech" },
      { slug: "essaouira-to-marrakech", label: "Essaouira → Marrakech" },
      { slug: "agadir-to-marrakech", label: "Agadir → Marrakech" },
    ],
    dayLabel: "Eigen chauffeur voor de hele dag?",
    dayHref: "/nl/multi-day-tours",
    dayLinkLabel: "Privé rondreizen Marokko: tarieven & routes",
    tripsHref: "/nl/day-trips",
    tripsLinkLabel: "Dagexcursies vanuit Marrakech",
    trust: [
      { icon: "shield-check", title: "Erkende chauffeurs", sub: "Gecontroleerd & gediplomeerd" },
      { icon: "check", title: "Verzekerde voertuigen", sub: "Moderne auto's met airco" },
      { icon: "banknote", title: "Betaal op de dag zelf", sub: "Contant in EUR of MAD · 0% aanbetaling < €300" },
      { icon: "whatsapp", title: "App ons op WhatsApp", sub: "Engels, Frans & Spaans" },
    ],
  },
};

export default function MostBookedSection({ lang = "en" }: { lang?: LanguageCode }) {
  const t = COPY[lang] || COPY.en;
  const prefix = lang === "en" ? "" : `/${lang}`;

  return (
    <section className="section booked-section" dir={lang === "ar" ? "rtl" : undefined}>
      <div className="wrap">
        <div className="booked-head">
          <span className="section-label label-gold">{t.kicker}</span>
          <h2 className="heading-lg">{t.heading}</h2>
          <p className="booked-sub">{t.sub}</p>
        </div>

        <div className="booked-grid">
          {t.cards.map((c) => {
            const { eur } = getRoutePriceEur(c.slug, c.fallback);
            return (
              <Link key={c.slug} href={`${prefix}/transfers/${c.slug}`} className="booked-card">
                <div className="booked-card-info">
                  <strong className="booked-card-title">{c.title}</strong>
                  <span className="booked-card-meta">{c.meta}</span>
                </div>
                <span className="booked-card-price">
                  {`${t.fromWord} €${eur}`}
                  <small>{` ${t.estWord}`}</small>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="booked-links">
          <p>
            <span>{`${t.returnLabel} `}</span>
            {t.returnLinks.map((rl, idx) => (
              <span key={rl.slug}>
                {idx > 0 && <span className="booked-dot" aria-hidden="true">{" · "}</span>}
                <Link href={`${prefix}/transfers/${rl.slug}`}>{rl.label}</Link>
              </span>
            ))}
          </p>
          <p>
            <span>{`${t.dayLabel} `}</span>
            <Link href={t.dayHref}>{t.dayLinkLabel}</Link>
            <span className="booked-dot" aria-hidden="true">{" · "}</span>
            <Link href={t.tripsHref}>{t.tripsLinkLabel}</Link>
          </p>
        </div>

        <div className="booked-trust">
          {t.trust.map((item) => (
            <div key={item.title} className="booked-trust-item">
              <span className="booked-trust-ico" aria-hidden="true">
                <Icon name={item.icon} size={18} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <span>{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
