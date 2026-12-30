import type { WikiPage } from '@/lib/content'

/*
 * Sources (2026-12-30, the release that opens crops to everyone):
 * - KasadyaCrops 1.1.0 (Desktop/MC SERVER/KasadyaCrops, config.yml): /cropshop (aliases /crops, /cshop), /sellcrops = a menu
 *   (click a crop = sell all of that crop, every star; Sell All = every crop; seeds, pots and cans are never bought back);
 *   seeds $10 / $15 / $20, harvest 1/2/3 stars $2/4/8, $3/6/12, $4/8/16; Crop Pot $25 (shift-click 16), Watering Can $150;
 *   shift-left-click a seed = 16. The CROPS button in /shop opens /cropshop.
 * - CustomCrops 3.6.59 (own build of the official GPL source) set up by crops/gen_cc.py: PlotWorld only (whitelist), no seasons,
 *   no withering, no scarecrows/greenhouses/sprinklers/fertilizers; grows while the pot has water (water-more-than 0); pot holds 5,
 *   a water bucket adds 3 (bucket back), rain and water nearby fill pots; Watering Can holds 8, refill at water, waters 3 pots in a
 *   row; fully grown + right-click with an empty hand = harvest + replant; breaking a ripe crop drops 1-3 harvests (quality-crops,
 *   ~85% 1 star, 10% 2, 5% 3) + 50% seeds, breaking an unripe one drops the seed; bone meal 60% +1 point, 20% +2 (2 points per stage).
 *   Stages: 3 cabbage/lettuce/moolis/strawberry, 4 corn/grape/pineapple/tomato, 5 banana/lemon/orange/pomegranate.
 * - Harvests are food (Nexo food component nutrition 3, saturation 3.6, crops/gen_nexo.py).
 * - Dawg The Farmer: Citizens NPC 61 at spawn, DeluxeMenus CROPS/Farmer.yml (Crop Shop / Sell Crops).
 */

const TIERS = [
  { crops: 'Cabbage, Lettuce, Moolis, Strawberry', seed: 10, sell: [2, 4, 8], stages: 3 },
  { crops: 'Corn, Grape, Pineapple, Tomato', seed: 15, sell: [3, 6, 12], stages: 4 },
  { crops: 'Banana, Lemon, Orange, Pomegranate', seed: 20, sell: [4, 8, 16], stages: 5 },
] as const

export const crops: WikiPage = {
  slug: 'crops',
  title: 'Custom crops',
  summary: 'Grow 12 new crops in pots on your plot, from cabbage to pomegranate. Better harvests have more stars and sell for more at /sellcrops.',
  icon: 'flower',
  category: 'economy',
  order: 3,
  updated: '2026-12-30',
  keywords: [
    '/cropshop',
    '/crops',
    '/cshop',
    '/sellcrops',
    'farmer',
    'dawg',
    'crop pot',
    'watering can',
    'seeds',
    'stars',
    'farming',
    'banana',
    'cabbage',
    'corn',
    'grape',
    'lemon',
    'lettuce',
    'moolis',
    'orange',
    'pineapple',
    'pomegranate',
    'strawberry',
    'tomato',
  ],
  related: ['plots', 'economy', 'commands'],
  body: [
    {
      type: 'p',
      text: 'Next to wheat and carrots there are **12 custom crops** to grow: banana, cabbage, corn, grape, lemon, lettuce, moolis, orange, pineapple, pomegranate, strawberry and tomato. You plant them in a **Crop Pot**, keep the pot watered and sell what you harvest. They grow on **plots only**: claim one with `/plot auto` (see [Plots](/wiki/plots)).',
    },
    { type: 'h2', text: 'Where to buy and sell' },
    {
      type: 'list',
      items: [
        '**Dawg The Farmer** at spawn: click him and pick **Crop Shop** or **Sell Crops**.',
        '`/cropshop` (or `/crops`): seeds, Crop Pots and the Watering Can. The **CROPS** button in `/shop` opens it too.',
        '`/sellcrops`: opens the **Sell Crops** menu. It shows every crop, how many you carry of each star and what they pay. Click a crop to sell all of that crop, or **Sell All** to sell every crop at once. Nothing is sold until you click.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'Seeds, pots and the can are buy-only: the shop does not buy them back. Harvests are sell-only. In `/cropshop`, shift + left-click a seed or a pot to buy 16 at once.',
    },
    { type: 'h2', text: 'Growing' },
    {
      type: 'steps',
      items: [
        { title: 'Place a Crop Pot', text: 'On your plot. A pot costs $25.' },
        { title: 'Plant a seed', text: 'Right-click the pot with the seed.' },
        {
          title: 'Water it',
          text: 'A crop only grows while its pot has water. A pot holds up to 5 water: right-click it with a water bucket (+3, you keep the bucket) or with the Watering Can. Rain and water next to the pot fill it too. Right-click the pot to see its water bar.',
        },
        {
          title: 'Wait for it to ripen',
          text: 'Each crop grows through 3 to 5 stages. Bone meal speeds it up a little. Breaking a crop before it is ripe gives the seed back.',
        },
        {
          title: 'Harvest',
          text: 'When it is fully grown, **right-click it with an empty hand**: you get the harvest and the crop plants itself again. Breaking a ripe crop also gives the harvest, plus a 50% chance of getting the seed back.',
        },
      ],
    },
    {
      type: 'p',
      text: 'The **Watering Can** ($150) holds 8 water. Right-click water to fill it, then right-click a pot: it waters 3 pots in a row.',
    },
    { type: 'h2', text: 'Stars and prices' },
    {
      type: 'p',
      text: 'A harvest gives 1 to 3 crops. Each crop has **1, 2 or 3 stars**: about 85% are 1 star, 10% 2 stars and 5% 3 stars. More stars sell for more. Harvests are also food (one fills 1.5 drumsticks).',
    },
    {
      type: 'table',
      caption: 'Seed prices and what one crop sells for',
      head: ['Crops', 'Stages', 'Seed', '1 star', '2 stars', '3 stars'],
      rows: TIERS.map((t) => [t.crops, String(t.stages), `$${t.seed}`, `$${t.sell[0]}`, `$${t.sell[1]}`, `$${t.sell[2]}`]),
    },
    {
      type: 'table',
      caption: 'Tools',
      head: ['Item', 'Price', 'What it does'],
      rows: [
        ['Crop Pot', '$25', 'Holds one crop and up to 5 water.'],
        ['Watering Can', '$150', 'Holds 8 water, waters 3 pots in a row.'],
      ],
    },
    { type: 'h2', text: 'Good to know' },
    {
      type: 'list',
      items: [
        'Crops never wither and there are no seasons for them: a dry pot just pauses the crop until you water it again.',
        'Crops and pots also show on Bedrock (phones, consoles, Windows).',
      ],
    },
    {
      type: 'commands',
      items: [
        { command: '/cropshop', description: 'Buy seeds, Crop Pots and the Watering Can (also `/crops`, `/cshop`).' },
        { command: '/sellcrops', description: 'The Sell Crops menu: sell one crop or all of them.' },
      ],
    },
  ],
}
