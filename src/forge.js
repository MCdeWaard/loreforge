// Forge functions: draw a random entry from the baked-in Hollow Crown library.
// Each returns a normalized record { kind, icon, title, data } the UI can render,
// save, and export. Swap the library for live Loreforge tool output offline.

import { NPCS, LOCATIONS, RUMOR_SETS, HANDOUTS } from './data/lore'

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// --- Live generation (optional backend) ----------------------------------

// Set VITE_API_URL (e.g. http://localhost:8787) to enable seed-driven, live
// generation via the Claude-powered backend. When unset, the app uses the
// baked-in library above.
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '')
const FORGE_SECRET = import.meta.env.VITE_FORGE_SECRET
export const hasBackend = Boolean(API_URL)

export async function listProfiles() {
  if (!API_URL) return { default: null, profiles: [] }
  const res = await fetch(`${API_URL}/api/profiles`)
  if (!res.ok) throw new Error(`Could not load profiles (${res.status})`)
  return res.json()
}

export async function forgeLive(kind, { seed, docType, profile } = {}) {
  if (!API_URL) throw new Error('No backend configured (VITE_API_URL is unset).')
  const headers = { 'Content-Type': 'application/json' }
  if (FORGE_SECRET) headers['X-Forge-Secret'] = FORGE_SECRET
  const res = await fetch(`${API_URL}/api/forge`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ kind, seed, docType, profile }),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Forge failed (${res.status})`)
  }
  return res.json()
}

export function forgeNpc() {
  const npc = pick(NPCS)
  return { kind: 'npc', icon: '🧙', title: npc.name, data: npc }
}

export function forgeLocation() {
  const loc = pick(LOCATIONS)
  return { kind: 'location', icon: '🏰', title: loc.name, data: loc }
}

export function forgeRumor() {
  const set = pick(RUMOR_SETS)
  return { kind: 'rumor', icon: '🗣️', title: `Rumors: ${set.topic}`, data: set }
}

export function forgeHandout() {
  const doc = pick(HANDOUTS)
  return { kind: 'handout', icon: '📜', title: doc.title, data: doc }
}

// --- Export helpers -------------------------------------------------------

export function recordToMarkdown(rec) {
  const { kind, data } = rec
  if (kind === 'npc') {
    return [
      `## ${data.name} — ${data.title}`,
      `*${data.look}*`,
      '',
      `- **Want:** ${data.want}`,
      `- **Secret:** ${data.secret}`,
      `- **Voice / quirk:** ${data.voice}`,
      `- **Knot:** ${data.knot}`,
      `- **Mechanical:** ${data.mechanical}`,
    ].join('\n')
  }
  if (kind === 'location') {
    return [
      `## ${data.name}`,
      data.atmosphere,
      '',
      `- **Sensory hook:** ${data.sensoryHook}`,
      `- **Danger:** ${data.danger}`,
      `- **Discovery:** ${data.discovery}`,
      `- **Person:** ${data.person}`,
      '',
      '**Story hooks:**',
      ...data.hooks.map((h) => `- ${h}`),
    ].join('\n')
  }
  if (kind === 'rumor') {
    return [
      `## Rumors: ${data.topic}`,
      '',
      ...data.rumors.flatMap((r) => [
        `- "${r.rumor}"`,
        `  - *Source:* ${r.source}`,
        `  - *Truth (DM):* ${r.truth}`,
      ]),
    ].join('\n')
  }
  if (kind === 'handout') {
    return [`## ${data.title}`, `*(${data.type})*`, '', '> ' + data.body.split('\n').join('\n> ')].join('\n')
  }
  return ''
}

export function collectionToMarkdown(records) {
  const header = ['# The Hollow Crown — Forged Lore', '', '_Exported from Loreforge._', '', '---', '']
  const body = records.map(recordToMarkdown).join('\n\n---\n\n')
  return header.join('\n') + body + '\n'
}
