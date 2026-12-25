import type { LanguageCode } from "@/lib/i18n";

/**
 * Wording of the emails that go out by themselves: the quote reminder (lib/email/follow-up.ts)
 * and the first reply to an enquiry (lib/inbox). Plain and honest: no invented urgency, and
 * nothing here may say that a trip is booked. {name} already includes the leading space.
 */
export type AutoTexts = {
  hello: string; // "Hello{name},"
  // Reminder
  remindSubject: string;
  remindIntro: string;
  remindPrice: string;
  remindBook: string;
  remindLast: string;
  // First reply
  replyPrice: string;
  replyNoPrice: string;
  sedan: string;
  van: string;
  minibus: string;
  included: string;
  returnTrip: string;
  needed: string;
  whatsapp: string;
  auto: string;
  // Benefits (only for trips with a driver, never for car rental) and custom trips
  perksTitle: string;
  perks: string[];
  custom: string;
  // Shared
  button: string;
  sign: string;
  waRemind: string;
  waReply: string;
  waGeneral: string;
};

export const AUTO_TEXTS: Record<LanguageCode, AutoTexts> = {
  en: {
    hello: "Hello{name},",
    remindSubject: "Your trip {route}: still interested?",
    remindIntro: "Yesterday you asked us for a price for {route}. Do you have any questions about it?",
    remindPrice: "Your fixed price is €{price} for the vehicle, with driver, fuel and tolls included.",
    remindBook: "To book, send us a message on WhatsApp. We reply in minutes. You can also reply to this email.",
    remindLast: "Already booked, or changed your plans? Then you can ignore this message. It's the only reminder we send.",
    replyPrice: "Thank you for your message. Here is the fixed price from {from} to {to}, one way:",
    replyNoPrice: "Thank you for your message. We've received it, and we'll send you a fixed price for your trip.",
    sedan: "Sedan, 1 to 4 people",
    van: "Van, 5 to 7 people",
    minibus: "Minibus, 8 to 12 people",
    included: "The price is per vehicle, not per person, with driver, fuel and tolls included.",
    returnTrip: "If you book the way back too, you save 5% on it.",
    needed: "Please send us your travel date and time, pickup and drop-off address, number of people and bags, and your flight number if you're flying.",
    whatsapp: "WhatsApp is the fastest way: we reply there in minutes. You can also reply to this email.",
    auto: "This first reply is automatic. We'll answer any other questions personally, and your trip is booked only once we confirm it.",
    perksTitle: "Free with your private driver:",
    perks: [
      "Child seats, as many as you need",
      "Waiting at the airport if your flight is late, however long it takes",
      "A Moroccan SIM card at airport pickups, plus free drinks and Moroccan cookies",
      "Cancellation up to 24 hours before",
    ],
    custom: "Want to see more of Morocco? We also plan custom trips: a stop on the way, a day trip or several days with your own driver, who waits while you visit. Tell us what you'd like to see and we'll send you a fixed price.",
    button: "Continue on WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "Hello! I'd like to book {route} at the fixed price of €{price}.",
    waReply: "Hello! I'd like to book a private transfer from {from} to {to} at the fixed price you emailed me.",
    waGeneral: "Hello! I emailed you about a trip in Morocco and would like to book it.",
  },
  fr: {
    hello: "Bonjour{name},",
    remindSubject: "Votre trajet {route} : toujours intéressé(e) ?",
    remindIntro: "Hier, vous nous avez demandé un prix pour {route}. Avez-vous des questions ?",
    remindPrice: "Votre prix fixe est de {price} € pour le véhicule, chauffeur, carburant et péages compris.",
    remindBook: "Pour réserver, écrivez-nous sur WhatsApp. Nous répondons en quelques minutes. Vous pouvez aussi répondre à cet e-mail.",
    remindLast: "Vous avez déjà réservé ou changé vos plans ? Ignorez simplement ce message. C'est le seul rappel que nous envoyons.",
    replyPrice: "Merci pour votre message. Voici le prix fixe pour le trajet {from} → {to}, aller simple :",
    replyNoPrice: "Merci pour votre message. Nous l'avons bien reçu et nous vous enverrons un prix fixe pour votre trajet.",
    sedan: "Berline, 1 à 4 personnes",
    van: "Van, 5 à 7 personnes",
    minibus: "Minibus, 8 à 12 personnes",
    included: "Le prix est par véhicule, pas par personne, chauffeur, carburant et péages compris.",
    returnTrip: "Si vous réservez aussi le retour, vous économisez 5 % sur celui-ci.",
    needed: "Merci de nous envoyer la date et l'heure, les adresses de départ et d'arrivée, le nombre de personnes et de bagages, et votre numéro de vol si vous prenez l'avion.",
    whatsapp: "Le plus rapide est WhatsApp : nous y répondons en quelques minutes. Vous pouvez aussi répondre à cet e-mail.",
    auto: "Cette première réponse est automatique. Nous répondrons personnellement à vos autres questions, et votre trajet n'est réservé qu'après notre confirmation.",
    perksTitle: "Offert avec votre chauffeur privé :",
    perks: [
      "Sièges enfant, autant qu'il vous en faut",
      "Attente à l'aéroport si votre vol a du retard, quelle que soit la durée",
      "Une carte SIM marocaine pour les prises en charge à l'aéroport, de l'eau et des en-cas",
      "Annulation jusqu'à 24 h avant",
    ],
    custom: "Envie de découvrir davantage le Maroc ? Nous organisons aussi des voyages sur mesure : un arrêt en route, une excursion ou plusieurs jours avec votre propre chauffeur, qui vous attend pendant vos visites. Dites-nous ce que vous aimeriez voir et nous vous enverrons un prix fixe.",
    button: "Continuer sur WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "Bonjour ! Je voudrais réserver {route} au prix fixe de {price} €.",
    waReply: "Bonjour ! Je voudrais réserver un transfert privé {from} → {to} au prix fixe reçu par e-mail.",
    waGeneral: "Bonjour ! Je vous ai écrit par e-mail pour un trajet au Maroc et je voudrais le réserver.",
  },
  es: {
    hello: "Hola{name}:",
    remindSubject: "Su viaje {route}: ¿sigue interesado/a?",
    remindIntro: "Ayer nos pidió un precio para {route}. ¿Tiene alguna pregunta?",
    remindPrice: "Su precio fijo es de {price} € por vehículo, con conductor, combustible y peajes incluidos.",
    remindBook: "Para reservar, escríbanos por WhatsApp. Respondemos en minutos. También puede responder a este correo.",
    remindLast: "¿Ya ha reservado o ha cambiado de planes? Ignore este mensaje. Es el único recordatorio que enviamos.",
    replyPrice: "Gracias por su mensaje. Este es el precio fijo del trayecto {from} → {to}, solo ida:",
    replyNoPrice: "Gracias por su mensaje. Lo hemos recibido y le enviaremos un precio fijo para su viaje.",
    sedan: "Berlina, de 1 a 4 personas",
    van: "Furgoneta, de 5 a 7 personas",
    minibus: "Minibús, de 8 a 12 personas",
    included: "El precio es por vehículo, no por persona, con conductor, combustible y peajes incluidos.",
    returnTrip: "Si reserva también la vuelta, ahorra un 5 % en ella.",
    needed: "Envíenos la fecha y la hora, las direcciones de recogida y de destino, el número de personas y maletas, y su número de vuelo si viaja en avión.",
    whatsapp: "Lo más rápido es WhatsApp: allí respondemos en minutos. También puede responder a este correo.",
    auto: "Esta primera respuesta es automática. Responderemos personalmente a sus otras preguntas, y su viaje solo queda reservado cuando lo confirmemos.",
    perksTitle: "Gratis con su conductor privado:",
    perks: [
      "Sillas infantiles, todas las que necesite",
      "Espera en el aeropuerto si su vuelo se retrasa, el tiempo que haga falta",
      "Una tarjeta SIM marroquí en las recogidas en el aeropuerto, agua y algo para picar",
      "Cancelación hasta 24 horas antes",
    ],
    custom: "¿Quiere ver más de Marruecos? También organizamos viajes a medida: una parada en el camino, una excursión o varios días con su propio conductor, que le espera durante las visitas. Díganos qué le gustaría ver y le enviaremos un precio fijo.",
    button: "Continuar en WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "¡Hola! Quiero reservar {route} al precio fijo de {price} €.",
    waReply: "¡Hola! Quiero reservar un traslado privado {from} → {to} al precio fijo que recibí por correo.",
    waGeneral: "¡Hola! Les escribí por correo sobre un viaje en Marruecos y quiero reservarlo.",
  },
  it: {
    hello: "Buongiorno{name},",
    remindSubject: "Il suo viaggio {route}: è ancora interessato/a?",
    remindIntro: "Ieri ci ha chiesto un prezzo per {route}. Ha qualche domanda?",
    remindPrice: "Il suo prezzo fisso è di {price} € per veicolo, con autista, carburante e pedaggi inclusi.",
    remindBook: "Per prenotare ci scriva su WhatsApp. Rispondiamo in pochi minuti. Può anche rispondere a questa e-mail.",
    remindLast: "Ha già prenotato o ha cambiato programma? Ignori questo messaggio. È l'unico promemoria che inviamo.",
    replyPrice: "Grazie per il suo messaggio. Ecco il prezzo fisso per la tratta {from} → {to}, sola andata:",
    replyNoPrice: "Grazie per il suo messaggio. Lo abbiamo ricevuto e le invieremo un prezzo fisso per il suo viaggio.",
    sedan: "Berlina, da 1 a 4 persone",
    van: "Van, da 5 a 7 persone",
    minibus: "Minibus, da 8 a 12 persone",
    included: "Il prezzo è per veicolo, non per persona, con autista, carburante e pedaggi inclusi.",
    returnTrip: "Se prenota anche il ritorno, risparmia il 5% su quella tratta.",
    needed: "Ci invii data e ora, indirizzi di partenza e di arrivo, numero di persone e di bagagli, e il numero del volo se arriva in aereo.",
    whatsapp: "Il modo più rapido è WhatsApp: lì rispondiamo in pochi minuti. Può anche rispondere a questa e-mail.",
    auto: "Questa prima risposta è automatica. Risponderemo personalmente alle altre domande, e il viaggio è prenotato solo dopo la nostra conferma.",
    perksTitle: "Gratis con il suo autista privato:",
    perks: [
      "Seggiolini per bambini, quanti ne servono",
      "Attesa in aeroporto se il volo è in ritardo, per tutto il tempo necessario",
      "Una SIM marocchina per i prelievi in aeroporto, acqua e snack",
      "Cancellazione fino a 24 ore prima",
    ],
    custom: "Vuole vedere di più del Marocco? Organizziamo anche viaggi su misura: una sosta lungo il percorso, un'escursione o più giorni con il suo autista privato, che la aspetta durante le visite. Ci dica cosa vorrebbe vedere e le invieremo un prezzo fisso.",
    button: "Continua su WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "Buongiorno! Vorrei prenotare {route} al prezzo fisso di {price} €.",
    waReply: "Buongiorno! Vorrei prenotare un transfer privato {from} → {to} al prezzo fisso ricevuto per e-mail.",
    waGeneral: "Buongiorno! Vi ho scritto per e-mail per un viaggio in Marocco e vorrei prenotarlo.",
  },
  de: {
    hello: "Hallo{name},",
    remindSubject: "Ihre Fahrt {route}: noch interessiert?",
    remindIntro: "Gestern haben Sie uns nach einem Preis für {route} gefragt. Haben Sie noch Fragen dazu?",
    remindPrice: "Ihr Festpreis beträgt {price} € pro Fahrzeug, inklusive Fahrer, Kraftstoff und Maut.",
    remindBook: "Zum Buchen schreiben Sie uns auf WhatsApp. Wir antworten in wenigen Minuten. Sie können auch auf diese E-Mail antworten.",
    remindLast: "Schon gebucht oder andere Pläne? Dann ignorieren Sie diese Nachricht einfach. Wir senden nur diese eine Erinnerung.",
    replyPrice: "Vielen Dank für Ihre Nachricht. Hier ist der Festpreis für die Strecke {from} → {to}, einfache Fahrt:",
    replyNoPrice: "Vielen Dank für Ihre Nachricht. Wir haben sie erhalten und senden Ihnen einen Festpreis für Ihre Fahrt.",
    sedan: "Limousine, 1 bis 4 Personen",
    van: "Van, 5 bis 7 Personen",
    minibus: "Kleinbus, 8 bis 12 Personen",
    included: "Der Preis gilt pro Fahrzeug, nicht pro Person, inklusive Fahrer, Kraftstoff und Maut.",
    returnTrip: "Wenn Sie auch die Rückfahrt buchen, sparen Sie darauf 5 %.",
    needed: "Bitte senden Sie uns Datum und Uhrzeit, Abhol- und Zieladresse, Anzahl der Personen und Gepäckstücke sowie Ihre Flugnummer, falls Sie fliegen.",
    whatsapp: "Am schnellsten geht es über WhatsApp: Dort antworten wir in wenigen Minuten. Sie können auch auf diese E-Mail antworten.",
    auto: "Diese erste Antwort wird automatisch gesendet. Weitere Fragen beantworten wir persönlich, und Ihre Fahrt ist erst gebucht, wenn wir sie bestätigen.",
    perksTitle: "Kostenlos mit Ihrem privaten Fahrer:",
    perks: [
      "Kindersitze, so viele Sie brauchen",
      "Wartezeit am Flughafen bei Flugverspätung, egal wie lange es dauert",
      "Eine marokkanische SIM-Karte bei Abholung am Flughafen, dazu Wasser und Snacks",
      "Stornierung bis 24 Stunden vorher",
    ],
    custom: "Möchten Sie mehr von Marokko sehen? Wir planen auch individuelle Reisen: ein Stopp unterwegs, ein Tagesausflug oder mehrere Tage mit eigenem Fahrer, der während Ihrer Besichtigungen wartet. Sagen Sie uns, was Sie sehen möchten, und wir senden Ihnen einen Festpreis.",
    button: "Weiter auf WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "Hallo! Ich möchte {route} zum Festpreis von {price} € buchen.",
    waReply: "Hallo! Ich möchte einen privaten Transfer {from} → {to} zum Festpreis aus Ihrer E-Mail buchen.",
    waGeneral: "Hallo! Ich habe Ihnen wegen einer Fahrt in Marokko eine E-Mail geschrieben und möchte buchen.",
  },
  pt: {
    hello: "Olá{name},",
    remindSubject: "A sua viagem {route}: ainda tem interesse?",
    remindIntro: "Ontem pediu-nos um preço para {route}. Tem alguma pergunta?",
    remindPrice: "O seu preço fixo é de {price} € por veículo, com motorista, combustível e portagens incluídos.",
    remindBook: "Para reservar, escreva-nos no WhatsApp. Respondemos em minutos. Também pode responder a este e-mail.",
    remindLast: "Já reservou ou mudou de planos? Ignore esta mensagem. É o único lembrete que enviamos.",
    replyPrice: "Obrigado pela sua mensagem. Este é o preço fixo do trajeto {from} → {to}, só ida:",
    replyNoPrice: "Obrigado pela sua mensagem. Já a recebemos e vamos enviar-lhe um preço fixo para a sua viagem.",
    sedan: "Sedan, 1 a 4 pessoas",
    van: "Carrinha, 5 a 7 pessoas",
    minibus: "Minibus, 8 a 12 pessoas",
    included: "O preço é por veículo, não por pessoa, com motorista, combustível e portagens incluídos.",
    returnTrip: "Se reservar também o regresso, poupa 5% nesse trajeto.",
    needed: "Envie-nos a data e a hora, as moradas de recolha e de destino, o número de pessoas e de malas, e o número do voo se viajar de avião.",
    whatsapp: "O mais rápido é o WhatsApp: lá respondemos em minutos. Também pode responder a este e-mail.",
    auto: "Esta primeira resposta é automática. Responderemos pessoalmente às outras perguntas, e a viagem só fica reservada depois da nossa confirmação.",
    perksTitle: "Grátis com o seu motorista privado:",
    perks: [
      "Cadeiras de criança, as que precisar",
      "Espera no aeroporto se o seu voo se atrasar, o tempo que for preciso",
      "Um cartão SIM marroquino nas recolhas no aeroporto, água e snacks",
      "Cancelamento até 24 horas antes",
    ],
    custom: "Quer ver mais de Marrocos? Também organizamos viagens à medida: uma paragem no caminho, um passeio de um dia ou vários dias com o seu próprio motorista, que espera durante as visitas. Diga-nos o que gostaria de ver e enviamos-lhe um preço fixo.",
    button: "Continuar no WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "Olá! Quero reservar {route} ao preço fixo de {price} €.",
    waReply: "Olá! Quero reservar um transfer privado {from} → {to} ao preço fixo que recebi por e-mail.",
    waGeneral: "Olá! Escrevi-vos por e-mail sobre uma viagem em Marrocos e quero reservá-la.",
  },
  nl: {
    hello: "Hallo{name},",
    remindSubject: "Uw rit {route}: nog interesse?",
    remindIntro: "Gisteren vroeg u ons om een prijs voor {route}. Heeft u nog vragen?",
    remindPrice: "Uw vaste prijs is € {price} per voertuig, inclusief chauffeur, brandstof en tol.",
    remindBook: "Boeken? Stuur ons een bericht op WhatsApp. We antwoorden binnen enkele minuten. U kunt ook op deze e-mail antwoorden.",
    remindLast: "Al geboekt of andere plannen? Dan kunt u dit bericht negeren. Dit is de enige herinnering die we sturen.",
    replyPrice: "Bedankt voor uw bericht. Dit is de vaste prijs voor de rit {from} → {to}, enkele reis:",
    replyNoPrice: "Bedankt voor uw bericht. We hebben het ontvangen en sturen u een vaste prijs voor uw rit.",
    sedan: "Sedan, 1 tot 4 personen",
    van: "Busje, 5 tot 7 personen",
    minibus: "Minibus, 8 tot 12 personen",
    included: "De prijs is per voertuig, niet per persoon, inclusief chauffeur, brandstof en tol.",
    returnTrip: "Boekt u ook de terugreis, dan krijgt u daar 5% korting op.",
    needed: "Stuur ons de datum en tijd, het ophaal- en afzetadres, het aantal personen en koffers, en uw vluchtnummer als u vliegt.",
    whatsapp: "WhatsApp is het snelst: daar antwoorden we binnen enkele minuten. U kunt ook op deze e-mail antwoorden.",
    auto: "Dit eerste antwoord is automatisch. Andere vragen beantwoorden we persoonlijk, en uw rit is pas geboekt als wij die bevestigen.",
    perksTitle: "Gratis met uw privéchauffeur:",
    perks: [
      "Kinderzitjes, zoveel als u nodig heeft",
      "Wachttijd op de luchthaven als uw vlucht vertraagd is, hoe lang het ook duurt",
      "Een Marokkaanse simkaart bij ophalen op de luchthaven, plus water en snacks",
      "Annuleren tot 24 uur van tevoren",
    ],
    custom: "Wilt u meer van Marokko zien? We plannen ook reizen op maat: een stop onderweg, een dagtocht of meerdere dagen met uw eigen chauffeur, die wacht terwijl u rondkijkt. Vertel ons wat u wilt zien en we sturen u een vaste prijs.",
    button: "Verder op WhatsApp",
    sign: "Private Morocco Transfers",
    waRemind: "Hallo! Ik wil {route} boeken voor de vaste prijs van € {price}.",
    waReply: "Hallo! Ik wil een privétransfer {from} → {to} boeken voor de vaste prijs uit uw e-mail.",
    waGeneral: "Hallo! Ik heb u gemaild over een rit in Marokko en wil graag boeken.",
  },
  ar: {
    hello: "مرحباً{name}،",
    remindSubject: "رحلتك {route}: هل ما زلت مهتماً؟",
    remindIntro: "طلبت منا أمس سعراً لرحلة {route}. هل لديك أي سؤال؟",
    remindPrice: "السعر الثابت هو {price} يورو للسيارة، شاملاً السائق والوقود ورسوم الطريق السيار.",
    remindBook: "للحجز، راسلنا على واتساب. نرد خلال دقائق. يمكنك أيضاً الرد على هذه الرسالة.",
    remindLast: "هل حجزت بالفعل أو تغيرت خططك؟ يمكنك تجاهل هذه الرسالة. هذا هو التذكير الوحيد الذي نرسله.",
    replyPrice: "شكراً على رسالتك. هذا هو السعر الثابت من {from} إلى {to}، ذهاب فقط:",
    replyNoPrice: "شكراً على رسالتك. لقد وصلتنا وسنرسل لك سعراً ثابتاً لرحلتك.",
    sedan: "سيارة سيدان، من 1 إلى 4 أشخاص",
    van: "فان، من 5 إلى 7 أشخاص",
    minibus: "حافلة صغيرة، من 8 إلى 12 شخصاً",
    included: "السعر للسيارة كاملة وليس للشخص، شاملاً السائق والوقود ورسوم الطريق السيار.",
    returnTrip: "إذا حجزت رحلة العودة أيضاً، توفر 5% من سعرها.",
    needed: "يرجى إرسال تاريخ ووقت الرحلة، وعنوان الانطلاق والوصول، وعدد الأشخاص والحقائب، ورقم الرحلة الجوية إن وجد.",
    whatsapp: "أسرع طريقة هي واتساب، حيث نرد خلال دقائق. يمكنك أيضاً الرد على هذه الرسالة.",
    auto: "هذا الرد الأول تلقائي. سنجيب شخصياً على أسئلتك الأخرى، ولا يعتبر الحجز مؤكداً إلا بعد تأكيدنا.",
    perksTitle: "مجاناً مع سائقك الخاص:",
    perks: [
      "مقاعد أطفال، بالعدد الذي تحتاجه",
      "الانتظار في المطار إذا تأخرت رحلتك الجوية، مهما طال الوقت",
      "شريحة هاتف مغربية عند الاستقبال في المطار، مع ماء ووجبات خفيفة",
      "الإلغاء حتى 24 ساعة قبل الموعد",
    ],
    custom: "هل تريد رؤية المزيد من المغرب؟ ننظم أيضاً رحلات حسب رغبتك: توقف في الطريق، أو رحلة ليوم واحد، أو عدة أيام مع سائقك الخاص الذي ينتظرك أثناء زياراتك. أخبرنا بما تود رؤيته وسنرسل لك سعراً ثابتاً.",
    button: "المتابعة على واتساب",
    sign: "Private Morocco Transfers",
    waRemind: "مرحباً! أود حجز {route} بالسعر الثابت {price} يورو.",
    waReply: "مرحباً! أود حجز نقل خاص من {from} إلى {to} بالسعر الثابت الذي وصلني بالبريد الإلكتروني.",
    waGeneral: "مرحباً! راسلتكم بالبريد الإلكتروني بخصوص رحلة في المغرب وأود حجزها.",
  },
};

export const fill = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (all, key) => (key in values ? String(values[key]) : all));

/** First name for the greeting with its leading space, or "" when it doesn't look like a person's name. */
export function greetingName(name: string | undefined): string {
  const first = (name || "").trim().split(/\s+/)[0] || "";
  return /^[\p{L}][\p{L}'’-]{1,19}$/u.test(first) && !/^(info|contact|admin|sales|hello|booking|reservations?|office|team|mr|mrs|ms|dr)$/i.test(first)
    ? ` ${first[0].toUpperCase()}${first.slice(1)}`
    : "";
}
