'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import PlayerSprite, { type PlayerLook } from '@/components/shell/PlayerSprite'
import s from './PlayerHead.module.css'

export interface PlayerHeadProps {
  /**
   * Minecraft name. Bedrock names (Geyser puts a dot in front) have no Java skin and get the stand-in,
   * and so does null (an empty spot, like "no top customer yet").
   */
  name: string | null
  /** head = the flat 8x8 face (mc-heads.net); bust = a 3D head-and-shoulders render (Visage). */
  kind?: 'head' | 'bust'
  /** Rendered width in CSS px. A bust is as tall as it is wide. */
  size?: number
  className?: string
}

/** Our own blocky player (PlayerSprite), used when there is no Java skin or the render service is down. */
const STAND_IN: PlayerLook = {
  skin: ['#c68863', '#a86d4c'],
  hair: ['#4a2f1f', '#3a2416'],
  shirt: ['#22b8b5', '#178c8a'],
  pants: ['#3b4a8f', '#2d3870'],
  boots: '#3a3a3a',
}

const JAVA_NAME = /^[A-Za-z0-9_]{1,16}$/

function skinUrl(name: string, kind: 'head' | 'bust', size: number): string {
  const n = encodeURIComponent(name)
  // Ask for twice the CSS size so the pixels stay sharp on phones and high-DPI screens.
  return kind === 'bust'
    ? `https://visage.surgeplay.com/bust/${Math.min(512, size * 2)}/${n}`
    : `https://mc-heads.net/avatar/${n}/${Math.min(256, size * 2)}`
}

/**
 * A player's real skin, by name: the face for "Recent buyers", a bust for "Top customer".
 * Decorative (alt=""): the name is always written next to it. Owner: STORE ENGINEER.
 */
export default function PlayerHead({ name, kind = 'head', size = 48, className }: PlayerHeadProps) {
  const java = name !== null && JAVA_NAME.test(name)
  const [failed, setFailed] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  // An image that failed before React hydrated never fires onError: check it once on mount.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  const cls = [s.head, kind === 'bust' ? s.bust : s.face, className].filter(Boolean).join(' ')
  const box = { '--ph-size': `${size}px` } as CSSProperties

  if (!java || name === null || failed) {
    return (
      <span className={cls} data-standin="" style={box} aria-hidden="true">
        {/* head: a window onto the sprite's face (cols 4-11, rows 0-7 of 16x32); bust: the top half of the sprite */}
        <PlayerSprite look={STAND_IN} size={kind === 'head' ? size * 2 : size} className={s.sprite} />
      </span>
    )
  }

  return (
    <span className={cls} style={box} aria-hidden="true">
      {/* Third-party render by player name, shown as-is: next/image would resize (and blur) pixel art. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={skinUrl(name, kind, size)}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </span>
  )
}
