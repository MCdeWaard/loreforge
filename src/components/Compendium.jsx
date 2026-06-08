import { useMemo, useRef, useState, useEffect } from 'react'
import { categories, entries, getEntry } from '../compendium/loadVault'
import { renderMarkdown } from '../compendium/markdown'

export default function Compendium() {
  const [catId, setCatId] = useState(categories[0]?.id)
  const [entryId, setEntryId] = useState(null)
  const [query, setQuery] = useState('')

  const cat = categories.find((c) => c.id === catId)
  const entry = entryId ? getEntry(entryId) : null

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    return entries
      .filter((e) => e.title.toLowerCase().includes(q) || e.body.toLowerCase().includes(q))
      .sort((a, b) => a.title.localeCompare(b.title))
      .slice(0, 40)
  }, [query])

  const open = (id) => {
    const e = getEntry(id)
    if (!e) return
    setCatId(e.category)
    setEntryId(id)
    setQuery('')
  }

  return (
    <section className="compendium">
      <div className="comp-search">
        <input
          type="text"
          value={query}
          placeholder="Search the compendium…"
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="comp-count">{entries.length} entries</span>
      </div>

      {!query && (
        <nav className="comp-cats">
          {categories.map((c) => (
            <button
              key={c.id}
              className={`comp-cat ${c.id === catId ? 'active' : ''}`}
              onClick={() => { setCatId(c.id); setEntryId(null) }}
            >
              <span className="tab-icon">{c.icon}</span>
              {c.label} <span className="comp-cat-n">{c.items.length}</span>
            </button>
          ))}
        </nav>
      )}

      <div className="comp-body">
        <ul className="comp-list">
          {(results || cat?.items || []).map((e) => (
            <li key={e.id}>
              <button
                className={`comp-item ${e.id === entryId ? 'active' : ''}`}
                onClick={() => open(e.id)}
              >
                <span className="comp-item-title">{e.title}</span>
                {query && <span className="comp-item-cat">{e.category}</span>}
              </button>
            </li>
          ))}
          {results && results.length === 0 && <li className="comp-empty">No matches.</li>}
        </ul>

        <div className="comp-detail">
          {entry ? <EntryView entry={entry} onLink={open} /> : <p className="comp-hint">Select an entry to read it.</p>}
        </div>
      </div>
    </section>
  )
}

function EntryView({ entry, onLink }) {
  const ref = useRef(null)
  const html = useMemo(() => renderMarkdown(entry.body), [entry])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handler = (ev) => {
      const a = ev.target.closest('a.wikilink')
      if (a && a.dataset.link) {
        ev.preventDefault()
        onLink(a.dataset.link)
      }
    }
    el.addEventListener('click', handler)
    return () => el.removeEventListener('click', handler)
  }, [onLink, html])

  return (
    <article>
      <div className="comp-meta">
        <span className="comp-badge">{entry.category}</span>
        {entry.meta.status && <span className={`comp-status ${entry.meta.status}`}>{entry.meta.status}</span>}
      </div>
      <div className="md-content" ref={ref} dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}
