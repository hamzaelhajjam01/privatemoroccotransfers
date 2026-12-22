"use client";

/**
 * Steps 2 and 3 of the hero booking card (step 1 = the From / To / Date / Passengers form).
 * SiteScripts sends the step-1 answers here (HERO_STEPS_EVENT) instead of opening the popup.
 *  - Step 2 "Trip details": date, time, flight, address, child seat (free), return trip (−5%), notes, name.
 *  - Step 3 "Ready to send": summary + WhatsApp (QR / WhatsApp Web on computers), email quote, call.
 * While a step is open the step-1 markup of the card is hidden with the .hb-active class.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import { PHONE_DISPLAY, PHONE_E164, WHATSAPP_NUMBER, trackWhatsAppLead, whatsappUrl } from "@/lib/site";
import { BOOKING_EXTRAS, BOOKING_T } from "./booking-i18n";
import Icon from "./Icon";
import CountUp from "./CountUp";
import ConsentCheck, { consentText } from "./ConsentCheck";

export const HERO_STEPS_EVENT = "pmt:hero-steps";
export type HeroStepsRequest = {
  text: string; // step-1 WhatsApp message, already in the page language
  from: string;
  to: string;
  date: string; // yyyy-mm-dd or ""
  pax: string;
  price?: number; // estimated one-way price per vehicle
  service: "airport" | "city" | "day";
};

const AIRPORT = /airport|a[ée]roport|aeropuerto|aeroporto|flughafen|luchthaven|مطار|\b(?:RAK|CMN|AGA|FEZ|TNG|RBA|ESU|OZZ|NDR|TTU)\b/i;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const roundTrip = (oneWay: number) => Math.round(oneWay * 1.95);

function newRef(): string {
  const d = new Date();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 4; i++) r += chars[Math.floor(Math.random() * chars.length)];
  return `PMT-${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${r}`;
}

function Qr({ text }: { text: string }) {
  const svg = useMemo(() => {
    try {
      const qr = qrcode(0, "M");
      qr.addData(unescape(encodeURIComponent(text)), "Byte");
      qr.make();
      return qr.createSvgTag({ cellSize: 3, margin: 0, scalable: true });
    } catch {
      return "";
    }
  }, [text]);
  return svg ? <div className="hb-qr-img" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} /> : null;
}

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
);

export default function HeroBookingSteps({ lang }: { lang: string }) {
  const s = BOOKING_T[lang] || BOOKING_T.en;
  const x = BOOKING_EXTRAS[lang] || BOOKING_EXTRAS.en;
  const [req, setReq] = useState<HeroStepsRequest | null>(null);
  const [step, setStep] = useState<2 | 3>(2);
  /** Slide direction for the step animation: forward (Continue) or back. */
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [d, setD] = useState({ date: "", time: "", flight: "", address: "", notes: "", name: "" });
  const [child, setChild] = useState(false);
  const [ret, setRet] = useState(false);
  const [ref, setRef] = useState("");
  const [touch, setTouch] = useState(false);
  const [email, setEmail] = useState("");
  const [mail, setMail] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [optIn, setOptIn] = useState(false);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (window as unknown as { __pmtHeroSteps?: boolean }).__pmtHeroSteps = true;
    const on = (e: Event) => {
      const r = (e as CustomEvent<HeroStepsRequest>).detail;
      if (!r) return;
      setDir("fwd");
      setReq(r);
      setStep(2);
      setD((v) => ({ ...v, date: r.date }));
      setRef((old) => old || newRef());
      setTouch(window.matchMedia("(pointer: coarse)").matches);
      setMail("idle");
    };
    window.addEventListener(HERO_STEPS_EVENT, on);
    return () => {
      (window as unknown as { __pmtHeroSteps?: boolean }).__pmtHeroSteps = false;
      window.removeEventListener(HERO_STEPS_EVENT, on);
    };
  }, []);

  // Hide the step-1 markup of the card while steps 2–3 are shown; focus the new step.
  useEffect(() => {
    const card = box.current?.closest(".booking-widget");
    card?.classList.toggle("hb-active", !!req);
    if (req) box.current?.querySelector<HTMLElement>("[data-hb-focus]")?.focus({ preventScroll: true });
    if (req && card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [req, step]);

  const leg = req ? (AIRPORT.test(req.from) ? "arrival" : AIRPORT.test(req.to) ? "departure" : null) : null;
  const canReturn = !!req?.price && req.service !== "day";
  const total = req?.price ? (ret && canReturn ? roundTrip(req.price) : req.price) : undefined;

  const message = useMemo(() => {
    if (!req) return "";
    let base = req.text;
    const when = [d.date, d.time].filter(Boolean).join(" ");
    if (when) base = base.replace(/^(.*:\s*)TBD$/m, `$1${when}`);
    const lines: string[] = [];
    if (d.flight.trim()) lines.push(`${s.mFlight}: ${d.flight.trim()}`);
    if (d.address.trim()) lines.push(`${leg === "arrival" ? s.mDropoff : s.mPickup}: ${d.address.trim()}`);
    if (child) lines.push(`${x.mChild}: ${x.mChildVal}`);
    if (ret && canReturn && req.price) lines.push(`${x.mReturn}: ${x.mReturnVal.replace("{total}", String(roundTrip(req.price)))}`);
    if (d.notes.trim()) lines.push(`${x.mNotes}: ${d.notes.trim()}`);
    if (d.name.trim()) lines.push(`${s.name}: ${d.name.trim()}`);
    const cut = base.lastIndexOf("\n\n");
    const body = lines.length ? (cut > 0 ? `${base.slice(0, cut)}\n${lines.join("\n")}${base.slice(cut)}` : `${base}\n${lines.join("\n")}`) : base;
    return `${body}\n\nRef: ${ref} · ${lang} · ${typeof window !== "undefined" ? window.location.pathname : "/"}`;
  }, [req, d, child, ret, canReturn, leg, ref, lang, s, x]);

  if (!req) return <div ref={box} className="hb" hidden />;

  const route = `${req.from} → ${req.to}`;
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  /** WhatsApp counts as a Google Ads lead only with a travel date; email and calls always count. */
  const track = (label: string, qualified = false) => trackWhatsAppLead({ label, route, value: total, qualified, ref });
  const back = () => {
    setDir("back");
    if (step === 3) setStep(2);
    else setReq(null);
  };

  async function sendMail(e: React.FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) return setMail("error");
    setMail("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          createdAt: new Date().toISOString(),
          marketingConsent: optIn,
          consentText: optIn ? consentText(lang) : null,
          quote: { route, priceEUR: total, trip: message, when: [d.date, d.time].filter(Boolean).join(" ") || undefined },
          email,
          name: d.name,
          message,
          source: "hero_steps_quote",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("Hero steps: email quote", true);
      setMail("done");
    } catch {
      setMail("error");
    }
  }

  const summary = (
    <div className="hb-sum">
      <div className="hb-sum-route">{route}</div>
      <div className="hb-sum-meta">
        {[d.date, d.time].filter(Boolean).join(" · ")}
        {(d.date || d.time) && " · "}
        {req.pax}
        {child && ` · ${x.childSeat}`}
        {ret && canReturn && ` · ${x.returnTrip}`}
      </div>
    </div>
  );
  const totalRow = total ? (
    <div className="hb-total">
      <span>
        <strong>{x.total}</strong>
        <small>{ret && canReturn ? `${x.returnTrip} · ${x.returnOff}` : x.perVehicle}</small>
      </span>
      <b>€<CountUp value={total} /></b>
    </div>
  ) : null;

  return (
    <div ref={box} className={`hb hb-${dir}`} dir={lang === "ar" ? "rtl" : undefined}>
      <button type="button" className="hb-back" onClick={back}>
        <span aria-hidden="true">{lang === "ar" ? "→" : "←"}</span> {step === 2 ? x.editTrip : s.back}
      </button>

      {step === 2 && (
        <div className="hb-step" key="s2">
          <h2 className="widget-question" tabIndex={-1} data-hb-focus="">{x.step2Title}</h2>
          {summary}
          <div className="hb-grid">
            <label>
              <span className="field-label">{s.date}</span>
              <input className="field-input" type="date" min={today} value={d.date} onChange={(e) => setD({ ...d, date: e.target.value })} />
            </label>
            <label>
              <span className="field-label">{s.time}</span>
              <input className="field-input" type="time" step={900} value={d.time} onChange={(e) => setD({ ...d, time: e.target.value })} />
            </label>
            {leg && (
              <label>
                <span className="field-label">{s.flight}</span>
                <input
                  className="field-input"
                  dir="ltr"
                  autoComplete="off"
                  placeholder={s.flightPh}
                  maxLength={12}
                  value={d.flight}
                  onChange={(e) => setD({ ...d, flight: e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "") })}
                />
              </label>
            )}
            <label className={leg ? "" : "hb-wide"}>
              <span className="field-label">{leg === "arrival" ? s.dropoff : s.pickup}</span>
              <input
                className="field-input"
                maxLength={120}
                placeholder={leg === "arrival" ? s.dropoffPh : s.pickupPh}
                value={d.address}
                onChange={(e) => setD({ ...d, address: e.target.value })}
              />
            </label>
          </div>
          <div className="hb-extras">
            <button type="button" className={`hb-chip${child ? " on" : ""}`} aria-pressed={child} onClick={() => setChild(!child)}>
              <span className="hb-box" aria-hidden="true">{child && <Check />}</span>
              {x.childSeat} <em>{x.free}</em>
            </button>
            {canReturn && (
              <button type="button" className={`hb-chip${ret ? " on" : ""}`} aria-pressed={ret} onClick={() => setRet(!ret)}>
                <span className="hb-box" aria-hidden="true">{ret && <Check />}</span>
                {x.returnTrip} <em>{x.returnOff}</em>
              </button>
            )}
          </div>
          <input className="field-input hb-notes" maxLength={200} aria-label={x.mNotes} placeholder={x.notesPh} value={d.notes} onChange={(e) => setD({ ...d, notes: e.target.value })} />
          <input className="field-input hb-notes" maxLength={60} autoComplete="name" aria-label={x.nameOpt} placeholder={x.nameOpt} value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} />
          {totalRow}
          <button type="button" className="btn btn-gold hb-next" onClick={() => {
              setDir("fwd");
              setStep(3);
            }}>
            {x.next}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="hb-step" key="s3">
          <h2 className="widget-question" tabIndex={-1} data-hb-focus="">{x.readyTitle}</h2>
          <p className="hb-sub">{x.readySub}</p>
          {summary}
          {totalRow}
          <div className="hb-send">
            <a className="hb-opt hb-opt-wa" href={whatsappUrl(message)} target="_blank" rel="noopener" data-wa-direct="" onClick={() => track("Hero steps: WhatsApp", !!d.date)}>
              <span className="hb-ico"><Icon name="whatsapp" size={22} /></span>
              <span className="hb-txt">
                <strong>{s.waTitle}</strong>
                <small>{s.waSub}</small>
              </span>
              {!touch && <Qr text={whatsappUrl(message)} />}
            </a>
            {!touch && (
              <a
                className="hb-sublink"
                href={`https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener"
                data-wa-direct=""
                onClick={() => track("Hero steps: WhatsApp Web", !!d.date)}
              >
                {s.waWeb} ↗
              </a>
            )}
            <form className="hb-mail" onSubmit={sendMail} noValidate>
              <label className="field-label" htmlFor="hb-email">{s.emailTitle} · {s.emailSub}</label>
              {mail === "done" ? (
                <p className="hb-done"><Check /> {s.quickDone}</p>
              ) : (
                <div className="hb-mail-row">
                  <input
                    id="hb-email"
                    className="field-input"
                    type="email"
                    autoComplete="email"
                    placeholder={s.quickPlaceholder}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (mail === "error") setMail("idle");
                    }}
                  />
                  <button type="submit" className="hb-mail-btn" disabled={mail === "sending"}>{s.quickSend}</button>
                </div>
              )}
              {mail !== "done" && <ConsentCheck lang={lang} id="hb-consent" checked={optIn} onChange={setOptIn} />}
              {mail === "error" && <p className="field-error" role="alert">{isEmail(email) ? s.error : s.invalidEmail}</p>}
            </form>
            <div className="hb-call">
              <span>{s.phoneTitle}: <a href={`tel:${PHONE_E164}`} onClick={() => track("Hero steps: call", true)}>{PHONE_DISPLAY}</a></span>
              {!touch && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(PHONE_E164);
                    } catch {}
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2000);
                  }}
                >
                  {copied ? s.copied : s.copy}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
