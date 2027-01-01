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
 * - Default crops (2026-12-30, owner's CustomCrops default models, Tripwire variant; Desktop/customCrops -> crops2/gen_default.py):
 *   Nexo items kc_* + CustomCrops contents/crops/kasadya_default.yml, same Crop Pot / water rules. KasadyaCrops 1.1.3: 12 crops per
 *   menu page (page 1 = the crops above, page 2 = these), Previous/Next arrows, Sell All sells every page. Stages (incl. the first):
 *   apple 6, grape 6, pitaya 6, redpacket 6, pepper 5, the rest 4. Crops per harvest: apple 1-4, cabbage/chinese cabbage/corn/
 *   pineapple 1, eggplant 2-5, garlic 4, grape 3-5, hop 2-5, pepper 3-6, pitaya 3-5, redpacket 1-4. Apple, grape, pitaya: harvest
 *   (empty hand) sends the plant back to stage 4 (regrows fruit, no replanting); the others replant like the crops above. Breaking a
 *   ripe one: its harvest + the seed (always for apple/grape/pitaya, 50% for the others). Same star odds; harvests are food.
 *   Prices (config.yml): Orchard Apple seed 20 sell 2/4/8, Green Cabbage 10 3/6/12, Chinese Cabbage 10 3/6/12, Sweet Corn 10 3/6/12,
 *   Eggplant 10 1/2/4, Garlic 10 1/2/4, Wine Grapes 20 1/2/4, Hops 10 1/2/4, Chili Pepper 15 1/2/4, Wild Pineapple 10 3/6/12,
 *   Dragon Fruit 20 1/2/4, Red Packet 15 2/4/8.
 * - 2026-12-31 release (owner: "why is there no sprinklers? please iclude all items"; seasons on, crows on, Soil Surveyor),
 *   LIVE with /root/crops/default1230/restart-crops.sh: KasadyaCrops 1.3.0 (kc-config.yml) + CustomCrops contents kasadya_default
 *   + ccpatch.py (season on in PlotWorld, 28 days a season; scarecrow kc_scarecrow range 7; greenhouse kc_greenhouse_glass range 5).
 *   + Vine Tomato (kc_tomato: 4 stages, seed $15, 1-4 per harvest, 2/4/8, replants). Rare harvests (sell only): Golden Tomato $20
 *   (1% of Vine Tomatoes turn golden; break with a Golden Hoe = 1-4), Overgrown Cabbage $60 / Pineapple $60 (1%) / Tomato $50 (2%),
 *   when a ripe one is left on the plant. Seasons/crows per crop: KasadyaCrops config grows/dies/dies-dry/crows (PLAYBOX crops: none).
 *   Farm Supplies (Crop Shop button, buy only; shift = 16 for planters/glass/fertilizers): Wooden Planter $25 (5 water), Copper can
 *   $150 (3 water, 1 pot), Steel $400 (4, 3 in a row), Golden $1000 (5, 2x2), Iridium $2500 (3, 3x2), Sprinkler $500 (4 next to it),
 *   Quality $1500 (8 around), Iridium $4000 (24, 5x5), all hold 4 water; Scarecrow $500; Greenhouse Glass $10; Soil Surveyor $100;
 *   15 fertilizers $10/$25/$50 (quality 28 uses, yield 14, Speed-Gro 14, retaining soil 28 any time, Magic Bottle 14; the others
 *   go on the pot before planting). Every crop grows in both pots; every can waters both pots and fills the sprinklers.
 * - KasadyaCrops 1.4.0 (2026-12-31, owner: remove the Crop Pot + the old Watering Can, seeds look like the Cabbage Seed packet,
 *   balance tool prices; /root/crops/kc140/restart-kc140.sh): the Crop Shop sells the Wooden Planter $50 + Copper Watering Can $750;
 *   Farm Supplies: cans $750/$3,000/$8,000/$20,000 holding 3/5/7/10 water, Soil Surveyor $1,000, Scarecrow $5,000, sprinklers
 *   $2,500/$7,500/$25,000, Greenhouse Glass $150, fertilizers unchanged. Old Crop Pots (items + placed) -> Wooden Planters (water,
 *   fertilizer, crop kept), old Watering Can -> Steel Watering Can, swapped in place (inventory, ender chest, containers, pickups).
 * - 2026-12-31 (owner: "the greenhouse glass ... cant be place the right on top of each other, make the item type a glass"):
 *   Greenhouse Glass is a GLASS item, stacks on itself (KasadyaCrops GreenhouseStack + Nexo require_supporting false) and every
 *   stacked pane counts as a greenhouse; rides in the same restart.
 */

const TIERS = [
  { crops: 'Cabbage, Lettuce, Moolis, Strawberry', seed: 10, sell: [2, 4, 8], stages: 3 },
  { crops: 'Corn, Grape, Pineapple, Tomato', seed: 15, sell: [3, 6, 12], stages: 4 },
  { crops: 'Banana, Lemon, Orange, Pomegranate', seed: 20, sell: [4, 8, 16], stages: 5 },
] as const

// Pages 2 and 3 of /cropshop and /sellcrops (the CustomCrops default crops). harvest = crops one harvest gives; regrow = fruits
// again; grows = seasons it grows in ('All year' = every season); dies = seasons that kill it; crows = crows eat it.
const PAGE2 = [
  { name: 'Orchard Apple', stages: 6, seed: 20, sell: [2, 4, 8], harvest: '1-4', regrow: true, grows: 'All year', dies: '-', crows: false },
  { name: 'Wine Grapes', stages: 6, seed: 20, sell: [1, 2, 4], harvest: '3-5', regrow: true, grows: 'Spring, Summer, Autumn', dies: 'Winter (and a dry pot in Summer)', crows: true },
  { name: 'Dragon Fruit', stages: 6, seed: 20, sell: [1, 2, 4], harvest: '3-5', regrow: true, grows: 'Spring, Summer, Autumn', dies: '-', crows: false },
  { name: 'Green Cabbage', stages: 4, seed: 10, sell: [3, 6, 12], harvest: '1', regrow: false, grows: 'Spring, Summer', dies: 'Winter', crows: true },
  { name: 'Chinese Cabbage', stages: 4, seed: 10, sell: [3, 6, 12], harvest: '1', regrow: false, grows: 'Spring, Summer, Autumn', dies: 'Winter', crows: true },
  { name: 'Sweet Corn', stages: 4, seed: 10, sell: [3, 6, 12], harvest: '1', regrow: false, grows: 'Summer, Autumn', dies: 'Spring, Winter', crows: true },
  { name: 'Wild Pineapple', stages: 4, seed: 10, sell: [3, 6, 12], harvest: '1', regrow: false, grows: 'Summer', dies: 'Spring, Autumn, Winter', crows: true },
  { name: 'Eggplant', stages: 4, seed: 10, sell: [1, 2, 4], harvest: '2-5', regrow: false, grows: 'Summer', dies: 'Winter', crows: true },
  { name: 'Garlic', stages: 4, seed: 10, sell: [1, 2, 4], harvest: '4', regrow: false, grows: 'All year', dies: '-', crows: false },
  { name: 'Hops', stages: 4, seed: 10, sell: [1, 2, 4], harvest: '2-5', regrow: false, grows: 'Summer', dies: 'Spring, Autumn, Winter', crows: true },
  { name: 'Chili Pepper', stages: 5, seed: 15, sell: [1, 2, 4], harvest: '3-6', regrow: false, grows: 'Spring, Autumn', dies: 'Winter', crows: true },
  { name: 'Red Packet', stages: 6, seed: 15, sell: [2, 4, 8], harvest: '1-4', regrow: false, grows: 'Winter', dies: 'Spring, Summer, Autumn', crows: false },
  { name: 'Vine Tomato', stages: 4, seed: 15, sell: [2, 4, 8], harvest: '1-4', regrow: false, grows: 'Spring, Autumn', dies: 'Winter', crows: true },
] as const

// Farm Supplies (button in the Crop Shop, 2026-12-31). Buy only.
const SUPPLIES = [
  ['Wooden Planter', '$50', 'A pot for any crop seed, holds 5 water.'],
  ['Copper Watering Can', '$750', 'Holds 3 water, waters 1 pot.'],
  ['Steel Watering Can', '$3,000', 'Holds 5 water, waters 3 pots in a row.'],
  ['Golden Watering Can', '$8,000', 'Holds 7 water, waters 2x2 pots.'],
  ['Iridium Watering Can', '$20,000', 'Holds 10 water, waters 3x2 pots.'],
  ['Sprinkler', '$2,500', 'Waters the 4 pots next to it. Holds 4 water.'],
  ['Quality Sprinkler', '$7,500', 'Waters the 8 pots around it. Holds 4 water.'],
  ['Iridium Sprinkler', '$25,000', 'Waters the 24 pots around it (5x5). Holds 4 water.'],
  ['Scarecrow', '$5,000', 'Keeps crows off crops within 7 blocks.'],
  ['Greenhouse Glass', '$150', 'Crops up to 5 blocks below it grow in every season. Stacks on top of itself, so you can build walls and a roof; you can walk through it.'],
  ['Soil Surveyor', '$1,000', 'Right-click a pot, crop or sprinkler: shows its water, fertilizer, growth and the season.'],
] as const

// The 15 fertilizers: 5 kinds x 3 strengths ($10 / $25 / $50).
const FERTILIZERS = [
  ['Basic / Quality / Deluxe Fertilizer', 'More 2-star and 3-star crops.', '28', 'Before planting'],
  ['Basic / Quality / Deluxe Yield Fertilizer', 'More crops per harvest.', '14', 'Before planting'],
  ['Speed-Gro / Deluxe Speed-Gro / Hyper Speed-Gro', 'Crops grow faster.', '14', 'Before planting'],
  ['Basic / Quality / Deluxe Retaining Soil', 'The pot uses less water.', '28', 'Any time'],
  ['Primary / Intermediate / Advanced Magic Bottle', 'Higher chance of a giant or golden crop.', '14', 'Before planting'],
] as const

export const crops: WikiPage = {
  slug: 'crops',
  title: 'Custom crops',
  summary: 'Grow 25 crops in pots on your plot, with seasons, crows, sprinklers and fertilizers. Better harvests have more stars and sell for more at /sellcrops.',
  icon: 'flower',
  category: 'economy',
  order: 3,
  updated: '2026-12-31',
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
    'apple',
    'orchard apple',
    'apple tree',
    'chinese cabbage',
    'eggplant',
    'garlic',
    'wine grapes',
    'hops',
    'chili pepper',
    'dragon fruit',
    'pitaya',
    'red packet',
    'sweet corn',
    'wild pineapple',
    'vine tomato',
    'golden tomato',
    'overgrown',
    'seasons',
    'crows',
    'scarecrow',
    'greenhouse glass',
    'sprinkler',
    'fertilizer',
    'speed-gro',
    'retaining soil',
    'magic bottle',
    'wooden planter',
    'soil surveyor',
    'farm supplies',
  ],
  related: ['plots', 'economy', 'commands'],
  body: [
    {
      type: 'p',
      text: 'Next to wheat and carrots there are **25 custom crops** to grow. The first 12: banana, cabbage, corn, grape, lemon, lettuce, moolis, orange, pineapple, pomegranate, strawberry and tomato. Then 13 more that follow the **seasons**: Orchard Apple, Wine Grapes, Dragon Fruit, Green Cabbage, Chinese Cabbage, Sweet Corn, Wild Pineapple, Eggplant, Garlic, Hops, Chili Pepper, Red Packet and Vine Tomato. You plant them in a **Wooden Planter**, keep the pot watered and sell what you harvest. They grow on **plots only**: claim one with `/plot auto` (see [Plots](/wiki/plots)).',
    },
    { type: 'h2', text: 'Where to buy and sell' },
    {
      type: 'list',
      items: [
        '**Dawg The Farmer** at spawn: click him and pick **Crop Shop** or **Sell Crops**.',
        '`/cropshop` (or `/crops`): seeds, the Wooden Planter and the Copper Watering Can. The **CROPS** button in `/shop` opens it too.',
        '**Farm Supplies**: the button in the Crop Shop. Wooden Planters, 4 watering cans, 3 sprinklers, 15 fertilizers, the Scarecrow, Greenhouse Glass and the Soil Surveyor (see the tables below).',
        '`/sellcrops`: opens the **Sell Crops** menu. It shows every crop, how many you carry of each star and what they pay. Click a crop to sell all of that crop, or **Sell All** to sell every crop at once. Nothing is sold until you click.',
        'Both menus have **3 pages**: use the **Next** and **Previous** arrows at the bottom. The rare harvests (Golden Tomato, Overgrown crops) are on the last page of Sell Crops. **Sell All** sells everything on every page.',
        'The menus show the season on the plots, and every crop shows the seasons it grows in.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'Seeds, pots, cans and farm supplies are buy-only: the shop does not buy them back. Harvests are sell-only. In `/cropshop`, shift + left-click a seed or a planter to buy 16 at once.',
    },
    { type: 'h2', text: 'Growing' },
    {
      type: 'steps',
      items: [
        { title: 'Place a planter', text: 'A **Wooden Planter** on your plot, $50 each. Every crop grows in it.' },
        { title: 'Plant a seed', text: 'Right-click the planter with the seed.' },
        {
          title: 'Water it',
          text: 'A crop only grows while its pot has water. A pot holds up to 5 water: right-click it with a water bucket (+3, you keep the bucket) or with a watering can. Rain and water next to the pot fill it too. Right-click the pot to see its water bar.',
        },
        {
          title: 'Wait for it to ripen',
          text: 'Each crop grows through 3 to 6 stages. Bone meal speeds it up a little. Breaking a crop before it is ripe gives the seed back.',
        },
        {
          title: 'Harvest',
          text: 'When it is fully grown, **right-click it with an empty hand**: you get the harvest and the crop plants itself again. Breaking a ripe crop also gives the harvest, plus a 50% chance of getting the seed back.',
        },
      ],
    },
    {
      type: 'p',
      text: 'The **Copper Watering Can** ($750) holds 3 water and waters 1 pot. Right-click water to fill it, then right-click a pot. The Steel, Golden and Iridium cans in Farm Supplies hold more water and water bigger areas, and every can also fills **sprinklers**, which then water the pots around them on their own.',
    },
    { type: 'h2', text: 'Seasons' },
    {
      type: 'p',
      text: 'The plots have seasons: **Spring, Summer, Autumn and Winter**, 28 in-game days each. A chat line tells you when the season changes. The 13 crops of pages 2 and 3 only grow in their seasons, and some **die** when a season they cannot stand starts (see the table below): they turn into a dead crop. Crops under **Greenhouse Glass** (up to 5 blocks below it) grow in every season and do not die. The first 12 crops have no seasons.',
    },
    { type: 'h2', text: 'Crows' },
    {
      type: 'p',
      text: 'Crows sometimes land on the crops marked with crows in the table and eat them. A **Scarecrow** keeps them off every crop within 7 blocks. The first 12 crops are safe from crows.',
    },
    { type: 'h2', text: 'Trees and vines' },
    {
      type: 'p',
      text: '**Orchard Apple** (a small tree), **Wine Grapes** (a vine on a trellis) and **Dragon Fruit** do not replant from a seed after a harvest. Right-click a ripe one with an empty hand: the fruit drops and the plant goes back a few stages, then fruits again. Breaking a grown one gives its fruit and its sapling or seeds back, and the plant is gone.',
    },
    { type: 'h2', text: 'Stars and prices' },
    {
      type: 'p',
      text: 'A harvest of the first 12 crops gives 1 to 3 crops; the crops of pages 2 and 3 each give their own amount (see the second table). Each crop has **1, 2 or 3 stars**: about 85% are 1 star, 10% 2 stars and 5% 3 stars. More stars sell for more, and fertilizer gives more stars. Harvests are also food (one fills 1.5 drumsticks).',
    },
    {
      type: 'list',
      items: [
        '**Golden Tomato** ($20 each): 1 in 100 Vine Tomatoes turns golden. Break it with a **Golden Hoe** for 1 to 4 Golden Tomatoes.',
        '**Overgrown Cabbage** ($60), **Overgrown Pineapple** ($60) and **Overgrown Tomato** ($50): leave a ripe Green Cabbage, Wild Pineapple or Vine Tomato on the plant and it can grow giant (1 in 100, tomatoes 2 in 100).',
        'A **Magic Bottle** on the pot makes golden and giant crops more likely.',
      ],
    },
    {
      type: 'table',
      caption: 'Page 1: seed prices and what one crop sells for',
      head: ['Crops', 'Stages', 'Seed', '1 star', '2 stars', '3 stars'],
      rows: TIERS.map((t) => [t.crops, String(t.stages), `$${t.seed}`, `$${t.sell[0]}`, `$${t.sell[1]}`, `$${t.sell[2]}`]),
    },
    {
      type: 'table',
      caption: 'Pages 2 and 3: seed prices, crops per harvest and what one crop sells for',
      head: ['Crop', 'Stages', 'Seed', 'Per harvest', '1 star', '2 stars', '3 stars'],
      rows: PAGE2.map((c) => [
        c.regrow ? `${c.name} (fruits again)` : c.name,
        String(c.stages),
        `$${c.seed}`,
        c.harvest,
        `$${c.sell[0]}`,
        `$${c.sell[1]}`,
        `$${c.sell[2]}`,
      ]),
    },
    {
      type: 'table',
      caption: 'Pages 2 and 3: seasons and crows',
      head: ['Crop', 'Grows in', 'Dies in', 'Crows'],
      rows: PAGE2.map((c) => [c.name, c.grows, c.dies, c.crows ? 'Yes' : 'No']),
    },
    {
      type: 'table',
      caption: 'Tools (Crop Shop)',
      head: ['Item', 'Price', 'What it does'],
      rows: [
        ['Wooden Planter', '$50', 'Holds one crop and up to 5 water.'],
        ['Copper Watering Can', '$750', 'Holds 3 water, waters 1 pot.'],
      ],
    },
    {
      type: 'table',
      caption: 'Farm Supplies',
      head: ['Item', 'Price', 'What it does'],
      rows: SUPPLIES.map((s) => [...s]),
    },
    {
      type: 'table',
      caption: 'Fertilizers: $10 / $25 / $50 (the stronger one works better); right-click a pot with it',
      head: ['Fertilizer', 'Effect', 'Uses', 'When'],
      rows: FERTILIZERS.map((f) => [...f]),
    },
    { type: 'h2', text: 'Good to know' },
    {
      type: 'list',
      items: [
        'A dry pot pauses its crop until you water it again (only Wine Grapes die in a dry pot, in Summer).',
        'Right-click a pot, crop or sprinkler with the **Soil Surveyor** to see its water, fertilizer, growth and the season.',
        'Crops and pots also show on Bedrock (phones, consoles, Windows).',
        'The old **Crop Pot** and the old **Watering Can** are gone. Crop Pots you placed are Wooden Planters now, with their water, fertilizer and crop kept. Crop Pots in your inventory, ender chest or chests turn into Wooden Planters, and the old Watering Can into a **Steel Watering Can**, the next time you join or open them.',
      ],
    },
    {
      type: 'commands',
      items: [
        { command: '/cropshop', description: 'Buy seeds, Wooden Planters and the Copper Watering Can, and open Farm Supplies (also `/crops`, `/cshop`).' },
        { command: '/sellcrops', description: 'The Sell Crops menu: sell one crop or all of them.' },
      ],
    },
  ],
}
