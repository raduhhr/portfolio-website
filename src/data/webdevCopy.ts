export type WebdevLang = "ro" | "en";

export const webdevHome = {
  nav: {
    work: { ro: "Clienți", en: "Clients" },
    cases: { ro: "Studii de caz", en: "Case studies" },
    pricing: { ro: "Prețuri", en: "Pricing" },
    process: { ro: "Cum lucrăm", en: "How we work" },
    about: { ro: "Despre", en: "About" },
    contact: { ro: "Contact", en: "Contact" },
    cta: { ro: "Cere o ofertă", en: "Get a quote" }
  },
  hero: {
    label: { ro: "Creare site-uri pentru afaceri mici în Cluj-Napoca", en: "Websites for small businesses in Cluj-Napoca" },
    promise: { ro: "Un site al tău, de la prima idee până la lansare.", en: "A website of your own, from the first idea to launch." },
    window: { ro: "site-ul-tau.ro", en: "your-site.com" },
    spec: {
      ro: [["Design", "făcut pentru tine"], ["Mobil", "inclus"], ["Cod și domeniu", "rămân ale tale"], ["Lansare", "cam 3 săptămâni"], ["Preț", "de la €600"]],
      en: [["Design", "made for you"], ["Mobile", "included"], ["Code & domain", "stay yours"], ["Launch", "about 3 weeks"], ["Price", "from €600"]]
    },
    rail: { ro: "Ai o idee? Hai să-i facem loc pe internet.", en: "Have an idea? Let’s give it a home on the web." },
    railClose: { ro: "Închide nota", en: "Dismiss note" },
    title: {
      ro: "Afacerea ta.\nSite-ul tău.",
      en: "Your business.\nYour website."
    },
    quote: { ro: "Cere o ofertă", en: "Get a quote" },
    clients: { ro: "Vezi clienții", en: "See the clients" },
  },
  work: {
    case: { ro: "Vezi studiul de caz", en: "Read the case study" },
    quoteBy: { ro: "Alin Rusu, editor video", en: "Alin Rusu, video editor" },
    ownTitle: { ro: "Proiecte proprii", en: "My own projects" },
    ownBody: {
      ro: "Lucruri făcute pentru mine, pe același fel de site-uri.",
      en: "Things I built for myself, on the same kind of sites."
    }
  },
  pricing: {
    title: { ro: "Cât costă", en: "What it costs" },
    body: {
      ro: "Un site mic are preț fix. Orice e mai mare primește întâi o ofertă clară.",
      en: "A small site has a fixed price. Anything bigger gets a clear quote first."
    },
    example: { ro: "Exemplu", en: "Example" },
    afterTitle: { ro: "După lansare", en: "After launch" },
    afterBody: {
      ro: "Verificări și modificări mici. Domeniul e separat, cam €10–15 pe an.",
      en: "Checks and small changes. The domain is extra, about €10–15 a year."
    }
  },
  process: {
    title: { ro: "Cum lucrăm", en: "How we work" }
  },
  about: {
    title: { ro: "Lucrezi direct cu mine.", en: "You work with me directly." },
    p1: {
      ro: "Sunt în Cluj-Napoca și lucrez fără agenție. Cine îți răspunde e cel care îți face site-ul.",
      en: "I’m based in Cluj-Napoca and work without an agency. The person who answers is the one building your site."
    },
    p2: {
      ro: "Mă ocup și de domeniu, mail și copii de siguranță.",
      en: "I also handle the domain, mail, and backups."
    },
    devops: { ro: "Lucrările mele tehnice", en: "My technical work" }
  },
  contact: {
    title: { ro: "Hai să construim.", en: "Let’s build it." },
    whatsapp: { ro: "Scrie-mi pe WhatsApp", en: "Message me on WhatsApp" },
    body: {
      ro: "Spune-mi ce faci și ce vrei de la site. Revin cu un preț clar.",
      en: "Tell me what you do and what the site should do. I'll reply with a clear price."
    },
    form: {
      name: { ro: "Nume", en: "Name" },
      namePlaceholder: { ro: "Numele tău", en: "Your name" },
      email: { ro: "Email", en: "Email" },
      emailPlaceholder: { ro: "tu@exemplu.ro", en: "you@example.com" },
      message: { ro: "Mesaj", en: "Message" },
      messagePlaceholder: { ro: "Ce site vrei? Câteva propoziții sunt suficiente.", en: "What should we build? A few sentences are enough." },
      turnstile: { ro: "Verificare de securitate", en: "Security check" },
      send: { ro: "Trimite mesajul", en: "Send message" },
      note: { ro: "Mesajul ajunge direct la mine. Fără newsletter sau spam.", en: "The message goes straight to me. No newsletter or spam." },
      fallback: { ro: "Dacă verificarea nu se încarcă, scrie-mi direct: ", en: "If the security check does not load, write directly: " },
      successTitle: { ro: "Mesaj trimis!", en: "Message sent!" },
      successBody: { ro: "Mulțumesc, revin în cel mult o zi.", en: "Thanks, I'll get back to you within a day." }
    }
  },
  footer: {
    rights: { ro: "Toate drepturile rezervate", en: "All rights reserved" },
    photo: { ro: "Foto", en: "Photo" },
    devops: { ro: "DevOps", en: "DevOps" },
    google: { ro: "Recenzii Google", en: "Google reviews" },
    whatsapp: { ro: "WhatsApp", en: "WhatsApp" },
    more: { ro: "Alte proiecte", en: "More of my work" }
  }
} satisfies Record<string, unknown>;

export const webdevClients = {
  dreamSails: {
    name: "Dream Sails",
    tier: "migration",
    trade: { ro: "Vacanțe pe mare", en: "Sailing holidays" },
    statement: {
      ro: "De pe WordPress pe un site pe care echipa îl editează singură.",
      en: "Off WordPress, onto a site the team edits itself."
    },
    changes: {
      ro: [
        "Vacanțe, prețuri și galerii, editate dintr-un panou.",
        "Rezervările vin direct din site.",
        "Mailul și adresele paginilor au rămas la fel."
      ],
      en: [
        "Trips, prices, and galleries, edited from one panel.",
        "Booking requests come straight from the site.",
        "Mail and page addresses stayed the same."
      ]
    },
    gallery: [
      { src: "/webdev/client-dream-sails-20261128-1.webp", alt: { ro: "Pagina principală Dream Sails.", en: "Dream Sails homepage." } },
      { src: "/webdev/client-dream-sails-20261128-2.webp", alt: { ro: "Pagina vacanței în Insulele Ciclade, cu date, preț și rezervare.", en: "Cyclades trip page, with dates, price, and booking." } },
      { src: "/webdev/client-dream-sails-20261128-3.webp", alt: { ro: "Pagina cu ambarcațiunile Dream Sails: velier sau catamaran.", en: "Dream Sails boats page: sailboat or catamaran." } },
      { src: "/webdev/client-dream-sails-20261128-4.webp", alt: { ro: "Pagina de contact Dream Sails, cu formularul din site.", en: "Dream Sails contact page, with the on-site form." } }
    ],
    casePath: { ro: "/webdev/studii-de-caz/dream-sails/", en: "/webdev/en/case-studies/dream-sails/" },
    host: "dreamsails.ro",
    href: "https://dreamsails.ro/"
  },
  alin: {
    name: "Alin Rusu",
    tier: "landing",
    trade: { ro: "Editor video", en: "Video editor" },
    statement: {
      ro: "Un portofoliu care se actualizează singur din YouTube.",
      en: "A portfolio that updates itself from YouTube."
    },
    quote: {
      ro: "S-a mișcat rapid, a ținut cont de toate dorințele mele și a livrat exact ce mi-am dorit.",
      en: "He moved fast, took all my wishes into account, and delivered exactly what I wanted."
    },
    gallery: [
      { src: "/webdev/client-alin-rusu-20261128-1.webp", alt: { ro: "Pagina principală a portofoliului Alin Rusu.", en: "Alin Rusu portfolio homepage." } },
      { src: "/webdev/client-alin-rusu-20261128-2.webp", alt: { ro: "Pagina cu lucrări long form a lui Alin Rusu.", en: "Alin Rusu long-form work page." } },
      { src: "/webdev/client-alin-rusu-20261128-3.webp", alt: { ro: "Pagina cu lucrări short form a lui Alin Rusu.", en: "Alin Rusu short-form work page." } },
      { src: "/webdev/client-alin-rusu-20261128-4.webp", alt: { ro: "Pagina cu lucrări assistant editor a lui Alin Rusu.", en: "Alin Rusu assistant editor work page." } }
    ],
    casePath: { ro: "/webdev/studii-de-caz/alin-rusu/", en: "/webdev/en/case-studies/alin-rusu/" },
    host: "alinrusu.xyz",
    href: "https://www.alinrusu.xyz/"
  },
  showForEveryone: {
    name: "Show For Everyone",
    tier: "complete",
    trade: { ro: "Spectacole și proiecte comunitare", en: "Performances and community projects" },
    statement: {
      ro: "De pe Squarespace pe un site propriu, pentru spectacolele lui Stefan Florescu.",
      en: "Off Squarespace, onto a site of its own for Stefan Florescu’s shows."
    },
    body: {
      ro: "Galerii, texte editabile și formulare de cerere.",
      en: "Galleries, editable text, and enquiry forms."
    },
    gallery: [
      { src: "/webdev/client-show-for-everyone-20261128-1.webp", alt: { ro: "Pagina principală Show For Everyone, cu Stefan Florescu.", en: "Show For Everyone homepage, featuring Stefan Florescu." } },
      { src: "/webdev/client-show-for-everyone-20261128-2.webp", alt: { ro: "Pagina spectacolului Show For Everyone.", en: "Show For Everyone performances page." } },
      { src: "/webdev/client-show-for-everyone-20261128-3.webp", alt: { ro: "Pagina proiectului comunitar Show For Everyone.", en: "Show For Everyone community project page." } },
      { src: "/webdev/client-show-for-everyone-20261128-4.webp", alt: { ro: "Formularul pentru rezervarea unui spectacol.", en: "The form for booking a performance." } }
    ],
    casePath: { ro: "/webdev/studii-de-caz/show-for-everyone/", en: "/webdev/en/case-studies/show-for-everyone/" },
    host: "showforeveryone.com",
    href: "https://showforeveryone.com/"
  }
} as const;

export const webdevOwnProjects = [
  {
    title: { ro: "Arhivă de fotografie", en: "Photography archive" },
    host: "raduhhr.xyz/photo",
    href: "https://raduhhr.xyz/photo/",
    imageSrc: "/webdev/photo-current.png",
    alt: { ro: "Arhiva foto.", en: "Photography archive." },
    desc: {
      ro: "Albumele se încarcă și se ordonează dintr-un panou propriu.",
      en: "Albums are uploaded and ordered from its own panel."
    }
  },
  {
    title: { ro: "Voturi în Parlament", en: "Votes in Parliament" },
    host: "vot-parlament.ro",
    href: "https://vot-parlament.ro/",
    imageSrc: "/webdev/vot-parlament.png",
    alt: { ro: "Pagina vot-parlament.ro.", en: "vot-parlament.ro homepage." },
    desc: {
      ro: "Peste 36.000 de voturi parlamentare din 2006, ușor de căutat și verificat.",
      en: "More than 36,000 parliamentary votes since 2006, easy to search and verify."
    }
  },
  {
    title: { ro: "Infrastructură proprie", en: "My own infrastructure" },
    host: "raduhhr.xyz/devops",
    href: "https://raduhhr.xyz/devops/",
    imageSrc: "/webdev/devops-hero-20261128.png",
    alt: { ro: "Pagina DevOps a lui Radu Circei.", en: "Radu Circei DevOps page." },
    desc: {
      ro: "Serverele pe care rulează site-urile mele, cu monitorizare și backup.",
      en: "The servers my sites run on, with monitoring and backups."
    }
  }
] as const;

export const webdevPackages = [
  {
    id: "landing",
    color: "green",
    example: { name: "Alin Rusu", href: "#alin-rusu" },
    short: { ro: "Site de prezentare", en: "Landing site" },
    name: { ro: "Site de prezentare", en: "Landing site" },
    use: { ro: "O pagină sau câteva. Modificările le fac eu.", en: "One page or a few. I make the changes." },
    amount: { ro: "€600", en: "€600" },
    local: { ro: "aproximativ 3.000 RON", en: "approximately 3,000 RON" },
    items: {
      ro: ["Design propriu, pe orice ecran", "Formular de contact", "Domeniu și lansare incluse"],
      en: ["Your own design, on any screen", "Contact form", "Domain and launch included"]
    }
  },
  {
    id: "complete",
    color: "ochre",
    example: { name: "Show For Everyone", href: "#show-for-everyone" },
    short: { ro: "Site complet", en: "Complete site" },
    name: { ro: "Site complet", en: "Complete site" },
    use: { ro: "Mai multe pagini. Modificările le faci tu.", en: "More pages. You make the changes." },
    from: { ro: "de la", en: "from" },
    amount: { ro: "€850", en: "€850" },
    local: { ro: "aproximativ 4.250 RON", en: "approximately 4,250 RON" },
    items: {
      ro: ["Tot ce are site-ul de prezentare", "Panou simplu de editare", "Îți arăt cum se folosește"],
      en: ["Everything in the landing site", "A simple edit panel", "I show you how it works"]
    }
  },
  {
    id: "migration",
    color: "blue",
    example: { name: "Dream Sails", href: "#dream-sails" },
    short: { ro: "Mutare", en: "Migration" },
    name: { ro: "Mutare sau proiect mare", en: "Migration or larger project" },
    use: { ro: "Mutarea unui site vechi, sau ceva făcut pe măsură.", en: "Moving an old site, or something custom." },
    amount: { ro: "După proiect", en: "By project" },
    local: { ro: "îți spun după ce văd proiectul", en: "quoted once I see it" },
    items: {
      ro: ["Copie de siguranță a site-ului vechi", "Adresele paginilor păstrate", "Mailul merge în continuare"],
      en: ["Backup of the old site", "Page addresses kept", "Mail keeps working"]
    }
  }
] as const;

export const webdevCare = [
  { price: { ro: "€10/lună", en: "€10/month" }, sub: { ro: "site de prezentare, sau €100/an", en: "landing site, or €100/year" } },
  { price: { ro: "€15-€30/lună", en: "€15–€30/month" }, sub: { ro: "site complet, sau €150-€300/an", en: "complete site, or €150–€300/year" } }
] as const;

export const webdevSteps = [
  {
    title: { ro: "Discutăm", en: "We talk" },
    body: { ro: "Îmi spui ce faci. Îți trimit prețul și ce include.", en: "You tell me what you do. I send the price and what it includes." }
  },
  {
    title: { ro: "Construiesc", en: "I build" },
    body: { ro: "Vezi site-ul pe un link privat, înainte de lansare.", en: "You see the site on a private link before launch." }
  },
  {
    title: { ro: "Finisăm", en: "We polish" },
    body: { ro: "Ajustăm textele, imaginile și detaliile.", en: "We adjust the text, images, and details." }
  },
  {
    title: { ro: "Lansăm", en: "We launch" },
    body: { ro: "Conectăm domeniul, publicăm site-ul și îți predau accesul.", en: "We connect the domain, publish, and hand over access." }
  }
] as const;
