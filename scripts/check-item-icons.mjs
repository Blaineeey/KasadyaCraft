// Checks the item pictures: every {{key}} / item: 'key' / item="key" used in src/ is in src/content/item-icons.json,
// and every registry entry has its public/items/<key>.png (make it with scripts/make-item-icons.py).
//   node scripts/check-item-icons.mjs        exit 1 on a problem
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const reg = JSON.parse(readFileSync(join(root, 'src/content/item-icons.json'), 'utf8'))
const keys = new Set(Object.keys(reg).filter((k) => !k.startsWith('$')))
const problems = []

for (const k of keys) if (!existsSync(join(root, 'public/items', k + '.png'))) problems.push(`no picture public/items/${k}.png`)
for (const f of readdirSync(join(root, 'public/items'))) {
  if (f.endsWith('.png') && !keys.has(f.slice(0, -4))) problems.push(`public/items/${f} is not in the registry`)
}

const used = new Map()
function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.(ts|tsx)$/.test(n)) {
      // comment lines (doc examples such as {{key}}) are skipped
      const s = readFileSync(p, 'utf8')
        .split(/\r?\n/)
        .filter((l) => !/^\s*(\*|\/\/|\/\*)/.test(l))
        .join('\n')
      for (const m of s.matchAll(/\{\{([a-z0-9-]+)\}\}|\bitem[=:]\s*['"{]?['"]([a-z0-9-]+)['"]/g)) {
        const k = m[1] ?? m[2]
        used.set(k, (used.get(k) ?? 0) + 1)
        if (!keys.has(k)) problems.push(`${p.slice(root.length + 1)}: unknown item "${k}"`)
      }
    }
  }
}
walk(join(root, 'src'))

console.log(`${keys.size} items in the registry, ${used.size} used on the site (${[...used.values()].reduce((a, b) => a + b, 0)} times)`)
if (problems.length) {
  console.log(problems.join('\n'))
  process.exit(1)
}
console.log('OK')
