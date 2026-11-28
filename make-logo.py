"""Extract the real NEEV emblem from the SAHAS archive poster.

Run: python make-logo.py

Source: assets/img/sahas-poster.png (the SAHAS India site's archive/OG image).
Output: assets/img/neev-logo.png — a transparent crop of the boy-on-leaf emblem.
"""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "assets" / "img" / "sahas-poster.png"
OUT = ROOT / "assets" / "img" / "neev-logo.png"

im = Image.open(SRC).convert("RGBA")
px = im.load()

# Make the poster's white paper transparent while keeping the emblem's
# cream/yellow details. Only near-white pixels are removed.
for y in range(im.height):
    for x in range(im.width):
        r, g, b, _ = px[x, y]
        white_amount = min(r, g, b)
        if white_amount >= 250:
            alpha = 0
        elif white_amount >= 240:
            alpha = int((250 - white_amount) * 25.5)
        else:
            alpha = 255
        px[x, y] = (r, g, b, alpha)

# The emblem sits in this square of the 1080×1080 poster. It excludes the
# poster's top and bottom text while keeping the circle, sun, leaf and child.
box = (150, 140, 930, 950)
logo = im.crop(box)

bbox = logo.getchannel("A").getbbox()
if bbox:
    pad = 12
    logo = logo.crop((
        max(0, bbox[0] - pad),
        max(0, bbox[1] - pad),
        min(logo.width, bbox[2] + pad),
        min(logo.height, bbox[3] + pad),
    ))

# Keep it square so it behaves well as a header mark and favicon.
size = max(logo.size)
canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
canvas.alpha_composite(logo, ((size - logo.width) // 2, (size - logo.height) // 2))
canvas.save(OUT, optimize=True)

print(f"Wrote {OUT.relative_to(ROOT)} ({canvas.width}×{canvas.height})")
