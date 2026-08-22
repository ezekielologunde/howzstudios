---
project: HoWz Studios
type: features
status: active
last_updated: 2026-08-22
tags: [project/howz-studios, status/active]
---

# Features

See [[Architecture]] for implementation details.

## Implemented

- **Homepage (`index.html`)** — hero with tagline ("Design. Photography. Branding. Film."), studio intro, entry points to other pages
- **Work index with client-side filtering (`work.html`)** — grid of work samples tagged `data-tags="photography|design|branding|cinema"`, filter pills that show/hide items and update a live count ("N frames"), URL-driven initial filter via `?f=<tag>` query param (linked from `studio.html`'s services index), all client-side/no backend
- **Studio / About page (`studio.html`)** — origin story (WealthDJ church roots), "Five Rooms, One House" services index (Design, Photography, Branding, Video & Cinema, WealthDJ) linking to `work.html?f=...` filtered views and to the external WealthDJ Audiomack page, "Find the Work Elsewhere" links out to Behance, Dribbble, Pixieset, Instagram
- **Contact page (`contact.html`)** — static contact info, `mailto:howzstd@gmail.com` link; no form submission handler, no backend endpoint
- **Responsive mobile nav** — full-screen overlay menu (`.hz-overlay`), toggled via `.hz-menubtn`
- **Active nav-link highlighting** — JS sets `aria-current="page"` based on current filename
- **Scroll-reveal animations** — `IntersectionObserver`-driven fade/reveal on `.hz-rv` elements, with `prefers-reduced-motion` fallback (skips animation, reveals immediately) — accessibility-aware
- **"Loupe" cursor magnifier** — desktop-only (`hover: hover` + `pointer: fine` media query), magnifies the image patch under the cursor on `.hz-frame`/`.hz-work` elements at 2.4x zoom
- **Dynamic footer year** — JS sets current year in footer

## Not implemented / not applicable

- No contact form submission handling — contact is `mailto:` only, no POST endpoint, no email service integration (e.g. Formspree, SendGrid)
- No CMS or dynamic content — all copy and image references are hardcoded per page
- No analytics integration found in the audited HTML (no GA/Plausible/Fathom script tags observed)
- No search, no accounts, no e-commerce, no booking/scheduling system
