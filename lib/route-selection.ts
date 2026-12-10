"use client";

export const ROUTE_SELECTION_EVENT = "pmt_route_selection";

export type RouteSelection = {
  route: string;
  routeEn: string;
  totalEur: number;
  tierLabel: string;
  paxLabel: string;
  ret: boolean;
  pickupDate: string;
  payment: "cash" | "card";
  message: string;
};

export function broadcastRouteSelection(detail: RouteSelection) {
  if (typeof window === "undefined") return;
  (window as unknown as { __pmtRouteSel?: RouteSelection }).__pmtRouteSel = detail;
  window.dispatchEvent(new CustomEvent<RouteSelection>(ROUTE_SELECTION_EVENT, { detail }));
}

export function getInitialRouteSelection(): RouteSelection | null {
  if (typeof window === "undefined") return null;
  return (window as unknown as { __pmtRouteSel?: RouteSelection }).__pmtRouteSel || null;
}
