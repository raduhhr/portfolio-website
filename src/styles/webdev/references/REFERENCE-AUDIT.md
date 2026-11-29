# .txt reference capture — 2026-11-01

Reference: https://dottxt.ai/ and https://www.zeroslop.design/library/dottxt-ai

**2026-11-01 update:** this audit describes the original capture. The dottxt.ai SVGs and footer palette and equations are no longer used. See `public/webdev/art/README.md`. The layout, timing, and font notes still apply.

The library DESIGN.md is retained unchanged beside this file. This audit supplements it with the live site's published HTML, CSS, JavaScript, SVGs, and font files. Raw research is in ignored `.qa/webdev-dottxt/source/`; this document records the reusable findings. The source code was inspected as text, not executed. Source declarations are distinguished from browser measurements below.

## Evidence and limitations

The user's screenshot establishes the full-width black footer, overlay rail, and dense cream/orange/sage pixel field. Its flat pixel colors were sampled. The initial implementation was viewed at 1280x720 before this fidelity revision. After that, browser tooling repeatedly returned `Local browser use is disabled in Work settings`. The revised layout and timing have not been visually verified in a browser. No responsive screenshot or final pixel-parity claim is supported.

## Source declarations

- Page exterior 16px; header 46px plus border; main gap 16px; scroll window height `100svh - 6rem`; body overflow hidden; internal scrollbar 8px.
- Side rail 240px, padding 16px, right 8px, top 16px, 16px gaps. It overlays contact and footer instead of ending before them.
- NeueBit-Bold: pixel display; PPNeueMontreal-Book: sans; PPNeueMontrealMono-Book: mono. Hero source clamp: `56px, 13.8px + 13.1875vw, 267px`, line height .75. Section title clamp: `35px, 25px + 3.125vw, 85px`, line height 1.1. Mono labels 12px/16px.
- Four actual checkerboard SVGs, 418x432. Rasterization uses 30 columns and 31 rows, alpha threshold 128. Cell reveals advance every 1ms; a nonrepeating random pattern is selected every 15–45 seconds.
- Contact: two equal halves; pink #DDB8CA and brown #79311B; six 400x400 source SVGs sampled at 25x25 cells. Reveal advances 16 cells every 16ms; cycle interval 2000ms.
- Product stage: 12x12 layout; title 8x6, index 4x6, description 7x6, graphic 5x6. Gaps 16px. Pinning spans `(count - 1) * stageHeight`; selection is `floor(progress * count)` capped at last. Pink, sage, ochre, near-black fill; initial white transitions after 200ms over 300ms. Text moves ±100% with .5s power2.out and .05s stagger. Progress uses five ticks per product.
- Footer: black; desktop height `100svh - 96px`; top content padding 50px 240px 40px 32px; logo to links gap 112px; four bottom-aligned groups; mono nav 12/16; icons 24px and 25px gap; copyright 14px, max22ch. Remaining height is the animated field. Mobile field height is 50svh.
- Text hover: lowercase alphabet plus punctuation, character stagger .07s, four short scrambled beats, a square cursor hidden after the second beat, then original text.

## Footer field reconstruction

Source module 29318 supplies standard Improved Perlin noise. Positions are `(x*.16, y*.16)` over approximately 64 rows and aspect-scaled columns. Camera FOV75, z6.45, and point size .32 imply approximately 62 visible grid steps, with points two steps wide. Render invalidation occurs every50ms.

For elapsed seconds `s`, `t=.1*s`, `a=noise(x,y,t)`, `b=noise(y,x,t)`, `n=noise(x*a*b*.1,y*a*b*.1,a)`:

| Interval | Color |
| --- | --- |
| .15 < n < .2 or -.3 < n < -.25 | cream #F1EEDB |
| .25 < n < .3 | sage #A6B4A3 |
| -.2 < n < -.15 | orange #E35A26 |
| otherwise | black #000000 |

The local implementation uses Canvas2D and the same field equations instead of the reference's Three.js points. Raster projection and time phase can differ. Its generated 1440x600 frame was inspected directly, but that is an artwork rendering, not a webpage screenshot. The previous white skyline was removed.

## Deliberate content/behavior adaptations

Keep Radu's wordmark, actual client screenshots, real quote, prices, bilingual copy and contact service. The rail's newsletter becomes a contact action; no fake mailing-list service is introduced. The product quadrants carry client case studies. Romanian headings constrain width and use Pixelify for four glyphs missing in Neue Bit. Reduced motion disables scrambling, pinning and animation; no-JS fallbacks retain text, graphics and clients. Offscreen/background canvases pause. Below600px the page uses document scrolling; short desktop windows show all clients in normal flow to avoid clipping actual portfolio text.

## File map

- `src/styles/webdev.css`: frame, typography, quadrants, contact, footer, responsive rules.
- `public/webdev/graphics-field.js`: independent Perlin field renderer.
- `public/webdev/graphics-masks.js`: captured SVG masks.
- `public/webdev/graphics.js`: canvas lifecycles, masks, square-cursor scramble and inset anchors.
- `public/webdev/projects.js`: pinned selection, transitions, arrow/anchor navigation and focus.
- `public/webdev/reference/PROVENANCE.md`: source URLs, SHA-256 digests, license status.

Final browser checks still needed: both languages at verified desktop/mobile dimensions, heading wraps, client stage forward/reverse/arrow navigation, rail overlay and dismissal, form errors, reduced motion, footer frame timing, keyboard focus, console/network. Static checks are recorded separately in `.qa/webdev-dottxt/verification.md`.
