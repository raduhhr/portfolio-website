---
version: alpha
name: Radu Webdev Clients
description: The dottxt.ai visual system applied to Radu's client portfolio, isolated from DevOps and photography.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    url: https://www.zeroslop.design/library/dottxt-ai
    paths:
      - src/styles/webdev/references/dottxt-ai.DESIGN.md
      - src/data/webdevCopy.ts
    captured: "2026-11-01"
  review:
    status: draft
  intent:
    audience: Small business owners in Romania and abroad.
    primary-task: Inspect real client work, understand the price, and request a quote.
    character: Inset desktop frame, pixel headlines, small mono controls, generous white space, client panels built like the hero.
    density: spacious
    theme: light-first with an explicit dark alternative
  preferences:
    must-use:
      - Match the dottxt.ai reference composition and square controls around real client content.
      - Keep Dream Sails, Alin Rusu, and Show For Everyone distinct from personal work.
      - Keep the original reference document unchanged in the webdev references directory.
      - Use local fonts with Romanian diacritics.
    must-avoid:
      - DevOps styles, artwork, fonts, or design file imports.
      - Invented quotes, client identities, launch status, or metrics.
      - Developer terminal commands in business-facing copy.
    preserve:
      - Romanian and English routes, case-study content, and contact endpoint.
      - Explicit live and in-progress labels.
  implementation:
    token-source: src/styles/webdev.css
    component-sources:
      - src/components/webdev/WebdevHero.astro
      - src/components/webdev/WebdevRail.astro
      - src/components/webdev/WebdevWork.astro
      - src/components/webdev/WebdevNav.astro
      - src/components/webdev/WebdevFooter.astro
      - src/components/webdev/WebdevContact.astro
    style-sources:
      - src/styles/webdev.css
    script-sources:
      - public/webdev/site-v4.js
      - src/scripts/webdev/graphics.js
      - src/scripts/webdev/graphics-field.js
      - src/scripts/webdev/graphics-masks.js
      - src/scripts/webdev/projects.js
      - src/scripts/webdev/rail-field.js
      - src/scripts/webdev/smooth-scroll.js
    font-assets:
      - public/webdev/fonts/pixelify-sans.woff2
      - public/webdev/reference/neue-bit-bold.woff2
      - public/webdev/reference/neue-montreal-book.woff2
      - public/webdev/reference/neue-montreal-mono-book.woff2
    image-assets:
      - public/webdev/client-dream-sails-20261128-1.webp
      - public/webdev/client-alin-rusu-20261128-1.webp
      - public/webdev/client-show-for-everyone-20261128-1.webp
    icon-assets: []
  unresolved:
    - Neue Bit, Neue Montreal, and Neue Montreal Mono need a web license before publication. Provenance is recorded with the font files.
    - Dream Sails has no supplied testimonial; do not add one.
  layout:
    content-max: none
    viewport-min: 320px
    desktop-gutter: 16px
    mobile-gutter: 0px
    rail-width: 240px
    content-padding: 32px
  breakpoints:
    rail-compact: 1200px
    rail-hidden: 1000px
    mobile: 760px
  border:
    width-default: 1px
    color-default: "{colors.outline}"
  modes:
    dark:
      colors:
        surface: "#1A1A1A"
        on-surface: "#FFFFFF"
        outer-surface: "#0E0E0E"
        muted: "#B0B0B0"
        outline: "#7A7A7A"
        primary: "#FFFFFF"
        on-primary: "#000000"
  motion:
    image-duration: 400ms
    pixel-frame-interval: 50ms
    easing-standard: ease
    reduced: static artwork and no smooth scroll or transforms
  accessibility:
    focus-width: 3px
    focus-offset: 4px
    focus-color: "{colors.focus}"
    mobile-target-min: 44px
colors:
  primary: "#000000"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#000000"
  outer-surface: "#EEEEEE"
  muted: "#535353"
  outline: "#000000"
  contact-brown: "#79311B"
  pink: "#DDB8CA"
  blue: "#94AAD4"
  ochre: "#BD932F"
  green: "#0D4937"
  focus: "#315CA4"
  error: "#AD2424"
typography:
  headline-lg:
    fontFamily: "Neue Bit, Pixelify Sans, sans-serif"
    fontSize: 203.7px
    fontWeight: 400
    lineHeight: 0.75
    letterSpacing: 0px
  headline-md:
    fontFamily: "Neue Montreal, sans-serif"
    fontSize: 70px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -3px
  body-md:
    fontFamily: "Neue Montreal Mono, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
  label-md:
    fontFamily: "Neue Montreal Mono, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 64px
  section: 112px
  control-height: 38px
rounded:
  action: 0px
  media: 0px
components:
  page:
    backgroundColor: "{colors.outer-surface}"
    textColor: "{colors.muted}"
  focus:
    textColor: "{colors.focus}"
  key-pink:
    backgroundColor: "{colors.pink}"
  key-blue:
    backgroundColor: "{colors.blue}"
  key-ochre:
    backgroundColor: "{colors.ochre}"
  key-green:
    backgroundColor: "{colors.green}"
  action-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.action}"
    height: "{spacing.control-height}"
    padding: "{spacing.xs}"
  contact-graphic:
    backgroundColor: "{colors.contact-brown}"
    textColor: "{colors.pink}"
---

# Radu Webdev Clients

## Overview

Apply this design only to webdev. Preserve the independent DevOps and photography systems. The user requests the .txt reference's visual effects and composition around real portfolio content.

Keep the unchanged library download in [dottxt-ai.DESIGN.md](references/dottxt-ai.DESIGN.md). Read [REFERENCE-AUDIT.md](references/REFERENCE-AUDIT.md) for source declarations, animation equations, adaptation details, and verification limits.

## Colors

- `primary`: Black action background; pair with `on-primary` for white text.
- `surface`: White page background; pair with `on-surface` for black text.
- `outer-surface`: Neutral exterior; use `outline` for rules.
- `muted`: Secondary text.
- `pink`: Contact form surface.
- `pink`: The one accent, on every button key.
- `green`, `ochre`, `blue`: Tier keys for Alin Rusu, Show For Everyone, and Dream Sails.
- `blue`, `ochre`, `green`, `pink`: The four process bars.
- `contact-brown`: Contact graphic background; use `pink` for symbols and the adjacent form.
- `on-primary`: Healthy memory in the footer field, with greys, against `primary`.
- `pink`, `blue`, `ochre`: Faults in the footer field. Color means a fault there, and nothing else.
- `focus`: Keyboard location; use `error` for invalid fields.

Light is the default. Honor an explicit saved dark preference. Preserve the contact and graphic palettes in both modes.

## Typography

Use `headline-lg` for the pixel hero and client names. Use `headline-md` for section headings. Use `body-md` for project details and `label-md` for controls.

Draw pixel symbols on a 23 by 23 grid at a whole-number scale, with one outline, one small detail, and wide gaps. Do not fill them, except the football's patches. Navigation icons use the same grid. The hero row stands for real work: boats, film, football, a cat, and websites.

Use the captured Neue Bit and Montreal fonts. Pixelify supplies Romanian glyphs missing from Neue Bit. The asset provenance file records source URLs and unresolved distribution rights.

Constrain hero type to its content container. Offset the second line on desktop and align it on mobile. Preserve real Romanian and English text.

## Layout

Use the layout metadata for the exterior gutter, rail width, and content padding. The bordered desktop page scrolls inside the fixed viewport. Contact and footer extend behind the rail.

Order content as hero, client stage, personal work, pricing, process, about, contact, and footer. Preserve the real project screenshots and quote.

Each client repeats the hero layout at the hero's height. When desktop dimensions allow the full content, each client pins to the top of the scrollport and the next one slides over it. Otherwise show every client in document order.

### Responsive behavior

Use the recorded breakpoints to compact navigation, hide the rail, and stack content. Mobile runs edge to edge with an inner reading gutter. The page scrolls natively. Client panels slide over one another below a sticky project picker. Tall panels pin only after their actions come into view. Reduced motion uses ordinary document flow. Keep all client content accessible.

## Elevation & Depth

Use flat surfaces and thin rules. Give only the hero and client windows a hard offset shadow. Avoid soft shadows.

## Shapes

Use `action` and `media` with square corners. Keep navigation keys and pixel cells square.

## Components

### Page

Use `page` for the exterior. Keep the main scrollport bordered and full width. Reserve rail space only where the desktop layout needs it.

### Focus

Use `focus` and the recorded accessibility outline settings. Keep keyboard focus visible when navigation selects a client.

### Key

Every button key uses `pink`, the one accent across the site. Tier keys are the one exception: they color-code a client on its tag and on its price card. Status keys stay neutral. Keys are not keyboard shortcuts. Navigation links use line icons instead of keys.

### Action

Use `action-primary` for compact links and form submission. Scramble visual label characters on hover or focus. Keep an unchanged accessible label.

### Client

Each client uses the hero's structure and nothing else: a label, the name in hero type, a window, and right-aligned text. The label holds the position out of three, the trade, a status key, and a tier key. The status key is neutral for live and outlined for in progress.

The window shows one whole screenshot of the real site and links to it, with the site's address in its bar. Never crop it: the window takes its width from the height left over, and short screens set the name on one line. The text is the statement in hero promise type, then the facts in small mono. Two buttons follow: the case study, when there is one, and the live site.

Do not add colored panels, progress bars, arrows, or picture switchers to clients.

### Pricing

Show three plain options side by side, with nothing hidden in disclosures: landing site, complete site, and migration or larger project. Each one shows its name, who it suits, a price in pixel type, and what it includes. Name options by what the customer gets, never by how you build them.

Each option has one real client as its example: Alin Rusu, Show For Everyone, and Dream Sails. Show clients in that same order, so the price rises. Cards link down to the client, and tier tags link up to pricing.

### Hero window

The hero window holds a short text summary in small mono: the site, then design, mobile, code and domain, launch, and price. Never put a client screenshot in it, because the clients follow directly below.

### Side column

Show only the small memory dump and the dismissible note. Its outer blocks usually hold a pattern, which draws its edge without a frame. The note links to the contact form. Keep the rail visible over the footer. Do not repeat navigation links or calls to action here, because the navigation bar already has them.

### Contact

Use the pink form and brown graphic split. Cycle the six outline pixel symbols. Preserve labels, validation, security verification, sending state, success state, and email fallback.

### Footer

Use a full-width black surface. Place the logo, then outlined white buttons to DevOps, Photo, Google reviews, and WhatsApp, above four bottom-aligned link groups. Fill the remaining height with the memory dump field.

The field behaves like failing memory. Hovering wears out the blocks around the pointer. They read from the wrong address, grow stuck lines, or flip bits, then recover after a few seconds. A press and hold kills memory outward from the pointer, leaving only stuck bits behind, and a full hold takes three seconds.

The release is sudden death, like pulling the RAM. The dead area fills with a few blocks repeating, one row out of step with the next, then memory comes back from the top. A tap kills a small patch.

## Do's and Don'ts

- Do preserve verified client facts, bilingual routes, prices, and the contact endpoint.
- Do keep the original reference download separate from this project record.
- Do retain the reference graphics and record their provenance.
- Do not restore the earlier white skyline.
- Do not invent testimonials, client identities, or launch status.
- Do not edit the DevOps design or components.
- Do not claim browser parity from a build or simulated interaction test.

## Motion

Use the memory dump field from `graphics-field.js`. It is a grid of blocks. Each block shows noise, stripes, a checker, a solid color, or black until it re-rolls at its own moment. Keep it hard and digital, with no smooth curves or fluid motion.

The field stays calm. A block holds its pattern for 1.8 to 7.8 seconds, and each block changes once when it fails and once when it recovers. Never flash, invert, or strobe a large area, because a large area changing more than three times a second can trigger seizures. Avoid fine high-contrast patterns over large areas for the same reason.

The rail shows the same memory dump as the footer in black and grey on white. Only the footer has color. The pointer wears out blocks at its matching spot, so a short trail shows how the mouse moves around the page. Cycle the contact masks in order, and pause graphic animation offscreen and in background tabs.

One mouse-wheel movement or trackpad swipe moves one client. The hero and each client are one stop, and momentum does not carry past a stop. Do not use CSS scroll snap for this, because it pulls short wheel movements back to the same client. Support client anchors.

Ease mouse-wheel scrolling on wide screens with `smooth-scroll.js`, which also makes the client stops. Keyboard, scrollbar, and touch scrolling stay native.

Pricing and process come alive once on arrival: prices scramble, and a colored bar fills across each step in hard steps. Hovering a price card raises a block through it in hard steps and inverts it.

Text hover uses a square cursor, staggered random-letter beats, and restoration of the original label. Restore immediately on pointer leave or blur.

Reduced motion uses static graphics with no pointer effects, unpinned clients, native scrolling, and immediate anchor navigation. Keep text and project content available without JavaScript.

## Imagery

Use one sharp screenshot of the real site for each client. It fills the window from the top. Capture at 1280 by 1000 at double density, and close cookie prompts first. Load project screenshots lazily. Decorative art is original and listed in `public/webdev/art/README.md`.

## Accessibility

Keep native links, buttons, labels, and disclosures. Include a skip link, visible focus, and text status labels. Keyboard focus brings a covered client back into view.

Return focus on menu Escape and note dismissal. Expose validation errors and focus the first invalid field. Never send a live test message during interface checks.

### Verification

Verify both languages at actual desktop and mobile viewport dimensions. Check overflow, stage navigation, rail behavior, reduced motion, and console/network output. Record browser limitations separately from successful static checks.
