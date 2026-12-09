import type { WikiPage } from '@/lib/content'

/*
 * Sources (read-only, 2026-12-10). zSpawner is gone (zSpawner-4.2.2.jar.disabled); spawners are UpgradeableSpawners 5.0.2:
 * - UpgradeableSpawners/config.yml: worlds_list [world] (the Wild overworld only), spawner.item.cost 100000 (empty spawner),
 *   only-owner true, visitor-break false, entity-change true, silktouch enabled (DIAMOND_PICKAXE, NETHERITE_PICKAXE, chance 100),
 *   vanilla.egg false, teleportation cost 200, protection.anti-explosive true, limit.max-per-chunk 5, limit.period 1h,
 *   command alias /spawners (= upgradeablespawners list).
 * - levels.yml: spawn_interval 60 s -> 10 s (10 upgrades, $1,000-$8,000, $40,000), spawn_amount 3 -> 5 ($8,000),
 *   period_amount 60 -> 720 mobs an hour ($3,000-$9,000, $32,000), player_range 16 -> 35 ($3,000), nearby_entities 8 -> 20
 *   ($9,000); all upgrades $92,000.
 * - entities.yml: the 22 mobs that can be bought (enabled, cost) and their drops (replace: true), set 2026-12-10 by
 *   /root/econ/r1210/rework.py (owner: "adjust the mob drops based on the spawner rarity so everything is really connected").
 *   Value per mob = (100k spawner + mob price + ~70k output upgrades) / (720 mobs an hour x 105 h), Shulker capped at $24.
 *   Every drop has a sell price in a /shop section that is switched on. Per-hour figures = 720 mobs x base shop prices.
 * - LuckPerms: uspawners.spawners.N default 2, vip 3, vip+ 4, mvp 5, mvp+ 6, mvp++ 8; uspawners.setting.butcher(-mode) vip and up.
 * - DeluxeMenus SPAWNER/Upgradeable.yml: /buyspawner, "Empty Spawner ... Not on plots", $100,000; Skript spawnershop.sk opens it
 *   from the SPAWNERS button in /shop.
 * - ExcellentCrates spawner_crate.yml: `upgradeablespawners admin give` pig, chicken, sheep, zombie, skeleton, spider, cow.
 */
export const spawners: WikiPage = {
  slug: 'spawners',
  title: 'Spawners',
  summary: 'Buy an empty spawner for $100,000, place it in the Wild, pick any mob from Common to Mythic and upgrade it. Rarer mobs drop loot worth more, and everything they drop sells in /shop.',
  icon: 'spawner',
  category: 'features',
  order: 6,
  updated: '2026-12-10',
  keywords: [
    'spawner',
    'spawners',
    '/buyspawner',
    '/spawners',
    'upgradeable spawners',
    'spawner upgrades',
    'spawner drops',
    'butcher mode',
    'silk touch',
    'mob spawner',
    'grinder',
    'mob farm',
    'chunk limit',
    'iron golem spawner',
    'shulker spawner',
  ],
  related: ['economy', 'crates', 'ranks', 'world-and-warps'],
  body: [
    {
      type: 'p',
      text: 'Spawners on KasadyaCraft are upgradeable. You buy one, choose its mob and level it up. Rarer mobs cost more and drop loot worth more, and everything a spawner drops sells in `/shop`.',
    },
    { type: 'h2', text: 'Getting a spawner' },
    {
      type: 'steps',
      items: [
        {
          title: 'Buy an empty spawner',
          text: 'Open the Spawner Shop with `/buyspawner`, or click SPAWNERS in `/shop`. An empty spawner costs **$100,000**.',
          command: '/buyspawner',
        },
        {
          title: 'Place it in the Wild',
          text: 'Spawners only work in the Wild overworld. They do not work on plots, in the Shopping Mall or at spawn.',
        },
        {
          title: 'Pick a mob',
          text: 'Right-click the spawner and buy any mob from the list below. You can switch to another mob later in the same menu.',
        },
        {
          title: 'Upgrade it',
          text: 'Buy upgrades in the same menu to spawn faster and make more mobs every hour.',
        },
      ],
    },
    {
      type: 'p',
      text: 'The Spawner crate at `/warp crates` gives a ready pig, chicken, sheep, zombie, skeleton, spider or cow spawner. Its keys cost 150 Tokens in `/keys`, and playtime level XXVII hands you one. See [Crates and keys](/wiki/crates).',
    },
    { type: 'h2', text: 'Rarity, drops and earnings' },
    {
      type: 'p',
      text: 'The rarer the mob, the more it costs and the more its drops are worth. A new spawner makes up to 60 mobs an hour. Fully upgraded, it makes 720.',
    },
    {
      type: 'table',
      caption: 'What each spawner mob drops, and roughly what a fully upgraded spawner earns an hour at base shop prices',
      head: ['Mob', 'Rarity', 'Mob price', 'Drops per mob', 'Fully upgraded'],
      rows: [
        ['Pig', 'Common', '$10,000', '3-5 raw porkchops, 1-2 carrots', '~$1,730 an hour'],
        ['Chicken', 'Common', '$10,000', '3-4 feathers, 1-2 raw chicken, 1-3 eggs', '~$1,690 an hour'],
        ['Rabbit', 'Common', '$10,000', "2-3 rabbit hide, 1-2 raw rabbit, rabbit's foot (25%), carrot (25%)", '~$1,730 an hour'],
        ['Zombie', 'Common', '$10,000', '3-5 rotten flesh, iron ingot (15%), potato (40%), carrot (40%)', '~$1,720 an hour'],
        ['Skeleton', 'Common', '$10,000', '3-5 bones, 2-4 arrows, coal (25%)', '~$1,760 an hour'],
        ['Spider', 'Common', '$10,000', '4-6 string, 1-3 spider eyes', '~$1,690 an hour'],
        ['Cave Spider', 'Common', '$10,000', '3-5 string, 2-4 spider eyes', '~$1,660 an hour'],
        ['Drowned', 'Common', '$10,000', '2-4 rotten flesh, 1-2 copper ingots (60%), cod (25%)', '~$1,690 an hour'],
        ['Sheep', 'Uncommon', '$45,000', '5-7 white wool, 1-3 raw mutton', '~$2,090 an hour'],
        ['Creeper', 'Uncommon', '$50,000', '2-4 gunpowder, creeper head (1%)', '~$2,200 an hour'],
        ['Enderman', 'Uncommon', '$50,000', '2-3 ender pearls, 1-2 end stone', '~$2,120 an hour'],
        ['Squid', 'Uncommon', '$55,000', '3-5 ink sacs, glow ink sac (30%), cod (50%)', '~$2,120 an hour'],
        ['Cow', 'Uncommon', '$65,000', '1-3 leather, 2-3 raw beef', '~$2,270 an hour'],
        ['Magma Cube', 'Uncommon', '$65,000', '2-3 magma cream', '~$2,160 an hour'],
        ['Blaze', 'Rare', '$80,000', '2 blaze rods, glowstone dust (40%)', '~$2,390 an hour'],
        ['Guardian', 'Rare', '$80,000', '3-4 prismarine shards, 1-3 prismarine crystals, cod (90%)', '~$2,380 an hour'],
        ['Zombified Piglin', 'Rare', '$85,000', '1-3 rotten flesh, 2-4 gold nuggets, gold ingot (15%)', '~$2,430 an hour'],
        ['Wither Skeleton', 'Epic', '$210,000', '1 coal, 2-5 bones, wither skeleton skull (2%)', '~$3,620 an hour'],
        ['Breeze', 'Epic', '$215,000', '2-3 breeze rods', '~$3,600 an hour'],
        ['Slime', 'Epic', '$250,000', '8-10 slime balls', '~$3,890 an hour'],
        ['Iron Golem', 'Legendary', '$460,000', '1-2 iron ingots, 1-2 iron nuggets, 0-2 poppies', '~$6,010 an hour'],
        ['Shulker', 'Mythic', '$5,000,000', '2-4 shulker shells', '~$17,280 an hour'],
      ],
    },
    {
      type: 'list',
      items: [
        'Every drop in the table sells in `/shop`, shulker shells, arrows and mob heads included.',
        'Fully upgraded, every spawner earns back what it cost (the spawner, the mob and all upgrades) in about 100 hours of running. The Shulker is a prestige spawner and takes about 300.',
        'Seasons can raise the price of some drops by 50%. Check `/season`.',
      ],
    },
    { type: 'h2', text: 'Upgrades' },
    {
      type: 'table',
      caption: 'Spawner upgrades, all bought in the spawner menu',
      head: ['Upgrade', 'Start', 'Max', 'Cost'],
      rows: [
        ['Spawns per hour', '60 mobs', '720 mobs', '$3,000 to $9,000 a level, $32,000 in all'],
        ['Spawn interval', 'every 60 s', 'every 10 s', '$1,000 to $8,000 a level, $40,000 in all'],
        ['Spawn amount', '3 mobs', '5 mobs', '$3,000 and $5,000'],
        ['Player range', '16 blocks', '35 blocks', '$500 to $1,500 a level, $3,000 in all'],
        ['Nearby entities', '8', '20', '$2,000 to $4,000 a level, $9,000 in all'],
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Spawns per hour comes first',
      text: 'A spawner stops for the rest of the hour once it reaches its hourly limit, so raise **Spawns per hour** before anything else. Every upgrade together costs $92,000.',
    },
    { type: 'h2', text: 'Rules and limits' },
    {
      type: 'table',
      caption: 'How many spawners you can own',
      head: ['Rank', 'Spawners'],
      rows: [
        ['Default', '2'],
        ['VIP', '3'],
        ['VIP+', '4'],
        ['MVP', '5'],
        ['MVP+', '6'],
        ['MVP++', '8'],
      ],
    },
    {
      type: 'list',
      items: [
        'At most **5 spawners in one chunk**.',
        'Only you can open or mine your spawner. Other players cannot break it.',
        'To move it, mine it with a **Silk Touch diamond or netherite pickaxe**.',
        'Explosions do not break spawners.',
        'Spawn eggs cannot change the mob. Use the spawner menu.',
        'A spawner only runs while you are within its range: 16 blocks, up to 35 with upgrades.',
        '`/spawners` lists your spawners. Teleporting to one costs $200.',
      ],
    },
    { type: 'h2', text: 'Butcher mode' },
    {
      type: 'p',
      text: '**VIP and up** can turn on butcher mode in the spawner menu. The spawner then kills its own mobs and drops their loot, so you need no grinder. Without it, kill the mobs yourself.',
    },
  ],
}
