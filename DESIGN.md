---
name: HoWz Studios
description: An executive, pristine studio front door where the work leads and a single light-leak of amber, magenta and ultramarine is the only color the interface owns.
colors:
  ink: "#0B1220"
  ink-2: "#3B4457"
  ink-3: "#596277"
  ground: "#F7F8FB"
  ground-2: "#EEF0F6"
  card: "#FFFFFF"
  dark: "#0B1220"
  dark-2: "#141C30"
  on-dark: "#EAEEF8"
  on-dark-2: "#9AA5BD"
  amber: "#FFB020"
  magenta: "#E5398B"
  ultramarine: "#3D4DF0"
  amber-ink: "#C96F00"
  status-live: "#14724A"
  status-soon: "#8A5A0B"
  status-pilot: "#5442C7"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(42px, 7.4vw, 96px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(32px, 4.6vw, 60px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(22px, 2.4vw, 30px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(18px, 1.8vw, 22px)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.02em"
rounded:
  card: "18px"
  frame: "26px"
  panel: "32px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 56px)"
  section: "clamp(64px, 10vw, 128px)"
  grid-gap: "clamp(14px, 2vw, 24px)"
  max-width: "1240px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  button-ghost:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  button-light:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  pill-filter:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  pill-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "#FFFFFF"
  chip:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 11px"
  tile:
    backgroundColor: "{colors.ground-2}"
    rounded: "{rounded.card}"
  cta-panel:
    backgroundColor: "{colors.dark}"
    textColor: "#FFFFFF"
    rounded: "{rounded.panel}"
    padding: "clamp(36px, 7vw, 88px)"
  room-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
    padding: "26px"
---

# Design System: HoWz Studios

## Overview

**Creative North Star: "The Lit Gallery"**

A cool, near-white room with navy ink on it, where the work is hung first and the interface stays quiet around it. The only color the chrome owns is a three-stop light-leak (amber, magenta, ultramarine) that appears as blurred drifting mesh behind the hero, as a glow inside the closing call-to-action panel, as the ring in the wordmark, and as the contact address. Everywhere else the system is ink, paper and the photographs themselves. Mode is Persuade: every page ends in one move, start a job, and the Experience moments (crossfading hero stage, pointer tilt on tiles, sticky device walkthrough, discipline hover preview) exist to make the work feel alive, not to decorate.

The voice is executive and pristine: tight negative tracking on large grotesque headlines, generous section air (64 to 128px), pill-shaped controls, soft long shadows tinted navy. Interaction is Stripe-like: easing is one curve everywhere, hover lifts are 2 to 4px, state changes are felt rather than announced.

**Key Characteristics:**
- Cool near-white ground, navy ink, white cards; dark navy sections for products and the CTA.
- One light-leak gradient, reserved for mesh, CTA glow, wordmark ring and the contact address.
- Hanken Grotesk at weight 700 with negative tracking for headings; JetBrains Mono for small metadata.
- Pill controls, 18px cards, 26 to 32px hero frames and panels.
- One easing curve, reveal-on-scroll, full prefers-reduced-motion fallback.

## Colors

A restrained cool neutral palette with a single three-hue light-leak accent that never fills a surface for long.

### Primary
- **Midnight Ink** (#0B1220): text, solid buttons, active filter pills, selection, and the dark section and CTA ground. The same value serves as ink and as dark ground.

### Secondary (the light-leak)
- **Amber Leak** (#FFB020): first stop of the gradient; mesh blob, wordmark ring start, and focus outline on dark surfaces.
- **Magenta Leak** (#E5398B): mid stop; mesh blob and gradient midpoint.
- **Ultramarine Leak** (#3D4DF0): end stop; mesh blob, and the default keyboard focus outline on light surfaces.
- **Deep Amber** (#C96F00): replaces Amber as the gradient start on the contact address only, so the text clears contrast on the light ground.

The gradient is `linear-gradient(110deg, amber, magenta 52%, ultramarine)`; the wordmark ring runs the same stops bottom-left to top-right.

### Neutral
- **Cool Paper** (#F7F8FB): page ground, nav stuck state (at 82% alpha), theme color.
- **Mist** (#EEF0F6): image wells, tile backing, product media stacks.
- **White** (#FFFFFF): cards, ghost buttons, pills, the light CTA button.
- **Slate Body** (#3B4457): lede and body copy on light.
- **Slate Quiet** (#596277): metadata, inactive tabs, notes. Darkest allowed for secondary text; do not go lighter on the paper ground.
- **Hairline** (rgba(11,18,32,.10)): all dividers and borders on light.
- **Night Panel** (#141C30), **Moonlit Text** (#EAEEF8), **Moonlit Quiet** (#9AA5BD): dark-section surface, primary and secondary text.

### Status colors
Live (#14724A), Launching soon (#8A5A0B), Invite-only pilot (#5442C7), Early build (reuses Slate Quiet). On dark they lighten to #4FD59A, #FFC24D, #A99BFF and #9AA5BD. Status colors appear only in the status badge.

### Named Rules
**The Light-Leak Rule.** Amber, magenta and ultramarine appear only as the shared gradient, never as flat fills, button colors, borders or icon colors. The one exception is ultramarine as the keyboard focus ring.
**The Honest Status Rule.** Product state is told in a status badge (dot, mono label, currentColor border) with the color tied to the state, never to brand taste.

## Typography

**Display Font:** Hanken Grotesk (with system-ui, Segoe UI, sans-serif)
**Body Font:** Hanken Grotesk
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Consolas)

**Character:** A confident grotesque that gets quieter as it gets bigger (tracking tightens from -0.02em to -0.045em), paired with a mono used only for small facts: captions, counts, status, tech chips, notes.

### Hierarchy
- **Display** (700, clamp(42px, 7.4vw, 96px), 1.04, -0.045em): home hero h1. Inner-page hero h1 steps down to clamp(40px, 6.4vw, 84px), max 16ch.
- **Headline** (700, clamp(32px, 4.6vw, 60px), 1.04, -0.03em): section h2. Prose h2 clamp(28px, 3.4vw, 44px).
- **Title** (700, clamp(22px, 2.4vw, 30px), 1.04, -0.02em): h3 and card titles; discipline rows and walkthrough steps scale up to 56 and 64px at -0.04em.
- **Body** (400, 17px, 1.6): site copy; studio prose runs 18px, max 62ch.
- **Lede** (400, clamp(18px, 1.8vw, 22px), 1.5, max 56ch): the sentence under a hero or head, in Slate Body.
- **Label** (JetBrains Mono 400, 11 to 12px, 0.02em): captions, tab sublabels, chips, notes, counts. Not uppercase.
- **Button / nav** (Hanken 500 to 600, 14 to 15px).

### Named Rules
**The Tight Headline Rule.** Headings are 700 with negative tracking and `text-wrap: balance`; body uses `text-wrap: pretty`. Never loosen heading tracking to fill space.
**The Mono Is Metadata Rule.** Mono carries facts (category, count, status, stack), never sentences or headings.

## Layout

A single centered container (max 1240px, side gutter clamp(20px, 5vw, 56px)). Sections breathe at clamp(64px, 10vw, 128px) vertical padding; section heads put the h2 left and a short supporting paragraph (max 44ch) right, wrapping on narrow screens. Inner pages open with a page hero (h1 max 16ch plus lede), then content.

Recurring structures: a 12-column picks grid with asymmetric spans (5/4/3 then 4/4/4); a 3-column CSS-column masonry for the work page; two-column splits (1.15fr/1fr disciplines, 1.05fr/.95fr walkthrough, 1fr/1.1fr product cards that alternate sides, 1fr/1.4fr studio prose); auto-fit card rows with 220 to 240px minimums. Sticky elements: nav (72px), work filters (below nav), discipline preview and product device (both pinned while their lists scroll).

Responsive break at 900px: nav collapses to a Menu button with a full-width drop panel; two-column splits stack; the sticky previews are removed and each walkthrough step shows its own image; picks become a 2-column grid with a wide first tile; masonry drops to 2 columns; filters and hero tabs become horizontal scrollers; mesh animation stops. Touch devices show tile captions permanently. Mobile is a primary device.

## Elevation & Depth

Hybrid: white cards and image tiles sit on the paper ground with soft, navy-tinted long shadows; the dark sections and the CTA panel provide tonal depth by contrast. Glass (blur plus translucent paper) is used only for the stuck nav, ghost buttons, the stage pause control, and the lightbox backdrop.

### Shadow Vocabulary
- **Rest** (`0 1px 2px rgba(11,18,32,.06), 0 12px 32px -12px rgba(11,18,32,.18)`): cards, tiles, product images, image wells.
- **Lift** (`0 2px 4px rgba(11,18,32,.06), 0 40px 80px -24px rgba(31,40,110,.35)`): hero frame, device, and tiles while tilting. Its slight ultramarine cast is intentional.
- **Solid button** (`0 8px 24px -10px rgba(11,18,32,.6)`, deepening to `0 14px 30px -10px` on hover).

### Named Rules
**The Soft-Long-Shadow Rule.** Shadows are large-blur with negative spread, tinted navy, and never offset hard. Depth comes from two stacked layers: a tight contact shadow and a long ambient one.

## Shapes

Soft and rounded, scaled to the object: pills (999px) for every control, chip and badge; 18px for cards, tiles and cells; 16px for product screenshots; 24 to 26px for large media frames; 28px device; 32px for the CTA panel. Images are cropped by the container, never by decorative masks. The wordmark and glyph are stroke-based (7px round caps and joins), with the glyph on a 16px-radius navy tile.

## Components

### Buttons
- **Shape:** full pill (999px), 14px 22px padding, 15px at weight 600.
- **Solid:** Midnight Ink with white text and the solid shadow; used for the one primary action per view and the nav "Start a job".
- **Ghost:** translucent white with Hairline border and 8px backdrop blur; hover goes opaque white.
- **Light:** white on dark; used only inside the CTA panel.
- **Hover / Focus:** lift 2px (`translateY(-2px)`), trailing arrow nudges 4px right; focus is a 2px ultramarine outline, 3px offset (amber on dark surfaces).

### Filter pills and hero tabs
Pills are white with Hairline border, filling to Midnight Ink when pressed, with a mono superscript count. Hero tabs are text-only with a 2px top rule that fills left to right over the 5.2s slide duration, indicating time remaining.

### Chips and status badges
Chip: 12px mono, 1px Hairline border, pill. Status badge: mono, 1px currentColor border, a 7px dot, pill, colored per state.

### Tiles (work)
Image fills an 18px cell with the Rest shadow. On hover capable pointers the tile tilts up to 3.5 degrees toward the cursor with a soft white radial highlight following it, the image scales to 1.04, and a bottom gradient caption (title left, category mono right) fades up. Activating a tile opens the lightbox.

### Lightbox
Native `dialog`, 92% navy backdrop with blur, contained image with large shadow, title and "n / total" counter, Prev, Next and Close as translucent pill buttons; arrow keys and horizontal swipe navigate; focus returns to the opener.

### Navigation
Sticky 72px bar, transparent at top and paper at 82% with saturate-blur and a hairline once scrolled. Wordmark left with a mono "Studio" tag behind a hairline divider; links are 15px pills that tint on hover and for the current page; "Start a job" is a solid button at the end. Below 900px a Menu/Close toggle opens a full-width panel closable with Escape.

### Hero stage (signature)
A 16:8 rounded frame (26px) showing five featured pieces contained (not cropped) over a blurred, darkened copy of the same image, crossfading in 0.9s with a slow settle zoom. It pauses on hover, focus, off-screen, hidden tab and reduced motion, and has an explicit Pause button.

### Product walkthrough (signature)
On dark: a sticky navy device frame swaps screenshots as the reader scrolls through full-height steps (status badge, h3, copy, stack chips, text links); the active step is full opacity, others 55%.

### Light-leak CTA panel (signature)
A 32px-radius navy panel with a blurred gradient orb drifting in its top right, a 14ch headline, one sentence and a light button. Every page ends with one.

### Wordmark
Stroke letterforms H, W, z in currentColor (ink on light), with the "o" replaced by a ring stroked in the light-leak gradient. The glyph is the H with the ring as crossbar on a navy rounded tile. Both are inline SVG, so they inherit color; minimum nav height 26px.

## Do's and Don'ts

### Do:
- **Do** let imagery lead: photographs, covers and screens at full strength on Cool Paper or Midnight Ink, with chrome kept neutral.
- **Do** use the light-leak only in the four places it already lives: hero mesh (opacity .55, blurred 60px), CTA orb, wordmark ring, contact address.
- **Do** use one easing, `cubic-bezier(.2, .7, .2, 1)`, for every transition; 0.25 to 0.35s for hover, 0.6 to 0.9s for reveals.
- **Do** end every page with the dark CTA panel pointing to the contact page, and keep "Start a job" in the nav.
- **Do** state product status exactly with the status badge and add a note when screens are demo content.
- **Do** honor `prefers-reduced-motion` (animations off, transitions near zero, reveals visible, no tilt) and keep the no-JS fallback visible.
- **Do** keep secondary text at Slate Body or Slate Quiet on light and Moonlit Quiet on dark.

### Don't:
- **Don't** use amber, magenta or ultramarine as flat fills, button backgrounds, borders or icon colors.
- **Don't** use hard offset shadows; every shadow is soft, long and navy-tinted.
- **Don't** use em dashes in any copy.
- **Don't** enlarge or feature photographs of people beyond what the owner has published, and don't add location data.
- **Don't** invent testimonials, pricing, clients or launch claims.
- **Don't** introduce a third typeface or set mono at body length.

## Build Notes (not part of the rulebook)

- `assets/css/howz.css` and `assets/js/howz.js` are retired legacy files, unused by any page. `assets/css/products.css` also exists and is not linked from the five pages. The live system is `assets/css/site.css` and `assets/js/site.js` only.
- Not canonized, carried as build defects: arrows are text glyphs (`&rarr;` in `.ar` and discipline rows) rather than SVG icons; the contact address uses gradient-clipped text; repeated inline `style=` attributes in the HTML (section top padding, product card grid overrides, image max-widths) should be promoted to classes; sticky filters and the 17px body text use values set per page rather than tokens. Future surfaces should not inherit any of these.
