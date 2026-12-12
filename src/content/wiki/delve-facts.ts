import type { PixelIconName } from '@/components/ui/pixel-icons'
import type { ItemKey } from '@/lib/item-icons'

/**
 * The delves (plugin KasadyaDelves 1.8.0, 2026-12-05: Rootbound loot is only dungeon items, troops hunt, kill quota, warden chests, a Pet Egg every
 * paid clear; 1.7.0 the same day: Rootbound as fights, quests and escorts, and the TAB sidebar): Gloomhold Keep (Medium) and The Rootbound Foundry (Hard). Shared facts for the
 * delves, gloomhold-keep, rootbound-foundry, commands and faq wiki pages, the first-delve guide and the home and
 * /games/minecraft cards, so a retune means one edit here. Not a wiki page itself (index.ts does not list it).
 * Cinderworks (script-B.json) is switched off on live (config.yml disabled-dungeons: [cinderworks]) and is not on the site;
 * /wiki/cinderworks redirects to /wiki/rootbound-foundry (next.config.ts).
 *
 * Sources (read-only, 2026-11-26, plugin resources in the KasadyaDelves jar; live config.yml re-read 2026-11-27):
 * - config.yml: max-players 5, respawn-delay-seconds 10, protection-seconds 5, rejoin-seconds 300,
 *   time-limit-seconds 2700, idle warn 360 / end 480, starts-per-day 0 (no limit, live), run-cooldown-seconds 300 (live, since
 *   2026-11-27: wait after a run ends or after leaving one), short-runs limit 3 / cooldown 600,
 *   party-leave seconds 120, start-countdown-seconds 8, slots-per-map 3 (12 since 1.11.0, 2026-12-12; map-copies B: 3), bedrock damage-dealt 1.12 / damage-taken 0.92,
 *   max-armor-wear 1, armor-wear-chance 0.5, commands-inside, blocked-items (AltarSMP legendary weapons), dungeon-hub true
 * - balance.json rules: lives base 2 + per_player 3, golden_apple_cooldown_s 30, totems_per_run 1, Strength clamped to I
 * - rewards.yml (= balance.json rewards): points A 30 / B 45, first-of-day 15, paid-clears-per-day 3, rank S 1.2 A 1.1 B 1.0
 *   C 0.9, first-clear, keys, unique (chance, rank-s-bonus 0.02, pity 12, items), trophies, vault, rank (par, score, S 108
 *   A 90 B 70), forced-unpaid-from 3, eligible (contribution 0.25, presence 0.5, afk 0.25, last-join-floor 3, disconnect 120 s)
 * - loot.yml: rolls 2-3, odds F1-F5 / secret / vault, tables, books, chests.per-floor, mimic-share A 0.12 / B 0.15,
 *   per-day 42 (balance.json still says 36; the plugin reads loot.yml, ChestConfig accepts 42), hint radius 7
 * - script-A.json (id gloomhold) / script-C.json (id rootbound): name, difficulty, recommended_gear, floors, boss, omens
 * - 2026-12-04 re-read from live: config.yml time-limit-by-dungeon rootbound 3900 (65 min), rewards.yml C (points 60, first clear
 *   100 + trim + resource + mech_heart, keys as B, unique 0.1, items netherite), vault C diamonds 2 bottles 16-20, loot.yml
 *   per-floor C [3,2,3,3,0], mimic-share C 0.15, books C; unique items of A are netherite since 2026-12-03 (DungeonTrader).
 * - 2026-12-05 (1.8.0, engine resources = what golive-1.8.0.sh installs): rewards.yml vault.guaranteed.C [silver 2-3, KEY_FRAGMENT 8-12],
 *   pet-egg.C {common 35, uncommon 35, rare 20, epic 8, legendary 2} (2026-12-06; A and B {50, 30, 14, 5, 1}), clear-drops C; loot.yml common_C / uncommon_C / rare_C / extra_C, odds.warden, mob-drops.C,
 *   mob-xp.C (FOUNDRY_LOOT below); the C chests have no enchanted books any more (rare_C has none).
 * - engine code: RewardConfig.points() = round(base x rank) + first-of-day; Rank.java has S, A, B, C only;
 *   daily counters reset at midnight Asia/Manila (DataStore.ZONE)
 * The owner can retune config.yml, rewards.yml and loot.yml: re-read them before every release.
 */

export const DELVES_CHECKED = '2026-12-12'

export type DelveId = 'gloomhold' | 'rootbound'
export type DelveRank = 'S' | 'A' | 'B' | 'C'

/** config.yml + balance.json rules. Same for both delves, except the time limit (DelveInfo.timeLimitMinutes). */
export const DELVE_RULES = {
  maxPlayers: 5,
  livesBase: 2,
  livesPerPlayer: 3,
  respawnSeconds: 10,
  protectionSeconds: 5,
  rejoinMinutes: 5,
  /** time-limit-seconds 2700; The Rootbound Foundry has its own (time-limit-by-dungeon), see DelveInfo.timeLimitMinutes. */
  timeLimitMinutes: 45,
  idleWarnMinutes: 6,
  idleEndMinutes: 8,
  /** 0 = no daily limit (starts-per-day 0 on live). */
  startsPerDay: 0,
  /** run-cooldown-seconds 300: wait after a run ends (cleared, lost or left) before the next start. */
  runCooldownMinutes: 5,
  shortRunLimit: 3,
  shortRunCooldownMinutes: 10,
  leaveVoteMinutes: 2,
  startCountdownSeconds: 8,
  /** slots-per-map: copies of each delve that can run at the same time (12 since KasadyaDelves 1.11.0, 2026-12-12). */
  copiesPerDelve: 12,
  goldenAppleCooldownSeconds: 30,
  /** KingBoss / RunImpl.telegraphTicks: 30 ticks, 40 with a Bedrock player in the run. */
  floorWarningSeconds: 1.5,
  floorWarningSecondsBedrock: 2,
  /** bedrock.damage-dealt 1.12 / damage-taken 0.92, as percent. */
  bedrockDealtPercent: 12,
  bedrockTakenPercent: 8,
} as const

/** Shared pool of lives: 2 + 3 per player (solo 5, five players 17). */
export const livesFor = (players: number): number => DELVE_RULES.livesBase + DELVE_RULES.livesPerPlayer * players

/** rewards.yml + loot.yml. Same for both delves. Paid clears and chests per day count both delves together. */
export const DELVE_REWARDS = {
  paidClearsPerDay: 3,
  firstOfDay: 15,
  rankMultiplier: { S: 1.2, A: 1.1, B: 1.0, C: 0.9 } satisfies Record<DelveRank, number>,
  rankFrom: { S: 108, A: 90, B: 70 },
  perMinuteOverPar: 3,
  timePenaltyMax: 30,
  perDeath: 5,
  perSecret: 5,
  secretsCounted: 3,
  perForcedStep: 8,
  forcedUnpaidFrom: 3,
  vaultMinutes: 3,
  vaultRolls: 3,
  vaultRankSExtraRolls: 1,
  uniqueRankSBonusPercent: 2,
  uniquePity: 12,
  chestsPerDay: 42,
  chestRollsMin: 2,
  chestRollsMax: 3,
  chestHintBlocks: 7,
  eligible: { contributionPercent: 25, presencePercent: 50, idlePercent: 25, lastJoinFloor: 3, disconnectMinutes: 2 },
} as const

/** Points for one paid clear (RewardConfig.points: round(base x rank factor), first-of-day bonus not multiplied). */
export function clearPoints(base: number, rank: DelveRank): number {
  return Math.round(base * DELVE_REWARDS.rankMultiplier[rank] + 1e-9)
}

export interface SpecialItem {
  name: string
  /** What the item is, with its enchantments (rewards.yml unique.items). */
  item: string
  /** Drawn site icon (fallback). */
  icon: PixelIconName
  /** The real in-game picture: the vanilla item it is (src/content/item-icons.json). */
  picture: ItemKey
}

export interface DelveInfo {
  id: DelveId
  slug: string
  name: string
  difficulty: 'Medium' | 'Hard'
  /** The idea that makes it different, short (home card "Twist"): the Gloom meter, or the five wardens. */
  twist: string
  /** config.yml time-limit-seconds / time-limit-by-dungeon */
  timeLimitMinutes: number
  /** ui/Facts.about(): the line on the menu card. */
  about: string
  /** script recommended_gear */
  gear: string
  boss: string
  par: { solo: number; party: number }
  /** rewards.yml points.base */
  points: number
  firstClear: { points: number; keys: string; trophy: string; trophyItem: string; trophyPicture: ItemKey }
  /** rewards.yml keys: one roll per paid clear, at most one key. Percent. */
  keyChances: { vote: number; resource: number; trim: number; epic: number }
  /** rewards.yml unique.chance, percent */
  specialChance: number
  special: SpecialItem[]
  /** rewards.yml vault.guaranteed: diamonds and bottles, or (The Rootbound Foundry since 1.8.0) dungeon items */
  vault: { diamonds: number; bottles: string } | { items: string }
  /** loot.yml chests.per-floor, plus 1 secret chest per run */
  chestsPerFloor: number[]
  /** loot.yml mimic-share, percent */
  mimicPercent: number
  /** loot.yml books: the enchanted books a rare roll can give (none: the chests of the delve hold only dungeon items) */
  books?: string
}

export const DELVES: Record<DelveId, DelveInfo> = {
  gloomhold: {
    id: 'gloomhold',
    slug: 'gloomhold-keep',
    name: 'Gloomhold Keep',
    difficulty: 'Medium',
    twist: 'The Gloom meter',
    timeLimitMinutes: 45,
    about: 'An old keep in the dark. Bring the light back, floor by floor, and face the Regent.',
    gear: 'Diamond armour and sword with level II enchantments, food',
    boss: 'Tiberius, Regent of Gloom',
    par: { solo: 25, party: 23 },
    points: 30,
    firstClear: { points: 50, keys: '1 Trim crate key', trophy: 'The Regent Snuffer', trophyItem: 'a soul lantern', trophyPicture: 'regent-snuffer' },
    keyChances: { vote: 10, resource: 5, trim: 4, epic: 0.8 },
    specialChance: 8,
    special: [
      { name: 'Lanternwarden Blade', item: 'Netherite sword: Sharpness III, Looting II, Unbreaking II', icon: 'sword', picture: 'lanternwarden-blade' },
      { name: 'Gloamstep Boots', item: 'Netherite boots: Protection III, Feather Falling III, Depth Strider II, Unbreaking II', icon: 'shield', picture: 'gloamstep-boots' },
      { name: 'Cryptwatch Crossbow', item: 'Crossbow: Quick Charge II, Piercing II, Unbreaking II', icon: 'crosshair', picture: 'cryptwatch-crossbow' },
    ],
    vault: { diamonds: 1, bottles: '8 to 12' },
    chestsPerFloor: [2, 2, 2, 2, 2],
    mimicPercent: 12,
    books: 'Unbreaking II, Protection II, Sharpness II, Power II, Feather Falling II or Efficiency II',
  },
  rootbound: {
    id: 'rootbound',
    slug: 'rootbound-foundry',
    name: 'The Rootbound Foundry',
    difficulty: 'Hard',
    twist: 'Five wardens',
    timeLimitMinutes: 65,
    about: 'A foundry swallowed by roots. Five wardens of other halls stand in the way of the old mech, Ergeox.',
    gear: 'Netherite or Protection IV diamond armour, a Sharpness IV weapon, golden apples and food',
    boss: 'Ergeox, the Old Foundry Mech',
    par: { solo: 40, party: 35 },
    points: 60,
    firstClear: { points: 100, keys: '1 Trim and 1 Resource crate key', trophy: 'The Mech Heart', trophyItem: 'a heavy core', trophyPicture: 'mech-heart' },
    keyChances: { vote: 12, resource: 8, trim: 6, epic: 1.5 },
    specialChance: 10,
    special: [
      { name: 'Foundry Cleaver', item: 'Netherite axe: Sharpness IV, Efficiency III, Unbreaking III', icon: 'sword', picture: 'foundry-cleaver' },
      { name: 'Rootwarden Plate', item: 'Netherite chestplate: Protection III, Thorns II, Unbreaking III', icon: 'shield', picture: 'rootwarden-plate' },
      { name: 'Mechbreaker Bow', item: 'Bow: Power IV, Punch I, Unbreaking III', icon: 'crosshair', picture: 'mechbreaker-bow' },
    ],
    vault: { items: '2 or 3 Silver Dungeon Coins and 8 to 12 Key Fragments' },
    chestsPerFloor: [3, 2, 3, 3, 0],
    mimicPercent: 15,
  },
}

export const DELVE_LIST: DelveInfo[] = [DELVES.gloomhold, DELVES.rootbound]

/** "Vote 10%, Resource 5%, Trim 4%, Epic 0.8%" */
export function keyChanceText(d: DelveInfo): string {
  const k = d.keyChances
  return `Vote ${k.vote}%, Resource ${k.resource}%, Trim ${k.trim}%, Epic ${k.epic}%`
}

/** "1 diamond and 8 to 12 bottles o’ enchanting, plus 3 rolls", or with dungeon items "2 or 3 Silver ..., plus 3 rolls of dungeon items" */
export function vaultText(d: DelveInfo): string {
  if ('items' in d.vault) return `${d.vault.items}, plus ${DELVE_REWARDS.vaultRolls} rolls of dungeon items`
  const diamonds = `${d.vault.diamonds} ${d.vault.diamonds === 1 ? 'diamond' : 'diamonds'}`
  return `${diamonds} and ${d.vault.bottles} bottles o’ enchanting, plus ${DELVE_REWARDS.vaultRolls} rolls`
}

/**
 * The Rootbound Foundry since KasadyaDelves 1.8.0 (owner 2026-12-05): only dungeon items, troops that hunt, a kill quota.
 * loot.yml common_C / uncommon_C / rare_C (weights add up to 100, so they are percent), extra_C, odds.warden, mob-drops.C, mob-xp.C;
 * rewards.yml pet-egg.C and clear-drops C; scriptC/build_script.py EXTRA (0.5); reward/DelveRewards.XP_RANGE (24 blocks).
 */
/** Gloomhold Keep monster XP: loot.yml mob-xp.A, new 2026-12-12 (owner: dungeon XP buff; Gloomhold had none). Same numbers as the Foundry. */
export const GLOOMHOLD_XP = { monster: 18, elite: 60, minion: 5, boss: 1500, rangeBlocks: 24 } as const

export const FOUNDRY_LOOT = {
  common: '1 to 3 Bronze Dungeon Coins (42%), 1 to 3 Key Fragments (34%), an Undeciphered Book (Common) (16%) or a Silver Dungeon Coin (8%)',
  uncommon: 'A Silver Dungeon Coin (30%), 2 to 4 Key Fragments (30%), 3 to 6 Bronze Dungeon Coins (18%), an Undeciphered Book (Rare) (14%) or a Raw Hextech (8%)',
  rare: 'A Gold Dungeon Coin (22%), an Undeciphered Book (Legendary) (20%), 1 or 2 Raw Hextech (20%), 6 to 10 Key Fragments (16%), 2 to 4 Silver Dungeon Coins (12%), the Regent’s Crest (6%) or an Undeciphered Book (Fabled) (4%)',
  onTop: '1 or 2 Bronze Dungeon Coins (60%) and a Silver Dungeon Coin (8%)',
  /** odds.warden: the chest a warden leaves, percent per item */
  wardenOdds: { common: 25, uncommon: 70, rare: 5 },
  /** mob-drops.C and mob-xp.C: [kind, XP, drops]. XP x1.5 since 2026-12-12 (owner: dungeon XP buff; was 12/40/3/200, boss 1000) */
  kills: [
    ['Troop', 18, '1 or 2 Bronze (12%), a Key Fragment (8%), a Silver (1.5%), an Undeciphered Book (Common) (1%)'],
    ['Elite troop (glowing)', 60, '2 to 4 Bronze (50%), 1 to 3 Key Fragments (35%), a Silver (15%), an Undeciphered Book (Rare) (2%), a Raw Hextech (1.5%)'],
    ['Minion of a warden', 5, 'A Bronze (8%)'],
    ['Warden', 300, '2 to 4 Key Fragments (80%), a Silver (60%), an Undeciphered Book (Rare) (15%), a Raw Hextech (8%), a Gold (4%)'],
  ] as [string, number, string][],
  bossXp: 1500,
  xpRangeBlocks: 24,
  /** 2026-12-06 (1.10.0): all five rarities, the rare ones rarer (was rare 70, epic 25, legendary 5); same numbers as BOSS_EGG_HARD in ../facts.ts */
  petEgg: { common: 35, uncommon: 35, rare: 20, epic: 8, legendary: 2 },
  clear: '4 to 6 Silver Dungeon Coins, a 65% chance of 1 or 2 Gold Dungeon Coins and a 30% chance of **Regent’s Crest**',
  /** EXTRA: clear and NPC steps bring this share of troops more; only the planned number has to die */
  extraTroopsPercent: 50,
} as const
