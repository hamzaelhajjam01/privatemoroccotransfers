"use client";

/**
 * Optional "send me travel tips and offers" checkbox shown under every email field.
 * Unticked by default (GDPR: consent must be an active choice). When ticked, the lead is
 * sent with marketingConsent: true and this exact text, and /api/leads adds the address
 * to the Resend audience. Same wording as the Trip Finder.
 *
 * Works two ways:
 * - React forms pass `checked` + `onChange`.
 * - Plain forms read it from the DOM: input[name="marketingConsent"] (see SiteScripts).
 */
export const CONSENT_TEXT: Record<string, string> = {
  en: "Yes, send me travel tips and special offers from Private Morocco Transfers. I can unsubscribe at any time.",
  fr: "Oui, envoyez-moi des conseils de voyage et offres spéciales de Private Morocco Transfers. Désabonnement à tout moment.",
  es: "Sí, enviadme consejos y promociones exclusivas de Private Morocco Transfers. Puedo cancelar en cualquier momento.",
  it: "Sì, inviatemi consigli di viaggio e offerte speciali da Private Morocco Transfers. Posso cancellarmi in ogni momento.",
  de: "Ja, senden Sie mir Reisetipps und exklusive Angebote von Private Morocco Transfers. Jederzeit abbestellbar.",
  ar: "نعم، أوافق على تلقي نصائح السفر والعروض الخاصة من Private Morocco Transfers. يمكنني إلغاء الاشتراك في أي وقت.",
  pt: "Sim, enviem-me dicas de viagem e ofertas da Private Morocco Transfers. Posso cancelar a qualquer momento.",
  nl: "Ja, stuur mij reistips en aanbiedingen van Private Morocco Transfers. Uitschrijven kan op elk moment.",
};

export const consentText = (lang: string) => CONSENT_TEXT[lang] || CONSENT_TEXT.en;

type Props = {
  lang: string;
  id?: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  dark?: boolean;
};

export default function ConsentCheck({ lang, id, checked, onChange, dark }: Props) {
  const controlled = typeof checked === "boolean";
  return (
    <label className={`consent-chk${dark ? " dark" : ""}`} htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        name="marketingConsent"
        value="yes"
        data-consent-text={consentText(lang)}
        {...(controlled ? { checked, onChange: (e) => onChange?.(e.target.checked) } : {})}
      />
      <span className="consent-box" aria-hidden="true" />
      <span className="consent-txt">{consentText(lang)}</span>
    </label>
  );
}
