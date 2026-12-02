# abc website

Website for atlas builders community. Vite, plain JS, no framework.

## Run it
```
npm install
npm run dev        # live preview at http://localhost:5173
npm run build      # writes one self-contained file: dist/index.html
npm run preview    # serve the built site
```
`dist/index.html` has everything inside it (css, js, fonts, logo). Double-click it, or upload that one file to any host.

## Fill in the blanks
Everything you will edit is in `src/content.js`:
- `CONFIG.JOIN_URL`: the join link (until set, the join button shows a yellow `[add join link]` marker).
- `CONFIG.FORM_URL`: the ABG (ATLAS Builders Grant) application form (already set).
- `EVENTS`: add, remove or edit events. Set `url` to show a register button. Text in `[square brackets]` renders as a yellow placeholder.

The ABG page lives in `index.html` under `id="v-abg"`, with the full notice in the expandable rows at the bottom.

## Files
- `index.html` markup for all three tabs
- `src/style.css` the whole design
- `src/main.js` crew faces, tickets, tab routing
- `src/content.js` links and events
- `src/img`, `src/fonts` the logo and the brand fonts (OFL)
- `DESIGN.md` the tokens and rules this follows

## Illustrations
All ABG artwork (grant machine, step and tile pictures) is hand-written SVG in `src/illustrations.js`, injected into `[data-ill="..."]` placeholders in `index.html`. Brand palette only; the logo is never redrawn.

## Events sync automatically from luma
Events are not typed in by hand. `scripts/sync-luma.mjs` reads the public events of luma.com/user/abc_atlas into `src/luma-events.json` before every build (`npm run build`, or `npm run sync` on its own). The page moves an event from upcoming to past by itself once its end time passes. If luma is unreachable the last saved events are kept.

To make it hands-off: push this folder to GitHub and set Settings > Pages > Source to "GitHub Actions". `.github/workflows/luma-sync.yml` then rebuilds and republishes every 30 minutes, so a new event on the calendar appears on the site within about half an hour.
