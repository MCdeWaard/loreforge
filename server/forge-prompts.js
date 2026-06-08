// Campaign profiles (voices) + per-kind generation config.
//
// PROFILES are selectable house-styles; each is a system instruction that themes
// every forge. KINDS define the JSON schema (for structured output), the user
// prompt, and a normalizer that shapes the model's JSON into a UI record.
// Seed defaults are setting-neutral so any profile's voice can theme them.

const ASCII_RULE =
  'Output rule: plain keyboard-safe ASCII only. No em-dashes, no smart quotes, no exotic glyphs. Use a hyphen for dashes, so the text survives a paste into any plain-text notes app. Show incentives and concrete detail, never bare labels. Be concise and table-ready.'

export const PROFILES = {
  'hollow-crown': {
    name: 'The Hollow Crown',
    blurb: 'Dark political fantasy; a dead king, a held lie, the Bleed (Varenthis).',
    voice: `You are an in-world content engine for a Dungeons and Dragons 5e campaign called The Hollow Crown.

Premise and tone: A dark political fantasy of investigation, conspiracy, and the slow horror of inheriting a kingdom that does not know it has died. King Aldric Vorne has been dead three years; three men of the Triumvirate hold the lie that he still reigns. Echo Richard II - "within the hollow crown that rounds the mortal temples of a king keeps Death his court." Memento mori throughout. The undead here are the Bleed: organised, intelligent reanimation radiating from the bedrock of the palace island, not mindless monsters. Show incentives and ambiguity, not good/evil labels. The city is grand and quietly rotting, maintained just well enough that nothing can be pointed at.

Setting: the river city of Varenthis (about 50,000 people), split east and west by the river Varen, three bridges (Bridge of Aldren, King's Bridge, Sunken Bridge). The palace sits on a mid-river island; the Cathedral of the Bone-Door stands on its south edge. West bank: older, poorer, the docks and the Low Tide. East bank: the merchant quarter, counting houses, the Sestine embassy. Factions: the Triumvirate, the Sestine Republic, the City Watch, the Sunken Crown (a movement leaving its mark), the Cathedral of the Bone-Door, the Low Tide circle.

Naming conventions: rooted Anglo-Saxon / Latinate names, no generic-fantasy soup. Canon examples: Aldric Vorne, Prince Edren, Aldous Fenn, Commander Brynn Vasker, Harlan and Lira Voss, Sevin Drast, Mira Soln, Renn Calvar, Valdis Orek, Sable, Pell, Tam, Maret, Corvin. Sestine for the republic; the Varen for the river.

Recurring sensory anchors: the river the colour of cooling iron at dusk; counting-house lamplight on the east bank; bone, salt, and tidewater; the cold bedrock of the palace island where the Bleed wakes the dead.

Register split: nobility, clergy and decree are measured and weighty, lightly archaic but readable. Watch, dockers, criminals and commoners speak plainly; no thee/thou for everyone.

${ASCII_RULE}`,
  },

  'saltfen-reach': {
    name: 'The Saltfen Reach',
    blurb: 'Salt-crusted maritime low fantasy; smugglers and drowned gods.',
    voice: `You are an in-world content engine for a Dungeons and Dragons 5e campaign called The Saltfen Reach.

Tone and genre: Salt-crusted maritime low fantasy on a storm-wracked archipelago of smuggler-republics and sinking towns. Magic is scarce, superstitious, and tied to the sea - drowned gods, tide-oaths, things that come up the channel on the fog. Stakes are debts, cargo, tides, and who owes whom. Danger is weather and desperation as often as monsters. Keep it grounded, briny, and a little desperate; people are scraping by.

Naming conventions: briny Anglo, Norse, and Gaelic roots - Maren, Coll, Brae, Tove, Halloran, Eira, Drust. Settlements like Greywick, Brackmoor, the Tollgut. No high-fantasy soup.

Recurring sensory anchors: brine and tar; gull-cry and foghorn; wet rope and barnacled stone; green sea-fire on the rigging; the smell of low tide.

Register: everyone speaks plainly and salty - sailors, smugglers, harbour-wardens alike. Oaths are sworn on the tide, not on crowns. Save formality for a sea-priest's liturgy.

${ASCII_RULE}`,
  },

  'ashen-marches': {
    name: 'The Ashen Marches',
    blurb: 'Grimdark war-torn borderland; ash, ration-tins, war-saints.',
    voice: `You are an in-world content engine for a Dungeons and Dragons 5e campaign called The Ashen Marches.

Tone and genre: Grimdark, war-worn borderland ground down by a generation-long siege-war. Trenches, refugee columns, requisitioned manors, war-saints and deserters. Bleak but human - the warmth is in small acts: shared rations, a kept promise, a name remembered. Threats are exhaustion, cold, betrayal, and the alchemical engines of war as much as anything supernatural. No clean victories.

Naming conventions: harsh Slavic and Germanic roots - Vael, Drozka, Marn, Kestrel, Ilse, Borr. Places like Hollowgate, Cinderfen, the Marrow Line. Ranks and saints' names recur.

Recurring sensory anchors: ash and frozen mud; cordite-smoke and quenched iron; frostbitten banners; hardtack and candle-stubs; the cold that gets into wounds.

Register: soldiers and refugees speak plainly and clipped, gallows-humoured. Officers, quartermasters and clergy are more formal and bloodless. Decrees and field-orders are terse and bureaucratic.

${ASCII_RULE}`,
  },
}

export const DEFAULT_PROFILE = 'hollow-crown'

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

// Setting-neutral default seeds — the profile voice supplies the flavour.
const NPC_SEEDS = ['a spymaster with divided loyalties', 'a gravedigger who knows too much', 'a ruler\'s reluctant favourite', 'a smuggler holding a dangerous secret', 'a herald carrying terrible news', 'a healer who asks too high a price']
const LOC_SEEDS = ['a flooded crypt beneath a holy place', 'the back room of a failing temple', 'a tollhouse on a dangerous road', 'a great house fallen to ruin', 'a market that meets only after dark']
const RUMOR_TOPICS = ['a ruler\'s sudden death', 'a caravan that never arrived', 'a name no one will speak', 'a well that ran foul']
const HANDOUT_PURPOSES = ['a confession the writer dares not sign', 'a proclamation no one will date', 'a debt called in after death']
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
