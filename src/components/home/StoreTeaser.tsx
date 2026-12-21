import type { CSSProperties } from 'react'
import { PixelButton, RankLogo } from '@/components/ui'
import { CHECKOUT_MODE, STORE_CHECKOUT_URL, formatPrice, listPrice, priceLabel, ranks } from '@/lib/store'
import s from './StoreTeaser.module.css'

/**
 * Store teaser for the home page. Reads everything from src/lib/store.ts (the
 * single source of truth), so ranks, prices and the checkout mode stay in sync
 * with /store. Ranks are sold only on the web store (2026-11-28): their dollar
 * prices show in both modes, with "opening soon" while there is no checkout.
 * Owner: INTERACTIVITY ENGINEER.
 */
export default function StoreTeaser() {
  const webOpen = CHECKOUT_MODE !== 'off'
  const webStore = webOpen ? STORE_CHECKOUT_URL : null

  return (
    <div className={s.chest}>
      <p className={s.eyebrow}>Store</p>
      <h2 id="home-store" className={s.title}>
        Ranks, keys and set bundles
      </h2>

      {ranks.length > 0 ? (
        <ul className={s.ranks} aria-label="Ranks and their web store prices">
          {ranks.map((r) => {
            const price = listPrice(r.web)
            return (
              <li key={r.id} className={s.rank} style={{ '--rank': r.color } as CSSProperties}>
                <RankLogo rank={r.id} scale={3} label={r.name} className={s.logo} />
                {price ? (
                  <>
                    <span className={s.price} aria-hidden="true">
                      {formatPrice(price)}
                    </span>
                    <span className="kc-sr-only">{priceLabel(price)}</span>
                  </>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : null}

      {/* Matches /store, which lists only web store items since 2026-12-09 (owner). */}
      <p className={s.text}>
        Ranks, the Cardael, Eagle Ascendant, Aurion and Star Devourer crate keys and full set bundles are sold on our web store
        {webOpen ? '' : ', which is opening soon'}.
      </p>

      <p className={s.fine}>Set gear is exactly as strong as netherite, never stronger.</p>

      <div className={s.ctas}>
        <PixelButton href="/store" variant="gold" icon="chest">
          See the store
        </PixelButton>
        {webStore ? (
          <PixelButton href={webStore} variant="stone" external>
            Open the web store
          </PixelButton>
        ) : null}
      </div>
    </div>
  )
}
