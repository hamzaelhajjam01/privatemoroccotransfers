import Link from "next/link";
import GuidePost, { type GuideFaq } from "@/components/GuidePost";

/**
 * Facts checked on 2026-12-24 against the UK government travel advice for Morocco
 * (page updated 19 August 2026) and the US State Department advisory (Level 2,
 * issued 4 September 2026). Re-check both before changing the date on this guide.
 */
const FCDO = "https://www.gov.uk/foreign-travel-advice/morocco";
const STATE = "https://travel.state.gov/en/international-travel/travel-advisories/morocco.html";
const cell = { padding: "12px 8px" } as const;

export const title = "Is Morocco Safe to Visit? What Travellers Should Know | Private Morocco Transfers";
export const description = "Is Morocco safe for tourists? What official travel advice says, the scams to expect, tips for women and families, road and taxi safety, and emergency numbers.";

export const faqs: GuideFaq[] = [
  {
    q: "Is Morocco safe for tourists right now?",
    a: "Millions of people visit Morocco every year, and most trips pass without serious problems. The most common trouble is petty theft and scams in busy areas. Official advice also warns of a terrorism risk: the US rates Morocco Level 2, \"exercise increased caution\", as of September 2026. Check your own government's advice before you travel, because it can change.",
  },
  {
    q: "Is Marrakech safe at night?",
    a: "The main squares and streets stay busy late into the evening. UK advice is to avoid quiet areas after dark, which in Marrakech means the empty lanes of the medina. Ask your riad for the best route back, or have someone meet you at the nearest gate.",
  },
  {
    q: "Is Morocco safe for women travelling alone?",
    a: "Many women travel alone in Morocco, but unwanted attention and comments are common, especially in big cities. UK advice suggests loose clothing that covers arms, legs and chest. Arriving by day, staying somewhere with good reviews and booking your first transfer ahead all help.",
  },
  {
    q: "Is it safe to drive in Morocco?",
    a: "Motorways are good, but road accidents are frequent. The main risks are night driving, mountain roads in bad weather, and people, animals or slow vehicles on the road. Drive by day, take your time, and don't drink any alcohol before driving.",
  },
  {
    q: "What are the emergency numbers in Morocco?",
    a: "Police: 190. Ambulance and fire: 150. Gendarmerie, who cover roads and rural areas: 177. Save them in your phone along with your hotel's number and your travel insurer's.",
  },
  {
    q: "What scams should I watch for in Morocco?",
    a: "The usual ones are unofficial guides who offer to show you the way and then ask for money, people who say your street or riad is closed, taxi drivers who say the meter is broken, and goods swapped for cheaper ones. A polite \"no, thank you\" while you keep walking is normally enough.",
  },
];

export default function Content() {
  return (
    <GuidePost
      category="Morocco Tips"
      h1="Is Morocco Safe to Visit? What Travellers Should Know"
      date="2026-12-24"
      readTime="7 min read"
      image="/img/cities/marrakech.jpg"
      imageAlt="The Koutoubia minaret in Marrakech, seen above the trees of its gardens on a clear day"
      faqs={faqs}
      cta={{
        title: "Want your arrival arranged before you land?",
        sub: "A driver with your name in arrivals, one fixed price, and their name and plate number sent the evening before.",
        routeHref: "/airport-transfers",
        routeLabel: "See Airport Transfers",
        wa: "Hello! I read your guide on safety in Morocco and I'd like to book an airport transfer.",
      }}
      related={[
        { href: "/blog/taxi-in-marrakech", img: "/img/cities/grand-taxi.jpg", tag: "Morocco Tips", title: "Taxis in Marrakech: Fair Prices, Meters and Uber", excerpt: "What a ride should cost and how to avoid overpaying.", date: "2026-12-24" },
        { href: "/blog/rent-a-car-in-morocco", img: "/img/cities/tizi-ntichka.jpg", tag: "Morocco Tips", title: "Rent a Car in Morocco or Hire a Driver?", excerpt: "Driving rules, road safety and real costs.", date: "2026-12-05" },
        { href: "/blog/getting-around-morocco", img: "/img/cities/al-boraq.jpg", tag: "Morocco Tips", title: "Transportation in Morocco: How to Get Around", excerpt: "Trains, buses, taxis and private drivers compared.", date: "2026-11-06" },
      ]}
    >
      <p>
        {"It's one of the first questions people ask before booking, and it deserves a straight answer. We run private transfers in Morocco, so we have an interest in you coming. That's why this guide relies on official travel advice, with links so you can check it yourself."}
      </p>
      <p>
        <strong>{"In short: "}</strong>
        {"most visits to Morocco are trouble-free, and the problem you are most likely to meet is a pickpocket or a scam, not violence. There are real risks to know about, including terrorism, which governments ask travellers to take seriously, and road accidents. Read your government's advice, take out travel insurance and use the same care you would in any big, busy city."}
      </p>

      <h2>{"What official travel advice says"}</h2>
      <p>{"This is what two governments said when we checked on 24 December 2026:"}</p>
      <ul>
        <li>
          <strong>{"United States: "}</strong>
          <a href={STATE} target="_blank" rel="noopener">{"Level 2, exercise increased caution"}</a>
          {", because of terrorism. Level 2 is the second of four levels."}
        </li>
        <li>
          <strong>{"United Kingdom: "}</strong>
          <a href={FCDO} target="_blank" rel="noopener">{"the UK travel advice"}</a>
          {" says terrorists are likely to try to carry out attacks in Morocco and that the authorities regularly break up cells. It asks travellers to stay aware in crowded and tourist places. It also describes petty crime as common in tourist areas, and violent crime as occasional."}
        </li>
      </ul>
      <p>
        {"Advice changes, so read the current version shortly before you leave. It can also affect your insurance."}
      </p>

      <h2>{"The risks, from most to least likely"}</h2>
      <div style={{ overflowX: "auto", margin: "24px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--gold)", textAlign: "left" }}>
              <th style={cell}>{"Risk"}</th>
              <th style={cell}>{"Where"}</th>
              <th style={cell}>{"What helps"}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Overcharging and small scams"}</td>
              <td style={cell}>{"Taxis, souks, medinas, airports"}</td>
              <td style={cell}>{"Agree the price before you start"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Pickpockets and bag snatching"}</td>
              <td style={cell}>{"Medinas, beaches, busy squares"}</td>
              <td style={cell}>{"Closed bag, worn on the side away from the road"}</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--rule)" }}>
              <td style={cell}>{"Road accidents"}</td>
              <td style={cell}>{"Mountain roads, night driving, city traffic"}</td>
              <td style={cell}>{"Travel by day, wear a seatbelt, don't rush"}</td>
            </tr>
            <tr>
              <td style={cell}>{"Violent crime or a terrorist attack"}</td>
              <td style={cell}>{"Violent crime: occasional, in big cities and on beaches. Attacks: any crowded place"}</td>
              <td style={cell}>{"Avoid quiet areas after dark and follow local news"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{"The order is our own judgement, based on official advice. It isn't a crime statistic."}</p>

      <h2>{"Common scams and how to handle them"}</h2>
      <ul>
        <li>{"\"The road is closed\" or \"your riad has moved\": usually someone hoping to guide you for a fee. Follow your map or phone your riad."}</li>
        <li>{"Unofficial guides: a licensed guide carries an official badge. Book one through your riad or the tourist office."}</li>
        <li>{"The broken meter: agree a price before you get in, or take the next taxi."}</li>
        <li>{"Swapped goods: watch your purchase being wrapped, above all carpets, leather and spices."}</li>
        <li>{"The shop you didn't ask for: some drivers and guides earn commission from shops. Say clearly at the start that you don't want to stop."}</li>
      </ul>
      <p>
        {"Taxis are where most visitors first feel unsure, so we wrote a separate "}
        <Link href="/blog/taxi-in-marrakech">{"guide to taxis in Marrakech"}</Link>
        {" with fair prices."}
      </p>

      <h2>{"Women travelling alone"}</h2>
      <p>
        {"Plenty of women travel around Morocco alone and enjoy it. You should still expect some comments and persistent attention, mostly in larger cities. What usually helps:"}
      </p>
      <ul>
        <li>{"Wear loose clothes that cover your shoulders, chest and legs, especially outside resorts."}</li>
        <li>{"Ignore comments and keep walking. If someone follows you, go into a shop, café or hotel."}</li>
        <li>{"Try to arrive by day. If you land late, arrange your ride before you fly."}</li>
        <li>{"Choose a riad close to a gate or a main street, so the last walk is short."}</li>
      </ul>

      <h2>{"Families with children"}</h2>
      <p>
        {"Moroccans are generally warm with children, and families travel here easily. The practical points matter most: many taxis have no child seats and sometimes no working rear seatbelts, medina lanes are shared with motorbikes, and summer heat is strong. Ask for child seats when you book any transfer. Ours are free, as many as you need."}
      </p>

      <h2>{"Laws that surprise visitors"}</h2>
      <ul>
        <li>{"Same-sex relations are illegal, and showing affection in public can lead to prosecution. LGBT+ travellers should read the official advice before going."}</li>
        <li>{"All drugs are illegal, including cannabis, with prison sentences and heavy fines."}</li>
        <li>{"Alcohol is only legal in licensed places, never in the street."}</li>
        <li>{"Don't photograph police, military or government sites, and ask people before taking their picture."}</li>
        <li>
          {"During Ramadan, avoid eating, drinking or smoking in public in the daytime. The next one starts in February 2027. See the dates in our "}
          <Link href="/blog/best-time-to-visit-morocco">{"guide to the best time to visit"}</Link>
          {"."}
        </li>
      </ul>

      <h2>{"Roads and transport"}</h2>
      <p>
        {"Trains and the main coach companies are a sensible choice between big cities. If you drive yourself, avoid the night and check the weather before crossing the Atlas. Police checks are routine: slow down, be polite and keep your papers ready."}
      </p>
      <p>
        {"UK advice also warns that some cars booked through ride-hailing apps may be unlicensed and not insured to carry passengers. Whoever you book with, ask for the driver's name and the plate number beforehand, and check them before you get in. Compare the options in our "}
        <Link href="/blog/getting-around-morocco">{"guide to getting around Morocco"}</Link>
        {"."}
      </p>

      <h2>{"Before you go: a short checklist"}</h2>
      <ol>
        <li>{"Read your government's travel advice and buy travel insurance that covers your plans."}</li>
        <li>{"Save the emergency numbers: police 190, ambulance and fire 150, gendarmerie 177."}</li>
        <li>{"Keep a photo of your passport on your phone and leave the original in your room safe when you can."}</li>
        <li>{"Carry only the cash you need for the day."}</li>
        <li>{"Arrange your first ride from the airport, so you don't have to negotiate when you are tired."}</li>
      </ol>

      <h2>{"How we can help"}</h2>
      <p>
        {"We can't make a whole country risk-free, but we can take care of the road. You travel in a private car with a licensed driver, you receive their name, photo and plate number the evening before, and our "}
        <Link href="/private-driver">{"private drivers in Morocco"}</Link>
        {" never stop at a shop you didn't ask for. If one does, the ride is free."}
      </p>
    </GuidePost>
  );
}
