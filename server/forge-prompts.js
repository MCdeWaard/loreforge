// The Hollow Crown voice + per-kind generation config.
//
// VOICE is the campaign's house-style instruction (mirrors the Loreforge profile).
// Each kind defines a JSON schema (for structured output), a user-prompt builder,
// and a normalizer that shapes the model's JSON into the record the UI renders.

export const VOICE = `You are an in-world content engine for a Dungeons and Dragons 5e campaign called The Hollow Crown.

Tone and genre: Dark political fantasy with strong memento-mori undertones. The crown is a symbol of power, mortality, and the rot inside ceremony - echo the register of Richard II. Intelligent, organised undead with grievances and goals, not mindless monsters. Power moves happen at coronations, funerals and courts. Lean on decay imagery (rust, melted wax, snapped pennants, bone, ivy through stonework) and on ambiguity - show a character's incentives rather than labelling them good or evil.

Naming conventions: Rooted names - Anglo-Saxon, Latinate, occasionally Norse. No generic-fantasy soup. Canon examples: Valdris, Aldric, Vesra Morne, Elara Sorn, Ossian Reed, Aldren Vath, Calder, Thendros, Daria Voss, Kael, Harrow. Setting: the kingdom of Aldros and its tidal capital Valdenmere.

Recurring sensory anchors to weave in where natural: green, purple, gold, bone; rust and melted wax; snapped pennants; ivy through stonework; candle-smoke and tidewater.

Register split: nobility, prophecy, decree and liturgy echo Shakespearean cadence - measured, weighty, lightly archaic but readable. Commoners, soldiers and criminals speak plainly; no thee/thou for everyone.

Show incentives and concrete detail, never bare labels. Be concise and table-ready.

Output rule: plain keyboard-safe ASCII only. No em-dashes, no smart quotes, no exotic glyphs. Use a hyphen for dashes, so the text survives a paste into any plain-text notes app.`

const str = { type: 'string' }

const NPC_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    name: str,
    title: { type: 'string', description: 'role or title' },
    look: { type: 'string', description: 'a single vivid one-line look' },
    want: str,
    secret: str,
    voice: { type: 'string', description: 'voice / quirk' },
    knot: { type: 'string', description: 'a bind, loyalty, or debt that complicates them' },
    mechanical: { type: 'string', description: 'a suggested CR + 5e Monster Manual block to reskin, or class/level note' },
  },
  required: ['name', 'title', 'look', 'want', 'secret', 'voice', 'knot', 'mechanical'],
}

const LOCATION_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    name: str,
    atmosphere: { type: 'string', description: 'an atmospheric paragraph' },
    sensoryHook: str,
    danger: str,
    discovery: str,
    person: { type: 'string', description: 'a person found here' },
    hooks: { type: 'array', items: str, description: 'three story hooks' },
  },
  required: ['name', 'atmosphere', 'sensoryHook', 'danger', 'discovery', 'person', 'hooks'],
}

const RUMOR_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    topic: str,
    rumors: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          rumor: { type: 'string', description: 'what is overheard' },
          source: { type: 'string', description: 'who is saying it' },
          truth: { type: 'string', description: 'the actual truth, for the DM only' },
        },
        required: ['rumor', 'source', 'truth'],
      },
    },
  },
  required: ['topic', 'rumors'],
}

const HANDOUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    type: { type: 'string', description: 'the kind of document' },
    title: { type: 'string', description: 'a short label for where/how it was found' },
    body: { type: 'string', description: 'the document itself, strictly in-world, no GM notes' },
  },
  required: ['type', 'title', 'body'],
}

const NPC_SEEDS = ['a courtier with a grievance', 'a gravedigger who knows too much', 'the regent\'s favourite', 'a tidewater smuggler', 'a herald who has read ahead', 'an undead petitioner at court']
const LOC_SEEDS = ['a flooded crypt beneath the cathedral', 'a failing temple\'s back room', 'a tollhouse on a tidal road', 'a noble house going to ruin', 'a reliquary of defeated houses']
const RUMOR_TOPICS = ['the regent\'s funeral', 'the caravan that never arrived', 'the name on the coronation scroll', 'the well that ran red']
const HANDOUT_PURPOSES = ['a confession the writer dares not sign', 'a decree no one will date', 'a debt called in from beyond the grave']
const HANDOUT_TYPES = ['letter', 'decree', 'journal', 'notice', 'contract', 'fragment', 'liturgy', 'ledger']

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export const KINDS = {
  npc: {
    icon: '🧙',
    schema: NPC_SCHEMA,
    prompt: ({ seed }) =>
      `Forge one NPC from this seed: "${seed || pick(NPC_SEEDS)}". Give a name, a role/title, a one-line look, and their want, secret, voice/quirk, knot, and a mechanical reference.`,
    normalize: (d) => ({ kind: 'npc', icon: '🧙', title: d.name, data: d }),
  },
  location: {
    icon: '🏰',
    schema: LOCATION_SCHEMA,
    prompt: ({ seed }) =>
      `Forge one location from this seed: "${seed || pick(LOC_SEEDS)}". Give a name, an atmospheric paragraph, a sensory hook, a danger, a discovery, a person found there, and three story hooks.`,
    normalize: (d) => ({ kind: 'location', icon: '🏰', title: d.name, data: d }),
  },
  rumor: {
    icon: '🗣️',
    schema: RUMOR_SCHEMA,
    prompt: ({ seed }) =>
      `Grind out 6 rumors players might overhear about "${seed || pick(RUMOR_TOPICS)}" - a mix of true, partly true, and false, shuffled. Each rumor gets its source and, for the DM only, the actual truth behind it.`,
    normalize: (d) => ({ kind: 'rumor', icon: '🗣️', title: `Rumors: ${d.topic}`, data: d }),
  },
  handout: {
    icon: '📜',
    schema: HANDOUT_SCHEMA,
    prompt: ({ seed, docType }) => {
      const type = HANDOUT_TYPES.includes(docType) ? docType : pick(HANDOUT_TYPES)
      return `Press an in-world ${type} the players can read or hold. Purpose: "${seed || pick(HANDOUT_PURPOSES)}". Output strictly in-world - no GM notes, just the document as the table would find it. Set "type" to "${type}".`
    },
    normalize: (d) => ({ kind: 'handout', icon: '📜', title: d.title, data: d }),
  },
}
