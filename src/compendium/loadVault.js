// Loads the campaign vault: every markdown file under src/campaign is bundled at
// build time as a raw string, parsed into a structured entry, and grouped by the
// folder it lives in. This is the canonical Varenthis "Hollow Crown" content.

const modules = import.meta.glob('../campaign/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const CATEGORY_ORDER = [
  'Overview',
  'NPCs',
  'Locations',
  'Factions',
  'Lore and World',
  'Bestiary',
  'Encounters',
  'Sessions',
  'Threads',
  'Handouts',
]
const CATEGORY_LABEL = { 'Lore and World': 'Lore & World' }
const CATEGORY_ICON = {
  Overview: '🗺️',
  NPCs: '🧙',
  Locations: '🏰',
  Factions: '⚖️',
  'Lore and World': '📖',
  Bestiary: '🐉',
  Encounters: '⚔️',
  Sessions: '🎲',
  Threads: '🧵',
  Handouts: '📜',
}

function parse(raw) {
  let body = raw
  const meta = {}
  if (raw.startsWith('---')) {
    const end = raw.indexOf('\n---', 3)
    if (end !== -1) {
      raw
        .slice(3, end)
        .trim()
        .split('\n')
        .forEach((line) => {
          const m = line.match(/^(\w[\w-]*):\s*(.*)$/)
          if (m) meta[m[1]] = m[2].trim()
        })
      body = raw.slice(end + 4).replace(/^\s*\n/, '')
    }
  }
  return { meta, body }
}

function titleOf(body, fallback) {
  const m = body.match(/^#\s+(.+)$/m)
  return m ? m[1].trim() : fallback
}

export const entries = Object.entries(modules).map(([path, raw]) => {
  const rel = path.replace('../campaign/', '')
  const parts = rel.split('/')
  const file = parts.pop().replace(/\.md$/, '')
  const category = parts.length ? parts[0] : 'Overview'
  const { meta, body } = parse(raw)
  return { id: file, file, category, title: titleOf(body, file), meta, body }
})

// Obsidian links by note filename (sans extension), case-insensitive.
const byName = new Map(entries.map((e) => [e.file.toLowerCase(), e]))
export function resolveLink(target) {
  const name = target.split('#')[0].trim().toLowerCase()
  return byName.get(name) || null
}
export function getEntry(id) {
  return entries.find((e) => e.id === id) || null
}

export const categories = (() => {
  const present = [...new Set(entries.map((e) => e.category))]
  const ordered = [
    ...CATEGORY_ORDER.filter((c) => present.includes(c)),
    ...present.filter((c) => !CATEGORY_ORDER.includes(c)).sort(),
  ]
  return ordered.map((c) => ({
    id: c,
    label: CATEGORY_LABEL[c] || c,
    icon: CATEGORY_ICON[c] || '•',
    items: entries
      .filter((e) => e.category === c)
      .sort((a, b) => a.title.localeCompare(b.title)),
  }))
})()
