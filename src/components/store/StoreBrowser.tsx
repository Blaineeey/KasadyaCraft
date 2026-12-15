'use client'

import { saleCategories, saleItemsIn } from '@/lib/store'
import PackageTile from './PackageTile'
import { useStore } from './StoreProvider'
import s from './StoreBrowser.module.css'

/**
 * The store's item window: a grey inventory container showing the category picked in CategoryNav
 * (creative-inventory tabs on top of this window on phones, the sidebar list on wide screens).
 * Only what is for sale on the web store (owner 2026-12-09): ranks, crate keys, set bundles. In-game items are left out.
 * Deep links: /store#ranks, /store#keys, /store#bundles (handled in StoreProvider).
 * Owner: STORE ENGINEER.
 */
export default function StoreBrowser() {
  const { category } = useStore()

  return (
    <div className={s.window}>
      {saleCategories.map((c) => {
        const items = saleItemsIn(c.id)
        return (
          <section
            key={c.id}
            role="tabpanel"
            id={`store-panel-${c.id}`}
            aria-labelledby={`store-tab-${c.id}`}
            hidden={c.id !== category}
            className={s.panel}
            tabIndex={0}
          >
            <div className={s.panelHead}>
              <h3 className={s.panelTitle}>{c.name}</h3>
              <p className={s.panelBlurb}>{c.blurb}</p>
            </div>
            {items.length > 0 ? (
              <ul className={s.grid} aria-label={`${c.name}: ${items.length} items`}>
                {items.map((item) => (
                  <PackageTile key={item.id} item={item} />
                ))}
              </ul>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
