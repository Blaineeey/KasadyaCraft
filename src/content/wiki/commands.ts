import type { WikiPage } from '@/lib/content'

/*
 * Player commands only. Sources (read-only, 2026-11-25):
 * - LuckPerms group nodes (default ... mvp++) from the functional tester's export, re-checked against
 *   /root/launch/backups/before-qa-audit2-2026-11-25/qa-audit2-before.json.gz: mvp+ essentials.fly only in
 *   world=plotworld / world=shoppingmall (Essentials world-change-fly-reset true); nobody has essentials.god
 * - plugin.yml commands/aliases/defaults: Essentials, PlotSquared, MythicDungeons, ODailyQuests, DailyReward, GSit,
 *   AxTrade (trade, default true), FreeCoinFlip, CustomFishing commands.yml,
 *   EconomyShopGUI (shop/sellall/sellgui default true), CombatLogX
 * - DeluxeMenus open_command lists, Skript scripts (commanddixes.sk, rtp.sk, nightvision.sk, discord.sk, website.sk,
 *   sitelinks.sk = /patch /items /wiki since 2026-12-30; /wiki no longer opens the Guide)
 * - KasadyaVote (/vote)
 * - KasadyaDelves 1.0.0 (2026-11-26): /dungeon outside a run opens its Dungeons menu (config dungeon-hub true; the Lab of Horrors
 *   button opens the old menu). Words from core/command/DungeonCommands.java (leave, stay/no, agree/yes, cancel, vote, menu),
 *   ui/party/PartyService.WORDS + help() (solo, create, quick, invite, accept, decline, open, close, list, join, kick, promote,
 *   start, stop, leave, help) and the module commands guide, trail, codex, claim. 2026-12-12 (KasadyaDelves 1.11.0): the Lab of
 *   Horrors runs in KasadyaDelves too (/dungeon lab, invite, accept, start; /dchat = its party chat); /mr and /room are gone.
 * - Hub: KasadyaLobby (/survival /smp), Velocity KasadyaHub (/hub /lobby)
 * - GSit poses are rank perks since the GAMEPLAY FIXER round 2 (CHANGELOG 06:17-06:48, LP export 07:25): default has
 *   gsit.sit/lay/layback/bellyflop/spin/crawl = false; VIP gsit.sit, VIP+ gsit.lay/layback/bellyflop/spin, MVP gsit.crawl
 *   (matches the Ranks.yml lore). Still free: click-sitting on stairs/slabs/carpets (GSit.SitClick) and /sit toggle.
 * Shops since 2026-12-06 (DeluxeMenus PURCHASE/): /buy = /store = /donate (Store.yml: web store only), /purchase = hub,
 * /tokenshop = /keys (Keys.yml, Token Shop), /pointshop (Points.yml). Ranks are sold only on the web store.
 * 2026-11-27: InfiniteFishing replaced CustomFishing (/sellfish, /fishshop, /fishingbag are gone); /ae (AdvancedEnchantments menu);
 * chat is LPC Pro (/msg aliases via /commands.yml, /ignore, /report, /color; /msgtoggle disabled; /unignore /emoji /toggle untested);
 * 2026-12-06: /colors (also /color, /chatcolor) and /glow (also /glowshop) are one menu each: unlock with points + pick.
 * /fly + /tempfly = vote fly time on own or trusted plots.
 * 2026-12-02: /flyvoucher use (Skript flyvoucher.sk) uses the Fly Voucher in the main hand, same as right-clicking it.
 * 2026-12-08: KasadyaGrave 1.0.0: /grave (alias /graves) lists your graves; /grave tp [n] needs kasadyagrave.tp (LP vip+).
 * 2026-12-09: KasadyaGuild 1.0.0: /guild + subcommands (/guilds = every guild since 1.1.2, 2026-12-12; /guild boss since 1.2.0, 2026-12-12), /gchat (alias /guildchat; EssentialsX owns /gc). See ./guilds.ts.
 * 2026-12-06: KasadyaPets 1.3.0 PetsCommand: /pets (alias /pet), /pets index | hatch | feed | boost [pet]. Every menu action is one
 *   click / tap (Menus.java), so it works the same on Bedrock and phones.
 * 2026-12-30 release: /cropshop (/crops, /cshop) + /sellcrops menu (KasadyaCrops 1.1.0, crops open to everyone), /buyplot (/extraplot),
 *   /skin (SkinsRestorer on the proxy, for everyone since 2026-12-16).
 * 2026-12-30: KasadyaPets 1.5.0: /pets rename <name> | reset (alias /pets name), Rename button next to the pet in its menu. LIVE 03:21;
 *   kasadyapets.rename first on LP group mvp+, since ~03:35 on group default (owner: "make pet name chaing accesable to everyone").
 * 2026-12-06: KasadyaForms 1.0.0 (own plugin, survival + hub, bridge on the proxy): /bedrockmenus [forms|chest] (alias /bmenus,
 *   default true) picks Bedrock forms or chest menus for yourself. Java players are not affected.
 * 2026-12-06: KasadyaLocation 1.0.0 (own plugin, survival): /location (alias /loc, default true) = own place + coordinates;
 *   /loc <player> is op only (kasadyalocation.others).
 * KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens
 *   by clicking the NPC. lab, delves, solo, create, quick, start, join, list, open and /dungeon <dungeon> (party / invite without a
 *   name when not in a party) only work next to the Dungeon Master (10 blocks).
 * Dungeon loot rework (owner 2026-12-28): Gloomhold Keep is gone (rootbound is the one delve word); KasadyaDelves 1.15.0 DungeonCommands +
 *   Tower.enter: /dungeon tower [fresh], the leader takes the online party (b14, owner 2026-12-28 "dont allow any shortcut on dungeon like
 *   /dungeon tower": only next to the Dungeon Master, like every other dungeon; b13 allowed it from spawn and the Wild); the
 *   Dungeon Merchant is one tabbed menu (Weapons, Armor, Tavern, Keys, Locksmith, Coins, Sell, Forge), the Cleric Helmet trades are gone.
 * KasadyaDelves 1.15.0 b16 (owner 2027-01-02 "separate the endless tower dungeon and only accessable in TOWER MASTER npc"): every tower word
 *   only works next to the Tower Master NPC (away: /warp dungeon); /dungeon tower there opens the tower page (the NPC click runs it).
 * 2026-12-24: KasadyaWings 1.0.0 (LIVE since the survival restart 2026-12-24 10:00, 1.0.3 since 2026-12-26 08:10; /root/wings): /wings moves wings from the hand or the helmet
 *   slot into a wing slot (player data), /unwings gives them back (default true; Pl-Hide-Pro whitelist).
 *   1.0.4 (STAGED 2026-12-29 for the next survival restart; owner "I can see the parts of the wings in first person"): your own copy (F5)
 *   turns toward your view or hides where a part would be on your first-person screen (FOV 110, up to 21:9). Arsenal Wings, Eagle
 *   Ascendant Wing and Star Devourer Wings reach past the eyes, so their wearer never sees them; other players always see all wings.
 */
export const commands: WikiPage = {
  slug: 'commands',
  title: 'Commands',
  summary: 'Every player command on KasadyaCraft, grouped by what you want to do. Rank-only commands are marked.',
  icon: 'scroll',
  category: 'basics',
  order: 4,
  updated: '2026-12-30',
  keywords: [
    'commands',
    'help',
    '/menu',
    '/help',
    '/tutorial',
    'list',
    'cmd',
    'how do i',
    '/dungeon',
    'delve',
    '/fish',
    '/ae',
    '/fly',
    '/msg',
    '/ah',
    '/pets',
    '/loc',
    '/cropshop',
    '/sellcrops',
    '/buyplot',
    '/skin',
    'coordinates',
    'coords',
  ],
  related: ['world-and-warps', 'ranks', 'economy', 'faq'],
  body: [
    {
      type: 'p',
      text: 'Lost? Most things are one menu away. When in doubt, type `/menu`.',
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'A rank badge next to a command means you need that rank or higher. Everything without a badge works for everyone. Words in <angle brackets> are things you fill in, like a player name.',
    },
    { type: 'h2', text: 'Hub' },
    {
      type: 'commands',
      items: [
        { command: '/survival', description: 'From the hub, go to Survival. `/smp` and `/server smp` work too.' },
        { command: '/hub', description: 'Back to the hub from anywhere. Also `/lobby`.' },
        { command: '/register <password> <password>', description: 'First time without a paid account: pick your password. At least 8 characters.' },
        { command: '/login <password>', description: 'Log in. Paid Java accounts and Bedrock players do not need it.' },
        { command: '/changepassword <old> <new>', description: 'Change your password.' },
      ],
    },
    { type: 'h2', text: 'Menus and help' },
    {
      type: 'commands',
      items: [
        { command: '/menu', description: 'The Guide menu with every feature. `/help` and `/guide` open it too.' },
        { command: '/tutorial', description: 'New players: shows your current Tutorial step again (the box with what to do and the command to type).' },
        { command: '/skip', description: 'Skip the cinematic at the start of the Starter Dungeon. Holding sneak works too.' },
        { command: '/rules', description: 'The server rules.' },
        { command: '/warps', description: 'The warp menu.' },
        { command: '/links', description: 'Discord and website links. `/socials` opens it too.' },
        { command: '/discord', description: 'Get the Discord invite in chat.' },
        { command: '/wiki', description: 'Get the link to this wiki in chat.' },
        { command: '/items', description: 'Get the link to the Item map in chat: every dungeon item and where it drops.' },
        { command: '/patch', description: 'Get the link to the patch notes in chat.' },
        { command: '/vote', description: 'The vote menu. Click a site to get its link in chat.' },
        {
          command: '/stats [player]',
          description:
            "Your stats: player kills, deaths, duel wins and losses, dungeon wins (delve and Lab of Horrors clears) and boss wins (#1 damage on a guild boss, World Boss or Mossfall boss that dies). Add a name to see someone else's. Duel and boss wins count from 18 December 2026.",
        },
        { command: '/path', description: 'Your Tutorial: six first steps on the server, each with a reward. `/path hide` hides it from your sidebar.' },
        {
          command: '/streak',
          description: 'Your daily login streak: a reward every day you log in, a big one on day 7, and a Rested bonus after 3+ days away.',
        },
        {
          command: '/delver',
          description:
            'Your Delver Rank: it grows with every dungeon run, with a reward at every new rank, and shows on your sidebar. `/delverrank` works too.',
        },
        { command: '/collection', description: 'Your collection log: the dungeon uniques and pets you found, with rewards for finishing parts of it.' },
        {
          command: '/togglescoreboard',
          description:
            'Hide the scoreboard on the right of your screen (dungeon and event boards too), or show it again. Your choice is saved. `/togglesb` works too.',
        },
        {
          command: '/bedrockmenus chest',
          description:
            'Bedrock only: menus open as the normal chest view instead of Bedrock menus with big buttons. `/bedrockmenus forms` switches back. Also `/bmenus`.',
        },
      ],
    },
    { type: 'h2', text: 'Getting around' },
    {
      type: 'commands',
      items: [
        { command: '/spawn', description: 'Go to the Survival spawn.' },
        { command: '/loc', description: 'Where you are: the world, dungeon or plot (plot number and owner) and your X, Y, Z. Also `/location`.' },
        { command: '/warp <name>', description: 'Warps: spawn, shop, mall, crates, afk, dungeon, pvp, duel, dummies, leaderboards, fish.' },
        { command: '/sethome <name>', description: 'Save a home where you stand.' },
        { command: '/home <name>', description: 'Go to a home. With just one home, `/home` is enough.' },
        { command: '/delhome <name>', description: 'Delete a home.' },
        { command: '/wild', description: 'Random teleport into the Wild. `/rtp` works too. 60 second cooldown.' },
        { command: '/nethertp', description: 'Random teleport into the Nether.' },
        { command: '/endtp', description: 'Random teleport into the End.' },
        { command: '/rtpmenu', description: 'Menu with all random teleports.' },
        { command: '/tpa <player>', description: 'Ask to teleport to someone.' },
        { command: '/tpaccept', description: 'Accept a teleport request. `/tpdeny` says no.' },
        { command: '/tpacancel', description: 'Cancel a request you sent.' },
        { command: '/tptoggle', description: 'Block or allow teleport requests.' },
        { command: '/tpahere <player>', description: 'Ask someone to teleport to you.', rank: 'vip-plus' },
        { command: '/back', description: 'Back to your last spot, including where you died.', rank: 'vip-plus' },
        { command: '/grave', description: 'Your graves: where they are and when they are cleared. See [Graves](/wiki/graves).' },
        { command: '/grave tp [number]', description: 'Teleport to your grave, once an hour.', rank: 'vip-plus' },
      ],
    },
    { type: 'h2', text: 'Money and trading' },
    {
      type: 'commands',
      items: [
        { command: '/bal', description: 'Your balance. `/money` works too.' },
        { command: '/baltop', description: 'The richest players.' },
        { command: '/pay <player> <amount>', description: 'Send money to a player.' },
        { command: '/paytoggle', description: 'Stop or allow incoming payments.' },
        { command: '/shop', description: 'The server shop.' },
        { command: '/sellgui', description: 'A window to drop items in and sell them.' },
        { command: '/sellall inventory', description: 'Sell everything sellable in your inventory. Careful!' },
        { command: '/sellall hand', description: 'Sell the stack in your hand.' },
        { command: '/season', description: 'This season: the items the shop pays 50% more for, and when it ends. See [Economy](/wiki/economy).' },
        { command: '/fishmarket', description: 'Sell your fish. Pays far more than `/sell`. See [Fishing](/wiki/fishing).' },
        { command: '/cropshop', description: 'Buy seeds, Wooden Planters and watering cans for the custom crops. `/crops` and `/cshop` work too. See [Custom crops](/wiki/crops).' },
        { command: '/sellcrops', description: 'The Sell Crops menu: click a crop to sell all of it, or Sell All. Nothing sells until you click.' },
        { command: '/trade <player>', description: 'Safe trade window. Stand within 10 blocks.' },
        { command: '/coinflip <amount> <heads|tails>', description: 'Bet money against another player. Minimum $1,000. `/cf` for short.' },
        { command: '/points', description: 'Your points.' },
        { command: '/tokens', description: 'Your Tokens.' },
        { command: '/buy', description: 'The web store: premium ranks and store crate keys. `/store` works too.' },
        { command: '/purchase', description: 'All shops in one menu: Ranks, Token Shop, Point Shop and the web store.' },
        { command: '/tokenshop', description: 'Token Shop: spend Tokens on every crate key, also the Spawner key. `/keys` works too.' },
        { command: '/pointshop', description: 'Point Shop: spend points on Tokens (25 points each), Vote and Resource keys, chat and glow colours.' },
        { command: '/ranks', description: 'Pick In-game Ranks (unlocked with money) or Premium Ranks (VIP to MVP++, sold on the web store).' },
        { command: '/rankup', description: 'The in-game ranks: unlock the next one with the money you earn.' },
        { command: '/keys', description: 'Same as `/tokenshop`: buy crate keys with Tokens.' },
      ],
    },
    { type: 'h2', text: 'Plots' },
    {
      type: 'commands',
      items: [
        { command: '/plot auto', description: 'Claim your free plot.' },
        { command: '/plot home', description: 'Go to your plot.' },
        { command: '/plot visit <player>', description: "Visit someone's plot." },
        { command: '/plot trust <player>', description: 'Let a friend build, even while you are offline.' },
        { command: '/plot add <player>', description: 'Let a friend build while you are online.' },
        { command: '/plot deny <player>', description: 'Ban someone from your plot.' },
        { command: '/fly', description: 'Use your vote fly time, on your own plots and plots you are trusted on.' },
        { command: '/tempfly', description: 'How much fly time you have left.' },
        { command: '/flyvoucher use', description: 'Use the Fly Voucher in your hand (right-clicking it does the same).' },
        { command: '/buyplot', description: 'Buy one extra plot for $500,000, once per player, on any rank. `/extraplot` works too. See [Plots](/wiki/plots#buy-an-extra-plot).' },
      ],
    },
    { type: 'p', text: 'All plot commands, and how fly time works, are on [Plots](/wiki/plots).' },
    { type: 'h2', text: 'Guilds' },
    {
      type: 'commands',
      items: [
        { command: '/guild', description: 'The guild menu: every member with their head, level, bank, land, home and invites.' },
        { command: '/guilds', description: 'Every guild on the server, highest level first.' },
        { command: '/guild create <name>', description: 'Start a guild for $10,000.' },
        { command: '/guild invite <player>', description: 'Invite a player to your guild.' },
        { command: '/guild deposit <amount>', description: 'Put money in the guild bank.' },
        { command: '/guild claim', description: 'Claim land in the Wild: first 3 × 3 chunks around you ($3,000,000), then one chunk next to it ($333,333).' },
        { command: '/guild map', description: 'A map of the chunks around you: your land, other guilds and where you can claim.' },
        { command: '/guild home', description: 'Teleport to the guild home (level 2+).' },
        { command: '/guild boss', description: 'The Guild Boss: Friday, Saturday and Sunday 8:30 PM (PH time). Join with `/guild boss join`.' },
        { command: '/guild boss small', description: 'The Small Guild Boss for guilds with fewer than 5 members: a lighter boss on the same nights.' },
        {
          command: '/guild league',
          description:
            "The weekly Guild League: points from members' dungeon clears and guild boss places. Every Monday the top 3 guilds win bank money and member rewards.",
        },
        {
          command: '/rift',
          description:
            'Dungeon Rifts in the Wild (every 1 to 2 hours there is a 30% chance one opens, when 3+ players are online; everyone is told in chat and on Discord when one opens): where the rift is. A portal rift is fought with PvP on, an inside rift is a peaceful arena. Everyone who helps gets loot.',
        },
        {
          command: '/boss',
          description:
            'The World Boss: every Wednesday 3 PM (PH time), everyone for themselves. Join, live status and rewards. See [World Boss](/wiki/world-boss).',
        },
        {
          command: '/escort',
          description:
            'Escort Santa, the Christmas event: go to Santa while it is on (`/escort info` = your circle time and damage, `/escort music` = music off/on). See [Escort Santa](/wiki/escort-santa).',
        },
        { command: '/gchat <message>', description: 'Talk in guild chat.' },
      ],
    },
    { type: 'p', text: 'Every guild command, the levels and the objectives are on [Guilds](/wiki/guilds).' },
    { type: 'h2', text: 'Fishing' },
    {
      type: 'commands',
      items: [
        { command: '/fish', description: 'The fishing menu.' },
        { command: '/fishguide', description: 'The full fishing guide: fish, rods, bait, augments.' },
        { command: '/fishmarket', description: 'Sell your fish.' },
        { command: '/ifevaluator', description: 'Reveal unknown fish before you sell them (free).' },
        { command: '/ifcatalog', description: 'Every fish you caught.' },
        { command: '/fishtopscore', description: 'This week\u2019s fish top. `/ifleaderboard` shows the all-time top.' },
        { command: '/ifparty', description: 'Fishing parties (not dungeon parties).' },
      ],
    },
    { type: 'h2', text: 'Custom enchants' },
    {
      type: 'commands',
      items: [
        { command: '/ae', description: 'The custom enchants menu with the Enchant Guide and Build Ideas. `/enchants` works too.' },
        { command: '/ae guide', description: 'Every custom enchant per item.' },
        { command: '/ae info <enchantment>', description: 'What one enchant does and which items it goes on.' },
        { command: '/enchanter', description: 'Buy enchant books with XP. `/e` and `/ce` work too.' },
        { command: '/ce bulk', description: 'Buy many enchant books of one rarity at once, as many as your XP pays for.' },
        { command: '/usebook', description: 'Put a book, scroll or dust on an item by tapping. Made for phones.' },
        { command: '/tinkerer', description: 'Trade books for dust, enchanted gear for XP.' },
        { command: '/alchemist', description: 'Combine books and dust.' },
      ],
    },
    { type: 'p', text: 'How books, scrolls and dust work: [Custom enchants](/wiki/custom-enchants).' },
    { type: 'h2', text: 'Player shops' },
    {
      type: 'commands',
      items: [
        { command: '/ah', description: 'Everything for sale in the Shopping Mall. Buy it from anywhere.' },
        { command: '/ah <name>', description: 'Search the Mall shops, for example `/ah diamond`.' },
        { command: '/qs find <item>', description: 'Find the nearest shop that sells an item.' },
        { command: '/qs price <amount>', description: 'Change the price of the shop you are looking at. Costs $50.' },
        { command: '/qs buy', description: 'Turn the shop you are looking at into a buying shop.' },
        { command: '/qs sell', description: 'Turn it back into a selling shop.' },
        { command: '/arm', description: 'Menu for the Mall stalls you rent.' },
      ],
    },
    { type: 'h2', text: 'Rewards and cosmetics' },
    {
      type: 'commands',
      items: [
        { command: '/dquests', description: 'Your daily quests. `/quests` works too.' },
        { command: '/rewards', description: 'Daily, weekly and monthly rewards.' },
        { command: '/levels', description: 'Playtime levels and their rewards.' },
        { command: '/kit starter', description: 'The starter kit, once a day.' },
        { command: '/skin <player>', description: 'Wear the skin of any Java player name. `/skin clear` gives you your own skin back.' },
        { command: '/tags', description: 'Buy and wear picture tags.' },
        { command: '/cosmetics', description: 'Chat colours, glow and tags.' },
        {
          command: '/colors',
          description: 'Chat colours: unlock them with points and pick one for your messages or your name. /color and /chatcolor open the same menu.',
        },
        { command: '/glow', description: 'Glow outline: unlock colours with points, turn one on or off. /glowshop opens the same menu.' },
        {
          command: '/wings',
          description:
            'Put the wings in your hand (or on your head) in your wing slot. Then you can wear a real helmet and your wings at the same time. Other players always see them. In F5 you see your own wings too, but they hide when you look far up or down, so they never block your view in first person. Arsenal Wings, Eagle Ascendant Wing and Star Devourer Wings are too big for that: only other players see them. See [Crates](/wiki/crates).',
        },
        { command: '/unwings', description: 'Take your wings out of the wing slot and back into your inventory.' },
        {
          command: '/cosmeticforge',
          description:
            'The Cosmetic Forge: move all the enchants of a normal item onto a cosmetic of the same type, with no anvil and no "Too Expensive". 5 Gold Coins. `/cforge` works too. The NPC stands at spawn. See [Crates](/wiki/crates#cosmetic-forge).',
        },
        { command: '/paint', description: 'Draw pixel art, look at your paintings and show them to friends. See [Painting](/wiki/painting).' },
      ],
    },
    { type: 'h2', text: 'Pets' },
    {
      type: 'commands',
      items: [
        {
          command: '/pets',
          description:
            'Your pets. Click a pet to summon it or put it away, pick its boost, feed it treats, ascend or release it. One tap works on Bedrock and phones too. `/pet` works too. See [Pets](/wiki/pets).',
        },
        { command: '/pets hatch', description: 'Hatch the Pet Eggs you carry. Eggs only drop in the dungeons.' },
        { command: '/pets feed', description: 'Feed a Pet Treat to your active pet.' },
        { command: '/pets boost [pet]', description: 'Pick the boost of your active pet, or of the pet you name.' },
        { command: '/pets index', description: 'Every pet there is, and which ones you have found.' },
        {
          command: '/pets rename <name>',
          description:
            'Give your pet its own name, shown above it and in the menus (up to 16 letters). It names the pet you clicked **Rename** for in its menu, or your active pet. `/pets rename reset` takes the name off.',
        },
      ],
    },
    { type: 'h2', text: 'Lab of Horrors' },
    {
      type: 'commands',
      items: [
        { command: '/warp dungeon', description: 'Go to the dungeon entrance.' },
        {
          command: '/dungeon lab',
          description:
            'The Lab of Horrors page (next to the Dungeon Master): play solo, make a party, quick join, open parties, accept an invite. A click on the Dungeon Master and then on **Lab of Horrors** opens it too.',
        },
        { command: '/dungeon invite <player>', description: 'Invite a friend to your party.' },
        { command: '/dungeon accept', description: 'Accept a party invite.' },
        {
          command: '/dungeon start',
          description: 'Start the run of your party (leader, next to the Dungeon Master). Your party gets its own copy of the lab.',
        },
        { command: '/dungeon leave', description: 'Leave a run. In a party the others are asked first, and you leave together.' },
        { command: '/dungeoninfo', description: 'The Dungeon Codex: mobs, boss and loot. `/codex` works too.' },
        { command: '/locksmith', description: 'Decipher dungeon books and trade Lab loot for crate keys.' },
        {
          command: '/dungeontrader',
          description:
            'The Dungeon Merchant menu, in tabs: craft dungeon weapons and armor, Tavern weapons, Chamber Keys, the Locksmith, coins, selling materials and the Forge. The merchant itself is at `/warp dungeon`.',
        },
        {
          command: '/dforge',
          description:
            'The Dungeon Forge: hold a Sharpness V sword or axe and upgrade it to Sharpness VI for 45 Gold Coins. Your other enchants stay. Also the Forge tab of the Dungeon Merchant.',
        },
        {
          command: '/dungeondrops',
          description:
            'Every dungeon drop on 7 pages (coins, relics, Pet Eggs, Lab items, materials, cores, Recipe Scrolls, Armor Patterns, enchanting items): where it drops and what it is for.',
        },
        { command: '/dchat <message>', description: 'Talk only to your dungeon party (Lab of Horrors and the delve).' },
      ],
    },
    { type: 'h2', text: 'Delves' },
    {
      type: 'p',
      text: 'Our delve is The Rootbound Foundry: type `rootbound` where a command needs a delve. How it all works: [Delves](/wiki/delves).',
    },
    {
      type: 'commands',
      title: 'Before a run',
      items: [
        {
          command: '/dungeon',
          description:
            'Takes you to the Dungeon Master at spawn (it runs `/warp dungeon`, so you wait 3 seconds). Click the NPC to choose a dungeon: pick a delve, see open parties and invitations, read the codex. In a party it opens your party.',
        },
        { command: '/dungeon solo <delve>', description: 'Go in alone, at once (next to the Dungeon Master).' },
        {
          command: '/dungeon tower',
          description:
            'Opens the [Endless Tower](/wiki/endless-tower) page next to the Tower Master at spawn (from anywhere else it takes you there first, then click the Tower Master). Climb solo goes in at once; Party makes a tower party. You start after your checkpoint of the week.',
        },
        { command: '/dungeon tower fresh', description: 'Climb the Endless Tower from floor 1 (next to the Tower Master).' },
        {
          command: '/dungeon create tower',
          description:
            'Make an Endless Tower party next to the Tower Master: no player limit, each player after the first adds 50% more monsters. Invite with `/dungeon invite name`, start with `/dungeon start`. `/dungeon quick tower` joins an open one, `/dungeon list tower` shows them.',
        },
        {
          command: '/dungeon starter',
          description:
            'New players only: the Starter Dungeon, a short guided dungeon you can clear once (a pet egg and iron gear at the end). It is not in the Dungeon Master menu; the Tutorial (`/path`) leads you there.',
        },
        {
          command: '/dungeon mossfall',
          description:
            'The page of [Mossfall Ruins](/wiki/mossfall-ruins), our open PvP dungeon (next to the Dungeon Master). `/dungeon mossfall enter` goes in alone, `/dungeon create mossfall` makes a party for it.',
        },
        {
          command: '/dungeon mossfall spots',
          description: 'The safe spots of Mossfall Ruins and how far away they are. `/dungeon mossfall bosses` shows the bosses.',
        },
        { command: '/dungeon create <delve>', description: 'Make a party for up to 5 players (next to the Dungeon Master).' },
        { command: '/dungeon quick <delve>', description: 'Join an open party, or wait for other players (next to the Dungeon Master).' },
        { command: '/dungeon invite <player>', description: 'Invite a friend to your party.' },
        { command: '/dungeon accept', description: 'Accept an invitation. `/dungeon decline` says no.' },
        { command: '/dungeon list', description: 'Open parties that anyone can join (next to the Dungeon Master).' },
        { command: '/dungeon join <player>', description: "Join that player's open party (next to the Dungeon Master)." },
        { command: '/dungeon open', description: 'Let anyone join your party (next to the Dungeon Master). `/dungeon close` makes it invite only.' },
        { command: '/dungeon start', description: 'Leader only, next to the Dungeon Master: start the run. `/dungeon stop` stops the countdown.' },
        { command: '/dungeon kick <player>', description: 'Leader only: remove someone from your party.' },
        { command: '/dungeon promote <player>', description: 'Leader only: make someone else the leader.' },
        {
          command: '/dungeon leave',
          description: 'Leave your party. Inside Mossfall Ruins it takes you back to spawn with your loot (only from a safe spot).',
        },
        { command: '/dungeon claim', description: 'Delve rewards that did not fit in your inventory.' },
        { command: '/dungeon help', description: 'A short list of these commands in chat.' },
      ],
    },
    {
      type: 'commands',
      title: 'Inside a run',
      items: [
        { command: '/dungeon', description: 'The Guide menu: your goal, progress, tips, lives, the trail switch, the codex and Leave.' },
        { command: '/dungeon guide', description: 'The same Guide menu.' },
        { command: '/dungeon trail', description: 'Hide or show the glowing floor that leads the way. Only for you.' },
        { command: '/dungeon codex', description: 'Monsters, dangers and the boss of this delve. `/codex` works too. Outside a run it lists every delve.' },
        { command: '/dungeon leave', description: 'Leave. Alone you go at once. In a party the others are asked, and everyone leaves together.' },
        { command: '/dungeon agree', description: 'Agree to leave. `/dungeon yes` works too.' },
        { command: '/dungeon stay', description: 'Not done yet. `/dungeon no` works too.' },
        { command: '/dungeon cancel', description: 'Take back your own leave request.' },
        { command: '/dungeon vote', description: 'Open the leave vote menu again.' },
      ],
    },
    { type: 'h2', text: 'Chat and friends' },
    {
      type: 'commands',
      items: [
        { command: '/msg <player> <message>', description: 'Private message with a bell sound. `/tell`, `/w`, `/whisper`, `/m` and `/t` work too.' },
        { command: '/r <message>', description: 'Reply to your last private message. `/reply` works too.' },
        { command: '/ignore <player>', description: 'Hide chat and private messages from a player.' },
        {
          command: '/togglechat',
          description:
            "Hide everyone's public chat for you, or show it again. Private messages, guild chat and announcements still come. While it is hidden you can't talk in public chat. Your choice is saved.",
        },
        { command: '/mail send <player> <message>', description: 'Leave a message for someone who is offline.' },
        { command: '/mail read', description: 'Read your mail.' },
        { command: '/report <player> <reason>', description: 'Report a player to the staff.' },
        { command: '/helpop <message>', description: 'Message the staff who are online.' },
        { command: '/afk', description: 'Mark yourself as away.' },
        { command: '/list', description: 'Who is online.' },
      ],
    },
    { type: 'p', text: 'Mentions (`@name`), `[item]` and the chat filter: [Chat and messages](/wiki/chat).' },
    { type: 'h2', text: 'Just for fun' },
    {
      type: 'commands',
      items: [
        { command: '/trash', description: 'Open a bin to throw items away.' },
        { command: '/controls', description: 'How to use legendary weapon abilities.' },
        { command: '/sit toggle', description: 'Turn sitting by right-click off or on.' },
        { command: '/sit', description: 'Sit down where you stand.', rank: 'vip' },
        { command: '/lay', description: 'Lie down.', rank: 'vip-plus' },
        { command: '/layback', description: 'Lie on your back.', rank: 'vip-plus' },
        { command: '/bellyflop', description: 'Lie flat on your belly.', rank: 'vip-plus' },
        { command: '/spin', description: 'Spin around on the spot.', rank: 'vip-plus' },
        { command: '/crawl', description: 'Crawl through 1 block gaps.', rank: 'mvp' },
      ],
    },
    {
      type: 'p',
      text: 'No rank? You can still sit on stairs, slabs and carpets: right-click one with an empty hand.',
    },
    { type: 'h2', text: 'Rank commands' },
    {
      type: 'commands',
      items: [
        { command: '/nv on', description: 'Night vision. `/nv off` turns it off.', rank: 'vip' },
        { command: '/craft', description: 'A crafting table anywhere.', rank: 'vip' },
        { command: '/kittycannon', description: 'Fire an exploding kitten. Purely for laughs.', rank: 'vip' },
        { command: '/kit vip', description: 'Your rank kit. Every rank has one: `/kit vip+`, `/kit mvp` and so on.', rank: 'vip' },
        { command: '/anvil', description: 'An anvil anywhere.', rank: 'vip-plus' },
        { command: '/grindstone', description: 'A grindstone anywhere.', rank: 'vip-plus' },
        { command: '/carttable', description: 'A cartography table anywhere.', rank: 'vip-plus' },
        { command: '/loom', description: 'A loom anywhere.', rank: 'mvp' },
        { command: '/condense', description: 'Turn ingots and gems into blocks.', rank: 'mvp' },
        { command: '/feed', description: 'Fill your hunger bar.', rank: 'mvp' },
        { command: '/repair', description: 'Repair the item in your hand.', rank: 'mvp' },
        { command: '/seen <player>', description: 'When a player was last online.', rank: 'mvp' },
        { command: '/stonecutter', description: 'A stonecutter anywhere.', rank: 'mvp-plus' },
        { command: '/heal', description: 'Restore your health. 60 second cooldown.', rank: 'mvp-plus' },
        { command: '/hat', description: 'Wear the item in your hand as a hat.', rank: 'mvp-plus' },
        { command: '/echest', description: 'Open your ender chest anywhere.', rank: 'mvp-plus' },
        { command: '/fly', description: 'Fly in the plot world and the Shopping Mall. It switches off when you leave.', rank: 'mvp-plus' },
        { command: '/beezooka', description: 'Launch a bee.', rank: 'mvp-plus' },
        { command: '/smithtable', description: 'A smithing table anywhere.', rank: 'mvp-plus-plus' },
        { command: '/bigtree', description: 'Grow a big tree where you look.', rank: 'mvp-plus-plus' },
        { command: '/pweather <type>', description: 'Your own weather. Only you see it.', rank: 'mvp-plus-plus' },
        { command: '/smite', description: 'Strike lightning where you look.', rank: 'mvp-plus-plus' },
        { command: '/clear', description: 'Empty your whole inventory.', rank: 'mvp-plus-plus' },
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      text: '`/clear` deletes everything in your inventory at once, and `/sellall inventory` sells everything the shop accepts. Neither can be undone.',
    },
  ],
}
