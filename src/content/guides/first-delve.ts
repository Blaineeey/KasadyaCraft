import type { Guide } from '@/lib/content'
import { DELVE_REWARDS, DELVE_RULES, DELVES, livesFor, TOWER } from '@/content/wiki/delve-facts'

/*
 * Sources: KasadyaDelves (The Rootbound Foundry since 1.6.0, 2026-12-04; as fights, quests and escorts since 1.7.0), numbers in
 * src/content/wiki/delve-facts.ts: config.yml (players, respawn 10 s, protection 5 s, rejoin 300 s, leave vote 120 s, start countdown 8 s),
 * balance.json/rewards.yml (lives 2 + 3 per player, 3 paid clears a day, vault 180 s), script-C.json (The Rootbound Foundry: difficulty,
 * recommended_gear, floor 1 steps), the boss Ergeox (plate locks at 75/50/25%, coolant vents 18 s, glowing floor every 9 s), ui/DungeonMenu.java
 * (Play solo, Party, Quick join), ui/GuideMenu.java, core/vote/LeaveVotes.java. The floor steps are the same as on src/content/wiki/rootbound-foundry.ts.
 * Dungeon loot rework (owner 2026-12-28): Gloomhold Keep is gone, so this guide is about The Rootbound Foundry (slug kept: first-delve), and the
 * Endless Tower (TOWER) is the place to start for a new player.
 */
const C = DELVES.rootbound

export const firstDelve: Guide = {
  slug: 'first-delve',
  title: 'Your first delve',
  summary: `Start ${C.name}, follow the glowing floor, help the root keepers, share your lives and wake the mech ${C.boss}.`,
  icon: 'spawner',
  stage: 'next-steps',
  order: 4,
  minutes: 4,
  updated: '2026-12-28',
  next: 'ranks-and-kits',
  related: ['delves', 'rootbound-foundry', 'endless-tower', 'commands'],
  body: [
    {
      type: 'p',
      text: `A delve is a dungeon of five floors and a boss, alone or with up to ${DELVE_RULES.maxPlayers - 1} friends. Ours is **${C.name}** (${C.difficulty}): every step is a fight, someone to help, an escort or a warden. New to dungeons? Warm up in [${TOWER.name}](/wiki/${TOWER.slug}) first: its first floors are easy, and it gets harder as you climb.`,
    },
    { type: 'h2', text: 'Before you go' },
    {
      type: 'list',
      items: [
        `Gear: ${C.gear.charAt(0).toLowerCase()}${C.gear.slice(1)}. Golden apples help.`,
        `The party shares one pool of lives: ${livesFor(1)} alone, ${DELVE_RULES.livesPerPlayer} more for each extra player.`,
        'You keep your items and XP when you die.',
        'Store legendary weapons first. They are not allowed inside.',
      ],
    },
    { type: 'h2', text: 'Start' },
    {
      type: 'steps',
      items: [
        {
          title: 'Open the dungeon menu',
          text: `The command takes you to the Dungeon Master at spawn. Click the NPC, then click **${C.name}** to see its gear, lives and rewards.`,
          command: '/dungeon',
        },
        {
          title: 'Pick how to play',
          text: '**Play solo** starts at once. **Party** lets you invite friends with `/dungeon invite <player>`. **Quick join** finds other players.',
        },
        {
          title: 'Go',
          text: `Play solo starts by itself. In a party the leader types \`/dungeon start\`. After ${DELVE_RULES.startCountdownSeconds} seconds you stand on the first floor.`,
        },
      ],
    },
    { type: 'h2', text: 'Follow the light' },
    {
      type: 'list',
      items: [
        'The **boss bar** and the sidebar say what to do. The **action bar** has an arrow to your target.',
        'The **glowing floor** leads the way. `/dungeon trail` hides it if you prefer.',
        'Stuck? `/dungeon guide` shows your goal, tips and lives.',
      ],
    },
    { type: 'h2', text: 'Floor 1 in one minute' },
    {
      type: 'list',
      items: [
        'Someone with a **!** over the head asks for help. Walk up to them, beat the waves they name, then go back to them (now a **?**). They heal you, give you XP, and a chest appears.',
        'Help Old Wick clear the plaza (2 waves). He gives 100 XP.',
        'Purge the Root Mound (3 waves), then defeat the Necromancer, the first warden. Its door opens when it falls.',
        'Help Mira the Smith clear the east hall (2 waves, 120 XP). The bone cache is optional.',
      ],
    },
    {
      type: 'p',
      text: 'Later floors bring **escorts**: walk close to the one you escort, and when a **root** grabs them, break it while you fight the wave. Each escort has two save points on the way. Every floor has a warden, a boss from another dungeon, and its chest glows where it falls. The whole route is on [The Rootbound Foundry](/wiki/rootbound-foundry#floor-by-floor).',
    },
    { type: 'h2', text: 'When you fall' },
    {
      type: 'p',
      text: `You watch for ${DELVE_RULES.respawnSeconds} seconds, then come back at the last checkpoint with ${DELVE_RULES.protectionSeconds} seconds of protection. The party loses one life. When the pool is empty and nobody is standing, the run is over, but you keep what you looted.`,
    },
    { type: 'h2', text: `${C.boss} and the vault` },
    {
      type: 'p',
      text: `${C.boss} wakes on the crater floor once the whole party gathers at its cradle. At 75%, 50% and 25% health its plates lock: stand on the coolant vents for 18 seconds to open them. Every 9 seconds the floor glows orange: get off it. Then the vault opens for ${DELVE_REWARDS.vaultMinutes} minutes. Your first clear ever gives ${C.firstClear.points} points, ${C.firstClear.keys} and the trophy **${C.firstClear.trophy}**.`,
    },
    {
      type: 'callout',
      tone: 'tip',
      text: `Want out? \`/dungeon leave\`. Alone you go at once. In a party everyone leaves together when all agree, or after ${DELVE_RULES.leaveVoteMinutes} minutes anyway. Lost connection? Come back within ${DELVE_RULES.rejoinMinutes} minutes and you are back in.`,
    },
  ],
}
