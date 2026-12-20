import type { WikiPage } from '@/lib/content'

/*
 * Sources (read-only, 2026-11-27):
 * - plugins/AdvancedEnchantments/menus/enchanter.yml: book prices exp:400 / 800 / 2500 / 5000 / 25000 / 40000 (XP points)
 * - plugins/AdvancedEnchantments/config.yml: slots max 9, max-increase-of-slots 13, grindstones-remove-custom-enchants true,
 *   open-enchanter-by-right-clicking-enchantment-table false; the enchanting table gives no custom enchants (turned off on request)
 * - DeluxeMenus ENCHANTS/CustomEnchants.yml (/ae, /enchants): player buttons Enchanter, Tinkerer, Alchemist, Enchant Guide,
 *   /ae info, Build Ideas, /apply, /withdrawsouls, /ae about; GKits are preview only
 *   (Build Ideas). ENCHANTS/guide/*.yml: enchants per item type.
 * - 2026-12-07 (owner: "allow ae plugin effects in /warp pvp"): WorldGuard region "arena" in world spawn now has
 *   lightning, mob-spawning and mob-damage ALLOW, and spawn has doMobSpawning false (no natural mobs). Elsewhere at spawn
 *   (region "spawn", also the duel arena in spawn2, checked 2026-12-20) lightning, mob-spawning and mob-damage stay denied. KasadyaDelves refuses entities
 *   it did not spawn (AE guards) in the delves and caps Strength at I (delves.ts).
 * - 2026-12-10: KasadyaEnchant 1.0.0 (/usebook, "Use your books" in /ce and /ae; using a book in the hand opens it on Bedrock),
 *   live with the next survival restart (/root/enchant/golive-enchant.sh).
 * - 2026-12-10: KasadyaEnchant 1.1.0: Bedrock menus for the Tinkerer and the Alchemist (their chests misfire on phones); /ae and
 *   /ce with words (aegui.sk: guide, list, info, builds, use, tinkerer ...), /ae info open for players; /enchanter: left click
 *   buys, right click lists the enchants.
 * - 2026-12-17 02:07 PH (survival restart): KasadyaEnchant 1.4.0 bulk buy: /usebook bulk, /ce bulk, "Buy in bulk" (bookshelf) in
 *   /enchanter; tier -> Buy 1 / 5 / 10 / 25 / All you can afford (XP / price, capped by inventory room; unopened books stack to 64)
 *   -> confirm. Same price per book (enchanter.yml), the same unopened books as a single buy.
 */
const ae = { text: 'Custom Enchants', color: 'dark-gray' } as const

export const ENCHANTER_PRICES = [
  { rarity: 'Simple', xp: 400, tier: 'common' },
  { rarity: 'Unique', xp: 800, tier: 'uncommon' },
  { rarity: 'Elite', xp: 2500, tier: 'rare' },
  { rarity: 'Ultimate', xp: 5000, tier: 'epic' },
  { rarity: 'Legendary', xp: 25000, tier: 'legendary' },
  { rarity: 'Fabled', xp: 40000, tier: 'legendary' },
] as const

export const customEnchants: WikiPage = {
  slug: 'custom-enchants',
  title: 'Custom enchants',
  summary: 'Extra enchants for your gear, from Simple up to Fabled. Buy books with XP at /enchanter, drop them onto your items (or use /usebook on a phone), and use the Enchant Guide in /ae to see what goes on each item.',
  icon: 'enchant',
  category: 'features',
  order: 5,
  updated: '2026-12-10',
  keywords: [
    '/ae',
    '/enchants',
    '/enchanter',
    '/e',
    '/ce',
    '/tinkerer',
    '/alchemist',
    '/usebook',
    'bedrock',
    'mobile',
    'phone',
    '/apply',
    '/withdrawsouls',
    'custom enchants',
    'advancedenchantments',
    'enchant book',
    'magic dust',
    'white scroll',
    'black scroll',
    'slot increaser',
    'fabled',
    'legendary',
  ],
  related: ['dungeon-items', 'economy', 'commands'],
  body: [
    {
      type: 'p',
      text: 'Custom enchants add new powers on top of the normal ones. `/ae` (or `/enchants`) opens a menu with everything: the Enchanter, the Tinkerer, the Alchemist, the **Enchant Guide** (pick an item and see every enchant that works on it, what it does, its rarity and max level) and **Build Ideas** (gear sets with custom enchants to copy).',
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'The enchanting table and anvil only give normal enchants. Custom enchants come from books.',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Every enchant, explained',
      text: 'The [Enchant list](/wiki/enchant-list) shows all custom enchants with what they do, their max level and what they go on. Handy on Bedrock and mobile, where you cannot right-click a book.',
    },
    { type: 'h2', text: 'Rarities and the Enchanter' },
    {
      type: 'p',
      text: '`/enchanter` (or `/e`, `/ce`) sells a book with a random enchant of the rarity you pick. You pay with **XP points** (experience points, not levels). Right-click the book to open it and see what you got.',
    },
    {
      type: 'p',
      text: '**Buy in bulk:** tap **Buy in bulk** in `/ce` (or type `/ce bulk`), pick a rarity, then buy 1, 5, 10, 25 or **all you can afford** with your XP. Each book costs the same as buying it on its own, and unopened books stack.',
    },
    {
      type: 'slots',
      label: 'Enchanter books',
      columns: 6,
      items: ENCHANTER_PRICES.map((p) => ({
        label: `${p.rarity} book`,
        item: 'enchanter-book' as const,
        rarity: p.tier,
        lines: [{ text: `${p.xp.toLocaleString('en-US')} XP points`, color: 'aqua' as const }, 'A random enchant of this rarity.', ae],
      })),
    },
    {
      type: 'table',
      caption: 'Enchanter prices',
      head: ['Rarity', 'Price'],
      rows: ENCHANTER_PRICES.map((p) => [p.rarity, `${p.xp.toLocaleString('en-US')} XP points`]),
    },
    { type: 'h2', text: 'Putting an enchant on' },
    {
      type: 'steps',
      items: [
        { title: 'Open the book', text: 'Right-click it. It shows the enchant, its **success** chance and its **destroy** chance.' },
        { title: 'Drop it onto your item', text: 'In your inventory, pick up the book and drop it onto the item. On a phone or console use `/usebook` instead. Books do not work in an anvil.' },
        { title: 'Success or not', text: 'On success the enchant goes on. On a fail the destroy chance decides whether your item breaks. A White Scroll on the item stops that.' },
      ],
    },
    {
      type: 'p',
      text: 'An item holds up to **9 custom enchants**, or **13** with Slot Increasers and Orbs. A grindstone takes custom enchants off again and gives back a little XP.',
    },
    { type: 'h2', text: 'On a phone or console' },
    {
      type: 'p',
      text: 'Bedrock players can do everything by tapping. Type `/usebook`, or tap **Use your books** in `/ce` or `/ae`. Using a book in your hand opens the menu too.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Pick a book', text: 'The list shows every book, scroll and dust you carry, with the success chance. Pick an unopened book to open it.' },
        { title: 'Pick an item', text: 'Only items the book fits are listed, the armor you wear included.' },
        { title: 'Confirm', text: 'You see the chance one more time, then the enchant goes on.' },
      ],
    },
    {
      type: 'p',
      text: 'The Tinkerer and the Alchemist have tap menus too: pick what you trade or combine, see what you get and what it costs, and confirm. Java players can use `/usebook` as well.',
    },
    { type: 'h2', text: 'Scrolls and dust' },
    {
      type: 'slots',
      label: 'Scrolls and dust',
      columns: 4,
      items: [
        { label: 'Magic Dust', item: 'magic-dust', rarity: 'uncommon', lines: ['Drop onto a book:', 'more success chance.', ae] },
        { label: 'White Scroll', item: 'white-scroll', rarity: 'rare', lines: ['Drop onto an item:', 'it cannot break on a failed book.', ae] },
        { label: 'Black Scroll', item: 'black-scroll', rarity: 'rare', lines: ['Drop onto an item:', 'takes an enchant off.', ae] },
        { label: 'Slot Increaser', item: 'slot-increaser', rarity: 'epic', lines: ['More enchant slots', 'on an item (up to 13).', ae] },
      ],
    },
    {
      type: 'table',
      head: ['Item', 'What it does'],
      rows: [
        ['{{magic-dust}} Magic Dust', 'More success chance on a book.'],
        ['{{white-scroll}} White Scroll', 'The item cannot break if a book fails.'],
        ['{{holy-white-scroll}} Holy White Scroll', 'You keep the item when you die.'],
        ['{{black-scroll}} Black Scroll', 'Takes an enchant off an item.'],
        ['{{randomization-scroll}} Randomization Scroll', 'Rolls new success and destroy chances for a book.'],
        ['{{slot-increaser}} Slot Increaser, Orbs', 'More enchant slots on an item.'],
        ['{{transmog-scroll}} Transmog Scroll', 'Sorts the enchants on an item.'],
        ['{{item-nametag}} Item NameTag', 'Renames an enchanted item.'],
      ],
    },
    { type: 'p', text: 'Drop scrolls and dust onto the book or the item, the same way as a book, or use `/usebook`.' },
    { type: 'h2', text: 'Where they work' },
    {
      type: 'p',
      text: 'Your enchants work wherever you can fight. At spawn that is the PvP field (`/warp pvp`): lightning strikes and guards that fight for you work there too. In the safe zones of spawn and in the duel arena there is no lightning, and guards do no damage. In the delves, guards do not appear and Strength is capped at Strength I. Kill Aura only kills mobs with 100 health or less, so bosses and the big dungeon mobs never die from it in one hit. Snap (fishing rods) pulls a player you hooked towards you when you reel in. It works only on players, and only where PvP is on.',
    },
    { type: 'h2', text: 'Tinkerer and Alchemist' },
    {
      type: 'list',
      items: [
        '`/tinkerer`: trade enchant books you do not need for Secret Dust (open it, it may hold Magic Dust), and enchanted gear for an XP bottle. The gear is gone then.',
        '`/alchemist`: two books of the same enchant and level make one book a level higher. Two Magic Dusts of the same rarity make one with a better bonus.',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Where else books come from',
      text: 'Undeciphered Books from the [Lab of Horrors](/wiki/dungeon-items) turn into enchanted books at `/locksmith`.',
    },
    { type: 'h2', text: 'Commands' },
    {
      type: 'commands',
      items: [
        { command: '/ae', description: 'The custom enchants menu (also `/enchants`).' },
        { command: '/ae guide', description: 'The Enchant Guide: every enchant per item.' },
        { command: '/ae info <enchantment>', description: 'What one enchant does, its levels and which items it goes on.' },
        { command: '/enchanter', description: 'Buy enchant books with XP (also `/e`, `/ce`). Left-click a book to buy, right-click to see what it can hold.' },
        { command: '/ce bulk', description: 'Buy many books of one rarity at once: 1, 5, 10, 25 or all your XP pays for.' },
        { command: '/usebook', description: 'Put a book, scroll or dust on an item by tapping.' },
        { command: '/tinkerer', description: 'Trade books for dust, enchanted gear for XP.' },
        { command: '/alchemist', description: 'Combine books and dust.' },
        { command: '/apply', description: 'Puts the effects of your armour set back on.' },
        { command: '/withdrawsouls', description: 'Takes souls off the weapon in your hand (Soul Tracker).' },
      ],
    },
  ],
}
