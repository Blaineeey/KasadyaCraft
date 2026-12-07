"""Item icons for the website: public/items/<key>.png (64x64), from src/content/item-icons.json.

Sources (owner 2026-12-07: real in-game pictures, our pack + vanilla):
  "vanilla:<id>"   Minecraft 1.21.10 item as the inventory shows it: flat items from their item texture, blocks drawn as the
                   3D cube of their block model (BedrockPack/tools/render3d.py, the model's display.gui view).
  "pack:<id>"      a KasadyaCraft custom item: its icon from the Bedrock build of our server pack (BedrockPack/out/
                   KasadyaCraft.mcpack, textures/kasadya/items/<id>.png; 3D items are already drawn there; the declined asset
                   bundle is not in it).
  "file:<path>"    any other PNG (path relative to this repo).
  "model:<name>"   scripts/item-models/<name>.json, a hand-written model for items the game draws with a special renderer
                   (shield, shulker box), with the game's own textures.
  "tint": [r,g,b]  optional: colour for the first layer of a vanilla item (potions).

  python scripts/make-item-icons.py <vanilla dir> <KasadyaCraft.mcpack> <render3d.py dir> [--only key,key]

<vanilla dir> = assets/minecraft/{textures,models,items} of the 1.21.10 client jar, extracted (textures: block/, item/, and
entity/shield_base_nopattern.png + entity/shulker/shulker.png for scripts/item-models). Existing icons are rebuilt.
"""
import io, json, os, sys, zipfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REG = os.path.join(ROOT, 'src', 'content', 'item-icons.json')
OUT = os.path.join(ROOT, 'public', 'items')
SIZE = 64
# Colours the game puts on grey textures in the inventory (default grass/foliage colour, undyed leather).
TINTS = {'block/grass_block_top': (124, 189, 107), 'block/grass_block_side_overlay': (124, 189, 107), 'block/short_grass': (124, 189, 107),
         'block/fern': (124, 189, 107), 'block/oak_leaves': (72, 181, 24), 'block/vine': (72, 181, 24),
         'item/leather_helmet': (160, 101, 64), 'item/leather_chestplate': (160, 101, 64), 'item/leather_leggings': (160, 101, 64),
         'item/leather_boots': (160, 101, 64), 'item/leather_horse_armor': (160, 101, 64)}


def tint(im, rgb):
    r, g, b, a = im.split()
    r, g, b = (c.point(lambda v, k=k: v * k // 255) for c, k in zip((r, g, b), rgb))
    return Image.merge('RGBA', (r, g, b, a))


def load_json(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


class Vanilla:
    def __init__(self, base, render3d):
        self.base = base
        self.render3d = render3d

    def tex(self, ref):
        ref = ref.split(':')[-1]
        p = os.path.join(self.base, 'textures', ref + '.png')
        if not os.path.exists(p):
            return None
        im = Image.open(p).convert('RGBA')
        if im.height > im.width:                       # animated strip: first frame
            im = im.crop((0, 0, im.width, im.width))
        return tint(im, TINTS[ref]) if ref in TINTS else im

    def model(self, ref):
        """the model with its parents merged (textures, elements, display)"""
        ref = ref.split(':')[-1]
        p = os.path.join(self.base, 'models', ref + '.json')
        if not os.path.exists(p):
            return None
        m = load_json(p)
        parent = m.get('parent')
        merged = self.model(parent) if parent and not parent.split(':')[-1].startswith('builtin/') else None
        merged = dict(merged or {})
        merged['textures'] = {**(merged.get('textures') or {}), **(m.get('textures') or {})}
        for k in ('elements', 'display'):
            if k in m:
                merged[k] = {**(merged.get(k) or {}), **m[k]} if k == 'display' else m[k]
        merged.setdefault('chain', []).append(ref)
        return merged

    def resolve(self, textures, ref):
        for _ in range(10):
            if not isinstance(ref, str) or not ref.startswith('#'):
                return ref
            ref = textures.get(ref[1:])
        return None

    def item_model_ref(self, item):
        """the model the inventory shows: items/<id>.json, following fallbacks, conditions, selects and range dispatches"""
        def find(m, depth=0):
            if not isinstance(m, dict) or depth > 8:
                return None
            if m.get('type', '').endswith(':model') or m.get('type') == 'model':
                return m.get('model')
            for k in ('fallback', 'on_false', 'on_true', 'model'):
                r = find(m.get(k), depth + 1)
                if r:
                    return r
            for k in ('cases', 'entries'):
                for c in m.get(k) or []:
                    r = find(c.get('model'), depth + 1)
                    if r:
                        return r
            return None
        p = os.path.join(self.base, 'items', item + '.json')
        return (find(load_json(p).get('model')) if os.path.exists(p) else None) or 'item/' + item

    def draw_model(self, m):
        return self.draw3d(m, m.get('textures') or {})

    def icon(self, item, layer0_tint=None):
        """layer0_tint: colour of the first layer (potions: their effect colour), as the game draws it"""
        ref = self.item_model_ref(item)
        m = self.model(ref) if ref else None
        if m is None:
            raise SystemExit('vanilla %s: no model %s' % (item, ref))
        chain = m.get('chain', [])
        tx = m['textures']
        if 'elements' not in m and any(c in ('item/generated', 'item/handheld', 'item/handheld_rod') or c.startswith('item/generated') for c in chain) or ('layer0' in tx and 'elements' not in m):
            out = None
            for i in range(5):                          # layers on top of each other (only the registry's tint is applied)
                t = self.resolve(tx, tx.get('layer%d' % i))
                im = self.tex(t) if t else None
                if im is None:
                    continue
                if i == 0 and layer0_tint:
                    im = tint(im, layer0_tint)
                out = im if out is None else Image.alpha_composite(out, im.resize(out.size, Image.NEAREST))
            if out is None:
                raise SystemExit('vanilla %s: no layer textures' % item)
            return out.resize((SIZE, SIZE), Image.NEAREST)
        return self.draw3d(m, tx, item)

    def draw3d(self, m, tx, item='model'):
        # render3d.py's axes differ from the game's: the game's gui view (rx, ry, rz) is (-rx, ry - 180, rz) there
        # (checked 2026-12-07: log ends on top, furnace and carved pumpkin faces on the left, as in the inventory)
        disp = dict(m.get('display') or {}); g = dict(disp.get('gui') or {})
        rx, ry, rz = (g.get('rotation') or [30, 225, 0])[:3]
        g['rotation'] = [-rx, ry - 180, rz]; disp['gui'] = g
        # some models name face textures without the '#' (heavy_core: "texture": "all"); the game accepts both
        elements = [dict(e, faces={k: dict(f, texture='#' + f['texture']) if f.get('texture') in tx else f
                                   for k, f in (e.get('faces') or {}).items()}) for e in (m.get('elements') or [])]
        model = {'elements': elements, 'display': disp,
                 'textures': {k: self.resolve(tx, v) for k, v in tx.items()}}
        im = self.render3d.render(model, lambda t: self.tex(t) if t else None, size=SIZE, ss=4)
        if im is None:
            raise SystemExit('vanilla %s: nothing drawn (special renderer?)' % item)
        return im


def main():
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    vdir, mcpack, rdir = sys.argv[1:4]
    only = set(sys.argv[sys.argv.index('--only') + 1].split(',')) if '--only' in sys.argv else None
    sys.path.insert(0, rdir)
    import render3d
    van = Vanilla(vdir, render3d)
    pack = zipfile.ZipFile(mcpack)
    reg = load_json(REG)
    os.makedirs(OUT, exist_ok=True)
    done = 0
    for key, d in reg.items():
        if key.startswith('$') or (only and key not in only):
            continue
        src = d['from']
        kind, _, ref = src.partition(':')
        if kind == 'vanilla':
            im = van.icon(ref, d.get('tint'))
        elif kind == 'pack':
            try:
                im = Image.open(io.BytesIO(pack.read('textures/kasadya/items/%s.png' % ref))).convert('RGBA')
            except KeyError:
                raise SystemExit('pack %s: no icon textures/kasadya/items/%s.png' % (key, ref))
            if im.height > im.width:
                im = im.crop((0, 0, im.width, im.width))
            im = im.resize((SIZE, SIZE), Image.NEAREST if im.width <= SIZE else Image.LANCZOS)
        elif kind == 'model':
            im = van.draw_model(load_json(os.path.join(ROOT, 'scripts', 'item-models', ref + '.json')))
        elif kind == 'file':
            im = Image.open(os.path.join(ROOT, ref)).convert('RGBA').resize((SIZE, SIZE), Image.NEAREST)
        else:
            raise SystemExit('%s: unknown source %s' % (key, src))
        im.save(os.path.join(OUT, key + '.png'), optimize=True)
        done += 1
    print(done, 'icons in', OUT)


if __name__ == '__main__':
    main()
