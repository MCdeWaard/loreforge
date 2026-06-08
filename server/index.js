// Loreforge backend: a thin bridge from the browser to the Claude API.
//
// The browser cannot call the Loreforge MCP tools at runtime, so this server
// reproduces them: it holds the campaign voice and asks Claude to forge content
// from a seed, returning structured JSON the frontend renders directly.

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Anthropic from '@anthropic-ai/sdk'
import { VOICE, KINDS } from './forge-prompts.js'

const PORT = process.env.PORT || 8787
// Per the Claude API guidance, default to the most capable model. Override with
// LOREFORGE_MODEL=claude-sonnet-4-6 (or claude-haiku-4-5) for cheaper/faster runs.
const MODEL = process.env.LOREFORGE_MODEL || 'claude-opus-4-8'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, model: MODEL, hasKey: Boolean(process.env.ANTHROPIC_API_KEY) })
})

app.post('/api/forge', async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({
      error: 'Server is missing ANTHROPIC_API_KEY. Set it in server/.env and restart.',
    })
  }

  const { kind, seed, docType } = req.body || {}
  const cfg = KINDS[kind]
  if (!cfg) {
    return res.status(400).json({ error: `Unknown kind "${kind}". Use one of: ${Object.keys(KINDS).join(', ')}.` })
  }

  try {
    const client = new Anthropic()
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 8000,
      system: VOICE,
      thinking: { type: 'adaptive' },
      output_config: {
        effort: 'low',
        format: { type: 'json_schema', schema: cfg.schema },
      },
      messages: [{ role: 'user', content: cfg.prompt({ seed, docType }) }],
    })

    const text = response.content.find((b) => b.type === 'text')?.text
    if (!text) throw new Error('No text block in model response')

    const record = cfg.normalize(JSON.parse(text))
    res.json(record)
  } catch (err) {
    // Surface a useful message; map auth/rate errors to sensible status codes.
    const status = err?.status && Number.isInteger(err.status) ? err.status : 500
    console.error('[forge] error:', err?.message || err)
    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: err?.message || 'Generation failed.',
    })
  }
})

app.listen(PORT, () => {
  const keyState = process.env.ANTHROPIC_API_KEY ? 'key present' : 'NO API KEY (set ANTHROPIC_API_KEY)'
  console.log(`Loreforge server on http://localhost:${PORT}  [model: ${MODEL}, ${keyState}]`)
})
