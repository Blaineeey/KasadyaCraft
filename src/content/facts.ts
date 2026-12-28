/**
 * Shared server facts for the wiki (src/content/wiki), the starter guides (src/content/guides)
 * and the wiki components. One list per fact, so a rebalance means one edit here.
 * Read-only check against the live Survival configs on FACTS_CHECKED
 * (<srv> = the Survival volume, see docs/SITE_PLAN.md section 9).
 *
 * Token amounts are NOT repeated here: they come from tokenSources in src/lib/store.ts (the store's
 * single source of truth), so /store, /wiki and /guides always agree.
 */
import { PLAYTIME_MENU, POINTS_PER_TOKEN } from '@/lib/store'

export const FACTS_CHECKED = '2026-11-25'

/** Money formatting: 0.4 -> "$0.40", 8 -> "$8", 5000 -> "$5,000". */
export function money(n: number): string {
  const whole = Number.isInteger(n)
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`
}

/**
 * Pet Eggs (KasadyaPets 1.2.0, plugins/KasadyaPets/config.yml eggs, owner's rule 2026-12-05): they drop ONLY from mobs
 * killed in the dungeon worlds (eggs.worlds: delves, mossfall, dungeons), 1 in eggs.chance.damage kills; mining/farming/fishing 0.
 * KasadyaPets 1.3.0 (2026-12-06): every /pets action is one click / tap (Bedrock + mobile): Hatch Eggs button, click a pet for its
 * options (summon, boost, feed, ascend, release), a click while holding an egg opens the hatch menu.
 */
export const PET_EGG_CHANCE = 250
/**
 * 2026-12-06 (KasadyaDelves 1.10.0, KasadyaDungeon 1.5.0; DungeonTrader EGG / EGG_HARD): one guaranteed egg every paid clear of every
 * dungeon and every Mossfall boss kill (helpers with 25%+ of the damage, and the top damage). Rarity -> % (weights add up to 100).
 */
export const BOSS_EGG = { common: 50, uncommon: 30, rare: 14, epic: 5, legendary: 1 } as const
export const BOSS_EGG_HARD = { common: 35, uncommon: 35, rare: 20, epic: 8, legendary: 2 } as const
/** "Common 50%, Uncommon 30%, Rare 14%, Epic 5%, Legendary 1%" */
export const eggOdds = (w: Record<string, number>) =>
  Object.entries(w)
    .map(([r, n]) => `${r[0].toUpperCase()}${r.slice(1)} ${n}%`)
    .join(', ')

export const PET_EGG_LINE = `Every mob you kill in a dungeon, bosses too, has a 1 in ${PET_EGG_CHANCE} chance to drop a **Pet Egg**. On top of that, **every paid clear of a dungeon and every Mossfall boss kill gives one egg for sure** (${eggOdds(BOSS_EGG)}; The Rootbound Foundry gives better odds). Dungeons are the only place eggs drop. To hatch one, open \`/pets\` and click **Hatch Eggs**, or click with the egg in your hand. Click a pet in \`/pets\` to summon it, pick its boost, feed it treats, ascend or release it. One tap does it all, on Bedrock and phones too.`

/** Plain count with thousands separators: 2000 -> "2,000". */
export const count = (n: number) => n.toLocaleString('en-US')

/** "a", "a and b", "a, b and c". */
export function joinAnd(parts: string[]): string {
  if (parts.length <= 2) return parts.join(' and ')
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
}

/** 1 -> "I", 28 -> "XXVIII". */
export function roman(n: number): string {
  const table: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ]
  let out = ''
  let rest = n
  for (const [value, letters] of table) {
    while (rest >= value) {
      out += letters
      rest -= value
    }
  }
  return out
}

/* ------------------------------------------------------------- server shop */

/**
 * <srv>/plugins/EconomyShopGUI/sections/*.yml `enable:` flags (re-read 2026-11-25 09:28).
 * A section with `enable: false` does not load at all: its items cannot be bought OR sold.
 * Z_EverythingElse (505 entries: raw ores, nuggets, netherite scrap, chests, torches, golden apples...)
 * is switched off. 2026-11-28: Redstone grew to 43 items (redstone dust, redstone block, lamps, plates, rails,
 * minecarts...) and a Food section (21 items, cooked food, golden apples) was added, all buy-only, so the live /shop
 * has 8 sections and 385 items. When the server team turns it
 * back on, flip `enabled` here and every page that checks `inShop` picks the items up again.
 */
export const SHOP_SECTIONS = [
  { id: 'Blocks', label: 'Blocks', enabled: true },
  { id: 'Farming', label: 'Farming', enabled: true },
  { id: 'Food', label: 'Food', enabled: true },
  { id: 'Foraging', label: 'Foraging', enabled: true },
  { id: 'Mobdrops', label: 'Mob Drops', enabled: true },
  { id: 'Ores', label: 'Ores', enabled: true },
  { id: 'Redstone', label: 'Redstone', enabled: true },
  { id: 'Tools', label: 'Tools', enabled: true },
  { id: 'Z_EverythingElse', label: 'Everything Else', enabled: false },
] as const

export type ShopSection = (typeof SHOP_SECTIONS)[number]['id']

/** Labels of the sections players can open right now, in the order of this list. */
export const LIVE_SHOP_SECTIONS: string[] = SHOP_SECTIONS.filter((s) => s.enabled).map((s) => s.label)

const sectionIsLive = (id: ShopSection): boolean => SHOP_SECTIONS.find((s) => s.id === id)?.enabled ?? false

interface PriceEntry {
  buy: number
  /** What the shop pays. null = the shop will not buy it (sell -1 in the config). */
  sell: number | null
  /** The shops/<section>.yml file the item is listed in. */
  section: ShopSection
  note?: string
}

/**
 * <srv>/plugins/EconomyShopGUI/shops/*.yml, buy / sell per item, re-read after the 2026-12-06 rebalance
 * (/root/econ/rebalance.py; owner: farming "wayy to cheap", cactus "feels right", mob drops "little bit good",
 * only farmable items sellable). Selling pays far less than buying (about 1/20 for most raw materials).
 * Raw iron, raw gold, netherite scrap and chests are only listed in Z_EverythingElse (golden apples are
 * buy-only in the Food section since 2026-11-28),
 * which is switched off (see SHOP_SECTIONS), so check `inShop` before quoting them to players.
 * Do NOT tell players to sell iron or gold raw while that section is off: the shop will not take them.
 * KasadyaSeasons can raise some sell prices by 50% for a season: these are the base prices.
 * 2026-12-10 ore rework (owner: "it makes no sense the cactus is 1 and iron is 1.5", /root/econ/r1210/rework.py): ores
 * priced by items per ore block and rarity next to cactus $1: coal 3, copper 1.5, iron 5, gold 6, redstone 1.2, lapis 1.5,
 * quartz 2, diamond 100 (raw ores, nuggets x1/9 and netherite scrap repriced too, but raw ores and scrap stay in the
 * switched-off section). Iron and gold nuggets and every spawner drop are now sellable from a section that is on.
 */
const SHOP = {
  Diamond: { buy: 2000, sell: 100, section: 'Ores' },
  'Gold Ingot': { buy: 50, sell: 6, section: 'Ores' },
  'Raw Gold': { buy: 76, sell: 9, section: 'Z_EverythingElse' },
  'Iron Ingot': { buy: 30, sell: 5, section: 'Ores' },
  'Raw Iron': { buy: 56, sell: 7, section: 'Z_EverythingElse' },
  Coal: { buy: 40, sell: 3, section: 'Ores' },
  'Copper Ingot': { buy: 20, sell: 1.5, section: 'Ores' },
  'Redstone Dust': { buy: 22, sell: 1.2, section: 'Redstone' },
  Quartz: { buy: 30, sell: 2, section: 'Ores' },
  'Lapis Lazuli': { buy: 40, sell: 1.5, section: 'Ores' },
  'Oak Log': { buy: 20, sell: 1, section: 'Foraging' },
  Cod: { buy: 20, sell: 1, section: 'Mobdrops' },
  Cactus: { buy: 20, sell: 1, section: 'Farming' },
  'Sugar Cane': { buy: 17, sell: 1, section: 'Farming' },
  Pumpkin: { buy: 20, sell: 1, section: 'Farming' },
  Wheat: { buy: 40, sell: 2, section: 'Farming' },
  Beetroot: { buy: 20, sell: 2, section: 'Farming' },
  Potato: { buy: 8, sell: 0.8, section: 'Farming' },
  Carrot: { buy: 8, sell: 0.8, section: 'Farming' },
  'Nether Wart': { buy: 6, sell: 1, section: 'Farming' },
  'Wheat Seeds': { buy: 2.6, sell: null, section: 'Farming', note: 'Seeds are not bought back' },
  'Rotten Flesh': { buy: 2.6, sell: 0.25, section: 'Mobdrops' },
  Bone: { buy: 3.4, sell: 0.35, section: 'Mobdrops' },
  String: { buy: 3.4, sell: 0.35, section: 'Mobdrops' },
  Gunpowder: { buy: 10, sell: 1, section: 'Mobdrops' },
  'Ender Pearl': { buy: 15, sell: 1, section: 'Mobdrops' },
  'Blaze Rod': { buy: 10, sell: 1.5, section: 'Mobdrops' },
  Cobblestone: { buy: 2.6, sell: 0.1, section: 'Blocks' },
  'Netherite Scrap': { buy: 320, sell: 150, section: 'Z_EverythingElse' },
  Emerald: { buy: 120, sell: null, section: 'Ores', note: 'Not on the sell list' },
  'Netherite Ingot': { buy: 1386, sell: null, section: 'Ores' },
  'Totem of Undying': { buy: 3500, sell: 20, section: 'Tools' },
  Glass: { buy: 8, sell: null, section: 'Blocks', note: 'Crafted' },
  Chest: { buy: 33, sell: null, section: 'Z_EverythingElse', note: 'Crafted' },
  'Golden Apple': { buy: 430, sell: null, section: 'Z_EverythingElse', note: 'Crafted' },
} satisfies Record<string, PriceEntry>

export type ShopItem = keyof typeof SHOP

export interface ShopPrice extends PriceEntry {
  item: ShopItem
  /** True when the item's section is switched on, so players can actually buy (and maybe sell) it today. */
  inShop: boolean
}

export function shopPrice(item: ShopItem): ShopPrice {
  const entry: PriceEntry = SHOP[item]
  return { item, ...entry, inShop: sectionIsLive(entry.section) }
}

export const shopPrices = (items: ShopItem[]): ShopPrice[] => items.map(shopPrice)

/* --------------------------------------------------------- playtime ladder */

export type CrateKey = 'Vote' | 'Resource' | 'Spawner'

export interface PlaytimeLevel {
  level: number
  /** Total time played (statistic_hours_played / statistic_days_played), not calendar time. */
  after: string
  money?: number
  key?: CrateKey
  tokens?: number
  points?: number
  xp?: number
}

/**
 * <srv>/plugins/DeluxeMenus/gui_menus/BASIC/Playtime.yml, LEVEL_N_CLAIM click_commands:
 * `eco give`, `crate key give`, `ft give` (Tokens), `points give`, `exp give` (experience points).
 * Money on L15, L16 and L19-L28 was scaled x0.3 by the economy fixer; L3, L8 and L27 swapped the old
 * TempFly reward for crate keys (gameplay fixer). Total: $467,200, 850 Tokens, 500 points.
 */
export const PLAYTIME_LADDER: PlaytimeLevel[] = [
  { level: 1, after: '1 hour', xp: 100 },
  { level: 2, after: '3 hours', money: 500 },
  { level: 3, after: '6 hours', money: 1000, key: 'Vote' },
  { level: 4, after: '10 hours', money: 1500 },
  { level: 5, after: '15 hours', tokens: 100, points: 500 },
  { level: 6, after: '24 hours', xp: 1000 },
  { level: 7, after: '30 hours', money: 4500 },
  { level: 8, after: '38 hours', money: 5500, key: 'Resource' },
  { level: 9, after: '2 days', money: 7000 },
  { level: 10, after: '3 days', money: 11000 },
  { level: 11, after: '4 days', tokens: 100 },
  { level: 12, after: '5 days', tokens: 150 },
  { level: 13, after: '6 days', xp: 5000 },
  { level: 14, after: '7 days', xp: 10000 },
  { level: 15, after: '8 days', money: 8700 },
  { level: 16, after: '9 days', money: 9600 },
  { level: 17, after: '10 days', tokens: 500 },
  { level: 18, after: '11 days', xp: 7500 },
  { level: 19, after: '12 days', money: 12900 },
  { level: 20, after: '2 weeks', money: 15000 },
  { level: 21, after: '3 weeks', money: 22500 },
  { level: 22, after: '4 weeks', money: 30000 },
  { level: 23, after: '5 weeks', money: 37500 },
  { level: 24, after: '6 weeks', money: 45000 },
  { level: 25, after: '7 weeks', money: 52500 },
  { level: 26, after: '8 weeks', money: 60000 },
  { level: 27, after: '9 weeks', money: 67500, key: 'Spawner' },
  { level: 28, after: '10 weeks', money: 75000 },
]

/** "$1,000 and 1 Vote crate key", "100 Tokens and 500 points", "5,000 XP". */
export function playtimeReward(l: PlaytimeLevel): string {
  const parts: string[] = []
  if (l.money) parts.push(money(l.money))
  if (l.key) parts.push(`1 ${l.key} crate key`)
  if (l.tokens) parts.push(`${count(l.tokens)} Tokens`)
  if (l.points) parts.push(`${count(l.points)} points`)
  if (l.xp) parts.push(`${count(l.xp)} XP`)
  return joinAnd(parts)
}

export const PLAYTIME_TOKENS = PLAYTIME_LADDER.reduce((sum, l) => sum + (l.tokens ?? 0), 0)
export const PLAYTIME_KEY_LEVELS = PLAYTIME_LADDER.filter((l) => l.key)
export const PLAYTIME_TOKEN_LEVELS = PLAYTIME_LADDER.filter((l) => l.tokens)

/* ------------------------------------------------------------ daily quests */

/**
 * <srv>/plugins/ODailyQuests since 2026-12-05 (owner request): global mode, quests_per_category.global 5, renewal at
 * midnight Asia/Manila; quests/global.yml = 24 MYTHIC_MOBS quests (written by /root/dq/gen_global.py), each counting
 * only in the dungeon worlds (required_worlds delves, mossfall, dungeons), reward EXP_POINTS. Every player draws their
 * own 5. synchronised_progression true: one kill counts for every quest it fits.
 * config.yml global_reward: eco give 1500, diamond_block 1 (the 25 Tokens are gone).
 * 2026-12-28 (dungeon loot rework): Gloomhold Keep is gone, so its skeleton quests name only the Rootbound Foundry (same skeleton pack,
 * Tiberius is its floor 5 warden). The Endless Tower world (tower) is not in required_worlds, so tower kills do not count.
 */
export const DAILY_QUESTS = {
  perDay: 5,
  pool: [
    { name: 'Reaver Hunt', task: 'Kill 25 Skeleton Reavers', where: 'The Rootbound Foundry', xp: 1500 },
    { name: 'Break the Breakers', task: 'Kill 8 Skeleton Breakers', where: 'The Rootbound Foundry', xp: 2000 },
    { name: 'Marksmen Down', task: 'Kill 12 Skeleton Marksmen', where: 'The Rootbound Foundry', xp: 1500 },
    { name: 'Deep Delver', task: 'Kill 40 skeleton troops', where: 'The Rootbound Foundry', xp: 2500 },
    { name: 'Regicide', task: 'Defeat Tiberius once', where: 'The Rootbound Foundry', xp: 3000 },
    { name: 'Scrap the Mech', task: 'Defeat Ergeox once', where: 'The Rootbound Foundry', xp: 4000 },
    { name: 'Lab Cleanup', task: 'Kill 15 Infected Scientists', where: 'The Lab of Horrors', xp: 1500 },
    { name: 'Half and Half', task: 'Kill 12 Half-Converted Researchers', where: 'The Lab of Horrors', xp: 1500 },
    { name: 'Rest in Pieces', task: 'Kill 20 Converted Undead', where: 'The Lab of Horrors', xp: 1500 },
    { name: 'Cage Breaker', task: 'Kill 10 Uncaged Subjects', where: 'The Lab of Horrors', xp: 1500 },
    { name: 'Hextech Meltdown', task: 'Kill 6 Confused Hextechnologists', where: 'The Lab of Horrors', xp: 2000 },
    { name: 'Horror Show', task: 'Kill 50 Lab of Horrors monsters', where: 'The Lab of Horrors', xp: 2500 },
    { name: 'Pull the Plug', task: 'Defeat Draedon once', where: 'The Lab of Horrors or the Rootbound Foundry', xp: 3000 },
    { name: 'Goblin Slayer', task: 'Kill 20 goblins', where: 'Mossfall Ruins', xp: 1500 },
    { name: 'Crawler Squasher', task: 'Kill 15 Ritual Crawlers', where: 'Mossfall Ruins', xp: 1500 },
    { name: 'Rattled Bones', task: 'Kill 15 skeleton soldiers', where: 'Mossfall Ruins', xp: 2000 },
    { name: 'Empty Armour', task: 'Kill 10 Possessed Armours', where: 'Mossfall Ruins (outer rings)', xp: 2500 },
    { name: 'Break the Ritual', task: 'Kill 10 cultists', where: 'Mossfall Ruins (outer rings)', xp: 2500 },
    { name: 'Bone Guard Duty', task: 'Kill 12 Skeleton Guards', where: 'Mossfall Ruins or the Rootbound Foundry', xp: 2000 },
    { name: 'Giant Slayer', task: 'Kill 3 giants', where: 'Mossfall Ruins (outer ring)', xp: 3000 },
    { name: 'Ruin Raider', task: 'Kill 40 Mossfall monsters', where: 'Mossfall Ruins', xp: 2500 },
    { name: 'Lords of the Ruins', task: 'Defeat a Mossfall boss once', where: 'Mossfall Ruins', xp: 3500 },
    { name: 'Boss Hunter', task: 'Defeat 2 dungeon bosses', where: 'Any dungeon', xp: 4000 },
    { name: 'Dungeon Crawler', task: 'Kill 75 dungeon monsters', where: 'Any dungeon', xp: 3000 },
  ],
  bonus: { money: 1500, item: 'a diamond block' },
} as const

/** XP range of one quest: 1,500 to 4,000. */
export const DAILY_QUEST_XP = {
  min: Math.min(...DAILY_QUESTS.pool.map((q) => q.xp)),
  max: Math.max(...DAILY_QUESTS.pool.map((q) => q.xp)),
}

/** "$1,500 and a diamond block" */
export const DAILY_QUEST_BONUS = joinAnd([money(DAILY_QUESTS.bonus.money), DAILY_QUESTS.bonus.item])

/** One line for guides: "5 dungeon quests a day, drawn at random from 24. ... Finish all 5 for $1,500 and a diamond block." */
export const DAILY_QUESTS_LINE = `${DAILY_QUESTS.perDay} dungeon quests a day, drawn at random from ${DAILY_QUESTS.pool.length}. Kill dungeon monsters and bosses for ${count(DAILY_QUEST_XP.min)} to ${count(DAILY_QUEST_XP.max)} XP a quest. Finish all ${DAILY_QUESTS.perDay} for ${DAILY_QUEST_BONUS}.`

/* ----------------------------------------------------------- /rewards menu */

/**
 * <srv>/plugins/DailyRewards/config.yml: daily-cooldown 24, weekly-cooldown 168, monthly-cooldown 720,
 * reward commands (crate key, give, playerpoints). The `tokens give` 10 / 50 / 150 lines were removed on 2026-12-05.
 */
export const DAILY_REWARDS = [
  { name: 'Daily', every: '24 hours', items: ['1 Resource crate key', '8 iron ingots', '2 gold ingots'] },
  { name: 'Weekly', every: '7 days', items: ['50 points', '2 diamonds', '1 emerald'] },
  {
    name: 'Monthly',
    every: '30 days',
    items: ['100 points', '16 diamonds', '64 iron ingots', '32 gold ingots'],
  },
] as const

export const dailyRewardText = (r: (typeof DAILY_REWARDS)[number]) => joinAnd([...r.items])

/* ------------------------------------------------------------------ Tokens */

/**
 * Every Token source (grep '(ft|tokens|flaretokens) give' over the plugins, re-checked 2026-12-05): the playtime
 * ladder (summed from PLAYTIME_LADDER above) and the point shop exchange (POINTS_PER_TOKEN in src/lib/store.ts).
 * /rewards and the daily quest bonus stopped paying Tokens on 2026-12-05.
 */
export const TOKEN_SOURCES = {
  playtime: PLAYTIME_TOKENS,
  pointsPerToken: POINTS_PER_TOKEN,
} as const

/**
 * "playtime levels in `/levels` (850 in total) and the point shop, `/pointshop` (25 points = 1 Token)".
 * /levels, not /playtime: EssentialsX keeps its own /playtime.
 */
export const TOKEN_SOURCES_TEXT = `playtime levels in \`${PLAYTIME_MENU}\` (${count(TOKEN_SOURCES.playtime)} in total) and the point shop, \`/pointshop\` (${TOKEN_SOURCES.pointsPerToken} points = 1 Token)`
