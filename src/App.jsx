import { useEffect, useState } from 'react'
import './App.css'
import RecordCard from './components/RecordCard'
import Compendium from './components/Compendium'
import {
  forgeNpc,
  forgeLocation,
  forgeRumor,
  forgeHandout,
  forgeLive,
  listProfiles,
  hasBackend,
  recordToMarkdown,
  collectionToMarkdown,
} from './forge'

const GENERATORS = [
  { id: 'npc', label: 'NPC', icon: '🧙', blurb: 'Forge a courtier, criminal, or corpse with a want, a secret, and a knot.', run: forgeNpc, seedLabel: 'Seed (a role, image, or situation)', seedPlaceholder: 'e.g. the regent\'s spymaster' },
  { id: 'location', label: 'Location', icon: '🏰', blurb: 'Conjure a place in Valdenmere with atmosphere, danger, and hooks.', run: forgeLocation, seedLabel: 'Seed (a kind of place or an image)', seedPlaceholder: 'e.g. a tollhouse on a flooded road' },
  { id: 'rumor', label: 'Rumor', icon: '🗣️', blurb: 'Grind out tavern rumors — true, false, and worse — each with its DM truth.', run: forgeRumor, seedLabel: 'Topic', seedPlaceholder: 'e.g. the regent\'s funeral' },
  { id: 'handout', label: 'Handout', icon: '📜', blurb: 'Press an in-world prop: a letter, decree, journal, or liturgy to hand the table.', run: forgeHandout, seedLabel: 'What it should convey', seedPlaceholder: 'e.g. a confession the writer dares not sign' },
]

const HANDOUT_TYPES = ['(any)', 'letter', 'decree', 'journal', 'notice', 'contract', 'fragment', 'liturgy', 'ledger']

const STORAGE_KEY = 'loreforge:saved'

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function download(filename, text) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function App() {
  const [active, setActive] = useState('npc')
  const [result, setResult] = useState(null)
  const [saved, setSaved] = useState(loadSaved)
  const [view, setView] = useState('forge')
  const [seed, setSeed] = useState('')
  const [docType, setDocType] = useState('(any)')
  const [live, setLive] = useState(hasBackend)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [profiles, setProfiles] = useState([])
  const [profile, setProfile] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  }, [saved])

  useEffect(() => {
    if (!hasBackend) return
    listProfiles()
      .then(({ profiles, default: def }) => {
        setProfiles(profiles)
        setProfile((p) => p || def || profiles[0]?.id || '')
      })
      .catch(() => {})
  }, [])

  const gen = GENERATORS.find((g) => g.id === active)

  const handleForge = async () => {
    setError(null)
    if (live && hasBackend) {
      setLoading(true)
      try {
        const rec = await forgeLive(active, {
          seed: seed.trim() || undefined,
          docType: active === 'handout' && docType !== '(any)' ? docType : undefined,
          profile: profile || undefined,
        })
        setResult({ ...rec, id: crypto.randomUUID() })
      } catch (e) {
        setError(`${e.message} — showing a local result instead.`)
        setResult({ ...gen.run(), id: crypto.randomUUID() })
      } finally {
        setLoading(false)
      }
    } else {
      setResult({ ...gen.run(), id: crypto.randomUUID() })
    }
  }

  const switchTab = (id) => {
    setActive(id)
    setResult(null)
    setError(null)
    setSeed('')
  }

  const pin = (rec) => {
    if (saved.some((s) => s.id === rec.id)) return
    setSaved([rec, ...saved])
  }
  const unpin = (id) => setSaved(saved.filter((s) => s.id !== id))
  const clearAll = () => setSaved([])

  const exportAll = () => download('hollow-crown-lore.md', collectionToMarkdown(saved))
  const exportOne = (rec) =>
    download(`${rec.kind}-${rec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.md`, recordToMarkdown(rec))

  const isPinned = result && saved.some((s) => s.id === result.id)

  return (
    <div className="app">
      <header className="masthead">
        <h1>
          <span className="anvil">⚒️</span> Loreforge
        </h1>
        <p className="tagline">The Hollow Crown — forge the bones of Varenthis, one spark at a time.</p>
        <nav className="viewnav">
          <button className={`viewnav-btn ${view === 'forge' ? 'active' : ''}`} onClick={() => setView('forge')}>⚒️ Forge</button>
          <button className={`viewnav-btn ${view === 'compendium' ? 'active' : ''}`} onClick={() => setView('compendium')}>📖 Compendium</button>
          <button className={`viewnav-btn ${view === 'saved' ? 'active' : ''}`} onClick={() => setView('saved')}>☆ Saved ({saved.length})</button>
        </nav>
      </header>

      {view === 'compendium' && <Compendium />}

      {view === 'forge' && (
        <>
          <nav className="tabs">
            {GENERATORS.map((g) => (
              <button key={g.id} className={`tab ${g.id === active ? 'active' : ''}`} onClick={() => switchTab(g.id)}>
                <span className="tab-icon">{g.icon}</span>
                {g.label}
              </button>
            ))}
          </nav>

          <section className="forge">
            <p className="blurb">{gen.blurb}</p>

            {live && hasBackend && profiles.length > 1 && (
              <label className="profile-field">
                <span className="seed-label">Campaign</span>
                <select value={profile} onChange={(e) => setProfile(e.target.value)}>
                  {profiles.map((p) => (
                    <option key={p.id} value={p.id} title={p.blurb}>{p.name}</option>
                  ))}
                </select>
              </label>
            )}

            <div className="controls">
              <label className="seed-field">
                <span className="seed-label">{gen.seedLabel}</span>
                <input
                  type="text"
                  value={seed}
                  onChange={(e) => setSeed(e.target.value)}
                  placeholder={gen.seedPlaceholder}
                  disabled={!live || !hasBackend}
                  onKeyDown={(e) => e.key === 'Enter' && !loading && handleForge()}
                />
              </label>

              {active === 'handout' && live && hasBackend && (
                <label className="seed-field doc-select">
                  <span className="seed-label">Type</span>
                  <select value={docType} onChange={(e) => setDocType(e.target.value)}>
                    {HANDOUT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <div className="forge-row">
              <button className="forge-btn" onClick={handleForge} disabled={loading}>
                {loading ? 'Forging…' : `Forge ${gen.label}`}
              </button>
              <label className={`live-toggle ${!hasBackend ? 'disabled' : ''}`} title={hasBackend ? 'Generate live with Claude' : 'No backend configured (set VITE_API_URL)'}>
                <input type="checkbox" checked={live && hasBackend} disabled={!hasBackend} onChange={(e) => setLive(e.target.checked)} />
                {hasBackend ? 'Live (AI)' : 'Live (offline)'}
              </label>
            </div>

            {error && <p className="error">{error}</p>}

            {result?.cached && (
              <p className="cached-note">⚡ Served from cache — no API call. Change the seed for something new.</p>
            )}

            {result && (
              <RecordCard
                record={result}
                actions={
                  <div className="card-actions">
                    <button onClick={() => pin(result)} disabled={isPinned}>{isPinned ? '✓ Saved' : '☆ Save'}</button>
                    <button onClick={handleForge} disabled={loading}>↻ Reforge</button>
                    <button onClick={() => exportOne(result)}>⤓ .md</button>
                  </div>
                }
              />
            )}
          </section>
        </>
      )}

      {view === 'saved' && (
        <section className="saved">
          {saved.length === 0 ? (
            <p className="empty">Nothing saved yet. Forge something and hit ☆ Save.</p>
          ) : (
            <>
              <div className="saved-bar">
                <button onClick={exportAll}>⤓ Export all (.md)</button>
                <button onClick={() => window.print()}>🖨 Print / PDF</button>
                <button className="danger" onClick={clearAll}>Clear all</button>
              </div>
              <div className="saved-list">
                {saved.map((rec) => (
                  <RecordCard
                    key={rec.id}
                    record={rec}
                    actions={
                      <div className="card-actions">
                        <button onClick={() => exportOne(rec)}>⤓ .md</button>
                        <button className="danger" onClick={() => unpin(rec.id)}>✕ Remove</button>
                      </div>
                    }
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      <footer className="foot">
        <span>Built with Vite + React</span>
        <span className="dot">·</span>
        <span>{hasBackend ? 'Live generation via Claude.' : 'Content forged with Loreforge, baked in for the browser.'}</span>
      </footer>
    </div>
  )
}

export default App
