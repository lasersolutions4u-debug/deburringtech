"""Build page-used WebP assets, responsive widths, and the dimension map."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
SRC = ROOT / "src"
OUT_META = SRC / "data" / "imageMeta.json"

INCLUDE_DIRS = ("products", "applications", "factory", "selling", "details")
SKIP_SUFFIXES = (".orig.jpg", ".orig.jpeg", ".orig.png")
HERO_SOURCES = {"/products/hero-application.jpg"}
HERO_MAX_EDGE = 1920
CONTENT_MAX_EDGE = 1600
RESPONSIVE_WIDTHS = (640, 960, 1280)
WEBP_QUALITY = 74
JPEG_QUALITY = 80
REF_RE = re.compile(r"/[A-Za-z0-9_./-]+\.(?:jpg|jpeg|png)")


def collect_used_sources() -> set[str]:
    refs: set[str] = set()
    files = [ROOT / "index.html", *SRC.rglob("*")]
    for path in files:
        if path.suffix not in {".ts", ".tsx", ".html", ".css", ".json"}:
            continue
        if path.name == "imageMeta.json":
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        refs.update(REF_RE.findall(text))
    used = set()
    for ref in refs:
        rel = ref.lstrip("/")
        if any(rel.startswith(f"{d}/") for d in INCLUDE_DIRS):
            used.add(ref if ref.startswith("/") else f"/{ref}")
    return used


def should_process(path: Path, used: set[str]) -> bool:
    if not path.is_file():
        return False
    name = path.name.lower()
    if any(name.endswith(s) for s in SKIP_SUFFIXES):
        return False
    if path.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        return False
    rel = "/" + path.relative_to(PUBLIC).as_posix()
    return rel in used


def max_edge_for(rel: str) -> int:
    return HERO_MAX_EDGE if rel in HERO_SOURCES else CONTENT_MAX_EDGE


def save_jpeg(im: Image.Image, path: Path) -> None:
    if path.suffix.lower() in {".jpg", ".jpeg"}:
        im.save(path, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    elif path.suffix.lower() == ".png":
        im.save(path, format="PNG", optimize=True)


def save_webp(im: Image.Image, path: Path) -> None:
    im.save(path, format="WEBP", quality=WEBP_QUALITY, method=6)


def variant_path(path: Path, width: int) -> Path:
    return path.with_name(f"{path.stem}-{width}.webp")


def optimize(path: Path) -> dict:
    rel = "/" + path.relative_to(PUBLIC).as_posix()
    with Image.open(path) as raw:
        im = raw.convert("RGB") if raw.mode in ("RGBA", "P", "LA") else raw.convert("RGB")
        w, h = im.size
        limit = max_edge_for(rel)
        scale = min(1.0, limit / max(w, h))
        if scale < 1.0:
            nw, nh = max(1, int(w * scale)), max(1, int(h * scale))
            im = im.resize((nw, nh), Image.Resampling.LANCZOS)
            w, h = nw, nh
            save_jpeg(im, path)

        webp_path = path.with_suffix(".webp")
        save_webp(im, webp_path)

        srcset_parts = []
        for width in RESPONSIVE_WIDTHS:
            if w <= width:
                continue
            vw = width
            vh = max(1, round(h * (width / w)))
            variant = im.resize((vw, vh), Image.Resampling.LANCZOS)
            out = variant_path(path, width)
            save_webp(variant, out)
            srcset_parts.append(f"/{out.relative_to(PUBLIC).as_posix()} {vw}w")

        srcset_parts.append(f"/{webp_path.relative_to(PUBLIC).as_posix()} {w}w")

    return {
        "src": rel,
        "webp": "/" + webp_path.relative_to(PUBLIC).as_posix(),
        "width": w,
        "height": h,
        "srcset": ", ".join(srcset_parts),
    }


def main() -> None:
    used = collect_used_sources()
    files = sorted(p for p in PUBLIC.rglob("*") if should_process(p, used))
    missing = sorted(used - {"/" + p.relative_to(PUBLIC).as_posix() for p in files})
    if missing:
        raise SystemExit(f"used images missing on disk: {missing}")

    meta: dict[str, dict] = {}
    before = 0
    after = 0
    for path in files:
        before += path.stat().st_size
        info = optimize(path)
        webp = PUBLIC / info["webp"].lstrip("/")
        after += webp.stat().st_size
        meta[info["src"]] = {
            "webp": info["webp"],
            "width": info["width"],
            "height": info["height"],
            "srcset": info["srcset"],
        }
        print(f"{info['src']} -> {info['webp']} ({info['width']}x{info['height']})")

    OUT_META.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nwrote {OUT_META.relative_to(ROOT)}")
    print(f"processed {len(files)} page-used images; full webp ~{after/1e6:.1f}MB (source scan {before/1e6:.1f}MB)")


if __name__ == "__main__":
    main()
