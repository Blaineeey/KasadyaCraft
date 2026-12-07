import {
  DAILY_QUEST_BONUS,
  DAILY_QUESTS,
  DAILY_REWARDS,
  PLAYTIME_KEY_LEVELS,
  PLAYTIME_LADDER,
  PLAYTIME_TOKEN_LEVELS,
  PLAYTIME_TOKENS,
  TOKEN_SOURCES,
  count,
  joinAnd,
  playtimeReward,
  roman,
} from '@/content/facts'
import type { WikiPage } from '@/lib/content'
import { findItemKey, withItemPicture } from '@/lib/item-icons'
import { VOTE_PARTY_TEXT, VOTE_REWARD_TEXT, voteRewards, voteSites } from '@/lib/vote'

/*
 * Every table below renders from src/content/facts.ts (one list per fact, shared with the guides).
 * Sources (read-only, 2026-11-25):
 * - Essentials kits.yml starter (delay 86400) + config newbies.kit 'starter'
 * - plugins/DailyRewards/config.yml: daily 24 h, weekly 168 h, monthly 720 h (items + `tokens give` 10/50/150),
 *   check-for-full-inventory true
 * - plugins/ODailyQuests: global mode, quests_per_category.global 3, renew_interval 1d, quests/global.yml (4 kill quests,
 *   EXP_POINTS 2000 each, quest 2 = HOGLIN), global_reward eco 1500 + diamond_block + tokens give 25
 * - DeluxeMenus BASIC/Playtime.yml LEVEL_N_CLAIM click_commands (money scaled x0.3 on L15, L16, L19-L28; TempFly
 *   swapped for crate keys on L3, L8, L27)
 * - Skript commanddixes.sk: /rewards -> dailyrewards, /quests -> dailyquests
 * - Voting: KasadyaVote config.yml (numbers from src/lib/vote.ts)
 */
/** The crate key's picture in front of a playtime reward that has one. */
const keyPicture = (key?: string) => {
  const k = key ? findItemKey(`${key} crate key`) : undefined
  return k ? `{{${k}}} ` : ''
}

const keyLevels = joinAnd(PLAYTIME_KEY_LEVELS.map((l) => `level ${roman(l.level)} (${l.key})`))
const tokenLevels = joinAnd(PLAYTIME_TOKEN_LEVELS.map((l) => roman(l.level)))
export const rewards: WikiPage = {
  slug: 'rewards',
  title: 'Quests and rewards',
  summary: 'Free stuff for playing: the starter kit, daily quests, daily, weekly and monthly rewards, vote keys, playtime levels, the AFK pool, chat games and tags.',
  icon: 'gift',
  category: 'features',
  order: 1,
  updated: '2026-12-06',
  keywords: [
    '/dquests',
    '/quests',
    '/rewards',
    '/dailyrewards',
    '/playtime',
    '/levels',
    '/vote',
    'vote',
    'voting',
    'daily',
    'weekly',
    'monthly',
    'playtime',
    'tokens',
    'points',
    'kit',
    'starter kit',
    'free',
  ],
  related: ['afk-pool', 'chat-games', 'tags', 'economy', 'crates'],
  body: [
    { type: 'p', text: 'KasadyaCraft pays you for showing up. Here is everything you can claim, from the quickest to the longest grind.' },
    { type: 'h2', text: 'Starter kit' },
    {
      type: 'p',
      text: 'On your very first join you get the starter kit: wooden tools with a few enchants, leather armour and 16 bread. You can claim it again once a day with `/kit starter`.',
    },
    { type: 'h2', text: 'Daily, weekly and monthly rewards' },
    { type: 'p', text: 'Type `/rewards` or click the Daily Rewards NPC at spawn.' },
    {
      type: 'table',
      head: ['Reward', 'Every', 'You get'],
      rows: DAILY_REWARDS.map((r) => [r.name, r.every, joinAnd(r.items.map(withItemPicture))]),
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Make room in your inventory first. The menu will not hand out rewards into a full inventory.',
    },
    { type: 'h2', text: 'Voting' },
    {
      type: 'p',
      text: `Type \`/vote\`, click a site and open the link you get in chat. The same links are on the [vote page](/vote). There are ${voteSites.length} sites, and every vote gives you **${VOTE_REWARD_TEXT}**. Keep one inventory slot free for the key. Fly time works with \`/fly\` on your own plots and plots you are trusted on, see [Plots](/wiki/plots#fly-time).`,
    },
    {
      type: 'p',
      text: `Every ${voteRewards.partyVotes} votes there is a vote party: ${VOTE_PARTY_TEXT}. Every hit on the piñata can drop keys, points or a snack, 5 or more hits give 25 points, and the last hit wins a key.`,
    },
    { type: 'h2', text: 'Daily quests' },
    {
      type: 'p',
      text: `\`/dquests\` (or \`/quests\`) shows your **${DAILY_QUESTS.perDay} quests** for the day. They are all dungeon hunts: every day you get ${DAILY_QUESTS.perDay} drawn at random from these ${DAILY_QUESTS.pool.length}, and every player gets their own mix.`,
    },
    {
      type: 'table',
      head: ['Quest', 'Task', 'Where', 'Reward'],
      rows: DAILY_QUESTS.pool.map((q) => [q.name, q.task, q.where, `${count(q.xp)} XP`]),
    },
    {
      type: 'p',
      text: `Kills count only inside the dungeons, and one kill counts for every quest it fits: a Skeleton Reaver moves Reaver Hunt, Deep Delver and Dungeon Crawler at once. Each quest pays XP. Finish all ${DAILY_QUESTS.perDay} in one day and you also get **${DAILY_QUEST_BONUS}**. New quests come every day at midnight (Philippine time).`,
    },
    { type: 'h2', text: 'Playtime levels' },
    {
      type: 'p',
      text: '`/levels` (or the Playtime NPC at spawn) tracks your total time online. Each level unlocks once and you claim it in the menu. XP means experience points, not levels.',
    },
    {
      type: 'table',
      caption: 'Playtime levels',
      head: ['Level', 'Total playtime', 'Reward'],
      rows: PLAYTIME_LADDER.map((l) => [roman(l.level), l.after, keyPicture(l.key) + playtimeReward(l)]),
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Crate keys on the ladder',
      text: `Three levels add a crate key on top of the money: ${keyLevels}. Open them at \`/warp crates\`. See [Crates and keys](/wiki/crates).`,
    },
    {
      type: 'p',
      text: `Levels ${tokenLevels} pay **${count(PLAYTIME_TOKENS)} Tokens** in total. Apart from these, Tokens come only from \`/pointshop\`, where ${TOKEN_SOURCES.pointsPerToken} Points buy 1 Token. \`/rewards\` and the daily quests do not pay Tokens. Spend them on crate keys in \`/keys\`, also inside \`/purchase\`.`,
    },
    { type: 'h2', text: 'AFK pool' },
    {
      type: 'p',
      text: 'Stand in the pool at `/warp afk` and get **10 points every 20 minutes**. Details on [AFK pool](/wiki/afk-pool).',
    },
    { type: 'h2', text: 'Chat games' },
    {
      type: 'p',
      text: 'Every 5 to 10 minutes a quick game pops up in chat. The first right answer wins $250, 5 points and 100 XP. Details on [Chat games](/wiki/chat-games).',
    },
    { type: 'h2', text: 'Tags and cosmetics' },
    {
      type: 'p',
      text: 'Spend your earnings on looks: picture tags for money in `/tags`, chat colours and glow for points in `/colors` and `/glow`. See [Chat tags and cosmetics](/wiki/tags).',
    },
  ],
}
