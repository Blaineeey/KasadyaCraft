import type { WikiPage } from '@/lib/content'
import { BOSS_EGG, PET_EGG_LINE, eggOdds } from '@/content/facts'

/*
 * Sources (read-only, 2026-12-02): KasadyaDelves 1.1.0, mossfall.yml defaults and the code in dev.kasadya.delve.open.
 * KasadyaDelves 1.2.0 (live 2026-12-02 09:36): green light pillar above each safe spot (safe-beam range 90, height 36);
 * staff-only /mossfall (staff mode, boss/safe here) is not listed here on purpose.
 * Owner decisions 2026-12-02: one open map for everybody (no copies), PvP outside the safe spots, you drop EVERYTHING when you
 * die, Key Fragments (64 a day at first, no daily limit since 2026-12-03: mossfall.yml daily-fragments unlimited), arrive in the center and it gets harder outward, party members can not hurt each other.
 * - Mossfall.enter (3 s warm-up, arrival at The Heart), PartyService (create/quick/solo mossfall, START = all go in, party stays)
 * - Guard: teleports in/out only at safe spots, commands outside safe spots only msg/tell/w/whisper/m/t/pm/r/reply/mail/helpop/
 *   report/dungeon/list/ping/rules/discord/ignore, combat-seconds 12 (no safe spot after a PvP hit), no elytra/fly, blocks and
 *   containers protected, keep-inventory false on death, respawn at /spawn
 * - mossfall.yml tiers (50/85/115 blocks), monsters (health x1/1.6/2.3/3.2, XP 23/54/115/240 since 2026-12-12 (owner: x1.5/x1.8/x2.3/x3 of the 2026-12-02 15/30/50/80)), fragment-chance
 *   3/6/10/15 %, loot, spawner afk-seconds 180, bosses (rotmaw in the NW factory -87 68 -81, hollow_king, mossback: respawn 25 min -> owner 2026-12-29 "every 1-2 hours but 100%": 90 min LIVE 11:18, then
 *   KasadyaDelves b15 random 60-120 min (boss-defaults respawn-minutes 60 + respawn-max-minutes 120, STAGED in restart-events.sh), xp 4500 (2026-12-12, was 3000), fragments 16, max 8 each,
 *   min-share 2 %, rolls 1 + share x 6, top damage +1), safe spots (The Heart + 6 camps)
 * - KasadyaDelves 1.11.1 (owner 2026-12-12: "uniform in all dungeon"): TAB sidebar "mossfall": zone (tier + name), PvP (On / Off, safe spot / In
 *   combat Ns), objective (hunt / beat the boss near you + its status), bosses x/3 ready + next respawn, Key Fragments today, kills, players. STAGED
 *   for restart-1212f (needs the owner's OK).
 * - 2026-12-03: the bosses are MythicMobs bosses (Reaper, the Necromancer, Argos; DungeonTrader MF_BOSSES) in Tier V arenas.
 * - 2026-12-06 (owner: "the boss fight drop is too low"): max-fragments-each 16, own drops silver 2-4 always / gold 35 % / relic 15 %,
 *   boss-loot with more coins, hextech, books, soulsteel and scrap; boss-egg (KasadyaDelves 1.10.0); the Dungeon Merchant buys the materials.
 * - KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens
 *   by clicking the NPC. Going in (/dungeon mossfall, create mossfall) only works next to the Dungeon Master; inside Mossfall /dungeon works as before.
 * - Dungeon loot rework (owner 2026-12-28; Desktop/MC SERVER/ItemRework/tools/concept.py, the item map src/content/item-map.ts source mossfall):
 *   monsters add Moss Relic 12 %, Secret Dust 3 %, Mystery Dust 2 % (every dungeon), White Scroll 1 %; bosses add Moss Relics 6-10 (25 %+ damage),
 *   Mossfall Idol (top damage 2, helpers 50 %), StatTrak 10 %, top damage Ultimate book 20 % / Black Scroll 10 % / Legendary book 8 % /
 *   Ultimate Slot Increaser 5 %, and the Jadeveil / Morvain's Lance Recipe Scrolls or the Mossguard Armor Pattern (top damage 5 %, helpers 1 %).
 *   Chamber Keys cost 24 / 40 / 64 Key Fragments. The Key Fragment drops stay as they are (owner decision).
 */
export const mossfallRuins: WikiPage = {
  slug: 'mossfall-ruins',
  title: 'Mossfall Ruins',
  summary:
    'Our open PvP dungeon: one big overgrown city for everybody. Farm monsters, bosses and Key Fragments, and get out through a safe spot before somebody takes your loot.',
  icon: 'skull',
  category: 'dungeon',
  order: 6,
  updated: '2026-12-28',
  keywords: [
    'mossfall',
    'mossfall ruins',
    'open dungeon',
    'pvp dungeon',
    'farm',
    'key fragment',
    'key fragments',
    'boss',
    'reaper',
    'necromancer',
    'argos',
    'pet egg',
    'safe spot',
    '/dungeon mossfall',
    '/dungeon leave',
  ],
  related: ['delves', 'dungeon-merchant', 'dungeon-items', 'dungeon'],
  body: [
    {
      type: 'callout',
      tone: 'warn',
      title: 'PvP and full loot',
      text: 'Outside the safe spots other players can attack you, and when you die you **drop everything** you carry. Only bring what you are ready to lose.',
    },
    {
      type: 'p',
      text: 'Mossfall Ruins is one shared map, not a copy for your party. Everybody who goes in plays in the same overgrown city at the same time. Monsters, materials and Key Fragments get better the further you go from the center, and three bosses wait near the walls.',
    },
    { type: 'h2', text: 'Going in' },
    {
      type: 'steps',
      items: [
        {
          title: 'Open the dungeon menu',
          text: 'Go to the Dungeon Master at spawn (`/dungeon` takes you there). Click the NPC, then click **Mossfall Ruins**.',
          command: '/dungeon',
        },
        { title: 'Alone', text: 'Click **Enter** and stand still for 3 seconds. Or type the command.', command: '/dungeon mossfall enter' },
        {
          title: 'With friends',
          text: 'Click **Create a party** (or type `/dungeon create mossfall`), invite your friends, then press **ENTER TOGETHER** in the party menu. You all go in after a short countdown, and the party stays together inside.',
          command: '/dungeon create mossfall',
        },
      ],
    },
    {
      type: 'p',
      text: 'You arrive at **The Heart**, the safe plaza in the middle of the city. The further you walk from it, the stronger the monsters get. The sidebar on the right shows the tier you are in, whether PvP is on, the bosses that are ready, your Key Fragments today and your kills. In a boss arena it shows that boss and its health, or when it is back.',
    },
    { type: 'h2', text: 'Party: no friendly fire' },
    {
      type: 'p',
      text: 'Players in the same `/dungeon` party can not hurt each other in Mossfall Ruins: no hits, arrows, potions or fishing rods. That makes a party the safest way to farm. Anybody else can still attack you.',
    },
    { type: 'h2', text: 'Tiers' },
    {
      type: 'table',
      caption: 'Further from The Heart = stronger monsters and better loot',
      head: ['Tier', 'Where', 'Monsters', 'XP a kill', 'Key Fragment chance'],
      rows: [
        ['I Mossy Streets', 'Up to 50 blocks from the center', 'Zombies, skeletons, spiders, husks (normal strength)', '23', '3%'],
        ['II Old Quarter', '50 to 85 blocks', 'Adds strays, creepers and witches. 1.6 x health, chainmail', '54', '6%'],
        ['III Broken Wards', '85 to 115 blocks', 'Wither skeletons, vindicators, pillagers and more. 2.3 x health, iron gear', '115', '10%'],
        [
          'IV The Thornwall',
          'Past 115 blocks, along the walls',
          'Wither skeletons, vindicators, piglin brutes, blazes, evokers. 3.2 x health, diamond gear',
          '240',
          '15%',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Monsters drop dungeon materials (Infected Flesh, Lab Samples, Cobalt, Mithril and Soulsteel Ingots, Undeciphered Books), plus ores, food, XP bottles and pearls. Higher tiers drop more and rarer items. Sell the Infected Flesh, Lab Samples and ingots to the [Dungeon Merchant](/wiki/dungeon-merchant) for coins. Monsters also drop a {{rw-moss-relic}} **Moss Relic** (12%), a Secret Dust (3%), a Mystery Dust (2%) and a White Scroll (1%). Only monsters killed by a player drop anything.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'No daily limit',
      text: 'Key Fragments, XP and materials have no daily limit in Mossfall Ruins. Farm as long as you dare: 24 to 64 Key Fragments buy a Chamber Key at the Dungeon Merchant.',
    },
    { type: 'p', text: PET_EGG_LINE },
    { type: 'h2', text: 'Safe spots' },
    {
      type: 'p',
      text: 'Safe spots are marked with a green ring on the ground and a floating sign, and a thin green pillar of light rises above each one. You can see a pillar over the rooftops from up to about 90 blocks away, but you still have to find your way through the ruins to it. Inside a safe spot, PvP is off, monsters can not hurt you, and you can not attack from there either. `/dungeon mossfall spots` shows how far away each one is.',
    },
    {
      type: 'list',
      items: [
        '**The Heart**: the big plaza in the center, where you arrive.',
        '**North, Northeast, East, South, West and Northwest Camp**: small camps spread around the city, some deep in the outer tiers.',
      ],
    },
    { type: 'h2', text: 'Leaving' },
    {
      type: 'p',
      text: 'You can only leave from a safe spot. Stand in one and type `/dungeon leave`, and you go back to spawn with everything you carry. Outside the safe spots `/spawn`, `/home`, `/tpa`, `/back` and the other teleports do not work.',
    },
    { type: 'h2', text: 'Bosses' },
    {
      type: 'table',
      caption: 'They always come back 1 to 2 hours after they die',
      head: ['Boss', 'Where', 'Strength'],
      rows: [
        ['Reaper, the Souls Collector', 'The Northwest Factory', '2,600 health'],
        ['The Necromancer', 'The Southern Crypt', '2,000 health, calls its own guards'],
        ['Argos the Colossus', 'The East Ward', '2,400 health'],
      ],
    },
    {
      type: 'list',
      items: [
        'A boss appears when a player comes near its spot. Its floating sign shows when it is back.',
        'Each boss fights in its own **boss arena** (a purple ring): no other monsters come in, only what the boss calls itself. Each has its own model, attacks and phases.',
        'Everybody who does at least **2% of the damage** gets a reward, by their share: XP, Key Fragments (up to 16 each, so a solo kill gets all 16) and boss loot rolls (a solo kill rolls 7 times). The player with the most damage gets one extra roll.',
        'Its own drops for every helper: **2 to 4 Silver Dungeon Coins** for sure, a Gold Dungeon Coin (35%) and its boss relic (15%), at full chance from 25% of the damage.',
        `A **Pet Egg** for every helper with 25% of the damage or more, and always for the top damage: ${eggOdds(BOSS_EGG)}.`,
        'Boss loot: Silver and Gold Dungeon Coins, Lab materials, Raw Hextech, Rare, Legendary and Fabled books, diamonds, emeralds, netherite scrap and golden apples. It goes straight into your inventory.',
        'Crafting loot: 6 to 10 {{rw-moss-relic}} **Moss Relics** for every helper with 25% of the damage or more, and the {{rw-mossfall-idol}} **Mossfall Idol** (2 for the top damage, a 50% chance for the other helpers). A StatTrak Creator drops 10% of the time.',
        'The top damage also rolls an Ultimate Enchantment Book (20%), a Black Scroll (10%), a Legendary Enchantment Book (8%) and an Ultimate Slot Increaser (5%).',
        "A **Recipe Scroll** for {{rw-w-fantasy-twinsword-3}} Jadeveil or {{rw-w-fantasy-spear}} Morvain's Lance, or the {{rw-pattern-mossguard}} **Mossguard Armor Pattern**: 5% for the top damage, 1% for the other helpers. Craft them at the [Dungeon Merchant](/wiki/dungeon-merchant) with Moss Relics and Mossfall Idols.",
      ],
    },
    { type: 'h2', text: 'Rules inside' },
    {
      type: 'list',
      items: [
        'When you die, you drop everything and come back at spawn.',
        'Only chat and a few commands work outside the safe spots: `/msg`, `/r`, `/mail`, `/helpop`, `/report`, `/dungeon`, `/list`, `/rules` and `/ignore`.',
        'After you hit a player or get hit by one, you can not step into a safe spot for 12 seconds.',
        'No flying and no elytra. You can not break or place blocks, and the chests and barrels of the ruins are sealed.',
        'If you stand still for 3 minutes, no more monsters come to you.',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Trade your Key Fragments, Dungeon Coins and boss relics at the [Dungeon Merchant](/wiki/dungeon-merchant) (`/warp dungeon`). The bosses of Mossfall Ruins also stand as wardens in [The Rootbound Foundry](/wiki/rootbound-foundry).',
    },
  ],
}
