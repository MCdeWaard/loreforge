# ⚒️ Loreforge

A worldbuilding companion for tabletop RPGs — forge NPCs, locations, rumors, and
in-world handouts and drop them straight into your campaign.

Ships preloaded with **The Hollow Crown**: a dark political-fantasy campaign set
in the kingdom of Aldros and its tidal capital, Valdenmere.

Built with [Vite](https://vite.dev/) + [React](https://react.dev/).

## Features

- **Four forges** — NPCs (want / secret / voice / knot / stat block), locations
  (atmosphere, danger, discovery, hooks), rumor tables (with the DM's truth), and
  readable in-world handouts (letters, decrees, journals, liturgy).
- **Save & pin** — keep the good rolls. Saved entries persist in your browser.
- **Export** — download any entry or your whole collection as Markdown, or
  Print / Save-to-PDF a clean handout sheet.

## How the content works

The generators in `src/forge.js` draw from a curated library in
`src/data/lore.js`. That library was authored with the **Loreforge tools** in the
campaign's voice. The Loreforge tools run in an agent runtime, not in the browser,
so the content is **baked in** at build time rather than fetched live. To grow or
re-theme the world, regenerate `lore.js` offline and rebuild.

## Getting started

```bash
npm install
npm run dev      # dev server at http://localhost:5173/loreforge/
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to **GitHub Pages**. Live at:

  https://mcdewaard.github.io/loreforge/

(Enable Pages once under **Settings → Pages → Source: GitHub Actions**.)

## Project layout

```
src/
  App.jsx               Tabs, forge button, save/export wiring
  forge.js              Generators + Markdown export helpers
  data/lore.js          The Hollow Crown content library
  components/RecordCard Renders each kind of record
  App.css / index.css   Styles (dark fantasy theme + print rules)
.github/workflows/
  deploy.yml            Build + deploy to GitHub Pages
```

## Roadmap

- [x] Real campaign content (The Hollow Crown)
- [x] Save / pin generated entries
- [x] Export to Markdown / PDF
- [x] CI build + Pages deploy
- [ ] Seed-driven generation (type a prompt, not just random draws)
- [ ] Multiple campaign profiles
- [ ] A small backend so the live Loreforge tools can be called on demand

## License

MIT
