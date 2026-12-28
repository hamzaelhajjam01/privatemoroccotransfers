/**
 * Prices set by hand for city pairs that are not in content/route-prices.json:
 * either direction, one way, per vehicle, in EUR. Used by the calculator
 * (lib/pricing.ts) and the booking widget (components/widget-pricing.ts).
 * Vehicles left out keep the distance formula.
 */
export type PairPrice = { hours: number; sedan?: number; suv?: number; minivan?: number; minibus?: number };

const PAIR_PRICES: Record<string, PairPrice> = {
  "fes-chefchaouen": { hours: 3.5, sedan: 191, minivan: 191 }, // 2,100 MAD
};

/** Car price from Fes to Chefchaouen, for the guides. */
export const FES_CHEFCHAOUEN_EUR = PAIR_PRICES["fes-chefchaouen"].sedan ?? 191;

/** City names in lower case, without "airport" (an airport uses its city's price). */
export function pairPrice(a: string, b: string): PairPrice | undefined {
  return PAIR_PRICES[`${a}-${b}`] ?? PAIR_PRICES[`${b}-${a}`];
}
