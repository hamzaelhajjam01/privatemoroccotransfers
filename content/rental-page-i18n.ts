/**
 * Car rental page text for the 7 translated versions (/fr/location-voiture, /es/alquiler-coches, …).
 * The English page lives in app/(en)/car-rental/page.tsx. Prices and terms come from content/rental-cars.ts.
 */
import type { RentalCategory } from "@/content/rental-cars";

export type RentalVals = {
  from: number;
  max: number;
  minDays: number;
  delivery: string; // "500"
  deliveryEur: number;
};

export type RentalPageText = {
  title: string;
  description: string;
  home: string;
  crumb: string;
  label: string;
  h1: string;
  sub: string;
  intro: string;
  includes: string[];
  cats: Record<RentalCategory, { title: string; note: string }>;
  eur: (n: number) => string;
  fromPerDay: (n: number) => string;
  seats: (n: number) => string;
  minDaysTag: string;
  cardIncludes: string[];
  fromWord: string;
  perDayLine: (price: number, total: number) => string;
  book: string;
  alt: (model: string, colour: string) => string;
  howLabel: string;
  howH2: string;
  steps: { h: string; p: string }[];
  rentLabel: string;
  rentH2: string;
  rentText: { before: string; airport: string; mid: string; dayTrips: string; mid2: string; tours: string; after: string };
  faqLabel: string;
  faqs: { q: string; a: string }[];
  ctaH2: string;
  ctaP: string;
  ctaBtn: string;
  waCar: (model: string, colour: string, price: number) => string;
  waGeneric: string;
  serviceName: string;
  serviceDesc: string;
};

export const RENTAL_PAGE: Record<"fr" | "es" | "it" | "de" | "ar" | "pt" | "nl", (v: RentalVals) => RentalPageText> = {
  fr: (v) => {
    const eur = (n: number) => `${n} €`;
    return {
      title: "Location Voiture Marrakech & Maroc – Assurance Tous Risques",
      description: `Location de voiture à Marrakech et partout au Maroc dès ${eur(v.from)}/jour : assurance tous risques, kilométrage illimité, livraison gratuite à l'aéroport.`,
      home: "Accueil",
      crumb: "Location de voiture",
      label: "Sans chauffeur · Assurance tous risques · Km illimités",
      h1: "Location de Voiture à Marrakech et au Maroc",
      sub: `Louez une voiture dès ${eur(v.from)} par jour avec assurance tous risques et kilométrage illimité, livrée gratuitement à votre hôtel, riad ou à l'aéroport de Marrakech.`,
      intro: `Découvrez le Maroc à votre rythme. Louez une voiture à Marrakech et dans tout le Maroc, de ${eur(v.from)} par jour pour une Dacia Logan ou une Renault Clio jusqu'à ${eur(v.max)} par jour pour un SUV Kia Sportage. L'assurance tous risques et le kilométrage illimité sont toujours inclus, les permis étrangers sont acceptés et nous vous apportons la voiture : un agent vous accueille à l'aéroport de Marrakech, à votre hôtel ou à votre riad et vous remet les clés.`,
      includes: ["Assurance tous risques incluse", "Kilométrage illimité", "Livraison gratuite à Marrakech", "Livraison partout au Maroc", "Permis étrangers acceptés", "Clés remises par notre agent"],
      cats: {
        Economy: { title: "Voitures économiques", note: "Faciles à conduire et à garer, idéales en ville et sur la côte." },
        Compact: { title: "Compacte", note: "La toute nouvelle Renault Clio, confortable sur autoroute." },
        SUV: { title: "SUV", note: "Position de conduite haute, parfait pour l'Atlas et les routes difficiles." },
        "Large SUV": { title: "Grand SUV", note: "Plus d'espace et de confort pour les familles et les longs trajets." },
      },
      eur,
      fromPerDay: (n) => `Dès ${eur(n)} / jour`,
      seats: (n) => `${n} places`,
      minDaysTag: `Min. ${v.minDays} jours`,
      cardIncludes: ["Assurance tous risques", "Km illimités", "Livraison gratuite à Marrakech"],
      fromWord: "Dès",
      perDayLine: (p, t) => `par jour · ${v.minDays} jours : ${eur(t)}`,
      book: "Réserver",
      alt: (m, c) => `Location ${m} ${c}, disponible à Marrakech`,
      howLabel: "Réservation simple",
      howH2: "Comment fonctionne la location",
      steps: [
        { h: "1. Réservez sur WhatsApp", p: "Envoyez-nous la voiture souhaitée, vos dates et le lieu de prise en charge. Nous confirmons la disponibilité et le prix total." },
        { h: "2. Rencontrez l'agent", p: `Un agent de notre agence de location partenaire vous remet la voiture, fait l'état des lieux avec vous, signe le contrat et prend la caution remboursable (empreinte bancaire ou espèces).` },
        { h: "3. Roulez puis rendez la voiture", p: "Profitez du kilométrage illimité avec l'assurance tous risques. Rendez la voiture au lieu et à l'heure convenus, et votre caution est libérée." },
      ],
      rentLabel: "Louer ou prendre un chauffeur ?",
      rentH2: "Vous hésitez à conduire au Maroc ?",
      rentText: {
        before: "Les autoroutes et les grands axes sont bons, mais la circulation en ville est dense, les médinas sont piétonnes et les routes de montagne demandent de la concentration. Si vous préférez vous laisser conduire, nous proposons aussi des ",
        airport: "transferts aéroport",
        mid: ", des ",
        dayTrips: "excursions à la journée",
        mid2: " et des ",
        tours: "circuits privés avec chauffeur",
        after: " à prix estimé.",
      },
      faqLabel: "Questions",
      faqs: [
        { q: "Combien coûte la location d'une voiture au Maroc ?", a: `Nos voitures coûtent de ${eur(v.from)} par jour pour une citadine (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) jusqu'à ${eur(v.max)} par jour pour un SUV Kia Sportage. Les prix incluent l'assurance tous risques et le kilométrage illimité. La durée minimum est de ${v.minDays} jours.` },
        { q: "Qu'est-ce qui est inclus dans le prix ?", a: "L'assurance tous risques, le kilométrage illimité et la livraison gratuite partout à Marrakech, y compris à l'aéroport, à votre hôtel ou au point le plus proche de votre riad. Un agent vous remet la voiture, vous explique tout et s'occupe des papiers." },
        { q: "Y a-t-il une caution ?", a: `Oui, une caution remboursable. Elle peut être bloquée sur votre carte bancaire (non débitée) ou versée en espèces, et elle est libérée au retour de la voiture. Le montant dépend de la voiture : nous vous le confirmons sur WhatsApp lors de la réservation.` },
        { q: "Puis-je louer une voiture au Maroc avec un permis étranger ?", a: "Oui, les permis de conduire étrangers sont acceptés. Munissez-vous de votre permis et de votre passeport. Si votre permis n'est pas en caractères latins, un permis international est recommandé. Demandez-nous l'âge minimum du conducteur sur WhatsApp." },
        { q: "La voiture peut-elle être livrée en dehors de Marrakech ?", a: `Oui. La livraison est gratuite à Marrakech, aéroport compris. Partout ailleurs au Maroc, par exemple à Casablanca, Agadir ou Fès, la livraison coûte ${v.delivery} MAD (environ ${eur(v.deliveryEur)}). Indiquez-nous l'adresse et l'heure lors de la réservation.` },
        { q: "Quelle est la durée minimum de location ?", a: `${v.minDays} jours. Pour une location plus longue, demandez-nous un prix pour vos dates exactes sur WhatsApp.` },
        { q: "Vaut-il mieux louer une voiture ou prendre un chauffeur privé au Maroc ?", a: "Louez une voiture si vous êtes à l'aise au volant et voulez une liberté totale. Un chauffeur privé est plus simple dans les grandes villes, sur les longues routes de montagne et à l'arrivée à l'aéroport, sans chercher de parking près de la médina. Nous proposons les deux, vous pouvez donc les combiner : un chauffeur depuis l'aéroport et une voiture de location pour la côte, par exemple." },
      ],
      ctaH2: "Prêt à louer une voiture ?",
      ctaP: "Indiquez-nous la voiture, vos dates et votre lieu de prise en charge sur WhatsApp : nous confirmons la disponibilité et le prix total.",
      ctaBtn: "Réserver sur WhatsApp",
      waCar: (m, c, p) => `Bonjour ! Je souhaite louer la ${m} (${c}, ${eur(p)}/jour). Mes dates : ... Lieu de prise en charge : ...`,
      waGeneric: "Bonjour ! Je souhaite louer une voiture au Maroc. Mes dates : ... Lieu de prise en charge : ...",
      serviceName: "Location de voiture au Maroc",
      serviceDesc: "Location de voiture sans chauffeur à Marrakech et partout au Maroc, avec assurance tous risques, kilométrage illimité et livraison à l'aéroport de Marrakech, aux hôtels et aux riads.",
    };
  },

  es: (v) => {
    const eur = (n: number) => `${n} €`;
    return {
      title: "Alquiler de Coches en Marrakech y Marruecos – Todo Riesgo",
      description: `Alquiler de coches en Marrakech y en todo Marruecos desde ${eur(v.from)}/día: seguro a todo riesgo, kilometraje ilimitado y entrega gratis en el aeropuerto.`,
      home: "Inicio",
      crumb: "Alquiler de coches",
      label: "Sin conductor · Seguro a todo riesgo · Km ilimitados",
      h1: "Alquiler de Coches en Marrakech y Marruecos",
      sub: `Alquile un coche desde ${eur(v.from)} al día con seguro a todo riesgo y kilometraje ilimitado, entregado gratis en su hotel, riad o en el aeropuerto de Marrakech.`,
      intro: `Descubra Marruecos a su ritmo. Alquile un coche en Marrakech y en todo Marruecos, desde ${eur(v.from)} al día por un Dacia Logan o un Renault Clio hasta ${eur(v.max)} al día por un SUV Kia Sportage. El seguro a todo riesgo y el kilometraje ilimitado siempre están incluidos, se aceptan permisos de conducir extranjeros y le llevamos el coche: un agente le recibe en el aeropuerto de Marrakech, en su hotel o en su riad y le entrega las llaves.`,
      includes: ["Seguro a todo riesgo incluido", "Kilometraje ilimitado", "Entrega gratis en Marrakech", "Entrega en todo Marruecos", "Se aceptan permisos extranjeros", "Llaves entregadas por nuestro agente"],
      cats: {
        Economy: { title: "Coches económicos", note: "Fáciles de conducir y aparcar, ideales para la ciudad y la costa." },
        Compact: { title: "Compacto", note: "El nuevo Renault Clio, cómodo en autopista." },
        SUV: { title: "SUV", note: "Posición de conducción elevada, perfecto para el Atlas y carreteras difíciles." },
        "Large SUV": { title: "SUV grande", note: "Más espacio y comodidad para familias y viajes largos." },
      },
      eur,
      fromPerDay: (n) => `Desde ${eur(n)} / día`,
      seats: (n) => `${n} plazas`,
      minDaysTag: `Mín. ${v.minDays} días`,
      cardIncludes: ["Seguro a todo riesgo", "Km ilimitados", "Entrega gratis en Marrakech"],
      fromWord: "Desde",
      perDayLine: (p, t) => `al día · ${v.minDays} días: ${eur(t)}`,
      book: "Reservar",
      alt: (m, c) => `Alquiler ${m} ${c}, disponible en Marrakech`,
      howLabel: "Reserva sencilla",
      howH2: "Cómo funciona el alquiler",
      steps: [
        { h: "1. Reserve por WhatsApp", p: "Envíenos el coche que desea, sus fechas y dónde quiere recogerlo. Confirmamos la disponibilidad y el precio total." },
        { h: "2. Conozca al agente", p: `Un agente de nuestra agencia de alquiler asociada le entrega el coche, lo revisa con usted, firma el contrato y toma la fianza reembolsable (bloqueo en tarjeta o efectivo).` },
        { h: "3. Conduzca y devuelva", p: "Disfrute del kilometraje ilimitado con seguro a todo riesgo. Devuelva el coche en el lugar y la hora acordados y se libera su fianza." },
      ],
      rentLabel: "¿Alquilar o contratar un conductor?",
      rentH2: "¿Duda en conducir en Marruecos?",
      rentText: {
        before: "Las autopistas y carreteras principales están bien, pero el tráfico en las ciudades es intenso, las medinas son peatonales y las carreteras de montaña exigen concentración. Si prefiere relajarse, también ofrecemos ",
        airport: "traslados desde el aeropuerto",
        mid: ", ",
        dayTrips: "excursiones de un día",
        mid2: " y ",
        tours: "circuitos privados con conductor",
        after: " a precio estimado.",
      },
      faqLabel: "Preguntas",
      faqs: [
        { q: "¿Cuánto cuesta alquilar un coche en Marruecos?", a: `Nuestros coches cuestan desde ${eur(v.from)} al día por un económico (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) hasta ${eur(v.max)} al día por un SUV Kia Sportage. Los precios incluyen seguro a todo riesgo y kilometraje ilimitado. El alquiler mínimo es de ${v.minDays} días.` },
        { q: "¿Qué incluye el precio del alquiler?", a: "Seguro a todo riesgo, kilometraje ilimitado y entrega gratis en cualquier punto de Marrakech, incluido el aeropuerto, su hotel o el punto más cercano a su riad. Un agente le entrega el coche, se lo explica todo y gestiona el papeleo." },
        { q: "¿Hay que dejar fianza?", a: `Sí, una fianza reembolsable. Puede bloquearse en su tarjeta de crédito (sin cargo) o pagarse en efectivo, y se libera al devolver el coche. El importe depende del coche: se lo confirmamos por WhatsApp al reservar.` },
        { q: "¿Puedo alquilar un coche en Marruecos con un permiso de conducir extranjero?", a: "Sí, se aceptan permisos de conducir extranjeros. Lleve su permiso y su pasaporte. Si su permiso no está en alfabeto latino, se recomienda el permiso internacional. Pregúntenos por WhatsApp la edad mínima del conductor." },
        { q: "¿Pueden entregar el coche fuera de Marrakech?", a: `Sí. La entrega es gratis en Marrakech, aeropuerto incluido. En cualquier otro lugar de Marruecos, por ejemplo Casablanca, Agadir o Fez, la entrega cuesta ${v.delivery} MAD (unos ${eur(v.deliveryEur)}). Indíquenos la dirección y la hora al reservar.` },
        { q: "¿Cuál es el periodo mínimo de alquiler?", a: `${v.minDays} días. Para alquileres más largos, pídanos por WhatsApp un precio para sus fechas exactas.` },
        { q: "¿Es mejor alquilar un coche o contratar un conductor privado en Marruecos?", a: "Alquile un coche si conduce con seguridad y quiere total libertad. Un conductor privado es más cómodo en las grandes ciudades, en las carreteras de montaña largas y a la llegada al aeropuerto, y no tendrá que buscar aparcamiento cerca de la medina. Ofrecemos ambos, así que puede combinarlos: por ejemplo, un conductor desde el aeropuerto y un coche de alquiler para la costa." },
      ],
      ctaH2: "¿Listo para alquilar un coche?",
      ctaP: "Indíquenos por WhatsApp el coche, sus fechas y el lugar de recogida, y le confirmaremos la disponibilidad y el precio total.",
      ctaBtn: "Reservar por WhatsApp",
      waCar: (m, c, p) => `¡Hola! Quiero alquilar el ${m} (${c}, ${eur(p)}/día). Mis fechas: ... Lugar de recogida: ...`,
      waGeneric: "¡Hola! Quiero alquilar un coche en Marruecos. Mis fechas: ... Lugar de recogida: ...",
      serviceName: "Alquiler de coches en Marruecos",
      serviceDesc: "Alquiler de coches sin conductor en Marrakech y en todo Marruecos, con seguro a todo riesgo, kilometraje ilimitado y entrega en el aeropuerto de Marrakech, hoteles y riads.",
    };
  },

  it: (v) => {
    const eur = (n: number) => `${n} €`;
    return {
      title: "Noleggio Auto Marrakech e Marocco – Kasko e Km Illimitati",
      description: `Noleggio auto a Marrakech e in tutto il Marocco da ${eur(v.from)}/giorno: kasko completa, chilometraggio illimitato e consegna gratuita in aeroporto.`,
      home: "Home",
      crumb: "Noleggio auto",
      label: "Senza autista · Kasko completa · Km illimitati",
      h1: "Noleggio Auto a Marrakech e in Marocco",
      sub: `Noleggia un'auto da ${eur(v.from)} al giorno con kasko completa e chilometraggio illimitato, consegnata gratis al tuo hotel, riad o all'aeroporto di Marrakech.`,
      intro: `Scopri il Marocco con i tuoi tempi. Noleggia un'auto a Marrakech e in tutto il Marocco, da ${eur(v.from)} al giorno per una Dacia Logan o una Renault Clio fino a ${eur(v.max)} al giorno per un SUV Kia Sportage. Kasko completa e chilometraggio illimitato sono sempre inclusi, le patenti straniere sono accettate e l'auto te la portiamo noi: un agente ti incontra all'aeroporto di Marrakech, in hotel o al tuo riad e ti consegna le chiavi.`,
      includes: ["Kasko completa inclusa", "Chilometraggio illimitato", "Consegna gratuita a Marrakech", "Consegna in tutto il Marocco", "Patenti straniere accettate", "Chiavi consegnate dal nostro agente"],
      cats: {
        Economy: { title: "Auto economiche", note: "Facili da guidare e parcheggiare, ideali in città e sulla costa." },
        Compact: { title: "Compatta", note: "La nuovissima Renault Clio, comoda in autostrada." },
        SUV: { title: "SUV", note: "Guida rialzata, perfetto per l'Atlante e le strade sterrate." },
        "Large SUV": { title: "SUV grande", note: "Più spazio e comfort per famiglie e lunghi viaggi." },
      },
      eur,
      fromPerDay: (n) => `Da ${eur(n)} / giorno`,
      seats: (n) => `${n} posti`,
      minDaysTag: `Min. ${v.minDays} giorni`,
      cardIncludes: ["Kasko completa", "Km illimitati", "Consegna gratuita a Marrakech"],
      fromWord: "Da",
      perDayLine: (p, t) => `al giorno · ${v.minDays} giorni: ${eur(t)}`,
      book: "Prenota",
      alt: (m, c) => `Noleggio ${m} ${c}, disponibile a Marrakech`,
      howLabel: "Prenotazione semplice",
      howH2: "Come funziona il noleggio",
      steps: [
        { h: "1. Prenota su WhatsApp", p: "Inviaci l'auto che desideri, le date e dove vuoi ritirarla. Confermiamo disponibilità e prezzo totale." },
        { h: "2. Incontra l'agente", p: `Un agente della nostra agenzia di noleggio partner ti consegna l'auto, la controlla con te, firma il contratto e prende il deposito cauzionale rimborsabile (blocco sulla carta o contanti).` },
        { h: "3. Guida e riconsegna", p: "Goditi il chilometraggio illimitato con la kasko completa. Riconsegna l'auto nel luogo e all'ora concordati e il deposito viene sbloccato." },
      ],
      rentLabel: "Noleggio o autista?",
      rentH2: "Indeciso se guidare in Marocco?",
      rentText: {
        before: "Autostrade e strade principali sono buone, ma il traffico in città è intenso, le medine sono pedonali e le strade di montagna richiedono concentrazione. Se preferisci rilassarti, offriamo anche ",
        airport: "transfer dall'aeroporto",
        mid: ", ",
        dayTrips: "escursioni di un giorno",
        mid2: " e ",
        tours: "tour privati con autista",
        after: " a prezzo stimato.",
      },
      faqLabel: "Domande",
      faqs: [
        { q: "Quanto costa noleggiare un'auto in Marocco?", a: `Le nostre auto costano da ${eur(v.from)} al giorno per un'utilitaria (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) fino a ${eur(v.max)} al giorno per un SUV Kia Sportage. I prezzi includono kasko completa e chilometraggio illimitato. Il noleggio minimo è di ${v.minDays} giorni.` },
        { q: "Cosa è incluso nel prezzo?", a: "Kasko completa, chilometraggio illimitato e consegna gratuita ovunque a Marrakech, compreso l'aeroporto, il tuo hotel o il punto più vicino al tuo riad. Un agente ti consegna l'auto, ti spiega tutto e si occupa dei documenti." },
        { q: "È previsto un deposito cauzionale?", a: `Sì, un deposito rimborsabile. Può essere bloccato sulla carta di credito (non addebitato) o versato in contanti, e viene sbloccato alla riconsegna dell'auto. L'importo dipende dall'auto: te lo confermiamo su WhatsApp al momento della prenotazione.` },
        { q: "Posso noleggiare un'auto in Marocco con una patente straniera?", a: "Sì, le patenti straniere sono accettate. Porta con te patente e passaporto. Se la tua patente non è in caratteri latini, è consigliato il permesso internazionale di guida. Chiedici su WhatsApp l'età minima del conducente." },
        { q: "L'auto può essere consegnata fuori Marrakech?", a: `Sì. La consegna è gratuita a Marrakech, aeroporto compreso. Altrove in Marocco, per esempio a Casablanca, Agadir o Fes, la consegna costa ${v.delivery} MAD (circa ${eur(v.deliveryEur)}). Indicaci indirizzo e orario al momento della prenotazione.` },
        { q: "Qual è la durata minima del noleggio?", a: `${v.minDays} giorni. Per noleggi più lunghi, chiedici su WhatsApp un prezzo per le tue date esatte.` },
        { q: "Meglio noleggiare un'auto o prendere un autista privato in Marocco?", a: "Noleggia un'auto se guidi con sicurezza e vuoi la massima libertà. Un autista privato è più comodo nelle grandi città, sulle lunghe strade di montagna e all'arrivo in aeroporto, senza cercare parcheggio vicino alla medina. Offriamo entrambi, quindi puoi combinarli: per esempio un autista dall'aeroporto e un'auto a noleggio per la costa." },
      ],
      ctaH2: "Pronto a noleggiare un'auto?",
      ctaP: "Scrivici su WhatsApp l'auto, le date e il luogo di ritiro: ti confermiamo disponibilità e prezzo totale.",
      ctaBtn: "Prenota su WhatsApp",
      waCar: (m, c, p) => `Ciao! Vorrei noleggiare la ${m} (${c}, ${eur(p)}/giorno). Le mie date: ... Luogo di ritiro: ...`,
      waGeneric: "Ciao! Vorrei noleggiare un'auto in Marocco. Le mie date: ... Luogo di ritiro: ...",
      serviceName: "Noleggio auto in Marocco",
      serviceDesc: "Noleggio auto senza autista a Marrakech e in tutto il Marocco, con kasko completa, chilometraggio illimitato e consegna all'aeroporto di Marrakech, negli hotel e nei riad.",
    };
  },

  de: (v) => {
    const eur = (n: number) => `${n} €`;
    return {
      title: "Mietwagen Marrakesch & Marokko – Vollkasko, unbegrenzte km",
      description: `Mietwagen in Marrakesch (Marrakech) und ganz Marokko ab ${eur(v.from)}/Tag: Vollkasko, unbegrenzte Kilometer und kostenlose Zustellung am Flughafen.`,
      home: "Startseite",
      crumb: "Mietwagen",
      label: "Selbstfahrer · Vollkasko · Unbegrenzte km",
      h1: "Mietwagen in Marrakesch und Marokko",
      sub: `Mieten Sie ein Auto ab ${eur(v.from)} pro Tag mit Vollkasko und unbegrenzten Kilometern, kostenlos geliefert an Ihr Hotel, Ihr Riad oder den Flughafen Marrakesch.`,
      intro: `Entdecken Sie Marokko in Ihrem eigenen Tempo. Mieten Sie ein Auto in Marrakesch und ganz Marokko, von ${eur(v.from)} pro Tag für einen Dacia Logan oder Renault Clio bis ${eur(v.max)} pro Tag für einen Kia Sportage SUV. Vollkasko und unbegrenzte Kilometer sind immer inklusive, ausländische Führerscheine werden akzeptiert und wir bringen Ihnen das Auto: Ein Mitarbeiter empfängt Sie am Flughafen Marrakesch, in Ihrem Hotel oder Riad und übergibt Ihnen die Schlüssel.`,
      includes: ["Vollkasko inklusive", "Unbegrenzte Kilometer", "Kostenlose Zustellung in Marrakesch", "Zustellung in ganz Marokko", "Ausländische Führerscheine akzeptiert", "Schlüsselübergabe durch unseren Mitarbeiter"],
      cats: {
        Economy: { title: "Kleinwagen", note: "Leicht zu fahren und zu parken, ideal für Städte und die Küste." },
        Compact: { title: "Kompaktklasse", note: "Der neueste Renault Clio, komfortabel auf der Autobahn." },
        SUV: { title: "SUV", note: "Erhöhte Sitzposition, ideal für den Atlas und schlechte Straßen." },
        "Large SUV": { title: "Großer SUV", note: "Mehr Platz und Komfort für Familien und lange Strecken." },
      },
      eur,
      fromPerDay: (n) => `Ab ${eur(n)} / Tag`,
      seats: (n) => `${n} Sitze`,
      minDaysTag: `Mind. ${v.minDays} Tage`,
      cardIncludes: ["Vollkasko", "Unbegrenzte km", "Kostenlose Zustellung in Marrakesch"],
      fromWord: "Ab",
      perDayLine: (p, t) => `pro Tag · ${v.minDays} Tage: ${eur(t)}`,
      book: "Buchen",
      alt: (m, c) => `Mietwagen ${m} in ${c}, verfügbar in Marrakesch`,
      howLabel: "Einfach buchen",
      howH2: "So funktioniert die Anmietung",
      steps: [
        { h: "1. Per WhatsApp buchen", p: "Schicken Sie uns das gewünschte Auto, Ihre Reisedaten und den Abholort. Wir bestätigen Verfügbarkeit und Gesamtpreis." },
        { h: "2. Mitarbeiter treffen", p: `Ein Mitarbeiter unserer Partner-Autovermietung übergibt Ihnen das Auto, prüft es mit Ihnen, unterschreibt den Mietvertrag und nimmt die erstattungsfähige Kaution entgegen (Kreditkartenblockierung oder bar).` },
        { h: "3. Fahren und zurückgeben", p: "Genießen Sie unbegrenzte Kilometer mit Vollkasko. Geben Sie das Auto am vereinbarten Ort und zur vereinbarten Zeit zurück, und Ihre Kaution wird freigegeben." },
      ],
      rentLabel: "Mietwagen oder Fahrer?",
      rentH2: "Unsicher, ob Sie in Marokko selbst fahren möchten?",
      rentText: {
        before: "Autobahnen und Hauptstraßen sind gut, aber der Stadtverkehr ist dicht, die Medinas sind autofrei und Bergstraßen erfordern Konzentration. Wenn Sie sich lieber fahren lassen, bieten wir auch ",
        airport: "Flughafentransfers",
        mid: ", ",
        dayTrips: "Tagesausflüge",
        mid2: " und ",
        tours: "private Rundreisen mit Fahrer",
        after: " zum geschätzten Festpreis an.",
      },
      faqLabel: "Fragen",
      faqs: [
        { q: "Was kostet ein Mietwagen in Marokko?", a: `Unsere Mietwagen kosten ab ${eur(v.from)} pro Tag für einen Kleinwagen (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) bis ${eur(v.max)} pro Tag für einen Kia Sportage SUV. Die Preise enthalten Vollkasko und unbegrenzte Kilometer. Die Mindestmietdauer beträgt ${v.minDays} Tage.` },
        { q: "Was ist im Mietpreis enthalten?", a: "Vollkasko, unbegrenzte Kilometer und kostenlose Zustellung überall in Marrakesch, auch am Flughafen, an Ihrem Hotel oder am nächstgelegenen Punkt zu Ihrem Riad. Ein Mitarbeiter übergibt Ihnen das Auto, erklärt alles und erledigt die Formalitäten." },
        { q: "Gibt es eine Kaution?", a: `Ja, eine erstattungsfähige Kaution. Sie kann auf Ihrer Kreditkarte blockiert (nicht abgebucht) oder bar hinterlegt werden und wird bei Rückgabe des Autos freigegeben. Die Höhe hängt vom Auto ab: Wir bestätigen sie Ihnen bei der Buchung per WhatsApp.` },
        { q: "Kann ich in Marokko mit einem deutschen Führerschein ein Auto mieten?", a: "Ja, ausländische Führerscheine, auch aus Deutschland, Österreich und der Schweiz, werden akzeptiert. Bringen Sie Führerschein und Reisepass mit. Ist Ihr Führerschein nicht in lateinischer Schrift, empfehlen wir einen internationalen Führerschein. Fragen Sie uns per WhatsApp nach dem Mindestalter." },
        { q: "Kann das Auto auch außerhalb von Marrakesch geliefert werden?", a: `Ja. In Marrakesch ist die Zustellung kostenlos, auch am Flughafen. Überall sonst in Marokko, zum Beispiel in Casablanca, Agadir oder Fès, kostet die Zustellung ${v.delivery} MAD (etwa ${eur(v.deliveryEur)}). Nennen Sie uns bei der Buchung Adresse und Uhrzeit.` },
        { q: "Wie lange ist die Mindestmietdauer?", a: `${v.minDays} Tage. Für längere Anmietungen fragen Sie uns per WhatsApp nach einem Preis für Ihre genauen Daten.` },
        { q: "Mietwagen oder privater Fahrer in Marokko: Was ist besser?", a: "Mieten Sie ein Auto, wenn Sie sicher fahren und volle Freiheit möchten. Ein privater Fahrer ist einfacher in großen Städten, auf langen Bergstraßen und bei der Ankunft am Flughafen, und Sie müssen keinen Parkplatz nahe der Medina suchen. Wir bieten beides an, Sie können also kombinieren: zum Beispiel einen Fahrer vom Flughafen und einen Mietwagen für die Küste." },
      ],
      ctaH2: "Bereit, ein Auto zu mieten?",
      ctaP: "Schreiben Sie uns per WhatsApp das Auto, Ihre Daten und den Abholort, und wir bestätigen Verfügbarkeit und Gesamtpreis.",
      ctaBtn: "Per WhatsApp buchen",
      waCar: (m, c, p) => `Hallo! Ich möchte den ${m} (${c}, ${eur(p)}/Tag) mieten. Meine Daten: ... Abholort: ...`,
      waGeneric: "Hallo! Ich möchte in Marokko ein Auto mieten. Meine Daten: ... Abholort: ...",
      serviceName: "Mietwagen in Marokko",
      serviceDesc: "Mietwagen für Selbstfahrer in Marrakesch und ganz Marokko, mit Vollkasko, unbegrenzten Kilometern und Zustellung am Flughafen Marrakesch, an Hotels und Riads.",
    };
  },

  ar: (v) => {
    const eur = (n: number) => `${n} €`;
    return {
      title: "كراء السيارات في مراكش والمغرب – تأمين شامل وكيلومترات مفتوحة",
      description: `كراء سيارة في مراكش وفي كل المغرب ابتداءً من ${eur(v.from)} لليوم: تأمين شامل، كيلومترات غير محدودة وتوصيل مجاني إلى مطار مراكش.`,
      home: "الرئيسية",
      crumb: "كراء السيارات",
      label: "بدون سائق · تأمين شامل · كيلومترات غير محدودة",
      h1: "كراء السيارات في مراكش والمغرب",
      sub: `استأجر سيارة ابتداءً من ${eur(v.from)} لليوم مع تأمين شامل وكيلومترات غير محدودة، نوصلها مجاناً إلى فندقك أو رياضك أو مطار مراكش.`,
      intro: `اكتشف المغرب على راحتك. استأجر سيارة في مراكش وفي كل المغرب، من ${eur(v.from)} لليوم لسيارة داسيا لوغان أو رونو كليو إلى ${eur(v.max)} لليوم لسيارة كيا سبورتاج رباعية الدفع. التأمين الشامل والكيلومترات غير المحدودة مشمولان دائماً، ورخص القيادة الأجنبية مقبولة، ونحن نوصل السيارة إليك: يستقبلك وكيلنا في مطار مراكش أو فندقك أو رياضك ويسلّمك المفاتيح.`,
      includes: ["تأمين شامل مشمول", "كيلومترات غير محدودة", "توصيل مجاني داخل مراكش", "توصيل إلى كل مدن المغرب", "رخص القيادة الأجنبية مقبولة", "تسليم المفاتيح من طرف وكيلنا"],
      cats: {
        Economy: { title: "سيارات اقتصادية", note: "سهلة القيادة والركن، مثالية للمدن والساحل." },
        Compact: { title: "سيارة متوسطة", note: "رونو كليو الجديدة، مريحة على الطريق السيار." },
        SUV: { title: "سيارات رباعية الدفع", note: "وضعية قيادة مرتفعة، مثالية لجبال الأطلس والطرق الوعرة." },
        "Large SUV": { title: "سيارات رباعية الدفع كبيرة", note: "مساحة وراحة أكبر للعائلات والرحلات الطويلة." },
      },
      eur,
      fromPerDay: (n) => `ابتداءً من ${eur(n)} لليوم`,
      seats: (n) => `${n} مقاعد`,
      minDaysTag: `${v.minDays} أيام على الأقل`,
      cardIncludes: ["تأمين شامل", "كيلومترات غير محدودة", "توصيل مجاني داخل مراكش"],
      fromWord: "ابتداءً من",
      perDayLine: (p, t) => `لليوم · ${v.minDays} أيام: ${eur(t)}`,
      book: "احجز",
      alt: (m, c) => `كراء ${m} لون ${c}، متوفرة في مراكش`,
      howLabel: "حجز سهل",
      howH2: "كيف يتم الكراء معنا",
      steps: [
        { h: "1. احجز عبر واتساب", p: "أرسل لنا السيارة التي تريدها وتواريخك ومكان الاستلام. نؤكد لك التوفر والسعر الإجمالي." },
        { h: "2. استلم السيارة من الوكيل", p: `يسلّمك وكيل من وكالة الكراء الشريكة السيارة، ويفحصها معك، ويوقّع عقد الكراء، ويأخذ ضماناً قابلاً للاسترجاع (حجز على البطاقة البنكية أو نقداً).` },
        { h: "3. انطلق ثم أرجع السيارة", p: "استمتع بكيلومترات غير محدودة مع تأمين شامل. أرجع السيارة في المكان والوقت المتفق عليهما، ويُفرج عن الضمان." },
      ],
      rentLabel: "كراء سيارة أم سائق خاص؟",
      rentH2: "متردد في القيادة بالمغرب؟",
      rentText: {
        before: "الطرق السيارة والطرق الرئيسية جيدة، لكن حركة المرور في المدن كثيفة، والمدن العتيقة مخصصة للراجلين، والطرق الجبلية تتطلب تركيزاً. إذا كنت تفضّل الراحة، نوفر أيضاً ",
        airport: "النقل من وإلى المطار",
        mid: " و",
        dayTrips: "رحلات اليوم الواحد",
        mid2: " و",
        tours: "جولات خاصة مع سائق",
        after: " بأسعار تقديرية.",
      },
      faqLabel: "أسئلة شائعة",
      faqs: [
        { q: "كم يكلف كراء سيارة في المغرب؟", a: `تبدأ أسعار سياراتنا من ${eur(v.from)} لليوم للسيارات الاقتصادية (داسيا لوغان، رونو كليو 5، رونو كارديان، داسيا سانديرو ستيبواي) وتصل إلى ${eur(v.max)} لليوم لسيارة كيا سبورتاج. الأسعار تشمل التأمين الشامل والكيلومترات غير المحدودة. أقل مدة للكراء ${v.minDays} أيام.` },
        { q: "ماذا يشمل سعر الكراء؟", a: "التأمين الشامل، والكيلومترات غير المحدودة، والتوصيل المجاني إلى أي مكان في مراكش، بما في ذلك المطار أو فندقك أو أقرب نقطة إلى رياضك. يسلّمك وكيلنا السيارة ويشرح لك كل شيء ويتكفّل بالأوراق." },
        { q: "هل يوجد ضمان؟", a: `نعم، ضمان قابل للاسترجاع. يمكن حجزه على بطاقتك البنكية (دون اقتطاع) أو دفعه نقداً، ويُفرج عنه عند إرجاع السيارة. يختلف المبلغ حسب السيارة، ونؤكده لك عبر واتساب عند الحجز.` },
        { q: "هل يمكنني كراء سيارة في المغرب برخصة قيادة أجنبية؟", a: "نعم، رخص القيادة الأجنبية مقبولة. أحضر رخصتك وجواز سفرك. إذا لم تكن رخصتك بالحروف اللاتينية، ننصح برخصة القيادة الدولية. اسألنا عبر واتساب عن الحد الأدنى لسن السائق." },
        { q: "هل يمكن توصيل السيارة خارج مراكش؟", a: `نعم. التوصيل مجاني داخل مراكش بما في ذلك المطار. وفي باقي مدن المغرب، مثل الدار البيضاء وأكادير وفاس، يكلف التوصيل ${v.delivery} درهم (حوالي ${eur(v.deliveryEur)}). أخبرنا بالعنوان والوقت عند الحجز.` },
        { q: "ما هي أقل مدة للكراء؟", a: `${v.minDays} أيام. للكراء لمدة أطول، اطلب منا عبر واتساب سعراً لتواريخك بالضبط.` },
        { q: "هل الأفضل كراء سيارة أم حجز سائق خاص في المغرب؟", a: "استأجر سيارة إذا كنت تقود بثقة وتريد حرية كاملة. السائق الخاص أسهل في المدن الكبرى وعلى الطرق الجبلية الطويلة وعند الوصول إلى المطار، ولن تحتاج للبحث عن مكان للركن قرب المدينة العتيقة. نحن نوفر الخيارين، فيمكنك الجمع بينهما: سائق من المطار مثلاً وسيارة مكتراة للساحل." },
      ],
      ctaH2: "مستعد لكراء سيارة؟",
      ctaP: "أرسل لنا عبر واتساب السيارة وتواريخك ومكان الاستلام، وسنؤكد لك التوفر والسعر الإجمالي.",
      ctaBtn: "احجز عبر واتساب",
      waCar: (m, c, p) => `السلام عليكم! أريد كراء ${m} (${c}، ${eur(p)} لليوم). تواريخي: ... مكان الاستلام: ...`,
      waGeneric: "السلام عليكم! أريد كراء سيارة في المغرب. تواريخي: ... مكان الاستلام: ...",
      serviceName: "كراء السيارات في المغرب",
      serviceDesc: "كراء سيارات بدون سائق في مراكش وفي كل المغرب، مع تأمين شامل وكيلومترات غير محدودة وتوصيل إلى مطار مراكش والفنادق والرياضات.",
    };
  },

  pt: (v) => {
    const eur = (n: number) => `${n} €`;
    return {
      title: "Aluguer de Carros em Marraquexe e Marrocos – Seguro Total",
      description: `Aluguer de carros em Marraquexe (Marrakech) e em todo Marrocos desde ${eur(v.from)}/dia: seguro total, quilometragem ilimitada e entrega grátis no aeroporto.`,
      home: "Início",
      crumb: "Aluguer de carros",
      label: "Sem motorista · Seguro total · Km ilimitados",
      h1: "Aluguer de Carros em Marraquexe e Marrocos",
      sub: `Alugue um carro desde ${eur(v.from)} por dia com seguro total e quilometragem ilimitada, entregue grátis no seu hotel, riad ou no aeroporto de Marraquexe.`,
      intro: `Descubra Marrocos ao seu ritmo. Alugue um carro em Marraquexe e em todo Marrocos, desde ${eur(v.from)} por dia por um Dacia Logan ou Renault Clio até ${eur(v.max)} por dia por um SUV Kia Sportage. O seguro total e a quilometragem ilimitada estão sempre incluídos, as cartas de condução estrangeiras são aceites e levamos o carro até si: um agente recebe-o no aeroporto de Marraquexe, no hotel ou no riad e entrega-lhe as chaves.`,
      includes: ["Seguro total incluído", "Quilometragem ilimitada", "Entrega grátis em Marraquexe", "Entrega em todo Marrocos", "Cartas de condução estrangeiras aceites", "Chaves entregues pelo nosso agente"],
      cats: {
        Economy: { title: "Carros económicos", note: "Fáceis de conduzir e estacionar, ideais para a cidade e a costa." },
        Compact: { title: "Compacto", note: "O novo Renault Clio, confortável na autoestrada." },
        SUV: { title: "SUV", note: "Posição de condução elevada, ótimo para o Atlas e estradas difíceis." },
        "Large SUV": { title: "SUV grande", note: "Mais espaço e conforto para famílias e viagens longas." },
      },
      eur,
      fromPerDay: (n) => `Desde ${eur(n)} / dia`,
      seats: (n) => `${n} lugares`,
      minDaysTag: `Mín. ${v.minDays} dias`,
      cardIncludes: ["Seguro total", "Km ilimitados", "Entrega grátis em Marraquexe"],
      fromWord: "Desde",
      perDayLine: (p, t) => `por dia · ${v.minDays} dias: ${eur(t)}`,
      book: "Reservar",
      alt: (m, c) => `Aluguer ${m} ${c}, disponível em Marraquexe`,
      howLabel: "Reserva simples",
      howH2: "Como funciona o aluguer",
      steps: [
        { h: "1. Reserve pelo WhatsApp", p: "Envie-nos o carro que pretende, as datas e onde o quer levantar. Confirmamos a disponibilidade e o preço total." },
        { h: "2. Encontre o agente", p: `Um agente da nossa agência de aluguer parceira entrega-lhe o carro, verifica-o consigo, assina o contrato e recebe a caução reembolsável (cativação no cartão ou numerário).` },
        { h: "3. Conduza e devolva", p: "Aproveite a quilometragem ilimitada com seguro total. Devolva o carro no local e à hora combinados e a caução é libertada." },
      ],
      rentLabel: "Alugar ou contratar motorista?",
      rentH2: "Tem dúvidas sobre conduzir em Marrocos?",
      rentText: {
        before: "As autoestradas e estradas principais são boas, mas o trânsito nas cidades é intenso, as medinas são pedonais e as estradas de montanha exigem concentração. Se prefere descansar, também oferecemos ",
        airport: "transfers do aeroporto",
        mid: ", ",
        dayTrips: "excursões de um dia",
        mid2: " e ",
        tours: "circuitos privados com motorista",
        after: " a preço estimado.",
      },
      faqLabel: "Perguntas",
      faqs: [
        { q: "Quanto custa alugar um carro em Marrocos?", a: `Os nossos carros custam desde ${eur(v.from)} por dia por um económico (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) até ${eur(v.max)} por dia por um SUV Kia Sportage. Os preços incluem seguro total e quilometragem ilimitada. O aluguer mínimo é de ${v.minDays} dias.` },
        { q: "O que está incluído no preço?", a: "Seguro total, quilometragem ilimitada e entrega grátis em qualquer ponto de Marraquexe, incluindo o aeroporto, o seu hotel ou o ponto mais próximo do seu riad. Um agente entrega-lhe o carro, explica tudo e trata da papelada." },
        { q: "Há caução?", a: `Sim, uma caução reembolsável. Pode ser cativada no cartão de crédito (sem débito) ou paga em numerário, e é libertada quando devolve o carro. O valor depende do carro: confirmamo-lo pelo WhatsApp quando reservar.` },
        { q: "Posso alugar um carro em Marrocos com carta de condução estrangeira?", a: "Sim, as cartas de condução estrangeiras são aceites. Traga a carta e o passaporte. Se a sua carta não estiver em alfabeto latino, recomenda-se a licença internacional de condução. Pergunte-nos pelo WhatsApp a idade mínima do condutor." },
        { q: "O carro pode ser entregue fora de Marraquexe?", a: `Sim. A entrega é grátis em Marraquexe, incluindo o aeroporto. Em qualquer outro local de Marrocos, por exemplo Casablanca, Agadir ou Fez, a entrega custa ${v.delivery} MAD (cerca de ${eur(v.deliveryEur)}). Indique-nos a morada e a hora ao reservar.` },
        { q: "Qual é o período mínimo de aluguer?", a: `${v.minDays} dias. Para alugueres mais longos, peça-nos pelo WhatsApp um preço para as suas datas exatas.` },
        { q: "É melhor alugar um carro ou contratar um motorista privado em Marrocos?", a: "Alugue um carro se conduz com confiança e quer total liberdade. Um motorista privado é mais fácil nas grandes cidades, nas longas estradas de montanha e à chegada ao aeroporto, sem procurar estacionamento perto da medina. Oferecemos as duas opções, por isso pode combiná-las: por exemplo, um motorista desde o aeroporto e um carro alugado para a costa." },
      ],
      ctaH2: "Pronto para alugar um carro?",
      ctaP: "Diga-nos pelo WhatsApp o carro, as datas e o local de levantamento, e confirmamos a disponibilidade e o preço total.",
      ctaBtn: "Reservar pelo WhatsApp",
      waCar: (m, c, p) => `Olá! Gostaria de alugar o ${m} (${c}, ${eur(p)}/dia). As minhas datas: ... Local de levantamento: ...`,
      waGeneric: "Olá! Gostaria de alugar um carro em Marrocos. As minhas datas: ... Local de levantamento: ...",
      serviceName: "Aluguer de carros em Marrocos",
      serviceDesc: "Aluguer de carros sem motorista em Marraquexe e em todo Marrocos, com seguro total, quilometragem ilimitada e entrega no aeroporto de Marraquexe, hotéis e riads.",
    };
  },

  nl: (v) => {
    const eur = (n: number) => `€ ${n}`;
    return {
      title: "Auto Huren in Marrakech & Marokko – All-risk, Onbeperkt km",
      description: `Auto huren in Marrakech en heel Marokko vanaf ${eur(v.from)}/dag: all-risk verzekering, onbeperkt kilometers en gratis bezorging op de luchthaven.`,
      home: "Home",
      crumb: "Auto huren",
      label: "Zelf rijden · All-risk · Onbeperkt km",
      h1: "Auto Huren in Marrakech en Marokko",
      sub: `Huur een auto vanaf ${eur(v.from)} per dag met all-risk verzekering en onbeperkt kilometers, gratis bezorgd bij uw hotel, riad of op de luchthaven van Marrakech.`,
      intro: `Ontdek Marokko in uw eigen tempo. Huur een auto in Marrakech en heel Marokko, van ${eur(v.from)} per dag voor een Dacia Logan of Renault Clio tot ${eur(v.max)} per dag voor een Kia Sportage SUV. All-risk verzekering en onbeperkt kilometers zijn altijd inbegrepen, buitenlandse rijbewijzen worden geaccepteerd en wij brengen de auto naar u toe: een medewerker ontmoet u op de luchthaven van Marrakech, bij uw hotel of riad en geeft u de sleutels.`,
      includes: ["All-risk verzekering inbegrepen", "Onbeperkt kilometers", "Gratis bezorging in Marrakech", "Bezorging in heel Marokko", "Buitenlandse rijbewijzen geaccepteerd", "Sleutels overhandigd door onze medewerker"],
      cats: {
        Economy: { title: "Voordelige auto's", note: "Makkelijk te rijden en te parkeren, ideaal in de stad en aan de kust." },
        Compact: { title: "Compact", note: "De nieuwste Renault Clio, comfortabel op de snelweg." },
        SUV: { title: "SUV", note: "Hoge zitpositie, ideaal voor de Atlas en slechte wegen." },
        "Large SUV": { title: "Grote SUV", note: "Meer ruimte en comfort voor gezinnen en lange ritten." },
      },
      eur,
      fromPerDay: (n) => `Vanaf ${eur(n)} / dag`,
      seats: (n) => `${n} zitplaatsen`,
      minDaysTag: `Min. ${v.minDays} dagen`,
      cardIncludes: ["All-risk verzekering", "Onbeperkt km", "Gratis bezorging in Marrakech"],
      fromWord: "Vanaf",
      perDayLine: (p, t) => `per dag · ${v.minDays} dagen: ${eur(t)}`,
      book: "Boeken",
      alt: (m, c) => `Huurauto ${m} in ${c}, beschikbaar in Marrakech`,
      howLabel: "Eenvoudig boeken",
      howH2: "Zo werkt huren bij ons",
      steps: [
        { h: "1. Boek via WhatsApp", p: "Stuur ons de auto die u wilt, uw data en waar u hem wilt ophalen. Wij bevestigen de beschikbaarheid en de totaalprijs." },
        { h: "2. Ontmoet de medewerker", p: `Een medewerker van ons partner-verhuurbedrijf overhandigt de auto, controleert hem samen met u, tekent het huurcontract en neemt de terugbetaalbare borg in ontvangst (blokkering op creditcard of contant).` },
        { h: "3. Rijden en inleveren", p: "Geniet van onbeperkt kilometers met all-risk verzekering. Lever de auto in op de afgesproken plaats en tijd, en uw borg wordt vrijgegeven." },
      ],
      rentLabel: "Huren of een chauffeur?",
      rentH2: "Twijfelt u over zelf rijden in Marokko?",
      rentText: {
        before: "Snelwegen en hoofdwegen zijn goed, maar het verkeer in de steden is druk, de medina's zijn autovrij en bergwegen vragen concentratie. Laat u liever rijden? Wij bieden ook ",
        airport: "luchthaventransfers",
        mid: ", ",
        dayTrips: "dagtochten",
        mid2: " en ",
        tours: "privérondreizen met chauffeur",
        after: " tegen een geschatte prijs.",
      },
      faqLabel: "Vragen",
      faqs: [
        { q: "Wat kost een auto huren in Marokko?", a: `Onze huurauto's kosten vanaf ${eur(v.from)} per dag voor een voordelige auto (Dacia Logan, Renault Clio 5, Renault Kardian, Dacia Sandero Stepway) tot ${eur(v.max)} per dag voor een Kia Sportage SUV. De prijzen zijn inclusief all-risk verzekering en onbeperkt kilometers. De minimale huurperiode is ${v.minDays} dagen.` },
        { q: "Wat is inbegrepen in de huurprijs?", a: "All-risk verzekering, onbeperkt kilometers en gratis bezorging overal in Marrakech, ook op de luchthaven, bij uw hotel of op het dichtstbijzijnde punt bij uw riad. Een medewerker overhandigt de auto, legt alles uit en regelt de papieren." },
        { q: "Is er een borg?", a: `Ja, een terugbetaalbare borg. Die kan op uw creditcard worden geblokkeerd (niet afgeschreven) of contant worden betaald, en wordt vrijgegeven wanneer u de auto inlevert. Het bedrag hangt af van de auto: we bevestigen het via WhatsApp bij het boeken.` },
        { q: "Kan ik in Marokko een auto huren met een buitenlands rijbewijs?", a: "Ja, buitenlandse rijbewijzen, ook Nederlandse en Belgische, worden geaccepteerd. Neem uw rijbewijs en paspoort mee. Is uw rijbewijs niet in Latijnse letters, dan raden we een internationaal rijbewijs aan. Vraag ons via WhatsApp naar de minimumleeftijd." },
        { q: "Kan de auto ook buiten Marrakech worden bezorgd?", a: `Ja. Bezorging is gratis in Marrakech, inclusief de luchthaven. Elders in Marokko, bijvoorbeeld in Casablanca, Agadir of Fes, kost bezorging ${v.delivery} MAD (ongeveer ${eur(v.deliveryEur)}). Geef ons bij het boeken het adres en tijdstip door.` },
        { q: "Wat is de minimale huurperiode?", a: `${v.minDays} dagen. Voor een langere huur vraagt u ons via WhatsApp om een prijs voor uw exacte data.` },
        { q: "Is een auto huren of een privéchauffeur beter in Marokko?", a: "Huur een auto als u zelfverzekerd rijdt en volledige vrijheid wilt. Een privéchauffeur is makkelijker in grote steden, op lange bergwegen en bij aankomst op de luchthaven, en u hoeft geen parkeerplek bij de medina te zoeken. Wij bieden beide aan, dus u kunt ze combineren: bijvoorbeeld een chauffeur vanaf de luchthaven en een huurauto voor de kust." },
      ],
      ctaH2: "Klaar om een auto te huren?",
      ctaP: "Stuur ons via WhatsApp de auto, uw data en de ophaalplaats, en wij bevestigen de beschikbaarheid en de totaalprijs.",
      ctaBtn: "Boeken via WhatsApp",
      waCar: (m, c, p) => `Hallo! Ik wil graag de ${m} (${c}, ${eur(p)}/dag) huren. Mijn data: ... Ophaalplaats: ...`,
      waGeneric: "Hallo! Ik wil graag een auto huren in Marokko. Mijn data: ... Ophaalplaats: ...",
      serviceName: "Auto huren in Marokko",
      serviceDesc: "Autoverhuur zonder chauffeur in Marrakech en heel Marokko, met all-risk verzekering, onbeperkt kilometers en bezorging op de luchthaven van Marrakech, bij hotels en riads.",
    };
  },
};
