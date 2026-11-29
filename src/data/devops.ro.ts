// Romanian text for the /devops project dialogs. Structure, links, and images come from devops.ts:
// each project here must match its English record section by section, item by item, and image by image.
import { devopsProjectCatalog, type DevopsProjectRecord, type DevopsProjectSection } from "./devops";

interface RoSection {
  heading?: string;
  body?: string;
  items?: { label?: string; text: string }[];
  images?: { alt: string; caption: string }[];
}

interface RoProject {
  title: string;
  cardSummary: string;
  detailSummary: string;
  linkLabel?: string;
  secondaryLinkLabel?: string;
  statusLabel?: string;
  sections: RoSection[];
}

const ro: Record<string, RoProject> = {
  tresor: {
    title: "Platforma Tresor",
    cardSummary: "Infrastructura mea: trei servere Linux în spatele unui OPNsense, plus un edge la Hetzner, cu aproximativ 30 de servicii: site-uri publice și API-uri cu date civice, un index de date, media, un server de Minecraft, o stație radio, un LLM local și propriile Git, CI, monitorizare și loguri.",
    detailSummary: "Am construit și operez rețeaua, serverele Linux, edge-ul public pe VPS, Git și CI găzduite de mine, monitorizarea, logurile centralizate, urmărirea vulnerabilităților și backup-ul la rece, ca o singură platformă documentată, cu operații repetabile pentru fiecare serviciu.",
    sections: [
      {
        heading: "Ce am construit",
        body: "Tresor a pornit ca homelab și acum e platforma din spatele site-urilor mele publice și a serviciilor private. Am construit rețeaua și serverele Linux, apoi am împărțit totul pe roluri: un worker pentru calcul, un admin care controlează restul, un nod de backup care stă oprit între rulări și un VPS la Hetzner, singurul edge public. Un singur repository le conduce pe toate, iar pe ele rulează aproximativ 30 de servicii catalogate, de la site-uri cu date civice la media, un server de Minecraft, o stație radio și un LLM local."
      },
      {
        heading: "Topologie",
        images: [
          {
            alt: "Topologia Tresor: utilizatorii autentificați ajung la portalul de joburi, la chatul AI și la Git prin Cloudflare Access și tuneluri; vizitatorii trec prin proxy-ul Cloudflare la nginx pe VPS-ul edge de la Hetzner, iar jucătorii de Minecraft se conectează direct la edge. Edge-ul ajunge la worker printr-un tunel WireGuard. Acasă, un ONT de fibră alimentează un firewall OPNsense, care alimentează un switch administrabil legat la un access point Wi-Fi 7 și la serverele worker, admin și backup. Admin conduce worker-ul și edge-ul cu Ansible, iar Cloudflare, R2 și Hetzner cu Terraform; serverul de backup pornește, trage starea și se oprește.",
            caption: "diagramă // topologie"
          }
        ]
      },
      {
        heading: "Rețea",
        items: [
          { text: "Fibra intră prin ONT într-un firewall OPNsense, care face NAT, DHCP, DNS și regulile de firewall. Orice drum în sau din rețeaua de acasă trece prin el, iar logurile lui ajung în Loki." },
          { text: "În spatele firewall-ului, un switch administrabil de 2.5 GbE leagă serverele Worker, Admin și Backup și un access point Wi-Fi 7. Worker-ul are o placă de rețea de 2.5 GbE." },
          { text: "Worker-ul se conectează la VPS-ul de la Hetzner prin WireGuard. Pe acea singură legătură trec aplicațiile media, API-urile civice, traficul de Minecraft și logurile trimise de pe edge." },
          { text: "Aplicațiile private ies prin tuneluri Cloudflare deschise din interior, în spatele Cloudflare Access, deci nu au nevoie de nicio regulă de intrare acasă." },
          { text: "Peste toate stau firewall-urile de pe servere: iptables acasă, ufw și fail2ban pe VPS." }
        ]
      },
      {
        heading: "Servere",
        items: [
          { label: "opnsense", text: "Firewall-ul dintre ONT și rețeaua de acasă: NAT, DHCP, DNS și reguli de firewall. Logurile lui ajung în Loki, ca ale serverelor din spatele lui." },
          { label: "worker", text: "32 GiB RAM, un SSD de 480 GB și un disc de 8 TB. Rulează sarcinile: colectarea datelor, API-urile și bazele de date civice, media, Minecraft, LLM-ul local, radioul, CI-ul și intrarea prin Traefik și Cloudflare Tunnel." },
          { label: "admin", text: "16 GiB RAM. Partea de control: Ansible, Terraform, TUI-ul de operare, Forgejo, Prometheus, Grafana, Loki și urmărirea CVE-urilor." },
          { label: "backup", text: "8 TB, oprit în mod normal. Admin îl pornește prin rețea, el trage starea de pe celelalte servere, apoi se oprește." },
          { label: "edge vps", text: "2 vCPU și 4 GiB la Hetzner. nginx pentru site-urile statice și proxy-ul spre Worker, frontend-urile civice, Velocity și Geyser pentru Minecraft, și fail2ban." }
        ]
      },
      {
        heading: "Site-uri publice",
        body: "Deschise oricui. Primele trei stau în spatele proxy-ului Cloudflare, updates e servit direct de pe edge, iar planes și status vin de pe Worker printr-un tunel Cloudflare.",
        items: [
          { label: "raduhhr.xyz", text: "Acest portofoliu: fișiere statice pe edge." },
          { label: "vot-parlament.ro", text: "Voturile din Parlamentul României, căutabile după proiect de lege, parlamentar, partid sau județ. Frontend Astro pe edge; API și PostgreSQL pe Worker." },
          { label: "cefaceprimaria.raduhhr.xyz", text: "Hotărâri de consiliu, proiecte și achiziții publice din 1.437 de primării din România, cu aceeași împărțire: frontend pe edge, API pe Worker." },
          { label: "updates.raduhhr.xyz", text: "Canalul de lansări pentru BatchYT: installere Windows și un manifest cu SHA256-ul fiecărei versiuni." },
          { label: "planes.raduhhr.xyz", text: "Harta live a avioanelor, de la receptorul radio de pe Worker." },
          { label: "status.raduhhr.xyz", text: "Pagina de status Uptime Kuma pentru serviciile publice și private." }
        ]
      },
      {
        heading: "Media și fișiere",
        body: "Aplicații cu autentificare, pentru mine și prieteni. DNS-ul lor arată spre edge, iar nginx le trimite pe fiecare la Worker prin WireGuard.",
        items: [
          { label: "cloud.raduhhr.xyz", text: "Loc de schimb de fișiere pentru prieteni, pe Filebrowser." },
          { label: "music.raduhhr.xyz", text: "Navidrome, alimentat în ordine din muzica pe care o apreciez pe YouTube." },
          { label: "media.raduhhr.xyz", text: "Jellyfin pentru filme și seriale." },
          { label: "photos.raduhhr.xyz", text: "Galerie foto PiGallery2." }
        ]
      },
      {
        heading: "Aplicații private",
        body: "În spatele Cloudflare Access, accesibile doar prin tunelurile deschise din interior.",
        items: [
          { label: "jobs.raduhhr.xyz", text: "Portal de joburi peste anunțurile din Tresor Index, cu un profil pentru fiecare persoană care îl folosește." },
          { label: "ai.raduhhr.xyz", text: "Open WebUI pe modele Qwen locale, până la un mixture-of-experts de 35B, servite doar pe CPU de llama.cpp, cu căutare web prin SearXNG, unelte read-only pentru logurile și operațiile Tresor și un asistent peste notițele mele din Joplin." },
          { label: "git.raduhhr.xyz", text: "Forgejo pe Admin, casa repository-ului Tresor, cu runner-ul de Actions pe Worker." }
        ]
      },
      {
        heading: "În fundal",
        items: [
          { label: "minecraft", text: "Paper pe Worker. Velocity și Geyser pe edge lasă jucătorii de Java și Bedrock în aceeași lume, prin WireGuard." },
          { label: "tresor index", text: "Colectează aproximativ 90 de surse de știri, tehnologie, imobiliare și joburi în PostgreSQL." },
          { label: "radio", text: "Un singur SDR pe Worker urmărește avioanele pentru hartă și recepționează trecerile sateliților meteo." },
          { label: "sincronizare youtube", text: "Un timer aduce muzica apreciată pe YouTube în bibliotecă, în ordinea din playlist." },
          { label: "notificări", text: "Timere mici care postează pe Discord: zile de naștere, jocuri gratuite pe Steam, evenimente noi pe Resident Advisor, intrări pe serverul de Minecraft." },
          { label: "ci", text: "Runner Forgejo pe Worker, care construiește în Docker-in-Docker izolat." },
          { label: "doar lan", text: "Grafana, Kiwix cu Wikipedia offline și un Filebrowser pentru LAN nu sunt publicate deloc." }
        ]
      },
      {
        heading: "Cum e controlat",
        body: "Nimic de aici nu depinde de faptul că îmi amintesc cum am configurat un server.",
        items: [
          { text: "Un singur repository, găzduit pe Forgejo-ul meu, conduce toate cele patru servere prin Ansible." },
          { text: "Terraform deține Cloudflare, R2 și serverul de la Hetzner și își ține starea în R2." },
          { text: "Versiunile fixate stau în group vars, iar secretele sunt separate pe medii." },
          { text: "Deploy-urile refuză orice checkout care nu e release-ul fixat." },
          { text: "Un catalog de servicii notează pentru fiecare serviciu serverul, tipul, adresa și operațiile pe care le suportă." }
        ]
      },
      {
        heading: "TUI de operare",
        body: "Munca de zi cu zi trece prin panoul de control Tresor:",
        items: [
          { text: "Starea live a serverelor și a firewall-ului." },
          { text: "Fiecare serviciu, cu versiunea, timpul de funcționare și limita de memorie." },
          { text: "Operații de ciclu de viață pentru fiecare serviciu." },
          { text: "Avioanele, trecerile sateliților, Grafana și Tresor Index au panourile lor." }
        ],
        images: [
          {
            alt: "Panoul de control Tresor: starea live a serverelor worker, edge VPS, admin și backup, a firewall-ului OPNsense și a switch-ului și sincronizarea repository-ului, deasupra fiecărui serviciu cu nodul, versiunea, starea, timpul de funcționare, memoria și limita lui. Adresele și modelele de echipamente sunt blurate.",
            caption: "tui // panou de control"
          }
        ]
      },
      {
        heading: "Monitorizare",
        items: [
          { text: "Prometheus și unsprezece dashboard-uri Grafana administrate acoperă serverele, Docker, edge-ul de rețea, CVE-urile, Minecraft, voturile din parlament, știrile și datele imobiliare." },
          { text: "Uptime Kuma verifică serviciile publice și private și publică pagina de status." }
        ],
        images: [
          {
            alt: "Dashboard-ul Grafana Docker Hosts pentru worker: 32 de containere pornite, lista containerelor cu imaginile lor, încărcarea sistemului și memoria, procesorul și rețeaua folosite de fiecare container.",
            caption: "grafana // containerele de pe worker"
          },
          {
            alt: "Dashboard-ul Grafana All Hosts pentru worker: procesor, memorie, încărcare, disc, swap, presiune, temperaturi, debit pe disc și trafic de rețea.",
            caption: "grafana // serverul worker"
          },
          {
            alt: "Dashboard-ul Grafana All Hosts pentru serverul admin: procesor, memorie, încărcare, discul root, swap, presiune, temperaturi, debit pe disc și trafic de rețea.",
            caption: "grafana // serverul admin"
          },
          {
            alt: "Dashboard-ul Grafana All Hosts pentru VPS-ul edge: procesor, memorie, încărcare, debit pe disc și traficul de rețea, împărțit între interfața publică și tunelul WireGuard.",
            caption: "grafana // edge vps"
          },
          {
            alt: "Pagina publică de status Tresor din Uptime Kuma, cu disponibilitatea serviciilor private și publice.",
            caption: "uptime kuma // pagina publică de status"
          }
        ]
      },
      {
        heading: "Securitate și loguri",
        items: [
          { text: "Grafana Alloy trimite logurile de pe aproape tot, inclusiv firewall-ul, în Loki, așa că o singură căutare le acoperă pe toate." },
          { text: "Un sistem read-only de urmărire a CVE-urilor verifică vulnerabilitățile din containere, servicii native, mediile de CI și firmware-ul de rețea." },
          { text: "Dashboard-ul de edge urmărește pachetele blocate de firewall, răspunsurile nginx, eșecurile SSH și banurile fail2ban." }
        ],
        images: [
          {
            alt: "Dashboard-ul Grafana CVE Watch: grupuri urgente, zone scanate, goluri de acoperire și vechimea raportului, deasupra problemelor urgente și a celor de răsfoit, cu prioritate, severitate, aplicabilitate și responsabil. Resursele, pachetele și versiunile sunt blurate.",
            caption: "grafana // urmărirea cve-urilor"
          },
          {
            alt: "Dashboard-ul Grafana Network and Edge: pachete blocate de firewall, cereri nginx după clasa răspunsului, porturile cele mai vizate în blocările de pe VPS, eșecuri SSH și evenimente fail2ban și acțiunile firewall-ului OPNsense. Liniile de log brute sunt blurate.",
            caption: "grafana // rețea și edge"
          },
          {
            alt: "Grafana Logs Drilldown peste Loki: 23 de servicii, printre care fail2ban, Grafana, nginx, logul firewall-ului, API-ul vot-parlament și controllerul Omada, fiecare cu volumul de loguri pe niveluri. Liniile de log sunt blurate.",
            caption: "loki // 23 de servicii într-un singur loc"
          },
          {
            alt: "Grafana Logs Drilldown împărțit pe servere: admin, vps, opnsense și worker, fiecare cu volumul de loguri pe 15 minute și numărul pe niveluri. Liniile de log sunt blurate.",
            caption: "loki // pe servere"
          }
        ]
      },
      {
        heading: "Backup și recuperare",
        items: [
          { text: "Nodul de backup stă oprit. Admin îl pornește prin rețea după un program; el trage starea pe discul lui de 8 TB și se oprește din nou." },
          { text: "Acoperă serverul de cod Forgejo, baza de date Tresor Index, biblioteca de muzică și starea monitorizării." },
          { text: "Restaurarea monitorizării e exersată în afara sistemului live." },
          { text: "Restaurările sunt playbook-uri cu pași documentați, deci recuperarea e o operație pe care o pot rula, nu un plan pe hârtie." }
        ]
      }
    ]
  },
  "tresor-radio-watcher": {
    title: "Stație radio: avioane și imagini ale Pământului",
    cardSummary: "O stație radio care urmărește avioanele de deasupra Clujului, arată un radar meteo live și captează imagini ale Pământului de la sateliții meteo.",
    detailSummary: "Un singur SDR alimentează o hartă publică a avioanelor și recepția programată a sateliților. Predicția trecerilor, predarea receptorului, decodarea și repornirea urmăririi avioanelor sunt automatizate.",
    linkLabel: "avioane live",
    sections: [
      {
        heading: "Un SDR, doi watcheri",
        body: "O antenă și un receptor RTL-SDR alimentează două servicii. Plane Watcher decodează transmisiile avioanelor într-o hartă publică a Clujului, cu un strat meteo pentru context. Satellite Watcher prezice trecerile potrivite, înregistrează semnalul radio și îl transformă în imagini ale Pământului. Planificatorul predă receptorul comun de la unul la altul.",
        images: [
          {
            alt: "Stația radio: Meteor M2-4 pe 137 MHz și semnalele ADS-B ale avioanelor pe 1090 MHz ajung la o singură antenă cu RTL-SDR, pe balcon. Pe worker-ul Tresor, Satellite Watcher reîmprospătează TLE-urile la fiecare 10 minute, păstrează trecerile de peste 30 de grade din cerul liber de la vest, programează câte o unitate systemd pe trecere, înregistrează și decodează cu SatDump și păstrează înregistrările 21 de zile; în timpul fiecărei treceri oprește Plane Watcher. Plane Watcher rulează readsb și tar1090 cu radarul de ploaie RainViewer, în Docker, în spatele Traefik. Ieșiri: un rezumat al trecerilor pe Discord în fiecare dimineață la 08:00, cu alerte ISS SSTV, imagini ale Pământului pe worker și harta publică de pe planes.raduhhr.xyz printr-un tunel Cloudflare, cu o pagină de mentenanță cât timp se înregistrează o trecere.",
            caption: "diagramă // un receptor, doi watcheri"
          }
        ]
      },
      {
        heading: "Un singur receptor, folosit de amândoi",
        items: [
          { label: "un receptor", text: "Ambii watcheri folosesc același SDR. ADS-B se oprește pentru fiecare fereastră de satelit și pornește la loc după." },
          { label: "de ce", text: "Fără al doilea dongle, fără hardware irosit și mai puțină căldură decât o scanare toată ziua." },
          { label: "drumul", text: "RTL-SDR, apoi înregistrarea în SatDump, imaginile corectate și programul pe Discord." },
          { label: "rulează pe", text: "Predicții orbitale, timere systemd, profiluri de decodare și curățare automată." }
        ]
      },
      {
        heading: "Imagine meteo captată",
        body: "Aceasta e o trecere reală a unui satelit meteo, captată de pe un deal din Cluj-Napoca: Europa, Marea Neagră și Africa de Nord, în direct de la satelitul rusesc Meteor M2-4, pe orbită polară, pe 137,9 MHz. Decodată pe hardware-ul meu, urmărită și notificată de serverul meu.",
        images: [
          {
            alt: "Imagine de la satelitul meteo Meteor M2-4, captată și decodată lângă Cluj-Napoca.",
            caption: "meteor m2-4 // imagine meteo corectată"
          }
        ]
      },
      {
        heading: "Înainte și după răsărit",
        body: "Două treceri ale aceluiași satelit, la o zi și jumătate distanță. Pe 8 iulie la 05:17 a trecut înainte de răsărit: în imaginea în culori false din SatDump partea de noapte rămâne un albastru-gri uniform și doar norii din dreapta prind prima lumină. Pe 9 iulie la 16:20 trecerea de după-amiază arată Italia, Corsica, Sardinia, Adriatica și Alpii în plină zi.",
        images: [
          {
            alt: "Două treceri Meteor M2-4, una sub alta. Sus: 8 iulie 2026 în zori, în culori false, o parte de noapte albastru-gri închis cu vârfuri de nori luminate de soare în dreapta. Jos: 9 iulie 2026 ziua, în culori naturale, cu granițe peste Italia, Corsica, Sardinia, Adriatica și Alpi.",
            caption: "meteor m2-4 // 8 iulie 05:17 înainte de răsărit, 9 iulie 16:20 ziua"
          }
        ]
      },
      {
        heading: "Planificarea și recepția trecerilor",
        items: [
          { label: "predicție", text: "Datele orbitale TLE publice prezic când trece un satelit deasupra Clujului." },
          { label: "recepție", text: "Depinde de poziția antenei și de un cer liber, așa că testez și captări pe teren, nu doar drumul programat." },
          { label: "verificare", text: "Fiecare imagine decodată e comparată cu trecerea prezisă." }
        ],
        images: [
          {
            alt: "Harta benzii acoperite de orbita satelitului, folosită pentru planificarea trecerilor.",
            caption: "orbită // banda prezisă a satelitului"
          },
          {
            alt: "Antena RTL-SDR pe un trepied, afară, pe un deal lângă Cluj-Napoca.",
            caption: "pe teren // antena pe deal"
          }
        ]
      },
      {
        heading: "Plane Watcher",
        items: [
          { label: "stack", text: "readsb și tar1090, într-un stack Docker administrat cu Ansible pe Tresor." },
          { label: "harta publică", text: "planes.raduhhr.xyz arată avioanele de deasupra Clujului și din regiune." },
          { label: "strat meteo", text: "S-a dovedit neașteptat de util: ori de câte ori văd un avion, îl caut pe telefon. Radarul de ploaie acoperă toată lumea, așa că văd precipitațiile oriunde, oricând apar." }
        ],
        images: [
          {
            alt: "Harta live ADS-B a avioanelor deasupra Clujului, cu strat meteo.",
            caption: "live // avioane + strat meteo"
          },
          {
            alt: "Harta live ADS-B a Clujului, cu lista avioanelor deschisă alături.",
            caption: "live // hartă + lista avioanelor"
          },
          {
            alt: "Panoul în terminal al Plane Watcher pentru serviciul ADS-B.",
            caption: "tui // panoul plane watcher"
          }
        ]
      },
      {
        heading: "Satellite Watcher",
        body: "În fiecare zi, Satellite Watcher rulează singur tot lanțul:",
        items: [
          { text: "Reîmprospătează TLE-urile și alege ferestrele de trecere." },
          { text: "Pornește SDR-ul la momentul potrivit și înregistrează prin SatDump." },
          { text: "Decodează semnalul și generează imaginile." },
          { text: "Ține sub control cât se păstrează." },
          { text: "Se ocupă și de evenimentele ISS SSTV și poate fi ajustat la cerere." }
        ],
        images: [
          {
            alt: "Panoul în terminal al Satellite Watcher, cu detaliile următoarei treceri și sateliții urmăriți.",
            caption: "tui // satellite watcher, privire de ansamblu"
          },
          {
            alt: "Panoul în terminal al Satellite Watcher, cu controalele pentru treceri și captări.",
            caption: "tui // satellite watcher, controale de captare"
          }
        ]
      },
      {
        heading: "Notificări pentru treceri",
        body: "Același watcher postează pe Discord un rezumat al trecerilor următoare, plus alerte pentru evenimentele ISS SSTV. A început ca un rezumat pe două zile, la 20:00, cel de mai jos, iar acum pleacă în fiecare dimineață la 08:00, pentru următoarele 24 de ore. Ferestrele bune se văd înainte să vină, nu sunt descoperite după aceea în loguri.",
        images: [
          {
            alt: "Notificare pe Discord cu trecerile programate ale sateliților meteo deasupra Clujului.",
            caption: "discord // rezumatul trecerilor"
          }
        ]
      }
    ]
  },
  "batch-yt-downloader": {
    title: "Pipeline media",
    cardSummary: "O platformă proprie pentru muzică, filme și seriale. Muzica apreciată pe YouTube ajunge în ordine pe telefon, pentru ascultare offline; monitorizarea, backup-urile și un downloader lansat separat o țin în funcțiune.",
    detailSummary: "Un pipeline media găzduit de mine, pentru colectare automată, descărcări de calitate, curățarea metadatelor, eliminarea duplicatelor, streaming și ascultare offline pe telefon, cu aplicații separate pentru desktop și terminal.",
    linkLabel: "repo aplicație",
    sections: [
      {
        heading: "Ce am construit",
        body: "Apreciez o melodie pe YouTube, iar ea ajunge în biblioteca mea în aceeași ordine și pe telefon, pentru ascultare offline. Aplicațiile BatchYT separate, pentru desktop și terminal, se ocupă de descărcările audio și video la cerere."
      },
      {
        heading: "De la un like la telefonul meu",
        images: [
          {
            alt: "Pipeline-ul media: un like pe YouTube ajunge într-un playlist privat; o preluare la fiecare oră pe serverul Tresor Admin descarcă cel mai bun audio, cu tag-uri și copertă, în ordinea din playlist, și reîmprospătează Jellyfin; Worker-ul servește biblioteca prin Navidrome și Jellyfin, acasă prin LAN sau prin music.raduhhr.xyz pe VPS-ul edge și WireGuard; iPhone-ul păstrează o copie offline; un job de noapte mută piesele de la care am scos like-ul într-o carantină din care le pot recupera.",
            caption: "diagramă // de la un like la telefonul meu"
          }
        ]
      },
      {
        heading: "Automatizarea din Tresor",
        items: [
          { label: "preluare", text: "Un timer systemd pe serverul Admin verifică în fiecare oră playlistul meu privat de like-uri, cu fișierul de cookie-uri ținut în afara Git." },
          { label: "descărcare", text: "yt-dlp ia cel mai bun audio și adaugă tag-uri și copertă. Un fișier de arhivă sare peste ce e deja în bibliotecă." },
          { label: "ordine", text: "Ordinea din playlist se păstrează, așa că biblioteca se citește în ordinea în care am apreciat piesele." },
          { label: "servere", text: "Navidrome face streaming la muzică, iar Jellyfin ține muzică, filme și seriale. Jellyfin e reîmprospătat după fiecare rulare reușită." },
          { label: "acces", text: "Acasă prin LAN, de oriunde altundeva prin music.raduhhr.xyz pe VPS-ul edge și WireGuard." },
          { label: "telefon", text: "Aplicația Navidrome de pe iPhone păstrează o copie offline, așa că muzica merge fără semnal, fără card SD și fără iCloud." },
          { label: "fără like", text: "Un inventar complet, în fiecare noapte, mută din bibliotecă piesele de la care am scos like-ul, într-o carantină din care le pot recupera." }
        ]
      },
      {
        heading: "Aplicația desktop",
        images: [
          {
            alt: "Aplicația desktop BatchYT Downloader, cu interfață grafică.",
            caption: "gui // aplicația desktop"
          }
        ]
      },
      {
        heading: "Două moduri de lucru",
        items: [
          { label: "aplicație desktop", text: "O aplicație PySide6 rulează descărcările într-un worker în fundal, în timp ce logul curge în fereastră." },
          { label: "terminal", text: "Merge în Docker Desktop sau nativ, fără să pretindă că un job local are nevoie de o aplicație web." }
        ]
      },
      {
        heading: "Disciplina actualizărilor",
        body: "Drumul de lansare e partea cea mai solidă tehnic. Un tag de versiune declanșează totul:",
        items: [
          { text: "Un runner Windows împachetează aplicația cu PyInstaller și construiește installerul cu Inno Setup." },
          { text: "`update.json` notează versiunea și hash-ul ei SHA256." },
          { text: "Un utilizator de deploy cu drepturi restrânse mută fișierele în folderul nginx de pe VPS-ul Tresor." },
          { text: "Manifestul e publicat ultimul, așa că aplicațiile instalate nu văd niciodată o actualizare înainte să existe installerul." }
        ]
      },
      {
        heading: "Drumul de lansare",
        images: [
          {
            alt: "Drumul de lansare și actualizare BatchYT Downloader: un tag de versiune construiește installerul și manifestul cu hash pe un runner Windows, un job Ubuntu verifică hash-ul și îl urcă în staging, un script de promovare pe VPS-ul edge îl verifică din nou și publică întâi installerul și la final manifestul; aplicația caută actualizări, verifică hash-ul descărcării și se reinstalează.",
            caption: "diagramă // drumul de lansare și actualizare"
          },
          {
            alt: "Profilul Docker al BatchYT Downloader în terminal.",
            caption: "tui // profilul docker"
          }
        ]
      },
      {
        heading: "Dovada artefactelor",
        images: [
          {
            alt: "Dovada pentru BatchYT Downloader: installerul și manifestul.",
            caption: "dovadă // installer + manifest"
          }
        ]
      }
    ]
  },
  "tresor-index": {
    title: "Tresor Index - Platformă de date",
    cardSummary: "O platformă de date găzduită de mine, care colectează și păstrează știri, tehnologie, anunțuri imobiliare din toată țara și joburi, ca istoric căutabil, nu ca rezultat de scraper aruncat după folosire.",
    detailSummary: "Colectori configurabili alimentează o arhivă PostgreSQL cu versiuni, cu starea surselor, eliminarea duplicatelor, observații, API-uri, dashboard-uri și peste 300.000 de înregistrări stocate.",
    sections: [
      {
        heading: "Ce am construit",
        body: "Tresor Index transformă colectarea recurentă într-un produs de date durabil. În loc de scrapere izolate, țin în PostgreSQL definițiile surselor, rulările, elementele, versiunile, observațiile și înregistrările puse în carantină. Programarea, validarea, eliminarea duplicatelor și urmărirea schimbărilor fac arhiva utilă atât pentru aplicații publice, cât și pentru analiză privată."
      },
      {
        heading: "Dovada din CLI",
        images: [
          {
            alt: "Panoul tresor-index-cli al Tresor Index, în terminal.",
            caption: "tui // panoul tresor-index-cli"
          }
        ]
      },
      {
        heading: "Harta sistemului",
        images: [
          {
            alt: "Cum rulează Tresor Index: aproximativ 90 de surse de știri, imobiliare și joburi, definite în Ansible, alimentează un planificator cu ritm controlat și colectori care scriu în PostgreSQL; Grafana, portalul de joburi, rapoartele de vineri și backup-urile zilnice citesc din el, vot-parlament folosește același server de baze de date, iar tresor-index-cli controlează rulările.",
            caption: "diagramă // cum rulează și fluxul de date"
          }
        ]
      },
      {
        heading: "Cum rulează",
        items: [
          { label: "containere", text: "O imagine pentru aplicație, un container Postgres și un container pentru planificator." },
          { label: "rețea", text: "Baza de date rămâne în rețeaua Docker internă. Doar planificatorul are ieșire spre internet, ca să aducă sursele." },
          { label: "surse", text: "Configurarea surselor e sincronizată din Ansible, deci un feed RSS nou e de obicei o schimbare de configurare, nu un rebuild." }
        ]
      },
      {
        heading: "Lucrul de zi cu zi",
        body: "Playbook-urile și un panou dedicat, `tresor-index-cli`, acoperă munca zilnică fără să umblu manual în baza de date:",
        items: [
          { text: "Deploy și status." },
          { text: "Lista surselor și rulări individuale pe o sursă." },
          { text: "Cele mai noi anunțuri și rezumate pe cartiere." }
        ]
      },
      {
        heading: "Ce surse acoperă",
        items: [
          { label: "registru", text: "Aproximativ 90 de surse: știri din România, din lume și de tehnologie, plus case și apartamente de vânzare din toată țara, de pe OLX, Storia, Publi24 și Romimo." },
          { label: "imobiliare", text: "Loturi limitate la fiecare 30 de minute. Căutările plafonate sunt împărțite pe județ și preț, iar o coadă salvată reia completarea de unde a rămas." },
          { label: "cursoare sigure", text: "Un cursor avansează doar după ce scrierile lotului lui au reușit." },
          { label: "observații", text: "Se păstrează prețul, suprafața, camerele, locația, starea și tipul vânzătorului, iar Grafana citește fapte stocate în loc să reia paginile." },
          { label: "parlament", text: "Colectarea din parlament s-a mutat în colectorul propriu al vot-parlament." }
        ]
      },
      {
        heading: "Portalul de joburi",
        body: "jobs.raduhhr.xyz rulează pe aceiași colectori.",
        items: [
          { label: "surse", text: "Paginile publice de cariere ale companiilor și căutări LinkedIn prin rotație, cu ritm controlat pe fiecare site, pauze între reîncercări și circuit breakers." },
          { label: "potrivire", text: "Un evaluator determinist clasifică fiecare anunț după un profil privat de candidat și citează anunțul ca dovadă. Nu e implicat niciun LLM." },
          { label: "evidență", text: "Lângă potriviri stă o evidență a aplicărilor." },
          { label: "acces", text: "Profilurile individuale le permit câtorva prieteni să intre prin Cloudflare Access și să vadă doar potrivirile și evidența lor." }
        ]
      },
      {
        heading: "Rapoarte săptămânale",
        items: [
          { label: "program", text: "Rezumatele zilnice au devenit trei rapoarte de vineri: știri din România, tehnologie și imobiliare." },
          { label: "conținut", text: "Titlurile înrudite sunt grupate, sursele sunt echilibrate, iar starea feed-urilor e raportată." },
          { label: "livrare", text: "Planul de livrare e fixat întâi în PostgreSQL, așa că o trimitere eșuată reia doar părțile netrimise, nu tot raportul." }
        ]
      },
      {
        heading: "Rezumatul anunțurilor",
        images: [
          {
            alt: "Notificare Tresor Index pe Discord, cu un rezumat de anunțuri imobiliare de pe OLX.",
            caption: "discord // rezumat anunțuri olx"
          }
        ]
      },
      {
        heading: "Dashboard-uri",
        images: [
          {
            alt: "Privirea de ansamblu asupra știrilor din Tresor Index, în Grafana.",
            caption: "grafana // știri, privire de ansamblu"
          },
          {
            alt: "Dashboard-ul imobiliar Tresor Index: 270.966 de anunțuri indexate, prețul median cerut, anunțuri noi, schimbări de preț, starea și progresul fiecărei surse, anunțuri pe zone și cele mai noi anunțuri.",
            caption: "grafana // anunțuri imobiliare"
          }
        ]
      },
      {
        heading: "Feed-uri",
        images: [
          {
            alt: "Știrile din România în Tresor Index, în Grafana.",
            caption: "grafana // știri din românia"
          },
          {
            alt: "Știrile de tehnologie în Tresor Index, în Grafana.",
            caption: "grafana // știri de tehnologie"
          }
        ]
      },
      {
        heading: "Observabilitate read-only",
        items: [
          { text: "Grafana se conectează printr-un rol read-only în baza de date." },
          { text: "Dashboard-urile de știri, tehnologie și imobiliare sunt separate." },
          { text: "Starea surselor și observațiile extrase se văd fără ca baza de date să fie expusă public." }
        ]
      }
    ]
  },
  "vot-parlament": {
    title: "Platforme de transparență civică",
    cardSummary: "vot-parlament.ro face voturile din Parlamentul României ușor de căutat, iar fiecare cifră duce înapoi la o pagină oficială. Varianta pentru administrația locală, ce face primăria?, e un MVP în lucru.",
    detailSummary: "vot-parlament.ro conține peste 36.000 de voturi în plen din 2006 încoace și 24.500 de proiecte de lege, cu membrii tuturor legislaturilor din 1990, colectate din pagini oficiale după reguli fixe. ce face primăria?, varianta pentru administrația locală, e un MVP în lucru.",
    linkLabel: "parlament",
    secondaryLinkLabel: "primării",
    sections: [
      {
        heading: "Arhiva publică",
        body: "Am construit vot-parlament.ro ca istoricul voturilor din Parlamentul României să fie mai ușor de verificat.",
        items: [
          { label: "căutare", text: "Voturile în plen din Camera Deputaților, Senat și ședințele comune, după proiect de lege, parlamentar, partid sau județ." },
          { label: "voturi", text: "Fiecare vot începe cu rezultatul oficial într-o propoziție și un hemiciclu, loc cu loc." },
          { label: "proiecte", text: "Proiectele de lege își arată etapele din dosar." },
          { label: "rezumate", text: "Rezumatele scurte scrise de AI sunt marcate ca automate și duc la textul oficial, care rămâne referința." }
        ]
      },
      {
        heading: "Cum rulează",
        images: [
          {
            alt: "Cum rulează vot-parlament.ro: Camera Deputaților, Senatul și legislatie.just.ro alimentează un planificator pe Worker-ul Tresor, care arhivează fiecare pagină înainte să o parseze după reguli fixe; PostgreSQL stochează voturile, pozițiile fiecărui parlamentar, dosarele și capturile brute; un strat FastAPI read-only, cu un cache de o oră, ajunge la frontend-ul Astro de pe VPS-ul edge prin WireGuard, iar vizitatorii vin prin Cloudflare. Verificările programate rulează backup-urile, reîmprospătarea Ce urmează, un validator, scanări de acoperire și registrul parlamentarilor. ce face primăria? e un MVP separat, construit la fel.",
            caption: "diagramă // cum rulează vot-parlament"
          }
        ]
      },
      {
        heading: "Fața publică",
        images: [
          {
            alt: "Pagina principală vot-parlament.ro, cu căutare, ultima săptămână de plen și voturile recente.",
            caption: "ui // pagina principală"
          }
        ]
      },
      {
        heading: "Proiecte de lege și voturi",
        images: [
          {
            alt: "Pagina unui proiect de lege pe vot-parlament.ro, cu etapele din dosar și un rezumat scris de AI, marcat ca automat.",
            caption: "ui // proiect de lege"
          },
          {
            alt: "Pagina unui vot pe vot-parlament.ro, cu rezultatul oficial și un hemiciclu cu fiecare loc.",
            caption: "ui // detaliile votului"
          }
        ]
      },
      {
        heading: "Pagini de verificare",
        images: [
          {
            alt: "Pagina unui parlamentar pe vot-parlament.ro, cu prezența și o bandă cu voturile recente.",
            caption: "ui // profilul unui politician"
          },
          {
            alt: "Pagina principală vot-parlament.ro în modul întunecat.",
            caption: "ui // mod întunecat"
          }
        ]
      },
      {
        heading: "Pagini noi",
        images: [
          {
            alt: "Pagina Ce urmează pe vot-parlament.ro, cu proiectele de lege care încă așteaptă votul Camerei.",
            caption: "ui // ce urmează"
          },
          {
            alt: "Pagina bugetelor pe vot-parlament.ro, cu fiecare vot pe bugetul de stat și pe bugetul asigurărilor sociale, pe ani.",
            caption: "ui // bugete"
          }
        ]
      },
      {
        heading: "Notificare de vot",
        images: [
          {
            alt: "Notificare vot-parlament.ro pe Discord, cu o actualizare despre voturile din parlament.",
            caption: "discord // actualizare voturi"
          }
        ]
      },
      {
        heading: "Acoperire",
        items: [
          { label: "voturi", text: "Peste 36.000 de voturi în plen, din februarie 2006 încoace." },
          { label: "proiecte", text: "24.500 de proiecte de lege, cu dosarele Senatului din 1990 și ale Camerei din 1992." },
          { label: "oameni", text: "Membrii tuturor legislaturilor din 1990." },
          { label: "bugete", text: "Fiecare buget de stat din 1992." },
          { label: "instanțe", text: "Primele decizii CCR și ÎCCJ, legate de dosarele lor." },
          { label: "goluri", text: "O hartă a acoperirii compară fiecare an cu listele oficiale și numește golurile cunoscute." },
          { label: "ce urmează", text: "Pagina Ce urmează urmărește proiectele care încă așteaptă votul Camerei." }
        ]
      },
      {
        heading: "Stratul de date",
        items: [
          { label: "colector", text: "Un colector și un API dedicate pe Tresor aduc sursele oficiale ale parlamentului, după program, într-o bază de date proprie pe serverul PostgreSQL al Tresor Index." },
          { label: "citiri", text: "Site-ul citește istoricul stocat prin API, în loc să ceară paginile oficiale pentru fiecare vizitator." },
          { label: "surse", text: "Linkurile spre surse se păstrează, așa că oricine poate verifica un vot în arhiva originală." },
          { label: "rezumate", text: "API-ul servește și rezumatele AI, generate din documentele oficiale și verificate automat înainte să fie afișate." }
        ]
      },
      {
        heading: "Starea în producție",
        images: [
          {
            alt: "Voturile din parlament în Grafana, pentru vot-parlament.ro.",
            caption: "grafana // voturi din parlament"
          },
          {
            alt: "Rularea și starea API-ului vot-parlament.ro în Grafana.",
            caption: "grafana // rularea api-ului"
          }
        ]
      },
      {
        heading: "Livrare",
        items: [
          { text: "Ambele site-uri civice rulează independent pe Tresor, fiecare cu API-ul și baza lui de date." },
          { text: "Datele din parlament se actualizează automat." },
          { text: "Datele de la primării ies ca lansări validate, cu versiuni și cu o cale de revenire." },
          { text: "Ambele site-uri păstrează linkurile spre surse și își explică limitele de acoperire." }
        ]
      },
      {
        heading: "ce face primăria? · MVP",
        body: "ce face primăria? face administrația locală ușor de căutat în 1.437 de primării din România. E un MVP și e încă în lucru: indexul și căutarea funcționează, iar numerele și datele sunt încă reconciliate cu documentele sursă.",
        items: [
          { label: "înregistrări", text: "Peste 860.000 de hotărâri de consiliu, proiecte propuse și achiziții publice." },
          { label: "contracte", text: "Detaliile furnizorilor și ale contractelor, acolo unde există." },
          { label: "surse", text: "Fiecare înregistrare duce înapoi la documentul original." }
        ]
      }
    ]
  },
  "dream-sails-migration": {
    title: "Dream Sails (dreamsails.ro)",
    cardSummary: "O migrare completă de pe WordPress pe Astro pentru o firmă de vacanțe pe velier: peste 30 de pagini, vacanțe editabile, cereri primite direct pe site și un site live, deținut de client.",
    detailSummary: "Dream Sails e live pe domeniul propriu, cu vacanțe administrate în Sanity, formulare proprii, un registru privat de rezervări, SEO-ul și emailul păstrate și un proces documentat de lansare și recuperare.",
    linkLabel: "Site live",
    sections: [
      {
        heading: "Problema clientului",
        body: "Dream Sails are nevoie în principal să-și prezinte vacanțele, să primească cereri și să-și poată actualiza singur conținutul. Vechiul site WordPress făcea această treabă simplă lentă, scumpă și mai greu de întreținut decât era cazul."
      },
      {
        heading: "Site-ul live",
        images: [
          { alt: "Pagina principală Dream Sails, live.", caption: "live // pagina principală" },
          { alt: "Catalogul de vacanțe Dream Sails, cu filtre.", caption: "live // catalogul de vacanțe" },
          { alt: "Pagina de cerere de rezervare Dream Sails, cu formular propriu.", caption: "live // formular de rezervare propriu" },
          { alt: "Pagina de charter Dream Sails, cu căutarea de ambarcațiuni și motivele pentru care merită rezervat prin echipă.", caption: "după lansare // căutare charter" },
          { alt: "Pagina Despre noi a Dream Sails, cu fotografia echipei și povestea începutului comunității.", caption: "după lansare // pagina despre noi" }
        ]
      },
      {
        heading: "Conținut editabil",
        body: "Echipa editează în Sanity Studio tot ce citesc vizitatorii. QA și Producția au dataset-uri și spații de lucru separate, așa că o schimbare poate fi verificată pe site-ul de test înainte să devină publică.",
        items: [
          { label: "vacanțe", text: "Fiecare vacanță are datele, prețul, itinerariul, opririle pe hartă și galeria ei, iar lista arată dintr-o privire care vacanțe urmează și care s-au încheiat." },
          { label: "recenzii", text: "Recenziile oaspeților sunt un tip de conținut separat, așa că echipa le adaugă fără să atingă vreo pagină." },
          { label: "setări site", text: "Telefonul, emailul, WhatsApp, datele firmei și linkurile sociale se editează o singură dată și se folosesc pe tot site-ul." },
          { label: "avansat", text: "Opțiunile formularului de rezervare stau într-un folder separat, administrat de mine, ca o editare obișnuită să nu poată strica cererile." }
        ],
        images: [
          {
            alt: "Sanity Studio pentru Dream Sails, în spațiul de lucru QA: foldere pentru vacanțe, recenzii, setările site-ului și un folder avansat administrat de Radu, cu lista vacanțelor care arată datele și starea: urmează sau încheiată.",
            caption: "sanity studio // spațiul qa"
          }
        ]
      },
      {
        heading: "Migrare și funcționare",
        images: [
          {
            alt: "Cum rulează Dream Sails: editorii publică în Sanity, iar hook-urile de deploy pe fiecare dataset reconstruiesc Cloudflare Pages, întâi QA; formularele vizitatorilor trec de Turnstile într-o Pages Function, ajung la un Worker privat de email printr-un service binding și intră în inboxul proprietarului, cu D1 și MailerLite ca evidență; un Worker de backup copiază D1, Sanity și MailerLite în R2 și reconstruiește site-ul în fiecare noapte.",
            caption: "diagramă // publicare, cereri, recuperare"
          }
        ]
      },
      {
        heading: "Ce am construit",
        items: [
          { label: "cereri", text: "Contactul, cererile de vacanță și abonarea la newsletter rămân pe site. O Pages Function verifică Turnstile și predă fiecare cerere unui Worker privat de email, un registru D1 protejat păstrează cererile de vacanță, iar MailerLite se ocupă de abonări." },
          { label: "migrare", text: "Toate cele șapte adrese vechi de vacanțe și-au păstrat URL-ul, paginile redenumite au primit redirecturi explicite, iar pozele vechi relevante au rămas. DNS-ul de email s-a mutat separat de site, așa că mailurile existente și site-ul de cursuri au rămas în funcțiune." },
          { label: "căutare charter", text: "Închirierea de ambarcațiuni rulează pe widgetul de căutare al furnizorului. L-am ținut deoparte până a meritat să fie pornit, iar odată cu noul an a intrat live pe pagina de charter." },
          { label: "lansări", text: "Conținutul se publică întâi pe QA, iar producția trece printr-un flux de publicare protejat." },
          { label: "backup", text: "Un singur Worker Cloudflare gratuit copiază zilnic registrul D1 și conținutul și pozele din Sanity în R2, iar MailerLite o dată pe trimestru, și ne trimite email amândurora când o rulare eșuează. Restaurările sunt documentate și testate." },
          { label: "rebuild de noapte", text: "Același Worker reconstruiește site-ul în fiecare noapte, așa că prețurile cu dată și rezervările închise se aplică la timp." },
          { label: "hostingul vechi", text: "Hostingul WordPress a fost închis, iar arhiva lui e păstrată în R2." }
        ]
      },
      {
        heading: "Predarea către proprietar",
        items: [
          { text: "Un document de predare acoperă cine deține conținutul, emailul, formularele, accesul de administrare, lansările, backup-urile și recuperarea." },
          { text: "Un hub de administrare protejat leagă serviciile pe care le folosește echipa." },
          { text: "Administratorii văd și șterg cererile de rezervare într-un registru privat." },
          { text: "Un ghid de editare în Sanity e verificat cu felul în care se comportă de fapt site-ul." },
          { text: "Un ghid despre SEO duce la metricile Google pentru site." }
        ],
        images: [
          {
            alt: "Hubul de administrare Dream Sails: carduri cu linkuri grupate pe conținut și verificări, Google și vizitatori, rapoarte și infrastructură, cereri și comunicare. O adresă de email a clientului și un serviciu terț sunt blurate.",
            caption: "hub de administrare // toate serviciile într-un loc"
          }
        ]
      },
      {
        heading: "Părerea clientului",
        body: "„Radu ne-a făcut website-ul dreamsails.ro cel nou care e mult superior celui vechi, e mult mai rapid, arată profesional, conține multă informație din care o bună parte e creată de el, inclusiv pagini noi, avem și o parte de administrare complexă. Sunt foarte mulțumit, clienților le place, recomand din suflet!” Paul Popa, Dream Sails, într-o recenzie pe Google."
      }
    ]
  },
  "client-website-migration": {
    title: "Show For Everyone (showforeveryone.com)",
    cardSummary: "Un înlocuitor pentru Squarespace, pentru spectacolele de stradă ale lui Stefan Florescu și proiectul lui comunitar Show For Everyone, acum live pe domeniul propriu, în conturile lui.",
    detailSummary: "showforeveryone.com rulează pe Astro și Cloudflare Pages, cu evenimente și galerii administrate în Sanity, două fluxuri de cereri protejate cu Turnstile, un hub de administrare protejat și lansări pe QA și producție conduse din Git.",
    linkLabel: "Site live",
    sections: [
      {
        heading: "Problema clientului",
        body: "Stefan face spectacole de stradă cu freestyle football și diabolo la festivaluri și evenimente și conduce Show For Everyone, care duce spectacole live la copiii din comunități izolate. Site-ul lui era pe Squarespace. Avea nevoie de un singur site al lui pentru amândouă, cu drumuri clare pentru rezervări și conținut pe care să-l poată actualiza singur."
      },
      {
        heading: "Site-ul în producție",
        images: [
          { alt: "Pagina principală Show For Everyone, cu Stefan Florescu.", caption: "live // pagina principală" },
          { alt: "Pagina cu spectacolele Show For Everyone.", caption: "live // spectacole" },
          { alt: "Pagina proiectului comunitar Show For Everyone.", caption: "live // proiectul comunitar" }
        ]
      },
      {
        heading: "Conținut editabil",
        body: "Stefan editează o listă simplă de evenimente în propriul proiect Sanity.",
        items: [
          { label: "câmpuri", text: "Titlu, categorie, loc, descriere, copertă și poze în ordine." },
          { label: "pagini", text: "Fiecare eveniment devine o pagină de galerie cu adresă stabilă, în secțiunea potrivită a site-ului." },
          { label: "siguranță", text: "Un eveniment migrat care lipsește oprește build-ul, în loc să publice o pagină stricată." },
          { label: "publicare", text: "Un webhook la publicare pornește GitHub Action-ul care reconstruiește și publică site-ul." }
        ]
      },
      {
        heading: "Cereri",
        items: [
          { label: "două formulare", text: "Rezervările de spectacole plătite și ofertele de a găzdui proiectul comunitar au formulare separate." },
          { label: "anti-spam", text: "O Pages Function verifică un token Turnstile." },
          { label: "livrare", text: "Apelează un Worker privat de email printr-un service binding, care îi trimite lui Stefan de pe adresa site-ului." }
        ]
      },
      {
        heading: "Hub de administrare",
        items: [
          { label: "linkuri", text: "O pagină mică leagă toate serviciile pe care le folosește Stefan." },
          { label: "acces", text: "Cloudflare Access o protejează cu coduri pe email." },
          { label: "a doua verificare", text: "Middleware-ul din Pages verifică și el tokenul Access pe fiecare cale de administrare, inclusiv pe aliasurile codate, și refuză accesul dacă îi lipsesc setările." }
        ]
      },
      {
        heading: "Migrare și predare",
        items: [
          { label: "lansare", text: "Live din 6 noiembrie 2026." },
          { label: "proprietate", text: "Repository-ul, proiectul Cloudflare Pages, zona DNS, rutarea emailului și conținutul din Sanity s-au mutat toate în conturile lui Stefan." },
          { label: "conținut", text: "53 de intrări media migrate, fără referințe stricate." },
          { label: "linkuri", text: "Opt adrese vechi fac redirect, iar previzualizările nu apar în căutări." },
          { label: "revenire", text: "Înregistrările DNS și conținutul originale rămân disponibile pentru revenire." }
        ]
      },
      {
        heading: "Viteză",
        items: [
          { text: "Videoclipurile arată postere locale și încarcă YouTube doar la click." },
          { text: "Telefoanele primesc un video de deschidere mai mic." },
          { text: "Fișierele statice pleacă cu headere de cache și de securitate." }
        ]
      }
    ]
  },
  "portfolio-website": {
    title: "Site personal",
    cardSummary: "Un produs personal cu trei experiențe distincte: proiecte tehnice, site-uri pentru clienți și o arhivă de fotografie, construit și operat pe infrastructura mea.",
    detailSummary: "Un singur site Astro prezintă munca mea tehnică și pentru clienți, alături de o arhivă de fotografie administrată în Sanity. Cloudflare, nginx, GitHub Actions și un Worker separat pentru contact susțin partea publică.",
    sections: [
      {
        heading: "Trei fețe publice",
        images: [
          {
            alt: "Pagina principală a site-ului personal, cu secțiunile DevOps, WebDev și Photo.",
            caption: "captură ui // pagina principală"
          }
        ]
      },
      {
        heading: "Cum e servit",
        items: [
          { label: "un build", text: "Un singur build Astro static, cu trei intrări: `/devops` pentru infrastructură și suport, `/webdev` pentru ofertele de site-uri pentru clienți și `/photo` pentru arhiva de fotografie." },
          { label: "servire", text: "Cloudflare stă în fața domeniului, iar nginx de pe VPS-ul Tresor servește fișierele construite." },
          { label: "javascript", text: "JavaScript-ul din browser se ocupă doar de interacțiune: teme, ferestre, lightbox-uri, starea navigației și trimiterea formularului." }
        ]
      },
      {
        heading: "Fețele publice de acum",
        images: [
          {
            alt: "Secțiunea WebDev a site-ului personal, cu oferta pentru clienți și exemple de lucrări.",
            caption: "captură ui // oferta webdev"
          },
          {
            alt: "Secțiunea Photo a site-ului personal, cu arhiva de albume.",
            caption: "captură ui // arhiva foto"
          }
        ]
      },
      {
        heading: "Refacerea webdev",
        body: "În noiembrie am refăcut partea de webdev în jurul site-urilor pentru firme mici din Cluj-Napoca:",
        items: [
          { text: "Trei studii de caz, din site-uri live de clienți." },
          { text: "Un ghid de prețuri." },
          { text: "Pagini în română și engleză." },
          { text: "Breadcrumbs și date despre firmă pentru căutările locale." },
          { text: "Scripturi împachetate cu nume care conțin hash-ul, așa că un deploy nu servește niciodată cod vechi din cache-ul static de șapte zile." }
        ]
      },
      {
        heading: "Conținutul din Photo Admin",
        body: "Arhiva de fotografie s-a mutat de la datele de album ținute în repository la Photo Admin, o mică interfață de editare pe Sanity.",
        items: [
          { label: "se editează acolo", text: "Titlurile albumelor, notițele, copertele, lista ordonată a pozelor, textele alternative, descrierile, tag-urile și decupajele." },
          { label: "rămân în astro", text: "Rutarea, structura paginilor, comportamentul galeriei, CSS-ul, metadatele și identitatea vizuală publică." }
        ]
      },
      {
        heading: "Ciclul de publicare",
        items: [
          { label: "declanșare", text: "Publicarea unui album trimite un webhook din Sanity la GitHub Actions, ca repository dispatch." },
          { label: "build", text: "Workflow-ul de deploy existent reconstruiește Astro cu cel mai nou conținut publicat și trimite fișierele pe VPS ca de obicei." },
          { label: "static", text: "Publicarea nu modifică niciodată direct serverul live." },
          { label: "rezervă", text: "Dacă Sanity nu e disponibil când lucrez local, adaptorul revine la conținutul original din repository." }
        ]
      },
      {
        heading: "Cum rulează",
        images: [
          {
            alt: "Cum rulează site-ul personal: vizitatorii ajung la paginile Astro statice prin Cloudflare și nginx pe edge-ul de la Hetzner, formularul de contact trimite la un Worker Cloudflare care verifică originea, Turnstile și o limită de rată înainte să trimită prin AWS SES, iar Photo Admin din Sanity alimentează albumele foto.",
            caption: "diagramă // pagini, formular, conținut"
          }
        ]
      },
      {
        heading: "Drumul formularului de contact",
        body: "Formularul de contact nu trimite direct la VPS. Un Worker Cloudflare separat se ocupă de partea riscantă, așa că site-ul static rămâne simplu:",
        items: [
          { text: "Verificarea originii." },
          { text: "Verificarea Turnstile." },
          { text: "Limitarea ratei, pe KV." },
          { text: "Livrarea prin SES." }
        ]
      },
      {
        heading: "Drumul de deploy",
        images: [
          {
            alt: "Drumul de deploy al site-ului personal: un push pe main, publicarea unui album în Sanity sau o rulare manuală pornesc un singur workflow GitHub Actions, care construiește Astro și trimite fișierele prin rsync peste SSH la nginx pe edge-ul de la Hetzner; Ansible din Tresor administrează vhost-ul și TLS, iar Terraform din Tresor administrează zona Cloudflare.",
            caption: "diagramă // drumul de deploy"
          }
        ]
      }
    ]
  },
  "alin-rusu-portfolio": {
    title: "Alin Rusu (alinrusu.xyz)",
    cardSummary: "Un portofoliu video în care lucrările noi sunt organizate pe YouTube și apar în galerii clare: long form, short form și assistant editor.",
    detailSummary: "Clientul își actualizează site-ul prin playlisturile de YouTube pe care le știe deja, nu printr-un CMS separat; frontend-ul Astro transformă conținutul ordonat în pagini de lucrări clare.",
    linkLabel: "Site live",
    sections: [
      {
        heading: "Cum e gândit",
        body: "Site-ul a fost gândit de la început ca un portofoliu video concentrat: lucrările long form, short form și de assistant editor stau pe pagini separate, ca vizitatorii să vadă direct categoria potrivită, nu un singur zid amestecat de clipuri."
      },
      {
        heading: "Cum lucrează proprietarul",
        items: [
          { label: "încărcare", text: "Alin urcă lucrările terminate pe YouTube și ordonează playlisturile cum vrea să se citească portofoliul." },
          { label: "actualizare", text: "Un Worker Cloudflare programat verifică playlisturile în fiecare oră și cere un build nou doar când se schimbă ceva." },
          { label: "rezultat", text: "O lucrare nouă ajunge pe site fără ca cineva să ruleze un deploy. YouTube funcționează ca un mic CMS, fără un panou de administrare separat." }
        ]
      },
      {
        heading: "Privire de ansamblu",
        images: [
          {
            alt: "Cum rulează portofoliul video: un build sincronizează trei playlisturi YouTube într-un site Astro static, servit de un singur Worker Cloudflare; un cron din același Worker compară playlisturile în fiecare oră și apelează un deploy hook când se schimbă; formularul de contact trimite la /api/contact, care verifică Turnstile, limitează rata și îi trimite email lui Alin.",
            caption: "diagramă // servire, actualizare, contact"
          }
        ]
      },
      {
        heading: "Grila de lucrări",
        images: [
          {
            alt: "Captură din portofoliul video: grila de lucrări de pe pagina principală.",
            caption: "captură ui // grila de pe pagina principală"
          }
        ]
      },
      {
        heading: "Pagini",
        images: [
          {
            alt: "Captură din portofoliul video: o pagină alimentată dintr-un playlist.",
            caption: "captură ui // pagină din playlist"
          },
          {
            alt: "Captură din portofoliul video: panoul de contact.",
            caption: "captură ui // panoul de contact"
          }
        ]
      },
      {
        heading: "Predare",
        items: [
          { label: "partea mea", text: "Structura platformei, frontend-ul și drumul de build." },
          { label: "partea lui", text: "Ritmul conținutului." },
          { label: "de ce", text: "Site-ul crește în continuare fără ca fiecare modificare nouă să devină o cerere de dezvoltare." }
        ]
      },
      {
        heading: "Părerea clientului",
        body: "„S-a mișcat rapid, a ținut cont de toate dorințele mele și a livrat exact ce mi-am dorit.” Alin Rusu, într-o recenzie pe Google."
      }
    ]
  },
  "ai-chatbot": {
    title: "Automatizări AI pentru suport",
    cardSummary: "Cinci agenți Rovo de-a lungul ciclului de viață al tichetelor din Jira Service Management la CELUM, de la verificarea cererilor noi la ciorne pentru baza de cunoștințe, testați cu propriul meu runner Playwright. A pornit dintr-un MVP de asistent în Teams la Steelcase.",
    detailSummary: "La CELUM construiesc împreună cu echipa agenți Atlassian Rovo care verifică, clasifică, rezumă și transformă tichetele de suport în cunoștințe, cu un om care aprobă fiecare pas și un runner Playwright care testează fiecare schimbare. A început ca un singur asistent în Teams la Steelcase.",
    statusLabel: "în lucru",
    sections: [
      {
        heading: "De la un asistent la un pipeline de suport",
        body: "La Steelcase am construit un singur lucru: un asistent în Teams care răspundea din baza de cunoștințe. La CELUM, scopul e tot ciclul de suport. Agenții verifică cererile noi, sugerează cum să fie clasificate, rezumă tichetele închise, găsesc problemele recurente pe care baza de cunoștințe nu le acoperă și scriu ciornele articolelor care lipsesc. Îl construiesc împreună cu șeful echipei de suport, care aduce perspectiva de produs, reglează acuratețea, conturează faza de cunoștințe și aprobă ce intră live."
      },
      {
        heading: "Pipeline-ul de agenți",
        images: [
          {
            alt: "Două faze de agenți Rovo în Jira Service Management: completitudinea cererii și tipul de lucru ajung la un inginer de suport; tichetele închise trec printr-un rezumator, un bibliotecar al bazei de cunoștințe, un pas de aprobare, un creator de articole și o publicare revizuită. Un runner Playwright testează agenții dedesubt.",
            caption: "diagramă // pipeline-ul de agenți"
          }
        ]
      },
      {
        heading: "Cei cinci agenți",
        items: [
          { label: "completitudinea cererii", text: "Verifică dacă o cerere nouă are câmpurile, produsele și versiunile de care are nevoie suportul, apoi spune dacă e gata, dacă trebuie o întrebare pentru client sau dacă trebuie corectat un câmp." },
          { label: "tipul de lucru", text: "Sugerează dacă un tichet e de suport, un bug, o cerere de funcționalitate sau o cerere de serviciu și explică de ce, ca inginerul să accepte sau să schimbe." },
          { label: "rezumator", text: "Transformă un tichet închis într-o înregistrare JSON fixă, cu șapte câmpuri. Rulează fără unelte și fără surse externe, așa că poate folosi doar ce e în tichet." },
          { label: "bibliotecar kb", text: "Grupează rezumatele pe probleme recurente, verifică dacă baza de cunoștințe le acoperă deja și ține o listă de urmărit cu tiparele care nu sunt încă destul de frecvente." },
          { label: "creator kb", text: "Scrie ciorna unui articol standard pentru un gol aprobat și o pregătește pentru revizuire. Nimic nu se publică fără să-l citească un om." }
        ]
      },
      {
        heading: "Ce a fost partea mea",
        items: [
          { text: "Am scris specificațiile inițiale pentru toți cei cinci agenți și playbook-urile pentru verificarea și triajul cererilor." },
          { text: "Am construit un runner în Node.js și Playwright care folosește ecranele reale din Jira Service Management și Rovo, în sandbox și în producție, validează JSON-ul, repară formatarea și reîncearcă într-o sesiune nouă." },
          { text: "Am rulat teste de regresie pe sute de tichete reale, cu rulări de peste 200 de tichete odată, după fiecare schimbare de prompt." },
          { text: "Am măsurat cât poate procesa un agent într-o sesiune înainte să se oprească și cât costă rulările în masă." },
          { text: "Am reprodus un defect Rovo în care o conversație cu un agent trecea fără niciun avertisment în Rovo Chat simplu, fără instrucțiunile lui, și l-am raportat la Atlassian, care l-a escaladat la echipa de dezvoltare." },
          { text: "Am scris ghidul pe care îl folosește toată echipa de suport ca să lucreze cu agenții." }
        ]
      },
      {
        heading: "Testare",
        items: [
          { label: "seturi de referință", text: "Fiecare agent are tichete de referință alese pentru cazurile grele: bug-uri care nu se pot reproduce, cereri facturabile, clienți cu mai multe produse și conversații în germană și engleză." },
          { label: "verificări", text: "Rezultatele sunt verificate după o schemă și testate în producție." },
          { label: "regresie", text: "Fiecare schimbare de prompt e urmată de o rulare completă." },
          { label: "comparație", text: "Agenții au fost comparați cu cei incluși de Atlassian, înainte de a decide unde merită agenți proprii." }
        ]
      },
      {
        heading: "De unde a pornit: Steelcase",
        body: "Înainte de CELUM am construit la Steelcase un MVP de service desk cu AI: doi asistenți în Microsoft Teams, peste cunoștințele IT ale companiei. Concluzia principală a modelat tot ce a urmat. Cele mai multe răspunsuri slabe erau o problemă de cunoștințe, nu de asistent, și de aceea pipeline-ul de la CELUM se termină cu munca pe baza de cunoștințe.",
        items: [
          { label: "cunoștințe", text: "Articolele existente din ServiceNow au fost exportate, iar documentele care stăteau în afara bazei de cunoștințe au fost adăugate ca PDF-uri, așa că ambii asistenți citesc din aceeași bibliotecă SharePoint." },
          { label: "doi asistenți", text: "Construiți în Copilot Studio și publicați în Teams: unul le răspunde angajaților în chat, celălalt ajută echipa IT. Amândoi caută în bibliotecă și reformulează răspunsul." },
          { label: "testare", text: "Un tool în Python scris de mine le punea ambilor asistenți aceleași întrebări, din nou și din nou, ca răspunsurile să poată fi comparate între rulări, iar cele slabe urmărite până la sursă." },
          { label: "concluzie", text: "Cele mai multe răspunsuri slabe veneau din conținut învechit, duplicat sau lipsă în baza de cunoștințe, nu din stratul de asistent." },
          { label: "plan de lansare", text: "Testarea a scos la iveală pașii următori, care au intrat în planul de lansare cu echipa de suport pentru America de Nord: sincronizare automată pentru articolele noi, un index de căutare mai bun, un pas care strânge informațiile de bază înainte de răspuns, ciorne de tichet precompletate, o buclă de revizuire a răspunsurilor și curățarea articolelor învechite." }
        ],
        images: [
          {
            alt: "MVP-ul de service desk cu AI de la Steelcase: exporturile din baza de cunoștințe și PDF-urile adăugate manual alimentează o bibliotecă de documente, un strat de agenți servește un agent pentru utilizatori și unul pentru IT, iar testarea a scos la iveală îmbunătățiri de cunoștințe, de flux și de revizuire.",
            caption: "diagramă // mvp-ul de la steelcase"
          }
        ]
      }
    ]
  },
};

// Diagrams have light and dark files; the Romanian page uses the Romanian renders of them.
const roDiagram = (src?: string) => src?.replace(/-\d{4}-(light|dark)\.webp$/, "-ro-2911-$1.webp");

// Tags that describe work rather than name a tool. Tool and product names stay as they are.
const roTags: Record<string, string> = {
  "weather satellites": "sateliți meteo",
  scheduler: "planificator",
  "data modeling": "modelare de date",
  observability: "observabilitate",
  "public data": "date publice",
  "wordpress migration": "migrare wordpress",
  "ihosted mail": "email ihosted",
  "dns cutover": "mutare dns",
  "static delivery": "livrare statică",
  "squarespace migration": "migrare squarespace",
  "youtube playlists": "playlisturi youtube",
  "cms-like workflow": "flux ca un cms",
  "manual builds": "build-uri manuale",
  "content sync": "sincronizare conținut",
  "video portfolio": "portofoliu video",
  "rovo agents": "agenți rovo",
  "json contracts": "contracte json",
  "ai evaluation": "evaluare ai"
};
const roTag = (tag: string) => roTags[tag] ?? tag;

const merge = (en: DevopsProjectRecord): DevopsProjectRecord => {
  const text = ro[en.id];
  const fail = (what: string): never => {
    throw new Error(`devops.ro.ts: ${en.id} ${what} does not match devops.ts`);
  };
  if (!text) fail("is missing");
  if (text.sections.length !== en.sections.length) fail("section count");

  const sections = en.sections.map((section, i): DevopsProjectSection => {
    const roSection = text.sections[i];
    if ((section.items?.length ?? 0) !== (roSection.items?.length ?? 0)) fail(`items in section ${i + 1}`);
    if ((section.images?.length ?? 0) !== (roSection.images?.length ?? 0)) fail(`images in section ${i + 1}`);
    return {
      heading: roSection.heading,
      body: roSection.body,
      items: section.items?.map((item, j) => ({ ...item, ...roSection.items![j] })),
      images: section.images?.map((image, j) => ({
        ...image,
        lightSrc: roDiagram(image.lightSrc),
        darkSrc: roDiagram(image.darkSrc),
        ...roSection.images![j]
      }))
    };
  });

  return {
    ...en,
    title: text.title,
    cardSummary: text.cardSummary,
    detailSummary: text.detailSummary,
    summary: text.detailSummary,
    linkLabel: text.linkLabel ?? en.linkLabel,
    secondaryLinkLabel: text.secondaryLinkLabel ?? en.secondaryLinkLabel,
    statusLabel: text.statusLabel ?? en.statusLabel,
    topTags: en.topTags.map(roTag),
    detailTags: en.detailTags.map(roTag),
    heroSrc: roDiagram(en.heroSrc),
    thumbSrc: roDiagram(en.thumbSrc),
    thumbDarkSrc: roDiagram(en.thumbDarkSrc),
    sections
  };
};

export const devopsProjectCatalogRo = devopsProjectCatalog.map(merge);
