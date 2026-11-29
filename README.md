# Radu Circei — personal website

My personal website brings three distinct experiences into one static Astro build, served by nginx on my own Hetzner edge VPS behind Cloudflare.

[Portfolio home](https://raduhhr.xyz/) · [DevOps](https://raduhhr.xyz/devops/) · [Webdev](https://raduhhr.xyz/webdev/) · [Photography](https://raduhhr.xyz/photo/)

![Portfolio entry page](docs/assets/portfolio-root-2611.webp)

Architecture and public evidence refreshed on 29 November 2026.

## Three experiences

| Section | Purpose and implementation |
| --- | --- |
| DevOps | Support experience and technical case studies, architecture diagrams, an updated CV, project dialogs, and a canvas pixel field. English and Romanian pages. |
| Webdev | Small-business website work, three live client case studies, pricing, process, and enquiries. English and Romanian pages with local business metadata. |
| Photo | A photography archive with albums, image ordering, captions, alt text, covers, and crop overrides managed through a Sanity-backed Photo Admin. |

The sections have their own visual identities, interactions, and content while sharing routing, build, metadata, and delivery infrastructure. Client-side JavaScript handles themes, canvas graphics, modals, galleries, navigation, and forms. Scripts are bundled under hashed filenames.

![Client-facing Webdev section](docs/assets/portfolio-webdev-2611.webp)

![Photography archive](docs/assets/portfolio-photo-2611.webp)

## Runtime

![Pages, content, and contact handling](docs/assets/portfolio-runtime-2611-dark.webp)

Visitors reach the static Astro pages through Cloudflare and nginx. The content path and contact path run independently of static file serving.

- Photo Admin edits published album content in Sanity. Astro reads that content during the build.
- A separate Cloudflare Worker receives contact submissions, checks the origin and Turnstile token, applies a KV-backed rate limit, and sends email through AWS SES.
- The frontend contains public configuration only. Contact delivery and publishing credentials belong in their respective backend or CI environments.

## Delivery and publishing

![Build and deployment workflow](docs/assets/portfolio-deploy-2611-dark.webp)

A push to the private site's `main` branch, a manual workflow run, or a Sanity publish dispatch starts GitHub Actions. The workflow builds Astro and rsyncs the static output over SSH to nginx on the edge VPS. Tresor's Ansible manages the vhost and TLS; its Terraform manages the Cloudflare zone.

Publishing content therefore produces a new static build. Photo Admin owns the album content; Astro owns page composition, gallery behavior, routing, styling, and metadata.

## Repository scope and history

This is the public case study and historical source repository. The current Astro application is maintained in a separate private repository. The November diagrams and screenshots show the current site.

The root `index.html` and `middleware/` directory preserve the earlier implementation: a standalone HTML landing page and contact Worker code. They document the site's development history and are not the source for the current Astro frontend. Their original commits remain in Git history.

The current application uses Astro, TypeScript, Sanity, browser JavaScript and canvas, Cloudflare Workers/Turnstile/KV, AWS SES, GitHub Actions, and nginx. The former Cloudflare Pages frontend deployment has been replaced by the VPS delivery path documented above.

For infrastructure ownership, routing, and operations, see the [Tresor public evidence repository](https://github.com/raduhhr/tresor).
