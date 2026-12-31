import type { WikiPage } from '@/lib/content'
import { CHAMBER_KEYS, DUNGEON } from '@/content/guides/facts'
import { HEXTECH_TAG } from './locksmith'
import { PET_EGG_LINE } from '@/content/facts'

/*
 * - 2026-12-12 KasadyaDelves 1.11.0 (owner: "make the dungeon instance only one ... they cant see each runs", "migrate lab of horror into
 *   kasadyadelves", "Keep Lab rules"): the Lab runs inside KasadyaDelves; MythicDungeons and KasadyaDungeon are removed. 12 copies of the
 *   map 512 blocks apart in world dungeons, every party its own copy, a queue when all are in use (party waits, starts by itself).
 *   Same rooms, monsters, doors, boss, raid and supply chests, points, 5 paid clears, respawns. Lab page: /dungeon lab (Play solo, Party,
 *   Accept an invite, Quick join, Open parties, Codex, Locksmith). Party start: /dungeon start. Gate: everybody stands at it.
 *   /dchat = party chat of KasadyaDelves (was MythicDungeons'). /mr, /md and /room are gone.
 * - KasadyaDelves 1.11.1 (owner 2026-12-12: "have all objectives be in scoreboard so its uniform in all dungeon"): TAB sidebar "lab" like the delve
 *   one: difficulty Medium, Room x/7 (Gate, Portal, Boss, Raid), objective + monsters left / % health, supply chests found, time / 2:00:00, lives
 *   Unlimited, paid clears today x/5, kills + party size. STAGED for restart-1212f (needs the owner's OK).
 * - 2026-12-12 (owner: dungeon XP buff, live after the survival restart): MythicMobs mobs/LabOfHorrors/loh.yml `- exp N` drop lines
 *   (the monsters dropped 0 XP before: PreventOtherDrops, no exp line), 1.5x a vanilla monster of the same health (5 XP per 20 health);
 *   skills/LabOfHorrors/draedon.yml draedon_death: `minecraft:xp add <target.name> 1500 points` @PlayersInRadius{r=64} (once, Cooldown 9999).
 * Sources (read-only, 2026-11-25):
 * - plugins/MythicDungeons/groups/LabOfHorrors/general.yml: MinPlayer 1, MaxPlayer 5, DeathLimit none, AutoRespawn,
 *   TeleportTo CHECKPOINT, KeepInventory/KeepExperience true, BlockBreak/BlockPlace false, BlockPvP true,
 *   BlockCommands true, GameMode ADVENTURE, no cooldown/money/items/stamina requirement, AutoStartTimer 30
 * - plugins/MythicMobs/mobs/LabOfHorrors/{loh,draedon}.yml: health/damage, drops (INFECTED_FLESH 0.1 / 0.5 / 1-3)
 * - plugins/MythicDungeons/loottables/loh_lootchest.yml (supply chests), MythicMobs droptables/LabOfHorrors/loh.yml (raid chests)
 * - DeluxeMenus DUNGEON/Codex.yml (/dungeoninfo, /codex): 7 rooms, 12 supply chests, boss phases, 3 minute rewards room
 * - Dungeon loot rework (owner 2026-12-28, the item map src/content/item-map.ts): Chamber Keys 24 / 40 / 64 Key Fragments (CHAMBER_KEYS),
 *   the Star chest 4 items, new raid chest loot (coins, enchantment books, scrolls, Recipe Scrolls); supply chests add a FishTrak Creator
 *   (1%); every dungeon monster can drop a Mystery Dust (2%). Dungeon Coins go to the tabbed Dungeon Merchant (the Cleric Helmet is gone).
 * - KasadyaDungeon 1.2.0: raid chests (any click, key anywhere in the inventory), respawn protection 5 s, party leave vote 120 s,
 *   a run with nobody online closes after 5 min; general.yml Expire.Time 7200; boss sounds v=0.5
 * - Citizens NPCs at spawn: Dungeon Guard, Dungeon Master (/dungeon), Dungeon Codex (/dungeoninfo)
 * - DeluxeMenus DUNGEON/Main.yml (/dungeon, /dungeons): one menu for solo, party, quick match, join, invites, leave
 * - LuckPerms default: mythicdungeons.commands.rooms.*, dungeons.leave/chat/info
 * - Economy balancer: no money reward, fee or cooldown; loot cannot be sold
 * - DeluxeMenus DUNGEON/Locksmith.yml (08:58, GAMEPLAY FIXER round 3): forge keys, decipher books into vanilla
 *   enchanted books, trade loot for Epic/Spawner crate keys and the dungeon-only [HEXTECH] tag (see ./locksmith.ts)
 * - KasadyaDelves 1.0.0 (2026-11-26): /dungeon outside a run opens its Dungeons menu first (config dungeon-hub true);
 *   its Lab of Horrors button opens DUNGEON/Main.yml. Inside the lab /dungeon is still MythicDungeons'.
 * - KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu
 *   opens by clicking the NPC. /dungeon lab and /dungeon start only work next to the Dungeon Master.
 */
export const dungeon: WikiPage = {
  slug: 'dungeon',
  title: 'Lab of Horrors',
  summary: 'Our dungeon for 1 to 5 players: 7 rooms, the Draedon Disciple and the boss Draedon. How to start, what you will fight and how raid chests work.',
  icon: 'skull',
  category: 'dungeon',
  order: 1,
  updated: '2026-12-28',
  keywords: [
    'dungeon',
    'lab of horrors',
    'draedon',
    'boss',
    '/dungeon',
    'play solo',
    'quick match',
    'party',
    'copies',
    'queue',
    '/dchat',
    'raid chest',
    'chamber key',
    '/locksmith',
    'decipher',
    'hextech',
    '/dungeoninfo',
    '/codex',
    'disciple',
  ],
  related: ['dungeon-items', 'delves', 'commands', 'economy'],
  body: [
    {
      type: 'p',
      text: 'When science goes wrong... The Lab of Horrors is a ruined lab full of failed experiments. Clear 7 rooms, beat the Draedon Disciple, then face **Draedon** himself.',
    },
    {
      type: 'table',
      caption: 'Quick facts',
      head: ['What', 'Details'],
      rows: [
        ['Players', '1 to 5 per run'],
        ['Cost to enter', 'Free. No cooldown, no entry fee.'],
        ['Time limit', '2 hours per run'],
        [
          'Your own copy',
          'Every party plays its own copy of the lab (12 copies), so you never meet other runs. When all 12 are in use, your party waits in a short queue and starts by itself.',
        ],
        [
          'If you die',
          'You respawn at the last door you reached, or inside the boss room during the fight. You keep your items and XP and cannot be hurt for 5 seconds.',
        ],
        [
          'Inside',
          'Adventure mode: no breaking or placing blocks, no PvP, most commands blocked. `/dungeon`, `/dungeoninfo`, `/locksmith`, `/dchat` and private messages work.',
        ],
        [
          'Points',
          `${DUNGEON.pointsPerClear} points per clear, ${DUNGEON.firstClearBonus} more for your first clear of the day. ${DUNGEON.paidClearsPerDay} paid clears a day; later clears still count for the leaderboard.`,
        ],
        ['Money', `No money, but the loot turns into Chamber Keys, enchanted books, crate keys and the ${HEXTECH_TAG} tag.`],
      ],
    },
    { type: 'h2', text: 'Start a run' },
    {
      type: 'steps',
      items: [
        {
          title: 'Go to the entrance',
          text: 'The Dungeon Guard and Dungeon Master NPCs wait there. `/dungeon` takes you there too.',
          command: '/warp dungeon',
        },
        {
          title: 'Open the Lab page',
          text: `Click the Dungeon Master and then **Lab of Horrors**, or type \`/dungeon lab\` next to the Dungeon Master. Its card shows a **Today** block: paid clears used (like ■■□□□ 2/${DUNGEON.paidClearsPerDay}), supply chests looted (out of ${DUNGEON.supplyChestsPerDay}) and the points of your next clear. On the Lab page, **Play solo** starts after a short countdown and **Party** makes a party.`,
          command: '/dungeon lab',
        },
        {
          title: 'Fill your party',
          text: 'Invite friends with `/dungeon invite <name>`; they click **Accept an invite** on the Lab page. **Quick join** puts you in an open Lab party, or opens one, and **Open parties** lists them. A run holds up to 5 players.',
        },
        {
          title: 'Start',
          text: 'The leader clicks Start (or types `/dungeon start`). After a short countdown the whole party is teleported into its own copy. Stand together at the gate to open it; each door opens when its room is cleared. The sidebar on the right shows the room you are in, what to do next, how many monsters are left, the time, your paid clears today, your kills and the supply chests you found.',
        },
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Read the Codex first',
      text: '`/dungeoninfo` (or the Dungeon Codex NPC) shows every mob, the boss and the loot, right in game.',
    },
    { type: 'h2', text: 'The monsters' },
    {
      type: 'table',
      caption: 'Health and damage are in hit points (2 points is 1 heart). On top, every monster can drop Dungeon Coins and a Mystery Dust (2%).',
      head: ['Mob', 'Health', 'Damage', 'XP', 'Watch out for', 'Drops'],
      rows: [
        ['Infected Scientist', '40', '4', '15', 'Throws poison, slowness and weakness potions', '{{infected-flesh}} Infected Flesh (10%)'],
        ['Uncaged Subject', '35', '5', '13', 'Fast. Can leave a poison cloud when it dies', '{{infected-flesh}} Infected Flesh (10%)'],
        ['Half-Converted Researcher', '65', '10', '24', 'Leaves a strong poison cloud when it dies', '{{infected-flesh}} Infected Flesh (10%)'],
        ['Converted Undead', '25', '10', '9', 'Can burst into Silver Parasites when killed', '{{infected-flesh}} Infected Flesh (10%)'],
        ['Silver Parasite', '10', '3', '4', 'Small, armoured and annoying', '{{infected-flesh}} Infected Flesh (10%)'],
        ['Confused Hextechnologist', '100', 'None in melee', '38', 'Keeps its distance and fires slowing Hex Bolts', '{{infected-flesh}} Infected Flesh (50%)'],
        ['Draedon Disciple (room 7)', '1,000', '8', '375', 'Hex Bolt and Hex Wave. Guards the portal to the boss', '1 to 3 {{infected-flesh}} Infected Flesh'],
      ],
    },
    { type: 'h2', text: 'Boss: Draedon' },
    { type: 'p', text: 'Draedon has **2,048 health**. Beat him and everyone in the boss room gets **1,500 XP**. Here is what he throws at you:' },
    {
      type: 'list',
      items: [
        '**Wave of Pain**: a close-range shockwave.',
        '**Soul Blast** and **Sonic Boom**: ranged hits. Keep moving.',
        'He summons lab subjects to fight for him.',
        'At 80%, 50%, 25% and 10% health he floats up and rains soul lanterns from the sky.',
        'At 50% he calls **Lost Souls**. He still takes damage, and every Lost Soul you kill hits him hard.',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Bring a party and give one player Lost Soul duty at 50%. The fight goes much faster. The vases in the Lab are decoration: items can not go in them.',
    },
    { type: 'h2', text: 'Points per clear' },
    {
      type: 'p',
      text: `Every clear pays **${DUNGEON.pointsPerClear} points**, and your first clear of the day pays **${DUNGEON.firstClearBonus} more** (${DUNGEON.pointsPerClear + DUNGEON.firstClearBonus} in total). You get **${DUNGEON.paidClearsPerDay} paid clears a day**. After that, clears still count for your total and the leaderboard, but give no points: the Today block in the Dungeon Master's menu then says the points are used up. A second boss kill within ${DUNGEON.repeatGuardMinutes} minutes of your last clear does not count. The day resets at midnight, Philippine time.`,
    },
    { type: 'h2', text: 'Supply chests' },
    {
      type: 'p',
      text: '12 supply chests are hidden around the lab. Every player gets their own loot from each one, so nobody can steal yours. Each holds 2 or 3 stacks of ores, food or supplies, plus 1 or 2 dungeon items: mostly Key Fragments, sometimes Cobalt or Mithril Ingots, and once in a while an Undeciphered Book. 1 in 100 also holds a FishTrak Creator. You can loot 36 supply chests a day; after that they open again at midnight (Philippine time).',
    },
    { type: 'p', text: PET_EGG_LINE },
    { type: 'h2', text: 'Raid chests' },
    {
      type: 'p',
      text: 'Beat Draedon and you go back to the rewards room for **3 minutes**. Click the matching chest with a Chamber Key in your inventory and free slots for its items. If something is missing, the chat tells you what. You can open **one chest per player** each time the boss falls.',
    },
    {
      type: 'table',
      caption: 'Raid chests',
      head: ['Chest', 'Needs', 'Items', 'Best loot'],
      rows: [
        [
          'Diamond',
          '{{key-diamond}} Diamond Chamber Key',
          String(CHAMBER_KEYS[0].items),
          'Lab Samples, Cobalt, Mithril, Raw Hextech, Silver Coins, Common and Rare books, a White Scroll',
        ],
        [
          'Emerald',
          '{{key-emerald}} Emerald Chamber Key',
          String(CHAMBER_KEYS[1].items),
          'Adds Warden Ingots, a Gold Coin, Legendary books, Elite Enchantment Books and a chance at a Hextech Crystal or a Recipe Scroll',
        ],
        [
          'Star',
          '{{key-star}} Star Chamber Key',
          String(CHAMBER_KEYS[2].items),
          'The best: Soulsteel Ingots, Gold Coins, the Fabled book, Ultimate Enchantment Books, the best Hextech Crystal and Recipe Scroll odds',
        ],
      ],
    },
    {
      type: 'p',
      text: `The keys cost ${CHAMBER_KEYS.map((k) => `**${k.recipe[0].count}** (${k.name.replace(' Chamber Key', '')})`).join(', ')} Key Fragments at the [Dungeon Merchant](/wiki/dungeon-merchant) (\`/warp dungeon\`). The **Locksmith** (\`/locksmith\`) deciphers your books into enchanted books and trades Raw Hextech, Warden Ingots and Hextech Crystals for crate keys. Every trade and drop table is on [Lab of Horrors items](/wiki/dungeon-items).`,
    },
    { type: 'h2', text: 'Leaving a run' },
    {
      type: 'p',
      text: 'Alone you can leave any time with `/dungeon leave`, or with the Leave button in `/dungeon`. In a party you go together: the others get a message and a menu to agree. When everyone agrees, you all leave. If not, everyone leaves after **2 minutes** anyway. If the boss dies while you wait, the 2 minutes start again, so everyone can loot.',
    },
    {
      type: 'commands',
      items: [
        { command: '/dungeon leave', description: 'Ask your party to leave, or agree when someone else asked.' },
        { command: '/dungeon stay', description: 'Say that you are not done yet.' },
        { command: '/dungeon leave cancel', description: 'Take your own request back.' },
      ],
    },
    { type: 'h2', text: 'Tips' },
    {
      type: 'list',
      items: [
        `Your first runs are for Key Fragments: ${CHAMBER_KEYS[0].recipe[0].count} buy a Diamond Chamber Key at the Dungeon Merchant. The Star key (${CHAMBER_KEYS[2].recipe[0].count}) holds the best loot.`,
        'Monsters and supply chests also drop Dungeon Coins. Save them for the Tavern weapons and the dungeon weapons and armor at the Dungeon Merchant.',
        'Your inventory is safe inside, but bring food, potions and good armour. Poison adds up.',
        'Talk to just your party with `/dchat <message>`.',
      ],
    },
  ],
}
