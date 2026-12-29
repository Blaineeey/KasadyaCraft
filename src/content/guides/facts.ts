/**
 * Verified server facts for the starter guides, /play and /games/minecraft.
 * Read-only check against the live Survival + Hub configs on CHECKED.
 * Every value names its source so the next person can re-check it quickly
 * (<srv> = the Survival volume, <hub> = the Hub volume, see docs/SITE_PLAN.md section 9).
 *
 * Owner: STARTER-GUIDE WRITER. Change a number here and every guide follows.
 */
import type { GuideArtName } from '@/components/guides/guide-art'
import type { ItemKey } from '@/lib/item-icons'
import { PLAYTIME_LADDER, playtimeReward, roman, shopPrice, shopPrices } from '@/content/facts'
import type { RankId } from '@/lib/content'

/* Shop prices, the playtime ladder, daily quests and money() are shared with the wiki: src/content/facts.ts. */
export { money } from '@/content/facts'

export const CHECKED = '2026-11-25'

/**
 * Game versions that can join. ViaVersion + ViaBackwards 5.12.3 on hub and Survival (live since the
 * 05:13-05:19 restarts, CHANGELOG): block-versions "<1.13"; the Velocity proxy (modern forwarding)
 * refuses anything older than 1.13 itself and anything newer than 26.3. Verified after the restarts:
 * protocols 393 (1.13) and 773-777 (1.21.10 to 26.3) accepted, 778 refused. The resource pack is
 * made for site.recommendedVersion (1.21.10), so that stays the version we recommend.
 */
export const VERSIONS = { oldest: '1.13', newest: '26.3' } as const

/** <srv>/plugins/Essentials/config.yml starting-balance */
export const STARTING_BALANCE = 250

/** EconomyShopGUI shops/*.yml: raw materials sell for 25% of their buy price. */
export const SELL_PERCENT = 25

/** Skript scripts/rtp.sk: /rtp, /wild, /nethertp, /endtp all have a 60 s cooldown. */
export const RTP_COOLDOWN_SECONDS = 60

/** World border of the wild (functional tester log + RTP menu lore "10,000 x 10,000"). */
export const WILD_SIZE = '10,000 x 10,000'

/** CombatLogX config.yml timer.default-timer (20 since 2026-12-29, owner "increase the in combat duration to 20seconds"), kill-time QUIT. */
export const COMBAT_TAG_SECONDS = 20

/**
 * KasadyaGuard 1.2.1 config combat-pearl-cooldown-seconds (owner 2026-12-29 "disable ely while in combat and add 10 secs cd for ender
 * pearl while in combat and if not in combat then it has no CD at all"): pearl cooldown after a throw in combat, ends with the tag.
 * Out of combat pearl-cooldown-seconds 0 (not even vanilla's 1 s). Elytra: combat-elytra-worlds [] (never in combat).
 */
export const COMBAT_PEARL_COOLDOWN_SECONDS = 10

/** PlotSquared config/worlds.yml (PlotWorld): plot.size 51, road.width 17, economy.use false. */
export const PLOT = { size: 51, road: 17 } as const

/** QuickShop-Hikari config.yml: shop.cost, fee-for-price-change, tax 0.05, limits.use false. */
export const QUICKSHOP = { createCost: 100, priceChangeFee: 50, taxPercent: 5 } as const

/** ToastedAFK config.yml: playerpoints give 10 every 1200 s inside the AFK room (/warp afk). */
export const AFK_POOL = { points: 10, minutes: 20 } as const

/**
 * AdvancedRegionMarket regions.yml (shoppingmall) + WorldGuard region sizes. New mall since 2026-12-08
 * (/root/ping/golive-mall.sh): vent-1..20 ground floor, vent-21..40 upstairs, every stall 7x7 (floor + 7 high).
 * Ground $5,000 / 7 days (max 30 days ahead); upstairs $10,000 / 7 days (max 60). Signs on the pillar beside
 * each stall, on the side toward the fountain hall.
 * Sign clicks from config.yml SignClickActions; warning from RentRegionExpirationWarningTime '2d'.
 */
export const MALL = {
  stalls: 40,
  ground: { count: 20, size: '7 x 7 blocks', price: 5000, days: 7, maxDays: 30 },
  upper: { count: 20, size: '7 x 7 blocks', price: 10000, days: 7, maxDays: 60 },
  warningDays: 2,
} as const

/**
 * Rank ladder. No prices here: since 2026-11-28 ranks are sold only on the web store (US dollars, any
 * order, Tokens no longer buy them). The dollar prices live in src/lib/store.ts (`web` on each rank).
 * Plots: LuckPerms plots.plot.N. Homes: Essentials sethome-multiple. Mall stalls: ARM Limits.
 * Kit cooldowns: Essentials kits.yml delay.
 */
export interface RankStep {
  id: RankId | 'member'
  name: string
  plots: number
  homes: number
  stalls: number
  kit: string
  kitEvery: string
}

export const RANK_LADDER: RankStep[] = [
  { id: 'member', name: 'Member', plots: 1, homes: 1, stalls: 1, kit: 'starter', kitEvery: '24 hours' },
  { id: 'vip', name: 'VIP', plots: 2, homes: 2, stalls: 2, kit: 'vip', kitEvery: '24 hours' },
  { id: 'vip-plus', name: 'VIP+', plots: 3, homes: 4, stalls: 2, kit: 'vip+', kitEvery: '2 days' },
  { id: 'mvp', name: 'MVP', plots: 4, homes: 6, stalls: 3, kit: 'mvp', kitEvery: '3 days' },
  { id: 'mvp-plus', name: 'MVP+', plots: 5, homes: 8, stalls: 4, kit: 'mvp+', kitEvery: '5 days' },
  { id: 'mvp-plus-plus', name: 'MVP++', plots: 6, homes: 10, stalls: 5, kit: 'mvp++', kitEvery: '7 days' },
]

/**
 * Commands each rank adds, taken from the LuckPerms group nodes (fresh export 2026-11-25),
 * NOT from the rank menu lore: the menu also lists perks with no plugin behind them
 * (/invsort, /chestsort, /heads, anvil colours, chest-shop limits, "multiple claims").
 */
export const RANK_COMMANDS: { rank: string; commands: string }[] = [
  {
    rank: 'VIP',
    commands:
      '`/nv` night vision, `/sit`, `/craft` (a crafting table anywhere), `/kittycannon`, `/paint send` (send a painting to a friend), `/paint export` (turn a painting into maps)',
  },
  {
    rank: 'VIP+',
    commands: '`/back`, `/grave tp` (once an hour), `/tpahere`, `/lay` (plus `/layback`, `/bellyflop` and `/spin`), `/anvil`, `/grindstone`, `/carttable`',
  },
  { rank: 'MVP', commands: '`/repair`, `/feed`, `/condense`, `/seen`, `/loom`, `/crawl`' },
  { rank: 'MVP+', commands: '`/fly` (plot world and Shopping Mall only), `/heal`, `/hat`, `/echest`, `/stonecutter`, `/beezooka`' },
  { rank: 'MVP++', commands: '`/pweather`, `/bigtree`, `/smite`, `/smithtable`, `/clear` (empties your own inventory)' },
]

/** Essentials kits.yml, item by item. Rank kits carry the lore "Cannot be sold to the shop". */
export const KITS: { kit: string; title: string; every: string; items: string[] }[] = [
  {
    kit: 'starter',
    title: 'Starter kit',
    every: 'Every 24 hours',
    items: [
      'Wooden sword (Sharpness I, Unbreaking I)',
      'Wooden pickaxe, axe, shovel, hoe (Efficiency II, Unbreaking I)',
      '16 bread',
      'Full leather armour (Protection I, Unbreaking I)',
    ],
  },
  {
    kit: 'vip',
    title: 'VIP kit',
    every: 'Every 24 hours',
    items: [
      'Diamond sword (Sharpness II, Unbreaking II)',
      'Diamond pickaxe, axe, shovel (Efficiency II, Unbreaking II)',
      '16 cooked beef, 32 torches',
      '4 bottles o’ enchanting',
      'Bow (Power I, Unbreaking II) and 32 arrows',
      '4 ender pearls',
    ],
  },
  {
    kit: 'vip+',
    title: 'VIP+ kit',
    every: 'Every 2 days',
    items: [
      'Full diamond armour (Protection II, Unbreaking II, boots with Feather Falling II)',
      'Bow (Power II, Unbreaking II) and 32 arrows',
      '16 golden carrots, 1 golden apple',
      '8 bottles o’ enchanting',
      '4 ender pearls',
      '1 Resource crate key',
    ],
  },
  {
    kit: 'mvp',
    title: 'MVP kit',
    every: 'Every 3 days',
    items: [
      'Diamond sword (Sharpness III, Looting I, Unbreaking III)',
      'Diamond pickaxe (Efficiency III, Fortune I, Unbreaking III)',
      'Diamond axe (Efficiency III, Unbreaking III)',
      'Full diamond armour (Protection III, Unbreaking III, boots with Feather Falling III)',
      'Bow (Power III, Unbreaking III) and 64 arrows',
      '2 golden apples, 4 ender pearls',
      '16 bottles o’ enchanting',
      '1 Resource crate key',
    ],
  },
  {
    kit: 'mvp+',
    title: 'MVP+ kit',
    every: 'Every 5 days',
    items: [
      'Diamond sword, pickaxe, axe, shovel and hoe, full diamond armour, shield and bow: every item has the max vanilla enchants. Sword: Sharpness V, Fire Aspect II, Looting III, Sweeping Edge III, Knockback II. Pickaxe, shovel, hoe: Efficiency V, Fortune III; axe also Sharpness V. Armour: Protection IV; helmet Respiration III + Aqua Affinity, leggings Swift Sneak III, boots Feather Falling IV + Depth Strider III + Soul Speed III. Bow: Power V, Punch II, Flame. Unbreaking III and Mending on all of it',
      '64 arrows',
      '6 golden apples, 8 ender pearls',
      '32 bottles o’ enchanting',
      '1 Epic crate key',
    ],
  },
  {
    kit: 'mvp++',
    title: 'MVP++ kit',
    every: 'Every 7 days',
    items: [
      'The same as MVP+ in netherite: sword, pickaxe, axe, shovel, hoe, full armour, shield and bow, every item has the max vanilla enchants. Sword: Sharpness V, Fire Aspect II, Looting III, Sweeping Edge III, Knockback II. Pickaxe, shovel, hoe: Efficiency V, Fortune III; axe also Sharpness V. Armour: Protection IV; helmet Respiration III + Aqua Affinity, leggings Swift Sneak III, boots Feather Falling IV + Depth Strider III + Soul Speed III. Bow: Power V, Punch II, Flame. Unbreaking III and Mending on all of it',
      '64 arrows',
      'Mace (Density V, Wind Burst III, Fire Aspect II, Unbreaking III, Mending) and 32 wind charges',
      'Totem of Undying',
      '8 golden apples, 16 ender pearls, a shulker box',
      '64 bottles o’ enchanting',
      '1 Epic crate key, 1 Trim crate key',
    ],
  },
]

/**
 * The /shop prices the guides show (PriceTooltips, first-day). The numbers live in ONE list shared
 * with the wiki economy page: SHOP in src/content/facts.ts (EconomyShopGUI shops/*.yml, re-read after
 * the round 3 reprice of 07:22: Iron Ingot 6/1.5, Gold Ingot 10/2.5, Diamond 400/100, Glass 1.6).
 * Raw iron, raw gold, netherite scrap and chests are NOT listed: they only live in the
 * Z_EverythingElse section, which is switched off (SHOP_SECTIONS in src/content/facts.ts), so /shop can
 * neither sell nor buy them. The filter drops any item whose section is off, so a card can never show a
 * price players cannot get. The economy team is still tuning, so re-check
 * <srv>/plugins/EconomyShopGUI/{sections,shops}/*.yml right before each release.
 */
export const SHOP_PRICES = shopPrices(['Cobblestone', 'Oak Log', 'Sugar Cane', 'Coal', 'Iron Ingot', 'Gold Ingot', 'Diamond', 'Glass', 'Emerald']).filter(
  (p) => p.inShop,
)

/**
 * True once /shop really buys raw iron and raw gold (their section is on and they have a sell price).
 * While false (2026-11-25: Z_EverythingElse is off), the guides tell players to smelt them into ingots
 * first. Turn the section back on in SHOP_SECTIONS only after a live `/sellall RAW_IRON 1` probe passes.
 */
export const RAW_ORES_SELL = (['Raw Iron', 'Raw Gold'] as const).every((item) => {
  const p = shopPrice(item)
  return p.inShop && p.sell !== null
})

/**
 * The command that opens the playtime levels menu. DeluxeMenus BASIC/Playtime.yml open_command is
 * levels / playtime / playtimes, but EssentialsX declares its own /playtime in plugin.yml and keeps it,
 * so /playtime prints Essentials' playtime line instead of the menu. Nothing else claims /levels.
 */
export const PLAYTIME_COMMAND = '/levels'

/** First five playtime levels, built from the full ladder in src/content/facts.ts (BASIC/Playtime.yml). */
export const PLAYTIME_LEVELS = PLAYTIME_LADDER.slice(0, 5).map((l) => ({
  level: roman(l.level),
  after: l.after,
  reward: playtimeReward(l),
}))

/**
 * Lab of Horrors. MythicDungeons groups/LabOfHorrors/{general,stages,lootchests}.yml,
 * MythicMobs mobs/LabOfHorrors/*.yml, droptables/LabOfHorrors/loh.yml. Chamber Keys: the Keys tab of the Dungeon Merchant, 24 / 40 / 64
 * Key Fragments and a Star chest of 4 items since the dungeon loot rework (owner 2026-12-28, the item map src/content/item-map.ts
 * mapRaidChests; was 64 each, MC SERVER/DungeonTrader KEY_PRICE 2026-12-03); the Locksmith no longer forges them.
 * Monster counts are the kill objectives of each stage.
 * Points and daily caps: plugins/KasadyaDungeon/config.yml (re-read 2026-11-27): points-per-clear 40, first-clear-bonus 20,
 * paid-clears-per-day 5, repeat-guard-minutes 5, loot.chests-per-day 36 (reset at midnight Asia/Manila).
 */
export const DUNGEON = {
  minPlayers: 1,
  maxPlayers: 5,
  rooms: 7,
  supplyChests: 12,
  rewardRoomMinutes: 3,
  discipleHealth: 1000,
  bossHealth: 2048,
  roomMonsters: [21, 13, 13, 13, 9, 11, 21],
  pointsPerClear: 40,
  firstClearBonus: 20,
  paidClearsPerDay: 5,
  repeatGuardMinutes: 5,
  supplyChestsPerDay: 36,
} as const

export interface Ingredient {
  item: string
  count: number
  art: GuideArtName
  /** The real in-game picture (src/content/item-icons.json). */
  picture: ItemKey
}

export const CHAMBER_KEYS: { name: string; art: GuideArtName; picture: ItemKey; opens: string; items: number; recipe: Ingredient[] }[] = [
  {
    name: 'Diamond Chamber Key',
    art: 'key-diamond',
    picture: 'key-diamond',
    opens: 'Diamond Raid Chest',
    items: 2,
    recipe: [{ item: 'Key Fragment', count: 24, art: 'fragment', picture: 'key-fragment' }],
  },
  {
    name: 'Emerald Chamber Key',
    art: 'key-emerald',
    picture: 'key-emerald',
    opens: 'Emerald Raid Chest',
    items: 3,
    recipe: [{ item: 'Key Fragment', count: 40, art: 'fragment', picture: 'key-fragment' }],
  },
  {
    name: 'Star Chamber Key',
    art: 'key-star',
    picture: 'key-star',
    opens: 'Star Raid Chest',
    items: 4,
    recipe: [{ item: 'Key Fragment', count: 64, art: 'fragment', picture: 'key-fragment' }],
  },
]
