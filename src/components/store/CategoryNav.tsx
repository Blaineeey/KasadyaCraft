'use client'

import { useEffect, useRef, type KeyboardEvent } from 'react'
import { saleCategories, saleItemsIn, type StoreCategoryId } from '@/lib/store'
import StoreSprite from './StoreSprite'
import { useStore } from './StoreProvider'
import s from './StoreBrowser.module.css'

const ids = saleCategories.map((c) => c.id)

/**
 * The store's categories. Phones: creative-inventory tabs sitting on top of the item window.
 * Wide screens: a list in the left sidebar (like a server web store's "Packages" box).
 * Same buttons either way, so keyboard and screen readers get one tab list. Owner: STORE ENGINEER.
 */
export default function CategoryNav({ className }: { className?: string }) {
  const { category, setCategory } = useStore()
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // On very narrow phones the tab row scrolls sideways: keep the active tab in view
  // (moves only the row, never the page).
  useEffect(() => {
    const tab = tabRefs.current[category]
    const row = tab?.parentElement
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return
    const pad = 8
    if (tab.offsetLeft < row.scrollLeft) row.scrollLeft = tab.offsetLeft - pad
    else if (tab.offsetLeft + tab.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollLeft = tab.offsetLeft + tab.offsetWidth - row.clientWidth + pad
    }
  }, [category])

  function select(id: StoreCategoryId, focus = false) {
    setCategory(id)
    if (focus) tabRefs.current[id]?.focus()
  }

  // Left/Right for the tab row, Up/Down for the sidebar list: both work in both layouts.
  function onTabKey(e: KeyboardEvent<HTMLButtonElement>) {
    const i = ids.indexOf(category)
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % ids.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + ids.length) % ids.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = ids.length - 1
    if (next !== null) {
      e.preventDefault()
      select(ids[next], true)
    }
  }

  return (
    <div className={[s.nav, className].filter(Boolean).join(' ')}>
      <h3 id="store-nav-title" className={s.navTitle}>
        <StoreSprite shape="shulker" size={32} />
        Categories
      </h3>
      <div role="tablist" aria-labelledby="store-nav-title" className={s.tabs}>
        {saleCategories.map((c) => {
          const selected = c.id === category
          const count = saleItemsIn(c.id).length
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
              <span className={s.tabCount} aria-hidden="true">
                {count}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
