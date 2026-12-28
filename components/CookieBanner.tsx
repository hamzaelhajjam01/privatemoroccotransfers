"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { LanguageCode } from "@/lib/i18n";
import {
  CONSENT_ACCEPTED,
  CONSENT_DECLINED,
  clearGoogleCookies,
  saveConsent,
  savedConsent,
  type ConsentChoice,
} from "@/lib/consent";
import { setOpenAiConsent } from "@/lib/openai-ads";

const COPY: Record<LanguageCode, { text: string; policy: string; decline: string; accept: string }> = {
  en: { text: "We use Google and OpenAI cookies to measure visits and our ads. You can decline them.", policy: "Read our cookie policy", decline: "Decline", accept: "Accept" },
  fr: { text: "Nous utilisons des cookies Google et OpenAI pour mesurer les visites et nos publicités. Vous pouvez les refuser.", policy: "Lire notre politique de cookies", decline: "Refuser", accept: "Accepter" },
  es: { text: "Usamos cookies de Google y OpenAI para medir las visitas y nuestros anuncios. Puede rechazarlas.", policy: "Leer nuestra política de cookies", decline: "Rechazar", accept: "Aceptar" },
  it: { text: "Usiamo i cookie di Google e OpenAI per misurare le visite e i nostri annunci. Può rifiutarli.", policy: "Leggi la nostra cookie policy", decline: "Rifiuta", accept: "Accetta" },
  de: { text: "Wir verwenden Cookies von Google und OpenAI, um Besuche und unsere Werbung zu messen. Sie können sie ablehnen.", policy: "Cookie-Richtlinie lesen", decline: "Ablehnen", accept: "Akzeptieren" },
  pt: { text: "Usamos cookies da Google e da OpenAI para medir as visitas e os nossos anúncios. Pode recusá-los.", policy: "Ler a nossa política de cookies", decline: "Recusar", accept: "Aceitar" },
  nl: { text: "We gebruiken cookies van Google en OpenAI om bezoeken en onze advertenties te meten. U kunt ze weigeren.", policy: "Lees ons cookiebeleid", decline: "Weigeren", accept: "Accepteren" },
  ar: { text: "نستخدم ملفات تعريف الارتباط من Google وOpenAI لقياس الزيارات وإعلاناتنا. يمكنك رفضها.", policy: "اقرأ سياسة ملفات تعريف الارتباط", decline: "رفض", accept: "قبول" },
};

/** Cookie banner. Any element with data-cookie-settings (footer, cookie policy page) opens it again. */
export default function CookieBanner({ lang }: { lang: LanguageCode }) {
  const [show, setShow] = useState(false);
  const banner = useRef<HTMLDivElement>(null);
  const reopened = useRef(false);

  useEffect(() => {
    const choice = savedConsent();
    setShow(!choice);
    // Declined before Google was told about it: remove the cookies that were left behind.
    if (choice === CONSENT_DECLINED) clearGoogleCookies();

    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.("[data-cookie-settings]")) return;
      reopened.current = true;
      setShow(true);
      banner.current?.focus();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Opened from "Cookie settings": move keyboard and screen-reader users to the banner.
  useEffect(() => {
    if (show && reopened.current) banner.current?.focus();
  }, [show]);

  function choose(value: ConsentChoice) {
    saveConsent(value);
    setOpenAiConsent(value === CONSENT_ACCEPTED);
    setShow(false);
  }

  if (!show) return null;
  const t = COPY[lang] || COPY.en;
  return (
    <div ref={banner} className="cookie-banner" role="region" aria-label="Cookies" tabIndex={-1} dir={lang === "ar" ? "rtl" : "ltr"} style={{ display: "flex" }}>
      <p>{t.text} <Link prefetch={false} href="/cookie">{t.policy}</Link></p>
      <div className="cookie-btns">
        <button type="button" className="btn btn-white" onClick={() => choose(CONSENT_DECLINED)}>{t.decline}</button>
        <button type="button" className="btn btn-white" onClick={() => choose(CONSENT_ACCEPTED)}>{t.accept}</button>
      </div>
    </div>
  );
}
