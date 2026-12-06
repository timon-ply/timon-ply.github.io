# timonply.com: UI/UX and layout plan

## Who comes, and for what
1. Someone tapping a legal link in an app or a store listing. Lands on one document, usually on a phone. Needs the right language, a readable text, and a way to jump to a section.
2. Someone coming from a store's "developer website" link. Wants to see which apps exist, what an app is, what it looks like, and where to get it.
3. Someone with a problem or a data request. Needs the contact address and the deletion page.
4. A reviewer or authority. Needs the Impressum and privacy page from any page.

## Structure
- Home `/`, `/de/`: one card per app. A card is one link to the app page.
- App page `/<app>/`, `/de/<app>/`: icon, name, one line, store buttons for every store, screenshots, documents, contact.
- Document `/<app>/<document>.<language>/` (unchanged URLs): back to the app, tabs for the app's other documents, contents, text.
- Contact `/support/`, `/de/support/`.
- Footer on every page: Contact, Impressum, site privacy.

## Layout rules
- One container (max 1120px, fluid side padding). Everything is left aligned to it.
- Every page starts the same way: optional back chip, h1 in one size, one supporting line.
- Spacing steps 4/8/12/16/24/32/48/72. Radii: 12 controls, 20 cards, pill for chips and buttons.
- Fluid from 320px to 1920px. Grids use auto-fit columns; nothing depends on a single breakpoint. Checked at 320, 375, 600, 768, 1024, 1280, 1440, 1920.
- Touch targets at least 44px.

## Language
- `LANGS` in `site/copy.mjs` is the only list. The menu shows native names and lists the languages that exist for the current page, so adding a language means adding its copy or its documents.
- Switching language on a document keeps the reader in the same section.
- No stored language preference (would need a privacy-text change; ask Team Q first).

## Motion
- Page, language and theme changes cross-fade with the View Transitions API; the app icon moves between home, app page and document. Browsers without it switch instantly.
- Controls react in 150ms. Reduced-motion turns all of it off.

## Content rules
- App texts are the store listing texts, not new copy. Screenshots are the store screenshots. Icons are the apps' current icons.
- A store without a published listing shows as "soon" and is not a link.
- Legal text is rendered unchanged from the `*.md` sources.
- Only storage: `theme`, written on click (cleared with Team Q).
