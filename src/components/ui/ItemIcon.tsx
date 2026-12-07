import Image from 'next/image'
import { itemIcon, type ItemKey } from '@/lib/item-icons'

export interface ItemIconProps {
  item: ItemKey
  /** CSS pixels. 32 (slots, tooltips) and 48 keep the 16px game pixels sharp; inline text uses 24. */
  size?: number
  /**
   * Accessible name. Leave out when the item's name is already written next to the icon
   * (slots, table cells, "{{coin-gold}} Gold Coin"): the picture is then decorative.
   */
  label?: string
  /** Sit inside a line of text (smaller, aligned to the text). */
  inline?: boolean
  className?: string
}

/**
 * A real Minecraft item picture (vanilla or our server pack) from public/items, drawn with
 * hard pixel edges. Unknown keys render nothing. Owner: PIXEL UI DESIGNER.
 */
export default function ItemIcon({ item, size = 32, label, inline = false, className }: ItemIconProps) {
  const info = itemIcon(item)
  if (!info) return null
  const cls = ['kc-item', inline ? 'kc-item--inline' : '', className].filter(Boolean).join(' ')
  return (
    <Image
      src={info.src}
      width={size}
      height={size}
      unoptimized
      alt={label ?? ''}
      title={label ? undefined : info.name}
      aria-hidden={label ? undefined : true}
      className={cls}
      draggable={false}
    />
  )
}
