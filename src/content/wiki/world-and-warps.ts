import { COMBAT_PEARL_COOLDOWN_SECONDS, COMBAT_TAG_SECONDS } from '@/content/guides/facts'
import type { WikiPage } from '@/lib/content'

/*
 * Sources (read-only, 2026-11-25):
 * - Borders: `worldborder get` in survival logs/latest.log (world 10000, nether 5000, end 5000, spawn 250, PlotWorld none)
 * - Gamerules: level.dat of each world (keepInventory false in world/nether/end/PlotWorld, true in spawn/shoppingmall)
 * - Multiverse-Core worlds.yml (pvp true everywhere), WorldGuard spawn + mall regions deny pvp (QA log)
 * - KasadyaWildGuard 1.1.0 (2026-12-01, owner): explosions break blocks in world, world_nether, world_the_end only
 * - Essentials warps/*.yml, config.yml (teleport-delay 3, tpa-accept-cancellation 120, auto-afk 300, auto-afk-kick -1)
 * - Skript rtp.sk (/wild /rtp /randomtp /wildtp -> world, /nethertp, /endtp, 60 s cooldown), DeluxeMenus WARP/Rtp.yml (/rtpmenu)
 * - Hub: KasadyaLobby + Velocity (/survival /smp /server smp, /hub /lobby, failover to hub) per /root/launch/CHANGELOG.md
 * - Delves row (2026-11-26): KasadyaDelves 1.0.0, world delves with gamerule keepInventory true (DelveWorld.java), started
 *   from /dungeon (Engine.refusal only blocks combat, the Lab of Horrors, legendary weapons and the daily limits)
 * - Graves (2026-12-08): KasadyaGrave 1.0.0, worlds world/world_nether/world_the_end only, 2 h, not protected (see ./graves.ts)
 * - Border wall (2026-12-30): KasadyaGuard 1.2.2 border-wall true (a pearl stops at the border and lands inside), portal-border-margin 16
 * - Duels (2026-12-20): KasadyaDuels 1.0.0 config.yml (Referee queue, keep-items true, countdown 3, max-seconds 300), duel
 *   leaderboards = KasadyaStats 1.1.0 DuelRanking (wins / best streak / Wilson lower bound of the win rate)
 * - Guild land (2026-12-09): KasadyaGuild 1.1.0, chunks in world only: first 3x3 chunks $3,000,000, then 1 chunk next to it $333,333 (see ./guilds.ts)
 * - KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens
 *   by clicking the NPC, and delves / Mossfall Ruins are started only next to the Dungeon Master.
 * - Endless Tower row (2026-12-28, Gloomhold Keep is gone): KasadyaDelves 1.15.0 TowerGuard keeps inventory and XP on death; DungeonCommands:
 *   b14 (owner 2026-12-28 "dont allow any shortcut on dungeon like /dungeon tower"): the tower starts only at the Dungeon Master (./delve-facts.ts TOWER).
 * - PvP field traps (2026-12-29, owner: pistons and plates in /warp pvp only): WG region arena in world spawn has pistons allow,
 *   interact allow and block-place/block-break allow for group owners (pistons, not players); the rest of spawn is unchanged.
 */
export const worldAndWarps: WikiPage = {
  slug: 'world-and-warps',
  title: 'Worlds, warps and getting around',
  summary: 'Where everything is: the hub, spawn, the Wild, the Nether and End, the plot world and the Mall. Plus warps, homes, random teleport and /tpa.',
  icon: 'compass',
  category: 'basics',
  order: 2,
  updated: '2026-12-29',
  keywords: [
    '/warp',
    '/warps',
    '/spawn',
    '/home',
    '/sethome',
    '/tpa',
    '/wild',
    '/rtp',
    '/nethertp',
    '/endtp',
    '/hub',
    '/survival',
    'border',
    'nether',
    'end',
    'keep inventory',
    'explosions',
    'tnt',
    'duel',
    'duel leaderboard',
  ],
  related: ['plots', 'guilds', 'commands', 'legendary-weapons', 'faq'],
  body: [
    { type: 'h2', text: 'The hub' },
    {
      type: 'p',
      text: 'Everyone joins in the hub, our festival plaza. It is a safe place: no damage, no hunger, no building. To get into Survival, pick any of these:',
    },
    {
      type: 'list',
      items: [
        'Walk through the big portal at the gate.',
        'Click the **Survival Guide** NPC.',
        'Right-click the compass in the middle hotbar slot (key 5) and choose Survival.',
        'Type `/survival` (or `/smp`).',
      ],
    },
    {
      type: 'p',
      text: '`/hub` (or `/lobby`) takes you back from Survival. If Survival restarts or kicks you, you drop safely into the hub and stay connected.',
    },
    { type: 'h2', text: 'Survival worlds' },
    {
      type: 'table',
      caption: 'Survival worlds at a glance',
      head: ['World', 'Get there', 'Size', 'Keep inventory', 'What it is for'],
      rows: [
        [
          'Spawn',
          '`/spawn`',
          '250 blocks across',
          'On',
          'Shop NPCs, crates, the AFK pool and the dungeon entrance. Fully protected. No pearls, wind charges, chorus fruit or elytra here.',
        ],
        ['PvP field', '`/warp pvp`', 'At spawn', 'On', 'An open field to fight in. Pressure plates and pistons work here, so watch out for traps.'],
        ['Duel arena', '`/warp duel`', 'At spawn', 'On', 'One-on-one duels through the Referee. See [Duels](#duels).'],
        ['The Wild', '`/wild`', '10,000 blocks across', 'Off', 'Mining, exploring, farms. Only guild land is protected.'],
        ['Nether', '`/nethertp` or a portal', '5,000 blocks across', 'Off', 'Quartz, gold, netherite and blazes.'],
        ['The End', '`/endtp` or a portal', '5,000 blocks across', 'Off', 'Endermen, shulkers and elytra hunting.'],
        ['Plot world', '`/plot home`', 'No border', 'Off', 'Your protected base. See [Plots](/wiki/plots).'],
        ['Shopping Mall', '`/warp mall`', '40 stalls', 'On', 'Player shops. See [Player shops](/wiki/player-shops).'],
        ['Lab of Horrors', '`/warp dungeon`', 'Instanced', 'On during a run', 'Our first dungeon. See [Lab of Horrors](/wiki/dungeon).'],
        [
          'Delves',
          '`/dungeon`',
          'Instanced',
          'On during a run',
          'The Rootbound Foundry. `/dungeon` takes you to the Dungeon Master at spawn; click the NPC to start it. See [Delves](/wiki/delves).',
        ],
        [
          'Endless Tower',
          '`/dungeon`, then the Dungeon Master',
          'Instanced',
          'On during a run',
          'Floor after floor, alone or with your party. See [The Endless Tower](/wiki/endless-tower).',
        ],
        [
          'Mossfall Ruins',
          '`/dungeon`, then the Dungeon Master',
          'One shared map',
          'Off',
          'Open PvP dungeon: farm monsters, bosses and Key Fragments. Leave only from a safe spot. See [Mossfall Ruins](/wiki/mossfall-ruins).',
        ],
      ],
    },
    {
      type: 'p',
      text: 'PvP is on in the Wild, the Nether, the End, the PvP field and Mossfall Ruins (outside its safe spots), and between the two fighters of a duel. The rest of spawn and the Shopping Mall are safe zones.',
    },
    {
      type: 'p',
      text: 'The world border works like a wall: an ender pearl that reaches it drops back on the inside, and a Nether or End portal always puts you at least 16 blocks inside the border of the other world.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Graves in the Wild, Nether and End',
      text: 'Keep inventory is **off** in the Wild, Nether, End, plot world and Mossfall Ruins. In the Wild, Nether and End your items go into a grave that stays for 2 hours, but anyone can loot it, so run back fast. See [Graves](/wiki/graves). On plots and in Mossfall Ruins your items drop on the spot.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Explosions break blocks in the Wild, Nether and End',
      text: 'TNT, creepers, beds, respawn anchors, end crystals, ghast fireballs and weapon explosions break blocks in the overworld Wild, the Nether and the End. So bed and TNT mining for ancient debris works. On plots, at spawn, in the Mall and in dungeons explosions do no block damage.',
    },
    { type: 'h2', text: 'Warps' },
    { type: 'p', text: '`/warps` opens the warp menu. Or go straight there:' },
    {
      type: 'commands',
      items: [
        { command: '/warp spawn', description: 'The spawn plaza. Same as `/spawn`.' },
        { command: '/warp shop', description: 'The server shop area.' },
        { command: '/warp mall', description: 'The Shopping Mall with player stalls.' },
        { command: '/warp crates', description: 'Open your crate keys here.' },
        { command: '/warp afk', description: 'The AFK pool. Earn points while you are away.' },
        { command: '/warp dungeon', description: 'Entrance to the Lab of Horrors.' },
        { command: '/warp pvp', description: 'The PvP field. You keep your items if you die.' },
        { command: '/warp duel', description: 'The duel arena, the Referee and the duel leaderboards. You keep your items.' },
        {
          command: '/warp dummies',
          description:
            'Training dummies: make a dummy a player or a mob (zombie, skeleton, spider, enderman, blaze or cow), pick its armor and see your damage for 60 seconds, custom enchants included.',
        },
        { command: '/warp leaderboards', description: 'The leaderboards: dungeons, kills, money, playtime, points, Tokens and deaths.' },
        { command: '/warp fish', description: 'The fishing spot at spawn.' },
      ],
    },
    { type: 'h2', text: 'Duels' },
    {
      type: 'p',
      text: 'Fight one-on-one at `/warp duel`. Click the **Referee** to join the queue, then challenge someone who is waiting. They have 30 seconds to accept. After a 3-second countdown the fight starts, and it ends as a draw if nobody wins within 5 minutes. You keep your items and XP, win or lose. Leaving the arena during the fight counts as a loss.',
    },
    { type: 'p', text: 'Three leaderboards stand next to the arena. Your own numbers are at the bottom of each board.' },
    {
      type: 'table',
      caption: 'Duel leaderboards',
      head: ['Board', 'Ranked by'],
      rows: [
        ['Highest Wins', 'Duels won in total.'],
        ['Highest Winstreak', 'Most duels won in a row. A loss ends your streak, but your best one stays on the board. A draw changes nothing.'],
        [
          'Top Duel Players',
          'Win rate together with how many duels you played. One win out of one duel is 100%, but it ranks below someone who won 10 out of 11.',
        ],
      ],
    },
    { type: 'h2', text: 'Homes' },
    {
      type: 'p',
      text: 'Set a home with `/sethome <name>` and go back with `/home <name>`. `/delhome <name>` removes one. Everyone gets **1 home**. Ranks give more, see [Ranks](/wiki/ranks).',
    },
    {
      type: 'p',
      text: 'If you die, you respawn at your bed if you slept in one. If not, you go back to spawn.',
    },
    { type: 'h2', text: 'Random teleport' },
    {
      type: 'commands',
      items: [
        { command: '/wild', description: 'Random spot in the Wild. `/rtp` does the same.' },
        { command: '/nethertp', description: 'Random spot in the Nether.' },
        { command: '/endtp', description: 'Random spot in the End.' },
        { command: '/rtpmenu', description: 'A menu with all three.' },
      ],
    },
    { type: 'p', text: 'You can random teleport once every **60 seconds**.' },
    { type: 'h2', text: 'Teleport to friends' },
    {
      type: 'commands',
      items: [
        { command: '/tpa <player>', description: 'Ask to teleport to a player.' },
        { command: '/tpaccept', description: 'Accept a request.' },
        { command: '/tpdeny', description: 'Say no to a request.' },
        { command: '/tpacancel', description: 'Cancel the request you sent.' },
        { command: '/tptoggle', description: 'Stop people from sending you requests.' },
        { command: '/tpahere <player>', description: 'Ask a player to come to you.', rank: 'vip-plus' },
        { command: '/back', description: 'Go back to where you were before your last teleport or death.', rank: 'vip-plus' },
        { command: '/grave tp', description: 'Teleport to your grave, once an hour. See [Graves](/wiki/graves).', rank: 'vip-plus' },
      ],
    },
    {
      type: 'p',
      text: 'Requests run out after 2 minutes. Every teleport has a 3 second warm-up.',
    },
    { type: 'h2', text: 'Good to know' },
    {
      type: 'list',
      items: [
        "In the Wild only guild land is protected. Anything else you build there can be broken, so keep your main base on your plot or on your [guild](/wiki/guilds)'s land.",
        `Hitting a player or being hit by one puts you in combat for ${COMBAT_TAG_SECONDS} seconds. While in combat you cannot use commands (messages still work), fly, use an elytra or run into a safe zone, ender pearls have a ${COMBAT_PEARL_COOLDOWN_SECONDS}-second cooldown, and logging out kills you.`,
        'You are never kicked for being AFK. After 5 minutes you are just marked as AFK.',
        'The Wild is big. Note your coordinates (F3) before you leave a good spot, or set a home there.',
      ],
    },
  ],
}
