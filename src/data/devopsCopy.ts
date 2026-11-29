// Page copy for /devops in English and Romanian. Project dialogs live in devops.ts and devops.ro.ts.
export type DevopsLang = "en" | "ro";

export const devopsPaths: Record<DevopsLang, string> = { en: "/devops/", ro: "/devops/ro/" };

export const devopsCopy = {
  meta: {
    title: {
      en: "Radu Circei | Application / DevOps Support Engineer",
      ro: "Radu Circei | Inginer suport aplicații / DevOps"
    },
    description: {
      en: "Radu Circei's application and DevOps support work, AI support automation, infrastructure platform, and client web projects.",
      ro: "Munca lui Radu Circei în suport de aplicații și DevOps, automatizări AI pentru suport, o platformă de infrastructură proprie și site-uri pentru clienți."
    },
    ogDescription: {
      en: "Application and DevOps support, AI automation, infrastructure, and client web development by Radu Circei.",
      ro: "Suport de aplicații și DevOps, automatizări AI, infrastructură și site-uri pentru clienți, de Radu Circei."
    },
    socialImageAlt: {
      en: "Radu Circei DevOps portfolio preview with bold typography and a blue, yellow, and navy pixel field.",
      ro: "Previzualizare a portofoliului DevOps al lui Radu Circei, cu tipografie mare și un câmp de pixeli albastru, galben și bleumarin."
    },
    skip: { en: "Skip to content", ro: "Sari la conținut" }
  },
  header: {
    brandLabel: { en: "Radu Circei, portfolio home", ro: "Radu Circei, pagina principală a portofoliului" },
    navLabel: { en: "Primary", ro: "Principal" },
    skills: { en: "skills", ro: "competențe" },
    work: { en: "work", ro: "experiență" },
    projects: { en: "projects", ro: "proiecte" },
    contact: { en: "contact", ro: "contact" },
    otherSites: { en: "other sites", ro: "alte site-uri" },
    theme: { en: "Theme", ro: "Temă" },
    menu: { en: "menu", ro: "meniu" },
    menuLabel: { en: "Toggle menu", ro: "Deschide meniul" },
    switchLabel: { en: "Citește în română", ro: "Read in English" }
  },
  hero: {
    kicker: { en: "Radu Circei / Application & DevOps Support", ro: "Radu Circei / Suport aplicații & DevOps" },
    lines: { en: ["Build.", "Operate.", "Explain."], ro: ["Construiesc.", "Operez.", "Explic."] },
    tagline: {
      en: "Application / DevOps support engineer with QA, L2, and L3 experience across enterprise platforms, AKS, APIs, and integrations. I build AI support automation, operate my own infrastructure platform, and deliver client websites.",
      ro: "Inginer de suport pentru aplicații și DevOps, cu experiență de QA, L2 și L3 pe platforme enterprise, AKS, API-uri și integrări. Construiesc automatizări AI pentru suport, îmi operez propria platformă de infrastructură și livrez site-uri pentru clienți."
    },
    cv: { en: "Download CV", ro: "Descarcă CV-ul" },
    cvLabel: { en: "Download CV PDF", ro: "Descarcă CV-ul (PDF, în engleză)" },
    talk: { en: "Get in touch", ro: "Hai să vorbim" },
    cardLabel: { en: "Highlights", ro: "Pe scurt" },
    cardTitle: { en: "What I bring", ro: "Ce aduc" },
    cardItems: {
      en: [
        "Production triage across AKS, APIs, SQL, storage, and integrations.",
        "AI support agents with playbooks, structured evaluations, and regression tests.",
        "Self-managed infrastructure and client websites with clear handovers."
      ],
      ro: [
        "Triaj în producție pe AKS, API-uri, SQL, stocare și integrări.",
        "Agenți AI pentru suport, cu playbook-uri, evaluări structurate și teste de regresie.",
        "Infrastructură administrată de mine și site-uri pentru clienți, predate clar."
      ]
    }
  },
  skills: {
    title: { en: "Skills", ro: "Competențe" },
    label: { en: "Technical skills", ro: "Competențe tehnice" },
    groups: [
      {
        label: { en: "Application support", ro: "Suport aplicații" },
        items: {
          en: ["Incident assessment", "Runbooks", "RCA support", "On-call"],
          ro: ["Evaluarea incidentelor", "Runbook-uri", "Analiza cauzei (RCA)", "Gardă (on-call)"]
        }
      },
      {
        label: { en: "Platforms", ro: "Platforme" },
        items: {
          en: ["Kubernetes / AKS", "Docker", "Linux", "Azure SQL"],
          ro: ["Kubernetes / AKS", "Docker", "Linux", "Azure SQL"]
        }
      },
      {
        label: { en: "Infrastructure", ro: "Infrastructură" },
        items: {
          en: ["Ansible", "Cloudflare", "WireGuard", "Traefik", "GitHub Actions"],
          ro: ["Ansible", "Cloudflare", "WireGuard", "Traefik", "GitHub Actions"]
        }
      },
      {
        label: { en: "Observability", ro: "Observabilitate" },
        items: {
          en: ["Grafana", "Centralized logs", "API validation", "Swagger"],
          ro: ["Grafana", "Loguri centralizate", "Validare API", "Swagger"]
        }
      },
      {
        label: { en: "AI support", ro: "Suport AI" },
        items: {
          en: ["Atlassian Rovo", "Copilot Studio", "Structured evaluations", "Playwright"],
          ro: ["Atlassian Rovo", "Copilot Studio", "Evaluări structurate", "Playwright"]
        }
      },
      {
        label: { en: "Enterprise tools", ro: "Unelte enterprise" },
        items: {
          en: ["Jira / JSM", "Confluence", "ServiceNow", "Active Directory", "Intune"],
          ro: ["Jira / JSM", "Confluence", "ServiceNow", "Active Directory", "Intune"]
        }
      }
    ]
  },
  experience: {
    title: { en: "Experience", ro: "Experiență" },
    toggle: { en: "details", ro: "detalii" },
    // Bullets may hold one {link:project-id|text} marker that opens a project dialog.
    roles: [
      {
        id: "celum",
        title: {
          en: "CELUM (Contractor via We As Web) – DevOps / Application Support Engineer",
          ro: "CELUM (contractor prin We As Web) – Inginer DevOps / suport aplicații"
        },
        meta: { en: "dec 2025 – present · remote", ro: "dec 2025 – prezent · la distanță" },
        desc: {
          en: "SLA-driven L3 support for an enterprise Digital Asset Management platform across Azure/AKS and on-premises environments. I investigate production incidents across the application, infrastructure, data, and integrations, then coordinate evidence-backed resolutions with customers, engineering teams, and vendors. I also co-develop support playbooks and AI automation with Atlassian Rovo.",
          ro: "Suport L3 cu SLA pentru o platformă enterprise de Digital Asset Management, pe Azure/AKS și on-premises. Investighez incidente de producție la nivel de aplicație, infrastructură, date și integrări, apoi coordonez rezolvări bazate pe dovezi cu clienții, echipele de dezvoltare și furnizorii. Dezvolt împreună cu echipa playbook-uri de suport și automatizări AI cu Atlassian Rovo."
        },
        show: { en: "Show role details for CELUM", ro: "Arată detaliile rolului la CELUM" },
        hide: { en: "Hide role details for CELUM", ro: "Ascunde detaliile rolului la CELUM" },
        bullets: {
          en: [
            "Troubleshoot issues across application UIs, REST APIs, Kubernetes workloads, SQL databases, Azure storage, backend services, and customer integrations.",
            "Use Grafana, logs, SQL checks, and API validation to reproduce failures and identify root causes across environments.",
            "Perform deployments, service restarts, and configuration changes; investigate performance degradation, resource exhaustion, processing backlogs, Kafka, and asynchronous data flows.",
            "Coordinate investigations with customers, engineering, and vendors, providing reproducible scenarios, diagnostic findings, business impact, and clear escalations.",
            "Co-develop {link:ai-chatbot|Atlassian Rovo agents}, knowledge automation, and standardized triage and escalation playbooks, with structured evaluations and Playwright regression tests."
          ],
          ro: [
            "Depanez probleme în interfețele aplicației, API-uri REST, workload-uri Kubernetes, baze de date SQL, Azure Storage, servicii backend și integrările clienților.",
            "Folosesc Grafana, loguri, verificări SQL și validări de API ca să reproduc erorile și să găsesc cauza în fiecare mediu.",
            "Fac deployment-uri, reporniri de servicii și schimbări de configurare; investighez degradări de performanță, epuizarea resurselor, cozi de procesare blocate, Kafka și fluxuri de date asincrone.",
            "Coordonez investigațiile cu clienții, dezvoltatorii și furnizorii, cu scenarii reproductibile, concluzii de diagnostic, impactul asupra business-ului și escaladări clare.",
            "Dezvolt împreună cu echipa {link:ai-chatbot|agenți Atlassian Rovo}, automatizări pentru baza de cunoștințe și playbook-uri standard de triaj și escaladare, cu evaluări structurate și teste de regresie în Playwright."
          ]
        }
      },
      {
        id: "steelcase",
        title: { en: "Steelcase – Service Desk Analyst L2", ro: "Steelcase – Analist Service Desk L2" },
        meta: { en: "feb 2024 – dec 2025 · cluj-napoca (hybrid)", ro: "feb 2024 – dec 2025 · cluj-napoca (hibrid)" },
        desc: {
          en: "L2 service desk support for the North America team. I handled incidents and requests, led security investigations, built two Microsoft Teams AI assistants, and improved support workflows while participating in the on-call rotation.",
          ro: "Suport L2 la service desk pentru echipa din America de Nord. Am gestionat incidente și cereri, am condus investigații de securitate, am construit doi asistenți AI în Microsoft Teams și am îmbunătățit fluxurile de suport, pe lângă turele de gardă."
        },
        show: { en: "Show role details for Steelcase", ro: "Arată detaliile rolului la Steelcase" },
        hide: { en: "Hide role details for Steelcase", ro: "Ascunde detaliile rolului la Steelcase" },
        bullets: {
          en: [
            "Independently developed two {link:ai-chatbot|Microsoft Teams AI assistants} using ServiceNow knowledge articles for employees and IT staff, with structured testing, failure analysis, and rollout planning.",
            "Led security incident response: investigated phishing campaigns, stopped a live intrusion attempt, improved escalation workflows, and delivered security onboarding.",
            "Managed incidents and requests in ServiceNow and improved phishing handling, incident workflows, and Active Directory group requests with approval steps.",
            "Consistently ranked as a top performer on the North America support team.",
            "Joined the monthly on-call rotation for critical incidents, escalations, and handovers."
          ],
          ro: [
            "Am dezvoltat singur doi {link:ai-chatbot|asistenți AI în Microsoft Teams}, pe baza articolelor din ServiceNow, pentru angajați și pentru echipa IT, cu testare structurată, analiza erorilor și un plan de lansare.",
            "Am condus răspunsul la incidente de securitate: am investigat campanii de phishing, am oprit o tentativă de intruziune în desfășurare, am îmbunătățit fluxurile de escaladare și am ținut instruiri de securitate pentru colegii noi.",
            "Am gestionat incidente și cereri în ServiceNow și am îmbunătățit tratarea phishing-ului, fluxurile de incidente și cererile de grupuri în Active Directory, cu pași de aprobare.",
            "Constant printre cei mai buni din echipa de suport pentru America de Nord.",
            "Am făcut parte din rotația lunară de gardă pentru incidente critice, escaladări și predări de tură."
          ]
        }
      },
      {
        id: "ea",
        title: { en: "Electronic Arts – BioWare – QA Tester", ro: "Electronic Arts – BioWare – Tester QA" },
        meta: { en: "oct 2022 – sept 2023 · remote", ro: "oct 2022 – sept 2023 · la distanță" },
        desc: {
          en: "Tested gameplay and content updates for Star Wars: The Old Republic across regular release cycles, including multiplayer systems and unusual player scenarios. Reported reproducible defects, verified fixes, and automated repetitive test preparation.",
          ro: "Am testat actualizări de gameplay și conținut pentru Star Wars: The Old Republic, în cicluri regulate de lansare, inclusiv sisteme multiplayer și scenarii neobișnuite ale jucătorilor. Am raportat defecte reproductibile, am verificat corecturile și am automatizat pregătirea repetitivă a testelor."
        },
        show: { en: "Show role details for Electronic Arts BioWare", ro: "Arată detaliile rolului la Electronic Arts BioWare" },
        hide: { en: "Hide role details for Electronic Arts BioWare", ro: "Ascunde detaliile rolului la Electronic Arts BioWare" },
        bullets: {
          en: [
            "Covered environments, UI, quests, branching storylines, dialogue, items, visual issues, event queues, dungeons, boss encounters, and character progression.",
            "Performed feature, regression, black-box, A/B, and compliance testing; reported reproducible bugs in Jira and verified fixes using Confluence documentation.",
            "Automated repetitive test setup tasks with batch scripts (hours → minutes).",
            "Collaborated with distributed development and compliance teams across Disney, EA, and BioWare."
          ],
          ro: [
            "Am acoperit hărți, interfață, misiuni, povești cu ramificații, dialoguri, obiecte, probleme vizuale, cozi de evenimente, dungeon-uri, lupte cu boși și progresia personajelor.",
            "Am făcut teste de funcționalitate, regresie, black-box, A/B și conformitate; am raportat bug-uri reproductibile în Jira și am verificat corecturile pe baza documentației din Confluence.",
            "Am automatizat pregătirea repetitivă a testelor cu scripturi batch (de la ore la minute).",
            "Am colaborat cu echipe distribuite de dezvoltare și conformitate de la Disney, EA și BioWare."
          ]
        }
      }
    ]
  },
  education: {
    title: { en: "Education", ro: "Educație" },
    items: [
      {
        title: { en: "Informatics & Economics (FSEGA)", ro: "Informatică Economică (FSEGA)" },
        meta: { en: "3 years · not completed · no diploma", ro: "3 ani · neterminată · fără diplomă" },
        desc: {
          en: "Three years of a bachelor's degree in Informatics & Economics at FSEGA. Not completed, no diploma.",
          ro: "Trei ani dintr-o licență în Informatică Economică la FSEGA. Neterminată, fără diplomă."
        }
      },
      {
        title: { en: "Certified STACKIT Cloud Engineer Fundamentals", ro: "Certified STACKIT Cloud Engineer Fundamentals" },
        meta: { en: "jul 2026", ro: "iul 2026" },
        desc: { en: "STACKIT University / Schwarz Digits.", ro: "STACKIT University / Schwarz Digits." }
      }
    ]
  },
  contact: {
    kicker: { en: "Got a platform or project in mind?", ro: "Ai o platformă sau un proiect în minte?" },
    title: { en: "Contact me", ro: "Contactează-mă" },
    intro: {
      en: "Based in Romania, working remotely, and happy to talk about platform, DevOps, and infrastructure work anywhere. I am currently employed, but always up for a good conversation about a full-time role or a focused contract.",
      ro: "Sunt în România, lucrez de la distanță și vorbesc cu plăcere despre platforme, DevOps și infrastructură, oriunde ar fi proiectul. Acum am un loc de muncă, dar sunt mereu deschis la o discuție despre un rol full-time sau un contract bine definit."
    },
    factsLabel: { en: "Availability details", ro: "Disponibilitate" },
    facts: [
      { term: { en: "Timezone", ro: "Fus orar" }, value: { en: "Europe/Bucharest, remote-friendly overlap", ro: "Europe/Bucharest, se suprapune bine cu echipele remote" } },
      { term: { en: "Contracting", ro: "Contracte" }, value: { en: "Romanian PFA available for scoped contract work", ro: "PFA în România, pentru contracte cu scop clar" } },
      { term: { en: "Languages", ro: "Limbi" }, value: { en: "Romanian native, English C1-C2", ro: "română nativ, engleză C1-C2" } },
      { term: { en: "Focus", ro: "Domenii" }, value: { en: "platform support, infrastructure automation, release engineering", ro: "suport de platformă, automatizarea infrastructurii, release engineering" } }
    ],
    github: { en: "Visit GitHub profile", ro: "Vezi profilul GitHub" },
    linkedin: { en: "Visit LinkedIn profile", ro: "Vezi profilul LinkedIn" },
    whatsapp: { en: "Message me on WhatsApp", ro: "Scrie-mi pe WhatsApp" },
    google: { en: "google profile", ro: "profil google" },
    googleLabel: { en: "Open my Google Business profile and reviews", ro: "Deschide profilul meu Google Business și recenziile" },
    cv: { en: "Download CV", ro: "Descarcă CV (EN)" },
    cvLabel: { en: "Download CV PDF", ro: "Descarcă CV-ul (PDF, în engleză)" },
    name: { en: "name", ro: "nume" },
    email: { en: "email", ro: "email" },
    message: { en: "message", ro: "mesaj" },
    verification: { en: "verification", ro: "verificare" },
    send: { en: "Send message", ro: "Trimite mesajul" },
    sending: { en: "sending...", ro: "se trimite..." }
  },
  footer: {
    cvLabel: { en: "Download CV PDF", ro: "Descarcă CV-ul (PDF, în engleză)" },
    github: { en: "Visit GitHub profile", ro: "Vezi profilul GitHub" },
    linkedin: { en: "Visit LinkedIn profile", ro: "Vezi profilul LinkedIn" }
  },
  lightbox: {
    label: { en: "Expanded project image", ro: "Imagine mărită din proiect" },
    open: { en: "Open", ro: "Deschide" },
    openLabel: { en: "Open image in a new tab", ro: "Deschide imaginea într-un tab nou" },
    zoomLabel: { en: "View image at full size", ro: "Vezi imaginea la dimensiunea reală" },
    close: { en: "Close", ro: "Închide" },
    closeLabel: { en: "Close image viewer", ro: "Închide vizualizarea imaginii" },
    prev: { en: "Previous image", ro: "Imaginea anterioară" },
    next: { en: "Next image", ro: "Imaginea următoare" }
  },
  projects: {
    title: { en: "Projects", ro: "Proiecte" },
    note: {
      en: "Infrastructure I operate, support workflows I improve, and products I build for people. Open any project for the implementation and evidence behind it.",
      ro: "Infrastructură pe care o operez, fluxuri de suport pe care le îmbunătățesc și produse pe care le construiesc pentru oameni. Deschide orice proiect ca să vezi implementarea și dovezile din spatele lui."
    },
    commercial: { en: "Commercial projects", ro: "Proiecte comerciale" },
    personal: { en: "Personal projects", ro: "Proiecte personale" },
    one: { en: "project", ro: "proiect" },
    many: { en: "projects", ro: "proiecte" },
    flagship: { en: "flagship", ro: "principal" },
    details: { en: "view details", ro: "vezi detalii" },
    web: { en: "Web development", ro: "Dezvoltare web" },
    repo: { en: "repo", ro: "repo" },
    site: { en: "site", ro: "site" },
    open: { en: "Open", ro: "Deschide" },
    liveSite: { en: "live site", ro: "site-ul live" },
    repository: { en: "repository", ro: "repository-ul" },
    secondSite: { en: "second site", ro: "al doilea site" },
    statusPage: { en: "status page", ro: "pagina de status" },
    caseStudy: { en: "Case study", ro: "Studiu de caz" },
    project: { en: "Project", ro: "Proiect" },
    website: { en: "Website", ro: "Site web" },
    close: { en: "Close", ro: "Închide" },
    closeDetails: { en: "Close {title} details", ro: "Închide detaliile pentru {title}" },
    openImage: { en: "Open {caption} for {title}", ro: "Deschide {caption} din {title}" }
  }
};
