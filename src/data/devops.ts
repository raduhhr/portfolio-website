export interface DevopsProjectImage {
  alt: string;
  caption: string;
  darkSrc?: string;
  lightSrc?: string;
  src?: string;
}

export interface DevopsProjectListItem {
  href?: string;
  label?: string;
  text: string;
}

export interface DevopsProjectSection {
  body?: string;
  heading?: string;
  images?: DevopsProjectImage[];
  items?: DevopsProjectListItem[];
}

export interface DevopsProjectRecord {
  cardSummary: string;
  detailSummary: string;
  detailTags: string[];
  favorite?: boolean;
  group: "featured" | "platform" | "website" | "misc";
  heroSrc?: string;
  id: string;
  linkHref?: string;
  linkLabel?: string;
  repoHref?: string;
  secondaryLinkHref?: string;
  secondaryLinkLabel?: string;
  sections: DevopsProjectSection[];
  statusHref?: string;
  statusLabel?: string;
  summary: string;
  thumbDarkSrc?: string;
  thumbSrc?: string;
  title: string;
  topTags: string[];
}

export const devopsPrinciples = [
  "Operational calm over dashboard theater.",
  "Good systems leave evidence, not mysteries.",
  "Runbooks, edges, and failure modes matter as much as the happy path."
];

export const devopsProjectCatalog: DevopsProjectRecord[] = [
  {
    id: "tresor",
    favorite: true,
    group: "featured",
    title: "Tresor Ops Platform",
    heroSrc: "/devops/tresor-topology-2911-light.webp",
    thumbSrc: "/devops/thumbs/tresor-topology-card-2911-light.webp",
    thumbDarkSrc: "/devops/thumbs/tresor-topology-card-2911-dark.webp",
    cardSummary: "My own estate of three Linux hosts behind OPNsense plus a Hetzner edge, running about 30 services: public sites and civic data APIs, a data index, media, a Minecraft server, a radio ground station, a local LLM, and its own Git, CI, monitoring, and logging.",
    detailSummary: "I built and operate the network, Linux hosts, public VPS edge, self-hosted Git and CI, monitoring, central logging, vulnerability tracking, and cold-backup path as one documented platform with repeatable service controls.",
    summary: "I built and operate the network, Linux hosts, public VPS edge, self-hosted Git and CI, monitoring, central logging, vulnerability tracking, and cold-backup path as one documented platform with repeatable service controls.",
    topTags: [
      "ansible",
      "docker",
      "wireguard"
    ],
    detailTags: [
      "ansible",
      "docker",
      "wireguard",
      "traefik",
      "cloudflare tunnel",
      "grafana",
      "prometheus",
      "uptime kuma",
      "postgres",
      "python",
      "nginx",
      "systemd"
    ],
    repoHref: "https://github.com/raduhhr/tresor",
    statusHref: "https://status.raduhhr.xyz/status/tresor",
    sections: [
      {
        heading: "What I built",
        body: "Tresor started as a homelab and is now the platform behind my public sites and private services. I built the network and the Linux hosts, then split the estate by role: a compute worker, an admin control plane, a backup node that stays off between runs, and a Hetzner VPS that is the only public edge. One repository drives all of it, and about 30 cataloged services run on it, from civic data sites to media, a Minecraft server, a radio ground station, and a local LLM."
      },
      {
        heading: "Topology",
        images: [
          {
            darkSrc: "/devops/tresor-topology-2911-dark.webp",
            lightSrc: "/devops/tresor-topology-2911-light.webp",
            alt: "Tresor topology: signed-in users reach the jobs portal, AI chat, and Git through Cloudflare Access and tunnels; visitors go through the Cloudflare proxy to nginx on the Hetzner edge VPS, and Minecraft players connect to the edge directly. The edge reaches the worker over a WireGuard tunnel. At home a fiber ONT feeds an OPNsense firewall, which feeds a managed switch connected to a Wi-Fi 7 access point and the worker, admin, and backup hosts. Admin drives the worker and the edge with Ansible and Cloudflare, R2, and Hetzner with Terraform; the backup host wakes, pulls state, and powers off.",
            caption: "diagram // topology"
          }
        ]
      },
      {
        heading: "Network",
        items: [
          { text: "Fiber comes in through the ONT to an OPNsense firewall, which handles NAT, DHCP, DNS, and firewall rules. Every path into or out of the home network crosses it, and its logs go to Loki." },
          { text: "Behind the firewall, a managed 2.5 GbE switch connects the Worker, Admin, and Backup hosts and a Wi-Fi 7 access point. The Worker has a 2.5 GbE network card." },
          { text: "The Worker dials out to the Hetzner VPS over WireGuard. That one link carries the proxied media apps, the civic APIs, Minecraft traffic, and the log relay from the edge." },
          { text: "Private apps leave through outbound Cloudflare Tunnels behind Cloudflare Access, so they need no inbound rule at home." },
          { text: "Host firewalls sit on top: iptables on the home hosts, ufw and fail2ban on the VPS." }
        ]
      },
      {
        heading: "Hosts",
        items: [
          { label: "opnsense", text: "The firewall between the fiber ONT and the home network: NAT, DHCP, DNS, and firewall rules. Its logs go to Loki like the hosts behind it." },
          { label: "worker", text: "32 GiB RAM, a 480 GB SSD, and an 8 TB disk. Runs the workloads: data collection, civic APIs and databases, media, Minecraft, the local LLM, radio, CI, and ingress through Traefik and Cloudflare Tunnel." },
          { label: "admin", text: "16 GiB RAM. The control plane: Ansible, Terraform, the operator TUI, Forgejo, Prometheus, Grafana, Loki, and the CVE watch." },
          { label: "backup", text: "8 TB, powered off by default. Admin wakes it on LAN, it pulls state from the other hosts, then it powers off." },
          { label: "edge vps", text: "2 vCPU and 4 GiB at Hetzner. nginx for the static sites and the proxy into the Worker, the civic frontends, Velocity and Geyser for Minecraft, and fail2ban." }
        ]
      },
      {
        heading: "Public sites",
        body: "Open to anyone. The first three sit behind the Cloudflare proxy, updates is served straight from the edge, and planes and status come from the Worker through a Cloudflare Tunnel.",
        items: [
          { label: "raduhhr.xyz", href: "https://raduhhr.xyz/", text: "This portfolio: static files on the edge." },
          { label: "vot-parlament.ro", href: "https://vot-parlament.ro/", text: "Romanian parliamentary votes, searchable by bill, MP, party, or county. Astro frontend on the edge; API and PostgreSQL on the Worker." },
          { label: "cefaceprimaria.raduhhr.xyz", href: "https://cefaceprimaria.raduhhr.xyz/", text: "Council decisions, projects, and public purchases from 1,437 Romanian municipalities, split the same way." },
          { label: "updates.raduhhr.xyz", text: "The BatchYT release channel: Windows installers and a manifest with each version's SHA256." },
          { label: "planes.raduhhr.xyz", href: "https://planes.raduhhr.xyz/", text: "Live aircraft map from the Worker's radio receiver." },
          { label: "status.raduhhr.xyz", href: "https://status.raduhhr.xyz/status/tresor", text: "Uptime Kuma status page for the public and private services." }
        ]
      },
      {
        heading: "Media and files",
        body: "Sign-in apps for me and friends. Their DNS points at the edge, and nginx forwards each one to the Worker over WireGuard.",
        items: [
          { label: "cloud.raduhhr.xyz", text: "File drop for friends, on Filebrowser." },
          { label: "music.raduhhr.xyz", text: "Navidrome, fed in order from the music I like on YouTube." },
          { label: "media.raduhhr.xyz", text: "Jellyfin for films and TV." },
          { label: "photos.raduhhr.xyz", text: "PiGallery2 photo gallery." }
        ]
      },
      {
        heading: "Private apps",
        body: "Behind Cloudflare Access, reached only through the outbound tunnels.",
        items: [
          { label: "jobs.raduhhr.xyz", text: "Jobs portal over the Tresor Index job listings, with a profile for each person who uses it." },
          { label: "ai.raduhhr.xyz", text: "Open WebUI on local Qwen models up to a 35B mixture-of-experts, served CPU-only by llama.cpp, with SearXNG web search, read-only tools for Tresor logs and operations, and a notes assistant over my Joplin notebook." },
          { label: "git.raduhhr.xyz", text: "Forgejo on Admin, the home of the Tresor repository, with its Actions runner on the Worker." }
        ]
      },
      {
        heading: "In the background",
        items: [
          { label: "minecraft", text: "Paper on the Worker. Velocity and Geyser on the edge let Java and Bedrock players into the same world over WireGuard." },
          { label: "tresor index", text: "Collects about 90 news, technology, property, and job sources into PostgreSQL." },
          { label: "radio", text: "One SDR on the Worker tracks aircraft for the map and receives weather-satellite passes." },
          { label: "youtube sync", text: "A timer brings liked YouTube music into the library in playlist order." },
          { label: "notifiers", text: "Small timers that post to Discord: birthdays, free Steam games, new Resident Advisor events, Minecraft joins." },
          { label: "ci", text: "Forgejo runner on the Worker, building in isolated Docker-in-Docker." },
          { label: "lan only", text: "Grafana, Kiwix with offline Wikipedia, and a LAN Filebrowser are not published at all." }
        ]
      },
      {
        heading: "Control model",
        body: "Nothing here depends on me remembering how a server was set up.",
        items: [
          { text: "One repository, hosted on my own Forgejo, drives all four hosts through Ansible." },
          { text: "Terraform owns Cloudflare, R2, and the Hetzner server, and keeps its state in R2." },
          { text: "Version pins live in group vars, and secrets are split by environment." },
          { text: "Deploys refuse any source checkout that is not the pinned release." },
          { text: "A service catalog records each service's host, type, address, and the actions it supports." }
        ]
      },
      {
        heading: "Operator TUI",
        body: "Daily work runs through the Tresor control panel:",
        items: [
          { text: "Live host and firewall state." },
          { text: "Every owned workload with its version, uptime, and memory cap." },
          { text: "Lifecycle actions for each service." },
          { text: "Planes, satellite passes, Grafana, and Tresor Index have cockpits of their own." }
        ],
        images: [
          {
            src: "/devops/tresor-control-panel-2611.webp",
            alt: "Tresor control panel: live state of the worker, edge VPS, admin, and backup hosts, the OPNsense firewall and switch, and the repository sync, above every owned workload with its node, version, state, uptime, memory, and cap. Addresses and device models are blurred.",
            caption: "tui // control panel"
          }
        ]
      },
      {
        heading: "Monitoring",
        items: [
          { text: "Prometheus and eleven managed Grafana dashboards cover hosts, Docker, the network edge, CVEs, Minecraft, parliament votes, news, and property data." },
          { text: "Uptime Kuma checks the public and private services and publishes the status page." }
        ],
        images: [
          {
            src: "/devops/grafana-worker-docker-2611.webp",
            alt: "Grafana Docker Hosts dashboard for the worker: 32 running containers, the container list with images, system load, and memory, CPU, and network use per container.",
            caption: "grafana // worker containers"
          },
          {
            src: "/devops/grafana-worker-host-2611.webp",
            alt: "Grafana All Hosts dashboard for the worker: CPU, memory, load, disk, swap, pressure, temperatures, disk throughput, and network traffic.",
            caption: "grafana // worker host"
          },
          {
            src: "/devops/grafana-admin-host-2911.webp",
            alt: "Grafana All Hosts dashboard for the admin host: CPU, memory, load, root disk, swap, pressure, temperatures, disk throughput, and network traffic.",
            caption: "grafana // admin host"
          },
          {
            src: "/devops/grafana-vps-host-2911.webp",
            alt: "Grafana All Hosts dashboard for the edge VPS: CPU, memory, load, disk throughput, and network traffic split between the public interface and the WireGuard tunnel.",
            caption: "grafana // edge vps"
          },
          {
            src: "/devops/status-page.png",
            alt: "Tresor Status public Uptime Kuma status page showing private and public service uptime.",
            caption: "uptime kuma // public status page"
          }
        ]
      },
      {
        heading: "Security and logs",
        items: [
          { text: "Grafana Alloy ships logs from most of the estate, the firewall included, to Loki, so one search covers them." },
          { text: "A read-only CVE watch tracks vulnerabilities across containers, native services, CI runtimes, and network firmware." },
          { text: "The edge dashboard follows firewall drops, nginx responses, SSH failures, and fail2ban bans." }
        ],
        images: [
          {
            src: "/devops/grafana-cve-watch-2611.webp",
            alt: "Grafana CVE Watch dashboard: urgent groups, scopes scanned, coverage gaps, and report age, above urgent and browsable findings with priority, severity, applicability, and owner. Assets, packages, and versions are blurred.",
            caption: "grafana // cve watch"
          },
          {
            src: "/devops/grafana-network-edge-2611.webp",
            alt: "Grafana Network and Edge dashboard: firewall drops, nginx requests by response class, top destination ports for VPS drops, SSH failures and fail2ban events, and OPNsense firewall actions. Raw log lines are blurred.",
            caption: "grafana // network and edge"
          },
          {
            src: "/devops/grafana-logs-2611.webp",
            alt: "Grafana Logs Drilldown over Loki: 23 services, including fail2ban, Grafana, nginx, the firewall log, the vot-parlament API, and the Omada controller, each with log volume by level. Log lines are blurred.",
            caption: "loki // 23 services in one place"
          },
          {
            src: "/devops/grafana-logs-hosts-2911.webp",
            alt: "Grafana Logs Drilldown split by host: admin, vps, opnsense, and worker, each with log volume over 15 minutes and counts by level. Log lines are blurred.",
            caption: "loki // by host"
          }
        ]
      },
      {
        heading: "Backup and recovery",
        items: [
          { text: "The Backup node stays powered off. Admin wakes it on LAN on a schedule; it pulls state onto its 8 TB disk and shuts down again." },
          { text: "It covers the Forgejo code host, the Tresor Index database, the music library, and monitoring state." },
          { text: "Monitoring restores are rehearsed outside the live stack." },
          { text: "Restores are playbooks with documented paths, so recovery is an operation I can run, not a plan on paper." }
        ]
      }
    ]
  },
  {
    id: "tresor-radio-watcher",
    favorite: true,
    group: "featured",
    title: "Radio Ground Station: Plane Tracking & Earth Imaging",
    heroSrc: "/devops/radio-meteor-m2-4-corrected-map.webp",
    cardSummary: "A radio ground station that tracks aircraft over Cluj, shows a live weather overlay, and captures images of Earth from weather satellites.",
    detailSummary: "One shared SDR serves a public aircraft map and scheduled satellite reception. Pass prediction, receiver handoff, decoding, and plane-tracking recovery are automated.",
    summary: "One shared SDR serves a public aircraft map and scheduled satellite reception. Pass prediction, receiver handoff, decoding, and plane-tracking recovery are automated.",
    topTags: [
      "rtl-sdr",
      "weather satellites",
      "ads-b"
    ],
    detailTags: [
      "rtl-sdr",
      "ads-b",
      "readsb",
      "tar1090",
      "satdump",
      "skyfield",
      "tle",
      "lrpt",
      "systemd",
      "ansible",
      "docker",
      "discord",
      "iss sstv"
    ],
    linkHref: "https://planes.raduhhr.xyz/",
    linkLabel: "live planes",
    sections: [
      {
        heading: "One SDR, two watchers",
        body: "An antenna and RTL-SDR receiver feed two services. Plane Watcher decodes aircraft transmissions into a public map over Cluj, with a weather overlay for context. Satellite Watcher predicts suitable passes, records the radio signal, and turns it into images of Earth. The scheduler hands the shared receiver between them.",
        images: [
          {
            lightSrc: "/devops/radio-station-2911-light.webp",
            darkSrc: "/devops/radio-station-2911-dark.webp",
            alt: "Radio ground station: Meteor M2-4 at 137 MHz and aircraft ADS-B at 1090 MHz reach one antenna and RTL-SDR on the balcony. On the Tresor worker, Satellite Watcher refreshes TLEs every 10 minutes, keeps passes above 30 degrees in the open west sky, arms one systemd unit per pass, records and decodes with SatDump, and keeps 21 days of recordings; it pauses Plane Watcher during each pass. Plane Watcher runs readsb and tar1090 with a RainViewer rain radar in Docker behind Traefik. Outputs: a Discord pass digest every morning at 08:00 with ISS SSTV alerts, images of Earth on the worker, and the public map at planes.raduhhr.xyz through a Cloudflare Tunnel, with a maintenance page while a pass records.",
            caption: "diagram // one receiver, two watchers"
          }
        ]
      },
      {
        heading: "Sharing one receiver",
        items: [
          { label: "one receiver", text: "Both watchers share a single SDR. ADS-B pauses for each satellite window and resumes after." },
          { label: "why", text: "No second dongle, no wasted hardware, and less heat than scanning all day." },
          { label: "path", text: "RTL-SDR, then SatDump recording, corrected imagery, and the Discord schedule." },
          { label: "runs on", text: "Orbital predictions, systemd timers, decode profiles, and retention automation." }
        ]
      },
      {
        heading: "Captured weather image",
        body: "This is a real weather-satellite pass captured from a hill in Cluj-Napoca: Europe, the Black Sea, and North Africa, live from the Russian Meteor M2-4 satellite in polar orbit at 137.9 MHz. Decoded on my own hardware, tracked and notified by my own server.",
        images: [
          {
            src: "/devops/radio-meteor-m2-4-corrected-map.webp",
            alt: "Meteor M2-4 weather satellite image captured and decoded near Cluj-Napoca.",
            caption: "meteor m2-4 // corrected weather image"
          }
        ]
      },
      {
        heading: "Before and after sunrise",
        body: "Two passes of the same satellite, a day and a half apart. On 8 July at 05:17 it came over before sunrise: in SatDump's false-colour render the night side stays a flat blue-grey, and only the clouds on the right are catching the first light. On 9 July at 16:20 the afternoon pass shows Italy, Corsica, Sardinia, the Adriatic, and the Alps in full daylight.",
        images: [
          {
            src: "/devops/radio-meteor-sunrise-2911.webp",
            alt: "Two Meteor M2-4 passes stacked. Top: 8 July 2026 at dawn in false colour, a dark blue-grey night side with sunlit cloud tops on the right. Bottom: 9 July 2026 in daylight, natural colour with country borders over Italy, Corsica, Sardinia, the Adriatic, and the Alps.",
            caption: "meteor m2-4 // 8 july 05:17 before sunrise, 9 july 16:20 in daylight"
          }
        ]
      },
      {
        heading: "Pass planning and reception",
        items: [
          { label: "prediction", text: "Public TLE orbital data predicts when a satellite will pass above Cluj-Napoca." },
          { label: "reception", text: "It depends on antenna placement and a clear view of the sky, so I test field captures as well as the scheduled path." },
          { label: "check", text: "Each decoded image is compared with the pass that was predicted." }
        ],
        images: [
          {
            src: "/devops/radio-satellite-orbit-swath.png",
            alt: "Satellite orbit swath map used for weather satellite pass planning.",
            caption: "orbit // predicted satellite swath"
          },
          {
            src: "/devops/radio-antenna-hill.webp",
            alt: "RTL-SDR antenna on a tripod outside on a hill near Cluj-Napoca.",
            caption: "field setup // antenna on the hill"
          }
        ]
      },
      {
        heading: "Plane Watcher",
        items: [
          { label: "stack", text: "readsb and tar1090 in an Ansible-managed Docker stack on Tresor." },
          { label: "public map", text: "planes.raduhhr.xyz shows aircraft over Cluj and the surrounding region." },
          { label: "weather overlay", text: "Turned out unexpectedly practical: whenever I see a plane, I check it on my phone. The rain radar covers the whole world, so I can see precipitation anywhere, whenever it is happening." }
        ],
        images: [
          {
            src: "/devops/radio-planes-live-map.webp",
            alt: "Live ADS-B aircraft map over Cluj with weather overlay.",
            caption: "live ui // planes + weather overlay"
          },
          {
            src: "/devops/radio-planes-list-2911.webp",
            alt: "Live ADS-B map over Cluj with the aircraft list open beside it.",
            caption: "live ui // map + aircraft list"
          },
          {
            src: "/devops/radio-planes-tui.png",
            alt: "Plane Watcher terminal cockpit for the ADS-B service.",
            caption: "tui // plane watcher cockpit"
          }
        ]
      },
      {
        heading: "Satellite Watcher",
        body: "Every day, Satellite Watcher runs the whole chain on its own:",
        items: [
          { text: "Refreshes the TLE cache and picks the pass windows." },
          { text: "Arms the SDR at the right time and records through SatDump." },
          { text: "Decodes the signal and generates the images." },
          { text: "Keeps retention under control." },
          { text: "Also handles ISS SSTV events, and can be adjusted on demand." }
        ],
        images: [
          {
            src: "/devops/radio-satellite-tui.png",
            alt: "Satellite Watcher terminal cockpit with next pass details and tracked satellites.",
            caption: "tui // satellite watcher overview"
          },
          {
            src: "/devops/radio-satellite-tui-bottom.png",
            alt: "Satellite Watcher terminal cockpit showing lower pass and capture controls.",
            caption: "tui // satellite watcher capture controls"
          }
        ]
      },
      {
        heading: "Pass notifications",
        body: "The same watcher posts a Discord digest of upcoming passes, plus alerts for ISS SSTV events. It started as a two-day digest at 20:00, shown below, and now goes out every morning at 08:00 for the next 24 hours. The useful windows are visible before they happen instead of being discovered afterward in logs.",
        images: [
          {
            src: "/devops/radio-discord-pass-digest.png",
            alt: "Discord notification with scheduled weather satellite passes above Cluj-Napoca.",
            caption: "discord // pass schedule digest"
          }
        ]
      }
    ]
  },
  {
    id: "batch-yt-downloader",
    favorite: true,
    group: "featured",
    title: "Media Pipeline",
    heroSrc: "/devops/media-pipeline-2911-light.webp",
    thumbSrc: "/devops/thumbs/media-pipeline-card-2911-light.webp",
    thumbDarkSrc: "/devops/thumbs/media-pipeline-card-2911-dark.webp",
    cardSummary: "A self-hosted music, film, and TV platform. Liked YouTube music syncs in order to my phone for offline playback; monitoring, backups, and a separately released downloader keep it running.",
    detailSummary: "A self-hosted media pipeline for automatic collection, high-quality downloads, metadata cleanup, deduplication, streaming, and offline mobile playback, with separate desktop and terminal tools.",
    summary: "A self-hosted media pipeline for automatic collection, high-quality downloads, metadata cleanup, deduplication, streaming, and offline mobile playback, with separate desktop and terminal tools.",
    topTags: [
      "python",
      "pyside6",
      "yt-dlp"
    ],
    detailTags: [
      "python",
      "pyside6",
      "yt-dlp",
      "docker",
      "github actions",
      "ffmpeg",
      "node",
      "inno setup",
      "nginx",
      "ansible",
      "sha256"
    ],
    repoHref: "https://github.com/raduhhr/batchyt-downloader-sanitized",
    linkLabel: "app repo",
    sections: [
      {
        heading: "What I built",
        body: "I like a song on YouTube, and it ends up in my library in the same order and on my phone for offline listening. Separate BatchYT desktop and terminal apps handle on-demand audio and video downloads."
      },
      {
        heading: "From a like to my phone",
        images: [
          {
            darkSrc: "/devops/media-pipeline-2911-dark.webp",
            lightSrc: "/devops/media-pipeline-2911-light.webp",
            alt: "Media pipeline: a like on YouTube lands in a private playlist; an hourly ingest on the Tresor Admin host downloads the best audio with tags and artwork in playlist order and refreshes Jellyfin; the Worker serves the library through Navidrome and Jellyfin, at home over the LAN or through music.raduhhr.xyz on the edge VPS and WireGuard; the iPhone keeps an offline copy; a nightly job moves unliked tracks to a restorable quarantine.",
            caption: "diagram // from a like to my phone"
          }
        ]
      },
      {
        heading: "Tresor automation",
        items: [
          { label: "ingest", text: "A systemd timer on the Admin host checks my private Liked playlist every hour, with its cookie file kept out of Git." },
          { label: "download", text: "yt-dlp takes the best audio and adds tags and artwork. An archive file skips anything already in the library." },
          { label: "order", text: "Playlist order is kept, so the library reads in the order I liked things." },
          { label: "servers", text: "Navidrome streams the music and Jellyfin holds music, films, and TV. Jellyfin is refreshed after each successful run." },
          { label: "reach", text: "At home over the LAN, anywhere else through music.raduhhr.xyz on the edge VPS and WireGuard." },
          { label: "phone", text: "The Navidrome app on my iPhone keeps an offline copy, so music plays with no signal, no SD card, and no iCloud." },
          { label: "unliked", text: "A nightly full inventory moves tracks I have unliked out of the library into a quarantine I can restore from." }
        ]
      },
      {
        heading: "Desktop app",
        images: [
          {
            src: "/devops/batchyt-qt-gui-official.png",
            alt: "BatchYT Downloader gui desktop app.",
            caption: "gui // desktop app"
          }
        ]
      },
      {
        heading: "Two operator modes",
        items: [
          { label: "desktop app", text: "A PySide6 app runs downloads in a background worker while the log streams into the window." },
          { label: "terminal", text: "Works in Docker Desktop or natively, without pretending a local batch job needs a web app." }
        ]
      },
      {
        heading: "Update discipline",
        body: "The release path is the stronger engineering signal. A version tag drives all of it:",
        items: [
          { text: "A Windows runner bundles the app with PyInstaller and builds the installer with Inno Setup." },
          { text: "`update.json` records the version and its SHA256 hash." },
          { text: "A restricted deploy user promotes the files into the nginx bucket on the Tresor VPS." },
          { text: "The manifest is published last, so installed apps never see an update before the installer exists." }
        ]
      },
      {
        heading: "Release path",
        images: [
          {
            darkSrc: "/devops/batchyt-release-2611-dark.webp",
            lightSrc: "/devops/batchyt-release-2611-light.webp",
            alt: "BatchYT Downloader release and update path: a version tag builds the installer and hash manifest on a Windows runner, an Ubuntu job checks the hash and uploads to staging, a promote script on the edge VPS re-checks it and publishes installer first and manifest last; the app checks for updates, verifies the download hash, and reinstalls.",
            caption: "diagram // release and update path"
          },
          {
            src: "/devops/batchyt-tui-docker.png",
            alt: "BatchYT Downloader tui docker profile.",
            caption: "tui // docker profile"
          }
        ]
      },
      {
        heading: "Artifact proof",
        images: [
          {
            src: "/devops/batchyt-release-artifacts-proof.png",
            alt: "BatchYT Downloader proof installer + manifest.",
            caption: "proof // installer + manifest"
          }
        ]
      }
    ]
  },
  {
    id: "tresor-index",
    favorite: true,
    group: "featured",
    title: "Tresor Index - Data Platform",
    heroSrc: "/devops/tresor-index-runtime-2611-light.webp",
    thumbSrc: "/devops/thumbs/tresor-index-runtime-card-2911-light.webp",
    thumbDarkSrc: "/devops/thumbs/tresor-index-runtime-card-2911-dark.webp",
    cardSummary: "A self-hosted data platform that collects and preserves news, technology, national property listings, and job openings as searchable history instead of disposable scraper output.",
    detailSummary: "Configurable collectors feed a versioned PostgreSQL archive with source health, deduplication, observations, APIs, dashboards, and more than 300,000 stored records.",
    summary: "Configurable collectors feed a versioned PostgreSQL archive with source health, deduplication, observations, APIs, dashboards, and more than 300,000 stored records.",
    topTags: [
      "postgres",
      "grafana",
      "ansible"
    ],
    detailTags: [
      "postgres",
      "docker",
      "ansible",
      "python",
      "grafana",
      "rss",
      "olx",
      "scheduler",
      "data modeling",
      "observability"
    ],
    sections: [
      {
        heading: "What I built",
        body: "Tresor Index turns recurring collection into a durable data product. Instead of running isolated scrapers, I keep source definitions, fetch runs, items, versions, observations, and quarantined records in PostgreSQL. Scheduling, validation, deduplication, and change tracking make the archive useful for both public applications and private analysis."
      },
      {
        heading: "CLI proof",
        images: [
          {
            src: "/devops/tresor-index-cli.png",
            alt: "Tresor Index tui tresor-index-cli cockpit.",
            caption: "tui // tresor-index-cli cockpit"
          }
        ]
      },
      {
        heading: "Runtime map",
        images: [
          {
            darkSrc: "/devops/tresor-index-runtime-2611-dark.webp",
            lightSrc: "/devops/tresor-index-runtime-2611-light.webp",
            alt: "Tresor Index runtime: about 90 news, property, and job sources defined in Ansible feed a paced scheduler and collectors that write to PostgreSQL; Grafana, the jobs portal, Friday reports, and daily backups read from it, vot-parlament shares the database server, and tresor-index-cli controls runs.",
            caption: "diagram // runtime and data flow"
          }
        ]
      },
      {
        heading: "Runtime shape",
        items: [
          { label: "containers", text: "An app image, a Postgres container, and a scheduler container." },
          { label: "network", text: "The database stays on the internal Docker network. Only the scheduler gets egress to fetch sources." },
          { label: "sources", text: "Source configuration is reconciled from Ansible, so adding an RSS feed is usually a config change, not a rebuild." }
        ]
      },
      {
        heading: "Operator workflow",
        body: "Playbooks and a dedicated `tresor-index-cli` cockpit cover daily work without touching the database by hand:",
        items: [
          { text: "Deploy and status." },
          { text: "The source list and one-off source runs." },
          { text: "The latest listings and district summaries." }
        ]
      },
      {
        heading: "Source scope",
        items: [
          { label: "registry", text: "About 90 sources: Romanian, global, and technology news, plus houses and apartments for sale across Romania on OLX, Storia, Publi24, and Romimo." },
          { label: "property runs", text: "Bounded batches every 30 minutes. Capped searches are split by county and price, and a stored backfill queue resumes where it stopped." },
          { label: "safe cursors", text: "A cursor advances only after its batch's writes succeed." },
          { label: "observations", text: "Price, area, rooms, location, status, and seller type are kept, and Grafana reads stored facts instead of re-scraping pages." },
          { label: "parliament", text: "Parliamentary collection moved to vot-parlament's own collector." }
        ]
      },
      {
        heading: "Jobs portal",
        body: "jobs.raduhhr.xyz runs on the same collectors.",
        items: [
          { label: "sources", text: "Public company boards and rotating LinkedIn searches, with host pacing, retry pauses, and circuit breakers." },
          { label: "matching", text: "A deterministic evaluator classifies every listing against a private candidate profile and quotes the listing as evidence. No LLM is involved." },
          { label: "tracker", text: "An application tracker sits beside the matches." },
          { label: "access", text: "Per-person profiles let a few friends sign in through Cloudflare Access and see only their own matches and tracker." }
        ]
      },
      {
        heading: "Weekly reports",
        items: [
          { label: "schedule", text: "Daily digests became three Friday reports: Romanian news, technology, and property." },
          { label: "content", text: "Related headlines are grouped, sources are balanced, and feed health is reported." },
          { label: "delivery", text: "The delivery plan is frozen in PostgreSQL first, so a failed send resumes the unsent parts instead of repeating the whole report." }
        ]
      },
      {
        heading: "Listing digest",
        images: [
          {
            src: "/devops/notifications_olx.png",
            alt: "Tresor Index Discord notification with OLX real-estate listing digest.",
            caption: "discord // olx listing digest"
          }
        ]
      },
      {
        heading: "Dashboards",
        images: [
          {
            src: "/devops/grafana-news-overview.png",
            alt: "Tresor Index grafana news overview.",
            caption: "grafana // news overview"
          },
          {
            src: "/devops/grafana-real-estate-2611.webp",
            alt: "Tresor Index real-estate dashboard: 270,966 indexed adverts, median asking price, new listings, price changes, source health and crawl progress per source, listings by area, and the latest listings.",
            caption: "grafana // real-estate listings"
          }
        ]
      },
      {
        heading: "Feed views",
        images: [
          {
            src: "/devops/grafana-romanian-news.png",
            alt: "Tresor Index grafana romanian news.",
            caption: "grafana // romanian news"
          },
          {
            src: "/devops/grafana-tech-news.png",
            alt: "Tresor Index grafana tech news.",
            caption: "grafana // tech news"
          }
        ]
      },
      {
        heading: "Read-only observability",
        items: [
          { text: "Grafana connects through a read-only database role." },
          { text: "News, tech, and real-estate dashboards are kept separate." },
          { text: "Source health and extracted observations are visible without exposing the database publicly." }
        ]
      }
    ]
  },
  {
    id: "vot-parlament",
    favorite: true,
    group: "featured",
    title: "Civic Transparency Platforms",
    heroSrc: "/devops/vot-parlament-runtime-2911-light.webp",
    thumbSrc: "/devops/thumbs/vot-parlament-runtime-card-2911-light.webp",
    thumbDarkSrc: "/devops/thumbs/vot-parlament-runtime-card-2911-dark.webp",
    cardSummary: "vot-parlament.ro makes Romania's parliamentary votes searchable, with every number linked back to an official page. Its sister site for local government, ce face primăria?, is an MVP in progress.",
    detailSummary: "vot-parlament.ro holds more than 36,000 plenary votes since 2006 and 24,500 bills, with members of every legislature since 1990, collected from official pages with fixed rules. ce face primăria?, its local-government counterpart, is an MVP in progress.",
    summary: "vot-parlament.ro holds more than 36,000 plenary votes since 2006 and 24,500 bills, with members of every legislature since 1990, collected from official pages with fixed rules. ce face primăria?, its local-government counterpart, is an MVP in progress.",
    topTags: [
      "astro",
      "postgres",
      "tresor index"
    ],
    detailTags: [
      "astro",
      "postgres",
      "tresor index",
      "python",
      "scheduler",
      "cloudflare",
      "public data"
    ],
    linkHref: "https://vot-parlament.ro/",
    linkLabel: "parliament",
    secondaryLinkHref: "https://cefaceprimaria.raduhhr.xyz/",
    secondaryLinkLabel: "municipalities",
    statusHref: "https://status.raduhhr.xyz/status/tresor",
    sections: [
      {
        heading: "Public record",
        body: "I built vot-parlament.ro to make Romania's parliamentary voting record easier to inspect.",
        items: [
          { label: "search", text: "Plenary votes from the Camera Deputaților, the Senat, and joint sessions, by bill, parliamentarian, party, or county." },
          { label: "votes", text: "Each vote opens with its official result in one sentence and a seat-by-seat hemicycle." },
          { label: "bills", text: "Bills show their dossier stages." },
          { label: "summaries", text: "Short AI-written summaries are labelled as automatic and link to the official text, which stays the reference." }
        ]
      },
      {
        heading: "Runtime",
        images: [
          {
            darkSrc: "/devops/vot-parlament-runtime-2911-dark.webp",
            lightSrc: "/devops/vot-parlament-runtime-2911-light.webp",
            alt: "vot-parlament.ro runtime: the Chamber of Deputies, the Senate, and legislatie.just.ro feed a scheduler on the Tresor Worker that archives every page before parsing it with fixed rules; PostgreSQL stores votes, per-MP positions, dossiers, and raw captures; a read-only FastAPI layer with an hour-long cache reaches the Astro frontend on the edge VPS over WireGuard, and visitors arrive through Cloudflare. Scheduled checks run backups, the Ce urmează refresh, a validator, coverage scans, and the MP register. ce face primăria? is a separate MVP with the same shape.",
            caption: "diagram // vot-parlament runtime"
          }
        ]
      },
      {
        heading: "Public surface",
        images: [
          {
            src: "/devops/vot-home-2611.webp",
            alt: "vot-parlament.ro homepage with search, the latest plenary week, and recent votes.",
            caption: "ui // public homepage"
          }
        ]
      },
      {
        heading: "Bill and vote views",
        images: [
          {
            src: "/devops/vot-bill-2611.webp",
            alt: "vot-parlament.ro bill page with dossier stages and an AI-written summary marked as automatic.",
            caption: "ui // bill project"
          },
          {
            src: "/devops/vot-vote-2611.webp",
            alt: "vot-parlament.ro vote page with the official result and a hemicycle of every seat.",
            caption: "ui // vote detail"
          }
        ]
      },
      {
        heading: "Inspection routes",
        images: [
          {
            src: "/devops/vot-politician-2611.webp",
            alt: "vot-parlament.ro parliamentarian page with attendance and a strip of recent votes.",
            caption: "ui // politician profile"
          },
          {
            src: "/devops/vot-dark-2611.webp",
            alt: "vot-parlament.ro homepage in dark mode.",
            caption: "ui // dark mode"
          }
        ]
      },
      {
        heading: "Newer views",
        images: [
          {
            src: "/devops/vot-ce-urmeaza-2611.webp",
            alt: "vot-parlament.ro Ce urmează page listing bills still waiting for a Chamber vote.",
            caption: "ui // ce urmează"
          },
          {
            src: "/devops/vot-bugete-2611.webp",
            alt: "vot-parlament.ro budgets page with every state and social insurance budget vote by year.",
            caption: "ui // budgets"
          }
        ]
      },
      {
        heading: "Vote notification",
        images: [
          {
            src: "/devops/notifications_vot-parlament.png",
            alt: "vot-parlament.ro Discord notification with parliamentary vote update.",
            caption: "discord // parliamentary vote update"
          }
        ]
      },
      {
        heading: "Coverage",
        items: [
          { label: "votes", text: "More than 36,000 plenary votes from February 2006 onward." },
          { label: "bills", text: "24,500 bills, with Senate dossiers from 1990 and Chamber dossiers from 1992." },
          { label: "people", text: "Members of every legislature since 1990." },
          { label: "budgets", text: "Every state budget since 1992." },
          { label: "courts", text: "The first CCR and ÎCCJ decisions, linked to their dossiers." },
          { label: "gaps", text: "A coverage map compares each year with the official lists and names the known gaps." },
          { label: "next", text: "The Ce urmează view tracks bills still waiting for a Chamber vote." }
        ]
      },
      {
        heading: "Data layer",
        items: [
          { label: "collector", text: "A dedicated collector and API on Tresor ingest official parliamentary sources on a schedule into their own database on the Tresor Index PostgreSQL server." },
          { label: "reads", text: "The site reads stored history through the API instead of fetching official pages for each visitor." },
          { label: "sources", text: "Source links are kept, so anyone can check a vote against the original record." },
          { label: "summaries", text: "The API also serves the AI summaries, generated from official documents and checked automatically before they are shown." }
        ]
      },
      {
        heading: "Runtime health",
        images: [
          {
            src: "/devops/grafana-parliament-votes.png",
            alt: "vot-parlament.ro grafana parliament votes.",
            caption: "grafana // parliament votes"
          },
          {
            src: "/devops/grafana-index-runtime.png",
            alt: "vot-parlament.ro grafana API runtime and health.",
            caption: "grafana // api runtime"
          }
        ]
      },
      {
        heading: "Delivery",
        items: [
          { text: "Both civic sites run independently on Tresor, each with its own API and database." },
          { text: "Parliamentary records update automatically." },
          { text: "Municipal records ship as validated, versioned releases with a rollback path." },
          { text: "Both sites keep source links and explain their coverage limits." }
        ]
      },
      {
        heading: "ce face primăria? · MVP",
        body: "ce face primăria? makes local government searchable across 1,437 Romanian municipalities. It is an MVP and still in progress: the index and search work, while counts and dates are still being reconciled against the source documents.",
        items: [
          { label: "records", text: "More than 860,000 council decisions, proposed projects, and public purchases." },
          { label: "contracts", text: "Supplier and contract details where they are available." },
          { label: "sources", text: "Every record links back to the original document." }
        ]
      }
    ]
  },
  {
    id: "dream-sails-migration",
    favorite: false,
    group: "website",
    title: "Dream Sails (dreamsails.ro)",
    heroSrc: "/webdev/dream-sails-home-2611.webp",
    cardSummary: "A complete WordPress-to-Astro migration for a sailing-holiday business: 30+ pages, editable trips, first-party enquiries, and a live client-owned site.",
    detailSummary: "Dream Sails is live on its own domain with Sanity-managed vacations, native forms, a private reservation register, preserved SEO and mail, and a documented release and recovery process.",
    summary: "Dream Sails is live on its own domain with Sanity-managed vacations, native forms, a private reservation register, preserved SEO and mail, and a documented release and recovery process.",
    topTags: [
      "astro",
      "sanity",
      "cloudflare"
    ],
    detailTags: [
      "wordpress migration",
      "astro",
      "sanity cms",
      "cloudflare pages",
      "pages functions",
      "turnstile",
      "mailerlite",
      "ihosted mail",
      "dns cutover",
      "static delivery"
    ],
    linkHref: "https://dreamsails.ro/",
    linkLabel: "Live site",
    sections: [
      {
        heading: "Customer problem",
        body: "Dream Sails mainly needs to present holidays, receive enquiries, and let the owner update content. The old WordPress site made that simple job slow, expensive, and harder to maintain than necessary."
      },
      {
        heading: "Live site",
        images: [
          {
            src: "/webdev/dream-sails-home-2611.webp",
            alt: "Dream Sails live homepage.",
            caption: "live // homepage"
          },
          {
            src: "/webdev/dream-sails-tours-2611.webp",
            alt: "Dream Sails vacations catalogue with filters.",
            caption: "live // vacations catalogue"
          },
          {
            src: "/webdev/dream-sails-booking-2611.webp",
            alt: "Dream Sails booking request page with native form.",
            caption: "live // native booking form"
          },
          {
            src: "/webdev/dream-sails-charter-2611.webp",
            alt: "Dream Sails charter page with the boat search and the reasons to book through the team.",
            caption: "after launch // charter search"
          },
          {
            src: "/webdev/dream-sails-about-2611.webp",
            alt: "Dream Sails about page with the team photo and the story of how the community started.",
            caption: "after launch // about page"
          }
        ]
      },
      {
        heading: "Editable content",
        body: "The team edits everything visitors read in Sanity Studio. QA and Production have separate datasets and workspaces, so a change can be checked on the test site before it goes public.",
        items: [
          { label: "vacations", text: "Each trip has its own dates, price, itinerary, map stops, and gallery, and the list shows at a glance which trips are upcoming and which are completed." },
          { label: "testimonials", text: "Guest reviews are their own content type, so the team adds them without touching a page." },
          { label: "site settings", text: "Phone, email, WhatsApp, company details, and social links are edited once and used across the whole site." },
          { label: "advanced", text: "The booking form options sit in a separate folder that I manage, so a routine edit cannot break enquiries." }
        ],
        images: [
          {
            src: "/devops/dream-sails-studio-2911.webp",
            alt: "Sanity Studio for Dream Sails in the QA workspace: folders for vacations, testimonials, site settings, and an advanced folder managed by Radu, with the vacation list showing dates and upcoming or completed status.",
            caption: "sanity studio // qa workspace"
          }
        ]
      },
      {
        heading: "Migration and runtime",
        images: [
          {
            darkSrc: "/devops/dream-sails-runtime-2611-dark.webp",
            lightSrc: "/devops/dream-sails-runtime-2611-light.webp",
            alt: "Dream Sails runtime: editors publish in Sanity and per-dataset deploy hooks rebuild Cloudflare Pages, QA first; visitor forms pass Turnstile in a Pages Function, reach a private mailer Worker by service binding, and land in the owner inbox, with D1 and MailerLite holding records; a backups Worker copies D1, Sanity, and MailerLite to R2 and rebuilds the site nightly.",
            caption: "diagram // publish, enquiries, recovery"
          }
        ]
      },
      {
        heading: "What I built",
        items: [
          { label: "lead paths", text: "Contact, trip requests, and newsletter signup stay on the site. A Pages Function checks Turnstile and hands each enquiry to a private mailer Worker, a protected D1 register keeps trip requests, and MailerLite owns subscriptions." },
          { label: "migration", text: "All seven legacy vacation URLs kept their addresses, renamed pages got explicit redirects, and relevant old images were kept. Mail DNS moved separately from the website, so the existing mailboxes and the course site stayed up." },
          { label: "charter search", text: "Boat rental runs on the supplier's own search widget. We held it back until it was worth switching on, and with the new year it went live on the charter page." },
          { label: "releases", text: "Content publishes to QA first, and production goes through a guarded publishing workflow." },
          { label: "backups", text: "One free Cloudflare Worker copies the D1 register and the Sanity content and media to R2 every day, and MailerLite every quarter, and emails us both when a run fails. Restores are documented and tested." },
          { label: "nightly rebuild", text: "The same Worker rebuilds the site every night, so dated prices and closed bookings apply on time." },
          { label: "old hosting", text: "The WordPress hosting is retired, with its archive kept in R2." }
        ]
      },
      {
        heading: "Owner handoff",
        items: [
          { text: "A handover document covers content ownership, mail, forms, admin access, releases, backups, and recovery." },
          { text: "A protected admin hub links the services the team uses." },
          { text: "Admins review and remove booking requests in a private reservation register." },
          { text: "A Sanity editing guide is checked against how the site actually behaves." },
          { text: "An SEO explainer links to Google's own metrics for the site." }
        ],
        images: [
          {
            src: "/devops/dream-sails-admin-hub-2911.webp",
            alt: "Dream Sails admin hub: link cards grouped into content and checks, Google and visitors, reports and infrastructure, and requests and communication. A client email address and one third-party service are blurred.",
            caption: "admin hub // every service in one place"
          }
        ]
      },
      {
        heading: "Client feedback",
        body: "“Radu built us the new dreamsails.ro website, which is far better than the old one: it is much faster, looks professional, and holds a lot of information, a good part of it written by him, including new pages. We also have a complex admin side. I am very satisfied, the clients like it, and I recommend him wholeheartedly!” Paul Popa, Dream Sails, in a Google review (translated from Romanian)."
      }
    ]
  },
  {
    id: "client-website-migration",
    favorite: false,
    group: "website",
    title: "Show For Everyone (showforeveryone.com)",
    heroSrc: "/webdev/client-show-for-everyone-20261128-1.webp",
    cardSummary: "A Squarespace replacement for Stefan Florescu's street performances and his Show For Everyone community project, now live on its own domain in his own accounts.",
    detailSummary: "showforeveryone.com runs on Astro and Cloudflare Pages with Sanity-managed events and galleries, two Turnstile-protected enquiry paths, a protected admin hub, and a Git-driven QA and production release.",
    summary: "showforeveryone.com runs on Astro and Cloudflare Pages with Sanity-managed events and galleries, two Turnstile-protected enquiry paths, a protected admin hub, and a Git-driven QA and production release.",
    topTags: ["astro", "sanity", "cloudflare"],
    detailTags: ["squarespace migration", "astro", "sanity cms", "cloudflare pages", "pages functions", "workers", "turnstile", "cloudflare access", "github actions", "dns cutover"],
    linkHref: "https://showforeveryone.com/",
    linkLabel: "Live site",
    sections: [
      {
        heading: "Customer problem",
        body: "Stefan performs football freestyle and diabolo street shows at festivals and events, and runs Show For Everyone, which brings live performances to children in remote communities. His site was on Squarespace. He needed one site of his own for both, with clear booking paths and content he can update himself."
      },
      {
        heading: "Production site",
        images: [
          {
            src: "/webdev/client-show-for-everyone-20261128-1.webp",
            alt: "Show For Everyone homepage featuring Stefan Florescu.",
            caption: "live // homepage"
          },
          {
            src: "/webdev/client-show-for-everyone-20261128-2.webp",
            alt: "Show For Everyone performances page.",
            caption: "live // performances"
          },
          {
            src: "/webdev/client-show-for-everyone-20261128-3.webp",
            alt: "Show For Everyone community project page.",
            caption: "live // community project"
          }
        ]
      },
      {
        heading: "Editable content",
        body: "Stefan edits a flat list of events in his own Sanity project.",
        items: [
          { label: "fields", text: "Title, category, place, description, cover, and ordered photos." },
          { label: "pages", text: "Each event becomes a gallery page with a stable address, in the right section of the site." },
          { label: "safety", text: "A missing migrated event stops the build instead of publishing a broken page." },
          { label: "publishing", text: "A publish webhook triggers the GitHub Action that rebuilds and deploys the site." }
        ]
      },
      {
        heading: "Enquiries",
        items: [
          { label: "two forms", text: "Paid performance bookings and offers to host the community project have separate forms." },
          { label: "spam check", text: "A Pages Function checks a Turnstile token." },
          { label: "delivery", text: "It calls a private mailer Worker through a service binding, which sends from the site's own address to Stefan." }
        ]
      },
      {
        heading: "Admin hub",
        items: [
          { label: "links", text: "One small page links every service Stefan uses." },
          { label: "access", text: "Cloudflare Access protects it with email codes." },
          { label: "second check", text: "The Pages middleware also verifies the Access token on every admin path, including encoded aliases, and fails closed if its settings are missing." }
        ]
      },
      {
        heading: "Migration and handover",
        items: [
          { label: "launch", text: "Live since 6 November 2026." },
          { label: "ownership", text: "The repository, Cloudflare Pages project, DNS zone, mail routing, and Sanity content all moved into Stefan's accounts." },
          { label: "content", text: "53 media entries migrated, with no broken references." },
          { label: "links", text: "Eight legacy URLs redirect, and previews stay out of search." },
          { label: "rollback", text: "The original DNS records and content stay available for rollback." }
        ]
      },
      {
        heading: "Speed",
        items: [
          { text: "Videos show local posters and load YouTube only on click." },
          { text: "Phones get a smaller hero video." },
          { text: "Static assets ship with caching and security headers." }
        ]
      }
    ]
  },
  {
    id: "portfolio-website",
    favorite: false,
    group: "website",
    title: "Personal website",
    heroSrc: "/devops/portfolio-root-2611.webp",
    cardSummary: "A personal product with three distinct experiences: technical projects, client web work, and a photography archive, built and operated on my own stack.",
    detailSummary: "One Astro site presents my technical and client work alongside a Sanity-managed photography archive. Cloudflare, nginx, GitHub Actions, and a separate contact Worker support the public experience.",
    summary: "One Astro site presents my technical and client work alongside a Sanity-managed photography archive. Cloudflare, nginx, GitHub Actions, and a separate contact Worker support the public experience.",
    topTags: [
      "astro",
      "sanity",
      "workers",
      "nginx"
    ],
    detailTags: [
      "astro",
      "photo admin",
      "sanity cms",
      "workers",
      "turnstile",
      "aws ses",
      "nginx",
      "cloudflare dns"
    ],
    repoHref: "https://github.com/raduhhr/portfolio-website",
    sections: [
      {
        heading: "Three public surfaces",
        images: [
          {
            src: "/devops/portfolio-root-2611.webp",
            alt: "Personal website root page with DevOps, WebDev, and Photo surfaces.",
            caption: "ui capture // root surface"
          }
        ]
      },
      {
        heading: "Serving shape",
        items: [
          { label: "one build", text: "One static Astro build with three entry points: `/devops` for infrastructure and support work, `/webdev` for client site offers, and `/photo` for the photography archive." },
          { label: "serving", text: "Cloudflare fronts the domain, and nginx on the Tresor VPS serves the built files." },
          { label: "javascript", text: "Client-side JavaScript is limited to interaction: themes, modals, lightboxes, navigation state, and form submission." }
        ]
      },
      {
        heading: "Current public surfaces",
        images: [
          {
            src: "/devops/portfolio-webdev-2611.webp",
            alt: "Personal website WebDev surface with client-facing offer and work examples.",
            caption: "ui capture // webdev offer surface"
          },
          {
            src: "/devops/portfolio-photo-2611.webp",
            alt: "Personal website Photo archive surface with albums.",
            caption: "ui capture // photo archive surface"
          }
        ]
      },
      {
        heading: "Webdev rebuild",
        body: "In November I rebuilt the webdev side around client work for small businesses in Cluj-Napoca:",
        items: [
          { text: "Three case studies from live client sites." },
          { text: "A pricing guide." },
          { text: "Romanian and English pages." },
          { text: "Breadcrumbs and business data for local search." },
          { text: "Scripts bundled with hashed names, so a deploy never serves stale code from the seven-day static cache." }
        ]
      },
      {
        heading: "Photo Admin content path",
        body: "The photography archive moved from album data stored in the repository to Photo Admin, a small Sanity-backed editing surface.",
        items: [
          { label: "edited there", text: "Album titles, notes, covers, ordered photo lists, alt text, captions, tags, and crop overrides." },
          { label: "kept in astro", text: "Routing, page composition, gallery behavior, CSS, metadata, and the public visual identity." }
        ]
      },
      {
        heading: "Publishing loop",
        items: [
          { label: "trigger", text: "Publishing an album sends a Sanity webhook to GitHub Actions as a repository dispatch." },
          { label: "build", text: "The existing deploy workflow rebuilds Astro with the latest published content and ships the files to the VPS the normal way." },
          { label: "static", text: "Publishing never changes the live server directly." },
          { label: "fallback", text: "If Sanity is unavailable during local work, the adapter falls back to the original repository content." }
        ]
      },
      {
        heading: "Runtime path",
        images: [
          {
            darkSrc: "/devops/portfolio-runtime-2611-dark.webp",
            lightSrc: "/devops/portfolio-runtime-2611-light.webp",
            alt: "Personal website runtime: visitors reach static Astro pages through Cloudflare and nginx on the Hetzner edge, the contact form posts to a Cloudflare Worker that checks origin, Turnstile, and a rate limit before sending through AWS SES, and Photo Admin in Sanity feeds the photo albums.",
            caption: "diagram // pages, form, content"
          }
        ]
      },
      {
        heading: "Contact path",
        body: "The contact form does not post straight to the VPS. A separate Cloudflare Worker handles the risky part, so the static site stays simple:",
        items: [
          { text: "Origin checks." },
          { text: "Turnstile verification." },
          { text: "Rate limiting backed by KV." },
          { text: "Delivery through SES." }
        ]
      },
      {
        heading: "Deploy path",
        images: [
          {
            darkSrc: "/devops/portfolio-deploy-2611-dark.webp",
            lightSrc: "/devops/portfolio-deploy-2611-light.webp",
            alt: "Personal website deploy path: a push to main, a Sanity album publish, or a manual run starts one GitHub Actions workflow that builds Astro and rsyncs the files over SSH to nginx on the Hetzner edge; Tresor Ansible manages the vhost and TLS, and Tresor Terraform manages the Cloudflare zone.",
            caption: "diagram // deploy path"
          }
        ]
      }
    ]
  },
  {
    id: "alin-rusu-portfolio",
    favorite: false,
    group: "website",
    title: "Alin Rusu (alinrusu.xyz)",
    heroSrc: "/devops/alin-rusu-home-2611.webp",
    cardSummary: "A video portfolio where new work is organized on YouTube and appears in clear long-form, short-form, and assistant-editor galleries.",
    detailSummary: "The client updates the site through familiar YouTube playlists rather than a separate CMS; the Astro front end turns that ordered content into focused work pages.",
    summary: "The client updates the site through familiar YouTube playlists rather than a separate CMS; the Astro front end turns that ordered content into focused work pages.",
    topTags: [
      "astro",
      "youtube",
      "cloudflare"
    ],
    detailTags: [
      "astro",
      "youtube playlists",
      "cms-like workflow",
      "cloudflare",
      "manual builds",
      "content sync",
      "video portfolio"
    ],
    linkHref: "https://www.alinrusu.xyz/",
    linkLabel: "Live site",
    sections: [
      {
        heading: "Publishing shape",
        body: "The site was designed as a focused video portfolio from the start: long-form, short-form, and assistant-editor work live on dedicated pages, so visitors can scan the right category instead of landing on one mixed wall of clips."
      },
      {
        heading: "Owner workflow",
        items: [
          { label: "upload", text: "Alin uploads finished work to YouTube and orders the playlists the way he wants the portfolio to read." },
          { label: "refresh", text: "A scheduled Cloudflare Worker checks those playlists every hour and requests a new build only when they change." },
          { label: "result", text: "A new upload reaches the site without anyone running a deploy. YouTube works as a small CMS, with no separate admin panel." }
        ]
      },
      {
        heading: "Site overview",
        images: [
          {
            darkSrc: "/devops/site-alin-v2-2911-dark.webp",
            lightSrc: "/devops/site-alin-v2-2911-light.webp",
            alt: "Video editor portfolio runtime: a build syncs three YouTube playlists into a static Astro site served by one Cloudflare Worker; a cron in the same Worker compares playlists every hour and calls a deploy hook when they change; the contact form posts to /api/contact, which verifies Turnstile, rate-limits, and emails Alin.",
            caption: "diagram // serve, refresh, contact"
          }
        ]
      },
      {
        heading: "Work grid",
        images: [
          {
            src: "/devops/alin-rusu-work-grid-2611.webp",
            alt: "Video editor portfolio ui capture homepage work grid.",
            caption: "ui capture // homepage work grid"
          }
        ]
      },
      {
        heading: "Pages",
        images: [
          {
            src: "/devops/alin-rusu-long-form-2611.webp",
            alt: "Video editor portfolio ui capture playlist-backed page.",
            caption: "ui capture // playlist-backed page"
          },
          {
            src: "/devops/alin-rusu-contact-2611.webp",
            alt: "Video editor portfolio ui capture contact panel.",
            caption: "ui capture // contact panel"
          }
        ]
      },
      {
        heading: "Handoff",
        items: [
          { label: "my part", text: "The platform shape, the frontend, and the build path." },
          { label: "his part", text: "The content cadence." },
          { label: "why", text: "The site keeps growing without every new edit becoming a development request." }
        ]
      },
      {
        heading: "Client feedback",
        body: "“He moved fast, took all my wishes into account, and delivered exactly what I wanted.” Alin Rusu, in a Google review (translated from Romanian)."
      }
    ]
  },
  {
    id: "ai-chatbot",
    favorite: false,
    group: "featured",
    title: "AI Support Automation",
    heroSrc: "/devops/celum-agents-2911-light.webp",
    thumbSrc: "/devops/thumbs/celum-agents-card-2911-light.webp",
    thumbDarkSrc: "/devops/thumbs/celum-agents-card-2911-dark.webp",
    cardSummary: "Five Rovo agents across the Jira Service Management ticket lifecycle at CELUM, from intake checks to knowledge-base drafts, tested with my own Playwright runner. It grew out of a Teams assistant MVP at Steelcase.",
    detailSummary: "At CELUM I co-build Atlassian Rovo agents that check, classify, summarize, and turn support tickets into knowledge, with a person approving every step and a Playwright runner testing every change. It started as a single Teams assistant at Steelcase.",
    summary: "At CELUM I co-build Atlassian Rovo agents that check, classify, summarize, and turn support tickets into knowledge, with a person approving every step and a Playwright runner testing every change. It started as a single Teams assistant at Steelcase.",
    topTags: [
      "rovo",
      "jsm",
      "playwright"
    ],
    detailTags: [
      "rovo agents",
      "jira service management",
      "jira automation",
      "confluence",
      "playwright",
      "node.js",
      "json contracts",
      "ai evaluation",
      "copilot studio",
      "sharepoint",
      "teams"
    ],
    statusLabel: "ongoing",
    sections: [
      {
        heading: "From an assistant to a support pipeline",
        body: "At Steelcase I built one kind of thing: a Teams assistant that answered questions from the knowledge base. At CELUM the scope is the whole support lifecycle. Agents check new requests, suggest how to classify them, summarize closed tickets, find recurring problems the knowledge base does not cover, and draft the missing articles. I build it with the support lead, who brings the product judgment, tunes accuracy, shapes the knowledge phase, and signs off on what goes live."
      },
      {
        heading: "Agent pipeline",
        images: [
          {
            darkSrc: "/devops/celum-agents-2911-dark.webp",
            lightSrc: "/devops/celum-agents-2911-light.webp",
            alt: "Two phases of Rovo agents in Jira Service Management: request completeness and work type feed a support engineer; closed tickets flow through a summarizer, a KB librarian, an approval step, a KB creator, and a reviewed publish. A Playwright runner tests the agents underneath.",
            caption: "diagram // agent pipeline"
          }
        ]
      },
      {
        heading: "The five agents",
        items: [
          { label: "request completeness", text: "Checks a new request for the fields, products, and versions support needs, then says whether it is ready, needs a question to the customer, or needs a field corrected." },
          { label: "work type", text: "Suggests whether a ticket is support, a bug, a feature request, or a service request, and explains why, so the engineer can accept or override it." },
          { label: "summarizer", text: "Turns a closed ticket into a fixed seven-field JSON record. It runs with no tools and no outside sources, so it can only use what is in the ticket." },
          { label: "kb librarian", text: "Groups summaries into recurring problems, checks whether the knowledge base already covers them, and keeps a watchlist of patterns that are not frequent enough yet." },
          { label: "kb creator", text: "Drafts a standard knowledge-base article for an approved gap and stages it for review. Nothing is published without a person reading it." }
        ]
      },
      {
        heading: "What I owned",
        items: [
          { text: "Wrote the original specifications for all five agents and the playbooks for checking and triaging requests." },
          { text: "Built a Node.js and Playwright runner that drives the real Jira Service Management and Rovo screens in sandbox and production, validates the JSON, repairs formatting, and retries in a fresh session." },
          { text: "Ran regression tests across hundreds of real tickets, with single runs past 200, after every prompt change." },
          { text: "Measured how much an agent can process in one session before it stops, and what bulk runs cost." },
          { text: "Reproduced a Rovo defect where an agent conversation silently fell back to plain Rovo Chat without its instructions, and reported it to Atlassian, who escalated it to engineering." },
          { text: "Wrote the walkthrough the wider support team uses to work with the agents." }
        ]
      },
      {
        heading: "Testing",
        items: [
          { label: "reference sets", text: "Each agent has reference tickets chosen for the hard cases: bugs that cannot be reproduced, billable requests, customers running several products, and threads in German and English." },
          { label: "checks", text: "Outputs are checked against a schema and piloted in production." },
          { label: "regression", text: "Every prompt change is followed by a full rerun." },
          { label: "benchmark", text: "The agents were compared against Atlassian's built-in ones before deciding where custom agents were worth it." }
        ]
      },
      {
        heading: "Where it started: Steelcase",
        body: "Before CELUM, I built an AI service-desk MVP at Steelcase: two Microsoft Teams assistants over the company's IT knowledge. Its main finding shaped everything after it. Most weak answers were a knowledge problem, not an assistant problem, which is why the CELUM pipeline ends in knowledge-base work.",
        items: [
          { label: "knowledge", text: "Existing ServiceNow articles were exported, and documents that lived outside the knowledge base were added as PDFs, so both assistants read from one shared SharePoint library." },
          { label: "two assistants", text: "Built in Copilot Studio and published in Teams: one answers employees in chat, the other supports the IT desk. Both retrieve from the library and rephrase the answer." },
          { label: "testing", text: "A Python tool I wrote asked both assistants the same questions over and over, so answers could be compared between runs and weak ones traced back to their source." },
          { label: "finding", text: "Most weak answers came from stale, duplicated, or missing knowledge-base content, not from the assistant layer." },
          { label: "rollout plan", text: "Testing surfaced the next steps, which went into the rollout plan with the North America support team: automatic sync for new articles, a better search index, a step that collects the basics before answering, pre-filled ticket drafts, a review loop on answers, and cleanup of stale articles." }
        ],
        images: [
          {
            darkSrc: "/devops/service-desk-ai-2611-dark.webp",
            lightSrc: "/devops/service-desk-ai-2611-light.webp",
            alt: "Steelcase service desk AI MVP: KB exports and a manual PDF drop feed one document library, an agent layer serves a user agent and an IT agent, and testing surfaced knowledge, workflow, and review improvements.",
            caption: "diagram // steelcase mvp"
          }
        ]
      }
    ]
  }
];

export const devopsProjects = devopsProjectCatalog.map((project) => ({
  name: project.title,
  summary: project.summary,
  stack: project.detailTags,
  href: project.linkHref ?? project.repoHref ?? "",
  statusHref: project.statusHref ?? ""
}));

export const devopsFocus = [
  {
    label: "Systems",
    value: "Kubernetes, Linux, networks, containers, edge routing"
  },
  {
    label: "Ops",
    value: "triage, observability, evidence-driven escalation, lifecycle work"
  },
  {
    label: "Delivery",
    value: "repeatable deploys, cleanup, guardrails, fewer weird surprises"
  }
];
