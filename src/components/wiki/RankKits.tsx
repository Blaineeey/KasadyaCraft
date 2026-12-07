import type { CSSProperties } from 'react'
import ItemIcon from '@/components/ui/ItemIcon'
import TooltipCard, { type Rarity, type TooltipLine } from '@/components/ui/TooltipCard'
import type { ItemKey } from '@/lib/item-icons'
import { ranks, starterKit } from '@/lib/store'
import s from './WikiData.module.css'

/*
 * Kit contents for /wiki/ranks, as item tooltips. Data: src/lib/store.ts (from Essentials kits.yml).
 * Owner: WIKI WRITER.
 */
/** The starter kit (store.ts lists it as text only): wooden tools, leather armour, bread. */
const STARTER_ITEMS: ItemKey[] = [
  'wooden-sword',
  'wooden-pickaxe',
  'wooden-axe',
  'wooden-shovel',
  'wooden-hoe',
  'leather-helmet',
  'leather-chestplate',
  'leather-leggings',
  'leather-boots',
  'bread',
]

export default function RankKits() {
  const list = [...ranks].sort((a, b) => a.order - b.order)

  const cards: { key: string; title: string; rarity: Rarity; lines: TooltipLine[]; items: ItemKey[] }[] = [
    {
      key: 'starter',
      title: `${starterKit.name} kit (everyone)`,
      rarity: 'common',
      lines: [...starterKit.items, { text: `Claim with /kit starter, every ${starterKit.cooldown}`, color: 'gold' }],
      items: STARTER_ITEMS,
    },
    ...list.flatMap((r) => {
      const kit = r.kit
      if (!kit) return []
      const claim = `Claim with /kit ${kit.name.toLowerCase()}${kit.cooldown ? `, every ${kit.cooldown}` : ''}`
      const items = kit.contents.flatMap((c) => (c.item ? [c.item] : []))
      return [{ key: r.id, title: `${kit.name} kit`, rarity: r.rarity, lines: [...kit.items, { text: claim, color: 'gold' as const }], items }]
    }),
  ]

  return (
    <div className={s.block}>
      <ul className={`kc-grid ${s.kits}`} style={{ '--grid-min': '240px' } as CSSProperties}>
        {cards.map((c) => (
          <li key={c.key}>
            <TooltipCard title={c.title} rarity={c.rarity} lines={c.lines} className={s.kit}>
              <span className={s.kitItems}>
                {c.items.map((it, i) => (
                  <ItemIcon key={`${it}-${i}`} item={it} size={32} />
                ))}
              </span>
            </TooltipCard>
          </li>
        ))}
      </ul>
      <p className={s.note}>Kit items are marked &quot;Cannot be sold to the shop&quot;, so keep them or give them to a friend.</p>
    </div>
  )
}
