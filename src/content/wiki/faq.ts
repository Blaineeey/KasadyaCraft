import { COMBAT_PEARL_COOLDOWN_SECONDS, COMBAT_TAG_SECONDS, VERSIONS } from '@/content/guides/facts'
import { DELVE_RULES, DELVES, livesFor, TOWER, towerLivesFor } from '@/content/wiki/delve-facts'
import type { WikiPage } from '@/lib/content'
import { site } from '@/lib/site'
import { CHECKOUT_MODE } from '@/lib/store'
import { VOTE_PARTY_TEXT, VOTE_REWARD_TEXT, voteRewards, voteSites } from '@/lib/vote'

/*
 * Answers summarise facts verified for the other wiki pages (see their source notes) plus:
 * - 2026-12-06: KasadyaForms 1.0.0: Bedrock players get Bedrock forms for the menus (survival + hub), /bedrockmenus chest|forms
 * - 2026-12-07: KasadyaForms 1.1.1 + KasadyaLook pack 1.0.11 (Geyser extension): survival forms get tabs, side pages, shop
 *   cards, balance; chat command panel (tap types the command, Enter runs it: a pack cannot send chat by itself)
 * - 2026-12-07 07:57: KasadyaForms 1.2.0 on the hub: selector with the servers on the right, Discord/Website/Rules/Spawn on
 *   the left; pack 1.0.13: chat panel one column top to bottom (no scrolling: it crashed Bedrock), logo after the tabs
 * - Velocity proxy online-mode true, no Geyser (CHANGELOG infra + cutover entries)
 * - ViaVersion/ViaBackwards 5.12.3 live on hub + survival since the 2026-11-25 05:13-05:19 restarts: 1.21.11 and
 *   26.x clients connect (VERSIONS in src/content/guides/facts.ts); the pack is made for site.recommendedVersion
 * - survival server.properties require-resource-pack=true; hub sends no pack
 * - CombatLogX default-timer 10, punish.yml kill on disconnect
 * - Voting: KasadyaVote config.yml + NuVotifier (numbers from src/lib/vote.ts)
 * - Dungeon answers (2026-11-26): Lab of Horrors general.yml DeathLimit none / MinPlayer 1 / MaxPlayer 5 (see ./dungeon.ts);
 *   the delves from KasadyaDelves 1.0.0 (./delve-facts.ts: lives, gear, difficulty, config.yml bedrock factors,
 *   RunImpl.telegraphTicks 30 / 40 ticks, API rule 11: everything a player needs works with fake blocks, particles,
 *   boss bar, action bar, chat and menus). Monster counts scale with the party (balance.json waves_by_party).
 * - 2026-11-27: fly time (tempfly.sk + KasadyaPlotFly, see ./plots.ts), fishing (./fishing.ts), chat filter (./chat.ts),
 *   delve run cooldown 5 minutes (./delve-facts.ts)
 * - 2026-11-28: ranks are sold only on the web store, in US dollars, any rank directly, upgrades cost the difference;
 *   /ranks is a showcase; Tokens no longer buy ranks (src/lib/store.ts header). "Opening soon" while CHECKOUT_MODE is off.
 * - 2026-12-09: Simple Voice Chat (owner chose it): voicechat-bukkit 2.6.27 on survival + voicechat-velocity 2.6.26 on the proxy
 *   (proxy UDP 25565 -> survival). Proximity voice + groups; force_voice_chat off (playing without the mod is fine); the hub has
 *   no voice chat; Bedrock cannot use it. Default key V opens the voice chat menu.
 * - 2026-12-12 (TPS set, live after the survival restart): RoseStacker 1.5.42 (/root/stack/rsconfig.py): enabled-worlds world,
 *   world_nether, world_the_end, PlotWorld; mythicmobs-allow-stacking false; dont-stack-custom-named true; tamed + different owners
 *   never; off for VILLAGER ZOMBIE_VILLAGER IRON_GOLEM ARMADILLO BEE PIGLIN FROG TURTLE (+ bosses/rare mobs); kill-entire-stack-on-death
 *   false, whole stack on FALL LAVA FIRE FIRE_TICK HOT_FLOOR DROWNING SUFFOCATION CONTACT VOID (until 2026-12-12 12:30); drop-accurate-items/exp true;
 *   CHICKEN multiply-egg-drops, SHEEP shear-all-sheep-in-stack; no item/block/spawner stacking (UpgradeableSpawners keeps its own
 *   "Skeleton - 3x" stacks). ClearLag mob-breeding-limiter: 40 mobs within 16 blocks. Tested in a throwaway server 2026-12-12.
 * - 2026-12-12 12:30 LIVE (owner: "every killed in a stacked mobs will kill maximum of 20 mobs so the vanilla xp farms still works"):
 *   RoseStacker kill-entire-stack-on-death-conditions [] + multikill-enabled true, multikill-amount 20, player-only false (rs reload, no
 *   restart; backup /root/launch/backups/before-rs-multikill-2026-12-12-1230). Tested: stack of 50 -> player kill 30 -> fall kill 10.
 * - 2026-12-16 KasadyaFarmStack 1.0.0: RoseStacker ARMADILLO stacking on (max 256), SILVERFISH max 256 (so armadillos merge now).
 * - 2026-12-19 KasadyaFarmStack 1.1.1 chunk mob cap (owner: "1k max mobs in total per chunks"; live with the survival restart of
 *   /root/farmstack/golive-cap.sh): max 1000 vanilla mobs per chunk in world/world_nether/world_the_end/PlotWorld, stacks counted one
 *   by one; a full chunk gets no spawns, spawner mobs, breeding, eggs, Infested silverfish or stack merges from the next chunk; nothing
 *   is removed; MythicMobs/NPCs/pets not counted; /summon, plugins and mob conversions never blocked. Sandbox test/cap.js.
 * - KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens
 *   by clicking the NPC. solo, lab and the other start words only work next to the Dungeon Master.
 * - Dungeon loot rework (owner 2026-12-28): Gloomhold Keep is gone; the Endless Tower (./delve-facts.ts TOWER, KasadyaDelves 1.15.0) took its
 *   place: TowerGuard keeps inventory and XP, any party size; b14 (owner 2026-12-28 "dont allow any shortcut on dungeon like /dungeon tower"):
 *   the tower starts only at the Dungeon Master, like the other dungeons.
 */
const C = DELVES.rootbound

export const faq: WikiPage = {
  slug: 'faq',
  title: 'FAQ',
  summary: 'Quick answers to the questions new players ask most: versions, Bedrock, the resource pack, land, money, ranks, PvP and more.',
  icon: 'question',
  category: 'help',
  order: 1,
  updated: '2026-12-29',
  keywords: [
    'faq',
    'questions',
    'help',
    'bedrock',
    'version',
    'cracked',
    'resource pack',
    'pvp',
    'keep inventory',
    'grave',
    'combat log',
    'vote',
    'real money',
    'dungeon',
    'delve',
    'solo',
    'fly',
    'fishing',
    'muted',
    'filter',
    '/ah',
    'auction',
    'voice chat',
    'voice',
    'mic',
    'simple voice chat',
    'stack',
    'stacked mobs',
    'mob stacking',
    'breeding',
    'lag',
    'mob limit',
    'mob cap',
    'chunk limit',
    'mob farm',
  ],
  related: ['features', 'commands', 'rules', 'world-and-warps', 'guilds'],
  body: [
    { type: 'h2', text: 'Joining' },
    { type: 'h3', text: 'What is the IP and version?' },
    {
      type: 'p',
      text: `The address is \`${site.address}\` on **Java Edition 1.21.x**, with **${site.recommendedVersion}** recommended because our resource pack is made for it. Newer versions like 1.21.11 and 26.1 connect too. In fact anything from ${VERSIONS.oldest} to ${VERSIONS.newest} gets in. Step by step help is on [How to join](/play).`,
    },
    { type: 'h3', text: 'Can I play on Bedrock (phone, console, Windows Bedrock)?' },
    {
      type: 'p',
      text: `Yes, on phones, tablets and Windows: address \`${site.address}\`, port \`${site.bedrockPort}\`. No password needed, and your name gets a dot in front. Consoles need a helper app such as BedrockConnect. Bedrock gets its own resource packs with our custom items (3D weapons too), armor, rank tags, sounds, dungeon monsters and pets. On Bedrock, some monsters use simpler look-alike models. Menus open as Bedrock menus made for touch, with tabs along the top to jump between menus and the shop items as cards (\`/bedrockmenus chest\` gives you the chest view instead). The chat has a panel with the main commands: tap one, then press Enter.`,
    },
    { type: 'h3', text: 'Is there voice chat?' },
    {
      type: 'p',
      text: 'Yes, in Survival on Java Edition, with the free **Simple Voice Chat** mod. Install it for your Minecraft version (Fabric, NeoForge, Forge or Quilt; it is on Modrinth and CurseForge), then join as usual: you hear the players near you. Press **V** for its menu, where you set your microphone and can make or join a group to talk with friends anywhere. Bedrock cannot use it, because Minecraft Bedrock has no voice chat mods. Without the mod you play normally, you just do not hear anyone.',
    },
    { type: 'h3', text: 'Do I need a paid Minecraft account?' },
    {
      type: 'p',
      text: 'No. Paid accounts log in automatically. Without one you type `/register <password> <password>` the first time and `/login <password>` after that. Names of paid accounts are reserved for their owners.',
    },
    { type: 'h3', text: 'I forgot my password. What now?' },
    { type: 'p', text: 'Ask staff on Discord to reset your account. You can change a password you still know with `/changepassword <old> <new>`.' },
    { type: 'h3', text: 'Do I need the resource pack?' },
    {
      type: 'p',
      text: 'Yes, Survival needs it for the custom items, dungeon mobs and menus. The game asks with two buttons: click **Proceed**. Disconnect takes you off the server. Clicked it by accident? Rejoin and pick Proceed. To skip the question, go to Multiplayer, select the server, click Edit and set Server Resource Packs to Enabled. On Bedrock, Minecraft downloads our Bedrock packs (about 9 MB) the first time you join: accept them when asked.',
    },
    { type: 'h3', text: 'I joined but I am in a plaza. Where is Survival?' },
    {
      type: 'p',
      text: 'That is the hub. Walk through the portal, click the Survival Guide NPC, use the compass in the middle hotbar slot (key 5), or type `/survival`.',
    },
    { type: 'h3', text: 'Why can I not leave the spawn at the start?' },
    {
      type: 'p',
      text: 'New players stay at the spawn until they have talked to the Guide and started the Overgrown Outpost (`/dungeon starter`). Follow the gold arrow: it takes a few minutes. After 20 minutes the Wild opens anyway. `/tutorial` shows what to do next.',
    },
    { type: 'h2', text: 'Playing' },
    { type: 'h3', text: 'How do I protect my stuff?' },
    {
      type: 'p',
      text: 'Claim a plot with `/plot auto`. Everything on it is protected. In the Wild the only protected land is guild land: a guild claims 3 × 3 chunks there for $3,000,000 from its guild bank, and can grow it one chunk at a time. See [Plots](/wiki/plots) and [Guilds](/wiki/guilds).',
    },
    { type: 'h3', text: 'Do I keep my items when I die?' },
    {
      type: 'p',
      text: 'You keep them at spawn (including the PvP field and duels), in the Shopping Mall and inside the Lab of Horrors, the delve and the Endless Tower. In the Wild, Nether and End your items go into a grave for 2 hours, and `/grave` shows where it is. Anyone can loot a grave, so hurry. On plots and in Mossfall Ruins your items drop on the spot. See [Graves](/wiki/graves).',
    },
    { type: 'h3', text: 'Is there PvP?' },
    {
      type: 'p',
      text: `Yes, in the Wild, the Nether and the End, in [Mossfall Ruins](/wiki/mossfall-ruins) outside its safe spots, and at \`/warp pvp\` and in duels at \`/warp duel\` (you keep your items at both). The rest of spawn and the Mall are safe zones. A fight with a player puts you in combat for ${COMBAT_TAG_SECONDS} seconds: no commands, no safe zone and no elytra. Ender pearls still work in the Wild, the Nether and the End, with a ${COMBAT_PEARL_COOLDOWN_SECONDS}-second cooldown after each throw, but not anywhere else. If you log out in combat, you die.`,
    },
    { type: 'h3', text: 'Why can my animals not breed on my plot?' },
    {
      type: 'p',
      text: 'The plot world blocks breeding, spawn eggs, natural mob spawning and spawner mobs. Build animal and mob farms in the Wild.',
    },
    { type: 'h3', text: 'Why does a mob have a number over its head, like 12x?' },
    {
      type: 'p',
      text: 'To keep the server fast, mobs of the same kind standing close together in the Wild, the Nether, the End and on plots merge into one mob with a number. Each kill takes up to 20 mobs from the stack at once, whatever kills them (your sword, a fall, lava, fire, magma or drowning), and each of them drops its own loot and XP, so mob and XP farms still work. A chicken stack lays eggs for every chicken, and shearing a sheep stack shears every sheep. These never merge: mobs with a name tag, tamed pets, villagers, zombie villagers, iron golems, bees, piglins, frogs, turtles, bosses, and every monster in the dungeons, the delves and Mossfall Ruins. Spawner mobs keep their own stacks. Animals stop breeding when 40 mobs already stand within 16 blocks.',
    },
    { type: 'h3', text: 'Why did my farm stop making mobs?' },
    {
      type: 'p',
      text: 'One chunk holds at most **1,000 mobs**, and every mob in a stack counts, so a stack of 128 counts as 128. When a chunk is full, no new mobs appear in it: nothing spawns, spawners and spawn eggs make nothing, animals do not breed, and Infested gives no silverfish. Kill some of the mobs and the farm starts again by itself. The animals that run the farm count too: with 1,000 armadillos in the chunk there is no room for a single silverfish. Mobs already in the chunk are never removed, except silverfish that are pushed into a full chunk. This applies in the Wild, the Nether, the End and on plots.',
    },
    { type: 'h3', text: 'Why did my TNT or creeper not break anything?' },
    {
      type: 'p',
      text: 'Explosions break blocks only in the overworld Wild, the Nether and the End. On plots, at spawn, in the Mall and in dungeons they do no block damage.',
    },
    { type: 'h3', text: 'My spawner broke when I mined it. Why?' },
    {
      type: 'p',
      text: 'You need Silk Touch on a diamond or netherite pickaxe. Anything else destroys it. See [Spawners](/wiki/spawners).',
    },
    { type: 'h3', text: 'Can I fly?' },
    {
      type: 'p',
      text: `Yes, on your own plots and plots where you are trusted. Every vote gives ${voteRewards.flyMinutes} minutes of fly time (you can save up to 8 hours), Fly Vouchers from the Vote crate add more, and \`/fly\` turns it on. Time only runs while you are in the air, and flying stops the moment you leave the plot. See [Plots](/wiki/plots#fly-time).`,
    },
    { type: 'h3', text: 'Do I lose my gear if I die in a dungeon?' },
    {
      type: 'p',
      text: `Not in the Lab of Horrors, the delve or the Endless Tower: there you keep your items and XP. Mossfall Ruins is different: it has PvP and you drop everything when you die. In the Lab of Horrors you come back at the last door you reached. In the delve you come back at the last checkpoint, and the party loses one of its shared lives. In the tower the party loses a life too, and without lives left you watch until the floor is cleared. See [Lab of Horrors](/wiki/dungeon), [Delves](/wiki/delves) and [${TOWER.name}](/wiki/${TOWER.slug}).`,
    },
    { type: 'h3', text: 'Which dungeon should I try first?' },
    {
      type: 'p',
      text: `The [Lab of Horrors](/wiki/dungeon) has no limit on deaths, so it is a gentle start. [${TOWER.name}](/wiki/${TOWER.slug}) starts easy and gets harder with every floor, so you climb as far as your gear takes you. The delve [${C.name}](/wiki/${C.slug}) is ${C.difficulty}: netherite or Protection IV diamond armour and a Sharpness IV weapon. The Dungeon Master at spawn shows them all: \`/dungeon\` takes you there.`,
    },
    { type: 'h3', text: 'Can I play the dungeons alone?' },
    {
      type: 'p',
      text: `Yes. The Lab of Horrors and the delve take 1 to 5 players. Go to the Dungeon Master at spawn first (\`/dungeon\` takes you there). For the Lab of Horrors type \`/dungeon solo lab\`, or click Play solo on its page (\`/dungeon lab\`). For the delve type \`/dungeon solo rootbound\`, or click the Dungeon Master and then Play solo. Alone in the delve you get ${livesFor(1)} lives, and the monsters are scaled for one player. The Endless Tower takes any number of players: Climb solo on its page at the Dungeon Master starts a climb alone at once, with ${towerLivesFor(1)} lives.`,
    },
    { type: 'h3', text: 'Do the delves work on Bedrock?' },
    {
      type: 'p',
      text: `Yes. The delves are built so you can play them on Bedrock: everything you need is shown with blocks, particles, the boss bar, the action bar, chat and menus. To make up for touch controls, Bedrock players deal ${DELVE_RULES.bedrockDealtPercent}% more damage and take ${DELVE_RULES.bedrockTakenPercent}% less in the delves, and boss floor warnings last ${DELVE_RULES.floorWarningSecondsBedrock} seconds instead of ${DELVE_RULES.floorWarningSeconds} when a Bedrock player is in the run.`,
    },
    { type: 'h2', text: 'Money and ranks' },
    { type: 'h3', text: 'Is fishing worth it?' },
    {
      type: 'p',
      text: 'Yes: about $1,100 an hour with a starter rod and up to about $2,800 with better rods. Sell at `/fishmarket`, not in `/shop`. See [Fishing](/wiki/fishing).',
    },
    { type: 'h3', text: 'Is there an auction house?' },
    {
      type: 'p',
      text: 'Not an auction, but `/ah` lists everything the shops in the Shopping Mall sell, and you can buy it from anywhere at the shop\u2019s price. Want your items in it? Rent a mall stall. See [Player shops](/wiki/player-shops).',
    },
    { type: 'h3', text: 'Why will the shop not buy my diamond sword?' },
    {
      type: 'p',
      text: 'The server shop only buys raw materials, at 25% of the buy price. Sell gear to players instead. See [Money and the shop](/wiki/economy).',
    },
    { type: 'h3', text: 'How do I get a rank?' },
    {
      type: 'p',
      text:
        CHECKOUT_MODE !== 'off'
          ? 'On our web store: open the [store page](/store), add a rank to your list and check out. You can buy any rank directly, and each one includes the ranks below it. In game, `/ranks` shows every rank and its price. See [Ranks](/wiki/ranks).'
          : 'Ranks are sold on our web store, which is opening soon. You will be able to buy any rank directly, and each one includes the ranks below it. In game, `/ranks` shows every rank and its price. See [Ranks](/wiki/ranks).',
    },
    { type: 'h3', text: 'Can I buy ranks with real money?' },
    {
      type: 'p',
      text:
        CHECKOUT_MODE !== 'off'
          ? 'Yes, and that is the only way now: Tokens no longer buy ranks. Prices are in US dollars on the [store page](/store). Bought a lower rank on the web store before? Then a higher one costs only the difference.'
          : 'Yes, and that is the only way now: Tokens no longer buy ranks. Ranks are sold on our web store, which is opening soon. Prices are in US dollars on the [store page](/store).',
    },
    { type: 'h3', text: 'Can I vote for rewards?' },
    {
      type: 'p',
      text: `Yes. There are **${voteSites.length} vote sites** and every vote gives you **${VOTE_REWARD_TEXT}**. Type \`/vote\` and click a site to get its link in chat, or open the [vote page](/vote). Use your exact Minecraft name on the site and keep one inventory slot free. If you are offline, your vote waits up to ${voteRewards.pendingDays} days.`,
    },
    {
      type: 'p',
      text: `Every ${voteRewards.partyVotes} votes there is a vote party: ${VOTE_PARTY_TEXT}.`,
    },
    { type: 'h2', text: 'Help' },
    { type: 'h3', text: 'How do I report a player or a bug?' },
    {
      type: 'p',
      text: 'Use `/report <player> <reason>` or `/helpop <message>` in game, or message staff on [Discord](https://discord.gg/8DY3eXHnAg). Keep bugs to yourself until they are fixed. See [rules](/wiki/rules).',
    },
    { type: 'h3', text: 'Why did my message change, or why am I muted?' },
    {
      type: 'p',
      text: 'The chat filter fixes caps, blocks links and replaces swear words with stars. Each swear word adds a point for 7 days, and 5 points mean a 30 minute mute. See [Chat and messages](/wiki/chat).',
    },
    { type: 'h3', text: 'Where do I find all the commands?' },
    { type: 'p', text: 'On [Commands](/wiki/commands), or type `/menu` in game.' },
    { type: 'h3', text: 'Something on this wiki is wrong. What now?' },
    {
      type: 'p',
      text: 'Thanks for spotting it! Tell us on [Discord](https://discord.gg/8DY3eXHnAg). Every page shows the date its facts were last checked against the server.',
    },
  ],
}
