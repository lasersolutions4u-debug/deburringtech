"""Convert public content images to WebP, downscale huge assets, emit dimension map."""
from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUT_META = ROOT / "src" / "data" / "imageMeta.json"

# Folders that ship on the live site. Skip brand mark/logo sources and .orig backups.
INCLUDE_DIRS = ("products", "applications", "factory", "selling", "details")
SKIP_SUFFIXES = (".orig.jpg", ".orig.jpeg", ".orig.png")
MAX_EDGE = 1920
WEBP_QUALITY = 78
JPEG_QUALITY = 82


def should_process(path: Path) -> bool:
    if not path.is_file():
        return False
    name = path.name.lower()
    if any(name.endswith(s) for s in SKIP_SUFFIXES):
        return False
    if path.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        return False
    rel = path.relative_to(PUBLIC).as_posix()
    return any(rel.startswith(f"{d}/") for d in INCLUDE_DIRS)


def optimize(path: Path) -> dict:
    with Image.open(path) as im:
        im = im.convert("RGB") if im.mode in ("RGBA", "P", "LA") else im.convert("RGB")
        w, h = im.size
        scale = min(1.0, MAX_EDGE / max(w, h))
        if scale < 1.0:
            nw, nh = max(1, int(w * scale)), max(1, int(h * scale))
            im = im.resize((nw, nh), Image.Resampling.LANCZOS)
            w, h = nw, nh
            # Rewrite oversized JPEG/PNG sources so fallbacks stay lean too.
            if path.suffix.lower() in {".jpg", ".jpeg"}:
                im.save(path, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
            elif path.suffix.lower() == ".png":
                im.save(path, format="PNG", optimize=True)

        webp_path = path.with_suffix(".webp")
        im.save(webp_path, format="WEBP", quality=WEBP_QUALITY, method=6)

    rel = "/" + path.relative_to(PUBLIC).as_posix()
    return {
        "src": rel,
        "webp": "/" + webp_path.relative_to(PUBLIC).as_posix(),
        "width": w,
        "height": h,
    }


def main() -> None:
    files = sorted(p for p in PUBLIC.rglob("*") if should_process(p))
    meta: dict[str, dict] = {}
    before = 0
    after = 0
    for path in files:
        before += path.stat().st_size
        info = optimize(path)
        webp = PUBLIC / info["webp"].lstrip("/")
        after += webp.stat().st_size
        meta[info["src"]] = {"webp": info["webp"], "width": info["width"], "height": info["height"]}
        # Also key jpeg aliases for .jpeg paths used in data.
        print(f"{info['src']} -> {info['webp']} ({info['width']}x{info['height']})")

    OUT_META.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nwrote {OUT_META.relative_to(ROOT)}")
    print(f"processed {len(files)} images; webp bytes ~{after/1e6:.1f}MB (source scan {before/1e6:.1f}MB)")


if __name__ == "__main__":
    main()
