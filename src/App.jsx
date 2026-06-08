import { useState } from 'react'
import './App.css'
import { forgeNpc, forgeLocation, forgeRumor } from './forge'

const GENERATORS = [
  {
    id: 'npc',
    label: 'NPC',
    icon: '🧙',
    blurb: 'Forge a named character with a role, quirk, and secret.',
    run: forgeNpc,
  },
  {
    id: 'location',
    label: 'Location',
    icon: '🏰',
    blurb: 'Conjure a place with atmosphere and a hook.',
    run: forgeLocation,
  },
  {
    id: 'rumor',
    label: 'Rumor',
    icon: '🗣️',
    blurb: 'Drop a tavern rumor to send the party adventuring.',
    run: forgeRumor,
  },
]

function App() {
  const [active, setActive] = useState('npc')
  const [result, setResult] = useState(null)

  const gen = GENERATORS.find((g) => g.id === active)

  const handleForge = () => setResult(gen.run())

  return (
    <div className="app">
      <header className="masthead">
        <h1>
          <span className="anvil">⚒️</span> Loreforge
        </h1>
        <p className="tagline">Forge the bones of your world, one spark at a time.</p>
      </header>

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
          <article className="card">
            <h2>
              {result.icon} {result.title}
            </h2>
            <dl>
              {result.fields.map((f) => (
                <div className="row" key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        )}
      </section>

      <footer className="foot">
        <span>Built with Vite + React</span>
        <span className="dot">·</span>
        <span>Generators are local stubs — wire in the Loreforge tools next.</span>
      </footer>
    </div>
  )
}

export default App
