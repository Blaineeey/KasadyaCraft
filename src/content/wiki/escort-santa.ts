import type { WikiPage } from '@/lib/content'

/*
 * Escort Santa, the Christmas event (owner 2026-12-23: "all recommended", reworked the same day). KasadyaEscort 1.0.0 LIVE since
 * the survival restart 2026-12-23 15:29 PH.
 * Sources: KasadyaEscort (Desktop\MC SERVER\KasadyaEscort), escort.yml: started only by staff (/escort admin start, 5-minute countdown
 *   announced with bc @everyone); Santa (MythicMobs KEscortSanta, model santacim, 1000 health) rides in on his sleigh, hops off at
 *   spawn 369 85 2 and walks an L-shaped route (~95 blocks) to the plaza 443 100 -26; speed set so he arrives ~27 min after he lands,
 *   gives up after 35 min (no rewards). He only walks while a player is inside his circle (radius 10, red + green particles; 20 while a
 *   boss is out) and stops while an attacker is on him. Attackers = no-drop melee copies of /mobs menu mobs, 4 tiers by route
 *   (0/25/50/75 %: goblin warriors + assassins, then bokoblin swordsmen/warriors + skeleton guards, then moblin brutes/ravagers, then
 *   goblin soldiers), waves every 12/10/9/8 s, wave = 4 + 1 per player in the circle (max 20), alive 10 + 0.3 per player (max 15; was 1.5 / 40 until
 *   2026-12-29: 40 model attackers sent ~2.5 Mbit/s to each player near Santa, ping spikes).
 *   Bosses at 30 % (Yeti), 60 % (Peppermint Paladin), 88 % (Crimson King): the boss stuns Santa in a cage where he stands, the
 *   attackers flee and no waves come; the boss only fights players; after 5 min Santa loses 2 % every 15 s until it dies; health
 *   4500/6750/9000 + 1800/2250/2700 per player. Obstacles every
 *   75-110 s (none while a boss is out): Ice Trap, Snow Bombs, Blizzard, the Grinch, Fallen Presents. Note-block carols (Jingle Bells,
 *   We Wish You a Merry Christmas, Deck the Halls; Carol of the Bells during bosses), /escort music turns them off. Rewards by Santa's
 *   health at arrival (80/50/25/1 %), only for players inside the circle >= 50 % of the escort with >= 1 hit; offline players get them
 *   at their next join. The event mobs drop nothing.
 */
export const escortSanta: WikiPage = {
  slug: 'escort-santa',
  title: 'Escort Santa',
  summary: 'The Christmas event: walk Santa across spawn, fight off the monsters and three bosses, and stay in his circle. His health at the end decides the rewards.',
  icon: 'gift',
  category: 'features',
  order: 11,
  updated: '2026-12-23',
  keywords: ['escort santa', 'santa', 'christmas', 'xmas', 'event', '/escort', 'yeti', 'peppermint paladin', 'paladin', 'crimson king', 'grinch', 'goblins', 'moblin', 'cyclops', 'presents', 'blizzard', 'snow bombs', 'ice trap', 'circle', 'music', 'carols', 'epic key', 'vote key', 'gold coins', 'dungeon coins'],
  related: ['world-boss', 'crates', 'world-and-warps'],
  body: [
    {
      type: 'p',
      text: '**Escort Santa** is the Christmas event. Santa rides in on his sleigh, hops off at spawn and has to walk all the way up to the plaza, while wave after wave of monsters and **three bosses** try to stop him. **Santa\'s health when he arrives decides everyone\'s reward**, so keep the monsters away from him.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Watch for the announcement', text: 'Staff start the event. Chat warns everyone **5 minutes** before Santa lands, and again at 3 minutes, 1 minute, 30 and 10 seconds.' },
        { title: 'Go to Santa', text: 'Type `/escort` to go straight to Santa (it works from spawn, the Wild, the Nether, the End, plots and the mall).', command: '/escort' },
        { title: 'Stay in his circle', text: 'Santa has a **red and green circle** around him. Only the time you spend **inside** it counts. Santa only walks while at least one player is in his circle, and he stops while a monster is on him.' },
        { title: 'Protect him', text: 'Monsters appear about 15 blocks away and run at Santa, every few seconds. The more players are with Santa, the bigger the waves. The whole walk takes about **27 minutes**.' },
        { title: 'Beat all three bosses', text: 'The **Yeti**, the **Peppermint Paladin** and the **Crimson King** each stop Santa on the way. He can only walk on once the boss is defeated.' },
        { title: 'Bring him home', text: 'When Santa reaches the plaza, he hops back into his sleigh, flies off and the rewards arrive. If Santa dies, or he is still on his way after 35 minutes, there are no rewards.' },
      ],
    },
    { type: 'h2', text: 'Rewards' },
    {
      type: 'table',
      head: ['Santa\'s health at the end', 'Reward'],
      rows: [
        ['80-100%', '8 Gold Dungeon Coins, 2 Epic keys'],
        ['50-79%', '5 Gold Dungeon Coins, 1 Epic key'],
        ['25-49%', '3 Gold Dungeon Coins, 2 Vote keys'],
        ['1-24%', '1 Gold Dungeon Coin, 1 Vote key'],
        ['Santa died', 'No rewards'],
      ],
      caption: 'To get a reward you must be inside Santa\'s circle for at least **half** of the escort and hit at least one monster or boss. Everyone who did gets the same reward. If you are offline at the end, you get it at your next join. The event monsters and bosses drop nothing, and their kills do not count for daily quests.',
    },
    { type: 'h2', text: 'The monsters' },
    {
      type: 'p',
      text: 'The attackers are the dungeon monsters you know from around the server. **The closer Santa gets to the plaza, the stronger they are**, and the harder they hit him:',
    },
    {
      type: 'table',
      head: ['Part of the walk', 'Monsters'],
      rows: [
        ['Start', 'Goblin warriors and goblin assassins'],
        ['From a quarter of the way', 'Bokoblin swordsmen, bokoblin warriors, skeleton guards'],
        ['From halfway', 'Moblin brutes and moblin ravagers'],
        ['The last quarter', 'Goblin soldiers'],
      ],
      caption: 'No archers or spell casters: every monster has to walk up to Santa, so stay close and hit them as they come.',
    },
    { type: 'h2', text: 'The bosses' },
    {
      type: 'p',
      text: 'The **Yeti** comes about a third of the way, the **Peppermint Paladin** past halfway and the **Crimson King** near the plaza. When a boss arrives it **stuns Santa**: he is locked in a cage (ice for the Yeti, candy-cane posts for the Paladin, crimson posts for the King) and can\'t move until the boss is beaten. The other monsters run away and no new ones come, so it is just you against the boss, and **the boss only attacks players**. Don\'t take too long: after **5 minutes** Santa starts losing **2% health every 15 seconds** until the boss falls. The circle grows during the fight so you have room, and the more players are with Santa, the more health a boss has.',
    },
    { type: 'h2', text: 'Watch out for' },
    {
      type: 'list',
      items: [
        '**Ice Trap**: two players freeze in a block of ice for 8 seconds. Their teammates can break them out with **3 hits**.',
        '**Snow Bombs**: red rings appear on the ground. Get out before they land, or you are stunned for 3 seconds.',
        '**Blizzard**: for 40 seconds everyone is slowed and Santa\'s circle shrinks. Stay close to him.',
        '**The Grinch**: he runs at Santa and steals his sack (5% of his health). Kill him within 20 seconds to get it back.',
        '**Fallen Presents**: Santa sometimes drops presents ahead of him. Walk over one to heal him by 2%.',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Your sidebar and the music',
      text: 'During the event your sidebar shows Santa\'s health, what is happening, the time, how far Santa got, **your time in the circle** (with a ✔ once you have enough for a reward), your damage and the top 3 defenders. Your action bar tells you if you are inside the circle or not. Christmas carols play near Santa from the moment his sleigh appears; `/escort music` turns them off (or on again) for you.',
    },
    {
      type: 'commands',
      items: [
        { command: '/escort', description: 'Go to Santa while the event is on.' },
        { command: '/escort info', description: 'Your time in Santa\'s circle, your damage and your hits.' },
        { command: '/escort music', description: 'Turn the event music off or on for you.' },
      ],
    },
  ],
}
