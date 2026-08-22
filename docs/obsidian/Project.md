---
project: HoWz Studios
type: project
status: active
last_updated: 2026-08-22
tags: [project/howz-studios, status/active]
---

# HoWz Studios

## What it is

A static marketing/portfolio website for HoWz Studios, a one-person creative practice (Tola Ologunde) offering graphic design, photography, branding, and video/film — plus WealthDJ, the studio's music/DJ side project (Afrogospel mixtapes). Est. 2014, based in Nigeria, working worldwide. The site is a brochure/portfolio site: no app logic, no accounts, no database — it presents the studio, a curated work index, a studio/about page, and a contact page that hands off to `mailto:howzstd@gmail.com`.

The four pages:
- `index.html` — homepage/hero, intro to the four disciplines
- `work.html` — filterable work index (design, photography, branding, cinema) — largest page (368 lines)
- `studio.html` — "About" — origin story (WealthDJ church DJ booth roots), services index ("Five Rooms, One House": Graphic Design, Photography, Branding, Video & Cinema, WealthDJ), links out to Behance/Dribbble/Pixieset/Instagram
- `contact.html` — contact page, mailto-based (no form backend)

## Stack

Plain static HTML/CSS/JS. No framework, no build tool, no package manager (no `package.json` present), no server-side code.

- **Markup:** hand-written semantic HTML5, one file per page (no templating/includes)
- **Styling:** single stylesheet `assets/css/howz.css` (245 lines) — custom design system nicknamed "The Contact Sheet" (light-table paper tones, cyanotype blue, grease-pencil red accents), CSS custom properties for theming, Google Fonts (Archivo Expanded, IBM Plex Sans, IBM Plex Mono)
- **Behavior:** single vanilla JS file `assets/js/howz.js` (98 lines) — no dependencies. Handles: footer year, mobile nav overlay, active-nav-link detection, scroll-reveal via `IntersectionObserver`, and a custom "loupe" cursor effect that magnifies image patches on hover
- **Assets:** `assets/img/` — logo, branding-client logos, design/mixtape covers, photography samples, all as `.jpg`
- **Hosting/deploy:** not defined in-repo (no CI config, no `vercel.json`/`netlify.toml`/GitHub Pages config found) — presumed static hosting elsewhere, deployed manually or externally

No backend, no database, no payments, no authentication exist in this project — [[Backend]], [[Database]], [[Payments]], and [[Security]] notes are intentionally omitted from this knowledge base as not applicable.

## Knowledge Base

- [[Architecture]] — file/page structure, design system, JS behavior
- [[Features]] — what each page implements
- [[Decisions]] — notable choices visible in code/commit history
- [[Tasks]] — gaps and follow-up work
- [[Changelog]] — project history from Git
