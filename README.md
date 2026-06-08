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

There are two paths:

1. **Baked-in library (always available).** The generators in `src/forge.js` draw
   from a curated library in `src/data/lore.js`, authored in the campaign's voice.
   This needs no server and is what the deployed site uses by default.
2. **Live AI generation (optional backend).** Run the `server/` and point the app
   at it, and the **Forge** button takes a *seed* you type and generates fresh,
   in-voice content via the Claude API — NPCs, locations, rumor tables, and
   handouts, all shaped to the Hollow Crown house style.

The static site (GitHub Pages) only does path 1, because a browser can't hold an
API key or call the Claude API safely. Path 2 needs the backend, which you host
yourself.

## Live generation (backend)

The backend is a small Express server in `server/` that reproduces the Loreforge
tools: it holds the campaign voice and asks Claude for structured JSON.

```bash
cd server
npm install
cp .env.example .env          # then add your ANTHROPIC_API_KEY
npm run dev                    # starts on http://localhost:8787
```

Then point the frontend at it:

```bash
# in the project root
cp .env.example .env.local     # sets VITE_API_URL=http://localhost:8787
npm run dev
```

With `VITE_API_URL` set, a **Live (AI)** toggle and a seed box appear. Defaults to
`claude-sonnet-4-6` — the sweet spot for this workload; set
`LOREFORGE_MODEL=claude-opus-4-8` for max quality or `claude-haiku-4-5` for speed.
The deployed Pages site stays on the baked-in library unless you host the backend
and rebuild with `VITE_API_URL` set.

**Campaign profiles.** The backend ships with several selectable voices — *The
Hollow Crown* (dark political fantasy), *The Saltfen Reach* (maritime low fantasy),
and *The Ashen Marches* (grimdark war) — exposed at `GET /api/profiles` and picked
from a dropdown when live. Add your own in `server/forge-prompts.js`. (The offline
library is Hollow Crown only.)

**Seed caching — no re-bill on re-rolls.** Re-forging the same `(profile, kind,
seed, docType)` returns a cached result instead of calling the API again, so
re-rolling an explicit seed is free. An **empty seed stays random** and always
generates fresh. Re-forged-from-cache results show a small note. Tune with
`FORGE_CACHE_TTL_MIN` (default 24h; `0` disables).

### Securing a hosted deployment

The server is **local-first**: with no guard env vars set it runs open, which is
fine on your own machine. But `/api/forge` spends your API budget on every call,
so **before putting it on a public URL**, set the guards in `server/.env`:

- `FORGE_SHARED_SECRET` — require a matching `X-Forge-Secret` header (set the same
  value as `VITE_FORGE_SECRET` when you build the frontend).
- `ALLOWED_ORIGINS` — CORS allowlist, e.g. `https://mcdewaard.github.io`.
- `FORGE_RATE_LIMIT_PER_MIN` — per-IP cap (default 20).

`GET /api/health` reports which guards are active. For a personal DM tool, the
simplest safe option is to **not host it at all** — run the backend locally when
you play.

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
  App.jsx               Tabs, seed box, live toggle, save/export wiring
  forge.js              Local generators + live backend client + Markdown export
  data/lore.js          The Hollow Crown content library (offline fallback)
  components/RecordCard Renders each kind of record
  App.css / index.css   Styles (dark fantasy theme + print rules)
server/
  index.js              Express bridge to the Claude API
  forge-prompts.js      Campaign voice + per-kind schemas and prompts
.github/workflows/
  deploy.yml            Build + deploy to GitHub Pages
```

## Roadmap

- [x] Real campaign content (The Hollow Crown)
- [x] Save / pin generated entries
- [x] Export to Markdown / PDF
- [x] CI build + Pages deploy
- [x] Seed-driven generation (type a seed, generate live)
- [x] Backend bridge to the Claude API
- [ ] Multiple campaign profiles
- [ ] Deploy the backend (it currently runs locally)

## License

MIT
