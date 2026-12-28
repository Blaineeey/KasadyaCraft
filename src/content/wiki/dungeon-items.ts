import type { WikiPage } from '@/lib/content'
import type { ItemKey } from '@/lib/item-icons'
import { mapItems, mapRaidChests, mapRecipes, mapArmor } from '@/content/item-map'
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
 * 2026-12-28 dungeon loot rework (Desktop/MC SERVER/ItemRework/tools/concept.py, the item map src/content/item-map.ts): Chamber Keys
 * 24 / 40 / 64 Key Fragments, the Star chest 4 picks; new raid chest tables (mapRaidChests, chance a chest) with Gold and Silver Coins,
 * enchantment books, scrolls and a Recipe Scroll roll (Hexara, Blightmaw or the Hexbound Armor Pattern); Hextech Crystal 1 at 3% (Emerald)
 * and 1-2 at 7.8% (Star); supply chests add a FishTrak Creator (1%). The Lab materials are recipe ingredients now (Lab weapons, Hexbound).
 */
const loh = { text: 'Lab of Horrors', color: 'dark-gray' } as const

/** Recipes and armor sets of the Lab that use an item: "Hexara, Blightmaw". */
const labRecipesUsing = (key: string) =>
  [...mapRecipes, ...mapArmor]
    .filter((r) => r.src === 'lab' && r.ingredients.some((i) => i.item === key))
    .map((r) => ('pieces' in r ? `${r.name} armor` : r.name))
    .join(', ')

/** The Recipe Scrolls of the raid chests' scroll roll. */
const LAB_SCROLLS = mapItems.filter((i) => i.kind === 'scroll' && i.from.some((f) => f.src === 'lab'))

/** One raid chest as a table: each line rolls on its own, chance a chest. */
const raidChestRows = (id: string): string[][] =>
  (mapRaidChests.find((c) => c.id === id)?.lines ?? []).map((l) => {
    const name = l.item
      ? `{{${l.item}}} ${mapItems.find((i) => i.key === l.item)?.name ?? l.item}`
      : `${LAB_SCROLLS.map((i) => `{{${i.key}}}`).join(' ')} A Recipe Scroll or Armor Pattern (${LAB_SCROLLS.map((i) => i.name.replace(/^.*: /, '')).join(', ')})`
    return [name, l.n.replace('-', ' to '), `${l.pct}%`]
  })

export const dungeonItems: WikiPage = {
  slug: 'dungeon-items',
  title: 'Lab of Horrors items',
  summary:
    'Every Lab of Horrors item, what it is for and exactly where it drops, the Chamber Keys and the raid chests, and the Locksmith: book deciphering and loot trades.',
  icon: 'gem',
  category: 'dungeon',
  order: 2,
  updated: '2026-12-28',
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
    'recipe scroll',
    'hexara',
    'blightmaw',
    'hexbound',
    'fishtrak',
  ],
  related: ['dungeon', 'dungeon-merchant', 'economy'],
  body: [
    {
      type: 'p',
      text: 'Lab of Horrors items are custom items from our resource pack. You cannot sell them to `/shop`, enchant them or put them in an anvil. Take them to the [Dungeon Merchant](/wiki/dungeon-merchant): its tabs craft the Lab weapons and the Hexbound armor from these materials, buy Chamber Keys with Key Fragments and sell spare materials for coins. The **Locksmith** (`/locksmith`, or its tab at the merchant) deciphers books into real enchanted books and trades loot for crate keys.',
    },
    {
      type: 'slots',
      title: 'Lab of Horrors loot',
      label: 'Lab of Horrors items',
      columns: 8,
      items: [
        { label: 'Infected Flesh', item: 'infected-flesh', rarity: 'uncommon', lines: ['Dropped by lab monsters.', 'Merchant: 16 = 1 Bronze Coin.', loh] },
        {
          label: 'Key Fragment',
          item: 'key-fragment',
          rarity: 'uncommon',
          lines: ['Found in supply chests.', '24 to 64 buy a Chamber Key', 'at the Dungeon Merchant.', loh],
        },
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
        [
          '{{infected-flesh}} Infected Flesh',
          'Lab monsters: 10% each, Confused Hextechnologist 50%, Draedon Disciple always 1 to 3. Mossfall Ruins monsters and bosses',
          `Crafting the ${labRecipesUsing('rw-infected-flesh')}. Sell 16 to the [Dungeon Merchant](/wiki/dungeon-merchant) for 1 Bronze Coin`,
        ],
        [
          '{{key-fragment}} Key Fragment',
          'Supply chests, very common, 1 or 2 at a time. Mossfall Ruins monsters (3 to 15% by tier) and bosses, with no daily limit. [The Rootbound Foundry](/wiki/rootbound-foundry): its chests, its monsters and 8 to 12 in its vault',
          `A Chamber Key at the [Dungeon Merchant](/wiki/dungeon-merchant): ${mapRaidChests.map((c) => `${c.name} ${c.fragments}`).join(', ')}`,
        ],
        [
          '{{cobalt-ingot}} Cobalt Ingot',
          'Supply chests (uncommon), Diamond and Emerald raid chests. Mossfall Ruins tier II and up, and bosses',
          `Crafting the ${labRecipesUsing('rw-cobalt-ingot')}. Sell 12 to the Dungeon Merchant for 1 Silver Coin`,
        ],
        [
          '{{mithril-ingot}} Mithril Ingot',
          'Supply chests (uncommon), Diamond and Emerald raid chests. Mossfall Ruins tier III and up, and bosses',
          `Crafting the ${labRecipesUsing('rw-mithril-ingot')}. Sell 4 to the Dungeon Merchant for 1 Silver Coin`,
        ],
        [
          '{{lab-sample}} Lab Sample',
          'Every raid chest, its most common item. Mossfall Ruins tier II and up, and bosses',
          `Crafting the ${labRecipesUsing('rw-lab-sample')}. Sell 12 to the Dungeon Merchant for 1 Silver Coin`,
        ],
        [
          '{{soulsteel-ingot}} Soulsteel Ingot',
          'Star raid chests. Mossfall Ruins tier IV (rare) and bosses',
          `Crafting the ${labRecipesUsing('rw-soulsteel-ingot')}. Sell 8 to the Dungeon Merchant for 1 Gold Coin`,
        ],
        [
          '{{raw-hextech}} Raw Hextech',
          'Every raid chest. Mossfall Ruins bosses (rare). The Rootbound Foundry: uncommon and rare chests, elite troops and wardens',
          `Crafting the ${labRecipesUsing('rw-raw-hextech')}. Trade ${LOCKSMITH.rawHextechPerEpicKey} for 1 Epic crate key`,
        ],
        [
          '{{warden-ingot}} Warden Ingot',
          'Emerald and Star raid chests',
          `Crafting the ${labRecipesUsing('rw-warden-ingot')}. Trade ${LOCKSMITH.wardenIngotsPerSpawnerKey} for 1 Spawner crate key`,
        ],
        [
          '{{hextech-crystal}} Hextech Crystal',
          'Emerald raid chests (1, 3% a chest) and Star raid chests (1 or 2, 7.8% a chest)',
          `Crafting the ${labRecipesUsing('rw-hextech-crystal')}. Trade 1 for ${LOCKSMITH.spawnerKeysPerCrystal} Spawner crate keys, or ${LOCKSMITH.crystalsForTag} for the ${HEXTECH_TAG} chat tag`,
        ],
        [
          '{{book-common}} {{book-rare}} {{book-legendary}} {{book-fabled}} Undeciphered Books',
          'Common: supply chests and Diamond raid chests. Rare: supply chests, Diamond and Emerald raid chests. Legendary: Emerald and Star raid chests. Fabled: Star raid chests only. The Rootbound Foundry has all four in its chests (Legendary and Fabled in rare rolls), and its monsters drop Common and Rare',
          `Decipher into an enchanted book. A Fabled book also unlocks the ${HEXTECH_TAG} tag`,
        ],
      ],
    },
    { type: 'h2', text: 'Chamber Keys' },
    {
      type: 'p',
      text: 'The Keys tab of the **Dungeon Merchant** at `/warp dungeon` trades Key Fragments for Chamber Keys. `/dungeontrader` shows its trades from anywhere. The Locksmith no longer makes keys.',
    },
    {
      type: 'table',
      caption: 'Dungeon Merchant: Chamber Keys',
      head: ['Key', 'Opens', 'Price'],
      rows: mapRaidChests.map((c) => [
        `{{${c.key}}} ${c.name} Chamber Key`,
        `${c.name} raid chest (${c.picks} items)`,
        `{{key-fragment}} ${c.fragments} Key Fragments`,
      ]),
    },
    {
      type: 'list',
      items: [
        'A key is used up when you open a chest with it.',
        'Every chest has its own loot, and the dearer the key, the better the chest. The Star chest gives the most items and the best loot: Soulsteel, Fabled books, the best Hextech Crystal and Recipe Scroll odds.',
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
      text: 'A supply chest picks 1 or 2 items from its table: the higher the weight, the more likely that item is. A raid chest gives you its number of items, and the tables show the chance that each item is in the chest.',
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
      caption: 'On top, a supply chest holds a FishTrak Creator 1% of the time.',
    },
    ...mapRaidChests.flatMap((c) => [
      { type: 'h3' as const, text: `${c.name} raid chest (${c.picks} items)` },
      { type: 'table' as const, head: ['Item', 'Amount', 'Chance a chest'], rows: raidChestRows(c.id) },
    ]),
  ],
}
