"""Every custom enchant for the wiki: src/content/wiki/enchant-list-data.ts, from the LIVE AdvancedEnchantments enchantments.yml.

  python scripts/make-enchant-list.py <enchantments.yml>

Copy the file read-only from the survival server (plugins/AdvancedEnchantments/enchantments.yml) first. The output is plain
data (names, rarity, items, what triggers it, what it does per level, chance and cooldown series); the page that shows it is
src/content/wiki/enchant-list.ts. Re-run after any enchant change and commit both.

Facts the wording relies on (checked 2026-12-30):
- Health numbers in the config are health points: 2 = one heart. The page says so once.
- AE's LIGHTNING effect is the strike EFFECT only (no damage); Thunderlord's trigger lives in Skript thunderlord.sk.
- Same enchant on several armor pieces (sandbox test 2026-12-30, /root/ceguide/tstk.js): every piece rolls its own chance,
  the cooldown is shared per player and enchant, potion effects take the highest level worn. The page explains it.
"""
import json, re, sys
import yaml

ROOT = __file__.rsplit('scripts', 1)[0]
OUT = ROOT + 'src/content/wiki/enchant-list-data.ts'

RARITY = {'SIMPLE': 'Simple', 'UNIQUE': 'Unique', 'ELITE': 'Elite', 'ULTIMATE': 'Ultimate', 'LEGENDARY': 'Legendary', 'FABLED': 'Fabled'}
RARITY_ORDER = list(RARITY)
SPEARS = {f'{m}_SPEAR' for m in ('WOODEN', 'STONE', 'COPPER', 'IRON', 'GOLDEN', 'DIAMOND', 'NETHERITE')}
ITEM_WORDS = {
    'ALL_HELMET': 'Helmets', 'ALL_CHESTPLATE': 'Chestplates', 'ALL_LEGGINGS': 'Leggings', 'ALL_BOOTS': 'Boots',
    'ALL_ARMOR': 'All armor pieces', 'ELYTRA': 'Elytra', 'ALL_SWORD': 'Swords', 'SPEAR': 'Spears', 'ALL_AXE': 'Axes',
    'BOW': 'Bows', 'CROSSBOW': 'Crossbows', 'TRIDENT': 'Tridents', 'ALL_PICKAXE': 'Pickaxes', 'ALL_SPADE': 'Shovels',
    'ALL_SHOVEL': 'Shovels', 'ALL_HOE': 'Hoes', 'ALL_TOOLS': 'Tools', 'FISHING_ROD': 'Fishing rods', 'GOAT_HORN': 'Goat horns',
}
ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
POTIONS = {
    'SLOW': 'Slowness', 'SPEED': 'Speed', 'FAST_DIGGING': 'Haste', 'SLOW_DIGGING': 'Mining Fatigue', 'INCREASE_DAMAGE': 'Strength',
    'HEAL': 'Instant Health', 'HARM': 'Instant Damage', 'JUMP': 'Jump Boost', 'CONFUSION': 'Nausea', 'REGENERATION': 'Regeneration',
    'DAMAGE_RESISTANCE': 'Resistance', 'FIRE_RESISTANCE': 'Fire Resistance', 'WATER_BREATHING': 'Water Breathing',
    'INVISIBILITY': 'Invisibility', 'BLINDNESS': 'Blindness', 'NIGHT_VISION': 'Night Vision', 'HUNGER': 'Hunger',
    'WEAKNESS': 'Weakness', 'POISON': 'Poison', 'WITHER': 'Wither', 'HEALTH_BOOST': 'Health Boost', 'ABSORPTION': 'Absorption',
    'SATURATION': 'Saturation', 'GLOWING': 'Glowing', 'LEVITATION': 'Levitation', 'LUCK': 'Luck', 'SLOW_FALLING': 'Slow Falling',
    'DOLPHINS_GRACE': "Dolphin's Grace", 'CONDUIT_POWER': 'Conduit Power', 'DARKNESS': 'Darkness',
}
MOBS = {'ZOMBIE': 'zombies', 'SKELETON': 'skeletons', 'SPIDER': 'spiders', 'ENDERMAN': 'endermen and the Ender Dragon',
        'BLAZE': 'Nether mobs (blazes, piglins, ghasts)'}


def strip_colors(s):
    return re.sub(r'(?i)[&\u00a7][0-9a-fk-orx]', '', s.replace('%group-color%', '')).strip()


def rnd(s):
    """'<random number>1-3</random number>' -> '1-3'."""
    return re.sub(r'<random number>\s*([\d.]+)\s*-\s*([\d.]+)\s*</random number>', r'\1-\2', str(s))


def secs(ticks):
    try:
        v = float(ticks) / 20
    except ValueError:
        return None
    return f'{v:g} s'


def num(x):
    try:
        v = float(x)
        return f'{v:g}'
    except ValueError:
        return rnd(x)


def kinds(types):
    t = set(types.split(';'))
    return t


def defensive(t):
    return bool(t & {'DEFENSE', 'DEFENSE_MOB', 'DEFENSE_PROJECTILE', 'FALL_DAMAGE', 'EXPLOSION', 'FIRE', 'DEATH', 'PASSIVE_DEATH'})


def when(types, applies):
    t = kinds(types)
    parts = []
    hit = [w for k, w in (('ATTACK', 'a player'), ('ATTACK_MOB', 'a mob')) if k in t]
    if hit:
        parts.append('you hit ' + ' or '.join(hit))
    shot = [w for k, w in (('SHOOT', 'a player'), ('SHOOT_MOB', 'a mob')) if k in t]
    if shot:
        what = 'your trident' if applies == {'TRIDENT'} else 'your arrow'
        parts.append(f'{what} hits ' + ' or '.join(shot))
    got = [w for k, w in (('DEFENSE', 'a player'), ('DEFENSE_MOB', 'a mob'), ('DEFENSE_PROJECTILE', 'an arrow')) if k in t]
    if got:
        parts.append('you get hit by ' + ', '.join(got[:-1]) + (' or ' if len(got) > 1 else '') + got[-1])
    simple = {
        'MINING': 'you break a block', 'RIGHT_CLICK': 'you right-click', 'HELD': 'while you hold it',
        'KILL_MOB': 'you kill a mob', 'KILL_PLAYER': 'you kill a player', 'DEATH': 'you die', 'FALL_DAMAGE': 'you take fall damage',
        'HOOK_ENTITY': 'your hook hits a player or mob', 'CATCH_FISH': 'you catch something', 'BITE_HOOK': 'a fish bites',
        'ITEM_BREAK': 'the item is about to break', 'REPEATING': 'every few seconds', 'EXPLOSION': 'an explosion hurts you',
        'FIRE': 'fire burns you', 'ELYTRA_FLY': 'you take off with the elytra', 'HORN': 'you blow the horn',
    }
    for k, w in simple.items():
        if k in t and w not in parts:
            parts.append(w)
    if 'EFFECT_STATIC' in t:
        return 'Always on while you wear it'
    if 'KILL_PLAYER' in t and 'KILL_MOB' in t:
        parts = [p for p in parts if p not in ('you kill a mob', 'you kill a player')] + ['you kill a player or mob']
    s = ', or '.join(parts) if len(parts) <= 2 else ', '.join(parts[:-1]) + ' or ' + parts[-1]
    return ('When ' + s) if not s.startswith('while') and not s.startswith('every') else s[0].upper() + s[1:]


def target(tok, defense):
    """Words for an effect target token."""
    if tok is None:
        return None
    m = re.match(r'@Aoe\{([^}]*)\}', tok)
    if m:
        kv = dict(x.split('=', 1) for x in m.group(1).split(',') if '=' in x)
        r = kv.get('radius', kv.get('r', '?'))
        who = {'mobs': 'mobs', 'players': 'players'}.get(kv.get('target', ''), 'everything')
        return f'{who} within {r} blocks'
    low = tok.lower()
    if low in ('@victim',):
        return 'you' if defense else 'the target'
    if low in ('@attacker',):
        return 'the attacker' if defense else 'you'
    if low in ('@self', '@player'):
        return 'you'
    return None


def effect_words(e, t):
    """One AE effect line -> a short phrase, or None for looks/sounds."""
    e = str(e).strip()
    pc = re.search(r'<chance>\s*(\d+)\s*</chance>', e)
    e = re.sub(r'<chance>.*?</chance>', '', e)
    e = re.sub(r'<condition>.*?</condition>', '', e).strip()
    e = rnd(e)
    defense = defensive(t)
    m = re.match(r'^([A-Z_]+)(?::(\S+))?\s*(@\S+)?', e)
    if not m:
        return None
    name, arg, tgt = m.group(1), m.group(2) or '', m.group(3)
    args = arg.split(':') if arg else []
    who = target(tgt, defense)
    on = (lambda default: who or default)
    w = None
    if name == 'POTION' and args:
        pot = POTIONS.get(args[0].upper(), args[0].replace('_', ' ').title())
        lvl = ROMAN[int(args[1]) + 1] if len(args) > 1 and args[1].isdigit() and int(args[1]) + 1 < len(ROMAN) else ''
        dur = secs(args[2]) if len(args) > 2 else None
        w = f'{pot} {lvl}'.strip() + (f' for {dur}' if dur else '')
        tw = on('you')
        if tw != 'you':
            w += f' on {tw}'
    elif name == 'INCREASE_DAMAGE':
        w = f'+{num(args[0]) if args else "?"}% damage'
    elif name == 'DECREASE_DAMAGE':
        w = f'{num(args[0]) if args else "?"}% less damage' + (' taken' if defense else '')
    elif name == 'DO_HARM':
        if arg.startswith('%damage%'):
            w = 'sends the damage back to the attacker' if defense else 'hits again for the same damage'
        elif tgt and tgt.lower() == '@attacker' and not defense:
            w = f'{num(args[0]) if args else "?"} extra damage'  # see the note in the module docstring (Blunt Force)
        else:
            w = f'{num(args[0]) if args else "?"} extra damage to {on("the target")}'
    elif name == 'ADD_HEALTH':
        w = f'heals {on("you") if on("you") != "you" else "you"} {num(args[0])} HP' if args else 'heals you'
    elif name == 'STEAL_HEALTH':
        w = f'steals {num(args[0])} HP' if args else 'steals health'
    elif name == 'NEGATE_DAMAGE':
        w = f'{num(args[0])}% less damage' if args else 'less damage'
    elif name == 'DOUBLE_DAMAGE':
        w = 'double damage'
    elif name == 'HALF_DAMAGE':
        w = 'half damage'
    elif name == 'BURN':
        w = f'sets {on("the target")} on fire'
    elif name == 'LIGHTNING':
        w = f'lightning strike effect on {on("the target")}'
    elif name == 'GUARD' and args:
        w = f'{args[0].replace("_", " ").lower()} guards fight for you'
    elif name == 'CANCEL_EVENT':
        w = {True: 'blocks the hit'}.get(bool(t & {'DEFENSE', 'DEFENSE_MOB', 'DEFENSE_PROJECTILE'}))
        if 'FALL_DAMAGE' in t:
            w = 'no fall damage'
        elif 'EXPLOSION' in t:
            w = 'no explosion damage'
    elif name == 'KILL':
        w = f'kills {on("the target")}'
    elif name == 'EXP':
        if '<math>' in e and '0.25' in e:
            w = 'more XP from the kill (+25% per level)'
        elif '%exp%' in arg:
            w = 'more XP'
        else:
            w = f'+{num(args[0])} XP' if args else 'more XP'
    elif name == 'MORE_DROPS':
        w = 'more drops'
    elif name == 'TNT':
        w = f'explosion at {on("the target")}'
    elif name == 'FIREBALL':
        w = 'shoots a fireball'
    elif name == 'PULL_AWAY':
        w = f'pushes {on("the target")} away'
    elif name == 'PULL_CLOSER':
        w = f'pulls {on("the target")} closer'
    elif name == 'BOOST':
        w = f'launches {on("you")} into the air' if args and args[0].upper() == 'UP' else f'boosts {on("you")} forward'
    elif name == 'ADD_FOOD':
        w = f'+{num(args[0])} food' if args else 'food'
    elif name in ('ADD_DURABILITY_CURRENT_ITEM', 'ADD_DURABILITY_ITEM'):
        w = 'repairs the item a little' if not args or not str(args[0]).startswith('-') else 'damages the item'
    elif name == 'ADD_DURABILITY_ARMOR':
        w = (f'{num(args[0]).lstrip("-")} durability damage to every armor piece of {on("the target")}'
             if args and str(args[0]).startswith('-') else 'repairs your armor a little')
    elif name == 'TELEPORT_BEHIND':
        w = 'teleports you behind the attacker' if defense else 'teleports you behind the target'
    elif name == 'REMOVE_RANDOM_ARMOR':
        w = f'takes off a random armor piece of {on("the target")}'
    elif name == 'DISARM':
        w = f'makes {on("the target")} drop the item in their hand'
    elif name == 'PUMPKIN':
        d = secs(args[0]) if args else None
        w = f'puts a pumpkin on {on("the target")}\'s head' + (f' for {d}' if d else '')
    elif name == 'KEEP_ON_DEATH':
        w = 'you keep the item when you die'
    elif name == 'REVIVE':
        w = 'brings you back with some health'
    elif name == 'DROP_HEAD':
        w = "drops the player's head"
    elif name == 'BREAK_TREE':
        w = 'fells the whole tree'
    elif name == 'SMELT':
        w = 'smelts the drop'
    elif name == 'TP_DROPS':
        w = 'drops go straight into your inventory'
    elif name == 'AUTO_REEL':
        w = 'reels in for you'
    elif name == 'PLANT_SEEDS':
        w = 'plants seeds around you'
    elif name == 'AIR':
        w = 'refills your air'
    elif name == 'REPAIR':
        w = 'repairs the item'
    elif name == 'LAVA_WALKER':
        w = 'walk on lava'
    elif name == 'WATER_WALKER':
        w = 'walk on water'
    elif name == 'SHUFFLE_HOTBAR':
        w = f'shuffles the hotbar of {on("the target")}'
    elif name == 'STOP_KNOCKBACK':
        w = 'no knockback'
    elif name == 'SPAWN_ARROWS':
        w = 'arrows rain down'
    elif name == 'CURE' and args:
        w = f'removes {POTIONS.get(args[0].upper(), args[0].title())}'
    elif name == 'ADD_SOULS':
        w = f'+{num(args[0])} souls' if args else '+souls'
    elif name == 'REMOVE_SOULS':
        w = f'costs {num(args[0])} souls'
    elif name == 'DISABLE_ACTIVATION' and len(args) >= 2:
        w = f'stops their {args[0].title()} for {num(args[1])} s'
    elif name == 'SET_BLOCK':
        w = 'turns the ore into its block'
    elif name == 'BREAK_BLOCK':
        r = re.search(r'r=(\d+)', tgt or '')
        w = f'breaks the blocks around it ({int(r.group(1)) * 2 + 1 if r else 3}x{int(r.group(1)) * 2 + 1 if r else 3})' if r else 'breaks more blocks'
    elif name == 'EXTINGUISH':
        w = f'puts out the fire on {on("you")}'
    elif name == 'RESET_COMBO':
        return None
    if w and pc:
        w += f' ({pc.group(1)}% of the time)'
    return w


def level_words(lv, t):
    out = []
    for e in lv.get('effects') or []:
        w = effect_words(e, t)
        if w and w not in out:
            out.append(w)
    return out


def cond_words(conds, t):
    defense = defensive(t)
    notes = []
    for c in conds:
        c = str(c)
        m = re.match(r'%victim health% > (\d+) : %stop%', c)
        if m:
            hp = int(m.group(1))
            notes.append(('only when you are at' if defense else 'only when the target is at') + f' {hp} HP or less')
            continue
        if '%victim max health% > 100' in c:
            notes.append('never on mobs with more than 100 max health (bosses, big dungeon mobs)')
        elif '%player world% contains NETHER' in c:
            notes.append('only in the Nether')
        elif '%player world% contains _END' in c:
            notes.append('only in the End')
        elif '%is night% = true' in c:
            notes.append('only at night')
        elif '%player is sneaking% = true' in c and '%allow%' in c:
            notes.append('only while you sneak')
        elif '%victim is sneaking% = true : %chance%' in c:
            notes.append('higher chance while you sneak')
        elif '%is under water% = TRUE' in c:
            notes.append('only under water')
        elif '%is headshot% = true' in c:
            notes.append('headshots only')
        elif '%is critical% = true' in c:
            notes.append('critical hits only')
        elif '%is hostile% = true' in c:
            notes.append('hostile mobs only')
        elif '%is hostile% = false' in c:
            notes.append('passive mobs only')
        elif re.search(r'%mob type% = (\w+)', c):
            first = re.search(r'%mob type% = (\w+)', c).group(1)
            notes.append(MOBS.get(first, first.lower() + 's') + ' only')
        elif '%victim is holding% contains SWORD' in c:
            notes.append('only while you hold a sword' if defense else 'only against players holding a sword')
        elif re.search(r'%victim is holding% (=|contains) BOW', c):
            notes.append('only against players holding a bow')
        elif '%attacker is holding%' in c and not defense:
            continue
        elif re.search(r'%attacker is holding% (=|contains) BOW', c):
            notes.append('only against arrows from a bow')
        elif '%attacker is holding% = CROSSBOW' in c:
            notes.append('only against crossbow bolts')
        elif '%attacker is holding% contains AXE' in c:
            notes.append('only against axe hits')
        elif '%attacker is holding% contains SWORD' in c:
            notes.append('only against sword hits')
        elif '%player is holding% = FIREWORK_ROCKET' in c:
            notes.append('while you hold a firework rocket')
        elif '%souls on item% < ' in c:
            notes.append(f'needs {re.search(r"< (\d+)", c).group(1)} souls on the item')
        elif '%souls on item% > ' in c:
            notes.append(f'needs more than {re.search(r"> (\d+)", c).group(1)} souls on the item')
        elif '%block type% contains ORE' in c:
            notes.append('ores only')
        elif '%caught% = PLAYER' in c:
            notes.append('players only')
        elif '%caught% != PLAYER' in c:
            notes.append('players only')
        elif 'phoenix' in c:
            notes.append('not against a Phoenix chestplate')
        elif '%is fully grown% = false' in c:
            notes.append('fully grown crops only')
        elif '%item type% = TRIDENT' in c:
            notes.append('thrown tridents only')
    return notes


def series(vals, unit):
    vals = [v for v in vals]
    if all(v in (None, 0, '0') for v in vals):
        return None
    shown = [num(v) if v is not None else '0' for v in vals]
    if len(set(shown)) == 1:
        return f'{shown[0]}{unit}'
    if len(shown) <= 5:
        return ' / '.join(shown) + unit
    return f'{shown[0]}{unit} at I up to {shown[-1]}{unit} at {ROMAN[len(shown)]}'


def items_of(applies):
    s = set(applies)
    keys = []
    if 'ALL_SWORD' in s:
        keys.append('ALL_SWORD')
    if s & SPEARS:
        keys.append('SPEAR')
    for k in applies:
        if k in SPEARS or k == 'ALL_SWORD':
            continue
        if k == 'ALL_SHOVEL' and 'ALL_SPADE' in s:
            continue
        if k not in keys:
            keys.append(k)
    return keys


def section_of(keys):
    k = set(keys)
    if 'ALL_ARMOR' in k:
        return 'armor'
    for key, sec in (('ALL_HELMET', 'helmet'), ('ALL_CHESTPLATE', 'chestplate'), ('ALL_LEGGINGS', 'leggings'), ('ALL_BOOTS', 'boots')):
        if key in k:
            return sec
    if k == {'ELYTRA'}:
        return 'elytra'
    if 'ALL_SWORD' in k or 'SPEAR' in k:
        return 'melee'
    if 'ALL_AXE' in k and not k & {'ALL_PICKAXE', 'ALL_SPADE', 'ALL_HOE', 'ALL_TOOLS'}:
        return 'axe'
    if k & {'BOW', 'CROSSBOW', 'TRIDENT'}:
        return 'ranged'
    if k & {'ALL_PICKAXE', 'ALL_SPADE', 'ALL_SHOVEL', 'ALL_HOE', 'ALL_TOOLS'}:
        return 'tools'
    if 'FISHING_ROD' in k:
        return 'rod'
    return 'other'


SECTIONS = [
    ('armor', 'Every armor piece', 'These go on a helmet, chestplate, leggings and boots alike, so you can have the same one on several pieces (see Stacking above).'),
    ('helmet', 'Helmets only', ''),
    ('chestplate', 'Chestplates only', ''),
    ('leggings', 'Leggings only', ''),
    ('boots', 'Boots only', ''),
    ('elytra', 'Elytra', ''),
    ('melee', 'Swords and spears', 'Everything that goes on a sword also goes on a spear. Some of these go on axes, bows or tridents too: see the Goes on column.'),
    ('axe', 'Axes', ''),
    ('ranged', 'Bows, crossbows and tridents', ''),
    ('tools', 'Pickaxes, shovels, hoes and tools', ''),
    ('rod', 'Fishing rods', ''),
    ('other', 'Other items', ''),
]


def main():
    src = sys.argv[1]
    data = yaml.safe_load(open(src, encoding='utf-8'))
    rows = []
    for eid, v in data.items():
        levels = v.get('levels') or {}
        lv_keys = sorted(levels, key=lambda x: int(x))
        lvls = [levels[k] for k in lv_keys]
        t = kinds(v['type'])
        keys = items_of(v.get('applies') or [])
        first, last = level_words(lvls[0], t) if lvls else [], level_words(lvls[-1], t) if lvls else []
        if eid == 'sharpnesshook':
            # damage lives in KasadyaGuard (sharpness-hook-damage), AE only plays the sound since 2026-12-29
            chance, cool = '100%', None
            effect = 'when you reel in, the hooked player or mob takes a normal hit of 1 / 2 / 4 / 5 / 7 / 9 / 11 / 14 / 16 damage (I to IX); armor, Protection and their custom enchants count, PvP rules apply'
        elif eid == 'thunderlord':
            # trigger lives in Skript thunderlord.sk since 2026-12-29 (AE chance is 0 on purpose)
            chance, cool, effect = '25 / 45 / 75%', '5 s', 'lightning strike effect on the mob after 3 hits in a row (hits less than 3 s apart; getting hit does not reset the row)'
        else:
            chance = None if 'EFFECT_STATIC' in t else series([100 if l.get('chance') is None else l.get('chance') for l in lvls], '%')
            cool = series([l.get('cooldown') for l in lvls], ' s')
            if first == last or len(lvls) == 1:
                effect = ', '.join(last)
            else:
                effect = f'{ROMAN[1]}: ' + ', '.join(first) + f' · {ROMAN[len(lvls)]}: ' + ', '.join(last)
        conds = []
        for l in lvls:
            cs = l.get('conditions') or []
            for c in (cs if isinstance(cs, list) else [cs]):
                for w in cond_words([c], t):
                    if w not in conds:
                        conds.append(w)
        for l in lvls:
            for e in l.get('effects') or []:
                for c in re.findall(r'<condition>(.*?)</condition>', str(e)):
                    for w in cond_words([c], t):
                        if w not in conds:
                            conds.append(w)
        if eid == 'thunderlord':
            conds = ['monsters only']
        if not effect:
            effect = 'particles and sounds only' if eid == 'epicness' else ''
        hp = sorted({int(m.group(1)) for c in conds for m in [re.search(r'at (\d+) HP or less', c)] if m})
        if len(hp) > 1:
            first = next(c for c in conds if 'HP or less' in c)
            conds = [c for c in conds if 'HP or less' not in c]
            conds.insert(0, first.rsplit(' at ', 1)[0] + f' at {hp[0]}-{hp[-1]} HP or less (higher levels earlier)')
        rows.append({
            'id': eid,
            'name': strip_colors(v['display']),
            'rarity': RARITY.get(v['group'], v['group'].title()),
            'max': len(lvls),
            'section': section_of(keys),
            'goesOn': [ITEM_WORDS.get(k, k.replace('_', ' ').title()) for k in keys],
            'when': when(v['type'], set(v.get('applies') or [])),
            'description': ' '.join(strip_colors(v.get('description', '')).split()),
            'effect': effect,
            'chance': chance,
            'cooldown': cool,
            'notes': conds,
        })
    rows.sort(key=lambda r: (RARITY_ORDER.index(r['rarity'].upper()) if r['rarity'].upper() in RARITY_ORDER else 9, r['name']))
    out = []
    for sid, title, blurb in SECTIONS:
        sec = [r for r in rows if r['section'] == sid]
        if sec:
            out.append({'id': sid, 'title': title, 'blurb': blurb, 'enchants': sec})
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write('/* GENERATED by scripts/make-enchant-list.py from the live AdvancedEnchantments enchantments.yml. Do not edit by hand. */\n')
        f.write('export interface EnchantEntry {\n  id: string\n  name: string\n  rarity: string\n  max: number\n  goesOn: string[]\n'
                '  when: string\n  description: string\n  effect: string\n  chance: string | null\n  cooldown: string | null\n  notes: string[]\n}\n')
        f.write('export interface EnchantSection {\n  id: string\n  title: string\n  blurb: string\n  enchants: EnchantEntry[]\n}\n')
        f.write(f'export const ENCHANT_COUNT = {len(rows)}\n')
        f.write('export const ENCHANT_SECTIONS: EnchantSection[] = ')
        clean = [{**s, 'enchants': [{k: e[k] for k in e if k != 'section'} for e in s['enchants']]} for s in out]
        f.write(json.dumps(clean, ensure_ascii=False, indent=1))
        f.write('\n')
    print(f'{len(rows)} enchants -> {OUT}')
    for s in out:
        print(f"  {s['title']}: {len(s['enchants'])}")


if __name__ == '__main__':
    main()
