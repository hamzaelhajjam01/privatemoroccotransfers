/**
 * Self-drive rental cars supplied by our partner rental agency (Marrakech).
 * priceEur = our selling price per day (agency daily rate + our margin):
 *   set from Marrakech market averages: Logan/Clio 5/Stepway 270 MAD -> €27, Kardian 270 -> €29, Clio 6 300 -> €32,
 *   Duster 350 -> €36 (new model €40), Sportage 400 -> €50.
 * Change a price here and the car rental page updates everywhere.
 */
export type RentalCategory = "Economy" | "Compact" | "SUV" | "Large SUV";

export type RentalCar = {
  id: string;
  model: string;
  category: RentalCategory;
  colour: string;
  priceEur: number;
  seats: number;
  img: string;
};

export const RENTAL_MIN_DAYS = 3;
export const RENTAL_DEPOSIT_MAD = 5000;
/** Delivery outside Marrakech (Marrakech itself is free). */
export const RENTAL_DELIVERY_OUTSIDE_MAD = 500;

export const RENTAL_CARS: RentalCar[] = [
  { id: "dacia-logan-blue-grey", model: "Dacia Logan", category: "Economy", colour: "blue-grey", priceEur: 27, seats: 5, img: "/img/rental/04-dacia-logan-grey-561010.webp" },
  { id: "dacia-logan-graphite", model: "Dacia Logan", category: "Economy", colour: "graphite grey", priceEur: 27, seats: 5, img: "/img/rental/07-dacia-logan-grey-816441.webp" },
  { id: "dacia-sandero-stepway", model: "Dacia Sandero Stepway", category: "Economy", colour: "blue", priceEur: 27, seats: 5, img: "/img/rental/01-dacia-stepway-blue.webp" },
  { id: "renault-clio-5-blue", model: "Renault Clio 5", category: "Economy", colour: "blue", priceEur: 27, seats: 5, img: "/img/rental/05-renault-clio-5-blue.webp" },
  { id: "renault-clio-5-black", model: "Renault Clio 5", category: "Economy", colour: "black", priceEur: 27, seats: 5, img: "/img/rental/13-renault-clio-5-black.webp" },
  { id: "renault-kardian-silver", model: "Renault Kardian", category: "Economy", colour: "silver grey", priceEur: 29, seats: 5, img: "/img/rental/02-renault-kardian-grey-67094.webp" },
  { id: "renault-kardian-grey", model: "Renault Kardian", category: "Economy", colour: "grey", priceEur: 29, seats: 5, img: "/img/rental/09-renault-kardian-grey-986701.webp" },
  { id: "renault-kardian-slate", model: "Renault Kardian", category: "Economy", colour: "slate grey", priceEur: 29, seats: 5, img: "/img/rental/11-renault-kardian-grey-986898.webp" },
  { id: "renault-clio-6", model: "Renault Clio 6", category: "Compact", colour: "white", priceEur: 32, seats: 5, img: "/img/rental/12-renault-clio-6-white.webp" },
  { id: "dacia-duster-black", model: "Dacia Duster", category: "SUV", colour: "black", priceEur: 36, seats: 5, img: "/img/rental/03-dacia-duster-black.webp" },
  { id: "dacia-duster-grey", model: "Dacia Duster (new model)", category: "SUV", colour: "grey", priceEur: 40, seats: 5, img: "/img/rental/08-dacia-duster-grey.webp" },
  { id: "kia-sportage-silver", model: "Kia Sportage", category: "Large SUV", colour: "silver", priceEur: 50, seats: 5, img: "/img/rental/06-kia-sportage-silver.webp" },
  { id: "kia-sportage-green", model: "Kia Sportage", category: "Large SUV", colour: "green", priceEur: 50, seats: 5, img: "/img/rental/10-kia-sportage-green.webp" },
];
