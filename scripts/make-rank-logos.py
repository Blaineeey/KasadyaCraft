"""Copy the in-game rank badges into public/ranks.

The badges are the chat prefixes players see in game: Nexo glyphs rank_vip ... rank_mvp_plus_plus,
textures in the server pack at plugins/Nexo/pack/assets/kasadya/textures/tags (same files as
"Desktop/MC SERVER/rank-logos"). Our own art, not Mojang's.

Usage: python scripts/make-rank-logos.py <tags dir>

Writes, for each rank id:
  public/ranks/<id>.png         the whole badge (9 px tall, as in game)
  public/ranks/<id>-emblem.png  its square emblem, the left 9x9 (for item slots)
and prints the badge widths, which must match BADGE_WIDTH in src/components/ui/RankLogo.tsx.
"""
import os
import sys

from PIL import Image

RANKS = {
    'vip': 'vip',
    'vip-plus': 'vip_plus',
    'mvp': 'mvp',
    'mvp-plus': 'mvp_plus',
    'mvp-plus-plus': 'mvp_plus_plus',
}
HEIGHT = 9


def main(src: str) -> None:
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'ranks')
    os.makedirs(out, exist_ok=True)
    for rank_id, file in RANKS.items():
        im = Image.open(os.path.join(src, file + '.png')).convert('RGBA')
        if im.height != HEIGHT:
            sys.exit(f'{file}.png is {im.height} px tall, expected {HEIGHT}')
        im.save(os.path.join(out, rank_id + '.png'), optimize=True)
        im.crop((0, 0, HEIGHT, HEIGHT)).save(os.path.join(out, rank_id + '-emblem.png'), optimize=True)
        print(f"  '{rank_id}': {im.width},")


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
