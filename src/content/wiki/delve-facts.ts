import type { PixelIconName } from '@/components/ui/pixel-icons'
import type { ItemKey } from '@/lib/item-icons'

/**
 * The delves (plugin KasadyaDelves 1.8.0, 2026-12-05: Rootbound loot is only dungeon items, troops hunt, kill quota, warden chests, a Pet Egg every
 * paid clear; 1.7.0 the same day: Rootbound as fights, quests and escorts, and the TAB sidebar): The Rootbound Foundry (Hard), and since the
 * dungeon loot rework (owner 2026-12-28) the Endless Tower (TOWER below) in the place of Gloomhold Keep, which is removed with its loot.
 * Shared facts for the delves, endless-tower, rootbound-foundry, commands and faq wiki pages, the first-delve guide and the home and
 * /games/minecraft cards, so a retune means one edit here. Not a wiki page itself (index.ts does not list it).
 * Cinderworks (script-B.json) and Gloomhold Keep (script-A.json) are gone for good (owner 2026-12-28); /wiki/cinderworks redirects to
 * /wiki/rootbound-foundry, /gloomhold and /wiki/gloomhold-keep to /wiki/endless-tower (next.config.ts).
 * Rework loot (Desktop/MC SERVER/ItemRework/tools/concept.py, the item map src/content/item-map.ts): the Rootbound 'unique' roll gives a
 * Recipe Scroll or the Rootforged Armor Pattern instead of the old special gear (Foundry Cleaver, Rootwarden Plate, Mechbreaker Bow: no
 * longer dropped, players keep theirs), and Rootbound drops Sprigs, Foundry Cores, enchantment books and AE items (FOUNDRY_LOOT).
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

export const DELVES_CHECKED = '2026-12-28'

export type DelveId = 'rootbound'
export type DelveRank = 'S' | 'A' | 'B' | 'C'

/** config.yml + balance.json rules of the delves (The Rootbound Foundry has its own time limit, DelveInfo.timeLimitMinutes). */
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

/** rewards.yml + loot.yml of the delves. */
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
  /** The idea that makes it different, short (home card "Twist"): the five wardens. */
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
  /** rewards.yml unique.chance, percent: since the rework it gives one of the Recipe Scrolls / the Armor Pattern of `special` */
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
      {
        name: 'Recipe Scroll: Forgeroot',
        item: 'Crafts Forgeroot, a netherite sword with Sharpness V, Looting II, Unbreaking III and Berserk III, at the Dungeon Merchant',
        icon: 'scroll',
        picture: 'rw-scroll-fantasy-sword-12',
      },
      {
        name: 'Recipe Scroll: Twinforge',
        item: 'Crafts Twinforge, a netherite twin sword with Sharpness V, Sweeping Edge III, Unbreaking III and Featherweight II, at the Dungeon Merchant',
        icon: 'scroll',
        picture: 'rw-scroll-fantasy-twinsword-1',
      },
      {
        name: 'Armor Pattern: Rootforged',
        item: 'Crafts one piece of Rootforged armor (diamond, Protection IV, Unbreaking III) at the Dungeon Merchant',
        icon: 'shield',
        picture: 'rw-pattern-rootforged',
      },
    ],
    vault: {
      items:
        '2 or 3 Silver Dungeon Coins, 8 to 12 Key Fragments, 4 to 8 Rootbound Sprigs, a Foundry Core (35%), a Unique (20%) or Elite (15%) Enchantment Book, a White Scroll (10%), a Transmog Scroll (6%), a Tool Enchantment Orb (5%), a BlockTrak Creator (5%) and a Unique Slot Increaser (5%)',
    },
    chestsPerFloor: [3, 2, 3, 3, 0],
    mimicPercent: 15,
  },
}

export const DELVE_LIST: DelveInfo[] = [DELVES.rootbound]

/** "Vote 12%, Resource 8%, Trim 6%, Epic 1.5%" */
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
 * rewards.yml pet-egg.C and clear-drops C; reward/DelveRewards.XP_RANGE (24 blocks). The kill quota is gone since 1.12.1 (owner 2026-12-16,
 * scriptC/build_script.py EXTRA 0, was 0.5): clear and NPC steps bring only the troops that have to die.
 */
export const FOUNDRY_LOOT = {
  common: '1 to 3 Bronze Dungeon Coins (42%), 1 to 3 Key Fragments (34%), an Undeciphered Book (Common) (16%) or a Silver Dungeon Coin (8%)',
  uncommon:
    'A Silver Dungeon Coin (30%), 2 to 4 Key Fragments (30%), 3 to 6 Bronze Dungeon Coins (18%), an Undeciphered Book (Rare) (14%) or a Raw Hextech (8%)',
  rare: 'A Gold Dungeon Coin (22%), an Undeciphered Book (Legendary) (20%), 1 or 2 Raw Hextech (20%), 6 to 10 Key Fragments (16%), 2 to 4 Silver Dungeon Coins (12%), the Regent’s Crest (6%) or an Undeciphered Book (Fabled) (4%)',
  onTop: '1 or 2 Bronze Dungeon Coins (60%) and a Silver Dungeon Coin (8%)',
  /** odds.warden: the chest a warden leaves, percent per item */
  wardenOdds: { common: 25, uncommon: 70, rare: 5 },
  /** mob-drops.C and mob-xp.C: [kind, XP, drops]. XP x1.5 since 2026-12-12 (owner: dungeon XP buff; was 12/40/3/200, boss 1000) */
  /** rework 2026-12-28 (item map): Rootbound Sprig, Foundry Core, Magic Dust (elite 4%) and Mystery Dust (any dungeon monster 2%) on top */
  kills: [
    [
      'Troop',
      18,
      '1 or 2 Bronze (12%), a Rootbound Sprig (10%), a Key Fragment (8%), a Mystery Dust (2%), a Silver (1.5%), an Undeciphered Book (Common) (1%)',
    ],
    [
      'Elite troop (glowing)',
      60,
      '2 to 4 Bronze (50%), 1 or 2 Rootbound Sprigs (50%), 1 to 3 Key Fragments (35%), a Silver (15%), an Elite or Ultimate Magic Dust (4%), a Foundry Core (3%), an Undeciphered Book (Rare) (2%), a Mystery Dust (2%), a Raw Hextech (1.5%)',
    ],
    ['Minion of a warden', 5, 'A Bronze (8%), a Mystery Dust (2%)'],
    [
      'Warden',
      300,
      '2 to 4 Rootbound Sprigs (always), 2 to 4 Key Fragments (80%), a Silver (60%), a Foundry Core (25%), an Undeciphered Book (Rare) (15%), a Raw Hextech (8%), a Gold (4%)',
    ],
  ] as [string, number, string][],
  bossXp: 1500,
  xpRangeBlocks: 24,
  /** 2026-12-06 (1.10.0): all five rarities, the rare ones rarer (was rare 70, epic 25, legendary 5); same numbers as BOSS_EGG_HARD in ../facts.ts */
  petEgg: { common: 35, uncommon: 35, rare: 20, epic: 8, legendary: 2 },
  clear: '4 to 6 Silver Dungeon Coins, a 65% chance of 1 or 2 Gold Dungeon Coins and a 30% chance of **Regent’s Crest**',
} as const

/**
 * The Endless Tower (KasadyaDelves 1.15.0 b12 stage: plugins/KasadyaDelves/tower.yml, tower/*.java; owner 2026-12-28: it opens to every player in
 * the place of Gloomhold Keep with the dungeon loot rework, tower.yml open: true + replace-gloomhold: true).
 * - tower.yml: max-players 0 (no limit, b12), time-limit-minutes 60, lives 3 + lives-per-extra-player 1, floors.boss-every 10, checkpoints.every 5
 *   (heal, lives back, resume; the checkpoints of the week end Monday 00:00 Asia/Manila), themes.every 20 (undead, nature, ember, frost, then again
 *   with a higher tier), scaling.monsters base 4 + 0.35 a floor, max 16 solo, party-bonus 0.5 a player; health +7% a floor (max x15), damage +4%
 *   (max x5); elite 5% + 1% a floor (max 40%: x3 health, x1.3 damage); slots 3 (runs at the same time); milestones.every 10, once a day:
 *   ancient_coin_silver 2-4, ancient_coin_gold 1 30%, rpgbundle_vol3_item13 (Regent's Crest) 15%, floor 30 +1-2 Gold; blocked-worlds.
 * - TowerGuard: keep inventory and XP on death; a death with no life left = DOWN (spectator) until the floor is cleared, all down = the run ends.
 * - PartyService.tower: /dungeon tower [fresh]: alone at once, or the party leader takes the online members. b14 (owner 2026-12-28 "dont allow any
 *   shortcut on dungeon like /dungeon tower"): every tower word only works next to the Dungeon Master (DungeonCommands, after master.redirect).
 * - Rework loot (concept.py, src/content/item-map.ts sources t-undead / t-wilds / t-ember / t-frost): the old Gloomhold 'unique' milestone roll
 *   (8% + 4% a milestone, max 40%, pity 12) gives a Recipe Scroll or Armor Pattern of the floor's theme; tower monsters drop the theme's materials.
 */
export const TOWER = {
  slug: 'endless-tower',
  name: 'The Endless Tower',
  about: 'Floor after floor, each one harder. Four themes, a boss on every 10th floor and a checkpoint on every 5th. How high can you climb?',
  timeLimitMinutes: 60,
  lives: 3,
  livesPerExtraPlayer: 1,
  bossEvery: 10,
  checkpointEvery: 5,
  themeEvery: 20,
  /** tower.yml slots: runs at the same time */
  runsAtOnce: 3,
  monsters: { base: 4, perFloor: 0.35, max: 16, partyBonusPercent: 50 },
  scaling: { healthPerFloorPercent: 7, healthMax: 15, damagePerFloorPercent: 4, damageMax: 5 },
  elite: { chancePercent: 5, perFloorPercent: 1, maxPercent: 40, health: 3, damage: 1.3 },
  /** tower.yml xp (owner 2026-12-28 "dont forget the XP drops in the endless tower"): Tier I numbers, +perTierPercent for every tier after it */
  xp: { monster: 18, elite: 60, boss: 750, finalBoss: 1500, perTierPercent: 50 },
  milestone: {
    every: 10,
    loot: "2 to 4 Silver Dungeon Coins, a Gold Dungeon Coin (30%) and a Regent's Crest (15%); floor 30 adds 1 or 2 Gold Dungeon Coins",
    scrollChance: 8,
    scrollPerMilestone: 4,
    scrollMax: 40,
    scrollPity: 12,
  },
  themes: [
    {
      id: 't-undead',
      name: 'The Undead Crypt',
      floors: '1 to 20',
      tier: 'I',
      monsters: 'Skeletons, lab subjects and the Draedon Disciple',
      bosses: 'The Necromancer, the Bone Harvester or the Reaper',
      final: 'Tiberius the Undying King',
    },
    {
      id: 't-wilds',
      name: 'The Overgrown Wilds',
      floors: '21 to 40',
      tier: 'II',
      monsters: 'Goblins, bokoblins and moblins',
      bosses: 'The Goblin King, Direfang or Argos',
      final: 'Ganondorf',
    },
    {
      id: 't-ember',
      name: 'The Ember Depths',
      floors: '41 to 60',
      tier: 'III',
      monsters: 'Ritual cultists, crimson beasts and possessed cinder armor',
      bosses: 'The Crimson King, Ergeox or Selenia',
      final: 'The Sun Dragon',
    },
    {
      id: 't-frost',
      name: 'The Frozen Bastion',
      floors: '61 to 80',
      tier: 'IV',
      monsters: 'Chromed soldiers and possessed viking and ruin armor',
      bosses: 'The Yeti or the Peppermint Paladin',
      final: 'The Chromed Paladin',
    },
  ],
} as const

/** Lives of a tower party: 3, plus 1 for each player after the first. */
export const towerLivesFor = (players: number): number => TOWER.lives + TOWER.livesPerExtraPlayer * (players - 1)
