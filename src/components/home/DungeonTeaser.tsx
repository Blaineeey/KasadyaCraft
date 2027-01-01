import { CHAMBER_KEYS } from '@/content/guides/facts'
import { DELVE_LIST, DELVE_REWARDS, DELVE_RULES, livesFor, TOWER, towerLivesFor } from '@/content/wiki/delve-facts'
import { ItemIcon, PixelButton, Slot, SlotGrid } from '@/components/ui'
import BossFight from './BossFight'
import s from './DungeonTeaser.module.css'

/**
 * Lab of Horrors teaser. Every fact comes from the in-game dungeon codex and
 * locksmith menus (plugins/DeluxeMenus/gui_menus/DUNGEON/Codex.yml, Locksmith.yml); Chamber Keys come from the Dungeon Merchant
 * (24 / 40 / 64 Key Fragments since the dungeon loot rework, owner 2026-12-28: CHAMBER_KEYS in src/content/guides/facts.ts).
 * Below it, the delve The Rootbound Foundry and the Endless Tower that took Gloomhold Keep's place (2026-12-28): names, difficulty, twist, boss,
 * gear, lives and points from src/content/wiki/delve-facts.ts (DELVES, TOWER).
 * KasadyaDelves 1.12.4 (2026-12-22): /dungeon outside a dungeon takes players to the Dungeon Master NPC (warp dungeon); the menu opens by clicking the NPC.
 * Owner: INTERACTIVITY ENGINEER.
 */

const FACTS = [
  { k: 'Players', v: '1 to 5' },
  { k: 'Rooms', v: '7, then the boss' },
  { k: 'Time limit', v: 'None' },
  { k: 'If you die', v: 'Back to the last door' },
]

const MOBS = [
  'Infected Scientist',
  'Uncaged Subject',
  'Half-Converted Researcher',
  'Converted Undead',
  'Silver Parasite',
  'Confused Hextechnologist',
  'Draedon Disciple',
]

export default function DungeonTeaser() {
  return (
    <div className={s.wrap}>
      <div className={s.intro}>
        <p className={s.eyebrow}>Dungeon</p>
        <h2 id="home-dungeon" className={s.title}>
          Lab of Horrors
        </h2>
        <p className={s.quote}>&ldquo;When science goes wrong...&rdquo;</p>
        <p className={s.lead}>
          A wrecked lab that still smells of what happened there. Clear seven rooms, slay the Disciple, then face Draedon. Each door opens once its room is
          clear.
        </p>

        <dl className={s.facts}>
          {FACTS.map((f) => (
            <div key={f.k} className={s.fact}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>

        <ol className={s.howto}>
          <li>
            Go to the lab with <code className="kc-cmd-inline">/warp dungeon</code>.
          </li>
          <li>Click the Dungeon Master, then Lab of Horrors, and play solo or with friends.</li>
          <li>
            Check what drops where with <code className="kc-cmd-inline">/dungeoninfo</code>.
          </li>
          <li>
            Trade {CHAMBER_KEYS.map((k) => k.recipe[0].count).join(', ')} Key Fragments for a Diamond, Emerald or Star Chamber Key at the Dungeon Merchant (
            <code className="kc-cmd-inline">/warp dungeon</code>). Keys open the raid chests behind Draedon.
          </li>
        </ol>

        <details className={s.bestiary}>
          <summary>Who lives in the lab?</summary>
          <ul>
            {MOBS.map((m) => (
              <li key={m}>{m}</li>
            ))}
            <li className={s.bossLine}>Draedon (boss)</li>
          </ul>
        </details>

        <div className={s.keys}>
          <SlotGrid label="Chamber keys" title="Chamber keys" columns={3}>
            {CHAMBER_KEYS.map((k) => (
              <Slot
                key={k.name}
                label={k.name}
                art={<ItemIcon item={k.picture} size={32} />}
                rarity="rare"
                lines={[
                  `Opens ${k.opens.startsWith('E') ? 'an' : 'a'} ${k.opens} (${k.items} items).`,
                  `Dungeon Merchant: ${k.recipe[0].count} Key Fragments.`,
                ]}
              />
            ))}
          </SlotGrid>
        </div>

        <div className={s.ctas}>
          <PixelButton href="/wiki/dungeon" variant="redstone" icon="skull">
            Dungeon guide
          </PixelButton>
          <PixelButton href="/guides/first-dungeon" variant="stone" icon="book">
            Your first run
          </PixelButton>
        </div>
      </div>

      <div className={s.side}>
        <p className={s.sideLabel}>Try the boss fight (website edition)</p>
        <BossFight />
        <p className={s.sideNote}>
          The real Draedon has 2,048 health, a close-range Wave of Pain, Soul Blast and Sonic Boom, and he summons lab subjects to help. At 80, 50, 25 and 10%
          he floats up and rains soul lanterns. From 50% he calls Lost Souls: every one you kill hits him hard.
        </p>
      </div>

      <section className={s.delves} aria-labelledby="home-delves">
        <p className={s.eyebrow}>More dungeons</p>
        <h2 id="home-delves" className={s.delvesTitle}>
          The delve and the tower
        </h2>
        <p className={s.lead}>
          The delve has five floors and a boss, and the boss bar, an arrow and a glowing floor show the way: go alone or bring up to{' '}
          {DELVE_RULES.maxPlayers - 1} friends. The Endless Tower has no top: climb floor after floor with any number of friends. On Java or Bedrock.
        </p>
        <ul className={s.delveCards}>
          {DELVE_LIST.map((d) => (
            <li key={d.id} className={s.delveCard} data-delve={d.id}>
              <h3 className={s.delveName}>{d.name}</h3>
              <p className={s.delveAbout}>{d.about}</p>
              <dl className={s.delveFacts}>
                <div>
                  <dt>Difficulty</dt>
                  <dd>{d.difficulty}</dd>
                </div>
                <div>
                  <dt>Boss</dt>
                  <dd>{d.boss}</dd>
                </div>
                <div>
                  <dt>Twist</dt>
                  <dd>{d.twist}</dd>
                </div>
                <div>
                  <dt>Points</dt>
                  <dd>{d.points} per clear</dd>
                </div>
              </dl>
              <p className={s.delveGear}>Gear: {d.gear}</p>
              <PixelButton href={`/wiki/${d.slug}`} variant="stone" icon="spawner">
                {d.name}
              </PixelButton>
            </li>
          ))}
          <li className={s.delveCard} data-delve="tower">
            <h3 className={s.delveName}>{TOWER.name}</h3>
            <p className={s.delveAbout}>{TOWER.about}</p>
            <dl className={s.delveFacts}>
              <div>
                <dt>Difficulty</dt>
                <dd>Harder every floor</dd>
              </div>
              <div>
                <dt>Bosses</dt>
                <dd>Every {TOWER.bossEvery}th floor</dd>
              </div>
              <div>
                <dt>Themes</dt>
                <dd>
                  {TOWER.themes.length}, a new one every {TOWER.themeEvery} floors
                </dd>
              </div>
              <div>
                <dt>Checkpoints</dt>
                <dd>Every {TOWER.checkpointEvery} floors</dd>
              </div>
            </dl>
            <p className={s.delveGear}>
              Lives: {towerLivesFor(1)} alone, {TOWER.livesPerExtraPlayer} more per extra player. {TOWER.timeLimitMinutes} minutes a climb.
            </p>
            <PixelButton href={`/wiki/${TOWER.slug}`} variant="stone" icon="flag">
              {TOWER.name}
            </PixelButton>
          </li>
        </ul>
        <ol className={s.howto}>
          <li>
            <code className="kc-cmd-inline">/dungeon</code> takes you to the Dungeon Master at spawn. Click the NPC and pick a delve. For the tower,
            click the Tower Master (<code className="kc-cmd-inline">/dungeon tower</code> takes you there).
          </li>
          <li>
            In the delve the party shares {livesFor(1)} lives alone, {DELVE_RULES.livesPerPlayer} more per extra player. You keep your items when you die, in
            the delve and in the tower.
          </li>
          <li>
            Beat the delve&apos;s boss for points, the vault and a chance at a crate key or a Recipe Scroll ({DELVE_REWARDS.paidClearsPerDay} paid clears a
            day). Every {TOWER.milestone.every}th floor of the tower pays coins and rolls for a Recipe Scroll of its theme.
          </li>
        </ol>
        <div className={s.ctas}>
          <PixelButton href="/wiki/delves" variant="redstone" icon="boss">
            Delves guide
          </PixelButton>
          <PixelButton href="/guides/first-delve" variant="stone" icon="book">
            Your first delve
          </PixelButton>
        </div>
      </section>
    </div>
  )
}
