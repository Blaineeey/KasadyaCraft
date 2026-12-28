'use client'

import Image from 'next/image'
import { useState } from 'react'
import ItemIcon from '@/components/ui/ItemIcon'
import type { ItemKey } from '@/lib/item-icons'
import Slot from '@/components/ui/Slot'
import SlotGrid from '@/components/ui/SlotGrid'
import TooltipCard, { type TooltipLine } from '@/components/ui/TooltipCard'
import { mapArmor, mapItems, mapRecipes, mapSources, type MapItem, type MapKind, type MapSourceId } from '@/content/item-map'
import s from './ItemMap.module.css'

/*
 * The item map of /wiki/item-map (dungeon loot rework, LIVE since 2026-12-28): every item of the dungeon loot rework, by where it drops,
 * the weapon recipes and the armor sets. Data: src/content/item-map.ts (generated from Desktop/MC SERVER/ItemRework/tools/concept.py).
 * Owner: WIKI WRITER.
 */

const short = Object.fromEntries(mapSources.map((x) => [x.id, x.short])) as Record<MapSourceId, string>

const ROWS: { title: string; kinds: MapKind[] }[] = [
  { title: 'Materials', kinds: ['coin', 'material', 'core'] },
  { title: 'Recipe Scrolls', kinds: ['scroll'] },
  { title: 'Weapons you craft from them', kinds: ['weapon'] },
  { title: 'Armor you craft from them', kinds: ['armor'] },
  { title: 'Enchanting items', kinds: ['ae'] },
  { title: 'Books and keys', kinds: ['book', 'journal', 'key'] },
]

function tooltip(it: MapItem, src?: MapSourceId): TooltipLine[] {
  const from = it.from.filter((f) => !src || f.src === src)
  const other = src ? it.from.filter((f) => f.src !== src) : []
  return [
    ...from.map((f) => (src ? f.how : `${short[f.src]}: ${f.how}`)),
    ...(other.length
      ? [
          {
            text: `Also: ${other.map((f) => short[f.src]).join(', ')}`,
            color: 'dark-gray' as const,
          },
        ]
      : []),
    ...it.use.map((u) => ({ text: u, color: 'aqua' as const })),
    ...(it.note ? [{ text: it.note, color: 'dark-gray' as const }] : []),
  ]
}

/** Every source as a panel of slots (hover or tap a slot for the odds), with a filter. */
export function ItemMapSources() {
  const [pick, setPick] = useState<MapSourceId | 'all'>('all')
  const shown = mapSources.filter((x) => pick === 'all' || x.id === pick)
  return (
    <div className={s.block}>
      <p className={s.lead}>Pick a dungeon to see only its loot. Hover over (or tap) a slot for the exact odds and what the item is for.</p>
      <div className={s.chips} role="group" aria-label="Show one dungeon">
        <button type="button" className={s.chip} aria-pressed={pick === 'all'} onClick={() => setPick('all')}>
          All
        </button>
        {mapSources.map((x) => (
          <button key={x.id} type="button" className={s.chip} aria-pressed={pick === x.id} onClick={() => setPick(x.id)}>
            {x.short}
          </button>
        ))}
      </div>
      {shown.map((x) => {
        const here = mapItems.filter((it) => it.from.some((f) => f.src === x.id))
        return (
          <section key={x.id} className={s.source} aria-label={x.name}>
            <header className={s.sourceHead}>
              <h3 className={s.sourceName}>{x.name}</h3>
              {x.tier !== '-' ? <span className={s.tier}>Tier {x.tier}</span> : null}
            </header>
            <p className={s.how}>{x.how}</p>
            {ROWS.map((row) => {
              const list = here.filter((it) => row.kinds.includes(it.kind))
              if (!list.length) return null
              return (
                <SlotGrid key={row.title} label={`${x.short}: ${row.title}`} title={row.title} columns={9}>
                  {list.map((it) => (
                    <Slot key={it.key} label={it.name} rarity={it.rarity} lines={tooltip(it, x.id)} caption art={<ItemIcon item={it.key} size={32} />} />
                  ))}
                </SlotGrid>
              )
            })}
          </section>
        )
      })}
    </div>
  )
}

/** One card per weapon: its Recipe Scroll and materials. */
export function ItemMapRecipes() {
  const name = Object.fromEntries(mapItems.map((i) => [i.key, i])) as Record<string, MapItem>
  return (
    <div className={s.block}>
      <p className={s.lead}>
        Recipe Scroll + materials + 10 Gold Coins = the weapon. Hover over an ingredient to see where it drops. Tier I takes 24 materials and 2 cores, Tier II
        40 / 4, Tier III 64 / 6, Tier IV 96 / 8. The Lab weapons use the Lab of Horrors ingots instead, and the two World Boss weapons need a core from every
        tower theme. Every tower theme also has a plain bow and a plain netherite axe. You craft them all in the Weapons tab of the Dungeon Merchant.
      </p>
      <ul className={`kc-grid ${s.recipes}`}>
        {mapRecipes.map((r) => (
          <li key={r.key}>
            <TooltipCard
              title={r.name}
              item={r.key}
              rarity={name[r.key]?.rarity}
              titleAs="h3"
              lines={[`${r.type} · Tier ${r.tier} · ${short[r.src]}`, { text: r.enchants, color: 'aqua' }]}
              className={s.recipe}
            >
              <SlotGrid label={`${r.name}: ingredients`} columns={r.ingredients.length}>
                {r.ingredients.map((g) => (
                  <Slot
                    key={g.item}
                    label={name[g.item]?.name ?? g.item}
                    rarity={name[g.item]?.rarity}
                    count={g.n > 1 ? g.n : undefined}
                    lines={name[g.item] ? tooltip(name[g.item]) : []}
                    art={<ItemIcon item={g.item} size={32} />}
                  />
                ))}
              </SlotGrid>
            </TooltipCard>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** One card per armor set: how it looks worn, its four pieces and what one piece costs. */
export function ItemMapArmor() {
  const name = Object.fromEntries(mapItems.map((i) => [i.key, i])) as Record<string, MapItem>
  const slotOf = (key: ItemKey, n?: number) => (
    <Slot
      key={key}
      label={name[key]?.name ?? key}
      rarity={name[key]?.rarity}
      count={n && n > 1 ? n : undefined}
      lines={name[key] ? tooltip(name[key]) : []}
      art={<ItemIcon item={key} size={32} />}
    />
  )
  return (
    <div className={s.block}>
      <p className={s.lead}>
        Armor Pattern + materials + Dungeon Coins = one armor piece (helmet, chestplate, leggings or boots), and the pattern is used up. Tier I costs 12
        materials, 1 core and 1 Silver Coin a piece; Tier II 20 / 2 / 1 Gold Coin; Tier III 32 / 3 / 1 Gold Coin. Hexbound uses the Lab of Horrors ingots and
        Spireborn a core from every tower theme. They are cleric armor made to go with the Cleric Helmets: a 3D hood (Tier I-II) or mitre crown (Tier III-IV),
        holy crosses, Cleric colours. Vanilla enchants only, so a crate cosmetic with Forge enchants is always as good or better.
      </p>
      <ul className={`kc-grid ${s.recipes}`}>
        {mapArmor.map((a) => (
          <li key={a.key}>
            <TooltipCard
              title={`${a.name} armor`}
              item={a.pieces[1]}
              rarity={name[a.pieces[1]]?.rarity}
              titleAs="h3"
              lines={[`Armor set · Tier ${a.tier} · ${short[a.src]}`, a.look, { text: a.enchants, color: 'aqua' }]}
              className={s.recipe}
            >
              <Image className={s.look} src={a.picture} alt={`${a.name} armor worn, front and back`} width={a.width} height={a.height} sizes="240px" />
              <SlotGrid label={`${a.name}: the four pieces`} title="The four pieces" columns={4}>
                {a.pieces.map((k) => slotOf(k))}
              </SlotGrid>
              <SlotGrid label={`${a.name}: one piece costs`} title="One piece costs" columns={a.ingredients.length}>
                {a.ingredients.map((g) => slotOf(g.item, g.n))}
              </SlotGrid>
            </TooltipCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
