# Design contract: timonply.com

Approved by the owner on 2026-12-06 ("passt so, nur die buttons auch alle
RICHTIG centern (also der inhalt), und die karten ggf. minimal weniger
KI-generiert wirken lassen, ABER SO BAUEN"). Both changes are in this version.
Preview: https://claude.ai/artifact/XZNpJr57KGGBHn52kBJpRP (the preview holds
six sample nutrient articles; the build has all of them). Plan: `site/PLAN.md`.

## Scope
- Home: one entry per app (screenshot panel, icon, name, stores, tagline).
- App page: icon, name, tagline, store buttons, screenshot rail with large
  view, documents. Exactake adds the feature rows and the nutrient articles
  from `exactake/index.<lang>.html` and `exactake/{naehrstoffe,nutrients}/`.
- Legal documents: contents, numbered sections, language menu that keeps the
  section, sibling documents as tabs.
- Contact: address with copy button, four prepared mails.

## Rules
- Dark first, light mirrors it; tokens at the top of `site/assets/site.css`.
  Geist, self-hosted. No shadows on content, no gradients, no decorative labels.
- Every control centres its content on both axes (`.btn`, `.chip`, `.icon-btn`,
  `.menu summary`, `.tabs a`); icons are block-level.
- App texts come from the store listings, legal wording only from the
  documents. Stores that are not published show "soon" and are not links.
- Languages come from `LANGS`/`SITE_LANGS` in `site/copy.mjs`; a new site
  language is one entry plus its copy.
- Motion: cross-fade between pages and themes, the app icon travels from the
  home entry to the app page; nothing moves with reduced motion.
- The browser stores `theme` only. No cookies, no requests to other hosts.
  Any addition goes to the legal team first.
- Canonical URLs `/<app>/<document>.<language>/` and all aliases stay;
  `tests/dist.test.mjs` checks them against the build.
