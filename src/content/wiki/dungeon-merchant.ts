import type { WikiPage } from '@/lib/content'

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
 * Change the numbers here when the generator changes.
 */

export const dungeonMerchant: WikiPage = {
  slug: 'dungeon-merchant',
  title: 'Dungeon Merchant and drops',
  summary:
    'Dungeon Coins and boss relics from every dungeon, where they drop, and what the Dungeon Merchant trades for them: Chamber Keys, Tavern weapons and the Cleric Helmet. It also buys your Lab materials for coins.',
  icon: 'trade',
  category: 'dungeon',
  order: 7,
  updated: '2026-12-22',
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
    'tavern weapons',
    'cleric helmet',
    'chamber key',
    'key fragment',
    'material exchange',
    'infected flesh',
    'lab sample',
    'cobalt ingot',
    'mithril ingot',
    'soulsteel ingot',
  ],
  related: ['dungeon-items', 'dungeon', 'delves', 'mossfall-ruins'],
  body: [
    {
      type: 'p',
      text: 'Every dungeon drops **Dungeon Coins**, and every boss has a **relic**. Bring them to the **Dungeon Merchant** at `/warp dungeon` and trade them for Chamber Keys, netherite Tavern weapons and the Cleric Helmet. It also buys the Lab materials you have left over. It is a real villager trade screen: put the items in, take the reward. Any number of players can trade with it at the same time.',
    },
    {
      type: 'table',
      caption: 'Where to find it',
      head: ['Way', 'How'],
      rows: [
        ['The merchant', 'The villager at `/warp dungeon`, next to the Codex NPC'],
        ['From anywhere', '`/dungeontrader` shows every trade, sorted into tabs, with the price and the reward'],
        ['Dungeon Forge', '`/dforge`, or the Forge button at the merchant: Sharpness VI for 45 Gold Coins (see below)'],
        ['From the menus', 'The Dungeon Merchant button in the Dungeon Master\'s menu and in the Dungeon Codex (`/codex`)'],
        ['Every drop on one page', '`/dungeondrops`: each coin, relic and Lab material, where it drops and what it is for'],
      ],
    },
    { type: 'h2', text: 'Dungeon Coins' },
    {
      type: 'table',
      caption: 'Three coins, one way up',
      head: ['Coin', 'Rarity', 'Worth', 'Where it drops'],
      rows: [
        ['{{coin-bronze}} Bronze Dungeon Coin', 'Common', '1', 'Monsters and chests of every dungeon'],
        ['{{coin-silver}} Silver Dungeon Coin', 'Uncommon', '9 Bronze', 'Every paid clear, the Mossfall bosses, some chests, the outer Mossfall rings, and the chests and monsters of The Rootbound Foundry'],
        ['{{coin-gold}} Gold Dungeon Coin', 'Rare', '9 Silver', 'Paid clears and the Mossfall bosses (a chance each time), rare chests and wardens of The Rootbound Foundry'],
      ],
    },
    {
      type: 'p',
      text: 'The merchant changes 9 Bronze into 1 Silver and 9 Silver into 1 Gold. It does not change them back. Coins cannot be sold to `/shop`.',
    },
    { type: 'h2', text: 'Boss relics' },
    {
      type: 'table',
      caption: 'Epic items, one for each boss',
      head: ['Relic', 'Drops from', 'Needed for'],
      rows: [
        ["{{draedons-serum}} Draedon's Serum", 'Draedon, Lab of Horrors (paid clears, 15%)', 'Baruka, Kirly'],
        ["{{regents-crest}} Regent's Crest", 'Gloomhold Keep (paid clears, 20%) and The Rootbound Foundry (paid clears 30%, rare chests 6%)', 'Celestial Staff, Cleric Helmet V'],
        ["{{reapers-pendant}} Reaper's Skull Pendant", 'The Reaper, Mossfall Ruins (15%)', 'Bloodmoon'],
        ["{{necromancers-phylactery}} Necromancer's Phylactery", 'The Necromancer, Mossfall Ruins (15%)', 'Twilight Grandstaff, Cleric Helmet IV'],
        ['{{eye-of-argos}} Eye of Argos', 'Argos, Mossfall Ruins (15%)', 'Axe, Kuzans Wrath'],
      ],
    },
    {
      type: 'p',
      text: 'Every helper rolls a Mossfall boss’s own drops: at full chance from 25% of its damage, less below that. See [Mossfall Ruins](/wiki/mossfall-ruins).',
    },
    { type: 'h2', text: 'Trades' },
    { type: 'h3', text: 'Chamber Keys' },
    {
      type: 'table',
      caption: 'The keys of the raid chests behind Draedon',
      head: ['Key', 'Opens', 'Price'],
      rows: [
        ['{{key-diamond}} Diamond Chamber Key', 'A Diamond raid chest (2 items)', '{{key-fragment}} 64 Key Fragments'],
        ['{{key-emerald}} Emerald Chamber Key', 'An Emerald raid chest (3 items)', '{{key-fragment}} 64 Key Fragments'],
        ['{{key-star}} Star Chamber Key', 'A Star raid chest (3 items)', '{{key-fragment}} 64 Key Fragments'],
      ],
    },
    {
      type: 'p',
      text: 'Key Fragments come from the Lab of Horrors supply chests and from the monsters and bosses of Mossfall Ruins, with no daily limit there. The Locksmith no longer makes keys. What the raid chests hold: [Lab of Horrors](/wiki/dungeon).',
    },
    { type: 'h3', text: 'Material Exchange' },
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
      text: 'Undeciphered Books, Raw Hextech, Warden Ingots and Hextech Crystals go to the [Locksmith](/wiki/locksmith) instead. Every dungeon drop now has a use: see [Dungeon items](/wiki/dungeon-items).',
    },
    { type: 'h3', text: 'Tavern weapons' },
    {
      type: 'table',
      caption: 'Each costs 5 Gold Dungeon Coins and one relic',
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
    { type: 'h3', text: 'Cleric Helmet' },
    {
      type: 'table',
      caption: 'A netherite helmet in five tiers. From tier II on you hand in the tier before it.',
      head: ['Tier', 'Price', 'Enchantments'],
      rows: [
        ['I', '{{coin-bronze}} {{coin-silver}} 32 Bronze and 4 Silver Dungeon Coins', 'Protection II, Unbreaking II'],
        ['II', 'Cleric Helmet I and 2 Gold Dungeon Coins', 'Protection III, Unbreaking III'],
        ['III', 'Cleric Helmet II and 3 Gold Dungeon Coins', 'Protection IV, Unbreaking III'],
        ['IV', "Cleric Helmet III and a Necromancer's Phylactery", 'Protection IV, Unbreaking III, Respiration III, Aqua Affinity'],
        ['V', "Cleric Helmet IV and a Regent's Crest", 'Protection IV, Unbreaking III, Respiration III, Aqua Affinity, Mending'],
      ],
    },
    { type: 'h2', text: 'Dungeon Forge' },
    {
      type: 'p',
      text: 'Hold a **Sharpness V** sword or axe and open the Forge with `/dforge` (or the Forge button at the merchant). For {{coin-gold}} **45 Gold Dungeon Coins** it becomes **Sharpness VI**: about +0.5 damage per hit over V. Every other enchant stays, custom enchants too. You confirm first, and nothing is taken if the weapon or the coins are not right when you tap Yes. A weapon below Sharpness V has to be enchanted to V first, and each weapon can be forged once.',
    },
    { type: 'h2', text: 'Drops by dungeon' },
    {
      type: 'table',
      caption: 'Each line rolls on its own. Paid clears go into the vault (delves) or the rewards room (Lab of Horrors).',
      head: ['Dungeon', 'Chests', 'Monsters', 'Paid clear or boss'],
      rows: [
        [
          '[Lab of Horrors](/wiki/dungeon)',
          'Supply chests: 1 to 3 Bronze (50%), 1 Silver (5%)',
          'Bronze 5 to 30% a kill. Draedon Disciple: 1 to 2 Bronze (60%), 1 Silver (8%)',
          "1 to 3 Silver, 1 Gold (35%), Draedon's Serum (15%), a Pet Egg",
        ],
        [
          '[Gloomhold Keep](/wiki/gloomhold-keep)',
          'Every chest and mimic: 1 to 3 Bronze (50%), 1 Silver (6%)',
          'None',
          "2 to 4 Silver, 1 Gold (40%), Regent's Crest (20%), a Pet Egg",
        ],
        [
          '[The Rootbound Foundry](/wiki/rootbound-foundry)',
          'Only dungeon items. Every chest and mimic: 1 or 2 Bronze (60%), 1 Silver (8%) on top; rare rolls: 1 Gold (22%), Regent’s Crest (6%)',
          'Troops: 1 or 2 Bronze (12%), 1 Silver (1.5%). Elites: 2 to 4 Bronze (50%), 1 Silver (15%). Wardens: 1 Silver (60%), 1 Gold (4%)',
          "4 to 6 Silver, 1 or 2 Gold (65%), Regent's Crest (30%), a Pet Egg, and 2 or 3 Silver in the vault",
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
      text: 'A busy player earns about 200 to 250 Bronze worth a day in each dungeon, and more in The Rootbound Foundry, our hardest. A Tavern weapon takes two to three days of play, the Cleric Helmet V about two weeks.',
    },
  ],
}
