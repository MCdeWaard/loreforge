import { useEffect, useState } from 'react'
import './App.css'
import RecordCard from './components/RecordCard'
import {
  forgeNpc,
  forgeLocation,
  forgeRumor,
  forgeHandout,
  recordToMarkdown,
  collectionToMarkdown,
} from './forge'

const GENERATORS = [
  { id: 'npc', label: 'NPC', icon: '🧙', blurb: 'Forge a courtier, criminal, or corpse with a want, a secret, and a knot.', run: forgeNpc },
  { id: 'location', label: 'Location', icon: '🏰', blurb: 'Conjure a place in Valdenmere with atmosphere, danger, and hooks.', run: forgeLocation },
  { id: 'rumor', label: 'Rumor', icon: '🗣️', blurb: 'Grind out tavern rumors — true, false, and worse — each with its DM truth.', run: forgeRumor },
  { id: 'handout', label: 'Handout', icon: '📜', blurb: 'Press an in-world prop: a letter, decree, journal, or liturgy to hand the table.', run: forgeHandout },
]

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
  const [showSaved, setShowSaved] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  }, [saved])

  const gen = GENERATORS.find((g) => g.id === active)
  const handleForge = () => setResult({ ...gen.run(), id: crypto.randomUUID() })

  const pin = (rec) => {
    if (saved.some((s) => s.id === rec.id)) return
    setSaved([rec, ...saved])
  }
  const unpin = (id) => setSaved(saved.filter((s) => s.id !== id))
  const clearAll = () => setSaved([])

  const exportAll = () =>
    download('hollow-crown-lore.md', collectionToMarkdown(saved))
  const exportOne = (rec) =>
    download(`${rec.kind}-${rec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.md`, recordToMarkdown(rec))

  const isPinned = result && saved.some((s) => s.id === result.id)

  return (
    <div className="app">
      <header className="masthead">
        <h1>
          <span className="anvil">⚒️</span> Loreforge
        </h1>
        <p className="tagline">The Hollow Crown — forge the bones of Aldros, one spark at a time.</p>
        <button className="link-btn" onClick={() => setShowSaved((v) => !v)}>
          {showSaved ? '← Back to the forge' : `Saved (${saved.length})`}
        </button>
      </header>

      {!showSaved ? (
        <>
          <nav className="tabs">
            {GENERATORS.map((g) => (
              <button
                key={g.id}
                className={`tab ${g.id === active ? 'active' : ''}`}
                onClick={() => {
                  setActive(g.id)
                  setResult(null)
                }}
              >
                <span className="tab-icon">{g.icon}</span>
                {g.label}
              </button>
            ))}
          </nav>

          <section className="forge">
            <p className="blurb">{gen.blurb}</p>
            <button className="forge-btn" onClick={handleForge}>
              Forge {gen.label}
            </button>

            {result && (
              <RecordCard
                record={result}
                actions={
                  <div className="card-actions">
                    <button onClick={() => pin(result)} disabled={isPinned}>
                      {isPinned ? '✓ Saved' : '☆ Save'}
                    </button>
                    <button onClick={handleForge}>↻ Reforge</button>
                    <button onClick={() => exportOne(result)}>⤓ .md</button>
                  </div>
                }
              />
            )}
          </section>
        </>
      ) : (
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
        <span>Content forged with Loreforge, baked in for the browser.</span>
      </footer>
    </div>
  )
}

export default App
