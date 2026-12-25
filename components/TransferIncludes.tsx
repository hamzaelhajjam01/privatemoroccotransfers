import type { LanguageCode } from "@/lib/i18n";
import { getRoutePriceEur } from "@/lib/pricing";
import Icon from "./Icon";

/**
 * Homepage block under the route price table:
 * what every transfer includes, and a "somewhere else?" price request.
 */
type Copy = {
  inclTitle: string;
  items: string[];
  priceLead: string;
  priceText: (eur: number) => string;
  elseTitle: string;
  elseText: string;
  elseBtn: string;
  elseWa: string;
};

const COPY: Record<LanguageCode, Copy> = {
  en: {
    inclTitle: "Included in every transfer",
    items: [
      "Your own private vehicle, never shared",
      "Air conditioning",
      "A driver who speaks English and French, Spanish or Italian on request",
      "Pickup at your door, or as close as a car can get to your riad",
      "Flight tracking and unlimited free waiting at the airport",
      "Free cancellation up to 24h before",
      "Fuel and highway tolls",
      "All your luggage",
      "Free Moroccan SIM card at airport pickups, free drinks and Moroccan cookies",
      "Same price day or night, free rebooking if your flight changes",
    ],
    priceLead: "The price is for the car, not per person.",
    priceText: (e) => ` One passenger or four, it's the same: Marrakech to Essaouira is €${e} for all of you.`,
    elseTitle: "Going somewhere else in Morocco?",
    elseText: "Merzouga, Zagora, Chefchaouen, a riad up in the mountains or another airport: we drive all over the country. Send us your route and we reply with a fixed price for your vehicle.",
    elseBtn: "Ask for a price",
    elseWa: "Hello! I'd like a price for a private transfer. From: ... To: ... Date: ... Passengers: ...",
  },
  fr: {
    inclTitle: "Inclus dans chaque transfert",
    items: [
      "Votre véhicule privé, jamais partagé",
      "Climatisation",
      "Un chauffeur qui parle français et anglais",
      "Prise en charge à votre porte, ou au plus près de votre riad",
      "Suivi de vol et attente illimitée offerte à l'aéroport",
      "Annulation gratuite jusqu'à 24 h avant",
      "Carburant et péages d'autoroute",
      "Tous vos bagages",
      "Carte SIM marocaine offerte pour les prises en charge à l'aéroport, eau et en-cas",
    ],
    priceLead: "Le prix est par véhicule, pas par personne.",
    priceText: (e) => ` Un passager ou quatre, c'est pareil : Marrakech → Essaouira coûte ${e} € pour vous tous.`,
    elseTitle: "Vous allez ailleurs au Maroc ?",
    elseText: "Merzouga, Zagora, Chefchaouen, un riad dans les montagnes ou un autre aéroport : nous roulons dans tout le pays. Envoyez-nous votre trajet et nous vous répondons avec un prix fixe pour votre véhicule.",
    elseBtn: "Demander un prix",
    elseWa: "Bonjour ! Je souhaite un prix pour un transfert privé. Départ : ... Arrivée : ... Date : ... Passagers : ...",
  },
  es: {
    inclTitle: "Incluido en cada traslado",
    items: [
      "Su propio vehículo privado, nunca compartido",
      "Aire acondicionado",
      "Un conductor que habla inglés y francés",
      "Recogida en su puerta, o lo más cerca posible de su riad",
      "Seguimiento del vuelo y espera gratuita ilimitada en el aeropuerto",
      "Cancelación gratuita hasta 24 h antes",
      "Combustible y peajes de autopista",
      "Todo su equipaje",
      "Tarjeta SIM marroquí gratis en las recogidas en el aeropuerto, agua y algo para picar",
    ],
    priceLead: "El precio es por vehículo, no por persona.",
    priceText: (e) => ` Un pasajero o cuatro, es lo mismo: Marrakech → Esauira cuesta ${e} € para todos.`,
    elseTitle: "¿Va a otro lugar de Marruecos?",
    elseText: "Merzouga, Zagora, Chefchaouen, un riad en las montañas u otro aeropuerto: conducimos por todo el país. Envíenos su ruta y le respondemos con un precio fijo para su vehículo.",
    elseBtn: "Pedir un precio",
    elseWa: "¡Hola! Quisiera un precio para un traslado privado. Desde: ... Hasta: ... Fecha: ... Pasajeros: ...",
  },
  it: {
    inclTitle: "Incluso in ogni transfer",
    items: [
      "Il vostro veicolo privato, mai condiviso",
      "Aria condizionata",
      "Un autista che parla inglese e francese",
      "Prelievo alla vostra porta, o il più vicino possibile al riad",
      "Monitoraggio del volo e attesa gratuita illimitata in aeroporto",
      "Cancellazione gratuita fino a 24 ore prima",
      "Carburante e pedaggi autostradali",
      "Tutti i vostri bagagli",
      "SIM marocchina gratuita per i prelievi in aeroporto, acqua e snack",
    ],
    priceLead: "Il prezzo è per veicolo, non a persona.",
    priceText: (e) => ` Un passeggero o quattro, è uguale: Marrakech → Essaouira costa ${e} € per tutti voi.`,
    elseTitle: "Andate altrove in Marocco?",
    elseText: "Merzouga, Zagora, Chefchaouen, un riad in montagna o un altro aeroporto: guidiamo in tutto il paese. Inviateci il vostro percorso e vi rispondiamo con un prezzo fisso per il vostro veicolo.",
    elseBtn: "Chiedi un prezzo",
    elseWa: "Ciao! Vorrei un prezzo per un transfer privato. Da: ... A: ... Data: ... Passeggeri: ...",
  },
  de: {
    inclTitle: "In jedem Transfer inklusive",
    items: [
      "Ihr eigenes Privatfahrzeug, nie geteilt",
      "Klimaanlage",
      "Ein Fahrer, der Englisch und Französisch spricht",
      "Abholung an Ihrer Tür oder so nah wie möglich an Ihrem Riad",
      "Flugverfolgung und unbegrenzte kostenlose Wartezeit am Flughafen",
      "Kostenlose Stornierung bis 24 Std. vorher",
      "Kraftstoff und Autobahnmaut",
      "Ihr gesamtes Gepäck",
      "Kostenlose marokkanische SIM-Karte bei Abholung am Flughafen, Wasser und Snacks",
    ],
    priceLead: "Der Preis gilt pro Fahrzeug, nicht pro Person.",
    priceText: (e) => ` Ein Fahrgast oder vier, es ist gleich: Marrakesch → Essaouira kostet ${e} € für alle zusammen.`,
    elseTitle: "Woandershin in Marokko?",
    elseText: "Merzouga, Zagora, Chefchaouen, ein Riad in den Bergen oder ein anderer Flughafen: Wir fahren im ganzen Land. Schicken Sie uns Ihre Strecke, und wir antworten mit einem Festpreis für Ihr Fahrzeug.",
    elseBtn: "Preis anfragen",
    elseWa: "Hallo! Ich hätte gern einen Preis für einen Privattransfer. Von: ... Nach: ... Datum: ... Personen: ...",
  },
  ar: {
    inclTitle: "مشمول في كل رحلة توصيل",
    items: [
      "سيارة خاصة بك وحدك، غير مشتركة",
      "تكييف الهواء",
      "سائق يتحدث الإنجليزية والفرنسية",
      "الاستقبال من باب منزلك، أو من أقرب نقطة إلى رياضك",
      "تتبع الرحلة الجوية وانتظار مجاني غير محدودة في المطار",
      "إلغاء مجاني حتى 24 ساعة قبل الموعد",
      "الوقود ورسوم الطريق السيار",
      "كل أمتعتك",
      "شريحة هاتف مغربية مجانية عند الاستقبال في المطار، مع ماء ووجبات خفيفة",
    ],
    priceLead: "السعر للسيارة وليس للشخص.",
    priceText: (e) => ` راكب واحد أو أربعة، السعر نفسه: من مراكش إلى الصويرة ${e} € لكم جميعاً.`,
    elseTitle: "وجهتك مكان آخر في المغرب؟",
    elseText: "مرزوكة، زاكورة، شفشاون، رياض في الجبال أو مطار آخر: نتنقل في كل أنحاء المغرب. أرسل لنا مسارك ونرد عليك بسعر ثابت لسيارتك.",
    elseBtn: "اطلب السعر",
    elseWa: "السلام عليكم! أريد سعراً لرحلة توصيل خاصة. من: ... إلى: ... التاريخ: ... عدد الركاب: ...",
  },
  pt: {
    inclTitle: "Incluído em cada transfer",
    items: [
      "O seu próprio veículo privado, nunca partilhado",
      "Ar condicionado",
      "Um motorista que fala inglês e francês",
      "Recolha à sua porta, ou o mais perto possível do seu riad",
      "Acompanhamento do voo e espera gratuita ilimitada no aeroporto",
      "Cancelamento grátis até 24 h antes",
      "Combustível e portagens",
      "Toda a sua bagagem",
      "Cartão SIM marroquino grátis nas recolhas no aeroporto, água e snacks",
    ],
    priceLead: "O preço é por veículo, não por pessoa.",
    priceText: (e) => ` Um passageiro ou quatro, é igual: Marraquexe → Essaouira custa ${e} € para todos.`,
    elseTitle: "Vai para outro lugar em Marrocos?",
    elseText: "Merzouga, Zagora, Chefchaouen, um riad nas montanhas ou outro aeroporto: conduzimos por todo o país. Envie-nos o seu percurso e respondemos com um preço fixo para o seu veículo.",
    elseBtn: "Pedir um preço",
    elseWa: "Olá! Gostaria de um preço para um transfer privado. De: ... Para: ... Data: ... Passageiros: ...",
  },
  nl: {
    inclTitle: "Inbegrepen bij elke transfer",
    items: [
      "Uw eigen privévoertuig, nooit gedeeld",
      "Airconditioning",
      "Een chauffeur die Engels en Frans spreekt",
      "Ophalen aan uw deur, of zo dicht mogelijk bij uw riad",
      "Vluchtvolging en onbeperkte gratis wachttijd op de luchthaven",
      "Gratis annuleren tot 24 uur van tevoren",
      "Brandstof en tol",
      "Al uw bagage",
      "Gratis Marokkaanse simkaart bij ophalen op de luchthaven, water en snacks",
    ],
    priceLead: "De prijs is per voertuig, niet per persoon.",
    priceText: (e) => ` Eén passagier of vier, het maakt niet uit: Marrakech → Essaouira kost € ${e} voor u allemaal.`,
    elseTitle: "Ergens anders naartoe in Marokko?",
    elseText: "Merzouga, Zagora, Chefchaouen, een riad in de bergen of een andere luchthaven: wij rijden door het hele land. Stuur ons uw route en wij antwoorden met een vaste prijs voor uw voertuig.",
    elseBtn: "Vraag een prijs",
    elseWa: "Hallo! Ik wil graag een prijs voor een privétransfer. Van: ... Naar: ... Datum: ... Passagiers: ...",
  },
};

export default function TransferIncludes({ lang = "en" }: { lang?: LanguageCode }) {
  const t = COPY[lang] || COPY.en;
  const { eur } = getRoutePriceEur("marrakech-to-essaouira", 127);
  return (
    <div className="incl-grid" dir={lang === "ar" ? "rtl" : undefined}>
      <div className="incl-card">
        <h3 className="incl-title">
          <span className="incl-ico" aria-hidden="true"><Icon name="check" size={18} /></span>
          {t.inclTitle}
        </h3>
        <ul className="incl-list">
          {t.items.map((i) => (
            <li key={i}>
              <Icon name="check" size={16} />
              <span>{i}</span>
            </li>
          ))}
        </ul>
        <p className="incl-price">
          <strong>{t.priceLead}</strong>
          {t.priceText(eur)}
        </p>
      </div>
      <div className="incl-card">
        <h3 className="incl-title">
          <span className="incl-ico" aria-hidden="true"><Icon name="map-pin" size={18} /></span>
          {t.elseTitle}
        </h3>
        <p className="incl-text">{t.elseText}</p>
        <button type="button" className="btn btn-gold incl-btn" data-wa={t.elseWa}>
          {t.elseBtn}
        </button>
      </div>
    </div>
  );
}
