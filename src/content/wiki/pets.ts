import type { WikiPage } from '@/lib/content'
import { PET_EGG_CHANCE, PET_EGG_LINE } from '@/content/facts'

/*
 * Sources (read-only, live survival plugins/KasadyaPets/config.yml + /root/pets source, 2026-12-30):
 * - settings: max-pets 36, boost-change-cooldown 30 (first change free), spawner-mob-multiplier 0.25, damage-boost-pvp false
 * - leveling: XP to the next level = round(25 * level^1.5); off-focus-multiplier 0.25; xp per action mining 3 / ore, farming 1 / grown
 *   crop, fishing 8 / catch, damage 4 / hostile mob + 1 per 20 max health (max 200), exp 1 / XP point
 * - rarities (max level, boost multiplier, egg weight, treats on release): common 20 x1.0 60 1, uncommon 30 x1.25 25 2, rare 40 x1.5 10 4,
 *   epic 50 x1.8 4 8 (broadcast), legendary 60 x2.2 1 16 (broadcast)
 * - boosts: value = min(max, (base + per-level * (level - 1)) * rarity multiplier) (PetManager.boostValue):
 *   mining/farming/fishing base 2 + 0.35, exp base 3 + 0.45, damage base 1 + 0.14 (mobs only)
 * - ascend (PetManager.ascend): max level + another pet of the same rarity that is not active -> next rarity, level kept, XP 0
 * - treats: small 250 XP (mining 1/500, farming 1/700, fishing 1/60, fighting 1/300), medium 1000 (fishing 1/400, fighting 1/1500),
 *   large 5000
 * - 35 species enabled (Bakunawa, Piglet, Chick disabled). Eggs: see facts.ts (dungeon worlds only).
 * - 1.5.0 (2026-12-30): /pets rename <name> | reset for everyone (up to 16 characters).
 */

const RARITIES = [
  { name: 'Common', max: 20, mult: 1.0, odds: 60, treats: 1 },
  { name: 'Uncommon', max: 30, mult: 1.25, odds: 25, treats: 2 },
  { name: 'Rare', max: 40, mult: 1.5, odds: 10, treats: 4 },
  { name: 'Epic', max: 50, mult: 1.8, odds: 4, treats: 8 },
  { name: 'Legendary', max: 60, mult: 2.2, odds: 1, treats: 16 },
] as const

const BOOSTS = [
  { name: 'Mining', does: 'Chance for double ore drops', base: 2, per: 0.35, max: 100 },
  { name: 'Farming', does: 'Chance for double crop drops', base: 2, per: 0.35, max: 100 },
  { name: 'Fishing', does: 'Chance for an extra catch, and fish bite faster (half the boost)', base: 2, per: 0.35, max: 100 },
  { name: 'Experience', does: 'More experience from XP orbs', base: 3, per: 0.45, max: 300 },
  { name: 'Damage', does: 'More damage to mobs (not to players)', base: 1, per: 0.14, max: 100 },
] as const

const boost = (b: (typeof BOOSTS)[number], level: number, mult: number) =>
  `${(Math.round(Math.min(b.max, (b.base + b.per * (level - 1)) * mult) * 10) / 10).toString()}%`

const SPECIES: Record<string, string[]> = {
  Common: ['Apple', 'Corn', 'Nut', 'Mushroom', 'Slime', 'Frog', 'Mummy', 'Zombie', 'Rabbit'],
  Uncommon: ['Cat', 'Fox', 'Beetle', 'Candle', 'Pumpkin', 'Scarecrow', 'Raven', 'Leshy'],
  Rare: ['Clown', 'Statue', 'Pocket Frank', 'Pocket Ghost', 'Pocket Witch', 'Donut', 'Gummy Bear'],
  Epic: ['Candy Corn Crab', 'Cupcake Snake', 'Macarons', 'Creamie Cookie Boar', 'Fire', 'Penguin'],
  Legendary: ['Croissant Shark', 'Marshmallow', 'Shadow Guardian', 'Baby Phoenix', 'Star Whale'],
}
const SPECIES_COUNT = Object.values(SPECIES).flat().length

export const pets: WikiPage = {
  slug: 'pets',
  title: 'Pets',
  summary: `${SPECIES_COUNT} pets that follow you and boost mining, farming, fishing, experience or damage. Eggs drop only in the dungeons.`,
  icon: 'heart',
  category: 'features',
  order: 6.5,
  updated: '2026-12-30',
  keywords: ['/pets', '/pet', 'pet egg', 'hatch', 'pet treat', 'boost', 'ascend', 'release', 'rename', 'pet name', '/pets rename', 'companion'],
  related: ['delves', 'mossfall-ruins', 'endless-tower', 'commands'],
  body: [
    {
      type: 'p',
      text: 'A pet follows you around and gives you one **boost** of your choice. It levels up while you play, and the higher its level and rarity, the bigger the boost. Everything is in `/pets` (`/pet` works too), with one click or tap per action, on Bedrock and phones too.',
    },
    { type: 'h2', text: 'Getting a pet' },
    { type: 'p', text: PET_EGG_LINE },
    {
      type: 'table',
      caption: `Rarity of an egg from a dungeon mob (1 in ${PET_EGG_CHANCE} kills)`,
      head: ['Rarity', 'Chance', 'Max level', 'Boost strength'],
      rows: RARITIES.map((r) => [r.name, `${r.odds}%`, String(r.max), `x${r.mult}`]),
    },
    {
      type: 'p',
      text: 'An egg hatches into a random pet of its rarity. Epic and Legendary hatches are announced in chat. You can keep up to 36 pets.',
    },
    { type: 'h2', text: 'Boosts' },
    {
      type: 'p',
      text: 'Pick the boost right after hatching. You can change it later in the pet’s menu (`/pets boost`), once every 30 seconds. Only your **active** pet (the one following you) boosts you.',
    },
    {
      type: 'table',
      caption: 'Boost at level 1 and at max level for each rarity',
      head: ['Boost', 'What it does', 'Common Lv 1', 'Common Lv 20', 'Rare Lv 40', 'Epic Lv 50', 'Legendary Lv 60'],
      rows: BOOSTS.map((b) => [
        b.name,
        b.does,
        boost(b, 1, 1),
        boost(b, 20, 1),
        boost(b, 40, 1.5),
        boost(b, 50, 1.8),
        boost(b, 60, 2.2),
      ]),
    },
    { type: 'h2', text: 'Levels and treats' },
    {
      type: 'list',
      items: [
        'Your active pet gets XP from what you do: mining ores, harvesting fully grown crops, fishing, killing hostile mobs (bigger mobs give more) and picking up experience.',
        'It gets **full XP** from the activity that matches its boost and **25%** from everything else. Mobs from spawners give a quarter of the pet XP.',
        '**Pet Treats** give XP straight away: Small Pet Treat 250 XP, Pet Treat 1,000 XP, Large Pet Treat 5,000 XP. Small ones drop now and then while mining, farming, fishing and fighting, the normal ones while fishing and fighting. Feed one with `/pets feed` or click it.',
      ],
    },
    { type: 'h2', text: 'Ascend and release' },
    {
      type: 'list',
      items: [
        '**Ascend:** a pet at max level can move up to the next rarity. You give up another pet of the same rarity (not your active one). The pet keeps its level, and its boost gets stronger and can level further.',
        `**Release:** let a pet go and get Small Pet Treats back: ${RARITIES.map((r) => `${r.treats} for ${r.name}`).join(', ')}.`,
      ],
    },
    { type: 'h2', text: 'Pet names' },
    {
      type: 'p',
      text: 'Give your pet its own name: click **Rename** next to it in its menu, or type `/pets rename <name>` (up to 16 characters). The name shows above the pet and in the menus. `/pets rename reset` takes it off.',
    },
    { type: 'h2', text: `All ${SPECIES_COUNT} pets` },
    {
      type: 'table',
      head: ['Rarity', 'Pets'],
      rows: Object.entries(SPECIES).map(([r, list]) => [r, list.join(', ')]),
    },
    {
      type: 'commands',
      items: [
        { command: '/pets', description: 'Your pets: summon, boost, feed, rename, ascend or release. `/pet` works too.' },
        { command: '/pets hatch', description: 'Hatch the Pet Eggs you carry.' },
        { command: '/pets feed', description: 'Feed a Pet Treat to your active pet.' },
        { command: '/pets boost [pet]', description: 'Pick the boost of your active pet, or of the pet you name.' },
        { command: '/pets index', description: 'Every pet there is, and which ones you have found.' },
        { command: '/pets rename <name>', description: 'Name your pet. `/pets rename reset` takes the name off.' },
      ],
    },
  ],
}
