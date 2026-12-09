"use client";

/**
 * Staff quote maker (/admin/quote, password protected by proxy.ts).
 * Left: the trip form. Right: the client quote, live. "Download PDF" prints only the quote,
 * so the browser saves it as a PDF in any of the 8 languages (Arabic included).
 * Quotes are kept in this browser (localStorage) so they can be reopened later.
 */
import { useEffect, useMemo, useState } from "react";
import { CURRENCIES, type Currency } from "@/lib/currency";
import { LOCATIONS, type LocGroup } from "@/components/widget-locations";
import { PHONE_DISPLAY, SUPPORT_EMAIL } from "@/lib/site";
import { QUOTE_LANGS, QUOTE_TEXT, type QuoteLang } from "./quote-i18n";
import {
  DAY_RATE_EUR, LOC_BY_KEY, WAIT_HOUR_MAD, fmt, newQuoteNo, tierForPax, toCur, totals,
  type Item, type Priced, type Tier,
} from "./quote-engine";

type Quote = {
  no: string;
  createdAt: string;
  validDays: number;
  lang: QuoteLang;
  currency: Currency;
  client: string;
  contact: string;
  pax: number;
  vehicle: "auto" | Tier;
  items: Item[];
  discount: number;
  discountReason: string;
  notes: string;
};

const STORE = "pmt_quotes_v1";
const uid = () => Math.random().toString(36).slice(2, 10);
const newTransfer = (): Item => ({ id: uid(), kind: "transfer", from: "", to: "", fromNote: "", toNote: "", date: "", time: "", flight: "", round: false });
const blank = (): Quote => ({
  no: newQuoteNo(), createdAt: new Date().toISOString(), validDays: 7, lang: "en", currency: "EUR",
  client: "", contact: "", pax: 2, vehicle: "auto", items: [newTransfer()], discount: 0, discountReason: "", notes: "",
});

const GROUP_LABEL: Record<LocGroup, string> = { airports: "Airports & port", cities: "Cities", mountains: "Mountains", desert: "Desert", coast: "Coast" };
const GROUPS: LocGroup[] = ["airports", "cities", "mountains", "desert", "coast"];
const VEHICLE_EN = ["Sedan (1–4)", "SUV / 4x4 (1–4)", "Van (5–7)", "Minibus (8–12)"];

const locale = (l: QuoteLang) => (l === "ar" ? "ar-MA-u-nu-latn" : l);
function fmtDate(iso: string, l: QuoteLang): string {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(locale(l), { day: "numeric", month: "long", year: "numeric" });
}
const placeName = (key: string, l: QuoteLang) => {
  const loc = LOC_BY_KEY.get(key);
  return loc ? (loc.names as Record<string, string>)[l] || loc.names.en : "";
};

/* ── Text lines shared by the PDF and WhatsApp ── */
/** Amount for the client. In Arabic it is kept left-to-right so "2 497 MAD" is not reordered. */
const LRI = "⁦", PDI = "⁩";
const money = (n: number, q: Quote) => (q.lang === "ar" ? `${LRI}${fmt(n, q.currency)}${PDI}` : fmt(n, q.currency));

function itemTitle(p: Priced, q: Quote) {
  const t = QUOTE_TEXT[q.lang];
  const it = p.item;
  if (it.kind === "transfer") return `${t.transfer}${it.round ? ` · ${t.roundTrip}` : ""}: ${placeName(it.from, q.lang)} → ${placeName(it.to, q.lang)}`;
  if (it.kind === "days") return `${t.driverDays(Math.floor(it.days))}${it.place ? ` (${it.place})` : ""}`;
  return t.waiting(it.hours);
}
function itemDetails(p: Priced, q: Quote): string[] {
  const t = QUOTE_TEXT[q.lang];
  const it = p.item;
  const out: string[] = [];
  if (it.kind === "transfer") {
    const when = [fmtDate(it.date, q.lang), it.time].filter(Boolean).join(", ");
    if (when) out.push(when);
    if (it.fromNote) out.push(`${t.pickup}: ${it.fromNote}`);
    if (it.toNote) out.push(`${t.dropoff}: ${it.toNote}`);
    if (it.flight) out.push(`${t.flight}: ${it.flight}`);
  } else if (it.kind === "days" && it.date) out.push(fmtDate(it.date, q.lang));
  return out;
}

function whatsappText(q: Quote, tier: Tier, tt: ReturnType<typeof totals>): string {
  const t = QUOTE_TEXT[q.lang];
  const L: string[] = [t.hello(q.client.trim()), "", t.waIntro, `${t.quoteNo} ${q.no}`, ""];
  tt.lines.forEach((p) => {
    if (p.eur == null) return;
    L.push(`• ${itemTitle(p, q)}${p.estimate ? " ≈" : ""}: ${money(toCur(p.eur, q.currency), q)}`);
    itemDetails(p, q).forEach((d) => L.push(`   ${d}`));
  });
  L.push("", `${t.vehicle}: ${t.vehicles[tier]} · ${t.passengers}: ${q.pax}`);
  if (tt.discount) L.push(`${t.discount}: −${money(tt.discount, q)}`);
  L.push(`*${t.total}: ${money(tt.total, q)}*`, t.perVehicle);
  if (tt.hasEstimate) L.push(t.estNote);
  L.push("", `${t.included}: ${t.includedList.join(", ")}.`);
  L.push(tt.deposit ? t.depositRule(money(tt.deposit, q), money(tt.balance, q)) : t.noDeposit);
  L.push(t.cancellationText);
  if (q.notes.trim()) L.push("", q.notes.trim());
  const valid = new Date(new Date(q.createdAt).getTime() + q.validDays * 86400000).toISOString();
  L.push("", `${t.validUntil}: ${fmtDate(valid, q.lang)}`, "", t.waOutro);
  return L.join("\n");
}

/* ── Booking details for the agency: no prices, only what the driver needs ── */
const NUM_EMOJI = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];
type AgencyLang = "en" | "fr";
const AG = {
  en: {
    title: "Booking request", client: "Client", contact: "Contact", pax: "pax",
    vehicles: ["Sedan", "SUV / 4x4", "Van", "Minibus"],
    transfer: "Transfer", days: "Driver at disposal", wait: "Extra waiting",
    from: "From", to: "To", flight: "Flight", round: "Round trip",
    nDays: (n: number) => `${n} day${n > 1 ? "s" : ""}`, since: "from",
    nHours: (n: number) => `${n} hour${n > 1 ? "s" : ""}`,
    outro: "Please confirm availability and the driver's name and phone. Thank you 🙏",
    locale: "en-GB",
  },
  fr: {
    title: "Demande de réservation", client: "Client", contact: "Contact", pax: "pers.",
    vehicles: ["Berline", "SUV / 4x4", "Van", "Minibus"],
    transfer: "Transfert", days: "Chauffeur à disposition", wait: "Attente supplémentaire",
    from: "Départ", to: "Arrivée", flight: "Vol", round: "Aller-retour",
    nDays: (n: number) => `${n} jour${n > 1 ? "s" : ""}`, since: "à partir du",
    nHours: (n: number) => `${n} heure${n > 1 ? "s" : ""}`,
    outro: "Merci de confirmer la disponibilité ainsi que le nom et le téléphone du chauffeur. Merci 🙏",
    locale: "fr-FR",
  },
};
function agencyDate(iso: string, locale: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}
function agencyText(q: Quote, tier: Tier, lang: AgencyLang = "en"): string {
  const a = AG[lang];
  const c = lang === "fr" ? " :" : ":"; // French puts a space before the colon
  const L: string[] = [`🚗 *${a.title}* · ${q.no}`, ""];
  if (q.client.trim()) L.push(`👤 ${a.client}${c} ${q.client.trim()}`);
  if (q.contact.trim()) L.push(`📞 ${a.contact}${c} ${q.contact.trim()}`);
  L.push(`👥 ${q.pax} ${a.pax} · 🚘 ${a.vehicles[tier]}`);
  q.items.forEach((it, n) => {
    L.push("", `${NUM_EMOJI[n] || `${n + 1}.`} *${it.kind === "transfer" ? a.transfer : it.kind === "days" ? a.days : a.wait}*`);
    if (it.kind === "transfer") {
      const when = [agencyDate(it.date, a.locale), it.time].filter(Boolean).join(" · ");
      if (when) L.push(`📅 ${when}`);
      L.push(`📍 ${a.from}${c} ${placeName(it.from, lang)}${it.fromNote ? ` (${it.fromNote})` : ""}`);
      L.push(`🏁 ${a.to}${c} ${placeName(it.to, lang)}${it.toNote ? ` (${it.toNote})` : ""}`);
      if (it.flight) L.push(`✈️ ${a.flight}${c} ${it.flight}`);
      if (it.round) L.push(`🔁 ${a.round}`);
    } else if (it.kind === "days") {
      const d = Math.floor(it.days);
      L.push(`🗓️ ${a.nDays(d)}${it.date ? ` ${a.since} ${agencyDate(it.date, a.locale)}` : ""}`);
      if (it.place) L.push(`📍 ${it.place}`);
    } else {
      L.push(`⏳ ${a.nHours(it.hours)}`);
    }
  });
  if (q.notes.trim()) L.push("", `📝 ${q.notes.trim()}`);
  L.push("", a.outro);
  return L.join("\n");
}

/* ── The client quote (on screen and in the PDF) ── */
function QuoteSheet({ q, tier, tt }: { q: Quote; tier: Tier; tt: ReturnType<typeof totals> }) {
  const t = QUOTE_TEXT[q.lang];
  const valid = new Date(new Date(q.createdAt).getTime() + q.validDays * 86400000).toISOString();
  return (
    <article className="qs" dir={q.lang === "ar" ? "rtl" : "ltr"} lang={q.lang}>
      <header className="qs-head">
        <img src="/brand/logo-black.svg" alt="Private Morocco Transfers" width={190} height={36} />
        <div className="qs-title">
          <h2>{t.title}</h2>
          <p>{t.quoteNo} <b>{q.no}</b></p>
        </div>
      </header>
      <dl className="qs-meta">
        <div><dt>{t.issued}</dt><dd>{fmtDate(q.createdAt, q.lang)}</dd></div>
        <div><dt>{t.validUntil}</dt><dd>{fmtDate(valid, q.lang)}</dd></div>
        {q.client.trim() && <div><dt>{t.preparedFor}</dt><dd>{q.client.trim()}</dd></div>}
        <div><dt>{t.vehicle}</dt><dd>{t.vehicles[tier]}</dd></div>
        <div><dt>{t.passengers}</dt><dd>{q.pax}</dd></div>
      </dl>

      <h3 className="qs-h">{t.yourTrip}</h3>
      <table className="qs-table">
        <tbody>
          {tt.lines.map((p) =>
            p.eur == null ? null : (
              <tr key={p.item.id}>
                <td>
                  <b>{itemTitle(p, q)}</b>
                  {itemDetails(p, q).map((d) => <span key={d}>{d}</span>)}
                </td>
                <td className="qs-amt">{p.estimate ? "≈ " : ""}{money(toCur(p.eur, q.currency), q)}</td>
              </tr>
            )
          )}
        </tbody>
        <tfoot>
          {tt.discount > 0 && (
            <>
              <tr><td>{t.subtotal}</td><td className="qs-amt">{money(tt.subtotal, q)}</td></tr>
              <tr><td>{t.discount}</td><td className="qs-amt">−{money(tt.discount, q)}</td></tr>
            </>
          )}
          <tr className="qs-total"><td>{t.total}</td><td className="qs-amt">{money(tt.total, q)}</td></tr>
        </tfoot>
      </table>
      <p className="qs-small">{t.perVehicle}{tt.hasEstimate ? ` ${t.estNote}` : ""}</p>

      <div className="qs-cols">
        <section>
          <h3 className="qs-h">{t.included}</h3>
          <ul className="qs-list">{t.includedList.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section>
          <h3 className="qs-h">{t.payment}</h3>
          <p>{tt.deposit ? t.depositRule(money(tt.deposit, q), money(tt.balance, q)) : t.noDeposit}</p>
          <h3 className="qs-h">{t.cancellation}</h3>
          <p>{t.cancellationText}</p>
        </section>
      </div>

      {q.notes.trim() && (
        <>
          <h3 className="qs-h">{t.notes}</h3>
          <p className="qs-notes">{q.notes.trim()}</p>
        </>
      )}

      <footer className="qs-foot">
        <b>{t.contact}</b>
        <span>WhatsApp <bdi>{PHONE_DISPLAY}</bdi></span>
        <span>{SUPPORT_EMAIL}</span>
        <span>privatemoroccotransfers.com</span>
      </footer>
    </article>
  );
}

/* ── The staff form ── */
function PlaceSelect({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className="qm-field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Choose…</option>
        {GROUPS.map((g) => (
          <optgroup key={g} label={GROUP_LABEL[g]}>
            {LOCATIONS.filter((l) => l.group === g).map((l) => <option key={l.key} value={l.key}>{l.names.en}</option>)}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

export default function QuoteMaker() {
  const [q, setQ] = useState<Quote>(blank);
  const [history, setHistory] = useState<Quote[]>([]);
  const [toast, setToast] = useState("");
  // The quote number and date are made in the browser, so draw nothing on the server.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setQ(blank());
    setReady(true);
    try {
      setHistory(JSON.parse(localStorage.getItem(STORE) || "[]"));
    } catch {
      setHistory([]);
    }
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const autoTier = tierForPax(q.pax);
  const tier: Tier | null = q.vehicle === "auto" ? autoTier : q.vehicle;
  const tt = useMemo(() => (tier == null ? null : totals(q.items, tier, q.currency, q.discount)), [q.items, tier, q.currency, q.discount]);

  const set = <K extends keyof Quote>(k: K, v: Quote[K]) => setQ((s) => ({ ...s, [k]: v }));
  const setItem = (id: string, patch: Partial<Item>) =>
    setQ((s) => ({ ...s, items: s.items.map((i) => (i.id === id ? ({ ...i, ...patch } as Item) : i)) }));
  const removeItem = (id: string) => setQ((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) }));
  const addItem = (it: Item) => setQ((s) => ({ ...s, items: [...s.items, it] }));

  const incomplete = q.items.some((i) => i.kind === "transfer" && (!i.from || !i.to || i.from === i.to));
  const needReason = q.discount > 0 && !q.discountReason.trim();
  const problem =
    tier == null ? "Groups of 13 or more: ask the agency for the price." :
    q.items.length === 0 ? "Add at least one item." :
    incomplete ? "Choose From and To for every transfer." :
    needReason ? "Write the reason for the discount." : "";

  function save(quote = q) {
    const next = [quote, ...history.filter((h) => h.no !== quote.no)].slice(0, 60);
    setHistory(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      /* storage full or blocked: the quote still works */
    }
  }

  function downloadPdf() {
    if (problem) return;
    save();
    const old = document.title;
    const who = q.client.trim().replace(/[^\p{L}\p{N} -]/gu, "").trim();
    document.title = `${q.no}${who ? ` ${who}` : ""}`;
    window.print();
    setTimeout(() => (document.title = old), 500);
  }

  async function copyWhatsapp() {
    if (problem || !tt || tier == null) return;
    save();
    try {
      await navigator.clipboard.writeText(whatsappText(q, tier, tt));
      setToast("Client message copied");
    } catch {
      setToast("Copy failed: select the text by hand");
    }
  }

  async function signOut() {
    await fetch("/api/admin-session", { method: "DELETE" }).catch(() => undefined);
    window.location.replace("/admin/login");
  }

  async function copyAgency(lang: AgencyLang = "en") {
    if (problem || tier == null) return;
    save();
    try {
      await navigator.clipboard.writeText(agencyText(q, tier, lang));
      setToast(lang === "fr" ? "Message agence copié (FR)" : "Agency message copied");
    } catch {
      setToast("Copy failed: select the text by hand");
    }
  }

  function openWhatsapp() {
    if (problem || !tt || tier == null) return;
    save();
    const phone = q.contact.replace(/[^\d]/g, "");
    const text = encodeURIComponent(whatsappText(q, tier, tt));
    window.open(phone.length >= 8 ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`, "_blank", "noopener");
  }

  const cur = q.currency;
  const maxOff = tt?.maxDiscount ?? 0;
  if (!ready) return null;

  return (
    <div className="qm">
      <div className="qm-form">
        <header className="qm-top">
          <div>
            <h1>Quote maker</h1>
            <p>Same prices as the website. Agency costs stay private.</p>
          </div>
          <div className="qm-top-actions">
            <button type="button" className="qm-new" onClick={() => setQ(blank())}>+ New quote</button>
            <button type="button" className="qm-out" onClick={signOut}>Sign out</button>
          </div>
        </header>

        <section className="qm-card">
          <h2>Client</h2>
          <div className="qm-row">
            <label className="qm-field"><span>Client name</span><input value={q.client} onChange={(e) => set("client", e.target.value)} placeholder="e.g. Mr Dupont" /></label>
            <label className="qm-field"><span>WhatsApp or email</span><input value={q.contact} onChange={(e) => set("contact", e.target.value)} placeholder="+33 6 12 34 56 78" /></label>
          </div>
          <div className="qm-field">
            <span>Quote language</span>
            <div className="qm-seg" role="group" aria-label="Quote language">
              {QUOTE_LANGS.map((l) => (
                <button key={l.code} type="button" aria-pressed={q.lang === l.code} onClick={() => set("lang", l.code)}>{l.label}</button>
              ))}
            </div>
          </div>
          <div className="qm-field">
            <span>Currency</span>
            <div className="qm-seg" role="group" aria-label="Currency">
              {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
                <button key={c} type="button" aria-pressed={cur === c} onClick={() => set("currency", c)}>{c}</button>
              ))}
            </div>
          </div>
        </section>

        <section className="qm-card">
          <h2>Passengers and vehicle</h2>
          <div className="qm-row">
            <label className="qm-field">
              <span>Passengers</span>
              <input type="number" min={1} max={60} value={q.pax} onChange={(e) => set("pax", Math.max(1, Math.min(60, Number(e.target.value) || 1)))} />
            </label>
            <label className="qm-field">
              <span>Vehicle</span>
              <select value={String(q.vehicle)} onChange={(e) => set("vehicle", e.target.value === "auto" ? "auto" : (Number(e.target.value) as Tier))}>
                <option value="auto">Automatic{autoTier != null ? `: ${VEHICLE_EN[autoTier]}` : ""}</option>
                {VEHICLE_EN.map((v, i) => <option key={v} value={i}>{v}</option>)}
              </select>
            </label>
          </div>
          {tier == null && <p className="qm-warn">13 passengers or more: the website asks for a quote. Ask the agency, or choose a vehicle by hand.</p>}
        </section>

        <section className="qm-card">
          <h2>Trip</h2>
          {q.items.map((it, n) => {
            const p = tier == null ? null : tt?.lines.find((l) => l.item.id === it.id);
            const price = p?.eur != null ? `${p.estimate ? "≈ " : ""}${fmt(toCur(p.eur, cur), cur)}` : "—";
            return (
              <div className="qm-item" key={it.id}>
                <div className="qm-item-head">
                  <b>{n + 1}. {it.kind === "transfer" ? "Transfer" : it.kind === "days" ? "Driver days" : "Waiting time"}</b>
                  <span className="qm-price">{price}</span>
                  <button type="button" className="qm-x" aria-label="Remove" onClick={() => removeItem(it.id)}>×</button>
                </div>
                {it.kind === "transfer" && (
                  <>
                    <div className="qm-row">
                      <PlaceSelect label="From" value={it.from} onChange={(v) => setItem(it.id, { from: v })} />
                      <PlaceSelect label="To" value={it.to} onChange={(v) => setItem(it.id, { to: v })} />
                    </div>
                    <div className="qm-row">
                      <label className="qm-field"><span>Pickup address (optional)</span><input value={it.fromNote} onChange={(e) => setItem(it.id, { fromNote: e.target.value })} placeholder="Hotel, riad, address" /></label>
                      <label className="qm-field"><span>Drop-off address (optional)</span><input value={it.toNote} onChange={(e) => setItem(it.id, { toNote: e.target.value })} placeholder="Hotel, riad, address" /></label>
                    </div>
                    <div className="qm-row qm-row-3">
                      <label className="qm-field"><span>Date</span><input type="date" value={it.date} onChange={(e) => setItem(it.id, { date: e.target.value })} /></label>
                      <label className="qm-field"><span>Time</span><input type="time" value={it.time} onChange={(e) => setItem(it.id, { time: e.target.value })} /></label>
                      <label className="qm-field"><span>Flight</span><input value={it.flight} onChange={(e) => setItem(it.id, { flight: e.target.value })} placeholder="AT 123" /></label>
                    </div>
                    <label className="qm-check"><input type="checkbox" checked={it.round} onChange={(e) => setItem(it.id, { round: e.target.checked })} /> Round trip (one way × 1.95, as on the website)</label>
                    {p?.estimate && <p className="qm-note">≈ No fixed price for this pair: website estimate. Check with the agency if unsure.</p>}
                  </>
                )}
                {it.kind === "days" && (
                  <div className="qm-row qm-row-3">
                    <label className="qm-field"><span>Days</span><input type="number" min={1} max={30} value={it.days} onChange={(e) => setItem(it.id, { days: Math.max(1, Math.min(30, Number(e.target.value) || 1)) })} /></label>
                    <label className="qm-field"><span>Where (optional)</span><input value={it.place} onChange={(e) => setItem(it.id, { place: e.target.value })} placeholder="Fes and around" /></label>
                    <label className="qm-field"><span>First day</span><input type="date" value={it.date} onChange={(e) => setItem(it.id, { date: e.target.value })} /></label>
                  </div>
                )}
                {it.kind === "wait" && (
                  <label className="qm-field qm-narrow"><span>Hours</span><input type="number" min={1} max={24} value={it.hours} onChange={(e) => setItem(it.id, { hours: Math.max(1, Math.min(24, Number(e.target.value) || 1)) })} /></label>
                )}
              </div>
            );
          })}
          <div className="qm-add">
            <button type="button" onClick={() => addItem(newTransfer())}>+ Transfer</button>
            <button type="button" onClick={() => addItem({ id: uid(), kind: "days", days: 1, place: "", date: "" })}>+ Driver days{tier != null ? ` (${fmt(toCur(DAY_RATE_EUR[tier], cur), cur)}/day)` : ""}</button>
            <button type="button" onClick={() => addItem({ id: uid(), kind: "wait", hours: 1 })}>+ Waiting ({WAIT_HOUR_MAD} MAD/h)</button>
          </div>
        </section>

        <section className="qm-card">
          <h2>Discount</h2>
          <div className="qm-row">
            <label className="qm-field">
              <span>Amount off ({cur}) · max {fmt(maxOff, cur)}</span>
              <input type="number" min={0} max={maxOff} value={q.discount || ""} onChange={(e) => set("discount", Math.max(0, Number(e.target.value) || 0))} placeholder="0" />
            </label>
            <label className="qm-field">
              <span>Reason (for you, not shown to the client)</span>
              <input value={q.discountReason} onChange={(e) => set("discountReason", e.target.value)} placeholder="e.g. returning client" />
            </label>
          </div>
          {q.discount > maxOff && <p className="qm-warn">The most you can take off is {fmt(maxOff, cur)}. Anything more could go below what the agency charges us.</p>}
        </section>

        <section className="qm-card">
          <h2>Note on the quote (optional)</h2>
          <textarea rows={3} value={q.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Shown to the client, in the language you write it in" />
          <label className="qm-field qm-narrow"><span>Valid for (days)</span><input type="number" min={1} max={60} value={q.validDays} onChange={(e) => set("validDays", Math.max(1, Math.min(60, Number(e.target.value) || 7)))} /></label>
        </section>

        <div className="qm-actions">
          {problem && <p className="qm-warn">{problem}</p>}
          <div className="qm-btns">
            <button type="button" className="qm-primary" disabled={!!problem} onClick={downloadPdf}>Download PDF</button>
            <button type="button" disabled={!!problem} onClick={copyWhatsapp}>Copy client message</button>
            <button type="button" disabled={!!problem} onClick={openWhatsapp} title="Open WhatsApp with the client message">Send on WhatsApp</button>
            <button type="button" className="qm-agency" disabled={!!problem} onClick={() => copyAgency("en")}>Copy for agency</button>
            <button type="button" className="qm-agency" disabled={!!problem} onClick={() => copyAgency("fr")}>Copy for agency (French)</button>
          </div>
        </div>

        {history.length > 0 && (
          <section className="qm-card">
            <h2>Saved quotes (this device)</h2>
            <ul className="qm-history">
              {history.map((h) => (
                <li key={h.no}>
                  <button type="button" onClick={() => setQ({ ...h })}>
                    <b>{h.no}</b> {h.client || "No name"} · {new Date(h.createdAt).toLocaleDateString("en-GB")}
                  </button>
                  <button type="button" className="qm-x" aria-label={`Delete ${h.no}`} onClick={() => {
                    const next = history.filter((x) => x.no !== h.no);
                    setHistory(next);
                    localStorage.setItem(STORE, JSON.stringify(next));
                  }}>×</button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <div className="qm-preview">
        {tt && tier != null ? <QuoteSheet q={q} tier={tier} tt={tt} /> : <p className="qm-empty">The quote appears here.</p>}
      </div>

      {toast && <div className="qm-toast" role="status">{toast}</div>}
    </div>
  );
}
