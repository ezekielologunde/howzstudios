---
project: HoWz Studios
type: decisions
status: active
last_updated: 2026-08-22
tags: [project/howz-studios, status/active]
---

# Decisions

Architectural and product choices visible in code and commit history. See [[Architecture]] and [[Changelog]].

## Static HTML over a framework/SSG

The site is four hand-written HTML files sharing one CSS file and one JS file, with no build step, framework, or static-site generator (no `package.json`, no Next.js/Astro/Eleventy config). For a four-page portfolio brochure site this trades DRY-ness (nav/footer are duplicated per page) for zero build tooling and trivial deployment (drop the files on any static host).

## Client-side-only work filtering, URL-shareable

`work.html`'s discipline filter (`?f=design` etc.) is implemented entirely in vanilla JS reading `data-tags` attributes and `URLSearchParams` — no server-side rendering or routing. This lets `studio.html` deep-link into a pre-filtered view (e.g. "Graphic Design" → `work.html?f=design`) without needing multiple work-index pages or a backend.

## Portfolio depth kept off-site

Rather than building a full case-study/gallery system into this site, `studio.html` explicitly routes visitors to existing external platforms for deeper content: Behance (design), Dribbble (concepts), Pixieset (full photo galleries), Instagram (behind-the-scenes). The site itself stays a curated landing/overview layer, not the canonical portfolio.

## `site.css`/`site.js` renamed to `howz.css`/`howz.js` — ad-blocker collision fix

Commit `46dab93` (repo's only commit at audit time) renamed the shared stylesheet and script from generic `site.css`/`site.js` to `howz.css`/`howz.js`. Generic filenames named `site.js`/`site.css` (and similar) are commonly blocklisted by ad blockers/privacy extensions, which would silently break the site's styling and interactivity for a portion of visitors. Renaming to project-specific filenames avoids that collision.

## Custom "Contact Sheet" design system instead of a UI framework

No CSS framework (Bootstrap/Tailwind) is used. Styling is a bespoke design system themed around physical photography-studio artifacts (light table, grease pencil, loupe, contact sheet, job ticket) with its own CSS custom properties, implemented from scratch in `assets/css/howz.css`. This is a deliberate branding choice consistent with the studio's photography/design identity, not a technical constraint.
