import { cache } from 'react'
import { site } from '@/lib/site'

/*
 * Discord member and online counts for /store, from Discord's public invite lookup
 * (GET /invites/{code}?with_counts=true: no bot or token needed). Read on the server, cached 10 minutes.
 * Owner: STORE ENGINEER.
 */

export interface DiscordCounts {
  members: number
  online: number
}

/** "8DY3eXHnAg" from "https://discord.gg/8DY3eXHnAg". */
function inviteCode(url: string): string | null {
  const code = url.split('/').filter(Boolean).pop() ?? ''
  return /^[A-Za-z0-9-]{2,32}$/.test(code) ? code : null
}

/** null = the lookup failed (rate limit, expired invite, Discord down): show the card without numbers. */
export const getDiscordCounts = cache(async (): Promise<DiscordCounts | null> => {
  const code = inviteCode(site.discord)
  if (!code) return null
  try {
    const res = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 600 },
    })
    if (!res.ok) return null
    const json = (await res.json()) as { approximate_member_count?: unknown; approximate_presence_count?: unknown }
    const members = Number(json.approximate_member_count)
    const online = Number(json.approximate_presence_count)
    if (!Number.isFinite(members) || members <= 0) return null
    return { members, online: Number.isFinite(online) && online >= 0 ? online : 0 }
  } catch {
    return null
  }
})
