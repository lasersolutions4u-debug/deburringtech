"""Generate a single consistent EUCHIO O icon set (transparent ring + iOS solid)."""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / "public" / "brand"
PUBLIC = Path(__file__).resolve().parents[1] / "public"
RED = (255, 49, 49, 255)
IOS_BG = (10, 10, 10, 255)


def make_ring(size: int, *, solid_bg: tuple[int, int, int, int] | None = None) -> Image.Image:
    """Draw a centered red O. Transparent by default; optional solid background for iOS."""
    scale = 8
    canvas = size * scale
    bg = solid_bg if solid_bg is not None else (0, 0, 0, 0)
    img = Image.new("RGBA", (canvas, canvas), bg)
    draw = ImageDraw.Draw(img)

    # Keep the ring well inside the canvas so SERP/tab crops never clip a hard edge.
    pad = int(canvas * 0.20)
    outer = [pad, pad, canvas - pad - 1, canvas - pad - 1]
    stroke = int((canvas - 2 * pad) * 0.30)
    draw.ellipse(outer, fill=RED)

    hole = [
        pad + stroke,
        pad + stroke,
        canvas - pad - stroke - 1,
        canvas - pad - stroke - 1,
    ]
    draw.ellipse(hole, fill=bg)
    return img.resize((size, size), Image.Resampling.LANCZOS)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    # Browser / Google Search — transparent only, new filename to bust SERP cache.
    for size, name in [
        (16, "icon-16.png"),
        (32, "icon-32.png"),
        (48, "icon-48.png"),
        (64, "icon-64.png"),
        (192, "icon-192.png"),
        (512, "icon-512.png"),
    ]:
        make_ring(size).save(OUT / name, optimize=True)
        print("wrote", name)

    # Keep legacy mark-* names as the same transparent art for old references.
    for size, name in [(16, "mark-16.png"), (32, "mark-32.png"), (64, "mark-64.png"), (512, "mark-512.png")]:
        make_ring(size).save(OUT / name, optimize=True)
        print("wrote", name)

    # iOS home-screen only — solid dark square (do not use as primary favicon).
    make_ring(180, solid_bg=IOS_BG).save(OUT / "apple-touch-icon.png", optimize=True)
    make_ring(180, solid_bg=IOS_BG).save(OUT / "mark-180.png", optimize=True)
    print("wrote apple-touch-icon.png / mark-180.png")

    # Multi-resolution favicon.ico at site root (Google still checks /favicon.ico).
    ico_sizes = [16, 32, 48]
    ico_images = [make_ring(s) for s in ico_sizes]
    ico_path = PUBLIC / "favicon.ico"
    ico_images[0].save(
        ico_path,
        format="ICO",
        sizes=[(s, s) for s in ico_sizes],
        append_images=ico_images[1:],
    )
    print("wrote", ico_path.relative_to(PUBLIC.parent))

    # Clean SVG source of truth.
    (OUT / "favicon.svg").write_text(
        """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <circle cx="16" cy="16" r="8.5" stroke="#ff3131" stroke-width="5"/>
</svg>
""",
        encoding="utf-8",
    )
    print("wrote favicon.svg")


if __name__ == "__main__":
    main()
