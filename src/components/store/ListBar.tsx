'use client'

import { formatPrice } from '@/lib/store'
import StoreSprite from './StoreSprite'
import { useStore } from './StoreProvider'
import { listTotals } from './totals'
import s from './StoreBrowser.module.css'

/**
 * Sticky shopping-list bar above the store (the "basket" strip): what is on the list, the total,
 * and the button that opens the list drawer (ShoppingList.tsx). Owner: STORE ENGINEER.
 */
export default function ListBar({ className }: { className?: string }) {
  const { count, lines, setListOpen } = useStore()
  const totals = listTotals(lines)

  return (
    <div className={[s.toolbar, className].filter(Boolean).join(' ')}>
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
  )
}
