'use client'

import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import TooltipCard, { type Rarity, type TooltipLine } from './TooltipCard'

export interface ItemTooltipProps {
  title: ReactNode
  rarity?: Rarity
  lines?: TooltipLine[]
  /** The trigger. If it is not focusable itself, set `focusable` so keyboard users can open the tooltip. */
  children: ReactNode
  focusable?: boolean
  /** Preferred side. Flips automatically when there is no room. */
  placement?: 'top' | 'bottom'
  className?: string
}

type Side = 'top' | 'bottom'

interface TipState {
  open: boolean
  /** Opened by a tap: stays until the next tap, Escape or a tap outside. */
  pinned: boolean
  side: Side
  /** Viewport position (px) of the open panel; it is rendered on <body> with position: fixed. */
  x: number
  y: number
}

const EDGE = 8 // min distance from the viewport edge
const GAP = 8 // distance between trigger and panel
const CLOSE_DELAY = 120 // lets the pointer cross the gap onto the panel

/**
 * Floating Minecraft-style item tooltip.
 * - Opens on mouse hover, on keyboard focus, and on tap (touch toggles it).
 * - Closes on Escape, on blur, on mouse leave, or on a tap outside.
 * - Stays inside the viewport: nudges sideways and flips top/bottom.
 * - The open panel is rendered on <body> (a portal, position: fixed), so a card around the slot can never cut it off:
 *   the notched cards (TooltipCard) use clip-path, which clips everything inside them, even fixed boxes (2026-12-30,
 *   recipe slots on /wiki/item-map lost the left half of their tooltip). Closed, it stays inline and display:none, so
 *   the page HTML and aria-describedby are unchanged.
 * - The pointer can move onto the panel without it closing (WCAG 1.4.13).
 * - Linked to the trigger with aria-describedby.
 * Never put info ONLY in a tooltip: touch users may never open it.
 * Owner: PIXEL UI DESIGNER.
 */
export default function ItemTooltip({ title, rarity, lines, children, focusable = false, placement = 'top', className }: ItemTooltipProps) {
  const id = useId()
  const wrapRef = useRef<HTMLSpanElement>(null)
  const panelRef = useRef<HTMLSpanElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const lastPointer = useRef<string>('mouse')
  const [tip, setTip] = useState<TipState>({ open: false, pinned: false, side: placement, x: 0, y: 0 })

  const place = useCallback((): Pick<TipState, 'side' | 'x' | 'y'> => {
    const wrap = wrapRef.current
    const panel = panelRef.current
    if (!wrap || !panel) return { side: placement, x: 0, y: 0 }
    const r = wrap.getBoundingClientRect()
    // A closed panel is display:none (so it never widens the page). Lay it out unseen for
    // one synchronous read, then hand it back to the stylesheet.
    const { display, visibility } = panel.style
    panel.style.display = 'block'
    panel.style.visibility = 'hidden'
    const pw = panel.offsetWidth
    const ph = panel.offsetHeight
    panel.style.display = display
    panel.style.visibility = visibility
    const vw = document.documentElement.clientWidth
    const vh = window.innerHeight

    // centred on the trigger, then kept EDGE px inside the viewport on both sides
    const x = Math.max(EDGE, Math.min(r.left + r.width / 2 - pw / 2, vw - EDGE - pw))

    let side: Side = placement
    const roomTop = r.top - GAP - ph >= EDGE
    const roomBottom = r.bottom + GAP + ph <= vh - EDGE
    if (placement === 'top' && !roomTop && roomBottom) side = 'bottom'
    if (placement === 'bottom' && !roomBottom && roomTop) side = 'top'
    if (!roomTop && !roomBottom) side = r.top > vh - r.bottom ? 'top' : 'bottom'
    const want = side === 'top' ? r.top - GAP - ph : r.bottom + GAP
    // a panel taller than the room on either side is pushed into view (it may then cover the trigger)
    const y = Math.max(EDGE, Math.min(want, vh - EDGE - ph))
    return { side, x: Math.round(x), y: Math.round(y) }
  }, [placement])

  const show = useCallback(
    (pinned: boolean) => {
      window.clearTimeout(closeTimer.current)
      setTip({ open: true, pinned, ...place() })
    },
    [place],
  )

  const hide = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    setTip((t) => (t.open ? { ...t, open: false, pinned: false } : t))
  }, [])

  const hideSoon = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(hide, CLOSE_DELAY)
  }, [hide])

  // Escape closes; a tap/click outside closes a pinned tooltip; resizing closes; scrolling moves the panel along.
  useEffect(() => {
    if (!tip.open) return
    let frame = 0
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') hide()
    }
    function onDown(e: globalThis.PointerEvent) {
      const t = e.target as Node
      if (wrapRef.current && !wrapRef.current.contains(t) && !panelRef.current?.contains(t)) hide()
    }
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setTip((t) => (t.open ? { ...t, ...place() } : t)))
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('resize', hide)
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('resize', hide)
      window.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [tip.open, hide, place])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const handlers = {
    onPointerDown: (e: PointerEvent) => {
      lastPointer.current = e.pointerType
    },
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType !== 'touch') show(false)
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType !== 'touch' && !tip.pinned) hideSoon()
    },
    onClick: () => {
      if (lastPointer.current !== 'touch') return
      if (tip.open && tip.pinned) hide()
      else show(true)
    },
    onFocus: () => show(false),
    onBlur: (e: FocusEvent) => {
      const to = e.relatedTarget as Node | null
      if (!wrapRef.current?.contains(to) && !panelRef.current?.contains(to)) hide()
    },
  }

  // The pointer may cross from the trigger onto the open panel (it lives on <body>) without the tooltip closing.
  const panelHandlers = {
    onPointerEnter: () => window.clearTimeout(closeTimer.current),
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType !== 'touch' && !tip.pinned) hideSoon()
    },
  }

  // Describe the real focus target: the wrapper when it is the focusable one,
  // otherwise the interactive child (link/button) we were given.
  let trigger: ReactNode = children
  if (!focusable && isValidElement(children)) {
    const child = children as ReactElement<{ 'aria-describedby'?: string }>
    const existing = child.props['aria-describedby']
    trigger = cloneElement(child, { 'aria-describedby': existing ? `${existing} ${id}` : id })
  }

  const card = <TooltipCard as="span" title={title} rarity={rarity} lines={lines} />
  const panel = tip.open ? (
    createPortal(
      <span
        ref={panelRef}
        role="tooltip"
        id={id}
        className="kc-tip__panel kc-tip__panel--float"
        data-side={tip.side}
        style={{ left: tip.x, top: tip.y } as CSSProperties}
        {...panelHandlers}
      >
        {card}
      </span>,
      document.body,
    )
  ) : (
    <span ref={panelRef} role="tooltip" id={id} className="kc-tip__panel">
      {card}
    </span>
  )

  return (
    <span
      ref={wrapRef}
      className={['kc-tip', `kc-tip--${placement}`, className].filter(Boolean).join(' ')}
      data-open={tip.open || undefined}
      data-side={tip.side}
      tabIndex={focusable ? 0 : undefined}
      aria-describedby={focusable ? id : undefined}
      {...handlers}
    >
      {trigger}
      {panel}
    </span>
  )
}
