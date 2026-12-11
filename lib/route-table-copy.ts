"use client";

import { useEffect, useState } from "react";
import type { Currency } from "@/lib/currency";

export type RouteTableRow = {
  slug: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  price_sedan: number;
  price_van: number;
  price_minibus: number;
};

export type RouteTableCopy = {
  oneWay: string;
  roundTrip: string;
  returnOff: string;
  route: string;
  duration: string;
  pax: [string, string, string];
  veh: [string, string, string];
  from: string;
  est: string;
  popular: string;
  book: string;
  tip: string;
  more: (n: number) => string;
  less: string;
  roundNote: string;
  groupLead: string;
  groupCta: string;
  groupMsg: string;
  msg: (p: { from: string; to: string; veh: string; trip: string; price: string }) => string;
};

export const ROUTE_TABLE_COPY: Record<string, RouteTableCopy> = {
  en: {
    oneWay: "One way",
    roundTrip: "Round trip",
    returnOff: "−5% return",
    route: "Route",
    duration: "Duration",
    pax: ["1–4 passengers", "5–7 passengers", "8–12 passengers"],
    veh: ["sedan", "van", "minibus"],
    from: "from",
    est: "est.",
    popular: "Popular",
    book: "Book",
    tip: "Estimated rates per vehicle · Tap a price to confirm on WhatsApp",
    more: (n) => `Show all ${n} routes`,
    less: "Show fewer routes",
    roundNote: "Return journey included, 5% off the way back.",
    groupLead: "Group of 13 or more?",
    groupCta: "Send us your route and group size",
    groupMsg: "Hello! We have a group of 13+ passengers and would like a custom transfer quote.",
    msg: (p) =>
      `Hello! I'd like to book a private transfer from ${p.from} to ${p.to} (${p.veh}, ${p.trip}) – ${p.price} est.`,
  },
  fr: {
    oneWay: "Aller simple",
    roundTrip: "Aller-retour",
    returnOff: "−5 % au retour",
    route: "Trajet",
    duration: "Durée",
    pax: ["1–4 passagers", "5–7 passagers", "8–12 passagers"],
    veh: ["berline", "van", "minibus"],
    from: "depuis",
    est: "est.",
    popular: "Populaire",
    book: "Réserver",
    tip: "Tarifs estimés par véhicule · Touchez un prix pour confirmer",
    more: (n) => `Voir les ${n} trajets`,
    less: "Voir moins de trajets",
    roundNote: "Retour inclus, −5 % sur le trajet retour.",
    groupLead: "Groupe de 13 personnes ou plus ?",
    groupCta: "Envoyez-nous votre trajet et la taille du groupe",
    groupMsg: "Bonjour ! Nous sommes un groupe de 13 passagers ou plus et souhaitons un devis personnalisé.",
    msg: (p) =>
      `Bonjour ! Je souhaite réserver un transfert privé de ${p.from} à ${p.to} (${p.veh}, ${p.trip}) – ${p.price} est.`,
  },
  es: {
    oneWay: "Solo ida",
    roundTrip: "Ida y vuelta",
    returnOff: "−5 % vuelta",
    route: "Ruta",
    duration: "Duración",
    pax: ["1–4 pasajeros", "5–7 pasajeros", "8–12 pasajeros"],
    veh: ["sedán", "van", "minibús"],
    from: "desde",
    est: "est.",
    popular: "Popular",
    book: "Reservar",
    tip: "Tarifas estimadas por vehículo · Toque un precio para confirmar",
    more: (n) => `Ver las ${n} rutas`,
    less: "Ver menos rutas",
    roundNote: "Vuelta incluida, 5 % de descuento en el regreso.",
    groupLead: "¿Grupo de 13 o más personas?",
    groupCta: "Envíenos su ruta y tamaño del grupo",
    groupMsg: "¡Hola! Somos un grupo de 13 o más pasajeros y queremos un presupuesto personalizado.",
    msg: (p) =>
      `¡Hola! Quiero reservar un traslado privado desde ${p.from} a ${p.to} (${p.veh}, ${p.trip}) – ${p.price} est.`,
  },
  it: {
    oneWay: "Solo andata",
    roundTrip: "Andata e ritorno",
    returnOff: "−5% ritorno",
    route: "Tratta",
    duration: "Durata",
    pax: ["1–4 passeggeri", "5–7 passeggeri", "8–12 passeggeri"],
    veh: ["berlina", "van", "minibus"],
    from: "da",
    est: "stima",
    popular: "Popolare",
    book: "Prenota",
    tip: "Tariffe stimate per veicolo · Toccate un prezzo per confermare",
    more: (n) => `Mostra tutte le ${n} tratte`,
    less: "Mostra meno tratte",
    roundNote: "Ritorno incluso, 5% di sconto sul ritorno.",
    groupLead: "Gruppo di 13 o più persone?",
    groupCta: "Inviateci tratta e numero di partecipanti",
    groupMsg: "Buongiorno! Siamo un gruppo di 13 o più passeggeri e vorremmo un preventivo su misura.",
    msg: (p) =>
      `Buongiorno! Vorrei prenotare un transfer privato da ${p.from} a ${p.to} (${p.veh}, ${p.trip}) – ${p.price} stima.`,
  },
  de: {
    oneWay: "Einfach",
    roundTrip: "Hin & zurück",
    returnOff: "−5 % Rückfahrt",
    route: "Strecke",
    duration: "Dauer",
    pax: ["1–4 Personen", "5–7 Personen", "8–12 Personen"],
    veh: ["Limousine", "Van", "Minibus"],
    from: "ab",
    est: "ca.",
    popular: "Beliebt",
    book: "Buchen",
    tip: "Geschätzte Preise pro Fahrzeug · Tippen zum Bestätigen",
    more: (n) => `Alle ${n} Strecken anzeigen`,
    less: "Weniger Strecken anzeigen",
    roundNote: "Rückfahrt inklusive, 5 % Rabatt auf die Rückfahrt.",
    groupLead: "Gruppe ab 13 Personen?",
    groupCta: "Senden Sie uns Strecke und Gruppengröße",
    groupMsg: "Guten Tag! Wir sind eine Gruppe ab 13 Personen und möchten ein individuelles Transferangebot.",
    msg: (p) =>
      `Guten Tag! Ich möchte einen privaten Transfer von ${p.from} nach ${p.to} buchen (${p.veh}, ${p.trip}) – ca. ${p.price}.`,
  },
  ar: {
    oneWay: "ذهاب فقط",
    roundTrip: "ذهاب وعودة",
    returnOff: "خصم 5% على العودة",
    route: "المسار",
    duration: "المدة",
    pax: ["1–4 ركاب", "5–7 ركاب", "8–12 راكباً"],
    veh: ["سيدان", "فان", "ميني باص"],
    from: "من",
    est: "تقديري",
    popular: "الأكثر طلباً",
    book: "احجز",
    tip: "أسعار تقديرية لكل سيارة · اضغط على السعر للتأكيد",
    more: (n) => `عرض جميع المسارات (${n})`,
    less: "عرض مسارات أقل",
    roundNote: "العودة مشمولة، مع خصم 5% على طريق العودة.",
    groupLead: "مجموعة من 13 شخصاً أو أكثر؟",
    groupCta: "أرسل لنا مسارك وعدد الركاب",
    groupMsg: "السلام عليكم! نحن مجموعة من 13 راكباً أو أكثر ونود الحصول على عرض سعر مخصص للتوصيل.",
    msg: (p) =>
      `السلام عليكم! أود حجز توصيل خاص من ${p.from} إلى ${p.to} (${p.veh}، ${p.trip}) – ${p.price} تقديري.`,
  },
  pt: {
    oneWay: "Só ida",
    roundTrip: "Ida e volta",
    returnOff: "−5% regresso",
    route: "Rota",
    duration: "Duração",
    pax: ["1–4 passageiros", "5–7 passageiros", "8–12 passageiros"],
    veh: ["sedan", "carrinha", "minibus"],
    from: "desde",
    est: "est.",
    popular: "Popular",
    book: "Reservar",
    tip: "Tarifas estimadas por viatura · Toque num preço para confirmar",
    more: (n) => `Ver as ${n} rotas`,
    less: "Ver menos rotas",
    roundNote: "Regresso incluído, 5% de desconto na volta.",
    groupLead: "Grupo de 13 ou mais pessoas?",
    groupCta: "Envie-nos a sua rota e tamanho do grupo",
    groupMsg: "Olá! Somos um grupo de 13 ou mais passageiros e gostaríamos de um orçamento personalizado.",
    msg: (p) =>
      `Olá! Gostaria de reservar um transfer privado de ${p.from} para ${p.to} (${p.veh}, ${p.trip}) – ${p.price} est.`,
  },
  nl: {
    oneWay: "Enkele reis",
    roundTrip: "Retour",
    returnOff: "−5% terugreis",
    route: "Route",
    duration: "Reistijd",
    pax: ["1–4 passagiers", "5–7 passagiers", "8–12 passagiers"],
    veh: ["sedan", "van", "minibus"],
    from: "vanaf",
    est: "gesch.",
    popular: "Populair",
    book: "Boeken",
    tip: "Geschatte tarieven per voertuig · Tik op een prijs om te bevestigen",
    more: (n) => `Toon alle ${n} routes`,
    less: "Toon minder routes",
    roundNote: "Terugreis inbegrepen, 5% korting op de terugweg.",
    groupLead: "Groep van 13 of meer?",
    groupCta: "Stuur ons uw route en groepsgrootte",
    groupMsg: "Hallo! Wij zijn met een groep van 13+ personen en ontvangen graag een offerte op maat.",
    msg: (p) =>
      `Hallo! Ik wil graag een privétransfer boeken van ${p.from} naar ${p.to} (${p.veh}, ${p.trip}) – ${p.price} gesch.`,
  },
};

export function useSyncedCurrency(): Currency {
  const [currency, setCurrency] = useState<Currency>("EUR");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pmt_currency") as Currency | null;
      if (saved) setCurrency(saved);
    } catch {
      // ignore
    }
    const onChange = (e: Event) => setCurrency(((e as CustomEvent<string>).detail as Currency) || "EUR");
    window.addEventListener("pmt_currency_changed", onChange);
    return () => window.removeEventListener("pmt_currency_changed", onChange);
  }, []);

  return currency;
}
