import type { ContentBlock } from '@/lib/content'

/*
 * Patch notes shown on /patch-notes, newest first. The same text goes to the Discord #patch-notes webhook.
 * Each note lists only what went live on the server that day.
 *
 * 2026-12-09 (survival restart ~02:54 VPS time): KasadyaGuild 1.0.0, KasadyaGrave 1.0.0, KasadyaMall 1.0.1,
 * KasadyaVote 1.1.0, senior staff ranks (badges pack v2). Facts: ./wiki/guilds.ts, ./wiki/graves.ts, /root/launch/CHANGELOG.md.
 * 2026-12-09 "guild-update": the guild on the TAB sidebar / nametag / chat (live 03:22, no restart) + KasadyaGuild 1.1.0
 * (chunk land, land titles, new /guild menu) + Bedrock add-on pack KasadyaSets (Eagle Ascendant + Aurion sets), live with the network
 * restart ~04:25 VPS time (/root/bedrock/sets/golive-sets.sh). Facts: ./wiki/guilds.ts, /root/launch/CHANGELOG.md.
 * 2026-12-12 "guild-boss-update": see the comment on that entry.
 */
export interface PatchNote {
  slug: string
  title: string
  /** YYYY-MM-DD, the day it went live. */
  date: string
  summary: string
  body: ContentBlock[]
}

export const patchNotes: PatchNote[] = [
  {
    // Everything live since the 12-31 10:25 note: 12-31 12:12 player maximum 250; 12-31 18:58 /root/crops/kc140/restart-kc140.sh
    // part 1 (KasadyaCrops 1.4.0: Crop Pot + old Watering Can swapped to Wooden Planter / Steel can, new tool prices, Greenhouse Glass
    // stacking; chest fix: set chest sizes = Cardael, solid, Valkyrie chest storage; KasadyaChestSafe 1.1.0 plot guard); 2027-01-01
    // 10:17 Cleric Helmet trades back (DUNGEON/TraderCleric.yml); 2027-01-02 NPC 62 Tower Master (00:36 + 01:33, no restart) and
    // restart-kc140.sh part2 02:14-02:18 (Java pin 0e922175: seed packets, wings like Cardael, shields = vanilla hold + block;
    // Bedrock KasadyaSets 1.11.4 + KasadyaExtras; KasadyaDelves b16 tower only at the Tower Master + KasadyaBoards 1.2.0 wall board;
    // KasadyaChestSafe 1.2.0 spear stand guard). Left out: account moves, item restores. Discord "Tower Master Update" message
    // 1588624063532900353 (no ping), posted 02:24 PH.
    slug: 'tower-master',
    title: 'Tower Master',
    date: '2027-01-02',
    summary: 'The Endless Tower now starts at the Tower Master with a leaderboard at spawn, cosmetic shields move like a real shield, and lots of farming and chest fixes.',
    body: [
      { type: 'h3', text: 'New: the Tower Master' },
      {
        type: 'list',
        items: [
          'The Endless Tower now starts at the **Tower Master**, a new NPC at spawn near the Dungeon Master. Click the Tower Master to open the tower.',
          'The Dungeon Master no longer opens the tower. `/dungeon tower` works next to the Tower Master; anywhere else it takes you to `/warp dungeon`.',
          '**Tower leaderboard** on the spawn wall: the 10 highest floors ever reached, plus your own best floor.',
        ],
      },
      { type: 'h3', text: 'Changed' },
      {
        type: 'list',
        items: [
          '**Cosmetic shields now move like the normal shield:** held at your side, raised in front of you when you block, in first and third person and in either hand, on Java and Bedrock.',
          '**Wings** in your hand and in item frames now have the same size and pose as the Cardael wings.',
          '**The Crop Pot and the old Watering Can are gone.** Your Crop Pots, placed ones too, turned into **Wooden Planters** and kept their water, fertilizer and crop. The old Watering Can turned into the **Steel Watering Can**, which does the same.',
          'The seeds of the 13 new crops now look like **seed packets**.',
          '**New Farm Supplies prices:** Copper Watering Can $750, Steel $3,000, Golden $8,000, Iridium $20,000 (now holds 10 water). Sprinkler $2,500, Quality Sprinkler $7,500, Iridium Sprinkler $25,000. Scarecrow $5,000, Soil Surveyor $1,000, Greenhouse Glass $150.',
          '**The Cleric Helmet is back** at the Dungeon Merchant: click it in the bottom-right corner. Same 5 tiers and prices as before.',
          '**Set chests** all have the size of the Cardael chest now, and you can no longer walk through them.',
          'The **Valkyrie chest** is a real chest now too, with 6 rows of storage. Old copies turn into the chest on their own.',
          'The server now has room for **250 players**.',
        ],
      },
      { type: 'h3', text: 'Fixed' },
      {
        type: 'list',
        items: [
          'Players you did not trust can no longer open the set chests on your plot.',
          '**Spears** can no longer push armor stands on plots.',
          'Greenhouse Glass can be placed on top of Greenhouse Glass.',
          'Bedrock: the seed packets, Greenhouse Glass and the Valkyrie chest show their own look.',
        ],
      },
      { type: 'h3', text: 'Known limits' },
      {
        type: 'list',
        items: ['On Bedrock, the tower leaderboard shows as floating text instead of writing on the wall.'],
      },
    ],
  },
  {
    // LIVE 2026-12-31 PH with two restarts: /root/crops/default1230/restart-crops.sh go (FORCE=1, owner: "dont wait for anything"):
    // KasadyaCrops 1.3.0 + CustomCrops default items (13 seasonal crops, Wooden Planter, 4 cans, 3 sprinklers, 15 fertilizers,
    // Scarecrow, Greenhouse Glass, Soil Surveyor, rare harvests), seasons + crows on (PlotWorld, started at Spring day 1), PLAYBOX
    // crop sheet fix (Java angles), set chests = CHEST storage + KasadyaChestSafe, KasadyaGrave 1.2.0 chest graves, shield poses
    // (/root/shield1231/golive-shield.sh, Bedrock KasadyaSets 1.11.2). Earlier on 12-31 (no restart): Lab of Horrors vases locked
    // (labvase.sk), Draedon without Resistance X during Lost Souls (mm reload 03:07), anti-bot (flood guard + Sonar DURING_ATTACK).
    // Left out: the account move (not public). Earlier notes checked: 12-30 crops note covers the first 12 crops, Crop Pot,
    // Watering Can, Dawg, /cropshop, /sellcrops; nothing here was posted before. Discord "Farm Supplies & Seasons Update" message
    // 1588020115046137917 (no ping), posted 10:25 PH.
    slug: 'farm-supplies-and-seasons',
    title: 'Farm Supplies + Seasons',
    date: '2026-12-31',
    summary: '13 new crops with seasons and crows, sprinklers, fertilizers and more in Farm Supplies, real storage set chests, chest graves and fixed shields.',
    body: [
      { type: 'h3', text: 'New: 13 crops' },
      {
        type: 'list',
        items: [
          '**Orchard Apple, Wine Grapes, Dragon Fruit, Green Cabbage, Chinese Cabbage, Sweet Corn, Wild Pineapple, Eggplant, Garlic, Hops, Chili Pepper, Red Packet and Vine Tomato.** Apples, grapes and dragon fruit fruit again after a harvest.',
          '**Rare harvests:** a golden Vine Tomato broken with a **Golden Hoe** gives Golden Tomatoes, and a ripe Green Cabbage, Wild Pineapple or Vine Tomato left on the plant can grow into an **Overgrown** one. They sell for $20 to $60.',
          'The Crop Shop and Sell Crops menus now have 3 pages. See [Custom crops](/wiki/crops) for every price.',
        ],
      },
      { type: 'h3', text: 'New: seasons and crows' },
      {
        type: 'list',
        items: [
          'The plots now have **Spring, Summer, Autumn and Winter**. The new crops only grow in their seasons, and some die when a season they cannot stand starts. A chat line tells you when the season changes. It is Spring now.',
          '**Greenhouse Glass** keeps the crops below it growing in every season.',
          '**Crows** can eat some of the new crops. A **Scarecrow** keeps them off every crop within 7 blocks.',
          'The first 12 crops have no seasons and no crows.',
        ],
      },
      { type: 'h3', text: 'New: Farm Supplies' },
      {
        type: 'list',
        items: [
          'A new button in the **Crop Shop**: Wooden Planter, 4 new watering cans, 3 **sprinklers** that water the pots around them, 15 **fertilizers** (more stars, bigger harvests, faster growth, less water, more rare crops), the Scarecrow, Greenhouse Glass and the **Soil Surveyor**, which shows a pot\'s water, fertilizer, growth and the season.',
        ],
      },
      { type: 'h3', text: 'Changed' },
      {
        type: 'list',
        items: [
          '**Cosmetic set chests are real chests now:** place one on the floor and open **6 rows of storage** with the set look. They cannot be burned, put on a donkey or turned into a plain chest.',
          '**Graves are real chests now.** They cannot be broken, blown up or emptied by hoppers. Old graves turn into chests on their own.',
          '**All cosmetic shields** now have the size and pose of the Star Devourer shield: in your hand, when blocking, in your inventory and in item frames. The Eagle Ascendant shield no longer lies flat.',
        ],
      },
      { type: 'h3', text: 'Fixed' },
      {
        type: 'list',
        items: [
          'Custom crops no longer look cut off from some angles on Java.',
          'Lab of Horrors: the vases are decoration only, so items can no longer get stuck in them.',
          '**Draedon** keeps taking damage while his Lost Souls are out.',
          'New anti-bot protection: during a bot attack, new players get a short automatic check when they join.',
        ],
      },
    ],
  },
  {
    // LIVE 2026-12-30 12:03 PH with a survival restart: /root/crops/potfix/restart-potfix.sh go (Paper block-updates
    // disable-noteblock-updates + disable-tripwire-updates true, Nexo noteblock.reimplement_noteblock_features true, KasadyaCrops 1.1.2:
    // PotLook pot/crop look repair, NoteSound = plain note blocks at vanilla volume/category, NoteTunes kept 12 old tunes).
    // Before this, redstone did not reach plain note blocks at all and pistons could not move them (tested on the local server).
    // Discord "Crop Pot + Note Block Fix" message 1587683433042280479 (no ping), posted 12:07 PH.
    slug: 'crop-pot-and-note-block-fix',
    title: 'Crop Pot + Note Block Fix',
    date: '2026-12-30',
    summary: 'Crop Pots no longer turn into note blocks, watered pots show as watered, and note blocks work with redstone again.',
    body: [
      { type: 'h3', text: 'Fixed: Crop Pots' },
      {
        type: 'list',
        items: [
          'Crop Pots no longer turn into plain note blocks when you right-click them.',
          'Pots that already changed fix themselves the next time someone visits the plot.',
          'Watered Crop Pots now show as watered after you use a water bucket or the **Watering Can**.',
        ],
      },
      { type: 'h3', text: 'Fixed: note blocks work like vanilla again' },
      {
        type: 'list',
        items: [
          'Redstone plays note blocks again: repeaters, clocks, buttons and levers.',
          'Observers and sculk sensors react to them, pistons can move them and keep the tune, and mob heads on top work.',
          'They are heard from as far away as in vanilla and follow your **Jukebox/Note Blocks** volume slider.',
          'Note blocks you tuned before keep their tune.',
        ],
      },
    ],
  },
  {
    // LIVE 2026-12-30 PH with one network restart: /root/rel1230b/restart-1230b.sh go (KasadyaCrops 1.1.1 + crops for everyone via
    // lp group default kasadyacrops.use, /shop CROPS button (ESGUI sections/Crops.yml + cropshopbtn.sk), KasadyaExtraPlot 1.0.0 /buyplot,
    // KasadyaForms crops/extra plot, Bedrock /root/bedrock/r1230b (KasadyaExtras pack: crop items + blocks, b1230 glyph pictures,
    // Lab of Horrors look, pet icons, Voidrend). Dawg The Farmer NPC 61 live 04:59 (no restart). Website: enchant-list, crops, pets, rifts.
    // Fixes the known limits of 12-28 (Lab look on Bedrock), 12-29 (rank icons as text) and 12-30 (MEDIA/Delver as text).
    // Discord "Crops & Extra Plots Update" message 1587583049871269939 (no ping; no website section there, site not deployed yet).
    slug: 'crops-and-extra-plots',
    title: 'Crops + Extra Plots',
    date: '2026-12-30',
    summary: 'Grow 12 custom crops on your plot, buy one extra plot for $500,000, and Bedrock now shows the crops, rank icons and new item pictures.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Custom crops:** 12 crops to grow on your plot: Cabbage, Lettuce, Moolis, Strawberry, Corn, Grape, Pineapple, Tomato, Banana, Lemon, Orange and Pomegranate. Place a **Crop Pot**, plant seeds on top and keep it watered with the **Watering Can**, a water bucket or rain. Right-click a ripe crop with an empty hand to harvest it; it replants itself. Every harvest is ★, ★★ or ★★★, and more stars sell for more. Crops only grow on plots. See [Custom crops](/wiki/crops).',
          '**Dawg The Farmer** at spawn opens the **Crop Shop** and the **Sell Crops** menu. The Crop Shop is also the new **CROPS** button in `/shop` and `/cropshop`; its **Buy amount** button switches between 1 and 16 per click.',
          '**Sell Crops menu:** `/sellcrops` now opens a menu instead of selling everything at once. Click one crop to sell just that one, or **Sell All**.',
          '**Extra plot:** every player can buy **one extra plot** for **$500,000** with `/buyplot` or the new button in the `/plot` menu. It adds 1 to your rank\'s plot limit (Default 1 → 2 up to MVP++ 6 → 7) and you keep it when you rank up. One per player. See [Plots](/wiki/plots).',
        ],
      },
      { type: 'h3', text: 'Bedrock' },
      {
        type: 'list',
        items: [
          'Custom crops, Crop Pots and every growth stage show their real models, and the crop items look like on Java.',
          'Rank icons, MEDIA logos, Delver icons, tags and staff badges are pictures now instead of colored text.',
          'Lab of Horrors items show their new look.',
          'The Bakunawa, Penguin, Phoenix and Star Whale pet icons and the Voidrend sword show properly.',
        ],
      },
      { type: 'h3', text: 'Website' },
      {
        type: 'list',
        items: [
          '[Every custom enchant](/wiki/enchant-list): all 181, with what each goes on, what it does per level, its chance and cooldown, and how enchants on several armor pieces stack.',
          'New pages: [Custom crops](/wiki/crops), [Pets](/wiki/pets) and [Dungeon Rifts](/wiki/rifts), plus a Guild League section in [Guilds](/wiki/guilds).',
        ],
      },
      { type: 'h3', text: 'Known limits' },
      {
        type: 'list',
        items: [
          'On Bedrock the tall crops (Corn, Tomato, Lemon, Orange, Pomegranate, the last Banana stage) look a little smaller, and aiming at a crop selects the whole plant.',
        ],
      },
    ],
  },
  {
    // LIVE 2026-12-30 PH: Sharpness Hook damage x0.6 (kguard reload 00:23), /patch /items /wiki (sitelinks.sk 02:00), release 03:21
    // (/root/media1230/restart-media.sh go: KasadyaGuard 1.2.2 border wall, KasadyaPets 1.5.0 pet names, media1230 TAB + above-head
    // MEDIA logos, chat Delver icon, TikTok icon), pet names for everyone 03:35 (lp group default kasadyapets.rename), chat Delver icons
    // without the tile 04:31 (/root/crops/live1230/restart-crops.sh go, pin 637f0c57). Left out: /checkinv /checkec (staff), custom
    // crops (staff test only), Bedrock pictures (not live). Discord "Pet Names & Border Update" message 1587570089350271180.
    slug: 'pet-names-and-border',
    title: 'Pet Names + World Border',
    date: '2026-12-30',
    summary: 'Name your pets, a world border you can\'t pearl past, new MEDIA and Delver icons, a weaker Sharpness Hook and three link commands.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Pet names:** give your pet its own name with `/pets rename <name>` or the **Rename** button next to your pet in its menu. The name shows above your pet and in the menus. Up to 16 characters: letters, numbers, spaces and . _ ! ? - (no colors). Names with blocked words are refused, and `/pets rename reset` takes the name off. Every player can do it, no rank needed. See [Commands](/wiki/commands).',
          '**Website links in game:** `/patch` gives the link to these patch notes, `/items` to the [Item Map](/wiki/item-map) and `/wiki` to the wiki. `/wiki` no longer opens the Guide menu; `/guide` still does.',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**MEDIA logos:** MEDIA creators now show a full **YOUTUBE**, **TIKTOK** or **FACEBOOK** logo in the tab list and on their own row above their head, between the guild name and their name. See [Ranks](/wiki/ranks).',
          '**Delver Rank in chat:** chat shows your Delver Rank icon after your rank icons. It has no background, so you can tell it apart from the rank icons. See [Chat](/wiki/chat).',
          'The TikTok icon no longer looks like it has extra space around it.',
          '**Sharpness Hook** hits less hard at every level (about 40% less). Sharpness Hook IX now hits about as hard as a crit with a Sharpness V netherite sword.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**World border:** an ender pearl can\'t take you past the world border anymore. A pearl that reaches the border drops back on the inside, like it hit a wall.',
          'Nether and End portals never put you outside the border. You come out at least 16 blocks inside it.',
        ],
      },
      { type: 'h3', text: 'Known limits' },
      {
        type: 'list',
        items: ['Bedrock players see the MEDIA logos and the Delver icon as colored text for now.'],
      },
    ],
  },
  {
    // LIVE 2026-12-29 23:32-23:34 PH (owner "lets do restart", one network restart): /root/events1229/restart-events.sh go (log
    // restart-events-go-2329.log, backup /root/events1229/backup-233256) = KasadyaAlerts 1.1.0, KasadyaRifts 1.3.0, KasadyaGuild 1.9.1,
    // KasadyaGuard 1.2.1, KasadyaEnchant 1.5.2, KasadyaDelves b15, KasadyaWings 1.0.4, KasadyaJourney 1.3.1 guided tutorial, attribute swap,
    // KasadyaToggles 1.0.0 + restart-ranks.sh apply-stopped (media icons, tag/Delver logos, chat rank icons, backup /root/ranks1229/backup-233256)
    // + proxy 3 GB / survival 14 GB / 2048 threads. Also never posted before: combat timer 20 s (live 12-29 10:44), Thunderlord trigger
    // (Skript, live 12-29 16:21), Goblin + Crimson Bud nerf (live 12-29 11:57). Enchant books never breaking was already in the 12-28 entry.
    // Discord "Tutorial & Rank Icons Update" message 1587494364643594355 (it also carries the real-spears lines, never posted there).
    slug: 'tutorial-and-rank-icons',
    title: 'Guided Tutorial + Rank Icons',
    date: '2026-12-29',
    summary: 'One guided tutorial for new players, rank icons and tag logos, /togglechat and /togglescoreboard, new combat rules and changes to rifts, Mossfall bosses and guild land.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Guided tutorial:** new players get one guided tutorial instead of the welcome film. A gold arrow shows the way, the next NPC glows (only you see it) and a box shows the command to type. Six steps: talk to the Guide, clear the Overgrown Outpost (`/dungeon starter`), hatch your first pet (`/pets hatch`), leave the spawn (`/rtp`), gear up (a stone pickaxe and 10 monsters) and claim a plot (`/plot auto`). Every step has a reward, and finishing gives a Gold Dungeon Coin and an Epic Key. New players stay at the spawn until they have talked to the Guide and started the Overgrown Outpost.',
          '**Rank icons in chat:** your rank shows as a small icon in front of your name in chat; the tab list stays the same. Hover a name in chat to see their guild and Delver Rank. See [Chat](/wiki/chat).',
          '**MEDIA rank:** for YouTube, TikTok and Facebook creators, with its own icon. See [Ranks](/wiki/ranks).',
          '**Tag logos:** Gloom Runner, Root Runner, Lab Runner, Tower Climber, Pet Collector and Collector are logos now. See [Tags](/wiki/tags).',
          '**Delver Rank logo:** your Delver Rank shows as a logo on the scoreboard.',
          '**Hide the chat or the scoreboard:** `/togglechat` hides everyone\'s public chat for you. Private messages, guild chat and announcements still come, and while it is hidden you can\'t talk in public chat. `/togglescoreboard` (or `/togglesb`) hides the scoreboard. Both choices are saved. See [Commands](/wiki/commands).',
          '**Attribute swapping** works like in vanilla: switch hotbar slots as you hit, and the hit uses the damage of the item you held with the enchants and abilities of the new one (spear, mace).',
          '**Event alerts in game:** rifts, the World Boss, guild bosses, vote parties and Mossfall bosses are announced in game too, not only on Discord.',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**Combat timer:** 20 seconds.',
          '**No elytra in combat.**',
          '**Ender pearls:** a 10 second cooldown in combat and no cooldown at all out of combat. In combat, pearls only work in the Wild, the Nether and the End.',
          '**Sharpness Hook:** its hits count against the target\'s armor, Protection and custom enchants.',
          '**Thunderlord:** fires after 3 hits in a row (each within 3 seconds). Getting hit no longer resets it, and it has a 5 second cooldown. See [Custom Enchants](/wiki/custom-enchants).',
          '**Dungeon Rifts:** every 1 to 2 hours there is a 30% chance a rift opens (3+ players online), every day.',
          '**Mossfall bosses** come back 1 to 2 hours after they die. See [Mossfall Ruins](/wiki/mossfall-ruins).',
          '**Guild land:** outsiders can\'t hurt any mob on another guild\'s land, hostile ones included, and their arrows, potions, pets, fire and wind charges do nothing there. PvP stays as it was, and the guild\'s Visitors settings can still allow things. See [Guilds](/wiki/guilds).',
          '**Mobs:** Goblins are slower and easier to catch, and the Crimson Bud\'s knockback is much smaller.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          'Your own wings no longer block your first-person view.',
          'More memory for the whole network and a fix for the crash on 29 December, for less lag.',
        ],
      },
      { type: 'h3', text: 'Known limits' },
      {
        type: 'list',
        items: ['Bedrock players see the rank icons and logos as colored text for now.'],
      },
    ],
  },
  {
    // LIVE 2026-12-29 03:45-03:48 PH (owner "restart now"): /root/rel1228/restart-spear.sh go (network restart + re-pin restart,
    // backup /root/rel1228/after-1228/spear-backup-034519). Owner 2026-12-28: "make all cosmetic weapons spear as actual spear type and also Morvain's Lance is a
    // Spear" + "also add AE for spear and just make it balance" + the dungeon helmet fix ("if I wear it its only shows this").
    // The plot revert in the same restart is one player's account matter: left out. Facts: ./wiki/crates.ts, ./wiki/custom-enchants.ts.
    // + owner 2026-12-28 "fix the forge bug": Cosmetic Forge 1.1.0 custom enchant cap (same jar, same restart).
    slug: 'real-spears',
    title: 'Real Spears + Spear Enchants',
    date: '2026-12-29',
    summary: 'The cosmetic spears and Morvain\'s Lance are real netherite spears now, spears take every sword custom enchant, and the new dungeon helmets show their model when you wear them.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Custom enchants on spears:** every custom enchant that goes on a sword now goes on a spear too, and White Scrolls work on spears as well. See [Custom Enchants](/wiki/custom-enchants).',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**Cosmetic spears are real spears:** the spear of every cosmetic set (Cardael, Eagle Ascendant, Aurion, Star Devourer, Thunderbolt, Crimson Emperor, Dracula, Fairy, Nora, Ghost, Fantasy and Christmas 2025) and **Morvain\'s Lance** now work like a netherite spear: longer reach, a jab that hits everything in a line and a charge attack. Spears you already have change the first time you join or open the chest they are in, and keep their name and all their enchants. See [Crates](/wiki/crates).',
          '**Cosmetic Forge:** forge a normal spear onto a cosmetic spear, the same way as a sword onto a sword.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          'The new dungeon helmets (Gloamwarden, Hexbound, Mossguard, Rootforged and Spireborn) show their model when you wear them instead of a purple square.',
          '**Cosmetic Forge:** forging onto a cosmetic that already had custom enchants could stack them past the enchant slot limit. A forge now stops at the slots (13 at most), tells you, and uses nothing.',
        ],
      },
    ],
  },
  {
    // 2026-12-28 ~14:34 PH network restart (/root/rel1228/golive-1228.sh, owner: "announce the update and restart the server",
    // scope "everything tested locally"): Paper 1.21.11 (spears) + plugin updates; the roadmap chain: KasadyaDelves 1.13 -> 1.14
    // (Starter Dungeon) -> 1.15 (Endless Tower, OPEN, replaces Gloomhold), KasadyaJourney 1.2.0 (/path, /streak, /delver,
    // /collection), KasadyaAlerts (Discord pings), KasadyaRifts 1.2.1, KasadyaGuild 1.9.0 (league + small guild boss); the dungeon
    // loot rework (Desktop/MC SERVER/ItemRework); Dungeon Items v2 weapons removed; KasadyaEnchant 1.5.0 (item breaking, cosmetics
    // never break); KasadyaPlotMerge 1.0.0 (armed 2026-12-26, loads with this start) + the rank merge sizes (live 2026-12-26 09:04,
    // never posted). Left out on purpose: Battle Pass (hidden, owner: "dont announce yet"), Supplies (on hold), staff tools.
    // Facts: ./wiki/endless-tower.ts, ./wiki/delve-facts.ts TOWER, ./wiki/dungeon-merchant.ts, ./wiki/custom-enchants.ts,
    // ./guides/claim-a-plot.ts, Roadmap-1226/ROADMAP.md.
    slug: 'endless-tower-and-spears',
    title: 'Endless Tower + Minecraft 1.21.11',
    date: '2026-12-28',
    summary:
      'The server runs Minecraft 1.21.11 with spears. The Endless Tower replaces Gloomhold Keep, new players get a Starter Dungeon and a Starter Path, rifts open in the Wild, guilds get a weekly league, and the dungeons drop new armor and weapons.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Minecraft 1.21.11:** spears and everything else from 1.21.11 are in the game. Join with 1.21.11 to use them.',
          '**The Endless Tower** (`/dungeon tower`) takes the place of Gloomhold Keep: floor after floor, a new theme every 20 floors, a boss on every 10th floor and a checkpoint on every 5th. Go alone or with a party of any size (every extra player brings 50% more monsters). Your checkpoint is saved for the week, and the weekly board resets on Monday at midnight (Philippine time). See [The Endless Tower](/wiki/endless-tower).',
          '**Starter Dungeon** (`/dungeon starter`): a short, easy dungeon for new players with a guide at every step. You can clear it once, and you get a pet egg and iron gear at the end.',
          '**Starter Path** (`/path`): five first steps on the server, each with a reward.',
          '**Daily streak** (`/streak`): log in every day for a growing reward, with a big one on day 7. Away for 3 days or more? You get a Rested bonus when you come back.',
          '**Delver Rank** (`/delver`): your rank grows with every dungeon run, with a reward at every new rank. `/collection` tracks the dungeon uniques and pets you found, with rewards for finishing parts of it.',
          '**Dungeon Rifts:** every 1 to 2 hours, when 3 or more players are online, a rift opens in the Wild. A portal rift is fought around the portal with PvP on; an inside rift takes you into a peaceful arena. `/rift` shows where it is. Everyone who helps gets loot, the top fighters the most.',
          '**Guild League** (`/guild league`): guilds earn weekly points from their members\' dungeon clears and guild boss places. Every Monday the top 3 guilds win guild bank money and rewards for their members.',
          '**Small Guild Boss:** guilds with fewer than 5 members get their own, lighter guild boss on the same nights as the guild boss (Friday, Saturday and Sunday, 8:30 PM Philippine time).',
          '**Discord pings:** our Discord now posts 15 minutes before the World Boss and the guild bosses, and when a vote party, the Escort, a rift or a Mossfall boss is ready.',
        ],
      },
      { type: 'h3', text: 'Dungeon loot' },
      {
        type: 'list',
        items: [
          '**Five new dungeon armor sets** (Gloamwarden, Hexbound, Mossguard, Rootforged and Spireborn) and **new dungeon weapons**, crafted from Recipe Scrolls, Armor Patterns and dungeon materials that drop in the dungeons. Every dungeon drops its own.',
          '**Enchant items** like White Scrolls, dusts, orbs and slot increasers now drop in set dungeons and have new pictures, and the Lab of Horrors items got new pictures too.',
          '**One Dungeon Merchant menu** with tabs: Weapons, Armor, Tavern, Keys, Locksmith, Coins, Sell and Forge. The MERCHANT at spawn opens it straight away, and `/dungeontrader` works from anywhere. See [Dungeon Merchant](/wiki/dungeon-merchant).',
          '**Enchant books never break your item:** a failed book is only used up. See [Custom Enchants](/wiki/custom-enchants).',
          'The old Dungeon Items v2 weapons are gone. The weapons to grind for are now the Fantasy and tower weapons, plus the Tavern weapons at the Dungeon Merchant.',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**Plot merge in two steps:** stand on one of your plots and type `/plot merge`, then walk onto the plot next to it and type `/plot merge` again. `/plot merge cancel` stops. Premium ranks can merge as many plots as their rank lets them own. See [Claim a plot](/guides/claim-a-plot).',
        ],
      },
      { type: 'h3', text: 'Known limits' },
      {
        type: 'list',
        items: [
          'Enchant items you already own keep their old look. New ones get the new pictures.',
          'On Bedrock the Lab of Horrors items keep their old look for now.',
        ],
      },
    ],
  },
  {
    // 2026-12-26 08:10 PH survival restart (CHANGELOG, /root/launch/restart-1225.sh): KasadyaWings 1.0.3 + KasadyaDummy 1.2.0.
    // Also never posted before: the wing slot itself (KasadyaWings 1.0.0 live 2026-12-24 10:00, off-hand look 1.0.1 12:12,
    // body turn 1.0.2 2026-12-25 05:37) and KasadyaGuild 1.8.1 (no homes for outsiders on guild land, live 2026-12-23 15:29).
    // Left out: Escort Santa (staff-run Christmas event, wiki escort-santa.ts), gifts, /ipcheck (staff), server-side work.
    // Facts: ./wiki/commands.ts (/wings), ./wiki/world-and-warps.ts (/warp dummies), ./wiki/guilds.ts (1.8.1).
    slug: 'wings-and-dummies',
    title: 'Wing Slot + Training Dummies',
    date: '2026-12-26',
    summary: 'Wear your wings and a real helmet at the same time with /wings, and test every custom enchant on the training dummies with any weapon, against a player or a mob.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Wing slot:** hold your wings (or wear them on your head) and type `/wings` to put them in your wing slot. Now you can wear a real helmet and your wings at the same time. `/unwings` puts them back in your inventory. Wings in the wing slot are only for looks: they add no armor, and your helmet protects you as usual. They hide while you are invisible, swimming, gliding or sleeping. See [Commands](/wiki/commands).',
          '**Every custom enchant works on the training dummies** at `/warp dummies`, not just the sword ones. Swords, axes, bows, crossbows, tridents and fishing rods all count. Damage from enchant effects (fire, poison, bleed, explosions) gets its own line in your summary, and Kill Aura shows as **☠ KILL**.',
          '**Test against a mob:** the top row of the dummy menu picks what the dummy is for your test: a **Player**, or a **Zombie**, **Skeleton**, **Spider**, **Enderman**, **Blaze** or **Cow**. Mob enchants like Death Punch, Bone Crusher, Immolate, Ender Slayer, Nether Slayer and Beastslayer work on the mob dummies. Then pick the armor as before. After your test the dummy turns back into a player. See [World and Warps](/wiki/world-and-warps).',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**Wings stay on your back:** wings in the wing slot sit on your back like wings held in your off-hand, turn with your body when you walk sideways or run in circles, and no longer show up in your own view when you turn fast in first person.',
          '**Players near a dummy are safe:** explosions and arrow rain from someone else\'s enchants at the dummies do not hit you.',
          '**No homes on another guild\'s land:** you can only set a home on guild land if you are in that guild. Homes that were already there still work. See [Guilds](/wiki/guilds).',
        ],
      },
      { type: 'h3', text: 'Known limits' },
      {
        type: 'list',
        items: [
          'Lightning is blocked at spawn, so when a lightning enchant (Strike, Paralyze, Deranged, Thunderlord) fires on a dummy you see a **⚡** in your hit messages.',
          'Netherling and Endmaster only work in the Nether and the End, and Nightowl and Nightwalker only at night, so they do not show at the dummies.',
          'An Enderman dummy cannot wear armor, so that test is always without armor.',
        ],
      },
    ],
  },
  {
    // 2026-12-22 evening (CHANGELOG): cosmetic hammers -> MACE + all cosmetics at the Star Devourer size (13:36, golive-cosmace.sh),
    // Thorns out of every kit (17:14), KasadyaGuild 1.8.0 (member PvP off on own land, bases by rank, /gchat mode, join as Recruit)
    // + KasadyaPack /sendpack (17:38, golive-tp.sh), the third-person x0.5 of 17:38 undone + KasadyaCosmeticForge 1.0.0 (restart ~21:3x,
    // /root/cforge/golive-forge.sh go --sizes). Facts: ./wiki/crates.ts (Cosmetic Forge), ./wiki/guilds.ts.
    slug: 'cosmetic-forge',
    title: 'Cosmetic Forge',
    date: '2026-12-22',
    summary: 'Move all your enchants onto your cosmetics at the new Cosmetic Forge, guild chat mode and bases by rank, no PvP between guild members on their own land, and cosmetic hammers that are real maces.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Cosmetic Forge:** an anvil says **Too Expensive!** once an item has lots of enchants, so your best enchants could never go onto a cosmetic. Now they can. Talk to the **Cosmetic Forge** NPC at spawn, or type `/cosmeticforge` (`/cforge` works too). Pick your cosmetic, then a normal item of the same type with the enchants you want (a sword for a sword, a helmet for a helmet), check the result and confirm. One forge costs **5 Gold Coins**.',
          'Every enchant moves onto the cosmetic: normal enchants and custom enchants, plus extra enchant slots and white or holy scrolls. If both have the same enchant, the higher level stays. If two enchants cannot go together (like Sharpness and Smite), the one from the normal item wins. The cosmetic keeps its look, and the normal item is used up. On a phone or console it works by tapping. Only crate cosmetics that are real gear can be forged (not wings), and dungeon gear cannot be used as the enchanted item. See [Crates](/wiki/crates#cosmetic-forge).',
          '**Guild chat mode:** type `/gchat` with no message and everything you type goes to your guild only. Type `/gchat` again to talk in public chat. `/guild chat` and the Guild Chat button do the same.',
          '**Bases by rank:** the leader and admins can give each rank (Recruit, Member, Officer, Admin) the main guild base, a base of its own, or no base at all. Use `/guild setbase <rank> here|main|none`, or **Guild Base** → **Bases by Rank** in `/guild`. Officers still set the main base. See [Guilds](/wiki/guilds).',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**No PvP between guild members on your own land:** members of the same guild cannot hurt each other while one of them is on their guild\'s land (hits, arrows, pets, TNT, potions). Outsiders can still fight you there, and members can still fight each other in the Wild.',
          '**New guild members join as Recruit**, not Member. The leader and admins can promote them in `/guild` → Members. Players who already joined keep their rank.',
          '**Cosmetic hammers are real maces:** the Eagle Ascendant, Star Devourer, Fairy, Nora and Thunderbolt hammers and the Crimson Emperor Mace now work like a real mace (smash attacks, Density and Wind Burst). Copies you already have change by themselves when you join. Names and enchants stay.',
          '**Every cosmetic is the Star Devourer size:** cosmetic weapons and tools now match the Star Devourer set in your hand, in other players\' hands, in your inventory, on the ground and in item frames. Wings, hats and crowns keep their size. The smaller look in other players\' hands from earlier this evening is undone.',
          '**Thorns is gone from all kits.** The MVP+ and MVP++ armour no longer has Thorns.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**Resource pack failed to load?** Ask a staff member: they can now send it to you again without you having to rejoin.',
        ],
      },
    ],
  },
  {
    // 2026-12-22 (CHANGELOG): Star Devourer key on Tebex (05:26, never announced), Cardael Scythe reshape + KasadyaDelves 1.12.4
    // (/dungeon -> Dungeon Master, restarts 06:26 + 06:32), staff gamemode bypass + delves respawn + /warps Spawn button (06:37-06:39),
    // kits rework (Essentials kits.yml, 06:53 + 07:02), one spawn world: spawn2 renamed to spawn, old spawn archived (restart 07:05,
    // /root/spawnmerge/golive-spawnmerge.sh).
    slug: 'kits-and-dungeon-master',
    title: 'Kits + Dungeon Master',
    date: '2026-12-22',
    summary: 'Max-enchanted MVP+ and MVP++ kits, dungeons start at the Dungeon Master, one spawn for everyone and a new look for the Cardael Scythe.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**MVP+ and MVP++ kits are max enchanted:** every sword, tool, armour piece, shield and bow has the best vanilla enchants, all with Unbreaking III and Mending. MVP+ is diamond, MVP++ is netherite. Sword: Sharpness V, Fire Aspect II, Looting III, Sweeping Edge III, Knockback II. Tools: Efficiency V and Fortune III. Armour: Protection IV and Thorns III, helmet Respiration III and Aqua Affinity, leggings Swift Sneak III, boots Feather Falling IV, Depth Strider III and Soul Speed III. Bow: Power V, Punch II, Flame.',
          '**MVP++ kit also gets a mace** (Density V, Wind Burst III, Fire Aspect II) **and 32 wind charges.**',
          '**More in the rank kits:** VIP and MVP now get a bow and arrows, MVP+ and MVP++ a bow with 64 arrows, and every rank kit has ender pearls (4 for VIP to MVP, 8 for MVP+, 16 for MVP++).',
          '**Star Devourer crate key** on the web store for $0.99, the same as the other set keys. Open it at `/warp crates`.',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**Dungeons start at the Dungeon Master:** `/dungeon` now takes you to the Dungeon Master at the spawn. Click the Dungeon Master to pick a dungeon or open your party. `/dungeon leave`, `accept`, `party` and the other party commands still work anywhere.',
          '**One spawn:** the old spawn is gone. If you last logged out there, you now join at the new spawn, and your saved spots there (like `/back`) point to the spawn.',
          '**Cardael Scythe** has a new look: a bigger blade and a longer handle, so it no longer looks like a pickaxe in your inventory (Java and Bedrock).',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**After a dungeon you come back to the new spawn**, not the old one. Dying in a delve sends you there too.',
          'The **Spawn** button in `/warps` takes you to the new spawn.',
          '**Staff:** your game mode no longer changes when you go to the spawn.',
        ],
      },
    ],
  },
  {
    // 2026-12-21: KasadyaTutorial 1.1.0 (welcome film, live with the survival restart of /root/tutorial/golive-tutorial.sh go; owner:
    // "I want the new players to have a creative tutorial like a senimatic style") + the Star Devourer Set Bundle (Tebex 7896355,
    // live 22:14 PH without a restart, /root/bundles/sd/golive-sd.sh). The Star Devourer crate itself was in the 2026-12-17 note.
    slug: 'welcome-film',
    title: 'Welcome Film',
    date: '2026-12-21',
    summary: 'A short welcome film shows new players around the server, and the Star Devourer set is now a bundle on the web store.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Welcome film:** new players now get a short film on their first join, on Java and Bedrock. A flying camera shows the spawn, the Wild, plots, dungeons, Mossfall, the Guild Boss, the World Boss, the shop, crates and duels, with tips on screen. It takes about 2 minutes. Hold **sneak** or type `/skip` to end it early. When it ends, your first steps are in the chat.',
          '**`/tutorial`** plays the film again whenever you like: at the spawn, in the Wild, the Nether, the End, on plots or in the mall. You come back right where you were.',
          '**Star Devourer Set Bundle** on the web store for $9.99: all 24 Star Devourer pieces at once in one shulker box, including the hat and two pairs of wings. Keep one inventory slot free while you are online, then place the box and open it to unpack.',
        ],
      },
    ],
  },
  {
    // 2026-12-20 survival restart 17:50-17:54 PH (owner: "Restart after more leaderboads for duel"; /root/farmstack/golive-cap.sh go with
    // EXTRA=/root/duelboards/golive-duelboards.sh, log golive-1220.log): KasadyaStats 1.1.0 + KasadyaBoards 1.1.0 (3 duel boards),
    // KasadyaFarmStack 1.1.1 (max 1000 vanilla mobs per chunk), paper-world.yml monster limit 50 -> 25 (world, nether, end), main thread
    // priority. Also everything since the 2026-12-17 note that was never announced: spawn2 is the spawn (2026-12-20 00:58), KasadyaDuels,
    // KasadyaStats and KasadyaDummy (live 2026-12-18 09:23), Dungeon Forge (/dforge, 2026-12-19), Guild Boss 20:30 + bank 165k/100k/65k/35k
    // (guildboss.yml, owner 2026-12-19) + KasadyaBossKeys 1.0.0 (Spawner Keys for the top fighters only; loaded by this restart).
    slug: 'new-spawn-and-duels',
    title: 'New Spawn + Duels',
    date: '2026-12-20',
    summary: 'A new spawn, one-on-one duels with their own leaderboards, /stats, training dummies, the Dungeon Forge, new Guild Boss rewards and less lag.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**New spawn:** `/spawn` takes you to our new spawn. Click an NPC to open its menu: the Dungeon Master, Merchant, Codex, Ranks, the Referee and more. New warps: `/warp leaderboards`, `/warp dummies` and `/warp fish`.',
          '**Duels:** click the **Referee** at `/warp duel`, join the queue and challenge someone for a one-on-one fight. You keep your items and XP, win or lose. Leaving the arena counts as a loss, and after 5 minutes it is a draw.',
          '**Duel leaderboards** next to the arena: **Highest Wins**, **Highest Winstreak** and **Top Duel Players**. Top Duel Players looks at your win rate and how many duels you played, so 1 win out of 1 does not beat 10 out of 11. Every duel since 18 December counts.',
          '**`/stats`** shows your player kills, deaths, duels, dungeon wins and boss wins. Add a name to see someone else\'s.',
          '**Training dummies** at `/warp dummies`: right-click one, pick the armor it wears and hit it for 60 seconds. Only you see your damage numbers, and you get a summary at the end.',
          '**Dungeon Forge:** `/dforge` turns a Sharpness V sword or axe into **Sharpness VI** for 45 Gold Dungeon Coins. Your other enchants stay.',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**The Guild Boss now starts at 8:30 PM** (PH time) on Friday, Saturday and Sunday. It was 8 PM.',
          '**Guild Boss bank rewards** are now **$165,000 / $100,000 / $65,000** for 1st, 2nd and 3rd, and **$35,000** for every other guild.',
          '**Spawner keys go to the best fighters:** if the Guild Boss is killed, the top 2 fighters of the 1st guild and the top fighter of the 2nd to 5th guild each get one. Before, every fighter of the top 3 guilds got one.',
          '**At most 1,000 mobs per chunk**, and every mob in a stack counts. A full chunk makes no new mobs until you kill some. This stops huge farms from slowing down the server for everyone.',
          '**Fewer monsters spawn by themselves** in the Wild, the Nether and the End. Spawners, dungeons and bosses are not affected.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      { type: 'list', items: ['**Less lag:** we fixed several causes of low TPS when many players are online.'] },
    ],
  },
  {
    // 2026-12-17 restart-1217f 07:14-07:23 PH (/root/launch/go-1217f.sh): glassy event boards (Nexo EE10-EE17 + TAB), KasadyaBossBars
    // Crimson King frame (own drawn crown, leak model untouched), Tiberius/Ergeox MythicMobs bars outside delves (KasadyaDelves 1.12.2
    // hides them inside), Bedrock small portraits (main pack 1.6.3), pinata Glowing; egg names (Egg.MobName, 17 mobs) mm reload 07:26.
    slug: 'glass-scoreboards-and-boss-fixes',
    title: 'Glass Scoreboards + Boss Fixes',
    date: '2026-12-17',
    summary: 'Dungeon and boss scoreboards got the glass look, the piñata glows, and a few boss bar fixes.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Glass scoreboards everywhere:** the dungeon, Guild Boss and World Boss scoreboards now have the same glass background as the main scoreboard (Java).',
          '**The piñata glows** so you can spot it at /warp crates (Java).',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**Crimson King** now has the same framed health bar as every other boss.',
          '**Tiberius and Ergeox** now show their health bar outside their dungeon too.',
          '**Bedrock boss icons** are now the size of the boss name, so they no longer cover the health bar.',
          '**Staff:** every spawn egg in /bosses and /mobs now carries the real boss or mob name.',
        ],
      },
    ],
  },
  {
    // 2026-12-17 network restart 06:27-06:30 PH + survival re-pin restart (/root/launch/go-1217e.sh, owner: "lets restart together
    // will all the fixes"): KasadyaBossBars 1.0.0 (18 bosses: Java Draedon-style frame glyph + portrait + name, Bedrock portrait glyph
    // + name; Crimson King only renamed, declined leak content), wings + crimson_emperor_backpack back to PAPER (hats/crowns/3D helmets
    // stay NETHERITE_HELMET, Bedrock maps both), Guzzler288 24 visible b_ boxes (was 42), camera shake Java-only (MythicMobs recoil ->
    // Geyser teleported Bedrock players), walking shake removed 05:36. Facts: /root/launch/CHANGELOG.md, memory kasadya-bossbars.md.
    slug: 'boss-health-bars',
    title: 'Boss Health Bars + World Boss Fixes',
    date: '2026-12-17',
    summary: 'Every boss now has the same health bar as Draedon, cosmetic wings show again on Bedrock, and fighting the World Boss lags much less.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**New boss health bars:** every boss now has the same health bar as Draedon: a framed bar with the boss\'s portrait and name. On Bedrock you see the boss\'s portrait icon and its name above the bar.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**Cosmetic wings show again on Bedrock.** Wings are normal wings again; only hats and crowns are helmets.',
          '**World Boss lags less:** Guzzler288\'s hitboxes send much less data, and its camera shake no longer pulls Bedrock players back. Its hitboxes still cover every part and still show with F3+B.',
        ],
      },
    ],
  },
  {
    // 2026-12-17 network restart 05:20-05:23 PH + survival re-pin restart 05:26 (/root/launch/go-1217c.sh, owner: "go restart now"):
    // KasadyaGuild 1.6.0 (Guild Boss rewards by place, guildboss.yml rewards.places + kill-bonus), 10 cosmetic crates (staff-given
    // keys), 27 head cosmetics PAPER -> NETHERITE_HELMET, item-frame display of 129 cosmetics (Java) + Bedrock frames, Bedrock World
    // Boss Slayer logo (KasadyaCraft.mcpack 1.6.1). Staff-only parts not listed: KasadyaWorldInv (TEST own inventory), /bosses /mobs
    // /npcskins + Gambler NPC. Facts: ./wiki/guilds.ts, ./wiki/crates.ts, /root/launch/CHANGELOG.md.
    slug: 'cosmetic-crates-and-guild-rewards',
    title: 'New Cosmetic Crates + Guild Boss Rewards',
    date: '2026-12-17',
    summary: 'Ten new cosmetic crates, every guild now gets Guild Boss rewards by its damage place, hats are real helmets, and cosmetics look great in item frames.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**10 new cosmetic crates:** Crimson Emperor, Dracula, Fairy, Nora, Star Devourer, Ghost, Arsenal, Fantasy, Christmas 2025 and Christmas Spirit. Every reward is a piece of that set, as strong as netherite. Their keys are not sold: staff hand them out.',
          '**Guild Boss rewards for every guild:** the guild with the most damage is no longer the only winner. Every guild gets a place by its damage. Guild banks get **$250,000 / $150,000 / $100,000** for 1st, 2nd and 3rd and **$50,000** for every other guild. Each fighter gets crate keys, points and XP levels by their guild\'s place (1st: 2 Epic keys, 100 points, 30 levels and 2 boss loot items). If the boss dies, fighters of the top 3 guilds also get a **Spawner key**. See `/guild boss` → **Rewards**.',
        ],
      },
      { type: 'h3', text: 'Changes' },
      {
        type: 'list',
        items: [
          '**Cosmetic hats and crowns are real helmets now:** shift-click or right-click to wear them, and enchant them like a helmet (Protection, Respiration, Aqua Affinity and our custom helmet enchants). They look the same as before and still protect like a netherite helmet. Ones you already own update when you join.',
          '**Cosmetics look great in item frames:** weapons and tools from every set now stand big and upright in a frame, on Java and Bedrock.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**Bedrock:** the World Boss Slayer title now shows its logo on Bedrock too.',
        ],
      },
    ],
  },
  {
    // 2026-12-17 survival restart 02:04-02:07 PH (owner: "restart it now"; /root/worldboss/hitbox/golive-hitbox.sh go --tilt --enchant,
    // log go-1217-020219.log). KasadyaEnchant 1.4.0 (owner: "add option on buying /ce a bulk buy depends on level"): /usebook bulk,
    // /ce bulk, "Buy in bulk" at /ce slot 22; Buy 1/5/10/25/All you can afford; same price per book. KasadyaMention 1.0.0 (owner: "I cant
    // mention bedrock players"): @.Name / @Name ping Bedrock players with LPC-Pro's own sound + title. Guzzler288: 20 sub-hitboxes
    // (63% -> 100% of the model; crane arm, smokestacks, chains, upper legs new) + level body (ground tilt off, owner screenshot of it
    // tipped over).
    // + 04:20 PH mm reload (/root/worldboss/slow/golive-slow.sh): Guzzler288 ambient throws -> Slowness II, walking under = damage every 0.5 s, push on hit once per 6 s; camera shake kept.
    // + double survival restart 03:06-03:14 PH (/root/launch/go-1217b.sh): Guzzler288 42 b_ hitboxes visible in F3+B; KasadyaMention 1.1.0
    // (LPC-Pro highlights @.Name: yellow underline, aqua bold for the mentioned player; @Name rewritten to @.Name); one Java resource
    // pack (KasadyaBadges' 4 badge glyphs moved into the Nexo pack, pin f72bc577, KasadyaBadges removed).
    slug: 'bulk-books-and-boss-fixes',
    title: 'Bulk Enchant Books + Boss Fixes',
    date: '2026-12-17',
    summary: 'Buy many enchant books at once in /ce, mention Bedrock players with @, the World Boss can be hit on every part, and only one resource pack loads when you join.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**Buy enchant books in bulk:** tap **Buy in bulk** in `/ce` (or type `/ce bulk`), pick a rarity, then buy 1, 5, 10, 25 or **all you can afford** with your XP. Same price per book as buying one at a time, and it works on Bedrock too.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          '**You can now mention Bedrock players:** type `@.Name` or just `@Name`. The name turns yellow like any other mention, the player hears the ping, and they see their own name in bold blue.',
          '**World Boss:** you can now hit Guzzler288 on every part, including the crane arm, the smokestacks, the chains and the upper legs. With F3+B you can see the hitboxes on every part.',
          '**One loading screen:** the resource pack now loads once when you join Survival, instead of twice.',
          '**Vote party:** it now starts every **75 votes** (was 25).',
          '**World Boss:** Guzzler288 no longer tips over on the uneven arena.',
          '**World Boss:** standing next to or under Guzzler288 no longer throws you around. Under its body you are slowed, and while it walks it also hurts a lot, so hiding under it is no longer safe. Hitting it pushes you back once every few seconds. Its stomp, drill, mortars, arrows, flames and magma are unchanged.',
        ],
      },
    ],
  },
  {
    // 2026-12-16 survival restart 16:06-16:10 PH (/root/worldboss/golive-worldboss.sh go, owner: "now lets add boss fight ... individual
    // reward ... aztec schema as map and the GUZZLER288 as boss ... 25 minutes" + "/boss command and have a UI" + "every Wednesday
    // 3:00 PM PH time but still admin can force it" + "restart right away"). KasadyaWorldBoss 1.0.0: world worldboss (aztec), Guzzler288,
    // health 40000 + 8000/player, rewards per player by damage (worldboss.yml), spawner key for the top 3 on a kill, title
    // World Boss Slayer (AlonsoTags tag worldboss_slayer, logo glyph U+EC2F) until the next fight. Facts: ./wiki/world-boss.ts.
    // Discord: "World Boss Update" posted 17:58 PH together with the Rootbound + armadillo lines below, no ping.
    slug: 'world-boss',
    title: 'The World Boss',
    date: '2026-12-16',
    summary: 'A new boss fight for everyone: every Wednesday at 3 PM, 25 minutes, and your own damage decides your reward. Type /boss.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**The World Boss:** Guzzler288, a giant walking mining machine, in the new Aztec arena. Unlike the Guild Boss, everyone plays for themselves: the more damage **you** do, the better your reward.',
          '**Every Wednesday at 3:00 PM (PH time)**, for 25 minutes. Chat warns you 30, 10, 5 and 1 minute before.',
          '**`/boss`** opens the World Boss menu: join the fight, see its health and the time left, your damage and place, the top 5, the rewards and who holds the title. On Bedrock it is a form.',
          '**Sidebar in the arena:** the boss\'s health, time left, your damage, your place and the top 5 players.',
          '**Rewards** for the top 5: Gold Dungeon Coins plus Epic or Vote keys. Everyone else who did at least 2% of its health gets 2 Gold Dungeon Coins and a Vote key. If the boss dies, 1st to 3rd place also get a **Spawner key**.',
          '**World Boss Slayer:** a new tag for the player with the most damage, yours until the next World Boss starts. Pick it in `/tags`.',
          'No PvP in the arena. If you die there you drop your items and XP. After the fight everyone goes back to exactly where they came from, safely.',
        ],
      },
    ],
  },
  {
    // 2026-12-16 survival restart 14:39-14:42 PH (/root/delves/1.12.1/golive-delves.sh install + /root/farmstack/golive-farmstack.sh go).
    // KasadyaDelves 1.12.1, owner: "lets adjust the rootbound dungeon just spawned the amount of mobs needs to be killed": Rootbound
    // script-C.json extra 0.5 -> 0 on 16 clear/npc steps (whole run solo 215 -> 138 mobs, party of 3 378 -> 258); kills needed unchanged.
    // KasadyaFarmStack 1.0.0, owner: "stock armadillos but the amount of silver fish spawn is just the same" + "max stacked 256": RoseStacker
    // ARMADILLO on + max 256, SILVERFISH max 256, silverfish join a stack within 8 blocks at spawn, Infested rolled per stacked armadillo,
    // shed scutes x stack size, brushing 1 per brush. Survival worlds only (world, nether, end, PlotWorld). Sandbox: same silverfish per
    // minute (3672 vs 3662). Discord: part of the "World Boss Update" post (17:58 PH).
    slug: 'rootbound-and-farm-stacking',
    title: 'Lighter Rootbound + Armadillo Stacking',
    date: '2026-12-16',
    summary: 'Rootbound only sends the monsters you have to kill, and armadillos and silverfish now stack up to 256 without changing what farms make.',
    body: [
      { type: 'h3', text: 'Rootbound Foundry' },
      {
        type: 'list',
        items: [
          '**No more extra troops:** each wave brings only the monsters the step needs. You still need the same number of kills, but every monster that comes is one that counts, and the sidebar shows how many are left.',
          'A whole run now has about a third fewer monsters (a party of 3 faces about 258 instead of 378). Elites, bosses and their helpers are unchanged.',
        ],
      },
      { type: 'h3', text: 'Armadillos and silverfish stack' },
      {
        type: 'list',
        items: [
          '**Armadillos now stack, up to 256 in one.** A stack sheds scutes for every armadillo in it, and an Infested stack still releases silverfish for every armadillo in it, so farms make the same as before.',
          '**New silverfish join a nearby silverfish stack right away** instead of spawning one by one. Silverfish stacks also go up to 256.',
          'Brushing an armadillo still gives 1 scute per brush.',
          'Only in the Survival worlds and the Plot World. Dungeon and boss monsters never stack.',
        ],
      },
    ],
  },
  {
    // 2026-12-16 proxy + hub restart 07:03-07:04 PH (/root/skins-1216/golive-skins.sh go, owner: "make the /skin as for skin restorer
    // and allow all players to use it" + "restart when everything is ready"): SkinsRestorer 15.12.7 was only on survival (proxy mode,
    // waiting for a proxy copy) so /skin did nothing; same jar + survival config now on the Velocity proxy and the hub, limbo (VeloAuth
    // login room) added to the blocked servers. forceDefaultPermissions = every player. Survival was not restarted. Not in this note:
    // the hub rank removal + hub WorldEdit (not done, waiting for the owner). Discord: "Skin Update" posted 07:09 PH, no ping.
    slug: 'skins',
    title: 'Change Your Skin',
    date: '2026-12-16',
    summary: 'Everyone can now change their skin with /skin, on Survival and in the Hub.',
    body: [
      { type: 'h3', text: 'New' },
      {
        type: 'list',
        items: [
          '**`/skin set <name>`:** wear the skin of any Minecraft account. It changes right away, everyone around you sees it, and it stays after you leave and come back.',
          '**`/skin`** shows all the skin commands, and **`/skin clear`** puts your own skin back.',
          '**One change every 30 seconds.**',
        ],
      },
    ],
  },
  {
    // 2026-12-16 survival restart 05:29-05:43 PH (/root/gui1215/golive-gui2.sh go + /root/addons-1216/hook.sh, owner: "just go restart
    // it when its done"): KasadyaMall 1.1.0 (/ah in the house look), KasadyaMenuGuard 1.0.0 (empty slots of the glass-free menus ignore
    // clicks), no glass in FreeCoinFlip / AE armorSetsPreview.yml + gkits.yml / DailyRewards (fill-background off, Settings back arrow to
    // slot 40: Go Back was dead since 2026-12-15 22:44). The restyled AE /alchemist + /tinkerer did NOT go live then: the 12 add-on
    // blueprints deadlocked ModelEngine's import (10 generator threads), so the pin could not move. Fix restart 05:52-06:00 PH
    // (/root/addons-1216/golive-mefix.sh go, owner: "continue ... alchemist and tinkerer still no GUI change"): ModelEngine
    // Max-Generator-Threads 10 -> 1, AE menus back in, pin 1058ebd0 -> f2c1b138. Not in this note: the co-founder add-ons (Direfang,
    // 10 Ginko NPCs, Christmas 2025 / Star Devourer / Ghost sets: staff only, nothing handed out). Discord: posted 05:47 PH with the
    // 2026-12-15 menu lines (never posted before), edited after the fix restart for /alchemist + /tinkerer.
    slug: 'menu-makeover-2',
    title: 'Menu Makeover Part 2',
    date: '2026-12-16',
    summary: '/ah, /alchemist and /tinkerer get the new menu look, Coin Flip, Daily Rewards, Armor Sets and Global Kits lose their glass panes, and Go Back in the Daily Rewards settings works again.',
    body: [
      { type: 'h3', text: 'Menus' },
      {
        type: 'list',
        items: [
          '**`/ah` has the new look too:** the gold frame with the title in the middle, and Close at the bottom in the middle.',
          '**`/alchemist` keeps its layout with a clearer look:** the two book slots have a gold edge with a **+** between them and an arrow down to the result. The brewing stand explains how combining works, and once both books are in it turns into a green **✔ Yes, combine** that shows the XP cost.',
          '**`/tinkerer` keeps its layout too:** your side and the Tinkerer\'s side are split by a gold line, and the yellow **Accept Trade** button turns into a green **✔ Yes, trade** to confirm.',
          '**No more glass panes** in Coin Flip, Daily Rewards, Armor Sets and Global Kits. Clicking an empty spot in these menus does nothing, so nothing gets lost.',
        ],
      },
      { type: 'h3', text: 'Fixed' },
      {
        type: 'list',
        items: ['**Daily Rewards:** Go Back in the Settings page works again.'],
      },
    ],
  },
  {
    // 2026-12-15 survival restart 22:37-22:44 PH (/root/gui1215/golive-gui.sh go, owner: "now lets restart"): one menu look for every
    // Java menu (GuiStyle/STYLE.md: gold frame title, no glass filler, Close bottom middle, Go Back bottom left). Jars KasadyaForms 1.3.0
    // (Bedrock chest titles cleaned), Vote 1.2.0, Paint 1.2.0, Seasons 1.1.0, Grave 1.1.0, Enchant 1.3.0, Pets 1.4.0, Guild 1.5.0,
    // Delves 1.12.0; 72 DeluxeMenus menus; EconomyShopGUI, ODailyQuests, UpgradeableSpawners, AxTrade, FreeCoinFlip, InfiniteFishing,
    // AdvancedEnchantments, ExcellentCrates, DailyRewards, AlonsoTags menu files; gold /dungeon picture (pin 1058ebd0).
    // 22:56 PH KasadyaEnchant trader-menus: everyone (tap menus for /tinkerer and /alchemist on Java) was undone at 23:23 PH (owner:
    // "I like the layout from orginal just change the UI"): Java has AE's own chests again, so that is not in this note. NOT in this
    // note (not live): /ah (KasadyaMall 1.1.0), glass removal in Coin Flip / Armor Sets / Global Kits / Daily Rewards, the restyled AE
    // /alchemist + /tinkerer (golive-gui2.sh). Discord: not posted (needs the webhook from the owner).
    slug: 'menu-makeover',
    title: 'Menu Makeover',
    date: '2026-12-15',
    summary: 'Menus now share the look of /guide: the gold frame, the title in the middle, and Close in the same place everywhere.',
    body: [
      { type: 'h3', text: 'Menus' },
      {
        type: 'list',
        items: [
          '**One look for the menus.** `/vote`, `/guild`, `/pets`, `/paint`, `/season`, graves, the enchant menus, the dungeon menus, the shop, `/tags`, `/quests`, the spawner menus and many more now look like `/guide`: the gold frame with the title in the middle, and in most menus no more glass panes.',
          '**Close is at the bottom in the middle**, Go Back at the bottom left, and the page arrows next to Close.',
          '**The `/dungeon` portals are on the gold frame too.**',
          '**Bedrock:** menus that open as a chest now show a plain, readable title.',
        ],
      },
    ],
  },
  {
    // 2026-12-15 survival restart 04:52-04:56 PH (/root/launch/restart-1214c/go.sh, owner: "now lets restart to release all the updates"):
    // KasadyaGuild 1.4.0 (new /guild menu, ranks Admin + Recruit, ./wiki/guilds.ts); Java pack pin e02c0481 -> c1c6c2fa (the pin was the
    // 2026-12-10 build, so the 3 pets of 2026-12-13 had no textures; /root/launch/repin-java-pack.sh); Bedrock KasadyaSets 1.7.0 (the
    // extra first-person swing of 1.6.0 removed; /pets pictures of the 3 pets); KasadyaSets 1.8.0 live 05:38 PH (owner: 1.7.0 felt "weirder"):
    // the arm's punch is undone and custom 3D items get the vanilla-like item swing (BedrockPack README); KasadyaSets 1.9.0 live 06:22 PH
    // (owner: first person looked "floating" vs Java): first-person hold = Java's hand point and frame, measured on the owner's screenshot.
    // KasadyaDelves 1.11.3 (Draedon's Lost Souls are bound to the arena middle, glow, and are brought back when they leave the dome;
    // they used to drift into the void under the Lab: 2 stuck runs 2026-12-14). Discord: not posted yet (needs the webhook from the owner).
    slug: 'guild-ranks-update',
    title: 'Guild Ranks Update',
    date: '2026-12-15',
    summary: 'Guilds get Admin and Recruit ranks and a cleaner /guild menu, the three newest pets show properly, Bedrock weapons swing like normal Bedrock weapons, and Draedon\'s Lost Souls stay in the arena.',
    body: [
      { type: 'h3', text: 'Guilds' },
      {
        type: 'list',
        items: [
          '**Two new ranks: Admin and Recruit.** A guild now has a Leader, Admins, Officers, Members and Recruits. Admins help run the guild: they can kick officers, give ranks up to officer, change the guild settings of the ranks below them and pick the guild icon. Recruits are for new or trial players: at first they cannot open chests on the guild\'s land.',
          'Change ranks on the **Members** page of `/guild` (tap a player) or with `/guild setrank <player> <rank>`. You can only change the rank of players below you.',
          '**A cleaner `/guild` menu.** The member list has its own **Members** page, and the main menu has a button for everything else: level, bank, land, base, settings, icon, invites, guild chat, the guild boss and all guilds.',
          '**Guild settings** now have a page for each group: visitors, recruits, members, officers and admins.',
          'Everything is on the [Guilds](/wiki/guilds) page.',
        ],
      },
      { type: 'h3', text: 'Pets' },
      {
        type: 'list',
        items: [
          '**The Penguin, Baby Phoenix and Star Whale show properly now.** On Java they were missing their textures, and on Bedrock their buttons in `/pets` showed a piece of paper.',
        ],
      },
      { type: 'h3', text: 'Bedrock' },
      {
        type: 'list',
        items: [
          '**Weapons swing like normal Bedrock weapons.** Custom 3D swords, axes and tools used to move like a punch with the bare hand. Now they swing the same way as vanilla swords and tools.',
          '**Weapons sit in your hand like on Java.** In first person, custom 3D swords and tools used to float small at the right edge of the screen. Now they are held where Java holds them: bigger and lower, with the handle in your hand at the bottom right.',
        ],
      },
      { type: 'h3', text: 'Lab of Horrors' },
      {
        type: 'list',
        items: [
          '**Draedon\'s Lost Souls stay in the arena.** They could fly through the walls into the void under the Lab, where nobody could hit them, and from half health Draedon only takes damage when Lost Souls die. Now they stay in the boss room and glow, so they are easy to find.',
        ],
      },
    ],
  },
  {
    // 2026-12-14: chest shops Mall-only LIVE 15:42 (QuickShop blacklist-world + PlotWorld/TEST/guildboss/mossfall), the 18 plot shops
    // (7 players) deleted 16:13 with /qs removeworld PlotWorld (signs gone, chests and items kept; list in
    // /root/launch/backups/before-qs-removeplot-2026-12-14-1613/db/plotshops.txt). Network restart 16:39-16:43 PH
    // (/root/launch/restart-1214/go.sh, owner: "... then we restart"): KasadyaGuild 1.3.0 (./wiki/guilds.ts) + Bedrock KasadyaSets 1.6.0
    // (first-person swing for 3D items, inventory pictures drawn from the front; proxy 1671 items / 295 models). Left out: op log echo
    // (staff only). Floating shop items NOT fixed (needs a QuickShop update, not approved yet). Discord posted 2026-12-14 18:30 PH, no ping,
    // message id 1581981591930937397 (owner pasted the webhook).
    slug: 'guild-settings-update',
    title: 'Guild Settings Update',
    date: '2026-12-14',
    summary: 'Guild leaders choose who may build, break and open chests on their land, TNT raids stop working on protected land, guilds get icons and a base, and Bedrock weapons swing like on Java.',
    body: [
      { type: 'h3', text: 'Guilds' },
      {
        type: 'list',
        items: [
          '**Guild settings** (`/guild settings`): the leader chooses what visitors, members and officers may do on the guild\'s land: build, break, open chests, use doors and switches, use blocks, and touch animals and villagers. Everyone in the guild can see the settings.',
          '**TNT & explosions** is a setting too, and it starts **off**: no explosion breaks blocks on your land, so TNT cannons and TNT raids do nothing there. The leader can turn it on if they want explosions to work like in the Wild.',
          '**Guild icons**: the leader picks an icon with `/guild icon` (45 to choose from, or the item in your hand with `/guild icon hand`). It shows next to your guild in `/guilds`.',
          '**Guild base**: the guild home is now the guild base. `/guild setbase` works on your guild\'s land or anywhere in the Wild, and `/guild base` takes every member there. It unlocks at guild level 2, as before.',
          'Everything is on the [Guilds](/wiki/guilds) page.',
        ],
      },
      { type: 'h3', text: 'Player shops' },
      {
        type: 'list',
        items: [
          '**Chest shops only work in the Shopping Mall** (`/warp mall`) now. The old shops on plots were removed. Their chests and the items inside stayed where they were, so empty them and rent a stall in the Mall.',
        ],
      },
      { type: 'h3', text: 'Bedrock' },
      {
        type: 'list',
        items: [
          '**Weapons swing like on Java.** Swords, axes and other 3D weapons and tools now swing in first person instead of just moving with your arm.',
          '**Better item pictures.** The pictures of 3D items in your inventory show the front of the item, lit like on Java.',
        ],
      },
    ],
  },
  {
    // Survival restart 2026-12-13 ~05:13 PH (/root/launch/restart-1212f/go.sh, owner: "make everything live"): KasadyaDelves 1.11.2 (1.11.1
    // sidebars: TAB boards "lab" + "mossfall" like "delve", golive-1111.sh / tab_boards_1111.py; + the fix of the 2026-12-12 23:09 watchdog
    // restart: forced respawn inside /dungeon leave), KasadyaFishBedrock 1.0.0 (./wiki/fishing.ts), KasadyaEnchant 1.2.0 (fishing enchants on
    // InfiniteFishing catches), KasadyaGuild 1.2.2 (arena exit to the EssentialsX /spawn: 2 players suffocated 2026-12-12 20:01; rewards
    // message + broadcast). Live earlier without a restart and never in a note: guild boss rewards 30 levels + 100 points (2026-12-12 21:10),
    // stack kills max 20 (RoseStacker multikill, 2026-12-12 12:30), QuickShop Empty unset from group default (2026-12-13 00:47), Kill Aura
    // max health > 100 stop (03:52), Snap HOOK_ENTITY players only (05:08). Pyro Axe (ExecutableItems, staff-given) left out on purpose.
    // Facts: ./wiki/dungeon.ts, ./wiki/mossfall-ruins.ts, ./wiki/fishing.ts, ./wiki/guilds.ts, ./wiki/faq.ts, ./wiki/custom-enchants.ts,
    // /root/launch/CHANGELOG.md. Restart done 05:17:14 PH, all 5 applied. Discord posted 2026-12-13 ~05:18 PH, no ping, message id 1581419746493075581.
    slug: 'fishing-update',
    title: 'Fishing Update',
    date: '2026-12-13',
    summary: 'Fishing works on Bedrock with games made for touch, the fishing enchants now work with custom fish, and every dungeon has a sidebar.',
    body: [
      { type: 'h3', text: 'Fishing' },
      {
        type: 'list',
        items: [
          '**Bedrock players can fish now.** Phones, tablets and consoles get five games made for touch: tap fast, tap at the right moment, hold sneak, dodge the snags, or one well-timed tap. A tap counts as a click. Java keeps its games.',
          '**The fishing enchants work with custom fish.** Bait gives you the catch twice, Hook gives extra XP, and Lucky raises your rod luck by 1 while its Luck lasts. Auto Reel catches the fish the moment it bites, without the minigame. They work on rods you fish up too.',
          '**Snap works.** It pulls a player you hooked towards you when you reel in, only where PvP is on. It never pulls mobs or bosses.',
          'Everything about fishing is on the [Fishing](/wiki/fishing) page.',
        ],
      },
      { type: 'h3', text: 'Dungeon sidebars' },
      {
        type: 'list',
        items: [
          '**Lab of Horrors**: the sidebar on the right shows the room you are in (1/7 to 7/7, then the boss and the raid room), what to do next, how many monsters are left or how much health Draedon has, the time and the time limit, your paid clears today, the supply chests you found, your kills and the size of your party.',
          '**Mossfall Ruins**: the sidebar shows the tier you are in, whether PvP is on (or that you are in a safe spot, or in combat), your goal, how many bosses are ready and when the next one is back, your Key Fragments today, your kills and the players in the ruins. In a boss arena it shows that boss and its health, or when it is back.',
          'The delves keep their sidebar, so all four dungeons now look the same.',
        ],
      },
      { type: 'h3', text: 'Guild boss' },
      {
        type: 'list',
        items: [
          'Bigger rewards: each fighter of the winning guild now gets **30 XP levels** and **100 points** (5 levels and 50 points before). The loot rolls and the guild bank reward stay the same.',
          'After the boss dies, everyone now goes back to the real spawn. Some players landed inside the ground before.',
          'The winners see their rewards in chat right away, and chat tells everyone who won what.',
        ],
      },
      { type: 'h3', text: 'Changes and fixes' },
      {
        type: 'list',
        items: [
          'Kill Aura no longer kills bosses in one hit: it only works on mobs with 100 health or less.',
          'Other players can no longer empty your shop chest from the shop menu.',
          'Stacked mobs: each kill now takes up to 20 mobs from the stack, whatever kills them, so mob farms keep working.',
          'Fixed a server freeze that could happen when a player left a dungeon.',
        ],
      },
    ],
  },
  {
    // Live since the survival restart 2026-12-12 10:45-10:49 PH time (/root/launch/restart-1212e/go.sh): KasadyaDelves 1.11.0 (Lab of Horrors
    // inside KasadyaDelves, 12 copies L1..L12 in world dungeons, MythicDungeons + KasadyaDungeon removed, lab-data.yml taken over from
    // KasadyaDungeon/data.yml; delve copies slots-per-map 12, map-copies B 3; Rootbound room doors script-C.json; /dchat party chat);
    // delve + Lab XP buff (/root/dxp; Mossfall part live 2026-12-12 08:22 without a restart, never in a note before); TPS set
    // (/root/stack: RoseStacker vanilla only, simulation-distance 4, ClearLag breeding 40 within 16). The guild 1.2.1 arena sidebar of the
    // same restart is the last line of the Guild Boss entry. Facts: ./wiki/dungeon.ts, ./wiki/delves.ts, ./wiki/delve-facts.ts,
    // ./wiki/rootbound-foundry.ts, ./wiki/mossfall-ruins.ts, ./wiki/faq.ts, ./wiki/plots.ts. Discord posted 10:52, message id 1581141127971733525.
    slug: 'dungeon-update',
    title: 'Dungeon Update',
    date: '2026-12-12',
    summary: 'Every party now gets its own copy of the Lab of Horrors and of the delves, 12 of each, and all dungeons give more XP.',
    body: [
      { type: 'h3', text: 'Lab of Horrors' },
      {
        type: 'list',
        items: [
          'Every party now plays in **its own copy** of the lab. There are 12 copies, so up to 12 groups can play at the same time, and you never see other runs. When all 12 are in use, your party waits in a short queue and starts by itself.',
          'The lab now runs on the same dungeon system as the delves. The rooms, monsters, Draedon, supply and raid chests, points and the 5 paid clears a day are the same, and your clears so far carry over.',
          'Open the Lab page with `/dungeon lab`, or with `/dungeon` and a click on **Lab of Horrors**. Use **Play solo**, **Party**, **Quick join** or **Open parties** there. Invite friends with `/dungeon invite <name>`; they click **Accept an invite**.',
          'Inside, the whole party stands at the lab gate together to open it, and each door opens when its room is cleared. Everything is on the [Lab of Horrors](/wiki/dungeon) page.',
          '`/dchat <message>` still talks to just your party, now in the delves too. The old commands `/mr`, `/md` and `/room` are gone.',
        ],
      },
      { type: 'h3', text: 'Delves' },
      {
        type: 'list',
        items: [
          'Gloomhold Keep and The Rootbound Foundry now have **12 copies each** (3 before), so 12 groups can play each delve at the same time, each in its own copy.',
          'In The Rootbound Foundry the way on now stays shut until you win the room on floors 1 and 4: after the Root Mound, the Necromancer, the escort of Hesk, the Pilgrim Road and the Reaper. Optional rooms stay open. See [The Rootbound Foundry](/wiki/rootbound-foundry).',
        ],
      },
      { type: 'h3', text: 'More XP in every dungeon' },
      {
        type: 'list',
        items: [
          '**Mossfall Ruins**: monsters give 1.5 to 3 times more XP, the deeper the more: 23, 54, 115 and 240 XP from the outer streets to the Thornwall. Bosses give 4,500 XP (3,000 before). See [Mossfall Ruins](/wiki/mossfall-ruins).',
          '**Lab of Horrors**: monsters now give XP (they gave none before), the Draedon Disciple 375, and Draedon gives **1,500 XP** to everyone in the boss room.',
          '**Gloomhold Keep** now gives XP for every kill too: 18 for a monster, 60 for an elite or mini boss and 1,500 from the boss.',
          '**The Rootbound Foundry**: 1.5 times more XP: 18 for a troop, 60 for an elite, 300 for a warden and 1,500 from the boss.',
        ],
      },
      { type: 'h3', text: 'Less lag' },
      {
        type: 'list',
        items: [
          'Mobs of the same kind standing close together in the Wild, the Nether, the End and on plots now merge into one mob with a number over its head. You still kill them one at a time and each drops its own loot and XP; falls, lava, fire and drowning kill the whole stack, so mob farms keep working. Dungeon monsters never stack. More in the [FAQ](/wiki/faq).',
          'Villagers, iron golems, bees, armadillos, frogs, turtles and piglins never stack, so their farms work as before.',
          'Animals no longer breed when 40 or more mobs are within 16 blocks.',
          'Farms and redstone now run while a player is within about 64 blocks (4 chunks); further away they pause until someone comes back.',
        ],
      },
    ],
  },
  {
    // Live since the survival restart 2026-12-12 05:43-05:49 PH time (/root/launch/restart-1212b/go.sh): KasadyaGuild 1.2.0
    // (guild boss, guildboss.yml: Fri/Sat/Sun 20:00 Asia/Manila, boss aloc, rewards money 50000, epic key, xp 5, points 50,
    // loot-rolls 2, guild-bank 250000, min 0.5%) incl. 1.1.2 (InfiniteFishing catches count, /guilds all-guilds menu),
    // KasadyaHealthCap (mob health limit). Facts: ./wiki/guilds.ts, /root/launch/CHANGELOG.md.
    // Enchants: KasadyaEnchant 1.0.0 (/usebook) live 2026-12-10 12:19, 1.1.0 (Tinkerer/Alchemist tap menus) live with the
    // restart 2026-12-12 03:04; never in a note before. Facts: ./wiki/custom-enchants.ts.
    slug: 'guild-boss-update',
    title: 'Guild Boss Update',
    date: '2026-12-12',
    summary: 'Every Friday, Saturday and Sunday at 8 PM (PH time) a guild boss appears, and the guild that does the most damage wins the rewards.',
    body: [
      { type: 'h3', text: 'Guild Boss' },
      {
        type: 'list',
        items: [
          'Every **Friday, Saturday and Sunday at 8 PM** (Philippine time) a guild boss appears in the Guild Boss Arena. The first boss is **Áloc, the Demonic Mech**, and more bosses are coming.',
          'Type `/guild boss`, or tap **Guild Boss** in `/guild`, to see when the next boss comes, its health and the damage by guild. Join with `/guild boss join`, from 10 minutes before the boss appears.',
          'Only guild members can fight. There is no PvP in the arena. If you die there, you drop your items and XP.',
          'The boss does not leave: it stays until a guild takes it down, even through a restart. The more guild members join the fight, the more health it has.',
          'The guild that does the **most damage** wins. Every member of that guild who did at least 0.5% of the boss\'s health gets **$50,000, an Epic crate key, 5 XP levels, 50 points and 2 boss loot items**. The guild bank gets **$250,000**.',
          'In the arena your sidebar shows the boss\'s health, your guild\'s damage, your own damage and the top 5 guilds.',
          'Offline when the boss dies? Your rewards wait for your next join. Everything is on the [Guilds](/wiki/guilds#guild-boss) page.',
        ],
      },
      { type: 'h3', text: 'Guilds' },
      {
        type: 'list',
        items: [
          'Fish you catch now count for your guild\'s fishing objective. Before, they did not count at all.',
          '`/guilds` now shows every guild on the server. `/guild` is still your own guild\'s menu.',
        ],
      },
      { type: 'h3', text: 'Enchants on a phone' },
      {
        type: 'list',
        items: [
          'Bedrock players can now put enchant books on their items by tapping: type `/usebook`, or tap **Use your books** in `/ce` or `/ae`. The Tinkerer and the Alchemist have tap menus too. See [Custom Enchants](/wiki/custom-enchants#on-a-phone-or-console).',
        ],
      },
    ],
  },
  {
    // All live since the survival restart 2026-12-10 07:52-07:54 VPS time. 05:33-05:41, no restart: EconomyShopGUI shops (ores repriced, nuggets/glowstone/shulker shell/arrow/
    // wither skull/creeper head added, sreload) + UpgradeableSpawners entities.yml drops for the 22 buyable mobs (admin reload;
    // confirmed after the restart). Script /root/econ/r1210/rework.py, facts ./wiki/spawners.ts.
    // Command fixes: Pl-Hide-Pro tab list (live 07:14 + 07:22, plhide reload); the map fix is KasadyaGuild 1.1.1, live with
    // the restart (/root/guild/r111). The Discord post also has the painting perks (below, voice-chat-update).
    slug: 'shop-and-spawner-update',
    title: 'Shop and Spawner Update',
    date: '2026-12-10',
    summary: 'Ores now pay what they are worth next to crops, and every spawner mob drops loot that matches its rarity and sells in /shop.',
    body: [
      { type: 'h3', text: 'Ores' },
      {
        type: 'list',
        items: [
          'Ore prices were reworked so they make sense next to crops: coal $3, iron ingots $5, gold ingots $6, copper ingots $1.50, redstone $1.20, lapis $1.50 and quartz $2. Diamonds stay at $100. Season boosts come on top.',
          'Iron and gold nuggets now sell in `/shop` for about a ninth of an ingot, and glowstone dust can be bought and sold.',
        ],
      },
      { type: 'h3', text: 'Spawners' },
      {
        type: 'list',
        items: [
          'Every spawner mob you can buy now drops loot that matches its rarity: the more a mob costs in the spawner menu, the more its drops are worth. Fully upgraded, a Common spawner makes about $1,700 an hour, an Epic one about $3,600 and the Iron Golem about $6,000.',
          'Everything those spawners drop now sells in `/shop`, shulker shells, arrows, wither skeleton skulls and creeper heads included.',
          'Every mob, its drops and all upgrades are on the new [Spawners](/wiki/spawners) page.',
        ],
      },
      { type: 'h3', text: 'Command fixes' },
      {
        type: 'list',
        items: [
          'Typing `/guild` now suggests every guild command as you type, and `/gchat` shows up too.',
          'These commands now show up as you type as well: `/pets`, `/loc`, `/store`, `/buyspawner`, `/enchants`, `/dungeontrader`, `/dungeondrops`, `/fishguide` and `/bedrockmenus`.',
          '`/guild map` no longer shows broken text around your land. Hover over a square to see what it is.',
        ],
      },
    ],
  },
  {
    // 2026-12-09: guild line above the name live 11:13 (no restart: TAB condition guildline + UnlimitedNameTags first line);
    // locator bar: hub gamerule locatorBar false 13:13 (survival already off); Bedrock 26.10+ shows it only with server waypoints,
    // KasadyaLook 1.1.0 (forces Bedrock locatorBar=false) staged for the next proxy restart (owner: wait).
    // Simple Voice Chat (survival 2.6.27 + Velocity 2.6.26) live with the network restart (/root/newbosses/golive-newbosses.sh).
    // Same restart: new bosses (staff only, no drops) + Thunderbolt/Christmas sets loaded but NOT handed out: not in this note.
    // Argos 19:56 (mm reload, no restart): MythicMobs ErocavonticArgos ero_argos_state_2_skill_attack_3 (the grab, heals 5% max
    // health) Cooldown 8 -> 60; same mob in Mossfall (argos) and Rootbound (warden_argos).
    // Painting 22:26 (owner): /paint send + get as a map for LuckPerms vip and up only (lp + Skript stopgap live; KasadyaPaint
    // 1.1.0 with the menu locks loads at the next survival restart).
    slug: 'voice-chat-update',
    title: 'Voice Chat Update',
    date: '2026-12-09',
    summary: 'Java players can now talk to each other in Survival with the Simple Voice Chat mod, and your guild now shows on its own line above your name.',
    body: [
      { type: 'h3', text: 'Voice chat' },
      {
        type: 'list',
        items: [
          'Survival now has proximity voice chat: you hear the players near you, quieter the farther away they are.',
          'Install the free **Simple Voice Chat** mod for your Minecraft version (Fabric, NeoForge, Forge or Quilt, from Modrinth or CurseForge), then join as usual.',
          'Press **V** for the voice chat menu: pick your microphone, test it, and make or join a group to talk with friends anywhere in Survival.',
          'Without the mod nothing changes, you just do not hear anyone. Bedrock players cannot use it: Minecraft Bedrock has no voice chat mods.',
        ],
      },
      { type: 'h3', text: 'Guilds' },
      {
        type: 'list',
        items: [
          'Your guild\'s name now shows on its own line above your name, instead of after it. In chat it stays after your name.',
        ],
      },
      { type: 'h3', text: 'Locator bar' },
      {
        type: 'list',
        items: [
          'The locator bar dots that show where other players are are now gone in the hub too, and for Bedrock players everywhere.',
        ],
      },
      { type: 'h3', text: 'Argos' },
      {
        type: 'list',
        items: [
          'In his second form, Argos used his grab, the attack that heals him, almost nonstop. Now he can grab only once a minute, in [Mossfall Ruins](/wiki/mossfall-ruins) and in [The Rootbound Foundry](/wiki/rootbound-foundry).',
        ],
      },
      { type: 'h3', text: 'Painting' },
      {
        type: 'list',
        items: [
          'Sending a painting to a friend and turning a painting into a map are now [Premium Rank](/store) perks (VIP and up). Everyone can still paint, keep, view and show paintings. See [Painting](/wiki/painting).',
        ],
      },
    ],
  },
  {
    // 2026-12-09 ~06:54 VPS time, no restart: Tebex packages 7865698-7865710 + survival PURCHASE/Store.yml (dm reload).
    // ~07:15-07:35: bundles became one shulker (setbundle.sk, Tebex givesetbundle) and the crate reward commands were
    // fixed (this Nexo build wants `nexo give <item> <amount> <player>`; the old order failed, e.g. 2 rewards on 12-07).
    slug: 'store-update',
    title: 'Store Update',
    date: '2026-12-09',
    summary: 'The Eagle Ascendant and Aurion crate keys are on the web store next to the Cardael key, and every set can now be bought whole as a set bundle.',
    body: [
      { type: 'h3', text: 'New on the web store' },
      {
        type: 'list',
        items: [
          'Eagle Ascendant and Aurion crate keys, $0.99 each, the same as the Cardael key. Open them at `/warp crates`.',
          'Set bundles, $9.99 each: every piece of the Cardael (21), Eagle Ascendant (23) or Aurion (22) set at once, wings and set chest included.',
          'A bundle arrives in Survival while you are online as one shulker box with every piece inside. Keep one inventory slot free, then place the box and open it to unpack.',
          'All set gear is exactly as strong as netherite, never stronger.',
          'The store page now shows the latest purchases, and every rank, crate key and set bundle bought is announced in Survival chat.',
        ],
      },
      { type: 'h3', text: 'In game' },
      {
        type: 'list',
        items: [
          '`/buy` and `/store` now list all three cosmetic keys and the set bundles, with the web store link.',
          'Fixed: Cardael, Eagle Ascendant and Aurion crate rewards could fail to arrive after opening a crate. They arrive again.',
          'Cardael and Aurion item names now shine in their set colours, like Eagle Ascendant.',
        ],
      },
    ],
  },
  {
    slug: 'guild-update',
    title: 'Guild Update',
    date: '2026-12-09',
    summary: 'Guild land is now claimed in chunks around one base, a new /guild menu shows every member, your guild shows next to your name, and Bedrock gets the Eagle Ascendant and Aurion sets.',
    body: [
      { type: 'h3', text: 'Guild land is now in chunks' },
      {
        type: 'list',
        items: [
          'Your first `/guild claim` takes the 3 × 3 chunks around you (48 × 48 blocks) for $3,000,000 from the guild bank.',
          'After that, grow your land one chunk at a time for $333,333. Every new chunk has to touch your land, so each guild has one base.',
          'Guild levels give land in chunks: 9 at level 1 and 2, 18 at level 3 and 4, 27 at level 5.',
          '`/guild map` shows the chunks around you and where you can claim. `/guild border` shows the edges of the land near you.',
          '`/guild unclaim` gives up the chunk you stand in. `/guild unclaim all` gives up all of it.',
        ],
      },
      { type: 'h3', text: 'Also new' },
      {
        type: 'list',
        items: [
          'Walk into a guild\'s land and its name shows on your screen.',
          'A new `/guild` menu: your guild at the top, every button in one row, and all members with their heads, role and when they were last online. Officers can invite online players with one tap.',
          'Your guild\'s name is now on the scoreboard, after your name above your head, and in chat.',
        ],
      },
      { type: 'h3', text: 'Bedrock' },
      {
        type: 'list',
        items: [
          'The Eagle Ascendant and Aurion sets now look right on Bedrock and phones: weapons, tools, shields, bows, armor and wings, instead of plain netherite.',
          'Their armor is now animated on Bedrock too, the same as on Java.',
        ],
      },
      { type: 'h3', text: 'Fixes' },
      {
        type: 'list',
        items: [
          'Everyone on Java now sees the Eagle Ascendant and Aurion sets. Before, most players got an old resource pack without them and saw plain items. Your game downloads the new pack once when you join.',
          'The Eagle Ascendant Chest is now one block big and stands on the floor. Before, it was five blocks wide. Chests already placed changed too.',
          'The Cardael Chest now breaks when you hit it, and you can no longer walk through it or build inside it.',
          'Cardael, Aurion and Eagle Ascendant gear is now exactly as strong as netherite: armour, weapons and tools. Their wings and 3D helmets protect like a netherite helmet and never break.',
          'The dots on the XP bar that showed where other players are (the locator bar) are gone, so players are harder to find in the wild.',
        ],
      },
      {
        type: 'p',
        text: 'Everything about guilds is on [Guilds](/wiki/guilds). Report bugs on [Discord](https://discord.gg/8DY3eXHnAg) in #bug-reports.',
      },
    ],
  },
  {
    slug: 'guilds-and-graves',
    title: 'Guilds & Graves Update',
    date: '2026-12-09',
    summary: 'Team up in guilds, claim protected land in the Wild, and get your items back from a grave when you die.',
    body: [
      { type: 'h3', text: 'Added: Guilds' },
      {
        type: 'list',
        items: [
          'Start a guild with `/guild create <name>` ($10,000) and invite your friends.',
          'Level your guild from 1 to 5 by doing objectives together: Wild mob kills, dungeon mob kills, mining, farming, fishing and votes.',
          'Perks for each level: more members (up to 20), a guild home, an XP boost (up to +25%) and more lots.',
          'A shared guild bank: everyone can put money in, only the leader can take it out.',
          'Guild lots: claim a 51 × 51 square in the Wild for $3,000,000 from the guild bank. Only your guild can build, break or open things there.',
          'Guild chat with `/gchat`.',
        ],
      },
      { type: 'h3', text: 'Added: Graves' },
      {
        type: 'list',
        items: [
          'Die in the Wild, Nether or End and your items and XP go into a grave for 2 hours.',
          '`/grave` shows where your grave is. VIP+ and up can teleport there with `/grave tp` once an hour.',
          'Graves are not protected: anyone who finds yours can loot it, so hurry back.',
          'Every death message is now shown to everyone.',
        ],
      },
      { type: 'h3', text: 'New staff ranks' },
      { type: 'list', items: ['Sr. Helper, Sr. Mod and Sr. Admin, each with its own badge.'] },
      { type: 'h3', text: 'Fixed' },
      {
        type: 'list',
        items: [
          'Bedrock and phone players can buy in `/ah`: the buy button now comes right after the item.',
          'Votes from Bedrock players (names that start with a dot) now count. On the vote sites the dot is optional.',
        ],
      },
      {
        type: 'p',
        text: 'Guild levels, objectives and lot rules are on [Guilds](/wiki/guilds). How graves work is on [Graves](/wiki/graves). Report bugs on [Discord](https://discord.gg/8DY3eXHnAg) in #bug-reports.',
      },
    ],
  },
]
