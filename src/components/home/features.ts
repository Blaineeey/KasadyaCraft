import type { PixelIconName, Rarity } from '@/components/ui'

/**
 * Server features for the home page "crafting table".
 * Each feature has a pretend recipe (3x3 grid of icons, null = empty slot).
 * Every number and command here was checked against the live configs on
 * 2026-11-25 (see the INTERACTIVITY report): LuckPerms groups (plots.plot.N),
 * Essentials (starting-balance 250, warps), ToastedAFK (10 points / 1200 s),
 * ExcellentCrates (5 crates), DeluxeMenus DUNGEON/*.yml, BetterRTP, ODailyQuests.
 * The dungeon card covers every dungeon: /dungeon opens one menu with the Lab of Horrors and The Rootbound Foundry (1 to 5 players each),
 * the Endless Tower (any party size; it took Gloomhold Keep's place 2026-12-28, src/content/wiki/delve-facts.ts) and the open PvP world
 * Mossfall Ruins (2026-12-04). It stays one card
 * so the inventory keeps its nine slots.
 * 2026-11-27: the tags card covers picture tags (AlonsoTags, money) plus chat colours and glow (points), see wiki/tags.ts.
 * KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens by clicking the NPC.
 * Owner: INTERACTIVITY ENGINEER.
 */

export interface Feature {
  id: string
  name: string
  /** Result item shown in the output slot. */
  icon: PixelIconName
  rarity: Rarity
  /** 9 cells, row by row. */
  recipe: (PixelIconName | null)[]
  /** One short line under the title, tooltip style. */
  flavour: string
  /** 2-3 plain sentences. */
  body: string
  commands: string[]
  href: string
  linkLabel: string
}

const _ = null

export const features: Feature[] = [
  {
    id: 'plots',
    name: 'Your own plot',
    icon: 'plot',
    rarity: 'uncommon',
    recipe: [_, 'flag', _, _, 'house', _, 'grass', 'grass', 'grass'],
    flavour: 'Build it your way. Nobody can grief it.',
    body: 'Everyone gets 1 free plot in the plot world. Ranks raise the limit, up to 6 plots with MVP++. Build a base or a farm.',
    commands: ['/plot auto', '/plot home'],
    href: '/wiki/plots',
    linkLabel: 'Plots in the wiki',
  },
  {
    id: 'shops',
    name: 'Shops and the Mall',
    icon: 'shop',
    rarity: 'rare',
    recipe: ['coin', 'coin', 'coin', _, 'chest', _, 'emerald', _, 'emerald'],
    flavour: 'Sell to real players, not just the server.',
    body: 'You start with $250. The server shop buys back raw materials, but only for a quarter of its price. Players pay better: rent a stall in the Shopping Mall and run chest shops there.',
    commands: ['/shop', '/warp mall', '/trade'],
    href: '/wiki/player-shops',
    linkLabel: 'Player shops',
  },
  {
    id: 'quests',
    name: 'Daily quests',
    icon: 'quest',
    rarity: 'common',
    recipe: [_, 'book', _, 'star', 'check', 'star', _, 'coin', _],
    flavour: 'Something to do every single day.',
    body: 'New dungeon quests every day: hunt the monsters and bosses on your list for XP and a bonus, then grab your daily reward too.',
    commands: ['/dquests', '/rewards'],
    href: '/wiki/rewards',
    linkLabel: 'Rewards and quests',
  },
  {
    id: 'dungeon',
    name: 'Dungeons',
    icon: 'boss',
    rarity: 'epic',
    recipe: ['sword', _, 'shield', _, 'skull', _, 'potion', 'key', 'lantern'],
    flavour: 'Four dungeons. Big bosses. Bring friends.',
    body: 'The Lab of Horrors and The Rootbound Foundry, each with a boss at the end: go alone or bring up to 4 friends, and keep your items when you die. The Endless Tower has no top: climb floor after floor with any number of friends. Mossfall Ruins is the open PvP city. Type /dungeon to go to the Dungeon Master and pick one there (the tower has its own Tower Master: /dungeon tower), and craft dungeon weapons and armor at the Dungeon Merchant.',
    commands: ['/dungeon', '/codex', '/warp dungeon', '/dungeontrader'],
    href: '/wiki/delves',
    linkLabel: 'The delves',
  },
  {
    id: 'crates',
    name: 'Crates',
    icon: 'chest',
    rarity: 'rare',
    recipe: [_, 'key', _, 'key', 'chest', 'key', _, 'key', 'spawner'],
    flavour: 'Five crates. One key each. Open it.',
    body: 'The Vote, Resource, Trim, Epic and Spawner crates wait at the crates warp. Each one needs its own key. Get keys from /rewards, rank kits, playtime levels, or with Tokens in /keys.',
    commands: ['/warp crates', '/keys'],
    href: '/wiki/crates',
    linkLabel: 'Crates and keys',
  },
  {
    id: 'spawners',
    name: 'Spawners',
    icon: 'spawner',
    rarity: 'epic',
    recipe: [_, 'book', _, _, 'pickaxe', _, _, 'gem', _],
    flavour: 'Silk Touch it, take it home.',
    body: 'Found a spawner in the wild? Mine it with a Silk Touch diamond or netherite pickaxe and it is yours. Up to 2 spawners per chunk.',
    commands: ['/rtp'],
    href: '/wiki/spawners',
    linkLabel: 'Spawner rules',
  },
  {
    id: 'afk',
    name: 'AFK pool',
    icon: 'pool',
    rarity: 'uncommon',
    recipe: [_, _, _, 'coin', 'clock', 'coin', _, 'pool', _],
    flavour: 'Going to eat? Leave your player here.',
    body: 'Stand in the AFK pool and you earn 10 points every 20 minutes, even while you are away from the keyboard.',
    commands: ['/warp afk'],
    href: '/wiki/rewards',
    linkLabel: 'AFK rewards',
  },
  {
    id: 'tags',
    name: 'Tags and cosmetics',
    icon: 'tag',
    rarity: 'legendary',
    recipe: [_, 'coin', _, 'chat', 'tag', 'chat', _, 'coin', _],
    flavour: 'Show off in chat. Pure looks, no power.',
    body: 'Pick a picture tag that shows next to your name, in chat, the tab list and above your head. Tags cost in-game money; chat colours and glow cost points. None of them cost real money.',
    commands: ['/tags', '/colors', '/glow'],
    href: '/wiki/tags',
    linkLabel: 'Tags and cosmetics',
  },
  {
    id: 'wild',
    name: 'The wild',
    icon: 'map',
    rarity: 'common',
    recipe: ['grass', 'grass', 'grass', _, 'pickaxe', _, _, 'compass', _],
    flavour: 'Fresh land, ten thousand blocks of it.',
    body: 'Random-teleport into the wild for fresh land to explore and mine. Set homes so you can always get back. Members get 1 home, ranks get up to 10.',
    commands: ['/rtp', '/sethome', '/home', '/spawn'],
    href: '/wiki/commands',
    linkLabel: 'All commands',
  },
]
