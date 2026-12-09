/**
 * Quote maths for the staff quote maker (/admin/quote).
 * Transfer prices come from components/widget-pricing.ts, the same code as the website widget.
 * All money is worked out in EUR (the website's base) and converted with lib/currency.ts.
 */
import { CURRENCIES, EUR_RATE, type Currency } from "@/lib/currency";
import { LOCATIONS, type Loc } from "@/components/widget-locations";
import { priceBetween } from "@/components/widget-pricing";

/** Vehicle tiers, as on the website: 0 sedan, 1 SUV/4x4, 2 van, 3 minibus. */
export type Tier = 0 | 1 | 2 | 3;
/** Same passenger rule as the website's passenger counter (components/PaxStepper.tsx). */
export const tierForPax = (n: number): Tier | null => (n <= 4 ? 0 : n <= 7 ? 2 : n <= 12 ? 3 : null);

/** Driver-and-car day rate in EUR, the low end of the day rates published on the website. */
export const DAY_RATE_EUR: Record<Tier, number> = { 0: 150, 1: 185, 2: 190, 3: 260 };
/** Extra waiting time, per hour. */
export const WAIT_HOUR_MAD = 100;

/**
 * Discount limits, in MAD. Agency costs are not stored here (the code is public on GitHub),
 * so the limits are set below the smallest profit instead:
 * - each transfer leg: smallest website profit is 147 MAD (Agadir airport runs), so 140 is safe;
 * - each driver day: sold 1,650 MAD (€150), driver costs 1,300 MAD, so 340 is safe.
 * If agency prices or website prices change, check these two numbers again.
 */
export const MAX_OFF_PER_LEG_MAD = 140;
export const MAX_OFF_PER_DAY_MAD = 340;

/** Round trip = one way × 1.95 (5% off the return), same as the website. */
export const roundTrip = (oneWayEur: number) => Math.round(oneWayEur * 1.95);

export type Item =
  | { id: string; kind: "transfer"; from: string; to: string; fromNote: string; toNote: string; date: string; time: string; flight: string; round: boolean }
  | { id: string; kind: "days"; days: number; place: string; date: string }
  | { id: string; kind: "wait"; hours: number };

export const LOC_BY_KEY = new Map<string, Loc>(LOCATIONS.map((l) => [l.key, l]));

export type Priced = { item: Item; eur: number | null; estimate: boolean; legs: number; days: number };

export function priceItem(item: Item, tier: Tier): Priced {
  if (item.kind === "transfer") {
    const a = LOC_BY_KEY.get(item.from), b = LOC_BY_KEY.get(item.to);
    if (!a || !b || a.key === b.key) return { item, eur: null, estimate: false, legs: 0, days: 0 };
    const p = priceBetween(a, b, tier);
    return { item, eur: item.round ? roundTrip(p.price) : p.price, estimate: !p.fixed, legs: item.round ? 2 : 1, days: 0 };
  }
  if (item.kind === "days") {
    const d = Math.max(0, Math.floor(item.days));
    return { item, eur: d * DAY_RATE_EUR[tier], estimate: false, legs: 0, days: d };
  }
  const h = Math.max(0, item.hours);
  return { item, eur: (h * WAIT_HOUR_MAD) / EUR_RATE, estimate: false, legs: 0, days: 0 };
}

/** Converts EUR to the chosen currency, rounded to whole units (as the website does). */
export const toCur = (eur: number, cur: Currency) => Math.round(eur * CURRENCIES[cur].rate);

export function fmt(amount: number, cur: Currency): string {
  const n = Math.round(amount).toLocaleString("en-US").replace(/,/g, " ");
  return cur === "MAD" ? `${n} MAD` : `${CURRENCIES[cur].symbol}${n}`;
}

export type Totals = {
  lines: Priced[];
  subtotal: number; // in the chosen currency
  maxDiscount: number; // in the chosen currency
  discount: number; // applied, never above maxDiscount
  total: number;
  totalEur: number;
  deposit: number; // 0 when no deposit is needed
  balance: number;
  hasEstimate: boolean;
};

/** Deposit rule: trips of €500 or more need a 30% deposit; smaller trips are paid to the driver on the day. */
export const DEPOSIT_FROM_EUR = 500;
export const DEPOSIT_SHARE = 0.3;

export function totals(items: Item[], tier: Tier, cur: Currency, wantedDiscount: number): Totals {
  const lines = items.map((i) => priceItem(i, tier));
  const subtotal = lines.reduce((s, l) => s + (l.eur == null ? 0 : toCur(l.eur, cur)), 0);
  const legs = lines.reduce((s, l) => s + l.legs, 0);
  const days = lines.reduce((s, l) => s + l.days, 0);
  const maxMad = legs * MAX_OFF_PER_LEG_MAD + days * MAX_OFF_PER_DAY_MAD;
  const maxDiscount = Math.floor((maxMad / EUR_RATE) * CURRENCIES[cur].rate);
  const discount = Math.max(0, Math.min(Math.round(wantedDiscount || 0), maxDiscount));
  const total = subtotal - discount;
  const totalEur = total / CURRENCIES[cur].rate;
  const deposit = totalEur >= DEPOSIT_FROM_EUR ? Math.round(total * DEPOSIT_SHARE) : 0;
  return { lines, subtotal, maxDiscount, discount, total, totalEur, deposit, balance: total - deposit, hasEstimate: lines.some((l) => l.estimate) };
}

/** Quote number like PMT-261209-7KQ. */
export function newQuoteNo(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `PMT-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${rand}`;
}
