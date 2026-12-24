import type { LanguageCode } from "@/lib/i18n";

/** Wording used only by the quote email (templates/quote-email.ts); the rest comes from auto-texts.ts. */
export type QuoteTexts = {
  subject: string;
  subjectNoPrice: string;
  tagline: string;
  intro: string;
  introRental: string;
  request: string;
  vehicle: string;
  passengers: string;
  distance: string;
  date: string;
  fixedPrice: string;
  pay: string; // only for trips under €500, where no deposit is asked
  button: string;
  why: string;
  optedIn: string;
};

export const QUOTE_TEXTS: Record<LanguageCode, QuoteTexts> = {
  en: {
    subject: "Your quote: {route}",
    subjectNoPrice: "We received your request: {route}",
    tagline: "Private driver in Morocco",
    intro: "Here is the fixed price you asked for.",
    introRental: "Here is the fixed price for your rental car.",
    request: "Your request",
    vehicle: "Vehicle",
    passengers: "Passengers",
    distance: "Distance",
    date: "Date",
    fixedPrice: "Fixed price",
    pay: "No deposit. You pay the driver in cash, in euros or dirhams.",
    button: "Book on WhatsApp",
    why: "You received this email because you asked for a quote on our website.",
    optedIn: "You also agreed to receive travel news and tips from us.",
  },
  fr: {
    subject: "Votre devis : {route}",
    subjectNoPrice: "Nous avons bien reçu votre demande : {route}",
    tagline: "Chauffeur privé au Maroc",
    intro: "Voici le prix fixe que vous avez demandé.",
    introRental: "Voici le prix fixe de votre voiture de location.",
    request: "Votre demande",
    vehicle: "Véhicule",
    passengers: "Passagers",
    distance: "Distance",
    date: "Date",
    fixedPrice: "Prix fixe",
    pay: "Aucun acompte. Vous payez le chauffeur en espèces, en euros ou en dirhams.",
    button: "Réserver sur WhatsApp",
    why: "Vous recevez cet e-mail car vous avez demandé un devis sur notre site.",
    optedIn: "Vous avez aussi accepté de recevoir nos actualités et conseils de voyage.",
  },
  es: {
    subject: "Su presupuesto: {route}",
    subjectNoPrice: "Hemos recibido su solicitud: {route}",
    tagline: "Conductor privado en Marruecos",
    intro: "Este es el precio fijo que nos ha pedido.",
    introRental: "Este es el precio fijo de su coche de alquiler.",
    request: "Su solicitud",
    vehicle: "Vehículo",
    passengers: "Pasajeros",
    distance: "Distancia",
    date: "Fecha",
    fixedPrice: "Precio fijo",
    pay: "Sin depósito. Paga al conductor en efectivo, en euros o dírhams.",
    button: "Reservar por WhatsApp",
    why: "Recibe este correo porque pidió un presupuesto en nuestra web.",
    optedIn: "También aceptó recibir nuestras novedades y consejos de viaje.",
  },
  it: {
    subject: "Il suo preventivo: {route}",
    subjectNoPrice: "Abbiamo ricevuto la sua richiesta: {route}",
    tagline: "Autista privato in Marocco",
    intro: "Ecco il prezzo fisso che ci ha chiesto.",
    introRental: "Ecco il prezzo fisso della sua auto a noleggio.",
    request: "La sua richiesta",
    vehicle: "Veicolo",
    passengers: "Passeggeri",
    distance: "Distanza",
    date: "Data",
    fixedPrice: "Prezzo fisso",
    pay: "Nessun anticipo. Paga l'autista in contanti, in euro o dirham.",
    button: "Prenota su WhatsApp",
    why: "Riceve questa e-mail perché ha chiesto un preventivo sul nostro sito.",
    optedIn: "Ha anche accettato di ricevere novità e consigli di viaggio da noi.",
  },
  de: {
    subject: "Ihr Angebot: {route}",
    subjectNoPrice: "Wir haben Ihre Anfrage erhalten: {route}",
    tagline: "Privatfahrer in Marokko",
    intro: "Hier ist der gewünschte Festpreis.",
    introRental: "Hier ist der Festpreis für Ihren Mietwagen.",
    request: "Ihre Anfrage",
    vehicle: "Fahrzeug",
    passengers: "Personen",
    distance: "Entfernung",
    date: "Datum",
    fixedPrice: "Festpreis",
    pay: "Keine Anzahlung. Sie zahlen bar beim Fahrer, in Euro oder Dirham.",
    button: "Auf WhatsApp buchen",
    why: "Sie erhalten diese E-Mail, weil Sie auf unserer Website ein Angebot angefragt haben.",
    optedIn: "Sie haben außerdem zugestimmt, Reisetipps und Neuigkeiten von uns zu erhalten.",
  },
  pt: {
    subject: "O seu orçamento: {route}",
    subjectNoPrice: "Recebemos o seu pedido: {route}",
    tagline: "Motorista privado em Marrocos",
    intro: "Este é o preço fixo que nos pediu.",
    introRental: "Este é o preço fixo do seu carro de aluguer.",
    request: "O seu pedido",
    vehicle: "Veículo",
    passengers: "Passageiros",
    distance: "Distância",
    date: "Data",
    fixedPrice: "Preço fixo",
    pay: "Sem sinal. Paga ao motorista em dinheiro, em euros ou dirhams.",
    button: "Reservar no WhatsApp",
    why: "Recebeu este e-mail porque pediu um orçamento no nosso site.",
    optedIn: "Também aceitou receber as nossas novidades e dicas de viagem.",
  },
  nl: {
    subject: "Uw offerte: {route}",
    subjectNoPrice: "We hebben uw aanvraag ontvangen: {route}",
    tagline: "Privéchauffeur in Marokko",
    intro: "Dit is de vaste prijs die u heeft aangevraagd.",
    introRental: "Dit is de vaste prijs voor uw huurauto.",
    request: "Uw aanvraag",
    vehicle: "Voertuig",
    passengers: "Passagiers",
    distance: "Afstand",
    date: "Datum",
    fixedPrice: "Vaste prijs",
    pay: "Geen aanbetaling. U betaalt de chauffeur contant, in euro's of dirhams.",
    button: "Boeken via WhatsApp",
    why: "U ontvangt deze e-mail omdat u op onze website een offerte heeft aangevraagd.",
    optedIn: "U heeft ook toestemming gegeven om reisnieuws en tips van ons te ontvangen.",
  },
  ar: {
    subject: "عرض السعر الخاص بك: {route}",
    subjectNoPrice: "لقد وصلنا طلبك: {route}",
    tagline: "سائق خاص في المغرب",
    intro: "هذا هو السعر الثابت الذي طلبته.",
    introRental: "هذا هو السعر الثابت لسيارة الكراء.",
    request: "طلبك",
    vehicle: "السيارة",
    passengers: "عدد الركاب",
    distance: "المسافة",
    date: "التاريخ",
    fixedPrice: "سعر ثابت",
    pay: "بدون عربون. تدفع للسائق نقداً، باليورو أو الدرهم.",
    button: "احجز عبر واتساب",
    why: "وصلتك هذه الرسالة لأنك طلبت عرض سعر على موقعنا.",
    optedIn: "كما وافقت على تلقي أخبار ونصائح السفر منا.",
  },
};
