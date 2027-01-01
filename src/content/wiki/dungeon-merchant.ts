import type { WikiPage } from '@/lib/content'
import { mapArmor, mapRaidChests, mapRecipes, mapSources } from '@/content/item-map'
import { TOWER } from './delve-facts'

/*
 * Sources (read-only, 2026-12-04): MC SERVER/DungeonTrader/build_dungeon_trader.py, the one generator of the dungeon drops and the
 * Dungeon Merchant, and what it put on live:
 * - DROPS (coins + boss relics, Nexo items in kasadyacraft/dungeon_drops.yml), KEYS / KEY_PRICE (64 Key Fragments, owner 2026-12-03),
 *   EXCHANGE (9 -> 1, one way up), TAVERN + TAVERN_PRICE (5 Gold + 1 relic; netherite, Sharpness V, Unbreaking III, Looting III,
 *   Sweeping Edge III; the axe Sharpness V, Unbreaking III, Efficiency V), CLERIC + CLERIC_PRICE (5 tiers).
 * - Drop lines: LOH_CHEST / LOH_CLEAR / LOH_MOBS (KasadyaDungeon config.yml, MythicMobs loh.yml), GH_CHEST (KasadyaDelves loot.yml
 *   extra: every delve chest and mimic), GH_CLEAR / RF_CLEAR (rewards.yml clear-drops A / C), MF_TIER / MF_BOSS (mossfall.yml).
 * - 2026-12-05 KasadyaDelves 1.8.0, The Rootbound Foundry: only dungeon items (loot.yml common_C / uncommon_C / rare_C, extra_C instead
 *   of extra, mob-drops.C), RF_CLEAR silver 4-6 / gold 1-2 55% / crest 25%, vault 2-3 silver; numbers in ./delve-facts.ts FOUNDRY_LOOT.
 * - In game: the villager at /warp dungeon (datapack kasadya_merchant), /dungeontrader, /dungeondrops, the Codex and /dungeon buttons.
 * - 2026-12-06 (owner: "make sure everything is used", "the boss fight drop is too low", "only one player can view it"): MATERIAL_EXCHANGE
 *   (the five Lab materials for coins, one way), LOH_CLEAR gold 35 / serum 15, GH_CLEAR gold 40 / crest 20, RF_CLEAR gold 65 / crest 30,
 *   MF_BOSS silver 2-4 always / gold 35 / relic 15, boss-loot coins 14 / 5 of about 128; EGG (KasadyaDelves 1.10.0 / KasadyaDungeon 1.5.0);
 *   KasadyaDelves 1.10.0 MerchantListener: every player gets their own copy of the trades, so many can trade at once.
 * - Dungeon loot rework (owner 2026-12-28; Desktop/MC SERVER/ItemRework/tools/concept.py MERCHANT_TABS, the item map src/content/item-map.ts):
 *   one Dungeon Merchant menu with tabs (Weapons, Armor, Tavern, Keys, Locksmith, Coins, Sell, Forge); the NPC opens it straight away, the
 *   Wandering Trader button goes. Weapons: Recipe Scroll + materials + 10 Gold Coins; armor: Armor Pattern + materials + coins (scrolls and
 *   patterns are used up). Tavern weapons 15 Gold Coins + a relic (was 5). Chamber Keys 24 / 40 / 64 Key Fragments (were all 64), the Star
 *   chest 4 picks. The Cleric Helmet trades went with the rework and came back 2027-01-01 (owner: "put them back"): same 5 tiers and
 *   prices, a Cleric Helmet button in the bottom-right corner of the merchant (DUNGEON/TraderCleric.yml). Gloomhold Keep is gone (GH_* lines); the Endless Tower
 *   milestones give Silver, Gold and the Regent's Crest.
 * Change the numbers here when the generator changes.
 */

const srcName = (id: string) => mapSources.find((s) => s.id === id)?.short ?? id
const needs = (ingredients: { item: string; n: number }[]) => ingredients.map((i) => `{{${i.item}}} ${i.n}`).join(', ')
const coinLine = (chest: string, coin: string) => {
  const line = mapRaidChests.find((c) => c.id === chest)?.lines.find((l) => l.item === coin)
  return line ? `${line.n} (${line.pct}%)` : '-'
}

export const dungeonMerchant: WikiPage = {
  slug: 'dungeon-merchant',
  title: 'Dungeon Merchant and drops',
  summary:
    'Dungeon Coins and boss relics from every dungeon, where they drop, and the Dungeon Merchant: one menu with tabs to craft the dungeon weapons and armor, buy Chamber Keys, Tavern weapons and the Cleric Helmet, use the Locksmith, change coins, sell Lab materials and forge Sharpness VI.',
  icon: 'trade',
  category: 'dungeon',
  order: 7,
  updated: '2027-01-01',
  keywords: [
    'dungeon merchant',
    'dungeon forge',
    '/dforge',
    'sharpness vi',
    'merchant',
    'trader',
    '/dungeontrader',
    '/dungeondrops',
    'dungeon coin',
    'bronze coin',
    'silver coin',
    'gold coin',
    'boss relic',
    "draedon's serum",
    "regent's crest",
    "reaper's skull pendant",
    "necromancer's phylactery",
    'eye of argos',
    'recipe scroll',
    'armor pattern',
    'craft',
    'weapons',
    'armor',
    'tavern weapons',
    'cleric helmet',
    'chamber key',
    'key fragment',
    'locksmith',
    'elytra',
    'material exchange',
    'infected flesh',
    'lab sample',
    'cobalt ingot',
    'mithril ingot',
    'soulsteel ingot',
  ],
  related: ['item-map', 'dungeon-items', 'dungeon', 'endless-tower', 'mossfall-ruins'],
  body: [
    {
      type: 'p',
      text: 'Every dungeon drops **Dungeon Coins**, and every boss has a **relic**. Bring them to the **Dungeon Merchant** at `/warp dungeon`. One menu holds everything, sorted into tabs: craft the dungeon weapons and armor from your Recipe Scrolls and Armor Patterns, buy Chamber Keys and Tavern weapons, decipher books at the Locksmith, change coins, sell your Lab materials and forge Sharpness VI.',
    },
    {
      type: 'table',
      caption: 'Where to find it',
      head: ['Way', 'How'],
      rows: [
        ['The merchant', 'The Dungeon Merchant at `/warp dungeon`, next to the Codex NPC. A click opens its menu.'],
        ['From anywhere', '`/dungeontrader` shows the same tabs, with every price and reward'],
        ['Dungeon Forge', '`/dforge`, or the Forge tab: Sharpness VI for 45 Gold Coins (see below)'],
        ['From the menus', "The Dungeon Merchant button in the Dungeon Master's menu and in the Dungeon Codex (`/codex`)"],
        [
          'Every drop in one menu',
          '`/dungeondrops`: 7 pages with every dungeon drop (coins, relics, Pet Eggs, Lab items, materials, cores, Recipe Scrolls, Armor Patterns, enchanting items), where it drops and what it is for',
        ],
      ],
    },
    {
      type: 'table',
      caption: 'The tabs',
      head: ['Tab', 'What you do there'],
      rows: [
        ['Weapons', 'Craft a dungeon weapon: its Recipe Scroll, materials and 10 Gold Dungeon Coins. See [Weapons](#weapons).'],
        ['Armor', 'Craft one piece of dungeon armor: its Armor Pattern, materials and Dungeon Coins. See [Armor](#armor).'],
        ['Tavern', 'The seven Tavern weapons: 15 Gold Dungeon Coins and a boss relic each.'],
        ['Keys', `Chamber Keys for the Lab raid chests: ${mapRaidChests.map((c) => `${c.name} ${c.fragments}`).join(', ')} Key Fragments.`],
        ['Locksmith', 'The same trades as `/locksmith`: decipher Undeciphered Books, and trade Raw Hextech, Warden Ingots and Hextech Crystals.'],
        ['Coins', '9 Bronze = 1 Silver, 9 Silver = 1 Gold, 30 Gold = an Elytra.'],
        ['Sell', 'Sell Lab materials for coins.'],
        ['Forge', 'Sharpness V to Sharpness VI for 45 Gold Dungeon Coins.'],
      ],
    },
    { type: 'h2', text: 'Dungeon Coins' },
    {
      type: 'table',
      caption: 'Three coins, one way up',
      head: ['Coin', 'Rarity', 'Worth', 'Where it drops'],
      rows: [
        ['{{coin-bronze}} Bronze Dungeon Coin', 'Common', '1', 'Monsters and chests of every dungeon'],
        [
          '{{coin-silver}} Silver Dungeon Coin',
          'Uncommon',
          '9 Bronze',
          'Every paid clear, the Mossfall bosses, some chests, the outer Mossfall rings, the chests and monsters of The Rootbound Foundry, every Endless Tower milestone and the Diamond raid chest',
        ],
        [
          '{{coin-gold}} Gold Dungeon Coin',
          'Rare',
          '9 Silver',
          'Paid clears and the Mossfall bosses (a chance each time), rare chests and wardens of The Rootbound Foundry, Endless Tower milestones and the Emerald and Star raid chests',
        ],
      ],
    },
    {
      type: 'p',
      text: 'The Coins tab changes 9 Bronze into 1 Silver and 9 Silver into 1 Gold. It does not change them back. 30 Gold Coins buy an **Elytra** there too. Coins cannot be sold to `/shop`.',
    },
    { type: 'h2', text: 'Boss relics' },
    {
      type: 'table',
      caption: 'Epic items, one for each boss',
      head: ['Relic', 'Drops from', 'Needed for'],
      rows: [
        ["{{draedons-serum}} Draedon's Serum", 'Draedon, Lab of Horrors (paid clears, 15%)', 'Baruka, Kirly'],
        [
          "{{regents-crest}} Regent's Crest",
          `The Rootbound Foundry (paid clears 30%, rare chests 6%) and the Endless Tower (every ${TOWER.milestone.every}th floor, 15%)`,
          'Celestial Staff, Cleric Helmet V',
        ],
        ["{{reapers-pendant}} Reaper's Skull Pendant", 'The Reaper, Mossfall Ruins (15%)', 'Bloodmoon'],
        ["{{necromancers-phylactery}} Necromancer's Phylactery", 'The Necromancer, Mossfall Ruins (15%)', 'Twilight Grandstaff, Cleric Helmet IV'],
        ['{{eye-of-argos}} Eye of Argos', 'Argos, Mossfall Ruins (15%)', 'Axe, Kuzans Wrath'],
      ],
    },
    {
      type: 'p',
      text: 'Every helper rolls a Mossfall boss’s own drops: at full chance from 25% of its damage, less below that. See [Mossfall Ruins](/wiki/mossfall-ruins).',
    },
    { type: 'h2', text: 'Weapons' },
    {
      type: 'p',
      text: 'Every dungeon has its own weapons. Each one needs its **Recipe Scroll** (a rare drop of that dungeon), the dungeon’s materials and **10 Gold Dungeon Coins**. The scroll and everything else are used up. All of them have netherite stats, and from Tier II on one custom enchant is built in. Higher tiers need more: Tier I 24 materials and 2 cores, Tier II 40 and 4, Tier III 64 and 6, Tier IV 96 and 8.',
    },
    {
      type: 'table',
      caption: 'Weapons tab: what each recipe needs',
      head: ['Weapon', 'Dungeon', 'Tier', 'Enchants', 'Needs'],
      rows: mapRecipes.map((r) => [`{{${r.key}}} **${r.name}** (${r.type.toLowerCase()})`, srcName(r.src), String(r.tier), r.enchants, needs(r.ingredients)]),
    },
    {
      type: 'p',
      text: 'Where each Recipe Scroll and material drops: [Item map](/wiki/item-map).',
    },
    { type: 'h2', text: 'Armor' },
    {
      type: 'p',
      text: 'Five armor sets, one for each kind of dungeon. One **Armor Pattern** crafts one piece (helmet, chestplate, leggings or boots), so a full set takes four patterns. The pattern is used up.',
    },
    {
      type: 'table',
      caption: 'Armor tab: one piece',
      head: ['Set', 'Dungeon', 'Tier', 'Stats', 'Needs (each piece)'],
      rows: mapArmor.map((a) => [`{{${a.pieces[1]}}} **${a.name}**`, srcName(a.src), String(a.tier), a.enchants, needs(a.ingredients)]),
    },
    { type: 'h2', text: 'Tavern weapons' },
    {
      type: 'table',
      caption: 'Each costs 15 Gold Dungeon Coins and one relic',
      head: ['Weapon', 'Relic'],
      rows: [
        ['Axe', '{{eye-of-argos}} Eye of Argos'],
        ['Baruka', "{{draedons-serum}} Draedon's Serum"],
        ['Bloodmoon', "{{reapers-pendant}} Reaper's Skull Pendant"],
        ['Celestial Staff', "{{regents-crest}} Regent's Crest"],
        ['Kirly', "{{draedons-serum}} Draedon's Serum"],
        ['Kuzans Wrath', '{{eye-of-argos}} Eye of Argos'],
        ['Twilight Grandstaff', "{{necromancers-phylactery}} Necromancer's Phylactery"],
      ],
    },
    {
      type: 'p',
      text: 'All of them are netherite with their own look. The swords and staffs have Sharpness V, Unbreaking III, Looting III and Sweeping Edge III. The Axe has Sharpness V, Unbreaking III and Efficiency V.',
    },
    { type: 'h2', text: 'Cleric Helmet' },
    {
      type: 'p',
      text: 'Click the **Cleric Helmet** in the bottom-right corner of the Dungeon Merchant.',
    },
    {
      type: 'table',
      caption: 'A netherite helmet in five tiers. From tier II on you hand in the tier before it.',
      head: ['Tier', 'Price', 'Enchantments'],
      rows: [
        ['I', '{{coin-bronze}} {{coin-silver}} 32 Bronze and 4 Silver Dungeon Coins', 'Protection II, Unbreaking II'],
        ['II', 'Cleric Helmet I and 2 Gold Dungeon Coins', 'Protection III, Unbreaking III'],
        ['III', 'Cleric Helmet II and 3 Gold Dungeon Coins', 'Protection IV, Unbreaking III'],
        ['IV', "Cleric Helmet III and a {{necromancers-phylactery}} Necromancer's Phylactery", 'Protection IV, Unbreaking III, Respiration III, Aqua Affinity'],
        ['V', "Cleric Helmet IV and a {{regents-crest}} Regent's Crest", 'Protection IV, Unbreaking III, Respiration III, Aqua Affinity, Mending'],
      ],
    },
    {
      type: 'p',
      text: 'Enchants you added yourself are lost when you upgrade.',
    },
    { type: 'h2', text: 'Chamber Keys' },
    {
      type: 'table',
      caption: 'Keys tab: the keys of the raid chests behind Draedon',
      head: ['Key', 'Opens', 'Price'],
      rows: mapRaidChests.map((c) => [
        `{{${c.key}}} ${c.name} Chamber Key`,
        `${c.name === 'Emerald' ? 'An' : 'A'} ${c.name} raid chest (${c.picks} items)`,
        `{{key-fragment}} ${c.fragments} Key Fragments`,
      ]),
    },
    {
      type: 'p',
      text: 'Each chest holds different loot, and the Star chest the best. Key Fragments come from the Lab of Horrors supply chests, from The Rootbound Foundry and from the monsters and bosses of Mossfall Ruins, with no daily limit there. What the raid chests hold: [Lab of Horrors items](/wiki/dungeon-items#drop-tables).',
    },
    { type: 'h2', text: 'Locksmith' },
    {
      type: 'p',
      text: 'The Locksmith tab has the same trades as `/locksmith`: decipher Undeciphered Books into enchanted books, and trade Raw Hextech, Warden Ingots and Hextech Crystals for crate keys or the [HEXTECH] chat tag. Every trade: [Lab of Horrors items](/wiki/dungeon-items#decipher-and-trade).',
    },
    { type: 'h2', text: 'Sell' },
    {
      type: 'table',
      caption: 'The Lab materials, one way into coins',
      head: ['You give', 'You get', 'Where they drop'],
      rows: [
        ['{{infected-flesh}} 16 Infected Flesh', '{{coin-bronze}} 1 Bronze Dungeon Coin', 'Lab monsters, Mossfall monsters and bosses'],
        ['{{lab-sample}} 12 Lab Samples', '{{coin-silver}} 1 Silver Dungeon Coin', 'Raid chests, Mossfall monsters and bosses'],
        ['{{cobalt-ingot}} 12 Cobalt Ingots', '{{coin-silver}} 1 Silver Dungeon Coin', 'Lab supply and raid chests, Mossfall'],
        ['{{mithril-ingot}} 4 Mithril Ingots', '{{coin-silver}} 1 Silver Dungeon Coin', 'Lab supply and raid chests, Mossfall'],
        ['{{soulsteel-ingot}} 8 Soulsteel Ingots', '{{coin-gold}} 1 Gold Dungeon Coin', 'Star raid chests, Mossfall tier IV and bosses'],
      ],
    },
    {
      type: 'p',
      text: 'Keep some for crafting: the Lab weapons and the Hexbound armor need these materials. Every dungeon drop has a use: see [Lab of Horrors items](/wiki/dungeon-items) and the [Item map](/wiki/item-map).',
    },
    { type: 'h2', text: 'Dungeon Forge' },
    {
      type: 'p',
      text: 'Hold a **Sharpness V** sword or axe and open the Forge with `/dforge` (or the Forge tab). For {{coin-gold}} **45 Gold Dungeon Coins** it becomes **Sharpness VI**: about +0.5 damage per hit over V. Every other enchant stays, custom enchants too. You confirm first, and nothing is taken if the weapon or the coins are not right when you tap Yes. A weapon below Sharpness V has to be enchanted to V first, and each weapon can be forged once.',
    },
    { type: 'h2', text: 'Drops by dungeon' },
    {
      type: 'table',
      caption: 'Coins and relics. Each line rolls on its own. Paid clears go into the vault (delve) or the rewards room (Lab of Horrors).',
      head: ['Dungeon', 'Chests', 'Monsters', 'Paid clear, milestone or boss'],
      rows: [
        [
          '[Lab of Horrors](/wiki/dungeon)',
          `Supply chests: 1 to 3 Bronze (50%), 1 Silver (5%). Raid chests: Silver ${coinLine('diamond', 'coin-silver')} in the Diamond chest, Gold ${coinLine('emerald', 'coin-gold')} in the Emerald and ${coinLine('star', 'coin-gold')} in the Star chest`,
          'Bronze 5 to 30% a kill. Draedon Disciple: 1 to 2 Bronze (60%), 1 Silver (8%)',
          "1 to 3 Silver, 1 Gold (35%), Draedon's Serum (15%), a Pet Egg",
        ],
        [
          '[The Rootbound Foundry](/wiki/rootbound-foundry)',
          'Only dungeon items. Every chest and mimic: 1 or 2 Bronze (60%), 1 Silver (8%) on top; rare rolls: 1 Gold (22%), Regent’s Crest (6%)',
          'Troops: 1 or 2 Bronze (12%), 1 Silver (1.5%). Elites: 2 to 4 Bronze (50%), 1 Silver (15%). Wardens: 1 Silver (60%), 1 Gold (4%)',
          "4 to 6 Silver, 1 or 2 Gold (65%), Regent's Crest (30%), a Pet Egg, and 2 or 3 Silver in the vault",
        ],
        [
          `[${TOWER.name}](/wiki/${TOWER.slug})`,
          'None',
          'No coins: the materials of each theme',
          `Every ${TOWER.milestone.every}th floor, once a day: ${TOWER.milestone.loot}`,
        ],
        [
          '[Mossfall Ruins](/wiki/mossfall-ruins)',
          'None',
          'Bronze 6 to 12% a kill (more in the outer rings), Silver up to 1.5% from ring II on',
          'Each boss: 2 to 4 Silver (always), 1 Gold (35%), its relic (15%), a Pet Egg, plus boss loot rolls with more Silver and Gold',
        ],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'How long does it take?',
      text: 'A busy player earns about 200 to 250 Bronze worth a day in each dungeon, and more in The Rootbound Foundry, our hardest. At that pace the 15 Gold Coins of a Tavern weapon (1,215 Bronze worth) take about five days of play, and the 10 Gold Coins of a new weapon three to four, on top of its Recipe Scroll and materials.',
    },
  ],
}
