"""Replaces one picture on the site. Needs Pillow. The README explains the slots.
Usage: python3 swap-picture.py <slug> <slot> <picture> [--at 0.5]"""
import argparse, re
from pathlib import Path
from PIL import Image, ImageOps

here = Path(__file__).parent
args = argparse.ArgumentParser(description=__doc__)
for a in ('slug', 'slot', 'picture'): args.add_argument(a)
args.add_argument('--at', type=float, default=0.5, help='what to keep when cropping: 0 is left or top, 1 is right or bottom')
a = args.parse_args()

entry = re.search(rf"slug: '{re.escape(a.slug)}',[^\n]*?\bkey: '(\w+)'(.*?)\n  \}}", (here / 'site.mjs').read_text(), re.S)
if not entry: raise SystemExit(f'No game called {a.slug} in site.mjs')
key, press = entry[1], re.findall(r"\['([\w-]+)', '", entry[2].split('files:')[1])
assets, files = here / 'public/assets', here / f'public/files/{key}'
new = ImageOps.exif_transpose(Image.open(a.picture)).convert('RGB')

def save(path, size, picture=new):
    if min(picture.width / size[0], picture.height / size[1]) < 1: print(f'Note: the picture is smaller than {size[0]}x{size[1]}, so it may look soft')
    ImageOps.fit(picture, size, Image.LANCZOS, centering=(a.at, a.at)).save(path, quality=84, **({'method': 6} if path.suffix == '.webp' else {'optimize': True}))
    print('Saved', path.relative_to(here), 'x'.join(map(str, size)))

def same(path):  # keep the size of the picture being replaced
    if not path.exists(): raise SystemExit(f'{path.relative_to(here)} does not exist')
    with Image.open(path) as old: return old.size

if a.slot in ('play', 'share'):
    save(assets / (f'{key}-play.webp' if a.slot == 'play' else f'share-{key}.jpg'), (720, 480) if a.slot == 'play' else (1200, 630))
elif a.slot == 'icon':
    save(files / 'icon.png', (512, 512)); save(assets / f'icon-{key}.webp', (96, 96))
elif a.slot.isdigit():
    path = assets / f'{key}-{a.slot}.webp'; save(path, same(path))
elif a.slot in press:
    small = assets / f'p/{key}-{a.slot}.webp'; size = same(small)
    new.save(files / f'{a.slot}.jpg', quality=90, optimize=True); print('Saved', f'public/files/{key}/{a.slot}.jpg', f'{new.width}x{new.height}')
    save(small, size)
else:
    raise SystemExit(f"No slot called {a.slot}. Use play, share, icon, a number, or one of: {', '.join(press)}")
