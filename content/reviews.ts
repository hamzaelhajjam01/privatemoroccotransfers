import { GBP_URL } from "@/lib/site";

/**
 * Homepage reviews — real Google reviews from the business profile (pulled 2026-11-18).
 * Each review keeps its original text; other languages show a translation plus a
 * "Translated from …" note, so a translation is never presented as the reviewer's own words.
 * To add a review: add an entry to SOURCE with the original text and a translation per language.
 */
/** From the Google Business Profile. Update both when new reviews come in (checked 2026-12-12: 11 reviews, all 5 stars). */
export const GOOGLE_RATING = { value: "5.0", count: 11 };

export type Lang = "en" | "fr" | "de" | "es" | "it" | "pt" | "nl" | "ar";

export type Review = {
  name: string;
  country?: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  route?: string;
  photo?: string;
  source?: "Google" | "TripAdvisor";
  url?: string;
  /** Shown under the text when `text` is a translation, e.g. "Translated from Polish". */
  translatedFrom?: string;
  /** Short pull quote: the start of the review, cut at a sentence end ("…" added when cut). */
  excerpt: string;
  /** Headline quote: a phrase taken word for word from `text`, shown with "…". */
  highlight?: string;
  /** "slide": rotates in the big headline spot with its photo; "list": one of the rows under it. */
  place?: "slide" | "list";
  image?: { src: string; alt: string; credit?: string };
};

type Source = {
  name: string;
  rating: Review["rating"];
  photo: string;
  lang: Lang | "pl" | "ru";
  route?: Partial<Record<Lang, string>>;
  text: Partial<Record<Lang | "pl" | "ru", string>>;
  place?: Review["place"];
  image?: { src: string; alt: Record<Lang, string>; credit?: Record<Lang, string> };
  /** Word-for-word phrase from `text` in each language, used as the headline quote. */
  hl?: Partial<Record<Lang, string>>;
};

const SOURCE: Source[] = [
  {
    name: "Loraine Hutchinson",
    rating: 5,
    photo: "/img/reviewers/loraine.webp",
    lang: "pl",
    place: "slide",
    image: {
      src: "/img/reviews-group-airport.webp",
      alt: {
        en: "A group of travelers with their PMT driver beside a black van at the airport",
        fr: "Un groupe de voyageurs avec leur chauffeur PMT devant un van noir à l'aéroport",
        es: "Un grupo de viajeros con su conductor de PMT junto a una furgoneta negra en el aeropuerto",
        it: "Un gruppo di viaggiatori con il loro autista PMT accanto a un van nero in aeroporto",
        de: "Eine Reisegruppe mit ihrem PMT-Fahrer neben einem schwarzen Van am Flughafen",
        pt: "Um grupo de viajantes com o seu motorista PMT junto a uma carrinha preta no aeroporto",
        nl: "Een groep reizigers met hun PMT-chauffeur naast een zwart busje op de luchthaven",
        ar: "مجموعة من المسافرين مع سائق PMT بجانب حافلة سوداء في المطار",
      },
    },
    route: {
      en: "Marrakech airport → Agadir",
      fr: "Aéroport de Marrakech → Agadir",
      de: "Flughafen Marrakesch → Agadir",
      es: "Aeropuerto de Marrakech → Agadir",
      it: "Aeroporto di Marrakech → Agadir",
      pt: "Aeroporto de Marraquexe → Agadir",
      nl: "Luchthaven Marrakech → Agadir",
      ar: "مطار مراكش ← أكادير",
    },
    hl: {
      en: "Even though we landed at night, the driver was waiting for us on time with a sign",
      fr: "Malgré notre arrivée de nuit, le chauffeur nous attendait à l'heure avec une pancarte",
      de: "Trotz nächtlicher Ankunft wartete der Fahrer pünktlich mit einem Schild auf uns",
      es: "Aunque llegamos de noche, el conductor nos esperaba puntual con un cartel",
      it: "Nonostante l'arrivo di notte, l'autista ci aspettava puntuale con un cartello",
      pt: "Apesar de chegarmos à noite, o motorista esperava-nos pontualmente com uma placa",
      nl: "Ondanks onze aankomst 's nachts stond de chauffeur stipt op ons te wachten met een bordje",
      ar: "ورغم وصولنا ليلاً، كان السائق في انتظارنا في الموعد حاملاً لافتة",
    },
    text: {
      pl: "Świetna obsługa! Korzystaliśmy z prywatnego transferu z lotniska w Marrakeszu do Agadiru w 5 osób z bagażami i wszystko przebiegło perfekcyjnie. Mimo nocnego przylotu kierowca czekał na nas punktualnie z tabliczką, a bus był bardzo czysty, wygodny i klimatyzowany. Szybki i bezproblemowy kontakt przez WhatsApp. Zdecydowanie polecam!",
      en: "Great service! We booked a private transfer from Marrakech airport to Agadir for 5 people with luggage, and everything went perfectly. Even though we landed at night, the driver was waiting for us on time with a sign, and the van was very clean, comfortable and air-conditioned. Quick, easy contact over WhatsApp. Highly recommended!",
      fr: "Super service ! Nous avons réservé un transfert privé de l'aéroport de Marrakech à Agadir pour 5 personnes avec bagages, et tout s'est parfaitement déroulé. Malgré notre arrivée de nuit, le chauffeur nous attendait à l'heure avec une pancarte, et le van était très propre, confortable et climatisé. Contact rapide et facile via WhatsApp. Je recommande vivement !",
      de: "Toller Service! Wir hatten einen privaten Transfer vom Flughafen Marrakesch nach Agadir für 5 Personen mit Gepäck, und alles lief perfekt. Trotz nächtlicher Ankunft wartete der Fahrer pünktlich mit einem Schild auf uns, und der Bus war sehr sauber, bequem und klimatisiert. Schneller, unkomplizierter Kontakt über WhatsApp. Absolut empfehlenswert!",
      es: "¡Un servicio estupendo! Contratamos un traslado privado del aeropuerto de Marrakech a Agadir para 5 personas con equipaje y todo salió perfecto. Aunque llegamos de noche, el conductor nos esperaba puntual con un cartel, y la furgoneta estaba muy limpia, cómoda y con aire acondicionado. Contacto rápido y sencillo por WhatsApp. ¡Totalmente recomendable!",
      it: "Servizio ottimo! Abbiamo prenotato un transfer privato dall'aeroporto di Marrakech ad Agadir per 5 persone con bagagli e tutto è andato alla perfezione. Nonostante l'arrivo di notte, l'autista ci aspettava puntuale con un cartello, e il van era pulitissimo, comodo e climatizzato. Contatto rapido e semplice su WhatsApp. Consigliatissimo!",
      pt: "Serviço excelente! Fizemos um transfer privado do aeroporto de Marraquexe para Agadir para 5 pessoas com bagagem e correu tudo na perfeição. Apesar de chegarmos à noite, o motorista esperava-nos pontualmente com uma placa, e a carrinha estava muito limpa, confortável e com ar condicionado. Contacto rápido e fácil por WhatsApp. Recomendo vivamente!",
      nl: "Geweldige service! We boekten een privétransfer van de luchthaven van Marrakech naar Agadir voor 5 personen met bagage, en alles verliep perfect. Ondanks onze aankomst 's nachts stond de chauffeur stipt op ons te wachten met een bordje, en het busje was heel schoon, comfortabel en had airco. Snel en makkelijk contact via WhatsApp. Echt een aanrader!",
      ar: "خدمة رائعة! حجزنا نقلاً خاصاً من مطار مراكش إلى أكادير لخمسة أشخاص مع الأمتعة، وسار كل شيء على أكمل وجه. ورغم وصولنا ليلاً، كان السائق في انتظارنا في الموعد حاملاً لافتة، وكانت الحافلة نظيفة جداً ومريحة ومكيّفة. تواصل سريع وسهل عبر واتساب. أنصح بها بشدة!",
    },
  },
  {
    name: "Max Baumüller",
    rating: 5,
    photo: "/img/reviewers/max.webp",
    lang: "de",
    text: {
      de: "Super Service! Pünktliche Abholung, sehr netter Fahrer und ein bequemes, sauberes Fahrzeug. Hat alles perfekt geklappt – gerne wieder bei unserer nächsten Marokko-Reise!",
      en: "Super service! Punctual pick-up, a very friendly driver and a comfortable, clean vehicle. Everything worked out perfectly – we'll gladly book again on our next trip to Morocco!",
      fr: "Super service ! Prise en charge ponctuelle, chauffeur très sympathique et véhicule confortable et propre. Tout s'est parfaitement passé – avec plaisir pour notre prochain voyage au Maroc !",
      es: "¡Servicio genial! Recogida puntual, un conductor muy amable y un vehículo cómodo y limpio. Todo salió perfecto: ¡repetiremos encantados en nuestro próximo viaje a Marruecos!",
      it: "Servizio super! Ritiro puntuale, autista molto gentile e veicolo comodo e pulito. Tutto è andato alla perfezione: lo rifaremo volentieri nel nostro prossimo viaggio in Marocco!",
      pt: "Serviço top! Recolha pontual, motorista muito simpático e um veículo confortável e limpo. Correu tudo na perfeição – voltaremos a reservar com gosto na nossa próxima viagem a Marrocos!",
      nl: "Super service! Stipt opgehaald, een heel vriendelijke chauffeur en een comfortabel, schoon voertuig. Alles verliep perfect – bij onze volgende reis naar Marokko graag weer!",
      ar: "خدمة ممتازة! استقبال في الموعد، وسائق لطيف جداً، وسيارة مريحة ونظيفة. سار كل شيء على أكمل وجه – سنحجز معكم بكل سرور في رحلتنا القادمة إلى المغرب!",
    },
  },
  {
    name: "Infinitydrea Drea",
    rating: 5,
    photo: "/img/reviewers/drea.webp",
    lang: "en",
    text: {
      en: "Great experience and excellent service ! Fully recommended!!",
      fr: "Super expérience et excellent service ! Je recommande vivement !",
      de: "Tolles Erlebnis und ausgezeichneter Service! Absolut empfehlenswert!",
      es: "¡Una gran experiencia y un servicio excelente! ¡Totalmente recomendable!",
      it: "Bellissima esperienza e servizio eccellente! Consigliatissimo!",
      pt: "Ótima experiência e excelente serviço! Recomendo totalmente!",
      nl: "Geweldige ervaring en uitstekende service! Echt een aanrader!",
      ar: "تجربة رائعة وخدمة ممتازة! أنصح بها بشدة!",
    },
  },
  {
    name: "Diana A",
    rating: 5,
    photo: "/img/reviewers/diana.webp",
    lang: "ru",
    place: "slide",
    image: {
      src: "/img/reviews-diana-ait-ben-haddou.webp",
      alt: {
        en: "The kasbah of Aït Ben Haddou under a blue sky",
        fr: "La kasbah d'Aït Ben Haddou sous un ciel bleu",
        es: "La kasbah de Aït Ben Haddou bajo un cielo azul",
        it: "La kasbah di Aït Ben Haddou sotto un cielo azzurro",
        de: "Die Kasbah Aït Ben Haddou unter blauem Himmel",
        pt: "A kasbah de Aït Ben Haddou sob um céu azul",
        nl: "De kasba van Aït Ben Haddou onder een blauwe lucht",
        ar: "قصبة آيت بن حدو تحت سماء زرقاء",
      },
      credit: {
        en: "Photo from Diana's Google review",
        fr: "Photo de l'avis Google de Diana",
        es: "Foto de la reseña de Google de Diana",
        it: "Foto dalla recensione Google di Diana",
        de: "Foto aus Dianas Google-Bewertung",
        pt: "Foto da avaliação Google da Diana",
        nl: "Foto uit Diana's Google-review",
        ar: "صورة من تقييم ديانا على Google",
      },
    },
    route: { en: "Fes → Merzouga", fr: "Fès → Merzouga", es: "Fez → Merzouga", it: "Fès → Merzouga", de: "Fès → Merzouga", pt: "Fez → Merzouga", nl: "Fez → Merzouga", ar: "فاس ← مرزوكة" },
    text: {
      ru: "Ехали из Феса в Мерзугу — дорога длинная, но прошла очень легко. Водитель сам предлагал остановки для фото, виды по пути просто потрясающие. Машина чистая, всё чётко и по договорённости. Рекомендую!",
      en: "We drove from Fes to Merzouga — a long road, but it went very easily. The driver himself suggested stops for photos, and the views along the way were simply stunning. The car was clean, everything was clear and as agreed. I recommend it!",
      fr: "Nous sommes allés de Fès à Merzouga — une longue route, mais elle s'est très bien passée. Le chauffeur proposait lui-même des arrêts photo, et les paysages en chemin étaient tout simplement magnifiques. Voiture propre, tout était clair et comme convenu. Je recommande !",
      es: "Fuimos de Fez a Merzouga: un camino largo, pero se nos hizo muy fácil. El conductor nos proponía él mismo paradas para hacer fotos, y las vistas por el camino eran sencillamente impresionantes. El coche estaba limpio, todo claro y según lo acordado. ¡Lo recomiendo!",
      it: "Siamo andati da Fès a Merzouga: una strada lunga, ma è passata in modo molto semplice. L'autista ci proponeva lui stesso soste per le foto, e i panorami lungo il percorso erano semplicemente stupendi. Auto pulita, tutto chiaro e come concordato. Lo consiglio!",
      de: "Wir sind von Fès nach Merzouga gefahren – eine lange Strecke, die aber ganz leicht verging. Der Fahrer schlug von sich aus Fotostopps vor, und die Ausblicke unterwegs waren einfach atemberaubend. Das Auto war sauber, alles klar und wie vereinbart. Empfehlenswert!",
      pt: "Fomos de Fez a Merzouga — uma estrada longa, mas que passou com muita facilidade. O motorista sugeria ele próprio paragens para fotos, e as vistas pelo caminho eram simplesmente deslumbrantes. O carro estava limpo, tudo claro e como combinado. Recomendo!",
      nl: "We reden van Fez naar Merzouga — een lange weg, maar het ging heel makkelijk. De chauffeur stelde zelf fotostops voor, en de uitzichten onderweg waren gewoon prachtig. De auto was schoon, alles was duidelijk en zoals afgesproken. Aanrader!",
      ar: "سافرنا من فاس إلى مرزوكة — الطريق طويل، لكنه مرّ بسهولة كبيرة. كان السائق يقترح بنفسه التوقف لالتقاط الصور، والمناظر على الطريق كانت مذهلة ببساطة. السيارة نظيفة، وكل شيء واضح وكما اتفقنا. أنصح به!",
    },
    hl: {
      en: "The driver himself suggested stops for photos, and the views along the way were simply stunning",
      fr: "Le chauffeur proposait lui-même des arrêts photo, et les paysages en chemin étaient tout simplement magnifiques",
      es: "El conductor nos proponía él mismo paradas para hacer fotos, y las vistas por el camino eran sencillamente impresionantes",
      it: "L'autista ci proponeva lui stesso soste per le foto, e i panorami lungo il percorso erano semplicemente stupendi",
      de: "Der Fahrer schlug von sich aus Fotostopps vor, und die Ausblicke unterwegs waren einfach atemberaubend",
      pt: "O motorista sugeria ele próprio paragens para fotos, e as vistas pelo caminho eram simplesmente deslumbrantes",
      nl: "De chauffeur stelde zelf fotostops voor, en de uitzichten onderweg waren gewoon prachtig",
      ar: "كان السائق يقترح بنفسه التوقف لالتقاط الصور، والمناظر على الطريق كانت مذهلة ببساطة",
    },
  },
  {
    name: "Micaela Rodriguez",
    rating: 5,
    photo: "/img/reviewers/micaela.webp",
    lang: "es",
    place: "list",
    text: {
      es: "Quedé encantada con el servicio. Reservé por WhatsApp de forma súper rápida y desde el primer momento la comunicación fue excelente. El conductor fue muy puntual, amable y respetuoso, el coche estaba impecable y con aire acondicionado, y me sentí súper cómoda y segura durante todo el trayecto. Sin duda volveré a contar con ellos en mi próximo viaje a Marruecos. ¡100 % recomendable!",
      en: "I was delighted with the service. I booked over WhatsApp super quickly and communication was excellent from the very start. The driver was very punctual, friendly and respectful, the car was spotless and air-conditioned, and I felt really comfortable and safe the whole way. I'll definitely book them again on my next trip to Morocco. 100% recommended!",
      fr: "J'ai été ravie du service. J'ai réservé par WhatsApp très rapidement et la communication a été excellente dès le premier instant. Le chauffeur était très ponctuel, aimable et respectueux, la voiture impeccable et climatisée, et je me suis sentie très à l'aise et en sécurité pendant tout le trajet. Je ferai à nouveau appel à eux lors de mon prochain voyage au Maroc, sans hésiter. Je recommande à 100 % !",
      it: "Sono rimasta entusiasta del servizio. Ho prenotato su WhatsApp in modo super rapido e fin dal primo momento la comunicazione è stata eccellente. L'autista è stato molto puntuale, gentile e rispettoso, l'auto era impeccabile e con l'aria condizionata, e mi sono sentita comodissima e al sicuro per tutto il tragitto. Nel mio prossimo viaggio in Marocco mi affiderò di nuovo a loro, senza dubbio. Consigliato al 100%!",
      de: "Ich war begeistert vom Service. Ich habe superschnell über WhatsApp gebucht, und die Kommunikation war von Anfang an ausgezeichnet. Der Fahrer war sehr pünktlich, freundlich und respektvoll, das Auto makellos und klimatisiert, und ich habe mich die ganze Fahrt über sehr wohl und sicher gefühlt. Auf meiner nächsten Marokko-Reise buche ich auf jeden Fall wieder bei ihnen. 100 % empfehlenswert!",
      pt: "Fiquei encantada com o serviço. Reservei pelo WhatsApp de forma super rápida e desde o primeiro momento a comunicação foi excelente. O motorista foi muito pontual, simpático e respeitoso, o carro estava impecável e com ar condicionado, e senti-me super confortável e segura durante todo o trajeto. Sem dúvida voltarei a contar com eles na minha próxima viagem a Marrocos. 100% recomendável!",
      nl: "Ik was erg blij met de service. Ik boekte supersnel via WhatsApp en de communicatie was vanaf het eerste moment uitstekend. De chauffeur was heel stipt, vriendelijk en respectvol, de auto was smetteloos en had airco, en ik voelde me de hele rit erg comfortabel en veilig. Op mijn volgende reis naar Marokko boek ik zeker weer bij hen. 100% aanrader!",
      ar: "سعدت كثيراً بالخدمة. حجزت عبر واتساب بسرعة كبيرة، وكان التواصل ممتازاً منذ اللحظة الأولى. كان السائق دقيقاً في مواعيده ولطيفاً ومحترماً، والسيارة نظيفة تماماً ومكيّفة، وشعرت براحة وأمان كبيرين طوال الرحلة. سأتعامل معهم مجدداً بلا شك في رحلتي القادمة إلى المغرب. أنصح بهم 100%!",
    },
  },
  {
    name: "Reynolds Deborah",
    rating: 5,
    photo: "/img/reviewers/deborah.webp",
    lang: "en",
    place: "list",
    text: {
      en: "Had a really great time on our Sahara trip! Everything went smoothly, the driver was super friendly, and the journey was comfortable. Such a beautiful experience, definitely recommend it! 😊",
      fr: "Nous avons passé un super moment pendant notre voyage au Sahara ! Tout s'est bien passé, le chauffeur était très sympathique et le trajet confortable. Une si belle expérience, je recommande sans hésiter ! 😊",
      es: "¡Lo pasamos genial en nuestro viaje al Sáhara! Todo salió bien, el conductor fue súper simpático y el trayecto fue cómodo. Una experiencia preciosa, ¡lo recomiendo sin duda! 😊",
      it: "Ci siamo divertiti tantissimo nel nostro viaggio nel Sahara! Tutto è filato liscio, l'autista era simpaticissimo e il viaggio è stato comodo. Un'esperienza bellissima, la consiglio senz'altro! 😊",
      de: "Wir hatten eine richtig tolle Zeit auf unserer Sahara-Reise! Alles lief reibungslos, der Fahrer war super freundlich und die Fahrt war bequem. Ein wunderschönes Erlebnis, absolut empfehlenswert! 😊",
      pt: "Passámos um tempo mesmo ótimo na nossa viagem ao Sara! Correu tudo bem, o motorista foi super simpático e a viagem foi confortável. Uma experiência tão bonita, recomendo sem dúvida! 😊",
      nl: "We hebben een geweldige tijd gehad tijdens onze Sahara-reis! Alles verliep soepel, de chauffeur was supervriendelijk en de rit was comfortabel. Zo'n mooie ervaring, echt een aanrader! 😊",
      ar: "قضينا وقتاً رائعاً حقاً في رحلتنا إلى الصحراء! سار كل شيء بسلاسة، وكان السائق ودوداً للغاية، والرحلة مريحة. تجربة جميلة جداً، أنصح بها بالتأكيد! 😊",
    },
  },
];

/** "Translated from <original language>", written in the page language. */
const TRANSLATED_FROM: Record<Lang, Partial<Record<Lang | "pl" | "ru", string>>> = {
  en: { pl: "Translated from Polish", de: "Translated from German", ru: "Translated from Russian", es: "Translated from Spanish" },
  fr: { pl: "Traduit du polonais", de: "Traduit de l'allemand", en: "Traduit de l'anglais", ru: "Traduit du russe", es: "Traduit de l'espagnol" },
  de: { pl: "Übersetzt aus dem Polnischen", en: "Übersetzt aus dem Englischen", ru: "Übersetzt aus dem Russischen", es: "Übersetzt aus dem Spanischen" },
  es: { pl: "Traducido del polaco", de: "Traducido del alemán", en: "Traducido del inglés", ru: "Traducido del ruso" },
  it: { pl: "Tradotto dal polacco", de: "Tradotto dal tedesco", en: "Tradotto dall'inglese", ru: "Tradotto dal russo", es: "Tradotto dallo spagnolo" },
  pt: { pl: "Traduzido do polaco", de: "Traduzido do alemão", en: "Traduzido do inglês", ru: "Traduzido do russo", es: "Traduzido do espanhol" },
  nl: { pl: "Vertaald uit het Pools", de: "Vertaald uit het Duits", en: "Vertaald uit het Engels", ru: "Vertaald uit het Russisch", es: "Vertaald uit het Spaans" },
  ar: { pl: "مترجم من البولندية", de: "مترجم من الألمانية", en: "مترجم من الإنجليزية", ru: "مترجم من الروسية", es: "مترجم من الإسبانية" },
};

/** The review's opening sentences up to about `max` characters, never cut mid-sentence. */
function excerpt(text: string, max = 140): string {
  if (text.length <= max) return text;
  const parts = text.match(/[^.!?。]+[.!?。]+\s*/g) ?? [text];
  let out = "";
  for (const p of parts) { if ((out + p).trim().length > max && out) break; out += p; }
  out = out.trim();
  return out.length < text.trim().length ? `${out.replace(/[.。]$/, "")}…` : out;
}

export function getReviews(lang: Lang): Review[] {
  return SOURCE.map((s) => {
    const text = s.text[lang] ?? s.text[s.lang]!;
    const hl = s.hl?.[lang];
    return {
    name: s.name,
    rating: s.rating,
    photo: s.photo,
    source: "Google",
    url: GBP_URL,
    route: s.route?.[lang],
    text,
    translatedFrom: s.lang === lang ? undefined : TRANSLATED_FROM[lang][s.lang],
    excerpt: excerpt(text),
    // only used if it really appears in the text, so the quote is always the reviewer's words
    highlight: hl && text.includes(hl) ? hl : undefined,
    place: s.place,
    image: s.image ? { src: s.image.src, alt: s.image.alt[lang], credit: s.image.credit?.[lang] } : undefined,
  };
  });
}

export const REVIEWS: Review[] = getReviews("en");
