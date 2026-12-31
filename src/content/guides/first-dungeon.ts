import type { Guide } from '@/lib/content'
import { CHAMBER_KEYS, DUNGEON } from './facts'

/*
 * Sources: MythicDungeons groups/LabOfHorrors/general.yml (1-5 players, no cost, no cooldown, keep inventory
 * and XP, respawn at checkpoint, no block break/place, commands blocked), stages.yml (gate, 7 rooms with kill
 * objectives, portal + button, Draedon, 2 minute reward room), lootchests.yml (12 per-player supply chests),
 * MythicMobs mobs/LabOfHorrors (stats + Infected Flesh drops), droptables/LabOfHorrors/loh.yml (raid chest loot),
 * skills/LabOfHorrors/locksmith.yml + lair_of_horrors_mechanics.yml (key consumed, one chest per player per kill),
 * DeluxeMenus DUNGEON/Codex.yml (/dungeoninfo) + DUNGEON/Locksmith.yml (/locksmith) + DUNGEON/Main.yml (/dungeon:
 * Play Solo, Play with Friends, Quick Match, Join a Party, Accept an Invite, Start, Leave Dungeon), locale en_US.yml,
 * Citizens NPCs in the dungeon hall (Dungeon Master opens /dungeon), warp dungeon.
 * KasadyaDelves 1.0.0 (2026-11-26): typed /dungeon opens the Dungeons menu first; its Lab of Horrors button opens Main.yml.
 * KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens
 * by clicking the NPC. /dungeon lab and /dungeon start only work next to the Dungeon Master.
 * Dungeon loot rework (owner 2026-12-28, the item map src/content/item-map.ts mapRaidChests): keys 24 / 40 / 64 Key Fragments at the Keys
 * tab of the Dungeon Merchant (CHAMBER_KEYS), the Star chest 4 items, each chest its own loot.
 */
export const firstDungeon: Guide = {
  slug: 'first-dungeon',
  title: 'Lab of Horrors: your first run',
  summary: 'Form a party, clear seven rooms, beat Draedon, and turn your loot into Chamber Keys for the raid chests.',
  icon: 'skull',
  stage: 'next-steps',
  order: 3,
  minutes: 7,
  updated: '2026-12-28',
  next: 'first-delve',
  related: ['dungeon', 'delves', 'commands', 'features'],
  body: [
    {
      type: 'p',
      text: `The Lab of Horrors is our dungeon: an abandoned lab full of experiments gone wrong. ${DUNGEON.rooms} rooms, a disciple, and the boss **Draedon** at the end. Bring friends.`,
    },
    { type: 'h2', text: 'Before you go' },
    {
      type: 'list',
      items: [
        'Wear your best armour. Bring a sword or bow, food and healing.',
        `Go solo or take a party of up to **${DUNGEON.maxPlayers} players**.`,
        'There is no entry cost. A run lasts up to 2 hours.',
        'You keep your items and XP if you die. You come back at the last door you reached, or inside the boss room during the fight, with 5 seconds of protection.',
        'Inside, you cannot place or break blocks, and most commands are blocked.',
      ],
    },
    { type: 'h2', text: 'Start a run' },
    {
      type: 'steps',
      items: [
        {
          title: 'Go to the dungeon hall',
          text: 'It is at spawn. `/dungeon` takes you there too. Say hi to the Dungeon Guard on the way in.',
          command: '/warp dungeon',
        },
        {
          title: 'Open the Lab page',
          text: 'Click the Dungeon Master and then **Lab of Horrors**, or type `/dungeon lab` next to the Dungeon Master. Click **Play solo** to go in after a short countdown, or **Party** to make a party.',
          command: '/dungeon lab',
        },
        {
          title: 'Bring your friends',
          text: 'Type `/dungeon invite <name>`; your friend clicks **Accept an invite** on the Lab page. No friends online? **Quick join** puts you in an open Lab party, or opens one.',
        },
        {
          title: 'Start and meet at the gate',
          text: 'The leader clicks Start (or types `/dungeon start`). Your party gets its own copy of the lab, so no other run gets in your way. Inside, the whole party stands at the lab gate together to open it.',
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'Curious what is inside first? `/dungeoninfo` opens the Codex with every monster, the boss and all the loot.',
    },
    { type: 'h2', text: 'Room by room' },
    {
      type: 'p',
      text: 'Each room stays locked until every monster in it is dead. Then the next door opens and the action bar tells you so.',
    },
    { type: 'h3', text: 'The monsters' },
    {
      type: 'list',
      items: [
        '**Infected Scientists** throw poison, slowness and weakness potions.',
        '**Uncaged Subjects** are fast and can leave a poison cloud when they die.',
        '**Half-Converted Researchers** hit hard (10 damage) and can leave a strong poison cloud.',
        '**Converted Undead** may burst into **Silver Parasites** when killed.',
        '**Confused Hextechnologists** keep their distance and fire Hex Bolts that slow you down.',
      ],
    },
    {
      type: 'p',
      text: `In room 7 the **Draedon Disciple** (${DUNGEON.discipleHealth.toLocaleString('en-US')} health) guards a portal. Beat it and its helpers, then the whole party gathers at the portal for the trip to the boss chamber. Press the button inside to face Draedon.`,
    },
    { type: 'h2', text: 'Draedon, the boss' },
    {
      type: 'list',
      items: [
        `Draedon has **${DUNGEON.bossHealth.toLocaleString('en-US')} health**. Bring the whole party.`,
        'Up close he sends out a shockwave called Wave of Pain. From range he uses Soul Blast and Sonic Boom.',
        'He calls lab subjects to fight for him.',
        'At 80%, 50%, 25% and 10% health he floats up and rains soul lanterns. Keep moving.',
        'At 50% he calls **Lost Souls**. He still takes damage, and every Lost Soul you kill hits him hard.',
      ],
    },
    { type: 'h2', text: 'Loot and raid chests' },
    {
      type: 'p',
      text: `There are **${DUNGEON.supplyChests} supply chests** hidden in the lab, and every player gets their own loot from each one. Each holds ores, food or supplies plus dungeon materials: mostly Key Fragments, sometimes Cobalt or Mithril Ingots or an Undeciphered Book. You can loot 36 supply chests a day. Monsters drop Infected Flesh.`,
    },
    {
      type: 'p',
      text: `When Draedon falls, you go back to the rewards room for **${DUNGEON.rewardRoomMinutes} minutes**. Its three **Raid Chests** only open with a Chamber Key. Click the matching chest with the key in your inventory. The key is used up, and each player opens one chest per boss kill.`,
    },
    {
      type: 'table',
      caption: 'Raid chests',
      head: ['Raid chest', 'Items', 'What can be inside'],
      rows: [
        ['Diamond', String(CHAMBER_KEYS[0].items), 'Lab Samples, Cobalt, Mithril, Raw Hextech, Silver Coins, common and rare books, a White Scroll'],
        [
          'Emerald',
          String(CHAMBER_KEYS[1].items),
          'Lab Samples, Cobalt, Mithril, Warden Ingots, Raw Hextech, a Gold Coin, rare and legendary books, enchantment books, a White Scroll, a rare Hextech Crystal or Recipe Scroll',
        ],
        [
          'Star',
          String(CHAMBER_KEYS[2].items),
          'The best: Lab Samples, Soulsteel and Warden Ingots, Raw Hextech, Gold Coins, legendary and fabled books, enchantment books, scrolls, Hextech Crystals and the best Recipe Scroll odds',
        ],
      ],
    },
    { type: 'h2', text: 'Getting Chamber Keys' },
    {
      type: 'p',
      text: `Keys come from the Keys tab of the **Dungeon Merchant** at \`/warp dungeon\`: ${CHAMBER_KEYS.map((k) => `a ${k.name.replace(' Chamber Key', '')} key costs **${k.recipe[0].count} Key Fragments**`).join(', ')}. The supply chests of the lab are full of fragments, and The Rootbound Foundry and the monsters of Mossfall Ruins drop them too. \`/dungeontrader\` shows every trade from anywhere.`,
    },
    { type: 'h3', text: 'Which key first?' },
    {
      type: 'p',
      text: `The Diamond key is the quickest to get, and its chest holds ${CHAMBER_KEYS[0].items} items. Save up for the **Star** key when you can: its chest holds ${CHAMBER_KEYS[2].items} items and the best loot. Monsters and chests also drop **Dungeon Coins**: see [Dungeon Merchant and drops](/wiki/dungeon-merchant).`,
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Need to leave a run early? Type `/dungeon` and click **Leave**, or type `/dungeon leave`. Alone you leave at once. In a party the others are asked: you all leave together when everyone agrees, or after 2 minutes anyway.',
    },
  ],
}
