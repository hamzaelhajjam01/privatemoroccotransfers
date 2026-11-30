/**
 * Canonical ONCF passenger rail network checker for Moroccan transfer corridors.
 * Only cities directly served by ONCF stations and airports with an integrated
 * rail terminal (Casablanca Mohammed V / CMN) return true.
 */

const ONCF_RAIL_STATIONS = new Set<string>([
  "Tangier",
  "Kenitra",
  "Rabat",
  "Casablanca",
  "Casablanca Airport",
  "Casablanca Airport (CMN)",
  "Marrakech",
  "Meknes",
  "Fes",
  "Oujda",
]);

function normalizePlaceName(name: string): string {
  return name.trim();
}

export function isOnRailNetwork(placeEn: string): boolean {
  return ONCF_RAIL_STATIONS.has(normalizePlaceName(placeEn));
}

export function hasDirectRailLink(fromEn: string, toEn: string): boolean {
  const f = normalizePlaceName(fromEn);
  const t = normalizePlaceName(toEn);
  if (!f || !t || f === t) return false;
  // Casablanca <-> Casablanca Airport (CMN) has Al Bidaoui ONCF terminal link
  return isOnRailNetwork(f) && isOnRailNetwork(t);
}
