// The Hollow Crown — a curated content library, authored in the campaign voice.
//
// Dark political fantasy, memento-mori. Kingdom of Aldros, tidal capital Valdenmere.
// Generated with the Loreforge tools and hand-curated. ASCII only, table-ready.
//
// The browser cannot call the Loreforge MCP tools at runtime (they run in the agent),
// so this baked-in library is what ships. Regenerate/extend it with the tools offline.

export const NPCS = [
  {
    name: 'Vesra Morne',
    title: "the regent's spymaster",
    look: 'A small woman in council grey, gloves always on, who watches the door more than the speaker.',
    want: 'To keep the regent on the throne until the boy-king comes of age - and to be the one who decides when that is.',
    secret: 'The last three "natural" deaths at court were her work, and she kept the melted seals as proof against her own master.',
    voice: 'Speaks plainly and briefly. Answers a question with a smaller question. Taps a signet she does not own.',
    knot: 'She owes her life to the dead chancellor Ossian Reed, who knows what she did and has not yet asked for payment.',
    mechanical: 'CR 6. Reskin a Spy (MM) with Assassin levels, or a Mage with no flashy evocation - all divination and enchantment.',
  },
  {
    name: 'Calder Wend',
    title: 'a gravedigger who buries the wrong names',
    look: 'Mud to the elbows, a ledger of the dead chained to his belt, ivy stains on every cuff.',
    want: 'To be left alone with his spade and his drink, and to never again open a coffin he was told to fill.',
    secret: 'Twice now nobles have paid him to put a living person under a false stone. One of them scratches, some nights.',
    voice: 'Flat, tired, funny in a graveyard way. Names the dead like old neighbours.',
    knot: 'The widow Sorn pays him to tend a grave that holds no body, and he cannot tell her why it stays warm.',
    mechanical: 'CR 1/2. Commoner (MM) with proficiency in shovels and silence. Knows where everything is buried, literally.',
  },
  {
    name: 'Elara Sorn',
    title: 'a widow weeping at the wrong funeral',
    look: 'Black silk gone green at the seams, a mourning veil she lifts for no one, dry-eyed under the wet.',
    want: 'To learn which grave actually holds her husband, since the one she weeps over is a stranger.',
    secret: 'She knows he is not dead. She weeps to keep the watchers satisfied while she searches.',
    voice: 'Measured, courtly, every grief a performance she has rehearsed. Slips into plain speech only when truly afraid.',
    knot: 'The man who can confirm her husband lives is the spymaster Morne, who wants him to stay officially dead.',
    mechanical: 'CR 2. Noble (MM) with Persuasion and Deception expertise. Carries a snapped signet on a chain.',
  },
  {
    name: 'Ossian Reed',
    title: 'the undead chancellor who still attends council',
    look: 'Robes of state over a body the candle-smoke goes through; gold rings loose on bone fingers.',
    want: 'To finish the reform he was murdered for passing, and to make the men who poisoned him sign it.',
    secret: 'He is not bound to the kingdom - he is bound to a single unpaid debt, and discharging it will end him.',
    voice: 'Shakespearean weight, slow as a tide. Quotes statutes from memory. Never raises what is left of his voice.',
    knot: 'He keeps the spymaster Morne alive because she is the only one who can pass his law - the same woman who killed him.',
    mechanical: 'CR 9. Reskin a Mummy Lord (MM) as a courtly revenant - no curses, just authority, ledgers, and patience.',
  },
  {
    name: 'Daria Voss',
    title: "a tidewater smuggler with a noble's signet",
    look: 'Salt-cracked coat, a duke\'s ring worn on a thong under her shirt, tide-mud to the knee.',
    want: 'To sell the signet to the highest bidder before anyone learns whose hand she pried it from.',
    secret: 'The duke is not dead - he gave her the ring himself, to fake his own drowning and vanish from court.',
    voice: 'Quick, plain, dockside humour. Prices everything out loud. Goes very quiet when nobles are named.',
    knot: 'Both the regent and the dead chancellor want the ring, and she has already promised it to each.',
    mechanical: 'CR 3. Bandit Captain (MM) reflavoured - rapier, a fast boat, and a smuggler crew who owe her.',
  },
  {
    name: 'Aldren Vath',
    title: "the coronation's reluctant herald",
    look: 'Purple-and-gold tabard two sizes too grand, a scroll he grips like a railing, sweat on a cold day.',
    want: 'To read the proclamation, collect his fee, and never be remembered as the man whose voice crowned a corpse.',
    secret: 'He has read ahead. The name on the coronation scroll is not the name the people expect.',
    voice: 'Full ceremonial cadence in public, a stammering wreck in private. Rehearses titles under his breath.',
    knot: 'If he reads the true name he starts a war; if he reads the false one he commits treason. Someone will know which.',
    mechanical: 'CR 0. Commoner (MM) with a magnificent voice. The whole danger is what he is about to say out loud.',
  },
]

export const LOCATIONS = [
  {
    name: 'The Drowned Mews',
    atmosphere:
      'Once the royal falcon-house, now half-claimed by the tide. At low water you walk a floor of cracked green tile and bird-bone; at high water it is a black mirror that climbs the walls. Snapped pennants of the old hunt still hang from the rafters, stiff with salt, and ivy has come in through the broken cupola to drink the damp.',
    sensoryHook: 'The smell of wet feathers and rust, and a dripping that keeps a slow, deliberate rhythm.',
    danger: 'The floor tiles cover old falcon-pits; a wrong step drops you into brine and a tangle of mooring rope.',
    discovery: 'A perch-ring still bears a hooded hawk of beaten gold - and beneath it, a sealed letter sealed in green wax.',
    person: 'Calder Wend shelters here at high tide, drinking, willing to talk for the price of the next cup.',
    hooks: [
      'The gold hawk is a key, not an ornament - it fits a lock in the palace mews above.',
      'Something large roosts in the cupola at night and leaves the bones of bigger birds than hawks.',
      'The letter names a guest at the coming coronation who is supposed to be dead.',
    ],
  },
  {
    name: 'The Wax Court',
    atmosphere:
      'A lesser audience hall the regent uses for business too small to dignify the throne room. Every surface drips with the leavings of a thousand sittings - melted wax in green and purple pooled on the floor, gone hard as amber. The candles are never let to die, so the room is always a little too warm and smells of smoke and old honey.',
    sensoryHook: 'Wax underfoot, soft and yielding near the braziers, hard and treacherous in the corners.',
    danger: 'The petitioners here are not all living, and the ushers know which is which but will not say.',
    discovery: 'Pressed into a wax overflow by the door is the clean impression of a seal no living house still uses.',
    person: 'Aldren Vath rehearses here when the hall is empty, and can be startled into honesty.',
    hooks: [
      'The seal in the wax belongs to the chancellor Reed, who has been dead a year and signs things still.',
      'A petition left on the rolls grants a pardon dated for next week, to a prisoner not yet arrested.',
      'The head usher will trade the names of the dead petitioners - for a name of your own.',
    ],
  },
  {
    name: 'Sorn House',
    atmosphere:
      'A merchant-noble townhouse going quietly to ruin behind a respectable face. The street side is swept and shuttered; the garden side is all ivy through stonework and a fountain choked with bronze coins gone green. Inside, every clock is stopped at the same hour and the mirrors are turned to the wall.',
    sensoryHook: 'The hush of a house in mourning, and somewhere upstairs a single window that will not stay latched.',
    danger: 'The widow has hired watchers; strangers who linger are followed home, not confronted.',
    discovery: 'In the stopped long-case clock, behind the pendulum, a second mourning-ring identical to the widow\'s.',
    person: 'Elara Sorn receives callers in the cold parlour and weighs every one for what they know.',
    hooks: [
      'The two rings are a matched pair - husband and wife - and one was taken off a living hand.',
      'The unlatched window opens on nothing the house should contain.',
      'The coins in the fountain are all stamped with a king two reigns out of date.',
    ],
  },
  {
    name: 'The Tollhouse at Mirebridge',
    atmosphere:
      'A squat stone tollhouse on the flooded road into Valdenmere, where the causeway goes under at every tide. Travellers wait here, packed and grumbling, while the water decides. The walls are scored with the marks of those who waited too long, and the toll-board lists fees in a hand that changes halfway down to something older.',
    sensoryHook: 'Tidewater rising over the doorstep, and the creak of a chain ferry no one will admit to operating.',
    danger: 'Wait for the tide on the wrong night and the ferryman offers a crossing - paid in something other than coin.',
    discovery: 'The toll-ledger records a party that crossed inbound a month ago and was never struck off as leaving.',
    person: 'Daria Voss waits out the tide here often, with cargo she would rather you did not weigh.',
    hooks: [
      'The older hand on the toll-board sets a fee in years of life, and someone has been paying it.',
      'The missing party in the ledger are expected back any day, by people who should know they are gone.',
      'The chain ferry only runs for those who already owe a debt at court.',
    ],
  },
  {
    name: 'The Reliquary of Snapped Banners',
    atmosphere:
      'A vaulted undercroft beneath the cathedral where defeated houses\' standards are laid to rot by law, never burned. Rank on rank of snapped pennants hang in the dark, green and gold and rust, each tagged with the date its line was ended. The air is dry as bone here, and the candle-smoke from the floor above seeps down in slow grey ribbons.',
    sensoryHook: 'Cloth-dust and dry rot, and the faint creak of banners stirring with no wind to move them.',
    danger: 'Some houses were ended unjustly, and what remains of them remembers the faces of the men who did it.',
    discovery: 'A banner tagged with next month\'s date hangs already in its place, for a house not yet fallen.',
    person: 'Ossian Reed comes here to read the tags, settling which debts of his are still owed.',
    hooks: [
      'The pre-dated banner names the regent\'s own house.',
      'A standard thought destroyed in war hangs whole, meaning its line is not as ended as the records claim.',
      'Reed will answer one true question for anyone who can tell him which banner is missing.',
    ],
  },
]

export const RUMOR_SETS = [
  {
    topic: "the regent's funeral",
    rumors: [
      { rumor: 'They buried the regent in a closed casket and would not let the mother see the face.', source: 'a scullery maid from the palace', truth: 'True. The face was not the regent\'s.' },
      { rumor: 'The regent is not dead at all, just moved to a quieter house in the marsh.', source: 'a bargeman on the tide-canal', truth: 'True, and the marsh house is Sorn land.' },
      { rumor: 'The chancellor\'s ghost signed the death-writ before the regent had stopped breathing.', source: 'a clerk of the rolls, drunk', truth: 'Partly true - Reed signed it, but a day after, and post-dated it.' },
      { rumor: 'A golden hawk flew widdershins round the spire the night he died. An omen.', source: 'an old woman selling candles', truth: 'False. It was a real hawk, escaped from the Drowned Mews.' },
      { rumor: 'The spymaster wept at the graveside, and she has never wept for anyone.', source: 'a guardsman on the cordon', truth: 'False. Morne does not weep; the watcher mistook the rain.' },
      { rumor: 'The grave was dug three days before he sickened.', source: 'a gravedigger\'s apprentice', truth: 'True. Calder was paid in advance.' },
    ],
  },
  {
    topic: 'the caravan that never arrived',
    rumors: [
      { rumor: 'The whole caravan crossed at Mirebridge and was struck off the toll-ledger as leaving - but no one saw it go.', source: 'a toll-clerk owed back wages', truth: 'True. They paid the ferryman\'s older toll.' },
      { rumor: 'Bandits took it. Daria Voss sells their silks down at the wet docks even now.', source: 'a rival smuggler', truth: 'False. Voss had nothing to do with it and resents the slander.' },
      { rumor: 'It carried the coronation regalia, and that is why the date keeps slipping.', source: 'a herald\'s nervous assistant', truth: 'Partly true - it carried one item needed for the rite.' },
      { rumor: 'The drivers come into taverns still, order, drink, and leave without paying or speaking.', source: 'a frightened innkeeper', truth: 'True, and they are settling an older account than the bill.' },
      { rumor: 'A widow hired it privately and the cargo was a single sealed coffin.', source: 'a stablehand at the last posthouse', truth: 'True. The coffin was empty when it left.' },
    ],
  },
  {
    topic: 'the name on the coronation scroll',
    rumors: [
      { rumor: 'The herald has read it and gone pale, and will not say the name even drunk.', source: 'a tavern-keep near the heralds\' hall', truth: 'True. Vath knows and is terrified.' },
      { rumor: 'It is the boy-king\'s name, plain and proper, and all this fuss is nothing.', source: 'a loyal palace cook', truth: 'False, and the cook will be sorry to learn it.' },
      { rumor: 'The chancellor wrote it himself, in green wax, a year after he died.', source: 'a sexton at the cathedral', truth: 'Partly true - the seal is Reed\'s, the hand is not.' },
      { rumor: 'Whoever is crowned has agreed to be crowned dead, and rule from the bone.', source: 'a hedge-prophet at the gate', truth: 'True, though the prophet does not know who.' },
      { rumor: 'The spymaster swapped the scroll, and the real one is ash by now.', source: 'a disgraced court page', truth: 'False. Morne wants the true name read; it serves her.' },
    ],
  },
]

export const HANDOUTS = [
  {
    type: 'letter',
    title: 'Sealed in green wax, found in the Drowned Mews',
    body: `To the hand that opens this, and to no other -

If you read these words the tide has taken me, or the court has, which in Valdenmere is the same drowning slower. Do not mourn at the stone they raise. It is not mine. I bought that grave from Calder Wend with the last of the plate, and I lie elsewhere, breathing, while a stranger keeps my name warm.

Tell my wife only this: the ring is the proof, and the proof is the danger. If she wears both, she wears a target. Bid her turn the second one over. The hand it came from still wants it back.

Burn this. You will not.

- A`,
  },
  {
    type: 'decree',
    title: 'Posted at the Wax Court, sealed but undated',
    body: `BY THE REGENT'S HAND, AND THE COUNCIL ASSEMBLED -

Be it known through Aldros and her tidal seat at Valdenmere: the coronation of the rightful heir shall proceed upon the turning of the next high tide, and no house, living or ended, shall stay it.

All debts of state are suspended for the day of the rite. All grievances are held in abeyance. All who enter the cathedral enter under truce, and the bearing of arms is forbidden to quick and dead alike.

Let the herald read the name as it is written. Let none read it before him.

Given under seal. The date to be filled by the Chancellor's office.`,
  },
  {
    type: 'journal',
    title: "A page torn from the gravedigger's ledger",
    body: `Third of the wet month. Filled the Sorn plot. No body. Paid double and told to keep the soil turned so it looks fresh. It looks fresh.

Sixth. The widow comes again. Weeps proper. I cannot tell her there is nothing under her. The coin is good and the coin is also a leash.

Ninth. The other one - the warm grave, the one that scratches - has gone quiet. I do not know if that is better. I left a cup of water on the stone. For what, I could not say.

I have buried four wrong names this season. A man could lose the right ones, doing that.`,
  },
  {
    type: 'notice',
    title: 'Nailed to the toll-board at Mirebridge',
    body: `TOLLS FOR THE VALDENMERE CAUSEWAY

Foot, one penny. Horse, three. Cart, sixpence and the weight declared true.

The causeway floods at every tide. Wait for the water to fall. Do not take a crossing offered after dark.

The ferry is not ours. We do not run it. We do not name its price. If you are offered passage by the chain ferry, you have a debt at court whether you know it or not, and you should turn back.

By order of the Toll-Warden. Honest fees in coin. All other fees, refuse.`,
  },
  {
    type: 'fragment',
    title: 'A scrap recovered from a stopped clock in Sorn House',
    body: `...not dead but moved, and moving still, and the second ring is the
...turn it over and you will see whose hand it left, the marks are
...do not trust the spymaster though she tells you true, she tells
...truth the way a tide tells the shore, by taking
...meet me where the falcons drowned, at the low water, alone or not
...`,
  },
  {
    type: 'liturgy',
    title: 'From the Office for the Crowning of the Dead',
    body: `Hear it, who can no longer hear:

The crown is gold, and gold is dug from the dark, and to the dark it goes again. So with the head that wears it. So with the hand that gives it. So with all of us assembled, quick and waiting.

We crown not the man but the office, not the flesh but the duty, not the breath but the name. Let the name endure though the breath fail. Let the office stand though the bone bow.

Speak the name now, herald, and let none unspeak it.

Amen, and again, amen.`,
  },
]
