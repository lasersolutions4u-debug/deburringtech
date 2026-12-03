"""Download royalty-free industry application scenes for application cards."""
from __future__ import annotations

import shutil
import ssl
import urllib.request
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "applications"
OUT.mkdir(parents=True, exist_ok=True)

ctx = ssl.create_default_context()
opener = urllib.request.build_opener(urllib.request.HTTPSHandler(context=ctx))
opener.addheaders = [
    ("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) DeburringTechSite/1.0")
]
urllib.request.install_opener(opener)

SOURCES: dict[str, list[str]] = {
    "laser.jpg": [
        "https://images.pexels.com/photos/29988985/pexels-photo-29988985.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    "precision.jpg": [
        # Coiled sheet metal stock in factory
        "https://images.pexels.com/photos/37598393/pexels-photo-37598393.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    "stainless.jpg": [
        # Stainless industrial equipment / fabrication
        "https://images.pexels.com/photos/33514501/pexels-photo-33514501.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/29842696/pexels-photo-29842696.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    "semiconductor.jpg": [
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
        "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    "flame.jpg": [
        # Plasma cutting on metal sheet
        "https://images.pexels.com/photos/17180807/pexels-photo-17180807.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
}


def normalize(im: Image.Image) -> Image.Image:
    im = im.convert("RGB")
    w, h = im.size
    ratio = w / h
    if ratio < 1.2:
        nh = int(w / 1.4)
        top = max(0, (h - nh) // 2)
        im = im.crop((0, top, w, top + nh))
    elif ratio > 1.85:
        nw = int(h * 1.5)
        left = max(0, (w - nw) // 2)
        im = im.crop((left, 0, left + nw, h))
    w, h = im.size
    target_w = 1600
    target_h = max(900, int(target_w * h / w))
    return im.resize((target_w, target_h), Image.Resampling.LANCZOS)


def fetch(name: str, urls: list[str]) -> bool:
    dest = OUT / name
    for url in urls:
        try:
            print("GET", name, url[:90])
            with urllib.request.urlopen(url, timeout=40) as resp:
                data = resp.read()
            im = normalize(Image.open(BytesIO(data)))
            im.save(dest, quality=88, optimize=True)
            print("OK", name, im.size, dest.stat().st_size)
            return True
        except Exception as exc:  # noqa: BLE001
            print("FAIL", name, exc)
    return False


def main() -> None:
    # Prefer existing logo-free laser hero for laser blanking.
    hero = ROOT / "public" / "products" / "hero-application.jpg"
    if hero.exists():
        shutil.copy2(hero, OUT / "laser.jpg")
        print("laser: copied hero-application", (OUT / "laser.jpg").stat().st_size)

    for name, urls in SOURCES.items():
        if name == "laser.jpg":
            print("RESULT laser.jpg True (local hero)")
            continue
        print("RESULT", name, fetch(name, urls))

    print("files:", sorted(p.name for p in OUT.glob("*")))


if __name__ == "__main__":
    main()
