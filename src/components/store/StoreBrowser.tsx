'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { formatPrice, saleCategories, saleItemsIn, type StoreCategoryId } from '@/lib/store'
import PackageTile from './PackageTile'
import StoreSprite from './StoreSprite'
import { useStore } from './StoreProvider'
import { listTotals } from './totals'
import s from './StoreBrowser.module.css'

const ids = saleCategories.map((c) => c.id)

function isCategory(value: string): value is StoreCategoryId {
  return (ids as string[]).includes(value)
}

/**
 * The store as a creative-inventory window: category tabs along the top,
 * items as slots inside a grey container, and a sticky shopping-list bar.
 * Only what is for sale on the web store (owner 2026-12-09): ranks, crate keys, set bundles. In-game items are left out.
 * Deep links: /store#ranks, /store#keys, /store#bundles.
 * Owner: STORE ENGINEER.
 */
export default function StoreBrowser() {
  const [active, setActive] = useState<StoreCategoryId>('ranks')
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const { count, lines, setListOpen } = useStore()

  // Follow #hash links (from the wiki, home page, or the hotbar) without a page jump.
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1)
      if (isCategory(hash)) setActive(hash)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  // On very narrow phones the tab row scrolls sideways: keep the active tab in view
  // (moves only the row, never the page).
  useEffect(() => {
    const tab = tabRefs.current[active]
    const row = tab?.parentElement
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return
    const pad = 8
    if (tab.offsetLeft < row.scrollLeft) row.scrollLeft = tab.offsetLeft - pad
    else if (tab.offsetLeft + tab.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollLeft = tab.offsetLeft + tab.offsetWidth - row.clientWidth + pad
    }
  }, [active])

  const select = useCallback((id: StoreCategoryId, focus = false) => {
    setActive(id)
    try {
      window.history.replaceState(null, '', `#${id}`)
    } catch {
      // history can be locked down in embeds; the tab still switches
    }
    if (focus) tabRefs.current[id]?.focus()
  }, [])

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>) {
    const i = ids.indexOf(active)
    let next: number | null = null
    if (e.key === 'ArrowRight') next = (i + 1) % ids.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + ids.length) % ids.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = ids.length - 1
    if (next !== null) {
      e.preventDefault()
      select(ids[next], true)
    }
  }

  const totals = listTotals(lines)

  return (
    <div className={s.browser}>
      <div className={s.toolbar}>
        <p className={s.toolbarText}>
          <span className="t-label">Your list</span>
          <span className={s.toolbarSummary} aria-live="polite">
            {count === 0
              ? 'Nothing yet'
              : `${count} ${count === 1 ? 'item' : 'items'}${totals.length ? ` · ${totals.map((t) => formatPrice(t)).join(' + ')}` : ''}`}
          </span>
        </p>
        <button type="button" className={s.listButton} onClick={() => setListOpen(true)} aria-haspopup="dialog">
          <StoreSprite shape="shulker" size={32} />
          <span>Open list</span>
          {count > 0 ? (
            <span className={s.listCount} aria-hidden="true">
              {count}
            </span>
          ) : null}
        </button>
      </div>

      <div className={s.windowWrap}>
        <div role="tablist" aria-label="Store sections" className={s.tabs}>
          {saleCategories.map((c) => {
            const selected = c.id === active
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[c.id] = el
                }}
                type="button"
                role="tab"
                id={`store-tab-${c.id}`}
                aria-selected={selected}
                aria-controls={`store-panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                className={s.tab}
                onClick={() => select(c.id)}
                onKeyDown={onTabKey}
              >
                <StoreSprite shape={c.sprite.shape} tone={c.sprite.tone} size={32} />
                {c.short ? (
                  <span className={s.tabLabel}>
                    <span className={s.labelShort}>{c.short}</span>
                    <span className={s.labelLong}>{c.name}</span>
                  </span>
                ) : (
                  <span className={s.tabLabel}>{c.name}</span>
                )}
              </button>
            )
          })}
        </div>

        <div className={s.window}>
          {saleCategories.map((c) => {
            const items = saleItemsIn(c.id)
            return (
              <section
                key={c.id}
                role="tabpanel"
                id={`store-panel-${c.id}`}
                aria-labelledby={`store-tab-${c.id}`}
                hidden={c.id !== active}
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
      </div>
    </div>
  )
}
