import type { LanguageCode } from "@/lib/i18n";
import Icon from "./Icon";

/**
 * "Why pay a few euros more" block: the No-Detour Guarantee plus a comparison table.
 * Compares categories (never named companies) and only lists things PMT actually promises.
 * English only for now; other languages render nothing until translated.
 */
type Mark = "yes" | "no" | "some";
type Row = { label: string; us: string; budget: [Mark, string]; taxi: [Mark, string]; shared: [Mark, string] };

const EN = {
  tag: "Why travellers choose us",
  title: "Not the cheapest. The one you don't have to worry about.",
  intro:
    "A few euros separate a transfer you think about all trip from one you forget the moment you sit down. Here is what your price pays for.",
  guaranteeTitle: "No-Detour Guarantee",
  guaranteeText:
    "Your driver goes where you asked, the way you asked. No shops, no carpet sellers, no “friend's place”. If he makes a stop you didn't ask for, your ride is free.",
  cols: ["Private Morocco Transfers", "Budget online transfers", "Airport taxi", "Grand taxi / bus"],
  rows: [
    { label: "Price for the whole group, not per person", us: "Per vehicle, fuel and tolls included", budget: ["yes", "Yes"], taxi: ["some", "Small car, 4 people max"], shared: ["no", "Per seat"] },
    { label: "No-Detour Guarantee (no shop stops)", us: "In writing, or the ride is free", budget: ["some", "Not guaranteed"], taxi: ["no", "Not guaranteed"], shared: ["no", "Not guaranteed"] },
    { label: "Driver waits at arrivals with your name", us: "Included", budget: ["yes", "Included"], taxi: ["no", "You find them"], shared: ["no", "From the station"] },
    { label: "Free waiting if your flight is late", us: "Unlimited, however long it takes", budget: ["some", "Often time-limited"], taxi: ["no", "No"], shared: ["no", "Leaves on schedule"] },
    { label: "Free child seats", us: "As many as you need", budget: ["some", "Varies"], taxi: ["no", "Rarely"], shared: ["no", "No"] },
    { label: "Everything in one price", us: "Driver, fuel, tolls, luggage, waiting and child seats. Nothing added on the day", budget: ["some", "Extras may apply"], taxi: ["no", "Negotiated, can change"], shared: ["some", "Big luggage often extra"] },
    { label: "Nothing to pay before the trip", us: "0 € deposit, pay the driver", budget: ["some", "Often prepaid by card"], taxi: ["yes", "Pay on the spot"], shared: ["yes", "Pay on the spot"] },
    { label: "A driver who speaks your language", us: "English, French, Spanish or Italian", budget: ["some", "Varies"], taxi: ["some", "Mostly Arabic and French"], shared: ["some", "Mostly Arabic and French"] },
    { label: "Licensed and insured", us: "Every driver and vehicle", budget: ["some", "Varies"], taxi: ["yes", "Yes"], shared: ["yes", "Yes"] },
    { label: "Private car, never shared", us: "Your group only", budget: ["yes", "Yes"], taxi: ["yes", "Yes"], shared: ["no", "Shared with strangers"] },
  ] as Row[],
  note: "Comparison of typical services in each category, not of any named company.",
};

function Cell({ mark, text }: { mark: Mark; text: string }) {
  return (
    <span className={`cmp-cell cmp-${mark}`}>
      <span className="cmp-mark" aria-hidden="true">{mark === "yes" ? "✓" : mark === "no" ? "✕" : "~"}</span>
      {text}
    </span>
  );
}

export default function CompareTable({ lang = "en" }: { lang?: LanguageCode }) {
  if (lang !== "en") return null;
  const t = EN;
  return (
    <section className="section cmp-section" style={{ borderTop: "1px solid var(--rule)" }}>
      <div className="container">
        <span className="section-label">{t.tag}</span>
        <h2 className="heading-lg cmp-title">{t.title}</h2>
        <p className="cmp-intro">{t.intro}</p>

        <div className="cmp-guarantee">
          <span className="cmp-guarantee-ico" aria-hidden="true"><Icon name="shield-check" size={26} /></span>
          <div>
            <h3>{t.guaranteeTitle}</h3>
            <p>{t.guaranteeText}</p>
          </div>
        </div>

        <div className="cmp-scroll">
          <table className="cmp-table">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">What you get</span></th>
                <th scope="col" className="cmp-us-col">{t.cols[0]}</th>
                <th scope="col">{t.cols[1]}</th>
                <th scope="col">{t.cols[2]}</th>
                <th scope="col">{t.cols[3]}</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td className="cmp-us-col" data-col={t.cols[0]}><Cell mark="yes" text={r.us} /></td>
                  <td data-col={t.cols[1]}><Cell mark={r.budget[0]} text={r.budget[1]} /></td>
                  <td data-col={t.cols[2]}><Cell mark={r.taxi[0]} text={r.taxi[1]} /></td>
                  <td data-col={t.cols[3]}><Cell mark={r.shared[0]} text={r.shared[1]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="cmp-note">{t.note}</p>
      </div>
    </section>
  );
}
