import type { WikiPage } from '@/lib/content'
import { mapItems, mapRecipes, mapArmor, type MapSourceId } from '@/content/item-map'
import { TOWER, towerLivesFor } from './delve-facts'

/*
 * The Endless Tower (KasadyaDelves 1.15.0; owner 2026-12-26 "replace my gloomhold with a endless tower", 2026-12-28: Gloomhold Keep is removed and
 * the tower opens to every player in its place, with the dungeon loot rework). Numbers in ./delve-facts.ts TOWER (tower.yml of the 1.15.0 b12
 * stage, TowerGuard, PartyService.tower); the loot of each theme from the item map (src/content/item-map.ts, sources t-undead / t-wilds /
 * t-ember / t-frost, from Desktop/MC SERVER/ItemRework/tools/concept.py).
 * Not on the page on purpose: the room layouts (the owner's arenas) and staff commands (/delve admin tower ...).
 */

const T = TOWER

/** Loot of one theme: every non-crafted item that drops there, with how. */
function themeLoot(src: MapSourceId): string[][] {
  return mapItems
    .filter((i) => i.kind !== 'weapon' && i.kind !== 'armor')
    .flatMap((i) => i.from.filter((f) => f.src === src).map((f) => [`{{${i.key}}} ${i.name}`, f.how.replace(/ %/g, '%').replace('as staged, ', '')]))
}

/** The weapons and armor a theme's Recipe Scrolls and Armor Patterns make. */
function themeGear(src: MapSourceId): string {
  const weapons = mapRecipes.filter((r) => r.src === src).map((r) => `{{${r.key}}} **${r.name}** (${r.type.toLowerCase()})`)
  const armor = mapArmor.filter((a) => a.src === src).map((a) => `{{${a.pieces[1]}}} **${a.name}** armor`)
  return [...weapons, ...armor].join(', ')
}

export const endlessTower: WikiPage = {
  slug: T.slug,
  title: T.name,
  summary: `Climb floor after floor, each harder than the last: four themes of ${T.themeEvery} floors, a boss on every ${T.bossEvery}th floor, checkpoints, a weekly board, and Recipe Scrolls for the tower's weapons and armor.`,
  icon: 'flag',
  category: 'dungeon',
  order: 4,
  updated: '2026-12-28',
  keywords: [
    'endless tower',
    'tower',
    'floor',
    'floors',
    'checkpoint',
    'milestone',
    'undead crypt',
    'overgrown wilds',
    'ember depths',
    'frozen bastion',
    'tiberius',
    'ganondorf',
    'sun dragon',
    'chromed paladin',
    'weekly board',
    'recipe scroll',
    'armor pattern',
    'gloamwarden',
    'spireborn',
    'gloomhold',
    '/dungeon tower',
    '/dungeon tower fresh',
    'xp',
    'experience',
  ],
  related: ['delves', 'dungeon-merchant', 'rootbound-foundry', 'commands'],
  body: [
    {
      type: 'p',
      text: `${T.about} The Endless Tower took the place of Gloomhold Keep: it is open to every player, alone or with a party of any size.`,
    },
    {
      type: 'table',
      caption: 'Quick facts',
      head: ['What', 'Details'],
      rows: [
        ['Players', `Alone, or a party of any size. Each player after the first adds ${T.monsters.partyBonusPercent}% more monsters to a floor.`],
        [
          'Lives',
          `${T.lives} for the party, plus ${T.livesPerExtraPlayer} for each player after the first (${towerLivesFor(1)} alone, ${towerLivesFor(5)} for five)`,
        ],
        ['Time limit', `${T.timeLimitMinutes} minutes a run`],
        ['Boss floors', `Every ${T.bossEvery}th floor. The last floor of each theme has its final boss.`],
        ['Checkpoints', `Every ${T.checkpointEvery}th floor: health, food and lives back to full`],
        [
          'Experience',
          `Every monster gives XP to everyone in the room: ${T.xp.monster} (an elite ${T.xp.elite}) on the first ${T.themeEvery} floors, ${T.xp.boss} for a floor boss and ${T.xp.finalBoss} for a theme's final boss. Each tier after the first gives ${T.xp.perTierPercent}% more.`,
        ],
        ['If you die', 'You keep your items and XP.'],
        ['Start', '`/dungeon tower`, or the Endless Tower in the Dungeon Master’s menu (`/dungeon` takes you there)'],
      ],
    },
    { type: 'h2', text: 'Start a climb' },
    {
      type: 'steps',
      items: [
        {
          title: 'Go in alone',
          text: 'Alone you go in at once, from the spawn or the Wild.',
          command: '/dungeon tower',
        },
        {
          title: 'Or make a party',
          text: `An Endless Tower party has no player limit. Make one with \`/dungeon create tower\` (or the Party button on the Endless Tower page of the Dungeon Master’s menu), invite friends with \`/dungeon invite name\` or open it with \`/dungeon open\`. \`/dungeon quick tower\` joins an open tower party, and \`/dungeon list tower\` shows them all. The leader starts with \`/dungeon start\`: after a short countdown every party member who is online climbs. Each player after the first adds ${T.monsters.partyBonusPercent}% more monsters.`,
          command: '/dungeon create tower',
        },
        {
          title: 'Pick up where you were',
          text: `The tower remembers your checkpoint for the week. \`/dungeon tower\` starts on the floor after it. A party starts after the lowest checkpoint of its players (one without a checkpoint: floor 1). Your own checkpoint only goes up, so climbing with a weaker party never costs you one. \`/dungeon tower fresh\` starts at floor 1.`,
          command: '/dungeon tower fresh',
        },
        {
          title: 'Clear the floor',
          text: 'Every floor fills with monsters after a short title. Kill them all and the next floor comes a few seconds later. `/dungeon` inside shows your floor, and `/dungeon leave` takes you out.',
        },
      ],
    },
    {
      type: 'list',
      items: [
        `Up to ${T.runsAtOnce} climbs can run at the same time. You cannot start from the dungeon worlds, the World Boss or guild boss arenas, or the TEST world.`,
        'Inside only `/dungeon`, `/msg` (and `/r`), `/helpop`, `/ping`, `/discord` and `/rules` work.',
        'When the run ends, everybody goes back to where they came from.',
      ],
    },
    { type: 'h2', text: 'Floors and themes' },
    {
      type: 'p',
      text: `Every ${T.themeEvery} floors the tower changes its theme, with its own monsters, bosses and arenas. After the fourth theme the first one comes again, one tier higher, and the floors keep getting harder. Every monster has a plate with its name and tier over its health bar.`,
    },
    {
      type: 'table',
      caption: 'The four themes',
      head: ['Theme', 'Floors', 'Tier', 'Monsters', `Boss (floor ${T.bossEvery} of the theme)`, 'Final boss'],
      rows: T.themes.map((t) => [`**${t.name}**`, t.floors, t.tier, t.monsters, t.bosses, t.final]),
    },
    {
      type: 'list',
      items: [
        `Every floor has more monsters than the one before: ${T.monsters.base} on the first floor alone, up to ${T.monsters.max}. A party gets ${T.monsters.partyBonusPercent}% more for each player after the first.`,
        `Monsters get ${T.scaling.healthPerFloorPercent}% more health and ${T.scaling.damagePerFloorPercent}% more damage with every floor (at most ${T.scaling.healthMax} times the health and ${T.scaling.damageMax} times the damage).`,
        `Some monsters are **elites**: bigger, with ${T.elite.health} times the health and harder hits, and one tier higher. ${T.elite.chancePercent}% of the monsters on floor 1, ${T.elite.perFloorPercent}% more each floor, at most ${T.elite.maxPercent}%.`,
        'On a boss floor the boss comes with half the monsters. Some bosses rise again in a second form, and that one has to fall too.',
      ],
    },
    { type: 'h2', text: 'Lives and checkpoints' },
    {
      type: 'list',
      items: [
        `The party shares ${T.lives} lives, plus ${T.livesPerExtraPlayer} for each player after the first. You keep your items and XP when you die.`,
        'Die with no life left and you are **down**: you watch the floor until your party clears it, then you are back.',
        'When everybody is down, the run ends. Your best floor still counts.',
        `Every ${T.checkpointEvery}th floor is a checkpoint: health, food and the party's lives are full again, and the tower saves your floor for the week.`,
        'The checkpoints of the week end on Monday at midnight (Philippine time), together with the weekly board.',
      ],
    },
    { type: 'h2', text: 'Rewards' },
    {
      type: 'p',
      text: `Every ${T.milestone.every}th floor is a **milestone**. Each player who is there gets ${T.milestone.loot}. Each milestone floor pays once a day.`,
    },
    {
      type: 'p',
      text: `On top, every milestone rolls for a **Recipe Scroll** or an **Armor Pattern** of the floor's theme: ${T.milestone.scrollChance}% at the first milestone, ${T.milestone.scrollPerMilestone}% more for each one after it, at most ${T.milestone.scrollMax}%. After ${T.milestone.scrollPity - 1} milestones without one, the next gives one for sure. Craft the weapon or armor at the [Dungeon Merchant](/wiki/dungeon-merchant) with the theme's materials and Gold Dungeon Coins.`,
    },
    {
      type: 'table',
      caption: 'What the scrolls of each theme make',
      head: ['Theme', 'Weapons and armor'],
      rows: T.themes.map((t) => [`**${t.name}**`, themeGear(t.id)]),
    },
    {
      type: 'p',
      text: 'The Spireborn Armor Pattern drops on the final boss floor of every theme. The weekly board shows the highest floors of the week.',
    },
    ...T.themes.flatMap((t) => [
      { type: 'h3' as const, text: `Loot: ${t.name}` },
      { type: 'table' as const, head: ['Item', 'Where'], rows: themeLoot(t.id) },
    ]),
    {
      type: 'p',
      text: 'Every recipe, its materials and the full drop list of every dungeon are on the [Item map](/wiki/item-map).',
    },
  ],
}
