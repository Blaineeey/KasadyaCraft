import type { WikiPage } from '@/lib/content'
import { voteRewards } from '@/lib/vote'

/*
 * Sources (read-only, 2026-11-25):
 * - plugins/PlotSquared/config/worlds.yml: PlotWorld, plot size 51, road width 17, height 120, min -63 / max 320,
 *   biome forest, economy.use false, natural_mob_spawning false, mob_spawner_spawning false,
 *   event.spawn.egg false / breeding false / custom true
 * - plugins/PlotSquared/config/settings.yml: plot-expiry false
 * - LuckPerms default: plots.plot.1, plots.auto/claim/home/trust/untrust/kick/visit.other, plots.set.home/biome,
 *   plots.permpack.basic (add, remove, deny, delete, clear, merge, info, list...)
 * - QuickShop config: PlotWorld in shop.blacklist-world since 2026-12-14 (shops only in shoppingmall)
 * - Fly time (2026-11-27): Skript tempfly.sk (/fly, /tempfly, cap 480 min, counts only in the air, 10 s no fall damage) +
 *   KasadyaPlotFly (kasadya.plotfly.here: plot owner or trusted, checked 5x a second; leaving the plot = fly off at once).
 * - Fly Vouchers (2026-12-02): Skript flyvoucher.sk, paper items from the vote crate (15 min / 30 min / 1 hour); right-click or
 *   /flyvoucher use adds the time (not used if it would go over the 8 hour cap); tradeable, the server shop refuses lore items.
 * - 2026-12-12 (TPS set, live after the survival restart): server.properties simulation-distance 4 (was 5; 6 before 2026-12-12).
 * - 2026-12-26 KasadyaPlotMerge 1.0.0: /plot merge in two steps (see guides/claim-a-plot.ts); merge size mvp+ 5, mvp++ 6.
 * - 2026-12-30 (owner: "all players can buy extra plot but it cost 500k first plot and only 1 plot is buyable and even prem rank can buy"):
 *   /buyplot (/extraplot) confirm menu, $500,000, once per player, your rank's plot limit +1 for good (also after a rank-up);
 *   button in the /plot menu. Custom crops grow on plots only (wiki/crops.ts).
 */
export const plots: WikiPage = {
  slug: 'plots',
  title: 'Plots',
  summary: 'Your protected base. Everyone gets one free 51 by 51 plot with /plot auto.',
  icon: 'plot',
  category: 'basics',
  order: 3,
  updated: '2026-12-30',
  keywords: ['/buyplot', '/extraplot', 'extra plot', 'buy plot', 'more plots', '/plot auto', '/plot home', '/plot add', '/plot trust', '/plot visit', '/fly', '/tempfly', 'fly time', 'fly voucher', '/flyvoucher', 'plotsquared', 'claim', 'base', 'land', 'protect', 'build'],
  related: ['crops', 'player-shops', 'world-and-warps', 'ranks'],
  body: [
    {
      type: 'p',
      text: 'A plot is your safe base. Nobody can build on it, open your chests or break your stuff unless you add them. Plots are free.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Claim it', text: 'You get the nearest free plot and teleport straight to it.', command: '/plot auto' },
        { title: 'Set your arrival spot', text: 'Stand where you want to arrive and set it as the plot home.', command: '/plot set home' },
        { title: 'Come back any time', text: 'This takes you to your plot from anywhere on Survival.', command: '/plot home' },
      ],
    },
    { type: 'h2', text: 'Plot facts' },
    {
      type: 'table',
      head: ['What', 'Details'],
      rows: [
        ['Size', '51 x 51 blocks. Roads between plots are 17 blocks wide.'],
        ['Height', 'The ground is at Y 120. You can build up to Y 320 and dig down to Y -63.'],
        ['Price', 'Free.'],
        ['How many', '1 for everyone. Ranks add more, see [Ranks](/wiki/ranks). Everyone can buy **one extra plot** for $500,000, see below.'],
        ['Expiry', 'Plots do not expire right now.'],
        ['Biome', 'Forest. Change it with `/plot set biome <biome>`.'],
      ],
    },
    { type: 'h2', text: 'Buy an extra plot' },
    {
      type: 'p',
      text: 'Want one more plot than your rank gives? Type `/buyplot` (or `/extraplot`), or click **Buy Extra Plot** in the `/plot` menu, and confirm. It costs **$500,000** and you can buy it **once**. It adds 1 to your plot limit for good, on any rank, and you keep it when you rank up.',
    },
    {
      type: 'table',
      caption: 'Plots you can own',
      head: ['Rank', 'Without the extra plot', 'With the extra plot'],
      rows: [
        ['Default', '1', '2'],
        ['VIP', '2', '3'],
        ['VIP+', '3', '4'],
        ['MVP', '4', '5'],
        ['MVP+', '5', '6'],
        ['MVP++', '6', '7'],
      ],
    },
    { type: 'p', text: 'After buying, claim the new plot with `/plot auto` as usual.' },
    { type: 'h2', text: 'Friends and helpers' },
    {
      type: 'commands',
      items: [
        { command: '/plot trust <player>', description: 'They can build any time, even while you are offline.' },
        { command: '/plot add <player>', description: 'They can build only while you are online.' },
        { command: '/plot remove <player>', description: 'Take away trust or member access.' },
        { command: '/plot deny <player>', description: 'Ban a player from entering your plot.' },
        { command: '/plot kick <player>', description: 'Kick someone off your plot right now.' },
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      text: 'Only trust people you really know. A trusted player can break and take anything on your plot, and staff cannot always undo it.',
    },
    { type: 'h2', text: 'More plot commands' },
    {
      type: 'commands',
      items: [
        { command: '/plot visit <player>', description: "Visit someone's plot." },
        { command: '/plot info', description: 'Who owns the plot you are standing on, and who is added.' },
        { command: '/plot list mine', description: 'List your plots.' },
        { command: '/plot merge', description: 'Join two of your plots that sit side by side: type it on the first plot, then again on the plot next to it. `/plot merge cancel` stops.' },
        { command: '/plot set biome <biome>', description: 'Change the biome of your plot.' },
        { command: '/buyplot', description: 'Buy one extra plot for $500,000 (once per player).' },
      ],
    },
    {
      type: 'p',
      text: 'Plots are also where the [custom crops](/wiki/crops) grow: plant them in Wooden Planters on your plot.',
    },
    { type: 'h2', text: 'Fly time' },
    {
      type: 'p',
      text: `Every vote gives you **${voteRewards.flyMinutes} minutes of fly time** (see [Voting](/wiki/rewards#voting)). Type \`/fly\` to turn flying on or off. It works only on **your own plots and plots where you are trusted**: on roads, someone else’s plot or anywhere else it will not turn on.`,
    },
    {
      type: 'list',
      items: [
        'Time only counts down while you are in the air. Standing or walking with fly on costs nothing.',
        'Fly over the edge of your plot and flying switches off at once, so nobody can hover over other players’ builds. You take no fall damage for the next 10 seconds.',
        'You can save up to 8 hours. Your time left is in the sidebar, and `/tempfly` shows it in chat.',
        'A **Fly Voucher** from the [Vote crate](/wiki/crates#vote-crate) adds 15 minutes, 30 minutes or 1 hour: right-click it, or hold it and type `/flyvoucher use`. Vouchers are items, so you can also give them away or sell them in a player shop. A voucher that would take you over 8 hours is not used.',
        'Players a plot owner only **added** (not trusted) cannot fly there.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      text: 'Ranks with their own `/fly` (see [Ranks](/wiki/ranks)) fly without using vote fly time.',
    },
    { type: 'h2', text: 'What works on a plot' },
    {
      type: 'table',
      head: ['Thing', 'On your plot?'],
      rows: [
        ['Building, crops, redstone', 'Yes. Auto farms, hopper lines, observer clocks and piston clocks keep running while a player is within about 64 blocks (4 chunks); further away they pause until someone comes back. Only a very fast clock (like a 1-tick clock) gets switched off, sooner when the server is lagging: you see smoke on it. Build it slower and start it again.'],
        ['Chest shops', 'No. Chest shops only work in the Shopping Mall. See [Player shops](/wiki/player-shops).'],
        ['Iron golems and snow golems you build', 'Yes'],
        ['Natural mob spawning', 'No'],
        ['Animal and villager breeding', 'No'],
        ['Spawn eggs', 'No'],
        ['Mobs from spawners', 'No. Spawners only spawn mobs in the Wild, Nether and End.'],
        ['Keep inventory', 'Off'],
        ['Armor stands', 'Nobody can push them with a spear or any other hit, not even you, so the armor on them stays where you put it.'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Mob farms go in the Wild',
      text: 'The plot world blocks mob spawning, breeding and spawner mobs. Plots are for builds and crops. Put mob farms, breeders and spawner grinders in the Wild.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Careful with these two',
      text: '`/plot clear` and `/plot delete` wipe everything on your plot. There is no undo.',
    },
  ],
}
