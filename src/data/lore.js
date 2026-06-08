// The Hollow Crown — offline sample library (canonical Varenthis setting).
//
// This is the small, hand-curated set that powers the offline "Forge" button.
// The authoritative, complete campaign lives in the Compendium (src/campaign).
// Dark political fantasy: King Aldric Vorne is three years dead; the Triumvirate
// holds the lie; the Bleed wakes the dead from the palace-island bedrock. ASCII only.

export const NPCS = [
  {
    name: 'Dr. Aldous Fenn',
    title: 'independent physician, east bank',
    look: 'Late forties, ink-stained cuffs, a notebook he never sets down.',
    want: 'Evidence, documentation, the conspiracy on paper.',
    secret: 'A hollowed medical text holds notes he rewrote from memory the night he was dismissed - the proof that the dead only rise near the palace-island bedrock.',
    voice: 'Speaks in numbered points. Trusts a measurement over a man.',
    knot: 'He has the pattern but not the standing; no one believes a struck-off doctor over the Crown.',
    mechanical: 'CR 1/8. Commoner (MM) with Medicine expertise and a satchel of damning paper.',
  },
  {
    name: 'Commander Brynn Vasker',
    title: 'Commander of the City Watch',
    look: 'Early sixties, unhurried, the kind of calm that reads a room before it speaks.',
    want: 'The truth in daylight - someone to ask his seven questions out loud and act on the answers.',
    secret: 'Seven written questions in a locked drawer. The seventh: "Is the king alive?"',
    voice: 'Never gives a direct order; poses a question and lets the answer be the order.',
    knot: 'The chain of command he must report to is the conspiracy itself.',
    mechanical: 'CR 3-4. Veteran (MM) reskinned; passive Perception 16.',
  },
  {
    name: 'Prince Edren',
    title: 'heir of Varenthis, seventeen',
    look: 'Too thin for his coat, watching every adult for the lie he already suspects.',
    want: 'One adult in this kingdom who will tell him the truth.',
    secret: "He has read every decree his father issued, and knows the handwriting changed three years ago and never changed back.",
    voice: 'Asks four questions at once when nervous; hates being called Highness.',
    knot: 'Forbidden to grieve a father he is told is merely ill; the grief turns to anger faster than caution can hold it.',
    mechanical: 'CR 0. Noble (MM) youth - the danger is what he might say, and to whom.',
  },
  {
    name: 'Sable',
    title: 'underground pamphleteer, runs Carrick\'s printshop',
    look: 'Forty-one, ink to the wrists, gives everyone a name that is not hers.',
    want: 'To print what the city cannot say - one primary source on the record.',
    secret: 'Three of her sources are former palace staff; one is a single conversation from breaking.',
    voice: 'Short sentences. Weighs every word like type in a case.',
    knot: 'Three years building a readership for the one document she can publish - and she still does not know the king is dead.',
    mechanical: 'CR 1/2. Spy (MM) with Sleight of Hand; a press instead of a knife.',
  },
  {
    name: 'Maret',
    title: 'keeper of the Low Tide',
    look: 'Twenty years behind the same bar; a fire that burns regardless of season.',
    want: 'To keep her room neutral ground - and her ten percent.',
    secret: 'A dismissal ledger behind the bar names every servant the palace quietly let go three years ago.',
    voice: 'Says little, remembers everything, charges for the back room not the drink.',
    knot: 'Everyone tells her the truth by accident, which makes her the most dangerous person in Varenthis to whoever holds the lie.',
    mechanical: 'CR 1/4. Commoner (MM) with Insight expertise; the whole West bank owes her a favour.',
  },
  {
    name: 'Valdis Orek',
    title: 'the anonymous friend',
    look: 'Soft-spoken, Sestine-trained, hands that have done careful and terrible work.',
    want: 'To be found out on his own terms - to hand the players the conspiracy and then himself.',
    secret: 'He wrote the anonymous letter that started the investigation. He is the necromancer who keeps the king standing.',
    voice: 'Courteous, precise, apologetic; speaks of the dead as patients.',
    knot: 'He set the truth loose to end what he built, and now must survive long enough to confess.',
    mechanical: 'CR 6. Mage (MM) reflavoured to necromancy - control and ritual, not blasting.',
  },
]

export const LOCATIONS = [
  {
    name: 'Varenthis - The City',
    atmosphere:
      'A river city of fifty thousand, split east and west by the Varen and stitched by three bridges. The palace sits on an island mid-river, the Cathedral of the Bone-Door on its south edge. Grand and quietly rotting - maintained just well enough that nothing can be pointed at.',
    sensoryHook: 'Dusk turning the river the colour of cooling iron; the east bank ablaze with counting-house lamplight, the west bank settling into something darker and more comfortable.',
    danger: 'The Bleed, radiating outward from the island.',
    discovery: 'The pattern - every incident maps back to the palace island.',
    person: 'Whoever the players first think to ask.',
    hooks: [
      'Every reanimation the doctor has logged sits within a stone\'s throw of palace bedrock.',
      'The east-bank counting houses are quietly moving money out of the Crown.',
      'A sigil - a sunken crown - keeps appearing on doors that did not have it yesterday.',
    ],
  },
  {
    name: 'The Low Tide',
    atmosphere:
      'A west-bank tavern, low-ceilinged and warm, twenty years under Maret. A bar the full length of the back wall and a back room reached after dark by a knock. The only place in Varenthis where people tell the truth by accident.',
    sensoryHook: 'River water, woodsmoke, and something cooking better than it has any right to.',
    danger: 'What you say between the second and third drink.',
    discovery: "Maret's read on anyone in the city, and the dismissal ledger behind the bar.",
    person: 'Maret.',
    hooks: [
      'A dismissed palace cook drinks here nightly and will not say why he was let go.',
      'The back room is hosting a meeting that three factions each think is theirs.',
      'Someone is paying Maret to forget a name. She has not decided yet.',
    ],
  },
  {
    name: 'The Cathedral of the Bone-Door',
    atmosphere:
      'On the south edge of the palace island, a cathedral whose great door is worked in bone. Incense over something colder. The clergy keep the rite of the dead - and have kept one death very quiet.',
    sensoryHook: 'Cold coming up through the floor; the smell of myrrh failing to cover salt and decay.',
    danger: 'The bedrock beneath the nave is where the Bleed is strongest.',
    discovery: 'A burial with no body, dated three years ago, kept on the books as "deferred."',
    person: 'A chapter-house brother who taught the prince and cannot meet his eye.',
    hooks: [
      'The deferred burial names the king.',
      'Someone descends below the nave each night and does not come back up the same way.',
      'The bone-door was sealed, then quietly reopened.',
    ],
  },
  {
    name: 'The Royal Palace',
    atmosphere:
      'A court running on three years of inertia. Decrees still issue, the household still bows, audiences are still "rescheduled." The handwriting on the orders changed once and never changed back.',
    sensoryHook: 'Too-fresh flowers, too-quiet corridors, a throne room that is always being "prepared."',
    danger: 'The Triumvirate - three men who will end anyone who asks the wrong question.',
    discovery: 'The king has not been seen in person by anyone outside three men since the handwriting changed.',
    person: 'A chancellor who answers every question with another appointment.',
    hooks: [
      'An audience is finally granted - and that is the trap.',
      'The prince can get the party in where the Watch cannot.',
      'Two of the three conspirators no longer trust the third.',
    ],
  },
  {
    name: 'The Sub-Level Chambers',
    atmosphere:
      'Beneath the palace, cut into the island bedrock, where the lie is physically kept. The descent the whole investigation has been pointing at. The air does not move and the cold has weight.',
    sensoryHook: 'Lamplight that will not throw far; a dripping with a deliberate, patient rhythm.',
    danger: 'What stands at the centre of the chambers, and what it once was.',
    discovery: 'The truth of the dead king, and the man who has kept him standing.',
    person: 'Valdis Orek, waiting, with a letter already written.',
    hooks: [
      'Ending the ritual and ending the king may be the same act.',
      'Orek will help - if the players promise him a specific death.',
      'The chambers were built for this. Someone planned the lie before the king ever died.',
    ],
  },
]

export const RUMOR_SETS = [
  {
    topic: "the king's long illness",
    rumors: [
      { rumor: 'The king has not been seen at a window in three years. They say the light hurts his eyes now.', source: 'a palace lamplighter', truth: 'True that he is unseen. He is dead, not ill.' },
      { rumor: 'A struck-off doctor swears the dead are rising near the palace, and was dismissed for saying so.', source: 'a west-bank fishwife', truth: 'True. Dr. Fenn has the pattern documented.' },
      { rumor: 'The prince and his father had a falling-out; that is why the boy looks so grim.', source: 'a kindly merchant', truth: 'False. Edren is grieving a death he is forbidden to name.' },
      { rumor: 'The decrees still come, so the king still rules. Simple as that.', source: 'a loyal clerk of the rolls', truth: 'Partly true - the decrees come, but the hand that signs them changed.' },
      { rumor: 'The chancellor reschedules every audience. Nobody has stood before the throne in a year.', source: 'a slighted petitioner', truth: 'True, and deliberate.' },
      { rumor: 'It is plague. They are keeping it quiet to stop a panic.', source: 'an anxious tradesman', truth: 'False, though the Crown is happy to let it be believed.' },
    ],
  },
  {
    topic: 'the Sunken Crown sigil',
    rumors: [
      { rumor: 'A mark - a crown going under water - is turning up chalked on doors across the city.', source: 'a night-watchman', truth: 'True. A movement is marking those who suspect the truth.' },
      { rumor: 'It is a thieves\' cant. A sign for an easy house.', source: 'a nervous shopkeeper', truth: 'False. It is political, not criminal.' },
      { rumor: 'Whoever wears the sigil knows the king is dead, and wants the city to know it too.', source: 'a pamphlet passed hand to hand', truth: 'True.' },
      { rumor: 'The Watch is painting them itself, to flush out malcontents.', source: 'a tavern cynic', truth: 'False, though Vasker wishes he had thought of it.' },
      { rumor: 'The first sigil appeared on the bone-door of the cathedral.', source: 'a chapter-house servant', truth: 'True - and it was scrubbed off by morning.' },
    ],
  },
]

export const HANDOUTS = [
  {
    type: 'letter',
    title: 'The Sealed Letter — found on a dead man, sealed in green wax',
    body: `To the friend who will read this and no other -

I cannot put my name to it, and you will see why before the end. There is a sickness in this city that does not come from the river. The dead do not stay dead within a stone's throw of the palace island, and the men who should answer for it are the men who profit.

Take this to an officer you would trust with your own grave. Ask them one question and watch the face, not the answer: when did you last see the king?

The seal on this letter is not mine by birth. Remember it. You will see its wings and its half-drowned crown again, on better paper, in a worse hand.

Burn this. You will not.`,
  },
  {
    type: 'notice',
    title: 'The Broadside — "THE CITY MUST KNOW", nailed up overnight',
    body: `THE CITY MUST KNOW

That the throne of Varenthis has sat three years EMPTY of the living.
That three men have spoken with a dead king's voice and signed with a dead king's hand:
the CHANCELLOR, the OFFICER, and the FRIEND ACROSS THE WATER.
That the dead rise where the Crown buries its secrets, and the Crown calls it plague.

Ask for the king. Ask to your face. Count the days they make you wait.

Printed by no one. Read by everyone.`,
  },
  {
    type: 'journal',
    title: "Fenn's Clinical Notes — three subjects, in a hollowed medical text",
    body: `Subject the first. Dockhand, drowned. Recovered forty paces from the King's Bridge. Movement returned at the eleventh hour after death. Distance to palace bedrock: short.

Subject the second. Almswoman, age unknown. Died in her sleep on the island itself. Returned within the hour. Distance: none.

Subject the third. Carter, east bank, died beyond the merchant quarter. Did NOT return. Distance: far.

The conclusion writes itself and I will not write it here. The dead rise near the rock the palace stands on. Whatever sleeps under that island does not sleep alone, and the Crown knows the address.`,
  },
  {
    type: 'fragment',
    title: 'A sigil-card, pressed into a stranger\'s hand',
    body: `[a crown, sinking, water closing over the topmost point]

You have asked the question. That is why you have the card.
Come to the Low Tide. Knock after dark. Say you came about the tide.
Tell no officer. Two of them are honest and you will not know which.`,
  },
]
