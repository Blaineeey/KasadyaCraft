import { DAILY_QUEST_BONUS, DAILY_QUEST_XP, DAILY_QUESTS, count } from '@/content/facts'
import type { WikiPage } from '@/lib/content'
import { CHECKOUT_MODE } from '@/lib/store'
import { VOTE_REWARD_TEXT, voteSites } from '@/lib/vote'
import { CHAT_GAME_PRIZE } from './chat-games'
import { DELVE_RULES, DELVES, TOWER } from './delve-facts'

/*
 * Overview of every feature. Facts checked 2026-11-25 against the live Survival
 * and Hub configs (see the per-page files for the exact sources; shared numbers in src/content/facts.ts).
 * The delves section: KasadyaDelves data (see ./delve-facts.ts); Gloomhold Keep made way for the Endless Tower (owner 2026-12-28).
 * 2026-11-27: fishing (InfiniteFishing), custom enchants (AdvancedEnchantments), chat (LPC Pro), vote fly time on plots,
 * chat game prize, picture tags and point prices for colours and glow (see ./fishing.ts, ./custom-enchants.ts, ./chat.ts, ./tags.ts).
 * 2026-11-28: ranks are sold only on the web store ("opening soon" while CHECKOUT_MODE is off); Tokens buy crate keys.
 */
export const features: WikiPage = {
  slug: 'features',
  title: 'Everything on KasadyaCraft',
  summary: 'A quick tour of the whole Survival server in one page, with a link to the full article for each part.',
  icon: 'star',
  category: 'basics',
  order: 1,
  updated: '2026-12-30',
  keywords: ['overview', 'features', 'what to do', 'survival', 'hub', 'start', 'new player'],
  related: ['world-and-warps', 'plots', 'guilds', 'economy', 'fishing', 'custom-enchants', 'dungeon', 'delves', 'endless-tower', 'rewards', 'faq'],
  body: [
    {
      type: 'p',
      text: "New here? Think of this page as the map. Every section is short and points to the full article. Tara, let's go!",
    },
    { type: 'h2', text: 'How the network works' },
    {
      type: 'p',
      text: 'Join `play.kasadyacraft.com` on Java Edition 1.21.x, or on Bedrock with port 19132, and you land in the **hub**, our festival plaza. Walk through the portal, click the **Survival Guide** NPC or right-click the compass in the middle hotbar slot (key 5) to enter Survival. `/hub` brings you back any time.',
    },
    {
      type: 'p',
      text: 'Survival needs our resource pack for the custom items, dungeon mobs and menus. Accept it when the game asks. The full join steps are on [How to join](/play).',
    },
    { type: 'h2', text: 'Your base: a free plot' },
    {
      type: 'p',
      text: 'Everyone gets **1 free plot** of 51 by 51 blocks. Type `/plot auto` and it is yours. Only people you add can build there. Fly time from voting works on your own plots and plots you are trusted on. Ranks give more plots, and anyone can buy one extra plot with `/buyplot`. More on [Plots](/wiki/plots).',
    },
    {
      type: 'p',
      text: 'Your plot is also your farm: grow 12 [custom crops](/wiki/crops) in pots, from strawberries to pineapples, and sell the harvest at `/sellcrops`. Better harvests have more stars and pay more.',
    },
    { type: 'h2', text: 'The Wild' },
    {
      type: 'p',
      text: "`/wild` drops you somewhere random in the Wild, a world 10,000 blocks across. PvP is on there and the only protected land is guild land, so mine and explore in the Wild but keep your main base on your plot (or on your [guild](/wiki/guilds)'s land). See [Worlds and warps](/wiki/world-and-warps).",
    },
    { type: 'h2', text: 'Money and trading' },
    {
      type: 'p',
      text: 'You start with **$250**. The server `/shop` sells blocks, crops, logs, mob drops, ores, redstone and tools, but only buys back raw materials, at 25% of the buy price. The best deals happen between players. Read [Money and the shop](/wiki/economy).',
    },
    {
      type: 'p',
      text: 'Rent a stall in the Shopping Mall (`/warp mall`) and run chest shops there. Everything the Mall sells can be bought from anywhere with `/ah`. See [Player shops](/wiki/player-shops).',
    },
    { type: 'h2', text: 'Free stuff for playing' },
    {
      type: 'list',
      items: [
        `${DAILY_QUESTS.perDay} daily dungeon quests in \`/dquests\`, drawn from ${DAILY_QUESTS.pool.length}, ${count(DAILY_QUEST_XP.min)} to ${count(DAILY_QUEST_XP.max)} XP each. Finish all ${DAILY_QUESTS.perDay} for ${DAILY_QUEST_BONUS}.`,
        'Daily, weekly and monthly rewards in `/rewards`: a crate key, ores, diamonds and points.',
        `Voting in \`/vote\`: ${VOTE_REWARD_TEXT} per vote, on ${voteSites.length} sites. Links on the [vote page](/vote).`,
        'Playtime levels in `/levels`: money, XP, points and Tokens as your hours add up.',
        'The AFK pool at `/warp afk`: 10 points every 20 minutes. See [AFK pool](/wiki/afk-pool).',
        `Chat games every few minutes: the first right answer wins $${CHAT_GAME_PRIZE.money}, ${CHAT_GAME_PRIZE.points} points and ${CHAT_GAME_PRIZE.xp} XP. See [Chat games](/wiki/chat-games).`,
      ],
    },
    { type: 'p', text: 'All of it is on [Quests and rewards](/wiki/rewards).' },
    { type: 'h2', text: 'Fishing' },
    {
      type: 'p',
      text: 'Fishing has its own fish, rods, bait and minigames. Every catch has a rarity, a weight and a size, and `/fishmarket` pays for all of it, so fishing earns about as much as mining. Twice a week there is a fishing tournament. See [Fishing](/wiki/fishing).',
    },
    { type: 'h2', text: 'Custom enchants' },
    {
      type: 'p',
      text: 'On top of the normal enchants there are custom ones, from Simple to Fabled. Buy books with XP at `/enchanter` and drop them onto your gear. `/ae` has a guide that shows which enchants go on which item. See [Custom enchants](/wiki/custom-enchants) and [every custom enchant](/wiki/enchant-list).',
    },
    { type: 'h2', text: 'Pets' },
    {
      type: 'p',
      text: 'Pet Eggs drop in the dungeons. Hatch one in `/pets` and your pet follows you, levels up and boosts your mining, farming, fishing, XP or damage. Give it a name with `/pets rename`. See [Pets](/wiki/pets).',
    },
    { type: 'h2', text: 'The Lab of Horrors' },
    {
      type: 'p',
      text: 'Our first dungeon. Bring up to 5 players, clear 7 rooms, beat the Draedon Disciple and then fight **Draedon** himself. Dungeon loot goes into Chamber Keys for the raid chests, enchanted books, crate keys and a dungeon-only chat tag. Start with [Lab of Horrors](/wiki/dungeon).',
    },
    { type: 'h2', text: 'The delve and the Endless Tower' },
    {
      type: 'p',
      text: `**${DELVES.rootbound.name}** (${DELVES.rootbound.difficulty}) is our delve: five floors and a boss, a foundry swallowed by roots where five wardens from our other dungeons guard the old mech. Go alone or with up to ${DELVE_RULES.maxPlayers - 1} friends. The party shares one pool of lives: ${DELVE_RULES.livesBase}, plus ${DELVE_RULES.livesPerPlayer} per player. A clear pays points, sometimes a crate key or a Recipe Scroll. Read [Delves](/wiki/delves).`,
    },
    {
      type: 'p',
      text: `**[${TOWER.name}](/wiki/${TOWER.slug})** has no top: floor after floor, each harder than the last, with a boss on every ${TOWER.bossEvery}th floor and a checkpoint on every ${TOWER.checkpointEvery}th. Climb alone or with any number of friends. Start both at the Dungeon Master at spawn (\`/dungeon\` takes you there).`,
    },
    { type: 'h2', text: 'Crates, spawners and legendary weapons' },
    {
      type: 'list',
      items: [
        'Crates are at `/warp crates`. See [Crates and keys](/wiki/crates) for what is inside.',
        'You can collect spawners with a Silk Touch diamond or netherite pickaxe. Rules on [Spawners](/wiki/spawners).',
        'Legendary weapons are not obtainable yet. When they arrive, their block damage will only work in the Wild. See [Legendary weapons](/wiki/legendary-weapons).',
      ],
    },
    { type: 'h2', text: 'Ranks and Tokens' },
    {
      type: 'p',
      text: `Ranks (VIP up to MVP++) give extra plots, homes, mall stalls, handy commands and a kit. They are sold on our web store${CHECKOUT_MODE === 'off' ? ', which is opening soon' : ''}. **Tokens**, which you earn by playing, buy crate keys in \`/keys\`. Details on [Ranks](/wiki/ranks).`,
    },
    { type: 'h2', text: 'Looking good' },
    {
      type: 'p',
      text: 'Buy a picture tag with in-game money in `/tags`, chat colours with points in `/colors`, and a glow with points in `/glow`. See [Chat tags and cosmetics](/wiki/tags).',
    },
    { type: 'h2', text: 'Chat' },
    {
      type: 'p',
      text: 'Click a name in chat to message that player, type `@name` to ping someone and `[item]` to show off what you hold. A filter keeps chat clean on its own. See [Chat and messages](/wiki/chat).',
    },
    { type: 'h2', text: 'Painting' },
    {
      type: 'p',
      text: 'Draw your own pixel art with `/paint` and show it to everyone nearby from My Paintings. VIP and up can also hang it on your plot as a map or send it to a friend. See [Painting](/wiki/painting).',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Stuck in game?',
      text: 'Type `/menu` for the Guide menu, check the [FAQ](/wiki/faq), or ask in our [Discord](https://discord.gg/8DY3eXHnAg). Someone will help.',
    },
  ],
}
