---
project: HoWz Studios
type: tasks
status: active
last_updated: 2026-08-22
tags: [project/howz-studios, status/active]
---

# Tasks

No TODO/FIXME comments were found in the codebase (checked `.html`, `.css`, `.js`). Gaps below are inferred from the code as of this audit; verify against current priorities before acting.

## Open gaps / follow-ups

- **No deployment/hosting config in-repo** — no `vercel.json`, `netlify.toml`, GitHub Pages workflow, or CI config found. Deployment target and process are undocumented; worth recording once known (see [[Project]] stack note).
- **No contact form backend** — `contact.html` is `mailto:`-only. If a real form (with validation, spam protection, a service like Formspree) is wanted, that's unbuilt.
- **No analytics** — no tracking script found; if visit metrics matter, none currently exist.
- **Duplicated nav/footer markup across all 4 pages** — any nav/footer change must be hand-applied 4x; a templating step (even a simple build script) would remove this risk of drift.
- **No `.gitignore`, no `package.json`, no license file** — not necessarily gaps for a static site, but worth a deliberate decision if the project grows (e.g. adding a build step later).
- **Single commit history** — only one commit (`46dab93`) exists in this repo at audit time, so history-based provenance (when pages/assets were authored) isn't available from Git; the repo may have been initialized from an existing site rather than built incrementally in Git.
