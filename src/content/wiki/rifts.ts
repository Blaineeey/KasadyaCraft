import type { WikiPage } from '@/lib/content'

/*
 * Sources (read-only, live survival plugins/KasadyaRifts/config.yml, KasadyaRifts 1.3.0, 2026-12-30):
 * - worlds [world]; interval 60-120 min, spawn-chance 0.3, min-players 3; spot 45-90 blocks from a random player, 300+ from spawn,
 *   never on or within 1 chunk of guild land, not on builds; wait 15 min, fight 15 min from the first wave; activate radius 12.
 * - variants portal 50 / inside 50. Portal rift: PvP ON, mobs come out of the portal (deaths in the Wild drop items as usual).
 *   Inside rift: world rifts, arenas Amethyst Hollow / Void Sanctum / Shattered Spire, max 12 inside, PvP OFF, keep items on death,
 *   back at the portal and step in again; nobody inside for 30 s = closed, no loot.
 * - 4 waves (+2 mobs per extra player near, max +8), waves get stronger (health +35 %, damage +15 % per wave), 8 %+ elite mobs,
 *   then the Rift Harvester (1,560 health solo, more per extra player; phase 2 at half health hits harder + adds).
 * - loot: >= 5 % of the damage and >= 30 damage. Champion = top damage; Rift Fighter = 20 %+; Rift Helper = the rest (labels below).
 *   Players who are offline get it at their next join. /rift, /rift track (2 min action-bar arrow).
 * - announce: title + sound within 200 blocks, KasadyaAlerts in-game bc + Discord (memory kasadya-alerts, 1.1.0).
 */

export const rifts: WikiPage = {
  slug: 'rifts',
  title: 'Dungeon Rifts',
  summary: 'Surprise rifts that open in the Wild: fight 4 waves and the Rift Harvester with whoever shows up, and everyone who helps gets loot.',
  icon: 'portal',
  category: 'dungeon',
  order: 6.5,
  updated: '2026-12-30',
  keywords: ['/rift', '/rift track', 'rift', 'dungeon rift', 'portal rift', 'inside rift', 'rift harvester', 'rift shard', 'void eye', 'wild event'],
  related: ['mossfall-ruins', 'item-map', 'world-and-warps'],
  body: [
    {
      type: 'p',
      text: 'Every 1 to 2 hours there is a **30% chance** that a Dungeon Rift opens somewhere in the **Wild** (only when 3 or more players are online). Everyone is told in chat and on Discord, and players nearby get a title and a sound. Type `/rift` to see where it is, and `/rift track` for an arrow on your action bar (2 minutes).',
    },
    { type: 'h2', text: 'Two kinds of rift' },
    {
      type: 'table',
      head: ['', 'PvP Portal Rift', 'Peaceful Inside Rift'],
      rows: [
        ['Where you fight', 'Around the portal in the Wild. The monsters come out of it.', 'Step into the portal: you fight in an arena on the other side (Amethyst Hollow, Void Sanctum or Shattered Spire).'],
        ['PvP', '**On**', '**Off** inside'],
        ['If you die', 'Like anywhere in the Wild: you drop your items.', 'You **keep your items** and come back out at the portal. Step in again while the rift is open.'],
        ['Players', 'Anyone nearby', 'Up to 12 inside at once'],
        ['Loot', 'More Rift Shards and better chances at the extras', 'Normal'],
      ],
    },
    { type: 'h2', text: 'The fight' },
    {
      type: 'steps',
      items: [
        { title: 'Get there', text: 'A rift waits **15 minutes** for someone to come. Walk up to a portal rift, or step into an inside rift, to start it.' },
        {
          title: 'Four waves',
          text: 'Goblins, bokoblins, moblins and skeleton guards, each wave tougher than the last. More players means more mobs. Some mobs are **Elite** (more health, harder hits). After 90 seconds the last mobs of a wave glow so you can find them.',
        },
        {
          title: 'The Rift Harvester',
          text: 'The rift guardian comes last. At half health the rift tears open: it hits harder and calls a few helpers.',
        },
        { title: 'Close it', text: 'You have **15 minutes** from the first wave. Beat the guardian in time and the rift closes with loot for every helper. Run out of time and it closes with no loot.' },
      ],
    },
    { type: 'h2', text: 'Loot' },
    {
      type: 'p',
      text: 'Loot goes by your share of the damage. You need at least **5%** of it. If you are offline when the rift closes, you get your loot the next time you join.',
    },
    {
      type: 'table',
      head: ['Place', 'Who', 'Loot (PvP Portal Rift in brackets)'],
      rows: [
        ['Rift Champion', 'Most damage', '$5,000, 2 Silver Dungeon Coins, 1 Vote Key, 12 Rift Shards (18), 2 Void Eyes (3), and a chance at Ultimate and Legendary enchant books, a randomizer, a rename tag and a Recipe Scroll'],
        ['Rift Fighter', '20% of the damage or more', '$3,000, 1 Silver Dungeon Coin, 1 Vote Key, 8 Rift Shards (12), 1 Void Eye (1 or 2), and a chance at an Ultimate book, a randomizer and a Recipe Scroll'],
        ['Rift Helper', '5% of the damage or more', '$1,500, 2 Bronze Dungeon Coins, 4 Rift Shards (6), and a chance at a Void Eye and a scroll'],
      ],
    },
    {
      type: 'p',
      text: '{{rw-rift-shard}} Rift Shards and {{rw-void-eye}} Void Eyes are the materials for the rift weapons. What they make: [Item map](/wiki/item-map).',
    },
    {
      type: 'list',
      items: [
        'Rifts open 45 to 90 blocks from a player, at least 300 blocks from spawn, never on or right next to guild land and never on someone’s build.',
        'A rift that nobody comes to fades after 15 minutes. An inside rift with nobody left inside for 30 seconds closes with no loot.',
      ],
    },
    {
      type: 'commands',
      items: [
        { command: '/rift', description: 'Where the rift is, what kind it is and how long it has left.' },
        { command: '/rift track', description: 'An arrow to the rift on your action bar for 2 minutes.' },
      ],
    },
  ],
}
