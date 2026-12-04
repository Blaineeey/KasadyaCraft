import type { WikiPage } from '@/lib/content'
import { clearPoints, DELVE_REWARDS, DELVE_RULES, DELVES, DELVES_CHECKED, keyChanceText, livesFor, vaultText } from './delve-facts'

/*
 * Sources (read-only, 2026-12-04): KasadyaDelves 1.6.1, resources/script-C.json (id rootbound, the live copy):
 * name, difficulty Hard, recommended_gear, floors[].name/subtitle/idea, step text (boss bar), omens (7, in-game text), tips, codex.
 * - config.yml time-limit-by-dungeon rootbound 3900 s; balance.json wardens (health by party size, hit cap 35 % of a player's health).
 * - boss/MechBoss (Ergeox): plate locks at 75/50/25 %, coolant vents (18 s of work), floor telegraphs every 9 s (slag rings, furnace
 *   lane), troops every 40 s, rest + heal 5 % / 20 s when the crater is empty, carried to the vault 3 s after the kill.
 * - rewards.yml / loot.yml key C and the dungeon drops of a paid clear (clear-drops C), via ./delve-facts.ts and the drops page.
 * - The in-game Dungeon Codex page (DeluxeMenus Dungeon-Codex-Rootbound) says the same things: keep them in step.
 * No exact puzzle solutions here: only what the floor idea, the boss bar and the in-game hints already say.
 */
const D = DELVES.rootbound

const WARDENS: [string, number, string, number, number, string][] = [
  ['The Necromancer', 1, '[Mossfall Ruins](/wiki/mossfall-ruins)', 460, 1472, 'Raises bone guards around him. Kill them fast.'],
  ['Argos, the stone giant', 2, '[Mossfall Ruins](/wiki/mossfall-ruins)', 560, 1792, 'Slams and stone waves. Keep your distance.'],
  ['Draedon', 3, '[Lab of Horrors](/wiki/dungeon)', 600, 1920, 'Below half health only slain **Lost Souls** hurt him. Keep moving in his rain of pain.'],
  ['The Reaper', 4, '[Mossfall Ruins](/wiki/mossfall-ruins)', 620, 1984, 'Hits hard. Watch his swings.'],
  ['Tiberius, the Undying', 5, '[Gloomhold Keep](/wiki/gloomhold-keep)', 640, 2048, 'The regent of the keep, back once more.'],
]
const ERGEOX = [1150, 2415, 3565, 4600, 5520]
const n = (x: number) => x.toLocaleString('en-US')

export const rootboundFoundry: WikiPage = {
  slug: D.slug,
  title: D.name,
  summary: `The ${D.difficulty} delve: five floors, five wardens from our other dungeons, then the old mech Ergeox. Floor by floor, with gear, omens and rewards.`,
  icon: 'spawner',
  category: 'dungeon',
  order: 5,
  updated: DELVES_CHECKED,
  keywords: [
    'rootbound',
    'rootbound foundry',
    'the rootbound foundry',
    'foundry',
    'hard dungeon',
    'ergeox',
    'old foundry mech',
    'mech',
    'warden',
    'wardens',
    'coolant vent',
    'plate lock',
    'necromancer',
    'argos',
    'draedon',
    'reaper',
    'tiberius',
    'lost souls',
    'foundry cleaver',
    'rootwarden plate',
    'mechbreaker bow',
    'mech heart',
    '/dungeon solo rootbound',
  ],
  related: ['delves', 'gloomhold-keep', 'dungeon-items', 'commands'],
  body: [
    {
      type: 'p',
      text: 'Long ago the foundry fell into a crater, and the roots took what was left. Something still sleeps below: Ergeox, the Old Foundry Mech. Five wardens from our other dungeons stand in the way, one on every floor. This is our hardest dungeon. Bring your best gear and your best friends.',
    },
    {
      type: 'table',
      caption: 'Quick facts',
      head: ['What', 'Details'],
      rows: [
        ['Difficulty', `${D.difficulty}, our hardest dungeon`],
        ['Players', `1 to ${DELVE_RULES.maxPlayers}. Lives: ${livesFor(1)} alone, ${livesFor(5)} for five.`],
        ['Recommended gear', `${D.gear}.`],
        ['Time limit', `${D.timeLimitMinutes} minutes (par: ${D.par.solo} alone, ${D.par.party} together)`],
        ['The twist', 'A warden on every floor: four bosses from Mossfall Ruins, the Lab of Horrors and Gloomhold Keep'],
        ['Boss', `${D.boss}. Its plates lock three times.`],
        ['Start', '`/dungeon solo rootbound`, or pick it in `/dungeon`'],
      ],
    },
    {
      type: 'p',
      text: 'How to start, shared lives, chests and the rules inside are the same in both delves: see [Delves](/wiki/delves). The in-game codex has a page too: `/codex`, then The Rootbound Foundry.',
    },
    { type: 'h2', text: 'Harder than Gloomhold Keep' },
    {
      type: 'list',
      items: [
        'Stones and valves forgive two mistakes. The third wakes guards. The valves change their order every run.',
        'Hearts must all break within a few seconds of each other, or they grow back. Split up, then strike at once.',
        'Whoever carries the flame or the relic cannot fight. Waves come when it is lifted, so the others guard the carrier.',
        'A plate keeps your echo for 14 seconds, so even a small party can hold three or four plates at once.',
        'The troops are the skeleton pack of Gloomhold Keep with Hard numbers: more health, harder hits, a little faster.',
      ],
    },
    { type: 'h2', text: 'Floor by floor' },
    {
      type: 'p',
      text: 'The boss bar shows your goal, the glowing floor shows the way, and `/dungeon guide` helps when you are lost. Each floor ends at a checkpoint: after a death the party comes back there.',
    },
    { type: 'h3', text: 'Floor 1: The Rootway' },
    { type: 'p', text: '**Wake the old roads.** Roots hold the foundry shut. Answer the stones, hold the mound, burn the way through.' },
    {
      type: 'list',
      items: [
        'Follow the roots into the plaza.',
        'Repeat the five root stones.',
        'Hold the Root Mound for 45 seconds.',
        'Defeat the Necromancer.',
        'Light the three road braziers.',
        'Optional: break the bone cache (two elite guards).',
      ],
    },
    { type: 'h3', text: 'Floor 2: The Altar Grove' },
    { type: 'p', text: '**Carry the flame home.** A giant guards the violet hall. Bring the lantern bearer to the altar, break its hearts and carry its flame back.' },
    {
      type: 'list',
      items: [
        'Clear the Violet Hall.',
        'Defeat Argos, the stone giant.',
        'Bring the lantern bearer north.',
        'Break the three altar hearts at once (within 25 seconds).',
        'Carry the altar flame back to the hall.',
        'Optional: answer the fan terrace (four stones).',
      ],
    },
    { type: 'h3', text: 'Floor 3: The Iron Chapel' },
    { type: 'p', text: '**Turn the old valves.** The chapel still runs on steam. Cross the bridge, turn the valves in their order, hold the choir and face the doctor.' },
    {
      type: 'list',
      items: [
        'Cross the Bridge of Teeth.',
        'Turn the four gallery valves in order.',
        'Hold the Sunken Choir for 40 seconds.',
        'Defeat Draedon in the chapel.',
        'Hold the three chapel plates at once.',
        'Optional: clear the undercroft (a reaver and a bulwark).',
      ],
    },
    { type: 'h3', text: 'Floor 4: The Pilgrim Road' },
    { type: 'p', text: '**Walk the last mile.** The road to the crater. Guide the bearer down the stair, find the pilgrim keys, carry the relic west and pass the Reaper.' },
    {
      type: 'list',
      items: ['Guide the bearer down the Long Stair.', 'Find the three pilgrim keys in chests.', 'Carry the relic along the road.', 'Defeat the Reaper.', 'Gather on the Crater Stair.'],
    },
    { type: 'h3', text: 'Floor 5: The Crater' },
    { type: 'p', text: '**Wake the mech.** The foundry fell into the crater long ago. Light its four fires, beat the undying king and wake what sleeps below.' },
    {
      type: 'list',
      items: ['Light the four crater fires.', 'Defeat Tiberius, the Undying.', 'Break the four root hearts (within 30 seconds).', 'Wake the mech on the four cradle plates.', 'Beat Ergeox.'],
    },
    { type: 'h2', text: 'The wardens' },
    {
      type: 'p',
      text: 'Each warden is the real boss from its own dungeon, with its model, skills and helpers. When a warden falls, its helpers vanish with it. Every hit on you is capped at 35% of your health.',
    },
    {
      type: 'table',
      caption: 'Health grows with the party',
      head: ['Warden', 'Floor', 'From', 'Health (1 player / 5)', 'Watch out for'],
      rows: WARDENS.map(([name, floor, from, h1, h5, tip]) => [`**${name}**`, String(floor), from, `${n(h1)} / ${n(h5)}`, tip]),
    },
    { type: 'h2', text: `Boss: ${D.boss}` },
    {
      type: 'p',
      text: 'Ergeox wakes on the crater floor once the four cradle plates are held. It fights with combos and melee strikes, ground slams, rising flames, a flame machine, a triple shot and a sun shelter. The boss bar tells you what to do next.',
    },
    {
      type: 'list',
      items: [
        '**Plate locks.** At 75%, 50% and 25% health its plates lock and it takes no damage. Stand on the coolant vents of the crater for 18 seconds to open them. Troops come in meanwhile.',
        '**Glowing floor.** Every 9 seconds slag rings and a furnace lane glow orange. Leave the glowing floor. Up on a terrace the slag cannot reach you.',
        '**Troops** come every 40 seconds: an axe guard and a marksman.',
        '**Do not leave it alone.** If nobody is left in the crater, the mech rests and heals until a player is back.',
        'When it falls, the foundry carries you up to the vault: 3 chests, open for 3 minutes. The exit pad ends the run.',
      ],
    },
    {
      type: 'table',
      caption: 'Ergeox health by party size',
      head: ['Players', '1', '2', '3', '4', '5'],
      rows: [['Health', ...ERGEOX.map(n)]],
    },
    { type: 'h2', text: 'Omens' },
    {
      type: 'table',
      caption: 'One per run',
      head: ['Omen', 'What it does', 'Kind'],
      rows: [
        ['Spare Gear', 'One more life for the party.', 'Good'],
        ['Steady Hands', 'You walk faster while you carry.', 'Good'],
        ['Quick Tinder', 'Braziers catch fire 25% faster.', 'Good'],
        ['Deep Cache', 'One more chest on the way.', 'Good'],
        ['Hardened Bones', 'Troops have 15% more health.', 'Bad'],
        ['Restless Dead', 'Troops move 10% faster.', 'Bad'],
        ['Short Memory', 'Echoes fade after 10 seconds, but plates lock in sooner.', 'Bad'],
      ],
    },
    { type: 'h2', text: 'Rewards' },
    {
      type: 'table',
      caption: 'Per player, for a paid clear',
      head: ['Reward', 'Details'],
      rows: [
        ['Points', `${D.points} at rank B (S ${clearPoints(D.points, 'S')}, A ${clearPoints(D.points, 'A')}, C ${clearPoints(D.points, 'C')}), plus ${DELVE_REWARDS.firstOfDay} for your first clear of the day`],
        ['First clear ever', `${D.firstClear.points} points, ${D.firstClear.keys} and **${D.firstClear.trophy}** (${D.firstClear.trophyItem})`],
        ['Vault', vaultText(D)],
        ['Dungeon drops', '3 to 5 Silver Dungeon Coins, a 45% chance of 1 or 2 Gold Dungeon Coins and a 20% chance of **Regent’s Crest**. See [Dungeon items](/wiki/dungeon-items).'],
        ['Crate key', `${keyChanceText(D)}. At most one key per clear.`],
        ['Special gear', `${D.specialChance}% chance: ${D.special.map((s) => `**${s.name}** (${s.item})`).join('; ')}`],
        ['Chests', `${D.chestsPerFloor.slice(0, 4).join(', ')} on floors 1 to 4, plus a secret chest, one more for each optional room and ${D.mimicPercent}% mimics. Rare rolls can give an enchanted book: ${D.books}.`],
      ],
    },
    {
      type: 'p',
      text: `You get ${DELVE_REWARDS.paidClearsPerDay} paid clears a day, both delves together. Trade the coins and the crest at the Dungeon Merchant (\`/warp dungeon\`). Ranks, the vault and who gets paid are explained on [Delves](/wiki/delves#rewards).`,
    },
    { type: 'h2', text: 'Tips' },
    {
      type: 'list',
      items: [
        'Five wardens stand between you and the mech. Each one fights with its own tricks.',
        'Kill a warden and its helpers vanish with it.',
        'Runes and valves forgive two mistakes. The third wakes guards.',
        'Hearts must break close together. Split up, then strike at once.',
        'The carrier cannot fight. Walk beside them, not ahead.',
        'Ergeox locks its plates at 75, 50 and 25%. Stand on the coolant vents to open them.',
        'Orange floor means leave it. Up on a terrace, the slag cannot reach you.',
        'Lost? Type `/dungeon guide`, or follow the glowing floor.',
      ],
    },
  ],
}
