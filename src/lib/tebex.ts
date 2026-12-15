import { cache } from 'react'

/*
 * Server-side access to the Tebex Plugin API (https://docs.tebex.io/plugin/). Read on the SERVER only.
 * Used by /store for "Recent buyers", "Top customer" and the community goal. Owner: STORE ENGINEER.
 *
 * ENVIRONMENT (server only, never NEXT_PUBLIC_):
 *   TEBEX_PLUGIN_SECRET   the game server's secret key (Tebex: Game Servers > KasadyaCraft). Without it every
 *                         function here returns null and the sections that need it are hidden.
 *   TEBEX_PLUGIN_API_URL  optional, default https://plugin.tebex.io (lets a local test point at a mock server).
 *
 * What these functions return is raw Tebex data with emails, amounts and gateways in it. Only the parsers in
 * src/lib/recent-purchases.ts may read it, and they pass on names, package names and dates, never money.
 */

const DEFAULT_API = 'https://plugin.tebex.io'

type Json = Record<string, unknown>
export const isObj = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)

function config(): { base: string; secret: string } | null {
  const secret = process.env.TEBEX_PLUGIN_SECRET?.trim()
  if (!secret) return null
  const base = (process.env.TEBEX_PLUGIN_API_URL?.trim() || DEFAULT_API).replace(/\/$/, '')
  return { base, secret }
}

/** GET a Plugin API path. null = not configured, Tebex unreachable or not a 2xx answer. */
async function tebexGet(path: string, revalidate: number): Promise<unknown> {
  const cfg = config()
  if (!cfg) return null
  try {
    const res = await fetch(`${cfg.base}${path}`, {
      headers: { 'X-Tebex-Secret': cfg.secret, Accept: 'application/json' },
      next: { revalidate },
    })
    if (!res.ok) return null
    return (await res.json()) as unknown
  } catch {
    return null
  }
}

/** GET /payments answers with an array; the paged form (?paged=1) wraps it in { data: [...] }. */
function rowsOf(json: unknown): unknown[] {
  if (Array.isArray(json)) return json
  if (isObj(json) && Array.isArray(json.data)) return json.data
  return []
}

/** Rows in the plain list. Tebex returns at most 100. */
export const LATEST_LIMIT = 100

/**
 * The newest payments, newest first, up to 100 (Tebex's maximum for the plain list). Refreshed every minute.
 * null = not configured or Tebex unreachable. Shared by every section on the page (one request per render).
 */
export const getLatestPayments = cache(async (): Promise<unknown[] | null> => {
  const json = await tebexGet(`/payments?limit=${LATEST_LIMIT}`, 60)
  return json === null ? null : rowsOf(json)
})

/** Rows per page in the paged list (Tebex docs: "paginated into pages of 25"). */
export const PAGE_SIZE = 25

/**
 * One page of the paged list (page 1 = newest 25). Only needed when more than 100 payments fall inside the
 * period the top customer is counted over. Refreshed every 5 minutes.
 */
export async function getPaymentsPage(page: number): Promise<{ rows: unknown[]; lastPage: number } | null> {
  const json = await tebexGet(`/payments?paged=1&page=${page}`, 300)
  if (!isObj(json)) return null
  const last = Number(json.last_page)
  return { rows: rowsOf(json), lastPage: Number.isFinite(last) && last > 0 ? last : page }
}

export interface CommunityGoal {
  name: string
  /** 0 to 100, whole numbers. The money amounts themselves never leave this file. */
  percent: number
}

/**
 * The first active community goal (Tebex: Engagement > Community Goals), as a percentage.
 * null = not configured, Tebex unreachable, or no active goal: the sidebar then leaves the goal out.
 */
export const getCommunityGoal = cache(async (): Promise<CommunityGoal | null> => {
  const json = await tebexGet('/community_goals', 300)
  if (!Array.isArray(json)) return null
  for (const g of json) {
    if (!isObj(g)) continue
    const status = typeof g.status === 'string' ? g.status.toLowerCase() : ''
    if (status !== 'active') continue
    const target = Number(g.target)
    const current = Number(g.current)
    if (!Number.isFinite(target) || target <= 0 || !Number.isFinite(current)) continue
    const name = typeof g.name === 'string' && g.name.trim() ? g.name.trim().slice(0, 60) : 'Community goal'
    return { name, percent: Math.max(0, Math.min(100, Math.floor((current / target) * 100))) }
  }
  return null
})
