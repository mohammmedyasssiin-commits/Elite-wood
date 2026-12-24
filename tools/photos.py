"""Replace site photos with edited ones.

Put the edited files in a folder, each named after the photo it replaces
(p11-01.jpg, IMG_0123.png, ...), then run:  python3 tools/photos.py FOLDER
Both sizes the site uses are written, without location or camera data.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

ASSETS = Path(__file__).resolve().parent.parent / 'assets'


def save(im, name):
    for folder, side, quality in ((ASSETS, 1800, 82), (ASSETS / 'sm', 800, 78)):
        copy = im.copy()
        copy.thumbnail((side, side), Image.LANCZOS)
        copy.save(folder / f'{name}.webp', quality=quality, method=4)
    if name == 'p11-01':  # the photo shown when the site link is shared
        ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(.5, .6)).save(ASSETS / 'og.jpg', quality=85)


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    for path in sorted(Path(sys.argv[1]).iterdir()):
        if path.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.webp'):
            continue
        if not (ASSETS / f'{path.stem}.webp').exists():
            print('No photo with this name on the site:', path.name)
            continue
        save(ImageOps.exif_transpose(Image.open(path)).convert('RGB'), path.stem)
        print('Replaced', path.stem)
