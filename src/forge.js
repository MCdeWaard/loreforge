// Local generator stubs for Loreforge.
// These produce plausible content with no backend so the app works out of the box.
// Swap these out for real Loreforge tool calls (forge_npc, forge_location, grind_rumors) later.

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

const FIRST = ['Brannoc', 'Mira', 'Soren', 'Yelena', 'Kael', 'Ostra', 'Dunwen', 'Lysa', 'Thane', 'Voss']
const LAST = ['Ashforge', 'of the Fen', 'Greycloak', 'Emberhand', 'Thornwell', 'Stoneveil', 'Quickfingers']
const ROLES = ['innkeeper', 'disgraced knight', 'smuggler', 'court alchemist', 'wandering oracle', 'guild enforcer', 'reluctant heir']
const QUIRKS = ['never makes eye contact', 'collects other people\'s teeth', 'speaks only in proverbs', 'flinches at bells', 'always overpays', 'hums while lying']
const SECRETS = ['is secretly the missing duke', 'owes a debt to a devil', 'poisoned the last mayor', 'is two goblins in a coat', 'forged the royal seal', 'can\'t remember the last decade']

const PLACES = ['The Hollow Lantern', 'Saltmarsh Crossing', 'The Cinderworks', 'Greywater Keep', 'The Whispering Stacks', 'Thornhaven Market']
const TYPES = ['ruined watchtower', 'underground market', 'flooded temple', 'frontier tavern', 'abandoned mine', 'noble\'s estate']
const MOODS = ['choked with fog and old smoke', 'too quiet, too clean', 'lit by green witchfire', 'crowded and feverishly loud', 'cold enough to see your breath indoors']
const HOOKS = ['someone here is not who they claim', 'a door appears only at midnight', 'the locals pay tribute to something below', 'a map is hidden in plain sight', 'the last visitors never left']

const RUMORS = [
  'They say the old bridge groans the names of those who\'ll die crossing it.',
  'A merchant pays double for any silver mirror — no questions, no haggling.',
  'The well in the square ran red last harvest, and the priest has been missing since.',
  'Children dream the same dream of a black stag, and one hasn\'t woken.',
  'The baron hasn\'t been seen in weeks; his guards now wear masks indoors.',
  'A door in the cliffs opens for anyone who knocks three times — but never the same way out.',
]

export function forgeNpc() {
  return {
    icon: '🧙',
    title: `${pick(FIRST)} ${pick(LAST)}`,
    fields: [
      { label: 'Role', value: pick(ROLES) },
      { label: 'Quirk', value: pick(QUIRKS) },
      { label: 'Secret', value: pick(SECRETS) },
    ],
  }
}

export function forgeLocation() {
  return {
    icon: '🏰',
    title: pick(PLACES),
    fields: [
      { label: 'Type', value: pick(TYPES) },
      { label: 'Atmosphere', value: pick(MOODS) },
      { label: 'Hook', value: pick(HOOKS) },
    ],
  }
}

export function forgeRumor() {
  return {
    icon: '🗣️',
    title: 'Overheard at the bar',
    fields: [{ label: 'Rumor', value: pick(RUMORS) }],
  }
}
