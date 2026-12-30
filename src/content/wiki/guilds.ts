import type { WikiPage } from '@/lib/content'

/*
 * Sources (2026-12-09, /guilds menu + fishing 2026-12-12 = 1.1.2): KasadyaGuild 1.1.0 (own plugin, Desktop\MC SERVER\KasadyaGuild), config.yml:
 *   create-cost 10000; names 3-16 letters/numbers; invite-minutes 5; bank.withdraw leader.
 *   levels: 1 = 5 members / 9 claims / no home / +0% XP; 2 = 8 / 9 / home / +5% for $25,000; 3 = 12 / 18 / home / +10% for $75,000;
 *     4 = 16 / 18 / home / +15% for $200,000; 5 = 20 / 27 / home / +25% for $500,000.
 *   objective targets (wild-mobs / dungeon-mobs / ores / crops / fish / votes):
 *     L2 300/150/600/1500/50/15, L3 1000/400/2000/5000/150/40, L4 3000/1200/6000/12000/400/100, L5 8000/3000/15000/30000/1000/250.
 *   daily cap PER PLAYER: wild-mobs 1500, ores 3000, crops 4000, fish 200 (dungeon mobs and votes no cap).
 *   wild mobs = hostile mobs in world/world_nether/world_the_end, not from spawners, spawn eggs or commands;
 *   dungeon mobs = any mob in delves/dungeons/mossfall; ores = natural ores (placed ones do not count) in the Wild;
 *   crops = fully grown crops, melons/pumpkins, sugar cane/cactus above the bottom block (Wild + plot world); fish = every catch (CAUGHT_FISH; since 1.1.2, 2026-12-12, also every InfiniteFishing catch = won minigame, once per cast);
 *   votes = KasadyaVote vote-reward command 'guild admin vote %player%'.
 *   claims (1.1.0, owner 2026-12-09 "per chunks ... first claim is automatic 3x3 chunks ... centered ... 1 lot = 9 claims ... can't claim
 *     a chunk that is not next to the existing chunks"): worlds [world]; first claim 3x3 chunks around the leader's chunk for 3,000,000;
 *     every later claim = the chunk the leader stands in, 333,333, must touch the guild's land (side by side); one-time, no refund;
 *     min-distance-from-spawn 150; gap-chunks 1 to other guilds' land; no WorldGuard regions; refused if chests/spawners in it were
 *     placed by non-members (CoreProtect). /guild unclaim = the chunk you stand in, refused if it cuts the land in two; unclaim all.
 *   titles: entering land shows the guild name + "Guild land - level N - only members can build" (own: "Your guild's land"),
 *     leaving shows "Wilderness". TAB (live 2026-12-09 03:22): sidebar GUILD line "Name (Lv N)" / none; " [Name]" after the name
 *     in chat (tagsuffix, LPC-Pro prints %tab_tagsuffix%); NOT in the TAB list. Above the head (owner 2026-12-09 11:13):
 *     "[Name]" on its own line ABOVE the name (UnlimitedNameTags first line = TAB condition guildline; no line without a guild).
 *   protection (owner 2026-12-08 "Overworld, full protection"): non-members cannot build, break, open, use, hurt animals,
 *     take item frames/armor stands; nobody's TNT/creepers/fire/lava/water from outside harm guild land; graves stay lootable;
 *     PvP is the same as in the rest of the Wild, except 1.7.0 (owner 2026-12-22 "make the guild base no pvp allowed for all guild
 *     members" -> members vs members only): members of the same guild cannot hurt each other while one of them is on their land.
 *   1.8.0 (owner 2026-12-22): bases by rank ("make the /guild home differnt from roles so guild admins can set the guild home for
 *     recruit or not set ..."): per rank main base / own base / no base, leader + admins (admins: ranks below admin), leader always main;
 *     /gchat toggle ("make the /gchat can be toggle instead of doing /gchat everytime"): /gchat with no message = guild chat mode.
 *   1.9.1 (owner 2026-12-29 "in guild base dont allow outsiders to kill any mobs hostile or non hostile ... nothing is allowed in other
 *     guild's base as an outsider", PvP kept; claims.outsider-lock): outsiders cannot hurt/kill/push/burn/use ANY mob or thing (hostile
 *     too), their arrows/potions/pets/wind charges do nothing there (buttons, doors, TNT, bells); pearls/elytra/wind charges still move them.
 *   1.8.1 (owner 2026-12-22 "dont allow outsiders to sethome somewhere in any guilds's land"; LIVE since the survival restart
 *     2026-12-23 15:29 PH, with Escort Santa): EssentialsX homes cannot be set or moved onto a guild's land by non-members (any rank of that guild
 *     can, staff can); homes already there and /home untouched; claims.outsider-homes: true + guild admin reload = off.
 *   home: level 2+, set by officers on the guild's land, 3 s warm-up, 30 s cooldown, not from delves/dungeons/Mossfall.
 *   1.3.0 (LIVE 2026-12-14 16:43, owner: "guild icon ... in /guilds", "set the guild base", "guild settings where leader can control who can
 *     build who can break and open chest and etc.", "if TNT is disabled in guild settings the tnt cannon raids should not work"):
 *     /guild settings: visitors / members / officers x build, break, open chests, doors & switches, use blocks, animals & villagers
 *     (defaults: members + officers all, visitors none; the leader always all; only the leader changes them; everyone in the guild sees them);
 *     TNT & explosions default OFF = no explosion breaks blocks/frames/animals in the land, TNT/TNT minecarts/end crystals/beds/anchors
 *     hurt nobody there (creepers still hurt players); ON = explosions work as in the Wild, also raiders' TNT (asks to confirm).
 *     Sandbox 35/35 incl. TNT in/at the border of/shot into the land. Fire, outside liquids, pistons, hoppers, griefing mobs: always blocked.
 *     /guild icon (leader): picker of 45 items, "hand" (item type + item model), or an item name; shown in /guilds, the guild menu, invites.
 *     guild base = the guild home renamed: /guild base, /guild setbase (old /guild home, /guild sethome still work); level 2+ as before,
 *     now also anywhere in the Wild overworld that is not another guild's land; refuses to teleport into another guild's land.
 *   roles: invite/kick members/level up/sethome = officers + leader; promote/demote/transfer/withdraw/claim/unclaim/disband = leader.
 *   1.4.0 (LIVE 2026-12-15 04:56 PH, restart-1214c; owner: "rework the /guild gui the members should only be seend if
 *     members is click and include all needed in guild gui like guild icon" + "only guild officer rank no guild admin or other rank, I need
 *     it for guild permissions"): ranks Leader > Admin > Officer > Member > Recruit (new players joined as Member until 1.8.0;
 *     since 1.8.0 owner 2026-12-22 "make the newly recruit in guild as recruit rank not member": they join as Recruit).
 *     Admin = officer + kick officers, set ranks up to officer (/guild setrank, promote/demote one step), settings of the groups below
 *     admin, guild icon. Leader only: admins, the Admins settings, TNT & explosions, withdraw, claim/unclaim, transfer (old leader -> admin),
 *     disband. Settings groups: visitors, recruits, members, officers, admins; defaults of the new ones: recruits all but chests, admins all.
 *     /guild menu: Members, Level, Bank, Land, Base, Settings, Icon / Invite (officers+), Guild chat, Guild boss, All guilds, Commands /
 *     Leave or Disband; the member heads only on the Members page. Sandbox r140 76/76.
 *   /gchat (alias /guildchat) because EssentialsX owns /gc. Bedrock: the menus are forms (KasadyaForms).
 *   guild boss (KasadyaGuild 1.2.0, owner 2026-12-12, guildboss.yml): nights FRIDAY/SATURDAY/SUNDAY 20:00 Asia/Manila, boss "aloc"
 *     (MythicMobs alocTheDemonicMech, arena schematic arenaAlocBoss in the void world guildboss); announce 30/10/5/1 min; arena opens
 *     10 min before; members-only; no despawn, no time limit ("stays until they decided to do it"), survives restarts with its health
 *     and damage; no new boss while one lives; health 40,000 + 8,000 per guild member who enters (max 1,000,000); no PvP, no building,
 *     no flying, keepInventory false (owner: "item can be dropped so as exp"), no graves there; winner = guild with the most damage;
 *     fighters = its members with >= 0.5% of the boss's health in damage ("Only fighters"); each: $50,000, excellentcrates key epic,
 *     30 XP levels, 100 PlayerPoints (owner 2026-12-12 21:10; were 5 + 50), 2 loot rolls (DIAMOND 4-8, GOLDEN_APPLE 2-4, EXPERIENCE_BOTTLE 16-32, NETHERITE_SCRAP 1-2,
 *     ANCIENT_DEBRIS 1-2, ENCHANTED_GOLDEN_APPLE 1 rare); guild bank $250,000; arena closes 60 s after the kill (spawn), then rewards;
 *     offline fighters get them at their next join.
 *   KasadyaGuild 1.6.0 (LIVE 2026-12-17 05:23 PH, restart-1217c; owner: "250k for the #1 guild ... 2nd is 150k 3rd is 100k 4th-below
 *     50k ... instead of giving 50k for each players just make it keys ... points as well ... if boss is killed reward the top 3
 *     guilds more ... everyone should have a reward at least"): guildboss.yml rewards.places 1/2/3/rest + kill-bonus (places 1-3:
 *     excellentcrates spawner 1); per fighter (>= 0.5%): 1st 2 epic keys, 100 points, 30 levels, 2 loot rolls; 2nd 1 epic, 75, 20, 1;
 *     3rd 1 epic, 50, 15, 1; rest 1 vote key, 25, 10, 0; guild bank 250k/150k/100k/50k; no player money; min-fighters 1.
 *   2026-12-19/20 (owner, live with the 2026-12-20 17:53 restart): time 20:30; guild bank 165k/100k/65k/35k; kill-bonus places [] -> KasadyaBossKeys
 *     1.0.0 config.yml top-fighters {1: 2, 2: 1, 3: 1, 4: 1, 5: 1}: 1 spawner key each, only when the boss is killed, most damage first.
 */
export const guilds: WikiPage = {
  slug: 'guilds',
  title: 'Guilds',
  summary: 'Team up with friends, finish objectives together to level your guild up, and claim protected land in the Wild.',
  icon: 'flag',
  category: 'features',
  order: 9,
  updated: '2026-12-30',
  keywords: ['guild', 'guilds', '/guild', '/gchat', 'guild boss', '/guild boss', 'boss', 'aloc', 'boss fight', 'weekend boss', 'team', 'clan', 'faction', 'party', 'guild bank', 'guild home', 'guild base', 'guild settings', 'guild icon', 'guild ranks', 'guild admin', 'recruit', 'setrank', 'tnt', 'raid', 'permissions', 'trust', 'guild level', 'guild land', 'guild lot', 'claim', 'chunk', 'chunks', 'land', 'wild', 'xp boost', 'objectives', 'guild tag', 'scoreboard', 'guild league', '/guild league', 'league', 'weekly'],
  related: ['plots', 'world-and-warps', 'graves', 'economy', 'world-boss'],
  body: [
    {
      type: 'p',
      text: 'A guild is a team of players. You share a **guild bank**, do **objectives** together to level the guild up, and at higher levels get more members, a guild base, an XP boost and more land of your own in the Wild. Type `/guild` to open the guild menu: it shows your guild, what you can do, and every member with their head.',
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
      head: ['Level', 'Members', 'Land (chunks)', 'Guild base', 'XP boost', 'Cost (guild bank)'],
      rows: [
        ['1', '5', '9', 'No', '+0%', 'Free (starting level)'],
        ['2', '8', '9', 'Yes', '+5%', '$25,000'],
        ['3', '12', '18', 'Yes', '+10%', '$75,000'],
        ['4', '16', '18', 'Yes', '+15%', '$200,000'],
        ['5', '20', '27', 'Yes', '+25%', '$500,000'],
      ],
      caption: 'Land is the most chunks the guild can claim. The XP boost adds to all the XP orbs every member picks up.',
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
        ['Fishing', 'Every catch with a fishing rod, including the fishing minigame (fish, treasure or junk)', '50', '150', '400', '1,000'],
        ['Votes', 'Each `/vote` by a member', '15', '40', '100', '250'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Daily limit per player',
      text: 'Each player can add at most 1,500 Wild mob kills, 3,000 ores, 4,000 crops and 200 fish a day to the guild. Dungeon kills and votes have no limit. The more members help, the faster you level.',
    },
    { type: 'h2', text: 'Guild land: chunks in the Wild' },
    {
      type: 'p',
      text: 'A guild claims land in the Wild in **chunks** (16 × 16 blocks, from the ground up to the sky). The first claim is **3 × 3 chunks** (48 × 48 blocks) around the chunk you stand in and costs **$3,000,000** from the guild bank. After that the leader adds **one chunk at a time** for **$333,333**, and every new chunk has to touch your land: a guild has one base, not land all over the map. You pay once and get no money back when you give land up.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Stand in the middle', text: 'Go to the spot in the Wild (the overworld) that should be the middle of your base.' },
        { title: 'Claim your land', text: 'The leader types `/guild claim`. A yellow border shows the 3 × 3 chunks first. Confirm, and $3,000,000 is taken from the guild bank.', command: '/guild claim' },
        { title: 'Grow it', text: 'Stand in a chunk right next to your land and type `/guild claim` again ($333,333). `/guild map` shows where you can claim.', command: '/guild map' },
        { title: 'See the border', text: '`/guild border` shows the edges of the guild land near you for a few seconds: green for yours, red for other guilds\'.', command: '/guild border' },
      ],
    },
    {
      type: 'list',
      items: [
        'How much land you can have depends on the guild level: 9 chunks at level 1 and 2, 18 at level 3 and 4, 27 at level 5.',
        'Guild land is only in the Wild overworld, at least 150 blocks from the middle of the world, with at least 1 free chunk between your land and another guild\'s.',
        'Land cannot be in a protected area, such as the PvP field, or where someone outside your guild has placed chests or spawners.',
        '`/guild unclaim` gives up the chunk you stand in. It is refused if it would cut your land in two, so give up chunks at the edge first. `/guild unclaim all` gives up all of it.',
        'When you walk into a guild\'s land, its name shows on your screen. Your own land says "Your guild\'s land", and leaving says "Wilderness".',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'What the protection does',
      text: 'At first only guild members can build, break, open chests and doors, use things, and hurt animals on guild land, and explosions cannot damage it. The leader can change who may do what in **Guild settings** (below). Fire, and lava or water flowing in from outside, never damage it. Players outside the guild cannot hurt or kill any mob there, hostile mobs included, and their arrows, potions, pets and wind charges do nothing to mobs, minecarts, armor stands, doors, buttons or TNT on the land. They can still walk in, use ender pearls, elytra and wind charges to move, fight (PvP is the same as in the rest of the Wild, except that members of the same guild cannot hurt each other there) and loot graves, but they cannot set a home there with `/sethome`. Homes they set before stay.',
    },
    { type: 'h2', text: 'Guild settings' },
    {
      type: 'p',
      text: 'Open `/guild settings` (or **Guild settings** in the `/guild` menu) and tap a group: **Visitors** (players outside your guild), **Recruits**, **Members**, **Officers** or **Admins**. Each group has the six switches below for your guild\'s land. Everyone in the guild can look. Admins change the groups below them, and only the leader changes what admins may do. The leader can always do everything.',
    },
    {
      type: 'table',
      head: ['Setting', 'What it covers', 'At first'],
      rows: [
        ['Build', 'Place blocks, use buckets, edit signs, use items on blocks', 'Everyone in the guild'],
        ['Break', 'Break blocks, crops, item frames, boats and minecarts', 'Everyone in the guild'],
        ['Open chests', 'Chests, barrels, furnaces, shulker boxes, hoppers, item frames, armor stands', 'Everyone in the guild except recruits'],
        ['Doors & switches', 'Doors, trapdoors, gates, buttons, levers, pressure plates', 'Everyone in the guild'],
        ['Use blocks', 'Beds, anvils, cauldrons, note blocks, repeaters, boats and minecarts to ride', 'Everyone in the guild'],
        ['Animals & villagers', 'Hurt, feed, shear, leash or ride animals, trade with villagers', 'Everyone in the guild'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'TNT & explosions: off at first',
      text: 'While **TNT & explosions** is off, no explosion breaks a block in your land: TNT, TNT cannons, creepers and end crystals do nothing to your builds, and TNT and end crystals hurt nobody there. TNT raids on your base do not work. If the leader turns it on (the game asks to confirm), explosions work like in the rest of the Wild, also TNT from other players.',
    },
    { type: 'h2', text: 'Your guild\'s name on the server' },
    {
      type: 'p',
      text: 'Everyone in a guild has it in three places: a **Guild** line on the scoreboard on the right (name and level), **[Guild]** on its own line above your name over your head, and the same tag after your name in chat. The tab list does not show it.',
    },
    { type: 'h2', text: 'Guild base' },
    {
      type: 'p',
      text: 'From level 2, an officer or the leader stands where the base should be and types `/guild setbase` (or taps **Guild base** in `/guild`). It can be on your guild\'s land or anywhere in the Wild overworld, just not on another guild\'s land. Then every member can use `/guild base`: stand still for 3 seconds and you are there (30 second cooldown). It does not work from a dungeon, a delve or Mossfall Ruins. `/guild sethome` and `/guild home` still work too.',
    },
    {
      type: 'p',
      text: '**Bases by rank:** the leader and admins can choose where `/guild base` takes each rank: the **main base** (the default), the rank\'s **own base**, or **no base** (that rank cannot use `/guild base`). For example, recruits can get their own spot outside your main base, or no base at all. Open **Guild base → Bases by Rank** in `/guild`, or type `/guild setbase recruits` where you stand (also `members`, `officers`, `admins`, then `main` or `none`). Admins change the ranks below admin, the leader all of them. The leader always uses the main base. If a rank\'s own base is on a chunk your guild gives up, that rank has no base until a new one is set.',
    },
    { type: 'h2', text: 'Guild icon' },
    {
      type: 'p',
      text: 'The leader or an admin picks the guild\'s icon with `/guild icon` (or **Guild icon** in the `/guild` menu): choose one of 45 items, or hold any item and use `/guild icon hand`. Everyone sees the icon next to your guild in `/guilds`.',
    },
    { type: 'h2', text: 'Guild Boss' },
    {
      type: 'p',
      text: 'Every **Friday, Saturday and Sunday at 8:30 PM** (Philippine time) a guild boss appears in the Guild Boss Arena. Guilds fight it together, and **every guild that helps gets rewards**: the more damage your guild does, the better its place and its rewards. The first boss is **Áloc, the Demonic Mech**, and more bosses are coming.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Get ready', text: 'Chat announces the boss 30, 10, 5 and 1 minutes before it comes. The arena opens 10 minutes before. Bring your best gear, food and a bow.' },
        { title: 'Join the fight', text: 'Type `/guild boss` and tap **Join the fight**, or type `/guild boss join`. Only guild members can go in.', command: '/guild boss join' },
        { title: 'Hit it hard', text: 'Every bit of damage counts for your guild: swords, axes, arrows, tridents, tamed wolves and your pet\'s damage boost. In the arena your sidebar shows the boss\'s health, your guild and its damage, your own damage and the top 5 guilds.' },
        { title: 'Get your rewards', text: 'When the boss dies, every guild gets a place by its damage. You have 60 seconds to pick up anything you dropped, then everyone goes back to spawn and the rewards arrive. `/guild boss` → **Rewards** shows what each place gets.' },
      ],
    },
    {
      type: 'list',
      items: [
        'The boss **stays until it is killed**. Nobody has to beat it in one night: if it lives, it is still there the next time, even after a server restart, with the health it had left. No new boss comes while one is alive.',
        'The boss gets tougher with every guild member who joins the fight (40,000 health plus 8,000 for each member who comes in).',
        '**No PvP** in the arena, and you cannot build or fly there.',
        'If you die in the arena you **drop your items and XP**. There is no grave, and anything that falls in the lava burns. Go back in with `/guild boss join` and pick it up.',
        '`/guild boss leave` takes you back to spawn.',
      ],
    },
    {
      type: 'table',
      head: ['Guild place', 'Guild bank', 'Each fighter gets'],
      rows: [
        ['1st', '$165,000', '2 Epic crate keys, 100 points, 30 XP levels, 2 boss loot items'],
        ['2nd', '$100,000', '1 Epic crate key, 75 points, 20 XP levels, 1 boss loot item'],
        ['3rd', '$65,000', '1 Epic crate key, 50 points, 15 XP levels, 1 boss loot item'],
        ['4th and below', '$35,000', '1 Vote crate key, 25 points, 10 XP levels'],
        ['Boss killed: 1st', '—', '+1 Spawner crate key for the 2 fighters with the most damage'],
        ['Boss killed: 2nd to 5th', '—', '+1 Spawner crate key for the fighter with the most damage'],
      ],
      caption: 'A fighter is a guild member who did at least 0.5% of the boss\'s health in damage. The money goes into the guild bank, not to players. Boss loot items are diamonds, golden apples, bottles o\' enchanting, netherite scrap, ancient debris or, rarely, an enchanted golden apple. If you are offline when the boss dies, you get your rewards the next time you join.',
    },
    { type: 'h2', text: 'Guild League' },
    {
      type: 'p',
      text: 'Every week the guilds race for points. `/guild league` shows the table, your place and your points. On **Monday at midnight** (Philippine time) the week closes, the top 3 guilds get their rewards and everyone starts again from 0. Your guild hears about it in guild messages.',
    },
    {
      type: 'table',
      caption: 'Points for your guild',
      head: ['What', 'Points'],
      rows: [
        ['A member clears The Rootbound Foundry', '5 (Hard: 10)'],
        ['A member clears the Endless Tower', '6'],
        ['A member clears the Lab of Horrors', '4'],
        ['Guild Boss place 1st / 2nd / 3rd / rest', '40 / 30 / 20 / 10'],
        ['Small Guild Boss place 1st / 2nd / 3rd / rest', '20 / 15 / 10 / 5'],
      ],
    },
    {
      type: 'p',
      text: 'Each member can earn at most **40 clear points** a day for the guild. Boss points have no limit.',
    },
    {
      type: 'table',
      caption: 'Weekly rewards. Each member who earned at least 1 point that week gets the member rewards (offline members when they next join).',
      head: ['Place', 'Guild bank', 'Each member who helped'],
      rows: [
        ['1st', '$150,000', '1 Epic Key, 2 Gold Dungeon Coins'],
        ['2nd', '$100,000', '2 Vote Keys, 1 Gold Dungeon Coin'],
        ['3rd', '$50,000', '1 Vote Key, 1 Gold Dungeon Coin'],
      ],
    },
    { type: 'h2', text: 'Ranks' },
    {
      type: 'p',
      text: 'A guild has five ranks: **Leader**, **Admin**, **Officer**, **Member** and **Recruit**. New players join as recruits. The leader and admins change ranks on the **Members** page of `/guild` (tap a player) or with `/guild setrank <player> <rank>`. You can only change the rank of players below you.',
    },
    {
      type: 'table',
      head: ['Rank', 'Can do'],
      rows: [
        ['Recruit', 'Every new player starts here. The same as a member, except that at first recruits cannot open chests on the guild\'s land (the guild settings can change that). The leader and admins promote them to member'],
        ['Member', 'Guild chat, put money in the bank, go to the guild base, build on the guild\'s land (as the guild settings allow), leave the guild'],
        ['Officer', 'Everything a member can do, plus invite players, kick members and recruits, level the guild up and set the main guild base'],
        ['Admin', 'Everything an officer can do, plus kick officers, make players officers, members or recruits, change the guild settings and the bases by rank (except for admins) and the guild icon'],
        ['Leader', 'Everything, plus make admins, the admins\' settings, TNT & explosions, take money out of the bank, claim and unclaim land, hand over leadership and disband the guild'],
      ],
    },
    {
      type: 'p',
      text: 'If the leader disbands the guild, its land is released and the money in the guild bank goes to the leader.',
    },
    { type: 'h2', text: 'Commands' },
    {
      type: 'commands',
      items: [
        { command: '/guild', description: 'Open the guild menu (on Bedrock, a form): Members, Level, Bank, Land, Base, Settings, Icon, Invite, Guild chat, Guild Boss, All guilds and Commands.' },
        { command: '/guild members', description: 'Every member with their head and rank. Tap a player to change their rank or kick them (if your rank allows it).' },
        { command: '/guild create <name>', description: 'Start a guild for $10,000.' },
        { command: '/guild invite <player>', description: 'Invite a player (officers, admins and the leader).' },
        { command: '/guild accept [guild]', description: 'Join a guild that invited you. `/guild deny` says no.' },
        { command: '/guild info [guild]', description: 'Level, members, bank, land and objectives of your guild or another one.' },
        { command: '/guilds', description: 'Every guild on the server, highest level first (a menu: tap a guild for its info). `/guild top` opens it too.' },
        { command: '/guild deposit <amount>', description: 'Put money in the guild bank. `/guild bank` shows the balance and the latest deposits.' },
        { command: '/guild withdraw <amount>', description: 'Take money out of the guild bank (leader only).' },
        { command: '/guild level', description: 'The objectives for the next level and how far the guild is.' },
        { command: '/guild levelup', description: 'Level up when every objective is done (officers, admins and the leader).' },
        { command: '/guild claim', description: 'Leader only. First claim: 3 × 3 chunks around you for $3,000,000. After that: the chunk you stand in, next to your land, for $333,333.' },
        { command: '/guild unclaim [all]', description: 'Give up the chunk you stand in, or all your land (leader only, no refund).' },
        { command: '/guild land', description: 'The land menu: how much land you have, claim, map and border.' },
        { command: '/guild map', description: 'A map of the chunks around you: your land, other guilds\' land and where you can claim.' },
        { command: '/guild border', description: 'Show the edges of the guild land near you for a few seconds.' },
        { command: '/guild setbase', description: 'Set the main guild base where you stand: your guild\'s land or the Wild (level 2+, officers, admins and the leader).' },
        { command: '/guild setbase <rank> [here|main|none]', description: 'Give a rank (recruits, members, officers, admins) its own base where you stand, the main base again, or no base (leader and admins).' },
        { command: '/guild base', description: 'Teleport to the base of your rank (the main guild base unless your rank has its own or none).' },
        { command: '/guild settings', description: 'What visitors and each rank may do on your guild\'s land, and TNT & explosions. `/guild settings recruits` opens one group.' },
        { command: '/guild icon', description: 'Pick the guild\'s icon for `/guilds` (leader and admins). `/guild icon hand` uses the item in your hand.' },
        { command: '/gchat', description: 'Turn guild chat on or off: while it is on, everything you type in chat goes to your guild only (also `/guildchat`, `/guild chat`, or the **Guild Chat** button in `/guild`).' },
        { command: '/gchat <message>', description: 'Send one line to guild chat without turning it on.' },
        { command: '/guild boss', description: 'The Guild Boss menu: when the next boss comes, its health, the damage by guild, the rewards and the Join button.' },
        { command: '/guild boss join', description: 'Go to the Guild Boss Arena (guild members, from 10 minutes before the boss until it dies). `/guild boss leave` takes you back to spawn.' },
        { command: '/guild setrank <player> <rank>', description: 'Give a player a rank: admin, officer, member or recruit. The leader and admins can, only for players below them, and only the leader makes admins.' },
        { command: '/guild promote <player>', description: 'One rank up (recruit, member, officer, admin). `/guild demote` is one rank down.' },
        { command: '/guild kick <player>', description: 'Kick a player with a lower rank than yours from the guild (officers and up).' },
        { command: '/guild transfer <player>', description: 'Make another member the leader (leader only). You become an admin.' },
        { command: '/guild leave', description: 'Leave the guild. The leader has to hand over leadership or disband first.' },
        { command: '/guild disband', description: 'End the guild (leader only). The bank money goes to the leader.' },
      ],
    },
  ],
}
