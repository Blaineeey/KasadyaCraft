import type { WikiPage } from '@/lib/content'
import { eggOdds } from '@/content/facts'
import { clearPoints, DELVE_REWARDS, DELVE_RULES, DELVES, DELVES_CHECKED, FOUNDRY_LOOT as F, keyChanceText, livesFor, vaultText } from './delve-facts'

/*
 * Sources (read-only, 2026-12-05): KasadyaDelves 1.7.0, resources/script-C.json (id rootbound), made by scriptC/build_script.py:
 * name, difficulty Hard, recommended_gear, floors[].name/subtitle/idea, step text (boss bar and sidebar), npc steps (name, waves, xp),
 * escort steps (bearer, roots, save_at), omens (5, in-game text), tips, codex.
 * - 1.7.0 (owner 2026-12-05): no more stones, valves, hearts, plates or carrying. People ask for help (npc: talk, beat their waves, go back:
 *   healed, XP and a chest that takes the place of a normal one), two escorts with health (only roots hurt them: a root grabs the bearer
 *   with each wave and drains a full health bar in 60 s until a player breaks it; at 0 the party goes back to the last of two save points),
 *   more troops, gates as high as their doorways. objective/NpcObjective.java, objective/EscortObjective.java.
 * - config.yml time-limit-by-dungeon rootbound 3900 s; balance.json wardens (health by party size, hit cap 35 % of a player's health).
 * - boss/MechBoss (Ergeox): plate locks at 75/50/25 %, coolant vents (18 s of work), floor telegraphs every 9 s (slag rings, furnace
 *   lane), troops every 40 s, rest + heal 5 % / 20 s when the crater is empty, carried to the vault 3 s after the kill. It wakes when
 *   the whole party gathers at its cradle (F5_S4, reach, who all).
 * - 1.8.0 (owner 2026-12-05): troops hunt the nearest player across their floor (script "hunt": true, mob/KasadyaMobs hunt mode, far ones
 *   jump closer), clear and npc steps bring 50% more troops but need only the planned kills (params.extra, the sidebar says "x/y slain",
 *   the rest stay), every wave of the crater and Tiberius on the crater floor in the middle, a chest from every warden (reward: chest,
 *   loot.yml odds.warden), XP and dungeon-item drops for kills (mob-xp.C, mob-drops.C), only dungeon items in chests and vault, a Pet Egg
 *   every paid clear (pet-egg.C). Numbers in FOUNDRY_LOOT (./delve-facts.ts).
 * - 1.12.1 (owner 2026-12-16 "just spawn the amount of mobs that needs to be killed"): params.extra 0 on every step, so clear and npc steps
 *   bring only the planned troops (party-size scaling unchanged), all of them have to die, nothing stays behind; the sidebar says "x left".
 * - 1.11.0 (owner 2026-12-12 "have those walls in ... rootbound"): room doors = step "open" boxes in script-C.json (scriptC/build_script.py
 *   ROOM_DOORS, checked by scriptC/check_doors.py): F1_S2 Root Mound, F1_S3 Necromancer, F4_S1 Hesk escort, F4_S2 Pilgrim Road, F4_S3 Reaper.
 *   None on F2/F3/F5 (optional rooms or open pits). 12 copies (slots-per-map 12).
 * - rewards.yml / loot.yml key C and the dungeon drops of a paid clear (clear-drops C), via ./delve-facts.ts and the drops page.
 * - The in-game Dungeon Codex page (DeluxeMenus Dungeon-Codex-Rootbound, made by DungeonTrader/build_dungeon_trader.py) says the same
 *   things: keep them in step.
 * - Dungeon loot rework (owner 2026-12-28, the item map src/content/item-map.ts): Gloomhold Keep is gone (Tiberius stays the floor 5 warden);
 *   new drops Rootbound Sprig and Foundry Core, enchantment books and AE items in the vault, Magic and Mystery Dust from kills
 *   (FOUNDRY_LOOT); the special gear roll gives the Forgeroot / Twinforge Recipe Scrolls or the Rootforged Armor Pattern.
 */
const D = DELVES.rootbound

const WARDENS: [string, number, string, number, number, string][] = [
  ['The Necromancer', 1, '[Mossfall Ruins](/wiki/mossfall-ruins)', 460, 1472, 'Raises bone guards around him. Kill them fast.'],
  ['Argos, the stone giant', 2, '[Mossfall Ruins](/wiki/mossfall-ruins)', 560, 1792, 'Slams and stone waves. Keep your distance.'],
  ['Draedon', 3, '[Lab of Horrors](/wiki/dungeon)', 600, 1920, 'Below half health he calls **Lost Souls**; each one slain hits him hard. Keep moving in his rain of pain.'],
  ['The Reaper', 4, '[Mossfall Ruins](/wiki/mossfall-ruins)', 620, 1984, 'Hits hard. Watch his swings.'],
  ['Tiberius, the Undying', 5, 'The old Gloomhold Keep', 640, 2048, 'The regent of the old keep, back once more.'],
]
const ERGEOX = [1150, 2415, 3565, 4600, 5520]
const n = (x: number) => x.toLocaleString('en-US')

export const rootboundFoundry: WikiPage = {
  slug: D.slug,
  title: D.name,
  summary: `The ${D.difficulty} delve: five floors of fights, people who ask for help, two escorts and five wardens from our other dungeons, then the old mech Ergeox. Only dungeon items as loot, Recipe Scrolls for its own weapons and armor, and a Pet Egg every paid clear. Floor by floor, with gear, omens and rewards.`,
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
    'quest',
    'npc',
    'old wick',
    'escort',
    'bram',
    'hesk',
    'root',
    'rooted',
    'save point',
    'coolant vent',
    'plate lock',
    'necromancer',
    'argos',
    'draedon',
    'reaper',
    'tiberius',
    'lost souls',
    'rootbound sprig',
    'foundry core',
    'forgeroot',
    'twinforge',
    'rootforged',
    'recipe scroll',
    'armor pattern',
    'mech heart',
    'pet egg',
    'warden chest',
    'dungeon coins',
    'key fragment',
    'xp',
    '/dungeon solo rootbound',
  ],
  related: ['delves', 'endless-tower', 'dungeon-merchant', 'commands'],
  body: [
    {
      type: 'p',
      text: 'Long ago the foundry fell into a crater, and the roots took what was left. Its people still live down here, and they need your sword. Something sleeps below: Ergeox, the Old Foundry Mech. Five wardens from our other dungeons stand in the way, one on every floor. This is our hardest dungeon. Bring your best gear and your best friends.',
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
        ['The twist', 'A warden on every floor: bosses from Mossfall Ruins, the Lab of Horrors and the old Gloomhold Keep. And people who ask for help.'],
        ['Boss', `${D.boss}. Its plates lock three times.`],
        [
          'Loot',
          'Only dungeon items: coins, Key Fragments, Undeciphered Books, Raw Hextech, Rootbound Sprigs and Foundry Cores, enchantment books, scrolls and dust, and Recipe Scrolls for the Forgeroot and Twinforge and the Rootforged Armor Pattern. XP and drops from every kill, and a Pet Egg every paid clear.',
        ],
        ['Start', 'At the Dungeon Master at spawn (`/dungeon` takes you there): click the NPC and pick it, or type `/dungeon solo rootbound`'],
      ],
    },
    {
      type: 'p',
      text: 'How to start, shared lives, chests, the sidebar and the rules inside: see [Delves](/wiki/delves). The in-game codex has a page too: `/codex`, then The Rootbound Foundry.',
    },
    { type: 'h2', text: 'How the foundry plays' },
    {
      type: 'p',
      text: 'The Rootbound Foundry is about fighting. No riddles: every step is a fight, someone to help, an escort or a warden.',
    },
    {
      type: 'list',
      items: [
        '**People who need help.** Someone with a **!** over the head asks for help. Walk up to them (or right-click them), beat the waves they name, then go back to them (now a **?**). They heal you, give you XP, and a chest appears.',
        '**Escorts.** Bram and Hesk walk with you while you stay close, and they have health. Monsters gather around them but cannot hurt them. When the dead come, a **root** grabs the one you escort: everybody in the run is told, and the arrow points to the root. The root drains their health, a full bar in about a minute, until you break it (hit it, or tap it on Bedrock). Fight the wave and break the root at the same time.',
        '**Save points.** Each escort has two save points on the way. If the health reaches 0, the party goes back to the last one: the monsters vanish, the one you escort stands up with full health, and the waves after that point come again.',
        '**More troops.** The skeleton pack of the old Gloomhold Keep with Hard numbers: more health, harder hits, a little faster, and more of them in every wave.',
        '**They hunt you.** Troops know where you are on their whole floor and come for the nearest player, however far. One that falls far behind jumps closer. No more running after them.',
        '**Only what has to die.** When a step asks you to beat waves, only the troops of the goal come, no extras on top. The sidebar shows how many are left, and the step ends when the last one falls.',
        '**Shut gates.** The gate to the next floor closes the whole doorway, up to the top, until the floor is done.',
        '**Room doors.** On floors 1 and 4 the way on stays shut until that room is won: a door opens when the Root Mound is purged and when the Necromancer falls, and on floor 4 after the escort of Hesk, after his road is cleared and after the Reaper. Optional rooms stay open all the time.',
      ],
    },
    { type: 'h2', text: 'Floor by floor' },
    {
      type: 'p',
      text: 'The sidebar and the boss bar show your goal, the glowing floor shows the way, and `/dungeon guide` helps when you are lost. Each floor ends at a checkpoint: after a death the party comes back there.',
    },
    { type: 'h3', text: 'Floor 1: The Rootway' },
    {
      type: 'p',
      text: '**Answer the call.** The root keepers still live down here. Help them clear the old roads, beat the Necromancer and open the way to the grove.',
    },
    {
      type: 'list',
      items: [
        'Help Old Wick clear the plaza (2 waves). He gives 100 XP.',
        'Purge the Root Mound (3 waves).',
        'Defeat the Necromancer.',
        'Help Mira the Smith clear the east hall (2 waves, 120 XP).',
        'Optional: break the bone cache.',
      ],
    },
    { type: 'h3', text: 'Floor 2: The Altar Grove' },
    {
      type: 'p',
      text: '**Bring the bearer home.** A giant guards the violet hall. Beat him, bring the lantern bearer safely to the altar and help its keeper.',
    },
    {
      type: 'list',
      items: [
        'Clear the Violet Hall (3 waves).',
        'Defeat Argos, the stone giant.',
        'Escort Bram the Bearer to the altar. Roots grab him three times, and there are two save points on the way.',
        'Help Keeper Sela clear the altar grove (3 waves, 150 XP).',
        'Fight back through the North Way (2 waves).',
        'Optional: storm the fan terrace.',
      ],
    },
    { type: 'h3', text: 'Floor 3: The Iron Chapel' },
    {
      type: 'p',
      text: '**Silence the chapel.** The chapel still runs on steam and bones. Cross the bridge, help its engineer, purge the choir and face the doctor.',
    },
    {
      type: 'list',
      items: [
        'Cross the Bridge of Teeth (2 waves).',
        'Help Engineer Tamsin clear the gallery (2 waves, 200 XP).',
        'Purge the Sunken Choir (3 waves).',
        'Defeat Draedon in the chapel.',
        'Optional: clear the undercroft.',
      ],
    },
    { type: 'h3', text: 'Floor 4: The Pilgrim Road' },
    {
      type: 'p',
      text: '**Walk the last mile.** The road to the crater. Bring the old pilgrim down the stair alive, clear his road west, pass the Reaper and gather on the crater stair.',
    },
    {
      type: 'list',
      items: [
        'Escort Pilgrim Hesk down the Long Stair. Roots grab him three times, and there are two save points.',
        'Help Hesk clear the Pilgrim Road (2 waves, 250 XP).',
        'Defeat the Reaper.',
        'Clear the Crater Stair (2 waves).',
        'Gather on the Crater Stair.',
      ],
    },
    { type: 'h3', text: 'Floor 5: The Crater' },
    {
      type: 'p',
      text: '**Wake the mech.** The foundry fell into the crater long ago. Break its guards, beat the undying king, crush the furnace guard and wake what sleeps below. Every wave climbs out in the middle of the crater floor, and Tiberius waits there too.',
    },
    {
      type: 'list',
      items: [
        'Break the crater guard (3 waves).',
        'Defeat Tiberius, the Undying.',
        'Crush the furnace guard (2 waves).',
        'Gather at the mech cradle: Ergeox wakes.',
        'Beat Ergeox.',
      ],
    },
    { type: 'h2', text: 'The wardens' },
    {
      type: 'p',
      text: `Each warden is the real boss from its own dungeon, with its model, skills and helpers. When a warden falls, its helpers vanish with it and it leaves a **warden chest** right where it fell. The chest glows through walls until you have opened it (mostly uncommon loot: ${F.wardenOdds.uncommon}% uncommon, ${F.wardenOdds.common}% common, ${F.wardenOdds.rare}% rare for each item). Every hit on you is capped at 35% of your health.`,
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
      text: 'Ergeox wakes on the crater floor once the whole party gathers at its cradle. It fights with combos and melee strikes, ground slams, rising flames, a flame machine, a triple shot and a sun shelter. The boss bar tells you what to do next.',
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
        ['Deep Cache', 'One more chest on the way.', 'Good'],
        ['Hardened Bones', 'Troops have 15% more health.', 'Bad'],
        ['Restless Dead', 'Troops move 10% faster.', 'Bad'],
        ['Sharp Bones', 'Troops hit 10% harder.', 'Bad'],
      ],
    },
    { type: 'h2', text: 'Rewards' },
    {
      type: 'table',
      caption: 'Per player, for a paid clear',
      head: ['Reward', 'Details'],
      rows: [
        [
          'Points',
          `${D.points} at rank B (S ${clearPoints(D.points, 'S')}, A ${clearPoints(D.points, 'A')}, C ${clearPoints(D.points, 'C')}), plus ${DELVE_REWARDS.firstOfDay} for your first clear of the day`,
        ],
        [
          'First clear ever',
          `${D.firstClear.points} points, ${D.firstClear.keys} and {{${D.firstClear.trophyPicture}}} **${D.firstClear.trophy}** (${D.firstClear.trophyItem})`,
        ],
        ['Vault', vaultText(D)],
        ['Dungeon drops', `${F.clear}. See [Dungeon Merchant and drops](/wiki/dungeon-merchant).`],
        ['{{pet-egg}} Pet Egg', `One every paid clear: ${eggOdds(F.petEgg)}. Hatch it in \`/pets\` with **Hatch Eggs**.`],
        ['Crate key', `${keyChanceText(D)}. At most one key per clear.`],
        [
          'Special gear',
          `${D.specialChance}% chance of one of these: ${D.special.map((s) => `{{${s.picture}}} **${s.name}** (${s.item.charAt(0).toLowerCase()}${s.item.slice(1)})`).join('; ')}`,
        ],
        [
          'Chests',
          `${D.chestsPerFloor.slice(0, 4).join(', ')} on floors 1 to 4 (the chest of someone you helped is one of them), plus a secret chest, one more for each optional room, one from each of the five wardens and ${D.mimicPercent}% mimics. Only dungeon items, see below.`,
        ],
        [
          'Kills',
          `XP for everyone within ${F.xpRangeBlocks} blocks, dungeon items for the one who kills (see below). Ergeox gives ${n(F.bossXp)} XP to everyone alive in the run.`,
        ],
        ['Helping people', 'Healing and XP each time: 100, 120, 150, 200 and 250 XP from the five people you help.'],
      ],
    },
    {
      type: 'table',
      caption: 'What a foundry chest holds (each item)',
      head: ['Tier', 'Items'],
      rows: [
        ['Common', F.common],
        ['Uncommon', F.uncommon],
        ['Rare', F.rare],
        ['On top, every chest and mimic', F.onTop],
      ],
    },
    {
      type: 'table',
      caption: 'Kills: XP for everyone near, drops for the killer',
      head: ['Monster', 'XP', 'Drops (each line rolls on its own)'],
      rows: F.kills.map(([kind, xp, drops]) => [kind, String(xp), drops]),
    },
    {
      type: 'p',
      text: `You get ${DELVE_REWARDS.paidClearsPerDay} paid clears a day. Trade the coins and the crest at the Dungeon Merchant (\`/warp dungeon\`), and craft there with your Sprigs, Foundry Cores and Recipe Scrolls. Ranks, the vault and who gets paid are explained on [Delves](/wiki/delves#rewards).`,
    },
    { type: 'h2', text: 'Tips' },
    {
      type: 'list',
      items: [
        'People of the foundry ask for help. Help them: you are healed and get XP and a chest.',
        'Talk to someone with a ! over the head. A ? means: go back to them.',
        'Escorts have health, and roots grab them when the dead come. Break the root fast: at 0 health you go back to the last save point.',
        'Monsters gather around the one you escort but cannot hurt them. Only roots do, so fight beside them.',
        'Five wardens stand between you and the mech. Kill a warden and its helpers vanish, and it leaves a glowing chest where it fell.',
        'More troops come than a goal needs: slay the number shown, the rest stay for XP and dungeon drops.',
        'You do not have to chase troops: they come to you, wherever you stand on the floor.',
        'Ergeox locks its plates at 75, 50 and 25%. Stand on the coolant vents to open them.',
        'Orange floor means leave it. Up on a terrace, the slag cannot reach you.',
        'Lost? Type `/dungeon guide`, look at the sidebar, or follow the glowing floor.',
      ],
    },
  ],
}
