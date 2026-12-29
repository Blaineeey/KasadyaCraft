import type { WikiPage } from '@/lib/content'
import { HEXTECH_TAG, LOCKSMITH } from './locksmith'

/*
 * Sources (read-only, 2026-11-27):
 * - plugins/AlonsoTags/tags.yml: 14 tags. 13 with Permission none, Price 10000 / 30000 / 100000 (Vault money):
 *   blaze, dusk, ocean, dawn, ember 10000; venom, frostbite, shadow, phantom 30000; inferno, galaxy, eclipse, void 100000.
 *   Plus `hextech` (Permission kasadya.tag.hextech, Price 0 = not for sale), unlocked only at the Lab of Horrors
 *   Locksmith (3 Hextech Crystals, or deciphering a Fabled book). See ./locksmith.ts. The tags are picture tags
 *   (resource pack glyphs), shown by TAB in the tab list and above the head, and in chat.
 * - 2026-12-06 one menu each (MC SERVER tmp cosm_gen.py): DeluxeMenus CHATCOLOR/Minecraft.yml opens with /colors, /color,
 *   /chatcolor, /namecolor: 16 colours, 250 or 500 PlayerPoints each (white too), unlock + pick in the same menu, for messages
 *   or for the name (Editing button), Reset button. Buying gives chatcolor.color.<code>; LPC Pro's /color chat|name only takes
 *   owned colours (Skript colorguard.sk), LPC Pro's own colour menu is closed off.
 * - DeluxeMenus COSMETICS/Glow.yml opens with /glow, /glowshop, /fancyglow: 16 colours 500 or 750 points, Flashing 2000,
 *   Rainbow 3000; unlock, pick, click again or Turn Glow Off to stop. FancyGlow's own menu is off (Open_Glow_Menu false).
 * Tag names are written in plain caps here.
 * - 2026-12-29 (owner: "I saw new tags make their custom tags too"): the earned tags fastest_rootbound / fastest_lab / fastest_tower
 *   (KasadyaDelves weekly top 3, until Monday), collector_pets / collector (KasadyaJourney /collection) became picture tags like
 *   worldboss_slayer (Nexo glyphs EC33-EC37, /root/ranks1229). fastest_gloomhold (EC32) is retired with Gloomhold Keep: not listed.
 */
const tag = (name: string, price: string, rarity: 'uncommon' | 'rare' | 'legendary') => ({
  label: `[${name}] tag`,
  icon: 'tag' as const,
  rarity,
  lines: [{ text: price, color: 'gold' as const }, 'Chat tag. Cosmetic only.'],
})

/** The one tag money cannot buy. */
const hextechTag = {
  label: `${HEXTECH_TAG} tag`,
  icon: 'tag' as const,
  rarity: 'epic' as const,
  lines: [
    { text: 'Dungeon only', color: 'aqua' as const },
    `${LOCKSMITH.crystalsForTag} Hextech Crystals or a`,
    'Fabled book at the Locksmith.',
    'Chat tag. Cosmetic only.',
  ],
}

export const tags: WikiPage = {
  slug: 'tags',
  title: 'Chat tags and cosmetics',
  summary: `13 picture tags you buy once with in-game money in /tags, 1 dungeon-only ${HEXTECH_TAG} tag, and chat colours and glow for points.`,
  icon: 'tag',
  category: 'features',
  order: 2,
  updated: '2026-12-29',
  keywords: [
    '/tags',
    'tag',
    'tags',
    'cosmetic',
    'cosmetics',
    'prefix',
    'alonsotags',
    'hextech',
    'chat colour',
    'chat color',
    '/chatcolor',
    '/colors',
    'name colour',
    'glow',
    '/glow',
    '/fancyglow',
    '/color',
    '/glowshop',
    'world boss slayer',
    'root runner',
    'lab runner',
    'tower climber',
    'collector',
    'pet collector',
  ],
  related: ['economy', 'rewards', 'afk-pool', 'dungeon-items'],
  body: [
    {
      type: 'p',
      text: `A tag is a small picture next to your name, in chat, in the tab list and above your head. There are 13 tags for money and 1 dungeon-only ${HEXTECH_TAG} tag. You buy a money tag once with **in-game money**, not Tokens, in \`/tags\`, then choose which one to wear. Tags are cosmetic only: no stats, no perks.`,
    },
    {
      type: 'slots',
      title: 'Tags',
      label: 'All chat tags',
      columns: 5,
      items: [
        tag('BLAZE', '$10,000', 'uncommon'),
        tag('DUSK', '$10,000', 'uncommon'),
        tag('OCEAN', '$10,000', 'uncommon'),
        tag('DAWN', '$10,000', 'uncommon'),
        tag('EMBER', '$10,000', 'uncommon'),
        tag('VENOM', '$30,000', 'rare'),
        tag('FROSTBITE', '$30,000', 'rare'),
        tag('SHADOW', '$30,000', 'rare'),
        tag('PHANTOM', '$30,000', 'rare'),
        tag('INFERNO', '$100,000', 'legendary'),
        tag('GALAXY', '$100,000', 'legendary'),
        tag('ECLIPSE', '$100,000', 'legendary'),
        tag('VOID', '$100,000', 'legendary'),
        hextechTag,
      ],
    },
    {
      type: 'table',
      caption: 'Tag prices',
      head: ['Price', 'Tags'],
      rows: [
        ['$10,000', '[BLAZE], [DUSK], [OCEAN], [DAWN], [EMBER]'],
        ['$30,000', '[VENOM], [FROSTBITE], [SHADOW], [PHANTOM]'],
        ['$100,000', '[INFERNO], [GALAXY], [ECLIPSE], [VOID]'],
        ['Not for sale', `${HEXTECH_TAG}: dungeon only, see below`],
      ],
    },
    {
      type: 'steps',
      items: [
        { title: 'Save up', text: 'Tags cost in-game money. See [Money and the shop](/wiki/economy) for ways to earn.' },
        { title: 'Open the menu', text: 'Type the command, or go through `/cosmetics` and pick Tags.', command: '/tags' },
        { title: 'Buy and wear', text: 'Click a tag to buy it. Once you own it, select it to wear it. Swap any time.' },
      ],
    },
    {
      type: 'p',
      text: 'Tags are a money sink on purpose. Money spent on them leaves the economy, which keeps prices healthy for everyone.',
    },
    { type: 'h2', text: `The ${HEXTECH_TAG} tag` },
    {
      type: 'p',
      text: `This one you earn in the [Lab of Horrors](/wiki/dungeon). Trade ${LOCKSMITH.crystalsForTag} Hextech Crystals at \`/locksmith\`, or decipher a Fabled book there. It shows up in \`/tags\` straight away, ready to wear. Money cannot buy it. Details on [Lab of Horrors items](/wiki/dungeon-items).`,
    },
    { type: 'h2', text: 'Earned tags' },
    {
      type: 'p',
      text: 'These tags cannot be bought either. You earn them, and they show as pictures like the others. Once you have one, pick it in `/tags`.',
    },
    {
      type: 'table',
      caption: 'Earned tags',
      head: ['Tag', 'How to get it'],
      rows: [
        ['[WORLD BOSS SLAYER]', 'The most damage on the last [World Boss](/wiki/world-boss). Yours until the next fight starts.'],
        ['[ROOT RUNNER]', 'One of the 3 fastest [Rootbound Foundry](/wiki/rootbound-foundry) (Hard) clears of the week. Yours until the next Monday.'],
        ['[LAB RUNNER]', 'One of the 3 fastest [Lab of Horrors](/wiki/dungeon) clears of the week. Yours until the next Monday.'],
        ['[TOWER CLIMBER]', 'One of the 3 highest [Endless Tower](/wiki/endless-tower) floors of the week. Yours until the next Monday.'],
        ['[PET COLLECTOR]', 'Hatch every pet in your collection log (`/collection`).'],
        ['[COLLECTOR]', 'Complete the whole collection log (`/collection`).'],
      ],
    },
    { type: 'h2', text: 'Chat colours' },
    {
      type: 'p',
      text: 'Write in red, gold, aqua and more. Everything happens in one menu: type `/colors` (or open `/cosmetics` and pick Chat Colors, or the Point Shop). Unlock a colour with points: the darker colours (dark red, dark green, dark aqua, dark blue, purple, white, gray, dark gray, black) cost **✪250 points**, the bright ones (red, gold, yellow, green, aqua, blue, pink) **✪500 points**. A colour is yours for good, and you start writing in it right away. Click any colour you own to switch. The Editing button switches between your **message** colour and your **name** colour, and Reset puts both back to normal.',
    },
    { type: 'h2', text: 'Glow' },
    {
      type: 'p',
      text: 'A coloured glow outline around your character. Type `/glow` (or open `/cosmetics`, Glow, or the Point Shop): the same menu unlocks a glow with points and turns it on. Dark colours cost **✪500 points**, bright ones **✪750**, the Flashing glow **✪2,000** and the Rainbow glow **✪3,000**. Click a glow you own to use it, click it again (or Turn Glow Off) to stop. Flashing and Rainbow work on top of a colour.',
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Need points for chat colours and glow? The [AFK pool](/wiki/afk-pool) gives 10 every 20 minutes, every [chat game](/wiki/chat-games) win gives 5, weekly `/rewards` give 50 and Lab of Horrors clears pay up to 60.',
    },
  ],
}
