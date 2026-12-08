import type { ContentBlock } from '@/lib/content'

/*
 * Patch notes shown on /patch-notes, newest first. The same text goes to the Discord #patch-notes webhook.
 * Each note lists only what went live on the server that day.
 *
 * 2026-12-09 (survival restart ~02:54 VPS time): KasadyaGuild 1.0.0, KasadyaGrave 1.0.0, KasadyaMall 1.0.1,
 * KasadyaVote 1.1.0, senior staff ranks (badges pack v2). Facts: ./wiki/guilds.ts, ./wiki/graves.ts, /root/launch/CHANGELOG.md.
 */
export interface PatchNote {
  slug: string
  title: string
  /** YYYY-MM-DD, the day it went live. */
  date: string
  summary: string
  body: ContentBlock[]
}

export const patchNotes: PatchNote[] = [
  {
    slug: 'guilds-and-graves',
    title: 'Guilds & Graves Update',
    date: '2026-12-09',
    summary: 'Team up in guilds, claim protected land in the Wild, and get your items back from a grave when you die.',
    body: [
      { type: 'h3', text: 'Added: Guilds' },
      {
        type: 'list',
        items: [
          'Start a guild with `/guild create <name>` ($10,000) and invite your friends.',
          'Level your guild from 1 to 5 by doing objectives together: Wild mob kills, dungeon mob kills, mining, farming, fishing and votes.',
          'Perks for each level: more members (up to 20), a guild home, an XP boost (up to +25%) and more lots.',
          'A shared guild bank: everyone can put money in, only the leader can take it out.',
          'Guild lots: claim a 51 × 51 square in the Wild for $3,000,000 from the guild bank. Only your guild can build, break or open things there.',
          'Guild chat with `/gchat`.',
        ],
      },
      { type: 'h3', text: 'Added: Graves' },
      {
        type: 'list',
        items: [
          'Die in the Wild, Nether or End and your items and XP go into a grave for 2 hours.',
          '`/grave` shows where your grave is. VIP+ and up can teleport there with `/grave tp` once an hour.',
          'Graves are not protected: anyone who finds yours can loot it, so hurry back.',
          'Every death message is now shown to everyone.',
        ],
      },
      { type: 'h3', text: 'New staff ranks' },
      { type: 'list', items: ['Sr. Helper, Sr. Mod and Sr. Admin, each with its own badge.'] },
      { type: 'h3', text: 'Fixed' },
      {
        type: 'list',
        items: [
          'Bedrock and phone players can buy in `/ah`: the buy button now comes right after the item.',
          'Votes from Bedrock players (names that start with a dot) now count. On the vote sites the dot is optional.',
        ],
      },
      {
        type: 'p',
        text: 'Guild levels, objectives and lot rules are on [Guilds](/wiki/guilds). How graves work is on [Graves](/wiki/graves). Report bugs on [Discord](https://discord.gg/8DY3eXHnAg) in #bug-reports.',
      },
    ],
  },
]
