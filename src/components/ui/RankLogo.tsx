import Image from 'next/image'
import type { RankId } from '@/lib/content'

/** Badge width in game pixels (all badges are 9 px tall). Printed by scripts/make-rank-logos.py. */
const BADGE_WIDTH: Record<RankId, number> = {
  vip: 30,
  'vip-plus': 34,
  mvp: 32,
  'mvp-plus': 36,
  'mvp-plus-plus': 40,
}
const HEIGHT = 9

export interface RankLogoProps {
  rank: RankId
  /** 'badge': the whole logo as it shows in chat. 'emblem': only its square emblem, for item slots. */
  part?: 'badge' | 'emblem'
  /** Screen pixels per game pixel. Whole numbers keep the pixels sharp. */
  scale?: number
  /** Accessible name. Leave out when the rank's name is already written next to the logo. */
  label?: string
  className?: string
}

/**
 * The real in-game rank logo (the chat badge from our server pack, public/ranks), drawn with hard
 * pixel edges. Regenerate the pictures with scripts/make-rank-logos.py.
 */
export default function RankLogo({ rank, part = 'badge', scale = 2, label, className }: RankLogoProps) {
  const width = (part === 'emblem' ? HEIGHT : BADGE_WIDTH[rank]) * scale
  return (
    <Image
      src={`/ranks/${rank}${part === 'emblem' ? '-emblem' : ''}.png`}
      width={width}
      height={HEIGHT * scale}
      unoptimized
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      className={['kc-item', className].filter(Boolean).join(' ')}
      draggable={false}
    />
  )
}
