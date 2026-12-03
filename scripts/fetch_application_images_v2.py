"""Fetch application-card industry scenes (cabinets, elevator, machinery)."""
from __future__ import annotations

import ssl
import urllib.request
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "applications"
OUT.mkdir(parents=True, exist_ok=True)

opener = urllib.request.build_opener(
    urllib.request.HTTPSHandler(context=ssl.create_default_context())
)
opener.addheaders = [("User-Agent", "Mozilla/5.0 DeburringTechSite/1.0")]
urllib.request.install_opener(opener)

SOURCES: dict[str, list[str]] = {
    "cabinets.jpg": [
        "https://images.pexels.com/photos/39639325/pexels-photo-39639325.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/19841115/pexels-photo-19841115.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    "elevator.jpg": [
        "https://images.pexels.com/photos/7722159/pexels-photo-7722159.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/8243095/pexels-photo-8243095.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/38816564/pexels-photo-38816564.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/2602733/pexels-photo-2602733.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    "machinery.jpg": [
        "https://images.pexels.com/photos/29411121/pexels-photo-29411121.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/15954898/pexels-photo-15954898.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/36465273/pexels-photo-36465273.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
}


def normalize(im: Image.Image) -> Image.Image:
    im = im.convert("RGB")
    w, h = im.size
    ratio = w / h
    if ratio < 1.15:
        nh = int(w / 1.4)
        top = max(0, (h - nh) // 2)
        im = im.crop((0, top, w, min(h, top + nh)))
    elif ratio > 1.9:
        nw = int(h * 1.5)
        left = max(0, (w - nw) // 2)
        im = im.crop((left, 0, left + nw, h))
    w, h = im.size
    return im.resize((1600, max(900, int(1600 * h / w))), Image.Resampling.LANCZOS)


def fetch(name: str, urls: list[str]) -> bool:
    dest = OUT / name
    for url in urls:
        try:
            print("GET", name, url[:95])
            with urllib.request.urlopen(url, timeout=45) as resp:
                data = resp.read()
            im = normalize(Image.open(BytesIO(data)))
            im.save(dest, quality=88, optimize=True)
            print("OK", name, im.size, dest.stat().st_size)
            return True
        except Exception as exc:  # noqa: BLE001
            print("FAIL", name, exc)
    return False


def main() -> None:
    for name, urls in SOURCES.items():
        print("RESULT", name, fetch(name, urls))
    print("files:", sorted(p.name for p in OUT.glob("*.jpg")))


if __name__ == "__main__":
    main()
