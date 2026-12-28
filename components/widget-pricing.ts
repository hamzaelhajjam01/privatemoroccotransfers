/**
 * Website transfer prices, shared by the booking widget (LocationFields) and the
 * staff quote maker (/admin/quote), so both always show the same price.
 * Fixed routes come from content/route-prices.json; other pairs get a distance-scaled estimate.
 */
import routeData from "@/content/route-prices.json";
import { LOCATIONS, type Loc } from "./widget-locations";
import { pairPrice } from "@/lib/pair-prices";

export type Route = { from: string; to: string; price_sedan: number; price_van: number; price_minibus: number };
const ROUTE_INDEX = new Map<string, Route>();
for (const r of routeData as Route[]) ROUTE_INDEX.set(`${r.from}|${r.to}`, r);

export function routeBetween(a: Loc, b: Loc): Route | undefined {
  for (const x of a.routes) for (const y of b.routes) {
    const r = ROUTE_INDEX.get(`${x}|${y}`) || ROUTE_INDEX.get(`${y}|${x}`);
    if (r) return r;
  }
  return undefined;
}
/** Price for the passenger tier chosen in the widget: 0 sedan, 1 SUV, 2 van, 3 minibus. */
export function tierPrice(r: Route, tier: number): number {
  if (tier === 1) return Math.max(Math.round(r.price_sedan * 1.25), r.price_van);
  if (tier === 2) return r.price_van;
  if (tier >= 3) return r.price_minibus;
  return r.price_sedan;
}

/* ── Estimates for pairs without a fixed route ──
   Start from the nearest real route (both ends closest) and scale it by distance.
   Checked against the real price list: typically within ~5%. Shown with "≈". */
const ROUTE_LIST = routeData as Route[];
const COORD = new Map<string, [number, number]>();
for (const l of LOCATIONS) for (const r of l.routes) COORD.set(r, l.at);
function km(a: [number, number], b: [number, number]) {
  const rad = Math.PI / 180;
  const dLa = (b[0] - a[0]) * rad, dLo = (b[1] - a[1]) * rad;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLo / 2) ** 2;
  return Math.max(2 * 6371 * Math.asin(Math.sqrt(h)), 3);
}
const EST_CACHE = new Map<string, number>();
export function estimate(a: Loc, b: Loc, tier: number): number {
  const key = `${a.key}|${b.key}|${tier}`;
  const hit = EST_CACHE.get(key);
  if (hit !== undefined) return hit;
  let best: { cost: number; r: Route; x: [number, number]; y: [number, number] } | null = null;
  for (const r of ROUTE_LIST) {
    const p = COORD.get(r.from), q = COORD.get(r.to);
    if (!p || !q) continue;
    for (const [x, y] of [[p, q], [q, p]] as [[number, number], [number, number]][]) {
      const cost = km(a.at, x) + km(b.at, y);
      if (!best || cost < best.cost) best = { cost, r, x, y };
    }
  }
  let price = 0;
  if (best) {
    const base = tierPrice(best.r, tier);
    price = 30 + Math.max(base - 30, 5) * Math.pow(km(a.at, b.at) / km(best.x, best.y), 0.85);
  }
  price = Math.max(35, Math.round(price / 5) * 5);
  EST_CACHE.set(key, price);
  return price;
}
/** "Fes Airport (FEZ)" and "Fes" → "fes", as in lib/pair-prices.ts */
const cityKey = (l: Loc) => (l.routes[0] ?? l.key).toLowerCase().replace(/\s*\([^)]*\)/g, "").replace(/ airport$/, "");
export type PriceInfo = { price: number; fixed: boolean };
export function priceBetween(a: Loc, b: Loc, tier: number): PriceInfo {
  const r = routeBetween(a, b);
  if (r) return { price: tierPrice(r, tier), fixed: true };
  const pair = pairPrice(cityKey(a), cityKey(b));
  const set = pair && [pair.sedan, pair.suv, pair.minivan, pair.minibus][Math.min(tier, 3)];
  return set ? { price: set, fixed: true } : { price: estimate(a, b, tier), fixed: false };
}
