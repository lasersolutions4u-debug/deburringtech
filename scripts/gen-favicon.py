"""Generate transparent EUCHIO O favicons and dark apple-touch marks."""
from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / "public" / "brand"
RED = (255, 49, 49, 255)


def make_ring(size: int, dark_bg: bool = False) -> Image.Image:
    scale = 8
    s = size * scale
    bg = (10, 10, 10, 255) if dark_bg else (0, 0, 0, 0)
    img = Image.new("RGBA", (s, s), bg)
    draw = ImageDraw.Draw(img)

    pad = int(s * 0.125)
    outer = s - pad
    stroke = int((outer - pad) * 0.31)
    bbox = [pad, pad, outer - 1, outer - 1]
    draw.ellipse(bbox, fill=RED)

    inset = pad + stroke
    inner = [inset, inset, outer - 1 - stroke, outer - 1 - stroke]
    punch = (10, 10, 10, 255) if dark_bg else (0, 0, 0, 0)
    draw.ellipse(inner, fill=punch)

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main() -> None:
    for size, name in [(16, "mark-16.png"), (32, "mark-32.png"), (64, "mark-64.png")]:
        make_ring(size, dark_bg=False).save(OUT / name, optimize=True)
        print("wrote", name)

    for size, name in [(180, "mark-180.png"), (512, "mark-512.png")]:
        make_ring(size, dark_bg=True).save(OUT / name, optimize=True)
        print("wrote", name)

    for name in ["mark-16.png", "mark-32.png", "mark-64.png", "mark-180.png", "mark-512.png"]:
        im = Image.open(OUT / name).convert("RGBA")
        w, h = im.size
        corners = [
            im.getpixel((0, 0)),
            im.getpixel((w - 1, 0)),
            im.getpixel((0, h - 1)),
            im.getpixel((w - 1, h - 1)),
            im.getpixel((w // 2, h // 2)),
        ]
        print(name, im.size, "corners+center", corners)


if __name__ == "__main__":
    main()
