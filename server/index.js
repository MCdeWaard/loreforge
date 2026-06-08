// Loreforge backend: a thin bridge from the browser to the Claude API.
//
// The browser cannot call the Loreforge MCP tools at runtime, so this server
// reproduces them: it holds the campaign voice and asks Claude to forge content
// from a seed, returning structured JSON the frontend renders directly.
//
// Designed local-first: with no guard env vars set, it runs open for local dev.
// Set the guard vars before exposing it publicly (see README → Securing a deploy).

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Anthropic from '@anthropic-ai/sdk'
import { PROFILES, DEFAULT_PROFILE, KINDS } from './forge-prompts.js'

const PORT = process.env.PORT || 8787
// For this workload (short, flavorful TTRPG snippets) Sonnet is the sweet spot:
// near-identical creative quality to Opus at lower cost/latency. Override with
// LOREFORGE_MODEL=claude-opus-4-8 for maximum quality, or claude-haiku-4-5 for speed.
const MODEL = process.env.LOREFORGE_MODEL || 'claude-sonnet-4-6'

// --- Guards (all optional; unset = open, for local dev) -------------------
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS?.split(',').map((s) => s.trim()).filter(Boolean)
const FORGE_SECRET = process.env.FORGE_SHARED_SECRET
const RATE_PER_MIN = Number(process.env.FORGE_RATE_LIMIT_PER_MIN || 20)

// --- Cache: re-forging the same explicit seed is free (no re-bill) --------
// Keyed on profile|kind|seed|docType. Only used for non-empty seeds — an empty
// seed means "surprise me", so it stays random and always bills.
const CACHE_TTL_MS = Number(process.env.FORGE_CACHE_TTL_MIN || 1440) * 60_000
const CACHE_MAX = 500
const cache = new Map()

function cacheGet(key) {
  const rec = cache.get(key)
  if (!rec) return null
  if (Date.now() - rec.ts >= CACHE_TTL_MS) {
    cache.delete(key)
    return null
  }
  return rec.record
}
function cacheSet(key, record) {
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value) // evict oldest
  cache.set(key, { ts: Date.now(), record })
}

const app = express()
app.use(cors(ALLOWED_ORIGINS ? { origin: ALLOWED_ORIGINS } : {}))
app.use(express.json())

// Fixed-window, in-memory rate limiter (per IP). Fine for a single instance.
const hits = new Map()
function rateLimit(req, res, next) {
  const now = Date.now()
  const ip = req.ip || 'unknown'
  const rec = hits.get(ip)
  if (!rec || now - rec.start >= 60_000) {
    hits.set(ip, { start: now, count: 1 })
    return next()
  }
  if (rec.count >= RATE_PER_MIN) {
    const retry = Math.ceil((rec.start + 60_000 - now) / 1000)
    res.set('Retry-After', String(retry))
    return res.status(429).json({ error: `Rate limit reached (${RATE_PER_MIN}/min). Try again in ${retry}s.` })
  }
  rec.count += 1
  next()
}
setInterval(() => {
  const cutoff = Date.now() - 60_000
  for (const [ip, rec] of hits) if (rec.start < cutoff) hits.delete(ip)
}, 5 * 60_000).unref()

// Shared-secret check — only enforced when FORGE_SHARED_SECRET is set.
function requireSecret(req, res, next) {
  if (!FORGE_SECRET) return next()
  if (req.get('x-forge-secret') === FORGE_SECRET) return next()
  res.status(401).json({ error: 'Unauthorized: missing or invalid X-Forge-Secret header.' })
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    model: MODEL,
    hasKey: Boolean(process.env.ANTHROPIC_API_KEY),
    cacheTtlMin: CACHE_TTL_MS / 60_000,
    guards: { secret: Boolean(FORGE_SECRET), originAllowlist: Boolean(ALLOWED_ORIGINS), ratePerMin: RATE_PER_MIN },
  })
})

// List selectable campaign profiles so the frontend can populate a picker.
app.get('/api/profiles', (_req, res) => {
  res.json({
    default: DEFAULT_PROFILE,
    profiles: Object.entries(PROFILES).map(([id, p]) => ({ id, name: p.name, blurb: p.blurb })),
  })
})

app.post('/api/forge', rateLimit, requireSecret, async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({
      error: 'Server is missing ANTHROPIC_API_KEY. Set it in server/.env and restart.',
    })
  }

  const { kind, seed, docType, profile } = req.body || {}
  const cfg = KINDS[kind]
  if (!cfg) {
    return res.status(400).json({ error: `Unknown kind "${kind}". Use one of: ${Object.keys(KINDS).join(', ')}.` })
  }
  const profileId = PROFILES[profile] ? profile : DEFAULT_PROFILE
  const trimmedSeed = (seed || '').trim()
  const cacheable = CACHE_TTL_MS > 0 && trimmedSeed.length > 0
  const cacheKey = `${profileId}|${kind}|${trimmedSeed}|${docType || ''}`

  if (cacheable) {
    const cached = cacheGet(cacheKey)
    if (cached) return res.json({ ...cached, cached: true })
  }

  try {
    const client = new Anthropic()
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 8000,
      system: PROFILES[profileId].voice,
      thinking: { type: 'adaptive' },
      output_config: {
        effort: 'low',
        format: { type: 'json_schema', schema: cfg.schema },
      },
      messages: [{ role: 'user', content: cfg.prompt({ seed: trimmedSeed, docType }) }],
    })

    const text = response.content.find((b) => b.type === 'text')?.text
    if (!text) throw new Error('No text block in model response')

    const record = { ...cfg.normalize(JSON.parse(text)), profile: profileId }
    if (cacheable) cacheSet(cacheKey, record)
    res.json({ ...record, cached: false })
  } catch (err) {
    const status = err?.status && Number.isInteger(err.status) ? err.status : 500
    console.error('[forge] error:', err?.message || err)
    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: err?.message || 'Generation failed.',
    })
  }
})

app.listen(PORT, () => {
  const keyState = process.env.ANTHROPIC_API_KEY ? 'key present' : 'NO API KEY (set ANTHROPIC_API_KEY)'
  const guard = FORGE_SECRET || ALLOWED_ORIGINS ? 'guards on' : 'OPEN (local dev — set guards before exposing)'
  console.log(`Loreforge server on http://localhost:${PORT}  [model: ${MODEL}, ${keyState}, ${guard}]`)
})
