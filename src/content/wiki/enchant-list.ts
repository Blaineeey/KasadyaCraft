import type { ContentBlock, WikiPage } from '@/lib/content'
import { ENCHANT_COUNT, ENCHANT_SECTIONS, type EnchantEntry } from './enchant-list-data'

/*
 * Every custom enchant, grouped by the item it goes on. The data is GENERATED from the live AdvancedEnchantments
 * enchantments.yml (read-only copy 2026-12-30) by scripts/make-enchant-list.py -> ./enchant-list-data.ts. Re-run it after any
 * enchant change. Two enchants have their real rules outside AE and are written by hand in the script:
 * - Thunderlord: Skript thunderlord.sk (3 hits in a row, <= 3 s apart, getting hit does not reset; 25/45/75 %; 5 s cooldown; the strike is
 *   the lightning EFFECT, no damage), live since 2026-12-29.
 * - Sharpness Hook: KasadyaGuard 1.2.2 config sharpness-hook-damage {1:1 .. 9:16} (2026-12-30), dealt as a normal player hit on reel-in.
 * Stacking (same enchant on several armor pieces): sandbox test 2026-12-30 on a copy of the live AE 9.23.1 (/root/ceguide/tstk.js):
 * every piece rolls its own chance (2 pieces = about twice the triggers), the cooldown is shared per player and enchant (one trigger,
 * then all pieces wait), a potion effect from several pieces gives the highest level worn (no adding up).
 */

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

const row = (e: EnchantEntry): string[] => {
  const what = [e.description.replace(/([^.!?])$/, '$1.'), e.effect ? `**${e.when}:** ${e.effect}.` : `**${e.when}.**`, e.notes.length ? `${cap(e.notes.join('; '))}.` : '']
    .filter(Boolean)
    .join(' ')
  return [`**${e.name}** (${e.rarity}, max ${ROMAN[e.max] ?? e.max})`, e.goesOn.join(', '), what, e.chance ?? 'Always', e.cooldown ?? 'None']
}

/** Item type -> the goesOn words that fit it. */
const INDEX: { item: string; fits: string[] }[] = [
  { item: 'Helmet', fits: ['Helmets', 'All armor pieces'] },
  { item: 'Chestplate', fits: ['Chestplates', 'All armor pieces'] },
  { item: 'Leggings', fits: ['Leggings', 'All armor pieces'] },
  { item: 'Boots', fits: ['Boots', 'All armor pieces'] },
  { item: 'Elytra', fits: ['Elytra'] },
  { item: 'Sword', fits: ['Swords'] },
  { item: 'Spear', fits: ['Spears'] },
  { item: 'Axe', fits: ['Axes'] },
  { item: 'Bow', fits: ['Bows'] },
  { item: 'Crossbow', fits: ['Crossbows'] },
  { item: 'Trident', fits: ['Tridents'] },
  { item: 'Pickaxe', fits: ['Pickaxes'] },
  { item: 'Shovel', fits: ['Shovels'] },
  { item: 'Hoe', fits: ['Hoes'] },
  { item: 'Any tool', fits: ['Tools'] },
  { item: 'Fishing rod', fits: ['Fishing rods'] },
  { item: 'Goat horn', fits: ['Goat horns'] },
]
const all = ENCHANT_SECTIONS.flatMap((s) => s.enchants)
const namesFor = (fits: string[]) =>
  all
    .filter((e) => e.goesOn.some((g) => fits.includes(g)))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b))

const sections: ContentBlock[] = ENCHANT_SECTIONS.flatMap((s): ContentBlock[] => [
  { type: 'h2', text: s.title, id: `list-${s.id}` },
  ...(s.blurb ? [{ type: 'p' as const, text: s.blurb }] : []),
  {
    type: 'table',
    caption: `${s.title}: ${s.enchants.length} ${s.enchants.length === 1 ? 'enchant' : 'enchants'}`,
    head: ['Enchant', 'Goes on', 'What it does', 'Chance (per level)', 'Cooldown'],
    rows: s.enchants.map(row),
  },
])

export const enchantList: WikiPage = {
  slug: 'enchant-list',
  title: 'Every custom enchant',
  summary: `All ${ENCHANT_COUNT} custom enchants: what each one does at every level, which items it goes on, its chance, its cooldown and where it works.`,
  icon: 'book',
  category: 'features',
  order: 5.5,
  updated: '2026-12-30',
  keywords: ['enchant list', 'all enchants', 'ce list', 'armor enchants', 'helmet', 'chestplate', 'leggings', 'boots', 'stack', 'stacking', 'cooldown', 'chance', ...all.map((e) => e.name.toLowerCase())],
  related: ['custom-enchants', 'dungeon-items', 'crates'],
  body: [
    {
      type: 'p',
      text: `This is every custom enchant on the server, ${ENCHANT_COUNT} in total, taken straight from the server's settings. How to get books and put them on: [Custom enchants](/wiki/custom-enchants). In the game, \`/ae guide\` shows the same per item and \`/ae info <enchant>\` shows one enchant.`,
    },
    {
      type: 'list',
      items: [
        '**Chance** is how often it triggers, per level: "8 / 13 / 19%" means 8% at level I, 13% at II and 19% at III. "Always" means it is always on (potion effects you get while wearing it) or always happens.',
        '**Cooldown** is how long the enchant waits after it triggered before it can trigger again.',
        '**HP** is health points: 2 HP is one heart.',
        '**Guards** (iron golems, blazes, zombies, creepers that fight for you) do not appear in the delves, and do no damage in the safe parts of spawn.',
        'The **lightning** of Strike, Paralyze, Deranged and Thunderlord is a lightning effect: it looks and sounds like lightning, the damage comes from your hit.',
      ],
    },
    { type: 'h2', text: 'Stacking: the same enchant on more than one piece', id: 'stacking' },
    {
      type: 'p',
      text: 'Enchants that go on **every armor piece** can be on your helmet, chestplate, leggings and boots at the same time. What that does depends on the kind of enchant:',
    },
    {
      type: 'table',
      head: ['Kind of enchant', 'Same enchant on 2 or more pieces'],
      rows: [
        [
          'Always-on effects (Overload, Obsidianshield, Gears, Springs...)',
          '**Does not add up.** You get the highest level you wear: Overload I on two pieces is still Health Boost I, Overload III on one piece is Health Boost III. Take the best piece off and you fall back to the next best.',
        ],
        [
          'Chance enchants that trigger when you are hit (Ward, Dodge, Molten, Poisoned...)',
          '**Each piece rolls its own chance**, so more pieces make it trigger sooner. But the cooldown is **shared**: once it triggers, none of your pieces can trigger that enchant again until the cooldown is over. On 2 pieces you do not get 2 triggers per hit.',
        ],
        ['Different enchants', 'All work at the same time, each with its own chance and cooldown.'],
        ['Different levels of the same enchant', 'Each piece uses its own level for its roll. The shared cooldown still counts for all of them.'],
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Best use of your armor slots: put an always-on effect on **one** piece only, and use the other pieces for different enchants. Doubling a chance enchant only helps if it has no cooldown or a long one you want to hit sooner.',
    },
    { type: 'h2', text: 'Quick list by item', id: 'by-item' },
    {
      type: 'table',
      caption: 'Every enchant that fits each item',
      head: ['Item', 'Enchants'],
      rows: INDEX.map((i) => [i.item, namesFor(i.fits).join(', ') || '-']),
    },
    {
      type: 'p',
      text: 'Maces take no custom enchants. Spears take every sword enchant.',
    },
    ...sections,
  ],
}
