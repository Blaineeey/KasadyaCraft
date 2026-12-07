import type { WikiPage } from '@/lib/content'
import type { ItemKey } from '@/lib/item-icons'
import { DECIPHER, HEXTECH_TAG, LOCKSMITH, LOCKSMITH_TRADES } from './locksmith'

/** The picture of each Undeciphered Book (src/content/item-icons.json). */
const UNDECIPHERED_BOOK: Record<string, ItemKey> = { Common: 'book-common', Rare: 'book-rare', Legendary: 'book-legendary', Fabled: 'book-fabled' }

/*
 * Sources (read-only, 2026-11-25):
 * - plugins/MythicMobs/items/LabOfHorrors/loh_items.yml (16 items, names, lore, tier glyphs, Prevent* options)
 * - plugins/MythicMobs/droptables/LabOfHorrors/loh.yml (loh_diamondchest TotalItems 2, emerald/star TotalItems 3, weights)
 * - plugins/MythicDungeons/loottables/loh_lootchest.yml (supply chests: 1-2 items, weights)
 * - plugins/MythicMobs/mobs/LabOfHorrors/loh.yml (INFECTED_FLESH drop chances)
 * - plugins/DeluxeMenus/gui_menus/DUNGEON/Locksmith.yml ("Keys, Decipher & Trade", 08:58): exact take/give amounts
 *   for the 3 forges (same as the old MythicMobs skills/LabOfHorrors/locksmith.yml), 4 deciphers and 4 trades,
 *   every count checked before anything is taken. Decipher/trade facts live in ./locksmith.ts.
 * - loh_items.yml lore (08:28): Raw Hextech "Trade 8 ... for an Epic Crate Key", Warden Ingot "Trade 4 ... for a
 *   Spawner Crate Key", Hextech Crystal "1 = 2 Spawner Crate Keys, 3 = the [HEXTECH] chat tag", books "Decipher it
 *   at the Locksmith (/locksmith)". Codex.yml LOOT_* lines say the same.
 * Tier glyphs map to site rarity: ꁉ common, ꁊ uncommon, ꁋ rare, ꁌ epic, ꁍ legendary.
 * NOTE: the Codex says Lab Samples are "guaranteed" in raid chests; the droptable gives them weight 1000, not 100%.
 * 2026-12-04: Chamber Keys are no longer forged at the Locksmith (owner 2026-12-03). The Dungeon Merchant trades each key for
 * 64 Key Fragments (MC SERVER/DungeonTrader, KEY_PRICE). The in-game /dungeondrops page says the other Lab materials have no
 * trade at the moment: Infected Flesh, Lab Sample, Cobalt, Mithril and Soulsteel. Mossfall fragments: no daily limit (mossfall.yml).
 * 2026-12-05 KasadyaDelves 1.8.0: The Rootbound Foundry drops Key Fragments, Raw Hextech and Undeciphered Books in its chests, from its
 * monsters and in its vault (loot.yml common_C / uncommon_C / rare_C, mob-drops.C; rewards.yml vault.guaranteed.C KEY_FRAGMENT 8-12).
 */
const loh = { text: 'Lab of Horrors', color: 'dark-gray' } as const

export const dungeonItems: WikiPage = {
  slug: 'dungeon-items',
  title: 'Lab of Horrors items',
  summary: 'Every Lab of Horrors item, what it is for and exactly where it drops, where Chamber Keys come from, and the Locksmith: book deciphering and loot trades.',
  icon: 'gem',
  category: 'dungeon',
  order: 2,
  updated: '2026-12-05',
  keywords: [
    'infected flesh',
    'key fragment',
    'cobalt',
    'mithril',
    'lab sample',
    'raw hextech',
    'warden ingot',
    'soulsteel',
    'hextech crystal',
    'undeciphered book',
    'decipher',
    'enchanted book',
    'hextech tag',
    'trade',
    'chamber key',
    'diamond key',
    'emerald key',
    'star key',
    '/locksmith',
    'loot',
    'drops',
    'drop table',
  ],
  related: ['dungeon', 'dungeon-merchant', 'economy'],
  body: [
    {
      type: 'p',
      text: 'Lab of Horrors items are custom items from our resource pack. You cannot sell them to `/shop`, craft with them, enchant them or put them in an anvil. Everything you loot goes to the **Locksmith** (`/locksmith`): forge Chamber Keys, decipher books into real enchanted books, or trade materials for crate keys.',
    },
    {
      type: 'slots',
      title: 'Lab of Horrors loot',
      label: 'Lab of Horrors items',
      columns: 8,
      items: [
        { label: 'Infected Flesh', item: 'infected-flesh', rarity: 'uncommon', lines: ['Dropped by lab monsters.', 'Merchant: 16 = 1 Bronze Coin.', loh] },
        { label: 'Key Fragment', item: 'key-fragment', rarity: 'uncommon', lines: ['Found in supply chests.', '64 buy a Chamber Key', 'at the Dungeon Merchant.', loh] },
        { label: 'Cobalt Ingot', item: 'cobalt-ingot', rarity: 'common', lines: ['Supply and raid chests.', 'Merchant: 12 = 1 Silver Coin.', loh] },
        { label: 'Mithril Ingot', item: 'mithril-ingot', rarity: 'uncommon', lines: ['Supply and raid chests.', 'Merchant: 4 = 1 Silver Coin.', loh] },
        { label: 'Lab Sample', item: 'lab-sample', rarity: 'uncommon', lines: ['In almost every raid chest.', 'Merchant: 12 = 1 Silver Coin.', loh] },
        { label: 'Soulsteel Ingot', item: 'soulsteel-ingot', rarity: 'rare', lines: ['Star raid chests.', 'Merchant: 8 = 1 Gold Coin.', loh] },
        {
          label: 'Warden Ingot',
          item: 'warden-ingot',
          rarity: 'epic',
          lines: ['Emerald and Star raid chests.', `Trade ${LOCKSMITH.wardenIngotsPerSpawnerKey} at the Locksmith`, 'for a Spawner crate key.', loh],
        },
        {
          label: 'Raw Hextech',
          item: 'raw-hextech',
          rarity: 'legendary',
          lines: ['All raid chests.', `Trade ${LOCKSMITH.rawHextechPerEpicKey} at the Locksmith`, 'for an Epic crate key.', loh],
        },
        {
          label: 'Hextech Crystal',
          item: 'hextech-crystal',
          rarity: 'epic',
          lines: [
            'A magical artifact capable of',
            'harnessing extremely volatile',
            'hextech energy.',
            `Locksmith: 1 = ${LOCKSMITH.spawnerKeysPerCrystal} Spawner crate keys,`,
            `${LOCKSMITH.crystalsForTag} = the ${HEXTECH_TAG} chat tag.`,
            loh,
          ],
        },
        ...DECIPHER.map((d) => ({
          label: `Undeciphered Book (${d.book})`,
          item: UNDECIPHERED_BOOK[d.book],
          rarity: d.rarity,
          lines: ['An ancient tome sealed with', 'a forgotten enchantment.', 'Decipher it at the Locksmith.', loh],
        })),
        { label: 'Diamond Chamber Key', item: 'key-diamond', rarity: 'rare', lines: ['Opens a Diamond raid chest.', 'Consumed on use!', loh] },
        { label: 'Emerald Chamber Key', item: 'key-emerald', rarity: 'epic', lines: ['Opens an Emerald raid chest.', 'Consumed on use!', loh] },
        { label: 'Star Chamber Key', item: 'key-star', rarity: 'legendary', lines: ['Opens a Star raid chest.', 'Consumed on use!', loh] },
      ],
    },
    { type: 'h2', text: 'Materials' },
    {
      type: 'table',
      caption: 'Where each item drops and what it is for',
      head: ['Item', 'Where it drops', 'Used for'],
      rows: [
        ['{{infected-flesh}} Infected Flesh', 'Lab monsters: 10% each, Confused Hextechnologist 50%, Draedon Disciple always 1 to 3. Mossfall Ruins monsters and bosses', 'Sell 16 to the [Dungeon Merchant](/wiki/dungeon-merchant) for 1 Bronze Coin'],
        ['{{key-fragment}} Key Fragment', 'Supply chests, very common, 1 or 2 at a time. Mossfall Ruins monsters (3 to 15% by tier) and bosses, with no daily limit. [The Rootbound Foundry](/wiki/rootbound-foundry): its chests, its monsters and 8 to 12 in its vault', '64 for any Chamber Key at the [Dungeon Merchant](/wiki/dungeon-merchant)'],
        ['{{cobalt-ingot}} Cobalt Ingot', 'Supply chests (uncommon) and every raid chest. Mossfall Ruins tier II and up, and bosses', 'Sell 12 to the Dungeon Merchant for 1 Silver Coin'],
        ['{{mithril-ingot}} Mithril Ingot', 'Supply chests (uncommon) and every raid chest. Mossfall Ruins tier III and up, and bosses', 'Sell 4 to the Dungeon Merchant for 1 Silver Coin'],
        ['{{lab-sample}} Lab Sample', 'Every raid chest, top of the drop table. Mossfall Ruins tier II and up, and bosses', 'Sell 12 to the Dungeon Merchant for 1 Silver Coin'],
        ['{{soulsteel-ingot}} Soulsteel Ingot', 'Star raid chests. Mossfall Ruins tier IV (rare) and bosses', 'Sell 8 to the Dungeon Merchant for 1 Gold Coin'],
        ['{{raw-hextech}} Raw Hextech', 'Every raid chest. Mossfall Ruins bosses (rare). The Rootbound Foundry: uncommon and rare chests, elite troops and wardens', `Trade ${LOCKSMITH.rawHextechPerEpicKey} for 1 Epic crate key`],
        ['{{warden-ingot}} Warden Ingot', 'Emerald and Star raid chests', `Trade ${LOCKSMITH.wardenIngotsPerSpawnerKey} for 1 Spawner crate key`],
        [
          '{{hextech-crystal}} Hextech Crystal',
          'Emerald and Star raid chests (rare)',
          `Trade 1 for ${LOCKSMITH.spawnerKeysPerCrystal} Spawner crate keys, or ${LOCKSMITH.crystalsForTag} for the ${HEXTECH_TAG} chat tag`,
        ],
        [
          '{{book-common}} {{book-rare}} {{book-legendary}} {{book-fabled}} Undeciphered Books',
          'Common and Rare: supply and raid chests. Legendary: Emerald and Star chests. Fabled: Star chests only. The Rootbound Foundry has all four in its chests (Legendary and Fabled in rare rolls), and its monsters drop Common and Rare',
          `Decipher into an enchanted book. A Fabled book also unlocks the ${HEXTECH_TAG} tag`,
        ],
      ],
    },
    { type: 'h2', text: 'Chamber Keys' },
    {
      type: 'p',
      text: 'The **Dungeon Merchant** at `/warp dungeon` trades every Chamber Key for **64 Key Fragments**. `/dungeontrader` shows its trades from anywhere. The Locksmith no longer makes keys.',
    },
    {
      type: 'table',
      caption: 'Dungeon Merchant: Chamber Keys',
      head: ['Key', 'Opens', 'Price'],
      rows: [
        ['{{key-diamond}} Diamond Chamber Key', 'Diamond raid chest (2 items)', '{{key-fragment}} 64 Key Fragments'],
        ['{{key-emerald}} Emerald Chamber Key', 'Emerald raid chest (3 items)', '{{key-fragment}} 64 Key Fragments'],
        ['{{key-star}} Star Chamber Key', 'Star raid chest (3 items)', '{{key-fragment}} 64 Key Fragments'],
      ],
    },
    {
      type: 'list',
      items: [
        'A key is used up when you open a chest with it.',
        'All three cost the same, so the Star key is the best deal: Soulsteel, Fabled books and the best Hextech Crystal odds.',
        'Coins, boss relics and the other merchant trades: [Dungeon Merchant and drops](/wiki/dungeon-merchant).',
      ],
    },
    { type: 'h2', text: 'Decipher and trade' },
    {
      type: 'p',
      text: 'The Locksmith (`/locksmith`, or from the Codex) deciphers books and trades loot for crate keys. It checks first, so nothing is taken unless you get paid. None of it pays money.',
    },
    { type: 'h3', text: 'Decipher a book' },
    {
      type: 'p',
      text: 'Carry an Undeciphered Book and click its rarity. You get a normal enchanted book back, ready for your anvil. One book per click.',
    },
    {
      type: 'table',
      caption: 'What each Undeciphered Book turns into',
      head: ['Book', 'You get one of these'],
      rows: DECIPHER.map((d) => [`{{${UNDECIPHERED_BOOK[d.book]}}} ${d.book}`, d.gives]),
    },
    { type: 'h3', text: 'Trade your loot' },
    {
      type: 'table',
      caption: 'Locksmith trades',
      head: ['You give', 'You get'],
      rows: LOCKSMITH_TRADES,
    },
    {
      type: 'list',
      items: [
        'Open your crate keys at `/warp crates`. See [Crates and keys](/wiki/crates) for what is inside.',
        `Once you own the ${HEXTECH_TAG} tag, its button shows a tick. Trade spare crystals for Spawner keys instead.`,
      ],
    },
    {
      type: 'callout',
      tone: 'lore',
      text: `The **${HEXTECH_TAG}** tag is dungeon-only. Money cannot buy it. Trade ${LOCKSMITH.crystalsForTag} Hextech Crystals or decipher your first Fabled book, then wear it from \`/tags\`.`,
    },
    { type: 'h2', text: 'Drop tables' },
    {
      type: 'p',
      text: 'Each chest picks a fixed number of items from its table. The higher the weight, the more likely that item is. Compare weights inside one table: in the Diamond chest a Lab Sample (1,000) is about 60 times more likely than a Rare book (16).',
    },
    { type: 'h3', text: 'Supply chests (1 or 2 of these, plus 2 or 3 stacks of ores, food or supplies)' },
    {
      type: 'table',
      head: ['Item', 'Amount', 'Weight'],
      rows: [
        ['{{key-fragment}} Key Fragment', '1 to 2', '1,000'],
        ['{{cobalt-ingot}} Cobalt Ingot', '1 to 2', '64'],
        ['{{mithril-ingot}} Mithril Ingot', '1', '32'],
        ['{{book-common}} Undeciphered Book (Common)', '1', '10'],
        ['{{book-rare}} Undeciphered Book (Rare)', '1', '10'],
      ],
    },
    { type: 'h3', text: 'Diamond raid chest (2 items)' },
    {
      type: 'table',
      head: ['Item', 'Amount', 'Weight'],
      rows: [
        ['{{lab-sample}} Lab Sample', '2 to 4', '1,000'],
        ['{{cobalt-ingot}} Cobalt Ingot', '2 to 5', '512'],
        ['{{mithril-ingot}} Mithril Ingot', '2 to 4', '256'],
        ['{{raw-hextech}} Raw Hextech', '1 to 4', '256'],
        ['{{book-common}} Undeciphered Book (Common)', '1', '32'],
        ['{{book-rare}} Undeciphered Book (Rare)', '1', '16'],
      ],
    },
    { type: 'h3', text: 'Emerald raid chest (3 items)' },
    {
      type: 'table',
      head: ['Item', 'Amount', 'Weight'],
      rows: [
        ['{{lab-sample}} Lab Sample', '3 to 5', '1,000'],
        ['{{cobalt-ingot}} Cobalt Ingot', '2 to 5', '512'],
        ['{{raw-hextech}} Raw Hextech', '2 to 4', '512'],
        ['{{mithril-ingot}} Mithril Ingot', '2 to 5', '256'],
        ['{{warden-ingot}} Warden Ingot', '2 to 3', '128'],
        ['{{book-common}} Undeciphered Book (Common)', '1', '64'],
        ['{{book-rare}} Undeciphered Book (Rare)', '1', '32'],
        ['{{book-legendary}} Undeciphered Book (Legendary)', '1', '16'],
        ['{{hextech-crystal}} Hextech Crystal', '1', '16'],
      ],
    },
    { type: 'h3', text: 'Star raid chest (3 items)' },
    {
      type: 'table',
      head: ['Item', 'Amount', 'Weight'],
      rows: [
        ['{{lab-sample}} Lab Sample', '4 to 8', '1,000'],
        ['{{raw-hextech}} Raw Hextech', '2 to 5', '512'],
        ['{{cobalt-ingot}} Cobalt Ingot', '3 to 6', '256'],
        ['{{mithril-ingot}} Mithril Ingot', '3 to 5', '256'],
        ['{{soulsteel-ingot}} Soulsteel Ingot', '2 to 4', '256'],
        ['{{warden-ingot}} Warden Ingot', '2 to 4', '128'],
        ['{{hextech-crystal}} Hextech Crystal', '1', '64'],
        ['{{book-common}} Undeciphered Book (Common)', '1', '64'],
        ['{{book-rare}} Undeciphered Book (Rare)', '1', '32'],
        ['{{book-legendary}} Undeciphered Book (Legendary)', '1', '16'],
        ['{{book-fabled}} Undeciphered Book (Fabled)', '1', '4'],
      ],
    },
  ],
}
