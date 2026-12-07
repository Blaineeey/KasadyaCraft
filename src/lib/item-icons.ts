/**
 * Real in-game item pictures (owner 2026-12-07: "use the icon image I see in minecraft"). The registry is
 * src/content/item-icons.json; scripts/make-item-icons.py turns it into public/items/<key>.png (64x64):
 * KasadyaCraft custom items from our own server pack, vanilla items from Minecraft 1.21.10.
 *
 * Use in content: item: 'coin-gold' on a slot, or {{coin-gold}} inside any text (see RichText).
 * New item: add it to the JSON, run the script, then `node scripts/check-item-icons.mjs`.
 * Owner: SITE ARCHITECT / INTEGRATOR.
 */
import registry from '@/content/item-icons.json'

type Registry = typeof registry
export type ItemKey = Exclude<keyof Registry, `$${string}`>

export interface ItemIconInfo {
  key: ItemKey
  /** In-game name, used for alt text and hover titles. */
  name: string
  /** Public path of the 64x64 PNG. */
  src: string
}

const entries = registry as unknown as Record<string, { name: string } | string>

export function isItemKey(key: string): key is ItemKey {
  return !key.startsWith('$') && typeof entries[key] === 'object'
}

export function itemIcon(key: string): ItemIconInfo | undefined {
  if (!isItemKey(key)) return undefined
  const e = entries[key] as { name: string }
  return { key, name: e.name, src: `/items/${key}.png` }
}

/** The inline token: {{coin-gold}}. Shared by RichText and the plain-text strippers. */
export const ITEM_TOKEN_SOURCE = String.raw`\{\{[a-z0-9-]+\}\}`
const ITEM_TOKENS = new RegExp(String.raw`\{\{[a-z0-9-]+\}\}\s?`, 'g')

/** Text with every {{item}} token removed (aria labels, slugs, table widths, search). */
export function stripItemTokens(text: string): string {
  return text.replace(ITEM_TOKENS, '')
}

const NAMES = new Map<string, ItemKey>()
for (const [k, v] of Object.entries(entries)) {
  if (typeof v === 'object' && isItemKey(k)) NAMES.set(v.name.toLowerCase(), k)
}
const ALIASES: Record<string, ItemKey> = {
  "bottles o' enchanting": 'experience-bottle',
  'netherite blade': 'netherite-sword',
  "bottle o' enchanting": 'experience-bottle',
  'leather armour set': 'leather-chestplate',
  'vote crate key': 'key-vote',
  'resource crate key': 'key-resource',
  'trim crate key': 'key-trim',
  'epic crate key': 'key-epic',
  'spawner crate key': 'key-spawner',
  'cardael crate key': 'key-cardael',
}

/**
 * The picture for an item NAME as the site writes it ("Iron Ingot", "Golden carrots", "Torches", "Resource crate key"):
 * aliases, then the key itself (plural -es/-s dropped), then the registry's names. Undefined when there is none.
 */
export function findItemKey(name: string): ItemKey | undefined {
  const n = name.toLowerCase().trim()
  if (ALIASES[n]) return ALIASES[n]
  const slug = n.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  for (const k of [slug, slug.replace(/es$/, ''), slug.replace(/s$/, '')]) if (isItemKey(k)) return k
  return NAMES.get(n) ?? NAMES.get(n.replace(/s$/, ''))
}

/** "8 iron ingots" -> "{{iron-ingot}} 8 iron ingots": the picture in front of a (counted) item name, if the site has one. */
export function withItemPicture(text: string): string {
  const m = /^(?:\d[\d,]*\s+)?(.+)$/.exec(text.trim())
  const key = m ? findItemKey(m[1]) : undefined
  return key ? `{{${key}}} ${text}` : text
}
