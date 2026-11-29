---
version: "alpha"
name: "Dottxt"
description: "Reference design from a website capture. Computed values and representative element roles remain draft."
x-zsd:
  profile: "0.1"
  kind: "reference"
  source:
    method: "generated"
    url: "https://dottxt.ai/"
    captured: "2026-10-06"
  review:
    status: "draft"
  unresolved:
    - "Role assignments use representative DOM elements and need visual inspection."
    - "Audience, design rationale, alternate routes, and theme coverage need inspection."
    - "Interaction states, keyboard behavior, and reduced motion need direct inspection."
    - "Color counts and font declarations do not establish semantic roles."
    - "The capture omits 1 requested assets. Archive coverage needs inspection."
    - "The capture hid overlay containers before the screenshots. The screenshots do not show them."
  layout:
    desktop-viewport: "1440px"
    desktop-content-width: "1408px"
    desktop-display: "block"
    mobile-viewport: "390px"
    mobile-content-width: "358px"
  evidence:
    method: "computed-style"
    scope: "Computed styles and representative visible elements. Overlay containers were excluded from role sampling. No interaction-state or visual fidelity review."
    selectors:
      colors.primary: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > section:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div > div:nth-of-type(3) > a:nth-of-type(1)"
      colors.on-primary: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > section:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div > div:nth-of-type(3) > a:nth-of-type(1)"
      colors.surface: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > div:nth-of-type(1) > div:nth-of-type(2) > div > div > div > div > p"
      colors.on-surface: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > div:nth-of-type(1) > div:nth-of-type(2) > div > div > div > div > p"
      typography.headline-lg: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > section:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > h1"
      typography.body-md: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > div:nth-of-type(1) > div:nth-of-type(2) > div > div > div > div > p"
      typography.label-md: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > section:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div > div:nth-of-type(3) > a:nth-of-type(1)"
      typography.headline-md: "html > body > div:nth-of-type(4) > div > div > div:nth-of-type(2) > div > main > div > div:nth-of-type(2) > section > div:nth-of-type(1) > div > div > div > div:nth-of-type(2) > div > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > h2"
    viewports:
      - {"width": 1440, "height": 900}
      - {"width": 390, "height": 664}
    mobile-typography:
      headline:
        fontFamily: "neueBitBold, sans-serif"
        fontSize: "65.2312px"
        fontWeight: 700
        lineHeight: 0.75
        letterSpacing: "0px"
      body:
        fontFamily: "PPNeueMontrealMonoBook, sans-serif"
        fontSize: "12px"
        fontWeight: 350
        lineHeight: 1.3333
        letterSpacing: "0px"
      action:
        fontFamily: "PPNeueMontrealMonoBook, sans-serif"
        fontSize: "12px"
        fontWeight: 400
        lineHeight: 1
        letterSpacing: "0px"
    imagery:
      images: 8
      canvases: 7
      svg: 18
    action-label: "Try the API A"
  motion:
    action-transition:
      duration: "0s"
      timing: "ease"
  elevation:
    action-shadow: "none"
colors:
  primary: "#000000"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#000000"
typography:
  headline-lg:
    fontFamily: "neueBitBold, sans-serif"
    fontSize: "203.7px"
    fontWeight: 700
    lineHeight: 0.75
    letterSpacing: "0px"
  body-md:
    fontFamily: "PPNeueMontrealMonoBook, sans-serif"
    fontSize: "12px"
    fontWeight: 350
    lineHeight: 1.3333
    letterSpacing: "0px"
  label-md:
    fontFamily: "PPNeueMontrealMonoBook, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0px"
  headline-md:
    fontFamily: "PPNeueMontrealBook, sans-serif"
    fontSize: "70px"
    fontWeight: 350
    lineHeight: 1.1
    letterSpacing: "0px"
spacing:
  space-1: "8px"
  space-2: "12px"
  space-3: "16px"
  space-4: "20px"
  space-5: "22px"
  space-6: "24px"
  space-7: "32px"
  space-8: "64px"
  space-9: "80px"
  space-10: "96px"
  space-11: "180px"
  space-12: "240px"
  action-x: "8px"
  action-y: "8px"
  control-height: "38px"
rounded:
  action: "0px"
components:
  action-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    height: "{spacing.control-height}"
    rounded: "{rounded.action}"
---

# Dottxt

## Overview

A reference record of the captured page. Values come from visible elements and computed styles at the recorded viewports.
Role assignments remain draft. Compare the record with the source screenshots before use.

## Colors

- `primary`: Use for the sampled action surface.
- `on-primary`: Use for text on the sampled action.
- `surface`: Use for the surface under the sampled body text.
- `on-surface`: Use for the sampled body text.

## Typography

- `headline-lg`: Use for the sampled page title.
- `body-md`: Use for the sampled body text.
- `label-md`: Use for the sampled action label.
- `headline-md`: Use for the sampled section title.

## Layout

`x-zsd.layout.desktop-content-width` records the sampled main element width.
`x-zsd.layout.desktop-viewport` records its viewport.
Spacing tokens record observed intervals. They do not establish an approved spacing scale.

### Responsive behavior

Compare `x-zsd.layout.mobile-content-width` at `x-zsd.layout.mobile-viewport` with the desktop observation.
Intermediate widths, overflow rules, and layout breakpoints need direct inspection.

## Elevation & Depth

`x-zsd.elevation.action-shadow` records the sampled action shadow. Other depth rules need direct inspection.

## Shapes

- `action`: Use for the sampled action radius.

## Components

### Action

Use `action-primary` for the representative action. Use `action-x` and `action-y` for its horizontal and vertical padding.
Use `control-height` for its observed height.
Hover, focus, pressed, disabled, loading, empty, error, and success states need direct inspection.

## Do's and Don'ts

- Do keep the source URL and capture date with this reference.
- Do compare representative roles with the source screenshots.
- Do keep missing behavior explicit.
- Do not substitute the plugin starter values.
- Do not treat a format check as visual approval.
- Do not infer interaction behavior from static screenshots.

## Motion

`x-zsd.motion.action-transition` records the sampled action transition. Animation timing and reduced motion need direct inspection.

## Iconography

Icon sources and stroke rules need direct inspection.

## Imagery

`x-zsd.evidence.imagery` records counts for images and graphics. Image treatment and crop rules need direct inspection.

## Accessibility

Token contrast checks apply to the sampled pairs. Keyboard paths, labels, and screen reader behavior need direct inspection.
This reference does not establish accessibility conformance.
