"""
Builds src/content/wiki/enchant-list.ts: every custom enchant on the server, grouped by rarity,
with what it does, the max level and what it goes on.

Why: Bedrock and mobile players cannot right-click an enchant book or the Enchant Guide in /ae
to read what an enchant does, so the site lists them all.

Input: a copy of plugins/AdvancedEnchantments/enchantments.yml from the Survival server
(and groups.yml next to it for the rarity names and order). Needs PyYAML.

    python scripts/make-enchant-list.py path/to/enchantments.yml [path/to/groups.yml]

Re-run it after adding, removing or editing enchants on the server, then commit the result.
"""
import json
import os
import re
import sys
from datetime import date

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', 'content', 'wiki', 'enchant-list.ts')

# Rarity order and the slot rarity colour the site uses for each (same mapping as custom-enchants.ts).
ORDER = ['SIMPLE', 'UNIQUE', 'ELITE', 'ULTIMATE', 'LEGENDARY', 'FABLED']
BLURB = {
    'SIMPLE': 'The cheapest books (400 XP points at `/enchanter`). Small but handy boosts.',
    'UNIQUE': 'A step up (800 XP points). Useful extras for tools and armour.',
    'ELITE': 'Strong effects for fights and farming (2,500 XP points).',
    'ULTIMATE': 'Powerful enchants, many of them for PvP (5,000 XP points).',
    'LEGENDARY': 'Rare and very strong (25,000 XP points).',
    'FABLED': 'The rarest and strongest books (40,000 XP points).',
}


def clean(text):
    """Strip Minecraft colour codes and AE placeholders, join lines."""
    text = str(text or '')
    text = text.replace('%group-color%', '')
    text = re.sub(r'[&§][0-9a-fk-orA-FK-OR]', '', text)
    text = re.sub(r'[&§]#[0-9a-fA-F]{6}', '', text)
    text = re.sub(r'\s*\n\s*', ' ', text).strip()
    # The site parses `code`, **bold** and [links](...) inside table cells: keep enchant text literal.
    text = text.replace('`', "'").replace('**', '').replace('[', '(').replace(']', ')')
    if text and text[-1] not in '.!?)':
        text += '.'
    return text


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ench_path = sys.argv[1]
    groups_path = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(ench_path), 'groups.yml')

    enchants = yaml.safe_load(open(ench_path, encoding='utf-8')) or {}
    names = {}
    if os.path.exists(groups_path):
        for gid, g in (yaml.safe_load(open(groups_path, encoding='utf-8')) or {}).get('groups', {}).items():
            names[gid] = clean(g.get('group-name') or gid.title()).rstrip('.')

    by_group = {g: [] for g in ORDER}
    for key, e in enchants.items():
        if not isinstance(e, dict):
            continue
        group = str(e.get('group', 'SIMPLE')).upper()
        by_group.setdefault(group, []).append(
            {
                'name': clean(e.get('display') or key).rstrip('.'),
                'max': len(e.get('levels') or {}) or 1,
                'on': clean(e.get('applies-to') or '').rstrip('.'),
                'does': clean(e.get('description') or ''),
            }
        )

    groups = [g for g in ORDER if by_group.get(g)] + [g for g in by_group if g not in ORDER and by_group[g]]
    total = sum(len(by_group[g]) for g in groups)

    def roman(n):
        vals = [(10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
        out = ''
        for v, s in vals:
            while n >= v:
                out += s
                n -= v
        return out

    body = []
    body.append({'type': 'p', 'text': (
        f'Every custom enchant on KasadyaCraft ({total} in total), what it does, its highest level and what it goes on. '
        'How to get books and put them on your gear is on [Custom enchants](/wiki/custom-enchants).'
    )})
    body.append({'type': 'callout', 'tone': 'tip', 'title': 'Playing on Bedrock or mobile?', 'text': (
        'You cannot right-click a book or the Enchant Guide to read it. Look up the enchant name here instead. '
        'Use your browser search (Find in page) to jump to an enchant.'
    )})
    body.append({'type': 'table', 'caption': 'Enchants per rarity', 'head': ['Rarity', 'Enchants', 'Book price at /enchanter'],
                 'rows': [[names.get(g, g.title()), str(len(by_group[g])),
                           {'SIMPLE': '400', 'UNIQUE': '800', 'ELITE': '2,500', 'ULTIMATE': '5,000',
                            'LEGENDARY': '25,000', 'FABLED': '40,000'}.get(g, '-') + ' XP points'] for g in groups]})
    for g in groups:
        label = names.get(g, g.title())
        rows = sorted(by_group[g], key=lambda r: r['name'].lower())
        body.append({'type': 'h2', 'text': f'{label} enchants', 'id': g.lower()})
        if g in BLURB:
            body.append({'type': 'p', 'text': BLURB[g]})
        body.append({'type': 'table', 'caption': f'{label} enchants', 'head': ['Enchant', 'Max level', 'Goes on', 'What it does'],
                     'rows': [[f"**{r['name']}**", roman(r['max']), r['on'], r['does']] for r in rows]})

    keywords = ['enchant list', 'all enchants', 'enchants', 'custom enchants', 'what does', 'bedrock', 'mobile'] + \
        sorted({r['name'].lower() for g in groups for r in by_group[g]})

    today = date.today().isoformat()
    ts = f"""import type {{ WikiPage }} from '@/lib/content'

/*
 * GENERATED by scripts/make-enchant-list.py from plugins/AdvancedEnchantments/enchantments.yml (Survival).
 * Do not edit by hand: change the server config, then re-run the script.
 * Made so Bedrock/mobile players (no right-click) can read what each enchant does.
 */
export const enchantList: WikiPage = {{
  slug: 'enchant-list',
  title: 'Enchant list',
  summary: {json.dumps(f'All {total} custom enchants with what they do, their max level and what they go on. Made for Bedrock and mobile players who cannot right-click books.')},
  icon: 'enchant',
  category: 'features',
  order: 5.5,
  updated: '{today}',
  keywords: {json.dumps(keywords, ensure_ascii=False)},
  related: ['custom-enchants', 'dungeon-items'],
  body: {json.dumps(body, ensure_ascii=False, indent=2)},
}}
"""
    open(OUT, 'w', encoding='utf-8', newline='\n').write(ts)
    print(f'wrote {OUT}: {total} enchants in {len(groups)} rarities')


if __name__ == '__main__':
    main()
