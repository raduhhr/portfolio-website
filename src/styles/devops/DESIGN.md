---
version: alpha
name: Radu DevOps Editorial
description: Editorial portfolio for application support, infrastructure, automation, and client work.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    url: "https://craft.wild.as/"
    captured: "2026-10-31"
  review:
    status: draft
  intent:
    audience: Hiring teams, engineering peers, and prospective infrastructure clients.
    primary-task: Understand the work, inspect project evidence, and reach the CV or contact form.
    character: Large plain typography, white space, fine rules, and a distinct pixel signal field.
    density: editorial
    theme: light-first with a dark alternative
    references:
      - "https://www.zeroslop.design/library/craft-wild-as"
      - "https://craft.wild.as/"
      - "https://www.juxtopposed.com/cat-wallpapers"
  preferences:
    must-use:
      - Real project screenshots and a DevOps-first project order.
      - Clear live, ongoing QA, and planned status language.
      - Keyboard-operable project details and contact form.
    must-avoid:
      - Terminal chrome, boxed skill tags, and repeated card shadows.
      - Wild branding, text, or mosaic artwork.
    preserve:
      - Existing project content, links, details, and contact behavior.
      - The separate webdev and photo visual identities.
  implementation:
    token-source: src/styles/devops/tokens.css
    component-sources:
      - src/components/devops/DevopsHeroSection.astro
      - src/components/devops/DevopsProjectsSection.astro
      - src/components/devops/DevopsSkillsSection.astro
      - src/components/devops/DevopsExperienceSection.astro
      - src/components/devops/DevopsContactSection.astro
      - src/components/devops/DevopsFooter.astro
    style-sources:
      - src/styles/devops/editorial.css
    script-sources:
      - src/scripts/devops/pixel-field.js
    font-assets:
      - Google Fonts Inter Tight and IBM Plex Mono with local fallbacks
    image-assets:
      - public/devops/signal-field.svg
      - Existing project screenshots in public/devops and public/webdev
    icon-assets: []
  unresolved:
    - The reference uses Sneak, which is not supplied for this project; Inter Tight is an authored substitute.
    - Cloud contours are procedurally generated; exact frame-for-frame parity with the reference is not claimed.
    - Intermediate reference breakpoints are not present in the library record.
    - The local canvas field is an original interpretation of the public site's motion, not its source implementation.
    - Section-specific hearts and the Tetris game are not mapped to portfolio content. Experience uses the arrow and XP pointer shape. The footer keeps the self-building skyline without the playable game.
  layout:
    content-max: 1280px
    viewport-min: 320px
  breakpoints:
    mobile: 768px
    wide: 1080px
  border:
    width-default: 1px
    color-default: "{colors.outline}"
  pixel-art:
    cell: 9px
    hero-height-min: 480px
    hero-height-max: 860px
    hero-height-fluid: 35vw
    mobile-height-min: 330px
    mobile-height-max: 460px
    marquee-height: 156px
    mobile-marquee-height: 104px
    skyline-height: 126px
    idle-delay: 4500ms
    idle-walk-speed: 156px/s
    idle-radius: 34px
    charge-duration: 2000ms
    click-colors: [signal-blue, signal-coral, signal-navy]
  motion:
    duration-fast: 160ms
    easing-standard: ease-out
  accessibility:
    target-min: "{spacing.control-height}"
    focus-width: 2px
    focus-offset: 3px
    focus-color: "{colors.primary}"
colors:
  primary: "#3455D1"
  primary-hover: "#243FA8"
  on-primary: "#FFFFFF"
  surface: "#FAFAF8"
  on-surface: "#0A0A0A"
  surface-muted: "#F0F0EC"
  on-surface-muted: "#41434B"
  outline: "#D8D9D5"
  signal-blue: "#3B5BD9"
  signal-yellow: "#F5C518"
  signal-neon: "#DFFF00"
  signal-coral: "#E9502E"
  signal-navy: "#1C2541"
  dark-surface: "#101217"
  dark-on-surface: "#F3F4F0"
  dark-muted: "#B9BDC7"
  dark-outline: "#343A46"
  error: "#B42318"
  on-error: "#FFFFFF"
typography:
  headline-lg:
    fontFamily: "Inter Tight, Arial, sans-serif"
    fontSize: 82px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -2.5px
  headline-md:
    fontFamily: "Inter Tight, Arial, sans-serif"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -1.5px
  body-md:
    fontFamily: "Inter Tight, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.48
    letterSpacing: 0px
  label-md:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 1px
spacing:
  xs: 6px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  section: 104px
  control-height: 44px
rounded:
  none: 0px
components:
  action-primary:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  action-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
  action-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  skill-row:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
  project:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  signal-field:
    backgroundColor: "{colors.signal-navy}"
    textColor: "{colors.signal-yellow}"
    rounded: "{rounded.none}"
  signal-burst:
    backgroundColor: "{colors.signal-blue}"
    rounded: "{rounded.none}"
  signal-node:
    backgroundColor: "{colors.signal-coral}"
    rounded: "{rounded.none}"
  signal-glow:
    backgroundColor: "{colors.signal-yellow}"
    rounded: "{rounded.none}"
  dark-panel:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-on-surface}"
    rounded: "{rounded.none}"
  dark-label:
    textColor: "{colors.dark-muted}"
    typography: "{typography.label-md}"
  dark-rule:
    backgroundColor: "{colors.dark-outline}"
    height: "{spacing.xs}"
---

# Radu DevOps Editorial

## Overview

This file applies only to `/devops/`. The reference supplies an editorial composition: white surface, large sans type, restrained labels, fine rules, and a pixel field. The live site also has a moving pixel field, pointer response, and an idle pixel character. The local page uses those principles with original project content, drawing logic, and artwork. I inspected the public HTML on 2026-10-30 and kept it in ignored `.qa/craft-reference/` for analysis.

## Colors

- `surface`: Use for the light page. The white and near-black pair comes from the reference DESIGN.md.
- `on-surface`: Use for primary text.
- `primary`: Use for links and focus. Cobalt is an authored selection from the reference image family.
- `primary-hover`: Use for hovered actions.
- `on-primary`: Use for text on filled blue actions.
- `signal-blue`: Use for the cloud field, pointer transitions, and click waves.
- `signal-yellow`: Use in the original pixel artwork and idle Pac-Man.
- `signal-coral`: Use in the original pixel artwork.
- `signal-navy`: Use in the original pixel artwork.
- `surface-muted`: Use for quiet surfaces.
- `on-surface-muted`: Use for secondary text.
- `outline`: Use for rules and borders.
- `dark-surface`: Use for the optional dark page.
- `dark-on-surface`: Use for the optional dark text.
- `dark-muted`: Use for quiet dark mode text.
- `dark-outline`: Use for rules in dark mode.
- `error`: Use for form errors.
- `on-error`: Use for error labels on filled alerts.

## Typography

- `headline-lg`: Use for the hero statement. The reference uses Sneak at about 75px on desktop. Inter Tight is the available substitute.
- `headline-md`: Use for section titles and primary project names.
- `body-md`: Use for descriptions and long-form project text.
- `label-md`: Use for metadata, navigation, and actions. Keep it sparse so body copy stays readable.

## Layout

Use a wide hero split between the three-line statement and concise role summary. Place the original pixel signal field below that split. Use a tall full-width cloud field that has open channels, navy and cobalt masses, warmer interior regions, and a fragmented lower edge. Separate the hero summary with a fine vertical rule on desktop. Leave a quiet interval before the unboxed proof strip.

Use ruled rows for Skills and Experience, then an image-led project sequence in two groups: Commercial projects (AI Support Automation, Dream Sails, then the other client sites) and Personal projects led by Tresor. Every project has a 360px thumbnail; diagram-led projects use a zoomed-out light or dark diagram card that matches the theme. Keep the page within `content-max` and preserve generous white space.

### Responsive behavior

Below `mobile`, stack each split and preserve the reading order. Project rows put a small 16:10 thumbnail, uncropped, beside the number and title, with tags and Details sharing the last line. Project and Experience summaries show three lines; Details opens the rest. Give controls at least `control-height`. Keep navigation and project numbers fully visible at `viewport-min`. At intermediate widths, reduce the hero headline, then stack the columns.

## Elevation & Depth

Use rules, spacing, and contrast to show hierarchy. Do not add decorative shadows to project or skill surfaces.

## Shapes

- `none`: Use square edges for actions, media, rules, and the detail dialog.

## Components

### Actions

Use `action-primary` for the CV and the contact form submission. Use `action-secondary` for other links. Show a visible hover underline or color change, a focus outline, and an unchanged label on press.

### Projects

Keep images prominent, titles large, summaries concise, and metadata in small mono text. Keep each project's existing detail dialog, links, and status. A text-only QA project can use a distinct quiet surface; do not imply a production screenshot.

### Signal artwork

Use `signal-field` for the pixel band, `signal-node` for its coral highlights, and `signal-glow` for bright pixels. This artwork is original to this site.

### Contact

Use “LET’S TALK!” pixel lettering for the scrolling marquee, stamped into the shared field on the nine-pixel grid with a diagonal color shimmer. Use a smaller “Contact me” as the invitation heading, with generous space below the marquee. Add modest horizontal travel in response to vertical scrolling.

The contact information and working form remain in an editorial split, separated with a fine rule. Preserve all field labels, validation, verification, and submission behavior.

End the page with a low skyline of grid cells flush with the page bottom, built by falling tetris pieces in the signal palette. When it reaches the top it blinks out and rebuilds. Stack the contact columns and remove the dividing rule on mobile. The decorative canvases remain hidden from assistive technology; the semantic heading carries the invitation.

### Dark mode

Use `dark-panel`, `dark-label`, and `dark-rule` to preserve the light design's hierarchy in dark mode.

### Skills and Experience

Two small pixel cats sit on the black rule at the right of these sections: Holly, a tuxedo, on Skills, and Molly, a tabby, on Experience. Each holds one of three poses (sitting, arched back, stretching) for 7.5 seconds, then swaps with a hard cut, so they stay quiet decoration. Reduced motion shows one still pose. They have a dark outline and flat colors, and their colors come from the `--cat-*` tokens. Both are based on PIXTA sprites supplied by the site owner and recolored; confirm the license before deploying.

Use ruled editorial rows, with labels on one side and readable text on the other. Keep the full support and project scope. Let expanded Experience content flow below its summary.

## Do's and Don'ts

- Do use the reference's structure and restraint with original copy and artwork.
- Do preserve the site's live and ongoing distinctions.
- Do keep image alt text and status words visible.
- Do check desktop, mobile, dark mode, focus, and reduced motion on localhost.
- Do not copy the reference's artwork, logo, or language.
- Do not turn project proof into decorative thumbnails.
- Do not add boxed keyword chips or terminal prompts to the new page.

## Motion

Reveal the hero lines in short steps when the page loads. Fill in the field progressively, then move narrower cloud currents with layered, smoothly interpolated noise and scattered pixels along color transitions. Use a shared fine pixel grid with open one-pixel gutters, including at high display density.

On phones the grid uses six-pixel cells, a shorter hero, and the same band scale as desktop, and a tap sends a small click wave. Project rows are compact, with a small thumbnail beside the title, summary and tags. Reveals stay short and use only opacity and small transforms. One fixed canvas sits behind the page content. The clouds, pointer, click waves, marquee and Pac-Man all write to one heat field, so they blend, and the same color ramp applies to all of them. On fine pointers, accumulate color along the pointer path: a 30px core inside the field, 19px elsewhere, with a short trail that decays through the palette. Keep hero text blocks clear of field pixels. After the recorded idle delay, a yellow Pac-Man chomps across the screen in a straight line, eating a row of one-cell pellets, then repeats on a fresh row.

In Experience, the pointer becomes a bold up arrow and XP stamped into the field along its path, so it leaves the same fading trail. It pops in with a small burst of sparks when entering the section and stays otherwise still. It turns off over buttons such as Details. Idle Pac-Man still takes over. Near the contact links, the pointer becomes a thin arrow aimed at the closest link, with a bright band travelling to its tip.

A press grows the pointer heat over 2.2 seconds. Release sends a broken blue and navy ring across the field, with a coral core on stronger holds; its reach grows with the hold, and a full hold crosses the screen. Short clicks remain local.

Cancel charging on blur or pointer cancellation. Do not add yellow click rings.

Keep project entrances. Do not add decorative hover borders to project images. Pause offscreen cloud and contact canvases and suspend all drawing in hidden tabs. Respond immediately to changes in reduced-motion and pointer capability. Reduced motion uses the hero SVG, static contact artwork, and no pointer effect. Coarse pointers have no cursor decoration.

## Imagery

The page draws the moving field in `pixel-field` when motion is on. Keep `signal-field.svg` as the static fallback with empty alt text. Use existing real screenshots as evidence, with their current alt text and detail captions.

## Accessibility

Keep the source order as the reading order. Preserve labeled buttons, form fields, dialog focus behavior, and the skip link. Use the recorded focus width, offset, and color. Do not rely on color alone for project status.
