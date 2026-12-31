import type { WikiPage } from '@/lib/content'

/*
 * Sources (2026-12-08): KasadyaGrave 1.0.0 (own plugin, Desktop\MC SERVER\KasadyaGrave), config.yml:
 *   worlds [world, world_nether, world_the_end]; expire-minutes 120; keep-xp true (first opener gets the XP);
 *   teleport.cooldown-minutes 60, warmup-seconds 3, blocked-worlds [delves, dungeons, mossfall];
 *   kasadyagrave.tp on LuckPerms group vip+ (mvp, mvp+, mvp++ inherit it); death-messages for everyone except in delves;
 *   time-zone Asia/Manila. Graves were the Nexo furniture "Bin" (ec_summer_v3_bin) and can not be broken.
 * 2026-12-30 KasadyaGrave 1.2.0 (owner: "make the /grave item as chest type cause it has a lot of bug"): a grave is a real chest
 *   block (single, faces where you came from, hologram 2.05 above). Right-click opens the loot window (sneak = take all), hits
 *   show the hint (Bedrock: a tap opens it). It can not be broken, blown up, emptied or filled by hoppers, and no chest can be
 *   placed right next to it (no double chest). Old Bin graves turn into chests when their chunk loads.
 * Owner decisions 2026-12-08: only the Wild (not spawn, the PvP field, the duel pit, Mossfall, plots, the Mall or dungeons),
 * graves are NOT protected, /grave tells you where yours is (owner changed the paper note to /grave the same day),
 * VIP+ and up teleport with a 1 hour cooldown, 2 hour expiry,
 * every death message visible to all.
 * Soulbound items (AE keep-on-death, Holy White Scroll) are taken out before the grave is made, so they stay with you.
 * Combat: KasadyaGuard blocks /grave while you are combat tagged (combat-allowed-commands).
 */
export const graves: WikiPage = {
  slug: 'graves',
  title: 'Graves',
  summary: 'Die in the Wild, Nether or End and your items wait in a grave for 2 hours. Anyone can loot it, so get back fast.',
  icon: 'skull',
  category: 'basics',
  order: 3,
  updated: '2026-12-30',
  keywords: ['grave', 'graves', '/grave', '/grave tp', 'death', 'die', 'died', 'items', 'drop', 'loot', 'where did i die', 'death location', 'death message', 'keep inventory'],
  related: ['world-and-warps', 'ranks', 'rules'],
  body: [
    {
      type: 'p',
      text: 'When you die in **the Wild, the Nether or the End**, your items and XP do not fall on the ground. They go into a grave, a chest with your name floating above it, right where you died.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Find your grave', text: 'Type `/grave`. It shows the world and the X, Y, Z of your grave, how many blocks away it is and in which direction, how many items are left, when you died and when the grave is cleared. When you respawn, the chat reminds you.', command: '/grave' },
        { title: 'Get there', text: 'Walk back, or with **VIP+** or higher use `/grave tp` to teleport there (once an hour).' },
        { title: 'Open the grave', text: 'Right-click the grave to open it and take your items. **Sneak + right-click** takes everything at once and puts your armour back on. On Bedrock you can also tap the grave.' },
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Graves are not protected',
      text: 'Anyone who finds your grave can open it and take your items. You get a message when someone starts looting it, and another one when it is empty. The first player to open a grave also gets the XP in it.',
    },
    { type: 'h2', text: 'How long a grave stays' },
    {
      type: 'p',
      text: 'A grave stays for **2 hours**. The text above it shows who died, when, and when the grave is cleared (Philippine time). After that the grave and everything still in it are gone for good. An empty grave disappears straight away.',
    },
    { type: 'h2', text: 'Where you get a grave' },
    {
      type: 'table',
      head: ['Place', 'When you die'],
      rows: [
        ['The Wild, Nether and End', 'Your items and XP go into a grave'],
        ['Spawn, the PvP field, duels and the Shopping Mall', 'You keep your items'],
        ['Lab of Horrors and the delves', 'You keep your items and XP'],
        ['Mossfall Ruins and the plot world', 'No grave: your items drop where you die'],
      ],
    },
    {
      type: 'p',
      text: 'If you die in lava, in the void or somewhere with no room, the grave goes on the nearest safe spot close by. In the rare case that there is none, your items drop like before and the chat tells you.',
    },
    { type: 'h2', text: 'Commands' },
    {
      type: 'commands',
      items: [
        { command: '/grave', description: 'List your graves: where they are, how many items are left and when they are cleared.' },
        { command: '/grave tp [number]', description: 'Teleport to your grave. Once an hour, with a 3 second warm-up: do not move or get hit.', rank: 'vip-plus' },
      ],
    },
    {
      type: 'p',
      text: '`/grave tp` does not work from inside a dungeon, a delve or Mossfall Ruins, and like every command it is blocked while you are in combat.',
    },
    { type: 'h2', text: 'Death messages' },
    {
      type: 'p',
      text: 'Every death is shown to everyone in chat with a ☠, so you know when someone falls in the Wild (and so does everyone else). Deaths inside the delves stay hidden.',
    },
    { type: 'h2', text: 'Good to know' },
    {
      type: 'list',
      items: [
        'You can only take items out of a grave. You cannot put anything in.',
        'Graves cannot be broken, blown up or moved, and hoppers cannot take anything out. Open them instead.',
        'You cannot place a chest right next to a grave.',
        'Items that stay with you when you die (soulbound items, for example from a Holy White Scroll) stay with you. They are not put in the grave.',
        'Run `/grave` again on the way: the distance and direction update from where you stand.',
        'Died more than once? `/grave` lists every grave you still have, numbered. `/grave tp 2` teleports to the second one.',
      ],
    },
  ],
}
