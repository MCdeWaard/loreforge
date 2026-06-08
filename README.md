# ⚒️ Loreforge

A worldbuilding companion for tabletop RPGs — forge NPCs, locations, and rumors
to drop straight into your campaign.

Built with [Vite](https://vite.dev/) + [React](https://react.dev/).

## Status

Early scaffold. The generators currently use **local stub tables** so the app
works with no backend. The plan is to wire them up to the real Loreforge tools
(`forge_npc`, `forge_location`, `grind_rumors`, `press_handout`) for richer,
profile-aware output.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project layout

```
src/
  App.jsx     UI — tabs + the forge button + result card
  forge.js    Local generator stubs (swap for real tool calls)
  App.css     Component styles (dark fantasy theme)
  index.css   Global styles
```

## Roadmap

- [ ] Connect generators to the Loreforge tools
- [ ] Save / pin generated entries
- [ ] Export a session as a handout (Markdown / PDF)
- [ ] Campaign profiles (tone, setting, themes)

## License

MIT
