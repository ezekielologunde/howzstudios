---
project: HoWz Studios
type: architecture
status: active
last_updated: 2026-08-22
tags: [project/howz-studios, status/active]
---

# Architecture

See [[Project]] for stack summary. This is a flat static site — no client/server split, no build pipeline, no routing library.

## File layout

```
/
├── index.html       homepage
├── work.html        work index (filterable)
├── studio.html      about / services
├── contact.html     contact (mailto)
└── assets/
    ├── css/howz.css shared stylesheet (one file for all pages)
    ├── js/howz.js   shared behavior script (one file for all pages)
    └── img/
        ├── logo/         site logo + favicon
        ├── branding/     client logo work samples
        ├── design/       mixtape/poster design samples
        └── photography/  portrait/event photography samples
```

Every HTML page independently repeats the `<nav>`, mobile overlay, and footer markup — there is no shared header/footer include or templating system. Changes to nav/footer must be hand-applied to all four pages.

## Design system ("The Contact Sheet")

Defined via CSS custom properties at the top of `assets/css/howz.css`:
- Paper/light-table surface tones (`--paper`, `--paper-2`, `--card`)
- Ink tones for text (`--ink`, `--ink-soft`, `--ink-faint`)
- Cyanotype blue for links/structure (`--cyan`, `--cyan-bright`)
- A single "safelight" red accent used sparingly for selection state (`--safelight`)
- Three-tier type system: Archivo Expanded (display), IBM Plex Sans (body), IBM Plex Mono (data/labels), all loaded from Google Fonts

Class naming convention: `hz-` prefix (BEM-ish, e.g. `hz-nav__inner`, `hz-index__row`).

## JS behavior (`assets/js/howz.js`)

Single IIFE, no dependencies, runs on every page:
1. Sets footer copyright year dynamically
2. Mobile menu: toggles a full-screen overlay (`.hz-overlay`) open/closed
3. Active-nav-link detection via `location.pathname` matching against link hrefs
4. Scroll-reveal animation via `IntersectionObserver` on `.hz-rv` elements, with a `prefers-reduced-motion` fallback that reveals immediately
5. A "loupe" cursor effect (desktop, hover-capable pointers only) that magnifies the image patch under the cursor when hovering `.hz-frame` images — likely used on `work.html`'s image grid

## Work filtering (`work.html`)

`work.html` supports a `?f=` query param (e.g. `work.html?f=design`, linked from `studio.html`'s services index) to pre-filter the work index by discipline (design / photography / branding / cinema). This implies client-side JS filtering logic specific to that page — worth confirming exact mechanism if extended (see [[Tasks]]).

## External integrations

The site links out to, but does not embed, several third-party platforms: Behance (design portfolio), Dribbble (shots/concepts), Pixieset (`howzstudios.mypixieset.com`, full galleries), Instagram (`@howzstudios`), and Audiomack (`audiomack.com/wealthdj`, the WealthDJ music side project). None of these are API-integrated — they are plain outbound links.
