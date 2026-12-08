import Panel from '@/components/ui/Panel'
import { getRecentPurchases, timeAgo } from '@/lib/recent-purchases'
import StoreSprite from './StoreSprite'
import s from './StorePage.module.css'

/**
 * "Latest purchases" on /store: the newest completed Tebex payments (web store + direct payments recorded in
 * Tebex), refreshed every minute on the server. Hidden when TEBEX_PLUGIN_SECRET is not set or Tebex is down.
 * Data and privacy rules: src/lib/recent-purchases.ts. Owner: STORE ENGINEER.
 */
export default async function RecentPurchases() {
  const list = await getRecentPurchases(8)
  if (!list) return null
  const now = Date.now()

  return (
    <section id="latest" className={s.section} aria-labelledby="latest-title">
      <h2 id="latest-title" className={s.sectionTitle}>
        <StoreSprite shape="shulker" size={32} /> Latest purchases
      </h2>
      <Panel material="darkwood" padding="sm">
        {list.length === 0 ? (
          <p className={s.recentEmpty}>Nothing yet. Your name could be the first one here.</p>
        ) : (
          <ol className={s.recent} aria-label="Latest purchases, newest first">
            {list.map((p) => {
              const first = p.lines[0]?.item
              return (
                <li key={p.id} className={s.recentRow}>
                  <span className={s.recentSlot} aria-hidden="true">
                    {first ? <StoreSprite shape={first.sprite.shape} tone={first.sprite.tone} size={32} /> : <StoreSprite shape="shulker" size={32} />}
                  </span>
                  <span className={s.recentText}>
                    <strong className={s.recentName}>{p.player}</strong> bought{' '}
                    {p.lines.map((l, i) => (
                      <span key={`${l.name}-${i}`}>
                        {i > 0 ? (i === p.lines.length - 1 ? ' and ' : ', ') : null}
                        <span className={s.recentItem}>{l.name}</span>
                        {l.quantity > 1 ? ` ×${l.quantity}` : null}
                      </span>
                    ))}
                  </span>
                  {p.date ? (
                    <time className={s.recentTime} dateTime={p.date}>
                      {timeAgo(p.date, now)}
                    </time>
                  ) : null}
                </li>
              )
            })}
          </ol>
        )}
      </Panel>
    </section>
  )
}
