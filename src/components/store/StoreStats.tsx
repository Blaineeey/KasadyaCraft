import PixelIcon from '@/components/ui/PixelIcon'
import { getDiscordCounts } from '@/lib/discord'
import { site } from '@/lib/site'
import { CHECKOUT_MODE } from '@/lib/store'
import PlayersOnlineStat from './PlayersOnlineStat'
import s from './StorePage.module.css'

const n = new Intl.NumberFormat('en-US')

/**
 * The row of stat cards under the /store hero: players online (live), Discord members, web store status.
 * Owner: STORE ENGINEER.
 */
export default async function StoreStats() {
  const discord = await getDiscordCounts()
  const webOpen = CHECKOUT_MODE !== 'off'

  return (
    <ul className={s.stats} aria-label={`${site.name} at a glance`}>
      <li className={s.stat}>
        <span className={s.statIcon} aria-hidden="true">
          <PixelIcon name="player" size={32} />
        </span>
        <span className={s.statBody}>
          <span className={s.statLabel}>Players online</span>
          <PlayersOnlineStat />
        </span>
      </li>

      <li className={s.stat}>
        <a className={s.statLink} href={site.discord} target="_blank" rel="noopener noreferrer">
          <span className={s.statIcon} aria-hidden="true">
            <PixelIcon name="chat" size={32} />
          </span>
          <span className={s.statBody}>
            <span className={s.statLabel}>Discord members</span>
            {discord ? (
              <>
                <span className={s.statValue}>{n.format(discord.members)}</span>
                <span className={s.statSub}>
                  <span className={s.statDot} aria-hidden="true" />
                  {n.format(discord.online)} online now
                </span>
              </>
            ) : (
              <>
                <span className={s.statValue}>Join us</span>
                <span className={s.statSub}>Chat, events and support</span>
              </>
            )}
          </span>
        </a>
      </li>

      <li className={s.stat}>
        <span className={s.statIcon} aria-hidden="true">
          <PixelIcon name="chest" size={32} />
        </span>
        <span className={s.statBody}>
          <span className={s.statLabel}>Web store</span>
          <span className={s.statValue} data-tone={webOpen ? 'go' : 'wait'}>
            {webOpen ? 'Open' : 'Soon'}
          </span>
          <span className={s.statSub}>{webOpen ? 'Tebex checkout, US$' : 'Opening soon, in US$'}</span>
        </span>
      </li>
    </ul>
  )
}
