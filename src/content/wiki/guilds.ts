import type { WikiPage } from '@/lib/content'

/*
 * Sources (2026-12-09): KasadyaGuild 1.0.0 (own plugin, Desktop\MC SERVER\KasadyaGuild), config.yml:
 *   create-cost 10000; names 3-16 letters/numbers; invite-minutes 5; bank.withdraw leader.
 *   levels: 1 = 5 members / 1 lot / no home / +0% XP; 2 = 8 / 1 / home / +5% for $25,000; 3 = 12 / 2 / home / +10% for $75,000;
 *     4 = 16 / 2 / home / +15% for $200,000; 5 = 20 / 3 / home / +25% for $500,000.
 *   objective targets (wild-mobs / dungeon-mobs / ores / crops / fish / votes):
 *     L2 300/150/600/1500/50/15, L3 1000/400/2000/5000/150/40, L4 3000/1200/6000/12000/400/100, L5 8000/3000/15000/30000/1000/250.
 *   daily cap PER PLAYER: wild-mobs 1500, ores 3000, crops 4000, fish 200 (dungeon mobs and votes no cap).
 *   wild mobs = hostile mobs in world/world_nether/world_the_end, not from spawners, spawn eggs or commands;
 *   dungeon mobs = any mob in delves/dungeons/mossfall; ores = natural ores (placed ones do not count) in the Wild;
 *   crops = fully grown crops, melons/pumpkins, sugar cane/cactus above the bottom block (Wild + plot world); fish = every catch (CAUGHT_FISH);
 *   votes = KasadyaVote vote-reward command 'guild admin vote %player%'.
 *   lots: worlds [world], size 51 (the plot size), price 3,000,000 from the guild bank (owner 2026-12-08: one-time, the lot stays
 *     until unclaimed or the guild is disbanded, no refund), min-distance-from-spawn 150, min-gap 10 to other guilds' lots,
 *     no WorldGuard regions, a claim is refused if chests/spawners in it were placed by non-members (CoreProtect).
 *   protection (owner 2026-12-08 "Overworld, full protection"): non-members cannot build, break, open, use, hurt animals,
 *     take item frames/armor stands; nobody's TNT/creepers/fire/lava/water from outside harm a lot; graves stay lootable;
 *     PvP is the same as in the rest of the Wild.
 *   home: level 2+, set by officers inside one of the guild's lots, 3 s warm-up, 30 s cooldown, not from delves/dungeons/Mossfall.
 *   roles: invite/kick members/level up/sethome = officers + leader; promote/demote/transfer/withdraw/claim/unclaim/disband = leader.
 *   /gchat (alias /guildchat) because EssentialsX owns /gc. Bedrock: the menus are forms (KasadyaForms).
 */
export const guilds: WikiPage = {
  slug: 'guilds',
  title: 'Guilds',
  summary: 'Team up with friends, finish objectives together to level your guild up, and claim protected land in the Wild.',
  icon: 'flag',
  category: 'features',
  order: 9,
  updated: '2026-12-09',
  keywords: ['guild', 'guilds', '/guild', '/gchat', 'team', 'clan', 'faction', 'party', 'guild bank', 'guild home', 'guild level', 'guild lot', 'claim', 'land', 'wild', 'xp boost', 'objectives'],
  related: ['plots', 'world-and-warps', 'graves', 'economy'],
  body: [
    {
      type: 'p',
      text: 'A guild is a team of players. You share a **guild bank**, do **objectives** together to level the guild up, and at higher levels get more members, a guild home, an XP boost and land of your own in the Wild. Type `/guild` to open the guild menu.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Start a guild', text: 'Type `/guild create <name>`. It costs **$10,000**. The name is 3 to 16 letters or numbers.', command: '/guild create <name>' },
        { title: 'Invite your friends', text: '`/guild invite <player>`. They have 5 minutes to accept with `/guild accept` (or tap the invite in `/guild`).', command: '/guild invite <player>' },
        { title: 'Fill the bank', text: 'Everyone can put money in with `/guild deposit <amount>` (for example `/guild deposit 10k`). Only the leader can take money out.', command: '/guild deposit <amount>' },
        { title: 'Level up', text: 'Do the objectives together, then an officer or the leader uses `/guild levelup`. The level costs money from the guild bank.', command: '/guild levelup' },
      ],
    },
    { type: 'h2', text: 'Levels and perks' },
    {
      type: 'table',
      head: ['Level', 'Members', 'Lots', 'Guild home', 'XP boost', 'Cost (guild bank)'],
      rows: [
        ['1', '5', '1', 'No', '+0%', 'Free (starting level)'],
        ['2', '8', '1', 'Yes', '+5%', '$25,000'],
        ['3', '12', '2', 'Yes', '+10%', '$75,000'],
        ['4', '16', '2', 'Yes', '+15%', '$200,000'],
        ['5', '20', '3', 'Yes', '+25%', '$500,000'],
      ],
      caption: 'The XP boost adds to all the XP orbs every member picks up.',
    },
    { type: 'h2', text: 'Objectives' },
    {
      type: 'p',
      text: 'To reach the next level, the whole guild has to finish **every** objective of that level. Everything a member does counts for the guild. `/guild level` shows how far you are. After a level up, the objectives of the next level start from 0.',
    },
    {
      type: 'table',
      head: ['Objective', 'What counts', 'Level 2', 'Level 3', 'Level 4', 'Level 5'],
      rows: [
        ['Wild mob kills', 'Hostile mobs in the Wild, Nether and End. Not mobs from spawners or spawn eggs.', '300', '1,000', '3,000', '8,000'],
        ['Dungeon mob kills', 'Mobs in the Lab of Horrors, the delves and Mossfall Ruins', '150', '400', '1,200', '3,000'],
        ['Ores mined', 'Natural ores in the Wild, Nether and End. Ores someone placed do not count.', '600', '2,000', '6,000', '15,000'],
        ['Crops harvested', 'Fully grown crops, melons, pumpkins, sugar cane and cactus, in the Wild and on plots', '1,500', '5,000', '12,000', '30,000'],
        ['Fishing', 'Every catch with a fishing rod (fish, treasure or junk)', '50', '150', '400', '1,000'],
        ['Votes', 'Each `/vote` by a member', '15', '40', '100', '250'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Daily limit per player',
      text: 'Each player can add at most 1,500 Wild mob kills, 3,000 ores, 4,000 crops and 200 fish a day to the guild. Dungeon kills and votes have no limit. The more members help, the faster you level.',
    },
    { type: 'h2', text: 'Guild lots: land in the Wild' },
    {
      type: 'p',
      text: 'A guild can claim a **lot**: a 51 × 51 square in the Wild (the same size as a plot), from the ground up to the sky. A lot costs **$3,000,000** from the guild bank, paid once. It stays until the leader unclaims it or the guild is disbanded. You get no money back.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Stand in the middle', text: 'Go to the spot in the Wild (the overworld) that should be the centre of your lot.' },
        { title: 'Claim it', text: 'The leader types `/guild claim`. A yellow border shows the 51 × 51 square first. Confirm, and the money is taken from the guild bank.', command: '/guild claim' },
        { title: 'See the border', text: '`/guild border` shows the edges of the lot you stand in for a few seconds: green for yours, red for another guild\'s.', command: '/guild border' },
      ],
    },
    {
      type: 'list',
      items: [
        'Lots are only in the Wild overworld, at least 150 blocks from the middle of the world, and at least 10 blocks away from another guild\'s lot.',
        'A lot cannot overlap a protected area, such as the PvP field.',
        'You cannot claim land where someone outside your guild has placed chests or spawners.',
        'How many lots you can have depends on the guild level: 1 lot at level 1 and 2, 2 at level 3 and 4, 3 at level 5.',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'What the protection does',
      text: 'Only guild members can build, break, open chests and doors, use things, and hurt animals in a lot. TNT, creepers, fire, and lava or water flowing in from outside cannot damage it. Players outside the guild can still walk in, fight (PvP is the same as in the rest of the Wild) and loot graves.',
    },
    { type: 'h2', text: 'Guild home' },
    {
      type: 'p',
      text: 'From level 2, an officer or the leader can stand inside one of the guild\'s lots and type `/guild sethome`. Then every member can use `/guild home`: stand still for 3 seconds and you are there (30 second cooldown). It does not work from a dungeon, a delve or Mossfall Ruins.',
    },
    { type: 'h2', text: 'Roles' },
    {
      type: 'table',
      head: ['Role', 'Can do'],
      rows: [
        ['Member', 'Guild chat, put money in the bank, use the guild home, build in the guild\'s lots, leave the guild'],
        ['Officer', 'Everything a member can do, plus invite players, kick members, level the guild up and set the guild home'],
        ['Leader', 'Everything, plus promote and demote officers, take money out of the bank, claim and unclaim lots, hand over leadership and disband the guild'],
      ],
    },
    {
      type: 'p',
      text: 'If the leader disbands the guild, all its lots are released and the money in the guild bank goes to the leader.',
    },
    { type: 'h2', text: 'Commands' },
    {
      type: 'commands',
      items: [
        { command: '/guild', description: 'Open the guild menu (on Bedrock, a form): info, level, members, bank, lots and home.' },
        { command: '/guild create <name>', description: 'Start a guild for $10,000.' },
        { command: '/guild invite <player>', description: 'Invite a player (officers and the leader).' },
        { command: '/guild accept [guild]', description: 'Join a guild that invited you. `/guild deny` says no.' },
        { command: '/guild info [guild]', description: 'Level, members, bank, lots and objectives of your guild or another one.' },
        { command: '/guild top', description: 'The guilds on the server, highest level first.' },
        { command: '/guild deposit <amount>', description: 'Put money in the guild bank. `/guild bank` shows the balance and the latest deposits.' },
        { command: '/guild withdraw <amount>', description: 'Take money out of the guild bank (leader only).' },
        { command: '/guild level', description: 'The objectives for the next level and how far the guild is.' },
        { command: '/guild levelup', description: 'Level up when every objective is done (officers and the leader).' },
        { command: '/guild claim', description: 'Claim the 51 × 51 lot around you for $3,000,000 (leader only).' },
        { command: '/guild unclaim', description: 'Give up the lot you stand in (leader only, no refund).' },
        { command: '/guild lots', description: 'Your guild\'s lots and where they are.' },
        { command: '/guild border', description: 'Show the border of the lot you stand in.' },
        { command: '/guild sethome', description: 'Set the guild home inside your lot (level 2+, officers and the leader).' },
        { command: '/guild home', description: 'Teleport to the guild home.' },
        { command: '/gchat <message>', description: 'Talk in guild chat (also `/guildchat`).' },
        { command: '/guild promote <player>', description: 'Make a member an officer. `/guild demote` makes an officer a member again (leader only).' },
        { command: '/guild kick <player>', description: 'Kick a player from the guild. Officers can only kick members.' },
        { command: '/guild transfer <player>', description: 'Make another member the leader (leader only).' },
        { command: '/guild leave', description: 'Leave the guild. The leader has to hand over leadership or disband first.' },
        { command: '/guild disband', description: 'End the guild (leader only). The bank money goes to the leader.' },
      ],
    },
  ],
}
