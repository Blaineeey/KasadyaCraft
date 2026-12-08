import { storeItems, type StoreItem } from '@/lib/store'

/*
 * "Latest purchases" on /store (owner 2026-12-09: "display on the site specially in /store page like latest bought").
 *
 * Source: the Tebex Plugin API (GET /payments), read on the SERVER only, cached 60 s (ISR). Web store checkouts
 * and direct Discord payments both show up here, as long as staff record a direct payment in Tebex as a manual
 * payment (Payments > Create Payment). Tebex then also runs the package commands: delivery + the in-game
 * announcement (survival storeannounce.sk).
 *
 * ENVIRONMENT (server only, never NEXT_PUBLIC_):
 *   TEBEX_PLUGIN_SECRET   the game server's secret key (Tebex: Game Servers > KasadyaCraft). Without it the section is
 *                         hidden. Only the player name, the package names and the date ever leave this file: never
 *                         the email, amount, gateway or notes.
 *   TEBEX_PLUGIN_API_URL  optional, default https://plugin.tebex.io (lets a local test point at a mock server).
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

const DEFAULT_API = 'https://plugin.tebex.io'
const NAME_RE = /^\.?[A-Za-z0-9_]{1,16}$/

type Json = Record<string, unknown>
const isObj = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)

function storeItemFor(packageId: unknown): StoreItem | null {
  const id = packageId == null ? '' : String(packageId)
  if (!id) return null
  return storeItems.find((i) => i.web?.tebexPackageId === id) ?? null
}

/** One Tebex payment -> what the page may show, or null when it should not be shown. */
export function toRecentPurchase(raw: unknown): RecentPurchase | null {
  if (!isObj(raw)) return null
  // Only completed payments: never refunds, chargebacks or pending ones.
  const status = typeof raw.status === 'string' ? raw.status.toLowerCase() : 'complete'
  if (status !== 'complete') return null
  const player = isObj(raw.player) && typeof raw.player.name === 'string' ? raw.player.name.trim() : ''
  if (!NAME_RE.test(player)) return null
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
  const when = typeof raw.date === 'string' ? new Date(raw.date) : null
  return {
    id: String(raw.id ?? `${player}-${typeof raw.date === 'string' ? raw.date : ''}`),
    player,
    date: when && !Number.isNaN(when.getTime()) ? when.toISOString() : null,
    lines,
  }
}

/**
 * The latest completed purchases, newest first. null = not configured or Tebex unreachable (hide the section);
 * [] = configured, nothing bought yet.
 */
export async function getRecentPurchases(limit = 8): Promise<RecentPurchase[] | null> {
  const secret = process.env.TEBEX_PLUGIN_SECRET?.trim()
  if (!secret) return null
  const base = (process.env.TEBEX_PLUGIN_API_URL?.trim() || DEFAULT_API).replace(/\/$/, '')
  try {
    const res = await fetch(`${base}/payments?limit=25`, {
      headers: { 'X-Tebex-Secret': secret, Accept: 'application/json' },
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    const json: unknown = await res.json()
    // GET /payments returns an array; the paged form (?paged=1) wraps it in { data: [...] }.
    const rows: unknown[] = Array.isArray(json) ? json : isObj(json) && Array.isArray(json.data) ? json.data : []
    const out: RecentPurchase[] = []
    for (const row of rows) {
      const p = toRecentPurchase(row)
      if (p) out.push(p)
    }
    out.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    return out.slice(0, limit)
  } catch {
    return null
  }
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
