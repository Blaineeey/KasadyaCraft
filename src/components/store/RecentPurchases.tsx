import Panel from '@/components/ui/Panel'
import { getRecentPurchases, timeAgo } from '@/lib/recent-purchases'
import PlayerHead from './PlayerHead'
import s from './StorePage.module.css'

/**
 * "Recent buyers" on /store: the newest completed Tebex payments (web store + direct payments recorded in Tebex)
 * as cards with each player's head, refreshed every minute on the server. Hidden when TEBEX_PLUGIN_SECRET is not
 * set or Tebex is down. Data and privacy rules: src/lib/recent-purchases.ts. Owner: STORE ENGINEER.
 */
export default async function RecentPurchases({ className }: { className?: string }) {
  const list = await getRecentPurchases(8)
  if (!list) return null
  const now = Date.now()

  return (
    <Panel
      as="section"
      id="latest"
      material="darkwood"
      padding="sm"
      title="Recent buyers"
      titleAs="h3"
      titleIcon="player"
      className={className}
    >
      {list.length === 0 ? (
        <p className={s.buyersEmpty}>Nothing yet. Your name could be the first one here.</p>
      ) : (
        <ol className={s.buyers} aria-label="Recent buyers, newest first">
          {list.map((p) => (
            <li key={p.id} className={s.buyer}>
              <span className={s.buyerSlot}>
                <PlayerHead name={p.player} size={48} />
              </span>
              <strong className={s.buyerName}>{p.player}</strong>
              <span className={s.buyerItems}>
                bought{' '}
                {p.lines.map((l, i) => (
                  <span key={`${l.name}-${i}`}>
                    {i > 0 ? (i === p.lines.length - 1 ? ' and ' : ', ') : null}
                    <span className={s.buyerItem}>{l.name}</span>
                    {l.quantity > 1 ? ` ×${l.quantity}` : null}
                  </span>
                ))}
              </span>
              {p.date ? (
                <time className={s.buyerTime} dateTime={p.date}>
                  {timeAgo(p.date, now)}
                </time>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}
