import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Cookie Policy | Private Morocco Transfers" },
  description: "How Private Morocco Transfers uses cookies on this website.",
  alternates: {
    canonical: `${SITE_URL}/cookie`,
  },
};

const COOKIES = [
  { name: "_ga", service: "Google Analytics", use: "tells visitors apart so visits can be counted.", kept: "2 years" },
  { name: "_ga_ followed by a code", service: "Google Analytics", use: "keep track of your current visit.", kept: "2 years" },
  { name: "_gcl_au", service: "Google Ads", use: "measures how well our ads work.", kept: "90 days" },
  { name: "_gcl_aw, _gcl_gb, _gcl_ag", service: "Google Ads", use: "remember that you clicked one of our ads. Only set if you came from an ad.", kept: "90 days" },
  { name: "__oppref", service: "OpenAI, ChatGPT Ads", use: "remembers that you clicked one of our ads in ChatGPT. Only set if you came from one.", kept: "30 days" },
  { name: "__obref", service: "OpenAI, ChatGPT Ads", use: "helps count enquiries from our ChatGPT ads. Only set if you came from one.", kept: "1 year" },
  { name: "_gcl_ls", service: "Google Ads", use: "a copy of the ad click information, saved in your browser's storage instead of a cookie.", kept: "90 days" },
];

export default function CookiePage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">
              {"Home"}
            </Link>
            <span className="breadcrumb-sep">
              {"/"}
            </span>
            <span>
              {"Cookie Policy"}
            </span>
          </div>
          <h1 className="heading-xl mt-24" style={{ color: "var(--white)" }}>
            {"Cookie Policy"}
          </h1>
          <p className="hero-sub">
            {"How we use cookies on this website."}
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: "720px" }}>
            <h2>
              {"What Are Cookies"}
            </h2>
            <p>
              {"Cookies are small text files stored in your browser when you visit a website. They help the site remember your preferences and improve your experience."}
            </p>
            <h2>
              {"Cookies We Use"}
            </h2>
            <p>
              {"We use Google Analytics to count visits and see which pages people use, and Google Ads to measure whether our ads lead to enquiries and to show relevant ads. If you came from one of our ads in ChatGPT, OpenAI's tag also measures whether you contact us. These cookies are set by Google's and OpenAI's tags on our website:"}
            </p>
            <ul style={{ listStyle: "disc", paddingInlineStart: "20px" }}>
              {COOKIES.map((c) => (
                <li key={c.name}>
                  <strong>{c.name}</strong>{` (${c.service}): ${c.use} Kept for up to ${c.kept}.`}
                </li>
              ))}
            </ul>
            <p>
              {"On visits from a ChatGPT ad, OpenAI's tag may also read contact details you type into our forms, such as your email or phone number, turn them into a scrambled code (a hash) in your browser and send that code to OpenAI to match your enquiry to the ad."}
            </p>
            <p>
              {"If you accept, Google may also set or read cookies on its own domains, such as doubleclick.net and google.com. "}
              <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>
                {"How Google uses cookies"}
              </a>
            </p>
            <h2>
              {"What We Save in Your Browser"}
            </h2>
            <p>
              {"We also save a few things in your browser's own storage so the website works: your cookie choice, the currency you picked, whether you closed the offer bar and, if you ask for a quote by email, your contact details so you don't have to type them again. If you arrive from a Google ad and have not declined, we note that until you close the tab, so we can add a booking reference to your message."}
            </p>
            <h2>
              {"Your Choice"}
            </h2>
            <p>
              {"In the EU/EEA, the UK and Switzerland, Google and OpenAI cookies stay off until you accept them. In other countries they are on until you decline. If you decline, we delete the Google cookies listed above from this website. Google then only receives basic signals without cookies, for example that a page was opened."}
            </p>
            <p>
              {"You can change your choice at any time with the button below, or with the \"Cookie settings\" link at the bottom of every page. You can also delete or block cookies in your browser settings."}
            </p>
            <p>
              <button type="button" className="btn btn-black no-ring" data-cookie-settings="">
                {"Cookie settings"}
              </button>
            </p>
            <h2>
              {"Changes to This Policy"}
            </h2>
            <p>
              {"We may update this cookie policy from time to time. The current version is always available on this page."}
            </p>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2 className="heading-xl">
            {"Questions?"}
          </h2>
          <p>
            {"Contact us on WhatsApp — we reply in minutes."}
          </p>
          <div className="cta-buttons">
            <button className="btn btn-gold btn-lg" data-wa="Hello, I have a question about your policies.">
              {"Ask on WhatsApp"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
