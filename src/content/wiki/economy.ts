import {
  DAILY_QUEST_BONUS,
  DAILY_QUESTS,
  LIVE_SHOP_SECTIONS,
  TOKEN_SOURCES_TEXT,
  joinAnd,
  money,
  shopPrice,
  shopPrices,
  type ShopItem,
} from '@/content/facts'
import type { ContentBlock, WikiPage } from '@/lib/content'
import { withItemPicture } from '@/lib/item-icons'

/*
 * Sources (read-only, 2026-11-25):
 * - Essentials config: starting-balance 250, currency $, /sell disabled
 * - EconomyShopGUI sections/*.yml + shops/*.yml: 8 section files, but Z_EverythingElse has `enable: false`
 *   (re-read 09:28). Raw iron, raw gold, nuggets, netherite scrap, chests and torches only live in that section,
 *   so players cannot buy OR sell them. 2026-11-28: Food section (21 items, golden apples included) and 26 more
 *   Redstone items (redstone dust, redstone block, rails, minecarts...), all buy-only: 8 sections, 385 items.
 *   The price table renders from SHOP in src/content/facts.ts (shared with the guides) and drops rows whose
 *   `inShop` is false; the section list comes from LIVE_SHOP_SECTIONS. Prices re-read after the 2026-12-06
 *   rebalance (/root/econ/rebalance.py: crops up, mob drops 2-3x, only farmable items sellable, Wheat/Hay/meats added;
 *   Farming page 2 = flowers). Economy log in /root/launch/CHANGELOG.md.
 * - 2026-12-10 shop + spawner rework (/root/econ/r1210/rework.py): ores repriced next to cactus $1 (coal 3, iron 5, gold 6,
 *   copper 1.5, redstone 1.2, lapis 1.5, quartz 2); Ores gained iron/gold nuggets (sell-only) and glowstone dust, Mob Drops gained
 *   shulker shell, arrow, wither skeleton skull, creeper head (sell-only). Spawner drops by rarity: ./spawners.ts
 * - KasadyaSeasons 1.0.0 (2026-12-06, owner: "make 4 season that last 2 weeks long each and each season boosts the prices in the shop to
 *   50% ... make it random. but makesure the boosted prices are farmable"): Winter, Spring, Summer, Autumn, 14 days each from
 *   2026-12-06 00:00 Manila; each season raises the SELL price of 3 crops, 2 ores and 3 mob drops by 50% (picked at random from the
 *   config groups; no diamonds, netherite or emeralds); buy prices never change. /season (menu), /season list. Plugin source:
 *   MC SERVER/KasadyaSeasons.
 * - ToastedAFK denied_commands: /shop
 * - InfiniteFishing (2026-11-26, replaced CustomFishing): /fishmarket, price = base x (weight + size) / 120, no daily cap;
 *   about $1.1k an hour with a starter rod, about $2.8k with the Celestial rod. Details: ./fishing.ts
 * - Points (2026-11-27): PURCHASE/Points.yml (/pointshop) 25 points = 1 Token, Vote key 500, Resource key 750; chat colours
 *   250/500 (CHATCOLOR/Minecraft.yml), glow 500-3000 (COSMETICS/Glow.yml); Tokens no longer buy points
 * - AxTrade config: /trade, max distance 10, request expires 60 s, confirm 5 s, abort on move; currencies money, points, exp
 * - FreeCoinFlip: min 1000, tax enabled 5% (balancer log)
 * - QuickShop: cost 100, refund false, fee-for-price-change 50, tax 0.05; ARM stall prices; AlonsoTags prices
 * - LuckPerms default: essentials.pay, no playerpoints.pay, no flaretokens pay
 * - Tokens (since 2026-12-05): Playtime.yml `ft give` (850) and /pointshop (25 points each); /rewards and the
 *   daily quest bonus pay no Tokens any more. Via TOKEN_SOURCES in src/content/facts.ts
 */
const priceRows = shopPrices([
  'Diamond',
  'Raw Gold',
  'Gold Ingot',
  'Raw Iron',
  'Iron Ingot',
  'Coal',
  'Copper Ingot',
  'Redstone Dust',
  'Quartz',
  'Lapis Lazuli',
  'Oak Log',
  'Cactus',
  'Sugar Cane',
  'Wheat',
  'Potato',
  'Nether Wart',
  'Rotten Flesh',
  'Bone',
  'Gunpowder',
  'Ender Pearl',
  'Cod',
  'Cobblestone',
  'Emerald',
  'Netherite Ingot',
  'Totem of Undying',
])
  // Raw ores sit in the switched-off Everything Else section: no row until it is back on.
  .filter((p) => p.inShop)
  .map((p) => [withItemPicture(p.item), money(p.buy), p.sell === null ? 'Buy only' : money(p.sell)])

/** True when the item is in a live section AND the shop buys it back. */
const shopBuys = (item: ShopItem) => {
  const p = shopPrice(item)
  return p.inShop && p.sell !== null
}

/** What the shop pays for one item (0 when it will not buy it, or it is not in the shop at all). */
const sells = (item: ShopItem) => (shopBuys(item) ? (shopPrice(item).sell ?? 0) : 0)

/*
 * Iron and gold advice follows the live shop, not just the price list:
 * - raw ore in the shop and paying more than ingots: tell players to sell it raw;
 * - raw ore not in the shop (Everything Else is off, 2026-11-25): tell them to smelt first,
 *   because /shop only takes the ingots.
 */
const rawOresLive = shopBuys('Raw Iron') && shopBuys('Raw Gold')
const ingotsLive = shopBuys('Iron Ingot') && shopBuys('Gold Ingot')

const ironGoldTip: ContentBlock[] =
  rawOresLive && sells('Raw Iron') > sells('Iron Ingot') && sells('Raw Gold') > sells('Gold Ingot')
    ? [
        {
          type: 'callout',
          tone: 'tip',
          text: `Sell iron and gold raw. Raw iron pays ${money(sells('Raw Iron'))} and raw gold ${money(sells('Raw Gold'))}, but the ingots only get ${money(sells('Iron Ingot'))} and ${money(sells('Gold Ingot'))}. Smelting first loses you money.`,
        },
      ]
    : !rawOresLive && ingotsLive
      ? [
          {
            type: 'callout',
            tone: 'tip',
            text: `Smelt your iron and gold before you sell. \`/shop\` does not take raw ore right now, but it pays ${money(sells('Iron Ingot'))} for an iron ingot and ${money(sells('Gold Ingot'))} for a gold ingot.`,
          },
        ]
      : []

/** "Blocks, Farming, Foraging, Mob Drops, Ores, Redstone and Tools" */
const liveSections = joinAnd(LIVE_SHOP_SECTIONS)
const everythingElseLive = LIVE_SHOP_SECTIONS.includes('Everything Else')

export const economy: WikiPage = {
  slug: 'economy',
  title: 'Money and the shop',
  summary: 'How money works: $250 to start, a server shop that buys what you farm, mine and hunt, seasons that raise some prices, three currencies, and where your money goes.',
  icon: 'coin',
  category: 'economy',
  order: 1,
  updated: '2026-12-30',
  keywords: [
    '/shop',
    '/season',
    'seasons',
    'seasonal prices',
    '/sell',
    '/sellall',
    '/sellgui',
    '/bal',
    '/pay',
    '/baltop',
    'money',
    'points',
    'tokens',
    'coinflip',
    '/trade',
    'fish',
    '/fishmarket',
    '/pointshop',
    'prices',
    'starting money',
  ],
  related: ['player-shops', 'crops', 'rewards', 'crates'],
  body: [
    { type: 'p', text: 'You start with **$250**. Check it any time with `/bal`.' },
    { type: 'h2', text: 'Three currencies' },
    {
      type: 'table',
      head: ['Currency', 'How you get it', 'What it buys'],
      rows: [
        [
          'Money ($)',
          'Selling raw materials, fishing (`/fishmarket`), player shops, the daily quest bonus, playtime levels, chat games',
          'Shop items, player shops, picture tags, Mall stalls, coinflip',
        ],
        [
          'Points (✪)',
          'AFK pool, chat games (5 a win), Lab of Horrors and delve clears, weekly and monthly rewards, playtime level V',
          'Chat colours (`/colors`, ✪250 or ✪500), glow (`/glow`, ✪500 to ✪3,000), and Tokens or crate keys in `/pointshop` (✪25 = ⛃1)',
        ],
        ['Tokens (⛃)', TOKEN_SOURCES_TEXT.charAt(0).toUpperCase() + TOKEN_SOURCES_TEXT.slice(1), 'Crate keys in `/keys`, also inside `/purchase`. Tokens are worth the most and never turn back into points.'],
      ],
    },
    {
      type: 'p',
      text: 'Send money with `/pay <player> <amount>`. Points can only change hands through `/trade`. Tokens cannot be sent to anyone.',
    },
    { type: 'h2', text: 'The server shop' },
    {
      type: 'p',
      text: `\`/shop\` has ${LIVE_SHOP_SECTIONS.length} sections: ${liveSections}. You can **buy** blocks, crops, logs, food, mob drops, ores, redstone (dust, blocks and parts) and handy tools there. You can only **sell** things you can farm back: crops, mob drops, ores, logs and mined blocks.`,
    },
    {
      type: 'list',
      items: [
        'Selling pays much less than buying: most raw materials sell for about a twentieth of their buy price.',
        'Crops pay the most per item when you harvest and replant them by hand: wheat and beetroot $2, potatoes and carrots $0.80. Cactus, sugar cane and pumpkins pay $1 and can run on their own.',
        'The 12 [custom crops](/wiki/crops) (strawberries, corn, oranges and more) grow on your plot and sell at `/sellcrops` for $2 to $16 each, more for 2 and 3 star harvests.',
        'Seeds, crafted items, gear (tools, armour, weapons), rank kit items, crate gear, dungeon loot and loot-only treasure (like the Heart of the Sea or Echo Shards) cannot be sold to the shop.',
        'Some things are buy-only, like emeralds, stone and netherite ingots.',
        `Ores pay by how rare they are: coal ${money(sells('Coal'))}, iron ingots ${money(sells('Iron Ingot'))}, gold ingots ${money(sells('Gold Ingot'))}, diamonds ${money(sells('Diamond'))}. Iron and gold nuggets sell for a ninth of an ingot.`,
        'Everything a bought spawner drops sells here, shulker shells, arrows and mob heads too. See [Spawners](/wiki/spawners) for what each spawner drops and earns.',
        ...(everythingElseLive
          ? []
          : [
              'Some things are not in the shop at all right now: raw iron and gold, netherite scrap, chests and torches. Craft them, or buy them from other players.',
            ]),
      ],
    },
    {
      type: 'table',
      caption: 'Some prices right now',
      head: ['Item', 'Buy', 'Sell'],
      rows: priceRows,
    },
    ...ironGoldTip,
    {
      type: 'p',
      text: 'We rebalance now and then, so the shop itself always has the latest price.',
    },
    { type: 'h3', text: 'Selling fast' },
    {
      type: 'commands',
      items: [
        { command: '/sellgui', description: 'A window to drop items into and sell.' },
        { command: '/sellall hand', description: 'Sell the stack in your hand.' },
        { command: '/sellall inventory', description: 'Sell everything sellable in your inventory.' },
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      text: '`/sellall inventory` sells **everything** the shop accepts, diamonds included. Put what you want to keep in a chest first.',
    },
    { type: 'callout', tone: 'info', text: '`/shop` does not work while you stand in the AFK pool.' },
    { type: 'h2', text: 'Seasons' },
    {
      type: 'p',
      text: 'The year has four seasons: **Winter, Spring, Summer and Autumn**, two weeks each. Every season the shop pays **50% more** for 8 random things you can farm: 3 crops, 2 ores and 3 mob drops. When the season ends the prices go back to normal and the next season picks new items.',
    },
    {
      type: 'list',
      items: [
        'Only sell prices go up. Buy prices never change.',
        'Only farmable items get picked: crops, common ores (no diamonds, netherite or emeralds) and mob drops. That is the time to fill your farm chests.',
        'You see the season when you join. `/season` shows the items, their normal and season price, and how long the season lasts.',
        'The price table above shows the normal prices. During a season, `/shop` shows the higher ones.',
      ],
    },
    {
      type: 'commands',
      items: [
        { command: '/season', description: 'The current season, its items and prices, and when it ends.' },
        { command: '/season list', description: 'The same in chat.' },
      ],
    },
    { type: 'h2', text: 'Fishing' },
    {
      type: 'p',
      text: 'Fishing pays about as much as mining: roughly **$1,100 an hour** with a starter rod and up to about **$2,800** with the best rod you can fish up. Sell at `/fishmarket` (the item shop pays only $1 a fish). Rods, bait and the minigames are on [Fishing](/wiki/fishing).',
    },
    { type: 'h2', text: 'Trading with players' },
    {
      type: 'commands',
      items: [
        { command: '/trade <player>', description: 'Opens a safe trade window for items, money, points and XP.' },
        { command: '/pay <player> <amount>', description: 'Send money straight away.' },
        { command: '/coinflip <amount> <heads|tails>', description: 'Bet money against another player.' },
      ],
    },
    {
      type: 'list',
      items: [
        '`/trade` works within 10 blocks. Requests run out after 60 seconds. When both sides accept, a 5 second countdown runs. Moving cancels the trade.',
        'Coinflip bets start at **$1,000**. The winner takes the pot minus a 5% tax. Only bet what you are happy to lose.',
        'For selling to lots of players, a chest shop beats trading one by one. See [Player shops](/wiki/player-shops).',
      ],
    },
    { type: 'h2', text: 'Where money goes' },
    {
      type: 'table',
      head: ['Spending', 'Cost'],
      rows: [
        ['Chest shop', '$100 to create, $50 per price change, 5% tax on every sale'],
        ['Shopping Mall stall', '$5,000 or $10,000 per 7 days'],
        ['Picture tags', '$10,000, $30,000 or $100,000 each'],
        ['Coinflip', '5% of every pot'],
      ],
    },
    { type: 'h2', text: 'Why the shop works like this' },
    {
      type: 'p',
      text: 'We want players to trade with each other. The server shop is a safety net, not the main market. Because it pays much less than it charges, a player who offers a bit more always wins, and farming or crafting it yourself is always worth it.',
    },
    {
      type: 'p',
      text: 'We also hunt for money loops, where you buy something, change it, and sell it back for a profit. When we find one we fix the price. If you find one, tell staff on Discord. Using it is glitch abuse under [rule 2.4](/wiki/rules).',
    },
    { type: 'h2', text: 'Earning tips' },
    {
      type: 'list',
      items: [
        'Mining is the steady earner at the start. Diamonds sell for $100 each.',
        `Do all ${DAILY_QUESTS.perDay} daily dungeon quests: you get ${DAILY_QUEST_BONUS} on top of the XP from each quest.`,
        'Claim `/rewards` every day and check `/levels` as your playtime grows. Level II already pays $500.',
        'Sell to players for more than the shop pays. Set up a [chest shop](/wiki/player-shops) in a Shopping Mall stall.',
        'Chest shops only work in the Shopping Mall, and a stall costs at least $5,000 a week. Until you can cover that, sell to the server shop or trade with `/trade`.',
      ],
    },
  ],
}
