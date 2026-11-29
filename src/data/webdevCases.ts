import { webdevClients, type WebdevLang } from "./webdevCopy";

type Text = Record<WebdevLang, string>;
type List = Record<WebdevLang, readonly string[]>;
type Client = (typeof webdevClients)[keyof typeof webdevClients];

export interface WebdevCase {
  slug: string;
  client: Client;
  title: Text;
  description: Text;
  stack: string[];
  facts: { term: Text; value: Text }[];
  review?: { text: Text; by: Text };
  built: List;
  flow: { title: Text; note?: Text; steps: List };
  diagram?: { light: Text; dark: Text; width: number; height: number; body: Text; alt: Text };
  handover?: { title: Text; items: List; images?: CaseImage[] };
  shots: { src: string; alt: Text; caption: Text }[];
}

interface CaseImage {
  src: string;
  width: number;
  height: number;
  alt: Text;
  caption: Text;
}

const { alin, showForEveryone, dreamSails } = webdevClients;

const shotsFrom = (client: Client, captions: Text[]) =>
  captions.map((caption, index) => ({ src: client.gallery[index + 1].src, alt: client.gallery[index + 1].alt, caption }));

export const webdevCaseCopy = {
  label: { ro: "Studiu de caz", en: "Case study" },
  indexTitle: { ro: "Studii de caz", en: "Case studies" },
  indexBody: {
    ro: "Trei clienți, trei feluri de site. Ce aveau, ce am schimbat și ce folosesc acum.",
    en: "Three clients, three kinds of site. What they had, what changed, and what they use now."
  },
  built: { ro: "Ce am construit", en: "What I built" },
  stack: { ro: "Făcut cu", en: "Built with" },
  diagram: { ro: "Cum e legat totul", en: "How it fits together" },
  diagramCaption: { ro: "Schema tehnică. Apasă pe ea ca s-o vezi mare.", en: "The technical diagram. Tap it to see it full size." },
  live: { ro: "Vezi site-ul", en: "Visit the site" },
  similar: { ro: "Vreau ceva similar", en: "I want something similar" },
  next: { ro: "Următorul", en: "Next" },
  all: { ro: "Toate studiile", en: "All case studies" },
  read: { ro: "Citește", en: "Read" }
} as const;

export const webdevCases: WebdevCase[] = [
  {
    slug: "alin-rusu",
    client: alin,
    title: { ro: "Alin Rusu: portofoliu video din YouTube", en: "Alin Rusu: a video portfolio fed by YouTube" },
    description: {
      ro: "Portofoliul unui editor video, care se actualizează singur din playlisturile de YouTube.",
      en: "A video editor's portfolio that updates itself from YouTube playlists."
    },
    stack: ["Astro", "YouTube", "Cloudflare"],
    facts: [
      { term: { ro: "Nevoia", en: "The need" }, value: { ro: "Un portofoliu care nu rămâne în urmă cu lucrările noi.", en: "A portfolio that keeps up with new work." } },
      { term: { ro: "Soluția", en: "The fix" }, value: { ro: "Site-ul citește playlisturile de YouTube. Un clip nou apare singur.", en: "The site reads the YouTube playlists. A new clip shows up on its own." } },
      { term: { ro: "Acum", en: "Now" }, value: { ro: "Fără panou de administrare și fără alt cont de ținut minte.", en: "No admin panel and no extra account to remember." } }
    ],
    built: {
      ro: [
        "Pagini separate pentru long form, short form și assistant editor, fiecare cu playlistul ei.",
        "Pagina de assistant editor arată vizualizările din YouTube, adunate pe toate clipurile.",
        "Formular de contact cu protecție anti-spam și o limită de trimiteri. Mesajele ajung direct la Alin.",
        "Clipurile se încarcă din YouTube abia la click, ca paginile să rămână rapide.",
        "Design întunecat, pe măsura clipurilor, care merge la fel pe telefon."
      ],
      en: [
        "Separate pages for long form, short form, and assistant editor work, each with its own playlist.",
        "The assistant editor page shows YouTube views, added up across all clips.",
        "A contact form with spam protection and a sending limit. Messages go straight to Alin.",
        "Clips load from YouTube only on click, so the pages stay fast.",
        "A dark design that suits the clips and works the same on a phone."
      ]
    },
    flow: {
      title: { ro: "Cum se actualizează", en: "How it updates" },
      note: {
        ro: "Alin lucra deja în YouTube. Un panou separat ar fi fost încă un cont și încă un loc unde lucrările rămân în urmă.",
        en: "Alin already worked in YouTube. A separate panel would have been one more account and one more place for work to fall behind."
      },
      steps: {
        ro: [
          "Alin urcă un clip și îl pune în playlistul potrivit.",
          "Site-ul verifică singur playlisturile, de mai multe ori pe zi.",
          "Dacă s-a schimbat ceva, site-ul se reface și se publică singur."
        ],
        en: [
          "Alin uploads a clip and adds it to the right playlist.",
          "The site checks the playlists on its own, several times a day.",
          "If anything changed, the site rebuilds and publishes itself."
        ]
      }
    },
    diagram: {
      light: { ro: "/devops/site-alin-v2-ro-2911-light.webp", en: "/devops/site-alin-v2-2911-light.webp" },
      dark: { ro: "/devops/site-alin-v2-ro-2911-dark.webp", en: "/devops/site-alin-v2-2911-dark.webp" },
      width: 2400,
      height: 1275,
      body: {
        ro: "Un singur serviciu Cloudflare servește site-ul, primește mesajele din formular și urmărește playlisturile. Când apare un clip nou, cere singur o reconstruire.",
        en: "One Cloudflare service serves the site, takes the form messages, and watches the playlists. When a new clip appears, it asks for a rebuild on its own."
      },
      alt: {
        ro: "Schema site-ului alinrusu.xyz: playlisturile YouTube intră în build, un Worker Cloudflare servește paginile, verifică periodic playlisturile și cere o reconstruire când se schimbă, iar formularul de contact verifică anti-spam și trimite mesajul la Alin.",
        en: "alinrusu.xyz diagram: YouTube playlists feed the build, a Cloudflare Worker serves the pages, checks the playlists on a schedule and requests a rebuild when they change, and the contact form checks for spam and emails Alin."
      }
    },
    handover: {
      title: { ro: "Cine face ce", en: "Who does what" },
      items: {
        ro: [
          "Eu: structura site-ului, designul și felul în care se publică.",
          "Alin: ce clipuri apar și în ce ordine, direct din YouTube.",
          "Așa, site-ul crește fără ca fiecare clip nou să devină o cerere către mine."
        ],
        en: [
          "Me: the site's structure, the design, and how it publishes.",
          "Alin: which clips appear and in what order, straight from YouTube.",
          "That way the site keeps growing without every new clip becoming a request to me."
        ]
      }
    },
    shots: shotsFrom(alin, [
      { ro: "Long form: concerte, live și evenimente.", en: "Long form: concerts, live work, and events." },
      { ro: "Short form: reels și clipuri scurte.", en: "Short form: reels and short clips." },
      { ro: "Assistant editor, cu vizualizările adunate.", en: "Assistant editor, with views added up." }
    ])
  },
  {
    slug: "show-for-everyone",
    client: showForEveryone,
    title: { ro: "Show For Everyone: de pe Squarespace pe un site propriu", en: "Show For Everyone: off Squarespace, onto its own site" },
    description: {
      ro: "Site-ul spectacolelor lui Stefan Florescu și al proiectului Show For Everyone, mutat de pe Squarespace.",
      en: "The site for Stefan Florescu's shows and the Show For Everyone project, moved off Squarespace."
    },
    stack: ["Astro", "Sanity", "Cloudflare Pages"],
    facts: [
      { term: { ro: "Nevoia", en: "The need" }, value: { ro: "Un site propriu în locul celui de pe Squarespace, pentru spectacole și proiectul caritabil.", en: "A site of its own instead of Squarespace, for the shows and the charity project." } },
      { term: { ro: "Soluția", en: "The fix" }, value: { ro: "Pagini pentru spectacole, filme și proiect. Videourile se încarcă abia la click, ca pagina să rămână rapidă.", en: "Pages for shows, films, and the project. Videos load only on click, so pages stay fast." } },
      { term: { ro: "Acum", en: "Now" }, value: { ro: "Galerii, texte editabile și formulare de cerere, pe domeniul lor.", en: "Galleries, editable text, and enquiry forms, on their own domain." } }
    ],
    built: {
      ro: [
        "Douăsprezece pagini: spectacole, proiectul comunitar, povești și filme, despre și contact.",
        "Două formulare separate: unul pentru spectacole plătite, unul pentru cine vrea să găzduiască sau să susțină proiectul.",
        "Galerie cu lightbox pentru fiecare eveniment, din Filipine până în Etiopia.",
        "Opt adrese vechi de pe Squarespace duc la paginile noi, ca linkurile deja trimise să meargă în continuare.",
        "Până la click, filmele arată o imagine locală. Pe telefon, clipul din fundal e o variantă mai mică.",
        "Dacă un eveniment mutat lipsește, site-ul nu se publică, ca să nu apară o pagină stricată."
      ],
      en: [
        "Twelve pages: performances, the community project, stories and films, about, and contact.",
        "Two separate forms: one for paid performances, one for anyone who wants to host or support the project.",
        "A gallery with a lightbox for every event, from the Philippines to Ethiopia.",
        "Eight old Squarespace addresses lead to the new pages, so links already shared keep working.",
        "Until clicked, films show a local preview image. Phones get a smaller background video.",
        "If a migrated event goes missing, the site does not publish, so a broken page never goes out."
      ]
    },
    flow: {
      title: { ro: "Cum adaugă Stefan un eveniment", en: "How Stefan adds an event" },
      steps: {
        ro: [
          "Deschide panoul și completează șase câmpuri: titlu, categorie, loc, descriere, copertă și poze.",
          "Apasă Publish. Site-ul se reface și se publică singur.",
          "Evenimentul apare unde trebuie: spectacolele la The show, cele comunitare la The project, cele mai noi două pe prima pagină."
        ],
        en: [
          "He opens the panel and fills in six fields: title, category, place, description, cover, and photos.",
          "He presses Publish. The site rebuilds and publishes itself.",
          "The event shows up in the right places: shows under The show, community events under The project, the newest two on the home page."
        ]
      }
    },
    handover: {
      title: { ro: "Lansare și predare", en: "Launch and handover" },
      items: {
        ro: [
          "Live din 6 noiembrie 2026.",
          "Codul, găzduirea, domeniul, mailul formularelor și conținutul sunt în conturile lui Stefan.",
          "53 de fișiere media mutate, fără nicio legătură stricată.",
          "O pagină de administrare, protejată cu cod pe email, adună toate serviciile pe care le folosește Stefan.",
          "Setările vechi și conținutul inițial au rămas păstrate, pentru o revenire rapidă la nevoie."
        ],
        en: [
          "Live since 6 November 2026.",
          "The code, hosting, domain, form mail, and content all sit in Stefan's own accounts.",
          "53 media files moved over, with no broken links.",
          "An admin page, protected by an email code, gathers every service Stefan uses.",
          "The old settings and the original content are kept, for a quick way back if ever needed."
        ]
      }
    },
    shots: shotsFrom(showForEveryone, [
      { ro: "The show: spectacolul, pentru festivaluri și evenimente.", en: "The show: the performance, for festivals and events." },
      { ro: "The project: spectacole pentru copii din comunități izolate.", en: "The project: shows for children in remote communities." },
      { ro: "Formularul de rezervare, direct în site.", en: "The booking form, right on the site." }
    ])
  },
  {
    slug: "dream-sails",
    client: dreamSails,
    title: { ro: "Dream Sails: de pe WordPress pe un site editabil", en: "Dream Sails: off WordPress, onto an editable site" },
    description: {
      ro: "Mutarea site-ului Dream Sails de pe WordPress, cu vacanțele editabile, rezervări din site, mailul și adresele păstrate.",
      en: "Moving Dream Sails off WordPress, with editable trips, on-site bookings, and mail and page addresses kept."
    },
    stack: ["Astro", "Sanity", "Cloudflare Pages", "MailerLite"],
    facts: [
      { term: { ro: "Înainte", en: "Before" }, value: { ro: "WordPress cu pagini demo ale temei, extensii și formulare care trimiteau oamenii în afara site-ului.", en: "WordPress with theme demo pages, plugins, and forms that sent people off the site." } },
      { term: { ro: "Mutarea", en: "The move" }, value: { ro: "Copie la tot, site refăcut, iar cele șapte pagini de vacanță au rămas la aceleași adrese.", en: "Everything backed up, the site rebuilt, and all seven trip pages kept their addresses." } },
      { term: { ro: "Acum", en: "Now" }, value: { ro: "Vacanțe, prețuri și galerii editate dintr-un panou. Rezervările vin din site, mailul a rămas pe loc.", en: "Trips, prices, and galleries edited from one panel. Bookings come from the site; mail stayed put." } }
    ],
    review: {
      text: {
        ro: "…mult superior celui vechi, e mult mai rapid, arată profesional…",
        en: "Radu built us the new dreamsails.ro website, which is far better than the old one: it is much faster, looks professional, and holds a lot of information, a good part of it written by him, including new pages. We also have a complex admin side. I am very satisfied, the clients like it, and I recommend him wholeheartedly!"
      },
      by: { ro: "Paul Popa, Dream Sails · recenzie Google", en: "Paul Popa, Dream Sails · Google review, translated from Romanian" }
    },
    built: {
      ro: [
        "Fiecare vacanță are câmpuri proprii: date, preț, galerie, itinerariu și opririle de pe hartă. Lista arată dintr-o privire ce urmează și ce s-a încheiat.",
        "Recenziile au tipul lor de conținut, iar telefonul, emailul și linkurile se schimbă o singură dată, pentru tot site-ul.",
        "Cererile de vacanță și contactul se trimit din site, cu protecție anti-spam. Cererile se păstrează și într-un registru privat.",
        "Newsletter prin MailerLite, separat de mesajele de rezervare.",
        "O copie de test a site-ului, ca o modificare să fie verificată înainte să ajungă la public.",
        "Paginile redenumite au redirecturi, iar paginile demo ale temei au dispărut.",
        "Copii de siguranță zilnice pentru cereri și conținut, cu email dacă una nu reușește. Site-ul se reface în fiecare noapte, ca prețurile cu dată și rezervările închise să se aplice la timp.",
        "Vechiul hosting WordPress e închis, iar arhiva lui e păstrată."
      ],
      en: [
        "Every trip has its own fields: dates, price, gallery, itinerary, and stops on the map. The list shows at a glance what is coming up and what is done.",
        "Reviews are their own content type, and the phone, email, and links are changed once for the whole site.",
        "Trip requests and contact go through the site, with spam protection. Requests are also kept in a private log.",
        "A newsletter through MailerLite, kept apart from booking messages.",
        "A test copy of the site, so a change can be checked before the public sees it.",
        "Renamed pages have redirects, and the theme's demo pages are gone.",
        "Daily backups of requests and content, with an email if one fails. The site rebuilds every night, so dated prices and closed bookings apply on time.",
        "The old WordPress hosting is shut down, with its archive kept."
      ]
    },
    flow: {
      title: { ro: "Cum am mutat site-ul", en: "How I moved the site" },
      steps: {
        ro: [
          "Copie la tot: paginile publice, vechiul hosting, cele două instalări WordPress și bazele lor de date.",
          "Inventar: ce e conținut real și ce sunt resturi ale temei.",
          "Site nou, cu vacanțele mutate într-un panou de editare.",
          "Verificări, apoi mutarea pe domeniu. Mailul a rămas la vechiul furnizor și a mers tot timpul."
        ],
        en: [
          "Back up everything: the public pages, the old hosting, both WordPress installs, and their databases.",
          "Take stock: what is real content and what is leftover theme.",
          "Build the new site, with the trips moved into an edit panel.",
          "Check it, then move the domain. Mail stayed with the old provider and kept working throughout."
        ]
      }
    },
    diagram: {
      light: { ro: "/devops/dream-sails-runtime-ro-2911-light.webp", en: "/devops/dream-sails-runtime-2611-light.webp" },
      dark: { ro: "/devops/dream-sails-runtime-ro-2911-dark.webp", en: "/devops/dream-sails-runtime-2611-dark.webp" },
      width: 2400,
      height: 1650,
      body: {
        ro: "Trei drumuri. Echipa publică întâi pe copia de test, apoi pe site. Cererile vizitatorilor trec printr-un filtru anti-spam și ajung în inboxul echipei. Iar în fiecare noapte se fac copii de siguranță și site-ul se reface.",
        en: "Three paths. The team publishes to the test copy first, then to the site. Visitor requests pass a spam check and land in the team's inbox. And every night the backups run and the site rebuilds."
      },
      alt: {
        ro: "Schema dreamsails.ro: editorii publică din Sanity, întâi pe copia de test, apoi pe site; formularele vizitatorilor trec prin verificarea anti-spam și ajung în inboxul echipei, cu cererile păstrate într-un registru și abonații în MailerLite; un serviciu de backup copiază zilnic datele și reface site-ul în fiecare noapte.",
        en: "dreamsails.ro diagram: editors publish from Sanity, to the test copy first and then the site; visitor forms pass a spam check and reach the team's inbox, with requests kept in a register and subscribers in MailerLite; a backup service copies the data daily and rebuilds the site every night."
      }
    },
    handover: {
      title: { ro: "Panoul echipei și predarea", en: "The team's panel and handover" },
      items: {
        ro: [
          "Un document de predare: conținut, mail, formulare, acces, publicare, copii de siguranță și recuperare.",
          "O pagină de administrare protejată, cu toate serviciile echipei într-un singur loc.",
          "Cererile de rezervare se văd și se șterg dintr-un registru privat.",
          "Un ghid de editare, verificat pe felul în care se comportă site-ul.",
          "Un ghid SEO care trimite direct la cifrele Google pentru site.",
          "Setările formularului de rezervare stau într-un dosar separat, administrat de mine, ca o editare obișnuită să nu strice cererile."
        ],
        en: [
          "A handover document: content, mail, forms, access, publishing, backups, and recovery.",
          "A protected admin page with every service the team uses in one place.",
          "Booking requests are reviewed and removed in a private register.",
          "An editing guide, checked against how the site actually behaves.",
          "An SEO guide that links straight to Google's own figures for the site.",
          "The booking form settings sit in a separate folder that I manage, so a routine edit cannot break requests."
        ]
      },
      images: [
        {
          src: "/devops/dream-sails-studio-2911.webp",
          width: 948,
          height: 1135,
          alt: {
            ro: "Panoul de editare Dream Sails: dosare pentru vacanțe, testimoniale, setări și unul avansat administrat de Radu, cu lista vacanțelor și starea fiecăreia.",
            en: "Dream Sails editing panel: folders for trips, testimonials, settings, and an advanced one managed by Radu, with the trip list and each trip's status."
          },
          caption: { ro: "Panoul de editare: vacanțele, cu data și starea fiecăreia.", en: "The editing panel: trips, each with its date and status." }
        },
        {
          src: "/devops/dream-sails-admin-hub-2911.webp",
          width: 1698,
          height: 1290,
          alt: {
            ro: "Pagina de administrare Dream Sails: carduri cu legături grupate pe conținut, Google și vizitatori, rapoarte și infrastructură, cereri și comunicare. O adresă de email și un serviciu sunt estompate.",
            en: "Dream Sails admin page: link cards grouped into content, Google and visitors, reports and infrastructure, and requests and communication. One email address and one service are blurred."
          },
          caption: { ro: "Pagina de administrare: toate serviciile într-un loc.", en: "The admin page: every service in one place." }
        }
      ]
    },
    shots: shotsFrom(dreamSails, [
      { ro: "O vacanță: perioadă, detalii și cererea de rezervare pe aceeași pagină.", en: "A trip: dates, details, and the booking request on one page." },
      { ro: "Velier sau catamaran, explicat simplu.", en: "Sailboat or catamaran, explained simply." },
      { ro: "Contact direct în site, fără formular extern.", en: "Contact right on the site, no outside form." }
    ])
  }
];

export const casePath = (slug: string, lang: WebdevLang) =>
  lang === "en" ? `/webdev/en/case-studies/${slug}/` : `/webdev/studii-de-caz/${slug}/`;
export const caseIndexPath = (lang: WebdevLang) => (lang === "en" ? "/webdev/en/case-studies/" : "/webdev/studii-de-caz/");
