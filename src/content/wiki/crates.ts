import type { WikiPage } from '@/lib/content'
import { voteRewards } from '@/lib/vote'

/*
 * Key prices, pack sizes and "also from" render from src/lib/store.ts (storeItems, category 'keys')
 * through the 'getting-keys' insert (src/components/wiki/inserts.tsx). This file holds crate CONTENTS only.
 *
 * Sources (read-only, 2026-11-25):
 * - plugins/ExcellentCrates/crates/{vote_crate,esorce_crate,epic_crate,trim_crate,spawner_crate}.yml (rewards, weights, rarity)
 * - plugins/ExcellentCrates/config.yml Rewards.Rarities: common 70, uncommon 40, rare 25, legendary 10, mythic 5
 * - Odds = rarity weight / sum of rarity weights present in that crate x reward weight / sum of reward weights in
 *   that rarity (same model as /root/launch/work/econ-balancer/crate_ev.py and the zSpawner integrator's odds)
 * - Crate positions: spawn world (warp crates); spawner_crate.yml Positions -52,71,46,spawn since the gameplay fixer.
 *   Spawner keys: PURCHASE/Keys.yml Spawner_Key (150 Tokens since 2026-12-05) + Playtime.yml L27 (CHANGELOG gameplay fixer)
 * - epic_crate.yml epic_crossbow ItemsData (re-read 06:55): id minecraft:crossbow named EPIC CROSSBOW, mending, multishot,
 *   piercing 4, quick_charge 3, unbreaking 3, charged_projectiles = 3 intangible arrows (comes loaded).
 * - 2026-12-02 (owner): vote crate without the cobblestone generator kit, turtle shell, wind charges, fireworks and 2 diamonds;
 *   Fly Vouchers added (COMMAND rewards -> Skript flyvoucher.sk): 15 min uncommon w30, 30 min uncommon w20, 1 hour legendary w25.
 *   Odds now: common 70/120 over 10 rewards = 5.8 % each; uncommon 40/120: keys 8.3 % each, 15 min 10 %, 30 min 6.7 %;
 *   legendary 10/120: totem, EGA, 1 hour voucher 2.8 % each.
 * - 2026-12-09 cosmetic crates (cardael_crate, eagle_ascendant_crate, aurion_crate .yml): weight 10 per reward, rarities
 *   70/40/25/10 out of 145. Common 5 tools 9.7 %, uncommon 4 armour + shield 5.5 %. Rare: Cardael and Aurion 5 (3.4 %),
 *   Eagle 7 (2.5 %). Legendary: Cardael 6 and Eagle 6 (1.1 %), Aurion 7 (1 %). Keys and bundles: src/lib/store.ts.
 * - 2026-12-17 (LIVE 05:23 PH, restart-1217c; owner: "make crates for all the cosmetics bundle we have"): crimson_emperor 23, dracula 21,
 *   fairy 22, nora 21, star_devourer 24, ghost 19, arsenal 8, fantasy 20, christmas25 22, xmas_spirit 11 rewards; keys staff-given
 *   (crate key give), not on Tebex; crate blocks placed/linked by the owner. 12 hats/crowns/3D helmets are NETHERITE_HELMET since
 *   then ("make all hat cosmetics a helmet"); the 15 wings + backpack went back to PAPER at 06:2x (owner: "keep the wings paper").
 * - 2026-12-22 (LIVE 21:32 PH, /root/cforge/golive-forge.sh): Cosmetic Forge, KasadyaCosmeticForge 1.0.0
 *   (owner: "a trader where all cosmetics can be forge to a normal armos/weapons/tools with full enchants with CE ... only for cosmetics").
 *   NPC 52 COSMETIC FORGE at spawn 443.5 100 -45.5 (moved there 21:39, owner; first next to the COSMETIC NPC), /cosmeticforge (/cforge). 5 Gold Coins (Nexo ancient_coin_gold) per forge.
 * - 2026-12-30 (owner: "make all cosmetic chest a chest type item so it can be use, dont make it paper"): the 10 set chests
 *   (Cardael, Aurion, Eagle Ascendant, Star Devourer, Crimson Emperor, Dracula, Fairy, Nora, Thunderbolt, Christmas 2025) are
 *   CHEST items and all are 6-row storage furniture (Nexo storage STORAGE; placed on the floor only). KasadyaChestSafe 1.0.0:
 *   never furnace fuel, never on a donkey/mule/llama, never in a Crafter recipe, never a plain chest block.
 * - 2026-12-31 (owner: "other player can open it even if they are not trusted to the plot", "make them actual block", "sizes of the
 *   chest to be uniform so get Nora and Cardael size as bases"): KasadyaChestSafe 1.1.0 = a set chest on a plot opens only for the
 *   plot owner + players trusted there; every set chest is a solid (barrier) block; sizes between Nora and Cardael.
 *   /root/chestfix0101/golive-chestfix.sh (rides in restart-kc140.sh).
 *   Moves every vanilla + AE enchant, extra AE slots, white and holy scroll from a plain item of the same kind (sword->sword...)
 *   onto a crate cosmetic; higher level wins, a conflicting enchant is replaced; the plain item is used up. Plain = no custom model,
 *   no Nexo/MythicMobs/ExecutableItems data. The 24 PAPER cosmetics (wings, backpack ...) are not in the list.
 *   1.1.0 (LIVE 2026-12-29 03:48 via /root/rel1228/restart-spear.sh; owner 2026-12-28 "fix the forge bug"): a forge is refused when the cosmetic
 *   would get more custom enchants than its slots or the normal item's allow, never above 13 (AE max-increase-of-slots). 1.0.0
 *   stacked them with no limit (one scythe got 42 from 8 forges).
 * - 2026-12-24 KasadyaWings 1.0.0 (LIVE 2026-12-24 10:00, 1.0.3 since 2026-12-26 08:10; owner: "a special slot ... only for the wings ... /wings /unwings"):
 *   wings in the wing slot are only a look (no armour points), so a real helmet can be worn with them. Bedrock players see the
 *   wings of others as an off-hand item (1.0.1+, was the helmet look) and do not see their own.
 * - 2026-12-28 dungeon loot rework (owner: "protect the cosmetics"): AE item breaking ON, KasadyaEnchant 1.5.0 Protect.java cancels the
 *   destroy of crate cosmetics (config never-break: the cosmetic set id prefixes), so they never break from a failed book.
 */
export const crates: WikiPage = {
  slug: 'crates',
  title: 'Crates and keys',
  summary: 'What is inside each crate at /warp crates, roughly how likely each reward is, and every way to get keys.',
  icon: 'key',
  category: 'features',
  order: 5,
  updated: '2026-12-28',
  keywords: [
    '/warp crates',
    '/keys',
    '/vote',
    'crate',
    'keys',
    'vote key',
    'epic key',
    'resource key',
    'trim key',
    'spawner key',
    'odds',
    'chance',
    'loot',
    'mace',
    'elytra',
    'fly voucher',
    'cardael',
    'eagle ascendant',
    'aurion',
    'cosmetic crate',
    'set bundle',
    'cosmetic forge',
    '/cosmeticforge',
    'too expensive',
  ],
  related: ['economy', 'rewards', 'spawners', 'ranks'],
  body: [
    {
      type: 'p',
      text: 'The crates are at `/warp crates`, at spawn. Left-click a crate to preview its rewards. Hold the matching key and right-click to open it.',
    },
    { type: 'h2', text: 'Getting keys' },
    { type: 'h2', text: 'Vote crate' },
    {
      type: 'p',
      text: 'A grab bag of diamond gear, extra keys and Fly Vouchers, with a small shot at a Totem, an Enchanted Golden Apple or a 1 hour Fly Voucher.',
    },
    {
      type: 'p',
      text: `Every vote gives you **${voteRewards.keysPerVote} Vote key**. The links are in \`/vote\` and on the [vote page](/vote).`,
    },
    {
      type: 'table',
      caption: 'Vote crate rewards',
      head: ['Reward', 'Rarity', 'Chance'],
      rows: [
        [
          '{{totem-of-undying}} {{enchanted-golden-apple}} {{fly-voucher}} A Totem of Undying, an Enchanted Golden Apple or a 1 hour Fly Voucher',
          'Legendary',
          'about 3% each',
        ],
        ['{{fly-voucher}} 15 minute Fly Voucher', 'Uncommon', '10%'],
        ['{{fly-voucher}} 30 minute Fly Voucher', 'Uncommon', 'about 7%'],
        ['{{key-trim}} {{key-resource}} 1 Trim key or 1 Resource key', 'Uncommon', 'about 8% each'],
        [
          '{{diamond-helmet}} {{diamond-chestplate}} {{diamond-leggings}} {{diamond-boots}} Vote Helmet, Chestplate, Leggings or Boots (diamond, Protection II, Unbreaking II)',
          'Common',
          'about 6% each',
        ],
        ['{{diamond-sword}} Vote Sword (diamond, Sharpness II, Unbreaking II)', 'Common', 'about 6%'],
        [
          '{{diamond-pickaxe}} {{diamond-axe}} {{diamond-shovel}} Vote Pickaxe, Axe or Shovel (diamond, Efficiency II, Unbreaking II)',
          'Common',
          'about 6% each',
        ],
        ['{{shield}} Vote Shield (Unbreaking II)', 'Common', 'about 6%'],
        ['{{golden-apple}} 3 Golden Apples', 'Common', 'about 6%'],
      ],
    },
    {
      type: 'p',
      text: 'A **Fly Voucher** is an item. Right-click it (or hold it and type `/flyvoucher use`) to add its time to your fly time for `/fly` on your plots. Or keep it, give it to a friend or sell it in a player shop. See [Plots](/wiki/plots#fly-time).',
    },
    { type: 'h2', text: 'Resource crate' },
    {
      type: 'p',
      text: 'Raw materials for building and gearing up. All 23 rewards have the same chance, about **4%** each.',
    },
    {
      type: 'list',
      items: [
        'Ingots: 64 {{iron-ingot}} iron, 64 {{copper-ingot}} copper or 64 {{gold-ingot}} gold',
        'Gems: 32 {{diamond}} diamonds or 32 {{emerald}} emeralds',
        'Netherite: 1 {{netherite-ingot}} netherite ingot, 4 {{netherite-scrap}} netherite scrap or 5 {{netherite-upgrade-smithing-template}} netherite upgrade templates',
        'Crops: 64 {{nether-wart}} nether wart, {{carrot}} carrots, {{potato}} potatoes, {{sweet-berries}} sweet berries or {{glow-berries}} glow berries',
        'Saplings: 8 {{oak-sapling}} oak, {{spruce-sapling}} spruce, {{birch-sapling}} birch, {{jungle-sapling}} jungle, {{acacia-sapling}} acacia or {{dark-oak-sapling}} dark oak, or 5 {{cherry-sapling}} cherry',
        'Keys: 4 {{key-vote}} Vote keys, 5 {{key-trim}} Trim keys or 2 {{key-epic}} Epic keys',
      ],
    },
    { type: 'h2', text: 'Epic crate' },
    {
      type: 'p',
      text: 'Maxed-out named gear. Everyday tools are about **6%** each, the battle axe, silk pickaxe, bow and crossbow about **7%** each, the sword and Fortune pickaxe about **9%** each, and the Elytra, Mace and Enchanted Golden Apples about **2%** each.',
    },
    {
      type: 'table',
      caption: 'Epic crate rewards',
      head: ['Reward', 'Enchantments'],
      rows: [
        ['{{diamond-sword}} Epic Sword (diamond)', 'Sharpness V, Fire Aspect II, Sweeping Edge III, Mending, Unbreaking III'],
        ['{{diamond-axe}} Epic Battle Axe (diamond)', 'Sharpness V, Mending, Unbreaking III'],
        ['{{diamond-axe}} Epic Axe (diamond)', 'Efficiency V, Silk Touch, Mending, Unbreaking III'],
        ['{{diamond-pickaxe}} Epic Pickaxe (diamond)', 'Efficiency V, Fortune III, Mending, Unbreaking III'],
        ['{{diamond-pickaxe}} Epic Silk Pickaxe (diamond)', 'Efficiency V, Silk Touch, Mending, Unbreaking III'],
        ['{{diamond-shovel}} Epic Shovel (diamond)', 'Efficiency V, Silk Touch, Mending, Unbreaking III'],
        ['{{diamond-hoe}} Epic Hoe (diamond)', 'Efficiency V, Mending, Unbreaking III'],
        ['{{elytra}} Epic Elytra', 'Mending, Unbreaking III'],
        ['{{bow}} Epic Bow', 'Power V, Punch II, Flame, Infinity, Unbreaking III'],
        ['{{crossbow}} Epic Crossbow', 'Multishot, Piercing IV, Quick Charge III, Mending, Unbreaking III. Comes loaded and ready to fire.'],
        ['{{shield}} Epic Shield', 'Mending, Unbreaking III'],
        ['{{fishing-rod}} Epic Fishing Rod', 'Luck of the Sea III, Lure III, Mending, Unbreaking III'],
        ['{{shears}} {{brush}} {{flint-and-steel}} Epic Shears, Brush or Flint and Steel', 'Mending, Unbreaking III'],
        ['{{mace}} Mace', 'None'],
        ['{{enchanted-golden-apple}} 4 Enchanted Golden Apples', 'None'],
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'The Epic Silk Pickaxe is the dream pull for spawner hunters: Silk Touch on a diamond pickaxe is exactly what you need. See [Spawners](/wiki/spawners).',
    },
    { type: 'h2', text: 'Trim crate' },
    { type: 'p', text: 'One armour trim smithing template per key.' },
    {
      type: 'table',
      caption: 'Trim crate rewards',
      head: ['Templates', 'Rarity', 'Chance'],
      rows: [
        ['{{trim-flow}} {{trim-bolt}} Flow, Bolt', 'Uncommon', 'about 14% each'],
        ['{{trim-silence}} Silence', 'Legendary', 'about 7%'],
        ['{{trim-wayfinder}} {{trim-raiser}} {{trim-shaper}} {{trim-host}} Wayfinder, Raiser, Shaper, Host', 'Rare', 'about 4% each'],
        [
          '{{trim-sentry}} Sentry, {{trim-vex}} Vex, {{trim-wild}} Wild, {{trim-coast}} Coast, {{trim-dune}} Dune, {{trim-ward}} Ward, {{trim-tide}} Tide, {{trim-snout}} Snout, {{trim-rib}} Rib, {{trim-eye}} Eye, {{trim-spire}} Spire',
          'Common',
          'about 4% each',
        ],
      ],
    },
    { type: 'h2', text: 'Spawner crate' },
    {
      type: 'p',
      text: 'Gives a placeable spawner that you can move later with a Silk Touch diamond or netherite pickaxe. It stands with the other crates at `/warp crates`. Buy a Spawner key in `/keys` for 150 Tokens, get one free at playtime level XXVII, or trade Lab of Horrors loot for one at `/locksmith`. These are the odds:',
    },
    {
      type: 'table',
      caption: 'Spawner crate rewards',
      head: ['Spawner', 'Rarity', 'Chance'],
      rows: [
        ['{{pig-spawn-egg}} Pig', 'Common', 'about 22%'],
        ['{{chicken-spawn-egg}} Chicken', 'Common', 'about 18%'],
        ['{{sheep-spawn-egg}} Sheep', 'Common', 'about 18%'],
        ['{{zombie-spawn-egg}} Zombie', 'Common', 'about 15%'],
        ['{{skeleton-spawn-egg}} Skeleton', 'Rare', 'about 10.5%'],
        ['{{spider-spawn-egg}} Spider', 'Rare', 'about 10.5%'],
        ['{{cow-spawn-egg}} Cow', 'Rare', 'about 5%'],
      ],
    },
    { type: 'h2', text: 'Cosmetic crates' },
    {
      type: 'p',
      text: 'Four crates hold a full set of gear each: **Cardael**, **Eagle Ascendant**, **Aurion** and **Star Devourer**. Every reward is a piece of that set. Their keys are sold on our [web store](/store) for $0.99 each. Armour, weapons and tools are exactly as strong as netherite, the hats and crowns are real helmets (they protect like a netherite helmet and take helmet enchantments), and the wings protect like a netherite helmet too. Or put your wings in your wing slot with `/wings`: then you can wear a real helmet with them (the wings are only for looks there, the helmet protects you), and `/unwings` takes them off again. The maces and the Eagle Ascendant, Aurion and Star Devourer hammers work like a real mace. Crate cosmetics never break from a failed [custom enchant](/wiki/custom-enchants) book.',
    },
    {
      type: 'p',
      text: 'Every set chest is a real chest: place it on the floor and right-click it to open **6 rows of storage**, with the set look. It is a solid block, and on a plot only the plot owner and players trusted there can open it. Break it and it drops itself and everything inside.',
    },
    {
      type: 'p',
      text: 'More sets have their own crate too: **Thunderbolt**, **Crimson Emperor**, **Dracula**, **Fairy**, **Nora**, **Ghost**, **Arsenal**, **Fantasy**, **Christmas 2025** and **Christmas Spirit**. Their keys are not sold: staff hand them out. The Thunderbolt, Fairy, Nora and Christmas 2025 hammers and the Crimson Emperor, Ghost and Christmas 2025 maces work like a real mace too. The spear of every cosmetic set, here and in the four crates above, is a real netherite spear: longer reach, a jab that hits everything in a line and a charge attack.',
    },
    {
      type: 'table',
      caption: 'Cosmetic crate rewards',
      head: ['Rewards', 'Rarity', 'Chance'],
      rows: [
        ['Pickaxe, axe, shovel, hoe or fishing rod (every set)', 'Common', 'about 9.7% each'],
        ['Helmet, chestplate, leggings, boots or shield (every set)', 'Uncommon', 'about 5.5% each'],
        ['{{key-cardael}} Cardael: bow, crossbow, sword, staff or spear', 'Rare', 'about 3.4% each'],
        ['{{key-cardael}} Cardael: hammer, scythe, mace, trident, wings or chest', 'Legendary', 'about 1.1% each'],
        ['{{key-eagle-ascendant}} Eagle Ascendant: bow, crossbow, sword, staff, spear, dagger or rapier', 'Rare', 'about 2.5% each'],
        ['{{key-eagle-ascendant}} Eagle Ascendant: hammer, scythe, trident, wings, hat or chest', 'Legendary', 'about 1.1% each'],
        ['{{key-aurion}} Aurion: bow, crossbow, sword, staff or spear', 'Rare', 'about 3.4% each'],
        ['{{key-aurion}} Aurion: hammer, mace, scythe, trident, wings, crown helmet or chest', 'Legendary', 'about 1% each'],
        ['{{key-star-devourer}} Star Devourer: bow, crossbow, sword, rapier, dagger, staff or spear', 'Rare', 'about 2.5% each'],
        ['{{key-star-devourer}} Star Devourer: hammer, scythe, trident, hat, two pairs of wings or chest', 'Legendary', 'about 1% each'],
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Want the whole set without the luck? Each set is also sold as a **set bundle** on the [web store](/store) for $9.99: {{cardael-chestplate}} Cardael (21 pieces), {{eagle-ascendant-chestplate}} Eagle Ascendant (23 pieces), {{aurion-chestplate}} Aurion (22 pieces) or {{star-devourer-chestplate}} Star Devourer (24 pieces). It arrives as one shulker box with every piece inside, so you only need one free inventory slot.',
    },
    { type: 'h2', text: 'Cosmetic Forge' },
    {
      type: 'p',
      text: 'An anvil says **Too Expensive!** once an item has lots of enchants, so you cannot simply combine your best gear with a cosmetic. The **Cosmetic Forge** does it for you. Talk to the **Cosmetic Forge** NPC at spawn, or type `/cosmeticforge` (`/cforge` works too). On a phone or console it opens as tap menus.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Pick your cosmetic',
          text: 'The menu lists the cosmetics you carry: armour, weapons and tools from the cosmetic crates. Wings and other cosmetics that are not real gear cannot be forged.',
        },
        {
          title: 'Pick the enchanted item',
          text: 'Pick a normal item of the same type with the enchants you want: a sword for a sword, a spear for a spear, a helmet for a helmet, and so on. The menu only shows the items that fit. Dungeon gear and other special items cannot be used.',
        },
        { title: 'Check and confirm', text: 'You see the result before you pay. One forge costs **5 Gold Coins**.' },
      ],
    },
    {
      type: 'p',
      text: 'Every enchant moves onto the cosmetic: normal enchants and custom enchants, plus extra enchant slots and white or holy scrolls. If both items have the same enchant, the higher level stays. If two enchants cannot go together (like Sharpness and Smite), the one from the normal item replaces the old one. The cosmetic keeps its look, and the normal item is used up. A forge never takes a cosmetic past its custom enchant slots (13 at most): if the custom enchants would not fit, the forge tells you and nothing is used.',
    },
    { type: 'h2', text: 'How the odds work' },
    {
      type: 'p',
      text: 'Each crate first rolls a rarity (common, uncommon, rare or legendary, weighted 70, 40, 25 and 10 among the rarities that crate has), then picks a reward inside that rarity. The chances above come straight from the crate settings and are rounded.',
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'Crate gear counts as gear, so `/shop` will not buy it. Use it, or sell it to another player.',
    },
  ],
}
