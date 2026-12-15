import { storeItems, type StoreItem } from '@/lib/store'
import { getLatestPayments, getPaymentsPage, isObj, LATEST_LIMIT, PAGE_SIZE } from '@/lib/tebex'

/*
 * "Recent buyers" and "Top customer" on /store (owner 2026-12-09: "display on the site specially in /store page
 * like latest bought"; 2026-12-15: "display the top customer and player heads of recent buyers").
 *
 * Source: the Tebex Plugin API (GET /payments, see src/lib/tebex.ts), read on the SERVER only, cached 60 s (ISR).
 * Web store checkouts and direct Discord payments both show up here, as long as staff record a direct payment in
 * Tebex as a manual payment (Payments > Create Payment). Tebex then also runs the package commands: delivery + the
 * in-game announcement (survival storeannounce.sk).
 *
 * PRIVACY: only the player name, the package names and the date ever leave this file: never the email, amount,
 * gateway or notes. The top customer is picked by money spent, but only their NAME is returned.
 */

export interface RecentPurchaseLine {
  name: string
  quantity: number
  item: StoreItem | null
}

export interface RecentPurchase {
  id: string
  player: string
  date: string | null
  lines: RecentPurchaseLine[]
}

/** Java names (3 to 16 of A-Z, 0-9, _; a few old ones are shorter) and Bedrock names, which Geyser starts with a dot. */
const NAME_RE = /^\.?[A-Za-z0-9_]{1,16}$/

function storeItemFor(packageId: unknown): StoreItem | null {
  const id = packageId == null ? '' : String(packageId)
  if (!id) return null
  return storeItems.find((i) => i.web?.tebexPackageId === id) ?? null
}

/** Completed payments only: never refunds, chargebacks or pending ones. */
function isComplete(raw: Record<string, unknown>): boolean {
  const status = typeof raw.status === 'string' ? raw.status.toLowerCase() : 'complete'
  return status === 'complete'
}

function playerOf(raw: Record<string, unknown>): string | null {
  const player = isObj(raw.player) && typeof raw.player.name === 'string' ? raw.player.name.trim() : ''
  return NAME_RE.test(player) ? player : null
}

function timeOf(raw: unknown): number | null {
  if (!isObj(raw) || typeof raw.date !== 'string') return null
  const t = new Date(raw.date).getTime()
  return Number.isNaN(t) ? null : t
}

/** One Tebex payment -> what the page may show, or null when it should not be shown. */
export function toRecentPurchase(raw: unknown): RecentPurchase | null {
  if (!isObj(raw) || !isComplete(raw)) return null
  const player = playerOf(raw)
  if (!player) return null
  const pkgs = Array.isArray(raw.packages) ? raw.packages : []
  const lines: RecentPurchaseLine[] = []
  for (const p of pkgs) {
    if (!isObj(p)) continue
    const item = storeItemFor(p.id)
    const name = item?.name ?? (typeof p.name === 'string' ? p.name : '')
    if (!name) continue
    const q = Number(p.quantity)
    lines.push({ name, quantity: Number.isFinite(q) && q > 1 ? Math.floor(q) : 1, item })
  }
  if (lines.length === 0) return null
  const t = timeOf(raw)
  return {
    id: String(raw.id ?? `${player}-${typeof raw.date === 'string' ? raw.date : ''}`),
    player,
    date: t === null ? null : new Date(t).toISOString(),
    lines,
  }
}

/**
 * The latest completed purchases, newest first. null = not configured or Tebex unreachable (hide the section);
 * [] = configured, nothing bought yet.
 */
export async function getRecentPurchases(limit = 8): Promise<RecentPurchase[] | null> {
  const rows = await getLatestPayments()
  if (!rows) return null
  const out: RecentPurchase[] = []
  for (const row of rows) {
    const p = toRecentPurchase(row)
    if (p) out.push(p)
  }
  out.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  return out.slice(0, limit)
}

/* ---------- Top customer ---------------------------------------------------------------------------------- */

/** The server's clock: Asia/Manila, UTC+8 all year (no daylight saving). Months start at midnight there. */
const SERVER_UTC_OFFSET_MS = 8 * 60 * 60 * 1000

/** First instant of the current month on the server's clock, as a UTC timestamp. */
export function monthStart(now: number): number {
  const local = new Date(now + SERVER_UTC_OFFSET_MS)
  return Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), 1) - SERVER_UTC_OFFSET_MS
}

/** "December", on the server's clock. */
export function monthName(now: number): string {
  return new Date(now + SERVER_UTC_OFFSET_MS).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })
}

export interface TopCustomer {
  /** This month's top customer, or null when nobody has bought anything yet this month. */
  player: string | null
  /** The month it counts, e.g. "December". */
  month: string
}

/**
 * Extra pages read when more than 100 payments fall inside one month (25 rows each, so 100 + 20 x 25 = 600 payments).
 * Past that the top customer is counted over the newest 600 only.
 */
const MAX_EXTRA_PAGES = 20

/**
 * The player who spent the most this month (server clock), over completed payments only.
 * Ties go to whoever bought most recently. Amounts are summed here and dropped: only the name is returned.
 * null = not configured or Tebex unreachable (hide the card).
 */
export async function getTopCustomer(now = Date.now()): Promise<TopCustomer | null> {
  const latest = await getLatestPayments()
  if (!latest) return null
  const since = monthStart(now)
  const month = monthName(now)

  const rows = new Map<string, unknown>()
  const keep = (list: unknown[]): number => {
    let oldest = Infinity
    for (const row of list) {
      const t = timeOf(row)
      if (t !== null) oldest = Math.min(oldest, t)
      if (!isObj(row)) continue
      // Pages can shift by a row when someone pays between two requests: the id keeps every payment counted once.
      const id = row.id != null ? String(row.id) : `${typeof row.date === 'string' ? row.date : ''}-${rows.size}`
      rows.set(id, row)
    }
    return oldest
  }

  let oldest = keep(latest)
  // All 100 newest payments are from this month: read further back, page by page, until we pass the month start.
  if (latest.length >= LATEST_LIMIT && oldest >= since) {
    let page = LATEST_LIMIT / PAGE_SIZE + 1
    for (let n = 0; n < MAX_EXTRA_PAGES; n++, page++) {
      const next = await getPaymentsPage(page)
      if (!next || next.rows.length === 0) break
      oldest = keep(next.rows)
      if (oldest < since || page >= next.lastPage) break
    }
  }

  const totals = new Map<string, { player: string; cents: number; last: number }>()
  for (const row of rows.values()) {
    if (!isObj(row) || !isComplete(row)) continue
    const player = playerOf(row)
    const t = timeOf(row)
    if (!player || t === null || t < since) continue
    const amount = Number(typeof row.amount === 'string' || typeof row.amount === 'number' ? row.amount : NaN)
    if (!Number.isFinite(amount) || amount <= 0) continue
    const key = player.toLowerCase()
    const prev = totals.get(key)
    const cents = Math.round(amount * 100)
    if (prev) {
      prev.cents += cents
      if (t > prev.last) {
        prev.last = t
        prev.player = player
      }
    } else {
      totals.set(key, { player, cents, last: t })
    }
  }

  let best: { player: string; cents: number; last: number } | null = null
  for (const entry of totals.values()) {
    if (!best || entry.cents > best.cents || (entry.cents === best.cents && entry.last > best.last)) best = entry
  }
  return { player: best?.player ?? null, month }
}

/** "just now", "5 min ago", "3 h ago", "2 days ago", then the date. */
export function timeAgo(iso: string | null, now = Date.now()): string {
  if (!iso) return ''
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000))
  if (s < 60) return 'just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  const d = Math.round(h / 24)
  if (d < 14) return `${d} ${d === 1 ? 'day' : 'days'} ago`
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
