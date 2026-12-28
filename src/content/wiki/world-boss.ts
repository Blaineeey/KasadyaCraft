import type { WikiPage } from '@/lib/content'
import { mapRecipes } from '@/content/item-map'

/*
 * LIVE since the survival restart 2026-12-16 16:06-16:10 PH (/root/worldboss/golive-worldboss.sh go). Owner schedule 2026-12-16:
 *   every Wednesday 3:00 PM PH, staff can still start one (/boss admin start); chat warns 30/10/5/1 min before, arena opens 10 min early.
 * Sources: KasadyaWorldBoss 1.0.0 (Desktop\MC SERVER\WorldBoss), worldboss.yml: boss Guzzler288 (MythicMobs guzzler288), map aztec
 *   (world worldboss), duration-minutes 25, health base 40000 + per-fighter 8000 (max 1,000,000) = the guild boss numbers,
 *   damage-multiplier 10, schedule Wed 15:00 Asia/Manila (+ staff start; announce 30/10/5/1 min), rewards: ranks 1-5 + others
 *   (min-damage-percent 2), kill-bonus-ranks 3 (1 spawner key), title World Boss Slayer (AlonsoTags tag worldboss_slayer, until the
 *   next fight starts). No PvP, items + XP drop, no graves there (KasadyaGrave is Wild only), back to the exact spot after the fight.
 * - Dungeon loot rework (owner 2026-12-28; Desktop/MC SERVER/ItemRework/tools/concept.py, the item map src/content/item-map.ts source
 *   worldboss): Titan's Crest (top damage 2, top 3: 1, everyone with 5 %+: 30 %), Fabled book (top damage 25 %, top 3: 10 %), Fabled Magic
 *   Dust (top 3: 20 %), Holy White Scroll (top damage 15 %, top 3: 5 %), Fabled Slot Increaser (top damage 10 %), Recipe Scrolls Titanbane /
 *   Stormcrown (top damage 15 %, top 3: 5 %) on top of the rewards table.
 */
export const worldBoss: WikiPage = {
  slug: 'world-boss',
  title: 'World Boss',
  summary: 'A giant boss everyone fights at once for 25 minutes. Your own damage decides your reward.',
  icon: 'boss',
  category: 'features',
  order: 10,
  updated: '2026-12-28',
  keywords: [
    'world boss',
    'boss',
    '/boss',
    'guzzler',
    'guzzler288',
    'boss fight',
    'aztec',
    'spawner key',
    'epic key',
    'vote key',
    'gold coins',
    'dungeon coins',
    'world boss slayer',
    'title',
    'tag',
    'damage',
    'top damage',
    "titan's crest",
    'titanbane',
    'stormcrown',
    'recipe scroll',
  ],
  related: ['guilds', 'crates', 'tags', 'graves', 'dungeon-merchant'],
  body: [
    {
      type: 'p',
      text: 'The **World Boss** is a huge boss that the whole server fights together in the Aztec arena. It is not a guild fight: **everyone plays for themselves**, and the more damage **you** do, the better your reward. The first World Boss is **Guzzler288**, a giant walking mining machine.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Every Wednesday, 3:00 PM',
          text: 'The World Boss comes **every Wednesday at 3:00 PM (PH time)**. Chat warns everyone 30, 10, 5 and 1 minute before, and staff can start extra fights at other times. Type `/boss` at any time to see if a fight is on or when the next one is.',
          command: '/boss',
        },
        {
          title: 'Join',
          text: 'Type `/boss` and tap **Join the fight**, or type `/boss join`. You have **25 minutes** to bring it down.',
          command: '/boss join',
        },
        {
          title: 'Hit it hard',
          text: "Swords, axes, arrows, tridents and tamed wolves all count. Your sidebar shows the boss's health, the time left, your damage, your place and the top 5 players.",
        },
        {
          title: 'Get your reward',
          text: 'When the fight ends (boss killed or time up), everyone goes back to **exactly where they came from**, and the rewards arrive.',
        },
      ],
    },
    { type: 'h2', text: 'Rewards' },
    {
      type: 'table',
      head: ['Place', 'Reward'],
      rows: [
        ['1st', '15 Gold Dungeon Coins, 3 Epic keys and the **World Boss Slayer** title'],
        ['2nd', '10 Gold Dungeon Coins, 2 Epic keys'],
        ['3rd', '8 Gold Dungeon Coins, 1 Epic key'],
        ['4th', '5 Gold Dungeon Coins, 2 Vote keys'],
        ['5th', '4 Gold Dungeon Coins, 2 Vote keys'],
        ['6th and below', "2 Gold Dungeon Coins, 1 Vote key (if you did at least 2% of the boss's health in damage)"],
      ],
      caption:
        'If the boss is killed, 1st, 2nd and 3rd place also get a Spawner key. If time runs out first, everyone still gets the rewards above, but no Spawner keys.',
    },
    {
      type: 'table',
      caption: 'Dungeon loot on top. Top 3 means the three players with the most damage.',
      head: ['Item', 'Most damage', 'Top 3', 'Everyone with 5% of the damage or more'],
      rows: [
        ["{{rw-titan-crest}} Titan's Crest", '2', '1', '30%'],
        ['{{rw-tome-fabled}} Fabled Enchantment Book', '25%', '10%', '-'],
        ['{{rw-ae-magic-dust}} Fabled Magic Dust', '-', '20%', '-'],
        ['{{rw-ae-holy-white-scroll}} Holy White Scroll', '15%', '5%', '-'],
        ['{{rw-ae-slot-fabled}} Fabled Slot Increaser', '10%', '-', '-'],
        ['{{rw-scroll-fantasy-sword-8}} Recipe Scroll: Titanbane or Stormcrown', '15%', '5%', '-'],
      ],
    },
    {
      type: 'p',
      text: `Titan's Crests are for the World Boss weapons: ${mapRecipes
        .filter((r) => r.src === 'worldboss')
        .map((r) => `{{${r.key}}} **${r.name}** (${r.enchants})`)
        .join(' and ')}. Craft them at the [Dungeon Merchant](/wiki/dungeon-merchant) with their Recipe Scroll.`,
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'World Boss Slayer',
      text: 'The player with the most damage gets the **World Boss Slayer** title. Pick it in `/tags`. You keep it until the next World Boss fight starts: then it is up for grabs again.',
    },
    { type: 'h2', text: 'Rules in the arena' },
    {
      type: 'list',
      items: [
        '**No PvP.** Hits, arrows, potions and pets do nothing to other players.',
        'If you die you **drop your items and XP** there (no grave). Type `/boss join` again to go back in and pick them up while the fight is on.',
        'You cannot build, break blocks or fly in the arena.',
        'The boss gets tougher with every player who joins (40,000 health plus 8,000 for each player).',
        'After the fight everyone goes back to the spot they came from. If that spot is not safe any more, you land on the nearest safe block, or at spawn. This also works if you log out in the arena or the server restarts.',
        '`/boss leave` takes you back at any time. Rewards wait for you if you are offline: you get them at your next join.',
      ],
    },
    {
      type: 'commands',
      items: [
        {
          command: '/boss',
          description:
            'The World Boss menu (on Bedrock, a form): join, live health and time, your damage and place, the top 5, the rewards and who holds the World Boss Slayer title.',
        },
        { command: '/boss join', description: 'Go into the arena while a fight is on.' },
        { command: '/boss leave', description: 'Leave the arena and go back to where you came from.' },
        { command: '/boss top', description: 'The top damage list in chat.' },
        { command: '/boss rewards', description: 'The reward table in chat.' },
      ],
    },
  ],
}
