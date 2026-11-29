import type { WebdevLang } from "./webdevCopy";

type Text = Record<WebdevLang, string>;

export const guidePath = (lang: WebdevLang) => (lang === "en" ? "/webdev/en/website-cost/" : "/webdev/cat-costa-un-site/");

export const webdevGuide = {
  title: { ro: "Cât costă un site în Cluj-Napoca", en: "How much a website costs in Cluj-Napoca" } as Text,
  metaTitle: {
    ro: "Cât costă un site în Cluj-Napoca | Radu Circei",
    en: "How much a website costs in Cluj-Napoca | Radu Circei"
  } as Text,
  description: {
    ro: "Prețuri reale pentru un site în Cluj-Napoca: €600 site de prezentare, de la €850 site complet. Ce schimbă prețul și ce plătești după lansare.",
    en: "Real prices for a website in Cluj-Napoca: €600 for a landing site, from €850 for a complete site. What changes the price and what you pay after launch."
  } as Text,
  display: { ro: ["Fără", "surprize."], en: ["No", "surprises."] },
  lead: {
    ro: "Un site de prezentare costă €600. Un site pe care îl editezi singur pornește de la €850. Mutările și proiectele mari primesc o ofertă după ce văd ce ai.",
    en: "A landing site costs €600. A site you edit yourself starts at €850. Migrations and larger projects get a quote once I see what you have."
  } as Text,
  link: { ro: "Cum se formează prețul", en: "How the price is set" } as Text,
  short: { ro: "Cât costă un site", en: "Website cost" } as Text,
  example: { ro: "Exemplu", en: "Example" } as Text,
  packagesTitle: { ro: "Pe scurt", en: "In short" } as Text,
  factorsTitle: { ro: "Ce schimbă prețul", en: "What changes the price" } as Text,
  factors: {
    ro: [
      "Cine face modificările. Dacă le fac eu, ajunge un site de prezentare. Dacă vrei să schimbi singur texte și imagini, e nevoie de un panou de editare, adică de un site complet.",
      "Câte pagini și secțiuni are site-ul.",
      "Ce face site-ul în plus: rezervări, newsletter, galerii, formulare de cerere sau clipuri preluate din YouTube ori Vimeo.",
      "Dacă ai deja un site. La mutare fac copie la tot, păstrez adresele paginilor ca să nu pierzi locul din Google, iar mailul merge în continuare."
    ],
    en: [
      "Who makes the changes. If I do, a landing site is enough. If you want to change text and images yourself, you need an edit panel, which means a complete site.",
      "How many pages and sections the site has.",
      "What else the site does: bookings, a newsletter, galleries, enquiry forms, or clips pulled from YouTube or Vimeo.",
      "Whether you already have a site. When I move one, I back everything up, keep the page addresses so you don't lose your place in Google, and your mail keeps working."
    ]
  },
  afterTitle: { ro: "După lansare", en: "After launch" } as Text,
  after: {
    ro: [
      ["Domeniu", "cam €10–15 pe an, în contul tău"],
      ["Hosting", "pentru site-urile simple poate porni de la €0"],
      ["Întreținere", "opțională: verificări și modificări mici"]
    ],
    en: [
      ["Domain", "about €10–15 a year, in your account"],
      ["Hosting", "can start from €0 for simple sites"],
      ["Upkeep", "optional: checks and small changes"]
    ]
  },
  alwaysTitle: { ro: "La orice preț", en: "At any price" } as Text,
  always: {
    ro: [
      "Design făcut pentru afacerea ta, pe orice ecran.",
      "Vezi site-ul pe un link privat înainte de lansare.",
      "Lansare în cam 3 săptămâni.",
      "Codul și domeniul rămân ale tale.",
      "Lucrezi direct cu mine, fără agenție."
    ],
    en: [
      "A design made for your business, on any screen.",
      "You see the site on a private link before launch.",
      "Launch in about 3 weeks.",
      "The code and domain stay yours.",
      "You work with me directly, no agency."
    ]
  },
  quoteTitle: { ro: "Prețul exact", en: "The exact price" } as Text,
  quoteBody: {
    ro: "Spune-mi ce faci și ce vrei de la site. Revin cu un preț fix și ce include, înainte să începem.",
    en: "Tell me what you do and what you want from the site. I come back with a fixed price and what it includes, before we start."
  } as Text,
  whatsapp: { ro: "Scrie pe WhatsApp", en: "Message on WhatsApp" } as Text
};
