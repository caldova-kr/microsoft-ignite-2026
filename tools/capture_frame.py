#!/usr/bin/env python3
"""Capture a still frame from a session's official on-demand video into the note's image folder.

    python tools/capture_frame.py BRK243 18:40 foundry-voice-playground
    python tools/capture_frame.py BRK243 18:40 foundry-voice-playground --crop 1100:620:40:140
    python tools/capture_frame.py BRK243 18:40 foundry-voice-playground --slide-area
    python tools/capture_frame.py BRK243 --sheet 13:00-20:00 --every 10

Seeks over HTTP (no full download), writes docs/sessions/<CODE>-<slug>/<name>.jpg and prints a
<figure> snippet with the required caption. Check the frame for tenant/subscription IDs, emails or
tokens before committing — use --crop (w:h:x:y in output pixels) to cut them out.

--slide-area keeps only the slide when the player shows it next to the speaker camera (full source
resolution, no rescale); the area is detected once per video and cached in .cache/sources/<CODE>/.
With --slide-area, --crop is measured inside the slide (e.g. to drop a shared screen's browser chrome). --sheet writes a contact sheet of one frame every N seconds, labelled MM:SS, to
.cache/sources/<CODE>/sheets/ (git-ignored) so you can pick capture times; the note need not exist yet.
Both need Pillow (pip install -r requirements.txt).
"""
from __future__ import annotations

import argparse
import io
import json
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from catalog_lib import CACHE_DIR, NOTES_DIR, RAW_CACHE, catalog_index, note_code, note_files  # noqa: E402

ASSET = "https://medius.microsoft.com/video/asset/HIGHMP4/{guid}"
GUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")
NAME = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")


def parse_time(value: str) -> str:
    parts = value.split(":")
    if not 2 <= len(parts) <= 3 or not all(p.isdigit() for p in parts):
        raise SystemExit(f"time must be MM:SS or HH:MM:SS: {value}")
    nums = [int(p) for p in parts]
    if len(nums) == 2:
        nums.insert(0, 0)
    h, m, s = nums
    return f"{h:02d}:{m:02d}:{s:02d}"


def video_source(code: str, embed_url: str) -> str:
    if RAW_CACHE.exists():
        for r in json.loads(RAW_CACHE.read_text(encoding="utf-8")):
            if r.get("sessionCode") == code and r.get("downloadVideoLink"):
                return r["downloadVideoLink"]
    m = GUID.search(embed_url or "")
    if not m:
        raise SystemExit(f"{code}: no on-demand video in the catalog yet")
    return ASSET.format(guid=m.group(0))


def seconds(value: str) -> int:
    h, m, s = (int(x) for x in parse_time(value).split(":"))
    return h * 3600 + m * 60 + s


def grab_png(src: str, at: int, vf: str | None = None) -> bytes:
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", str(at), "-user_agent", "Mozilla/5.0",
           "-i", src, "-frames:v", "1", "-threads", "1", *(["-vf", vf] if vf else []), "-f", "image2pipe", "-vcodec", "png", "-"]
    return subprocess.run(cmd, check=True, capture_output=True).stdout


def _widest_run(values: list[int], cut: float) -> tuple[int, int] | None:
    best, start = None, None
    for i, v in enumerate([*values, 0]):
        if v > cut and start is None:
            start = i
        elif v <= cut and start is not None:
            if best is None or i - start > best[1] - best[0]:
                best = (start, i)
            start = None
    return best


def slide_box(frames: list) -> tuple[int, int, int, int] | None:
    """(w, h, x, y) of the slide in the player layout. Each frame marks the pixels that differ from the
    player background (median of the frame border); across many frames the slide area fills up while the
    gap to the speaker camera stays empty. The widest block of columns wins, then the rows inside it."""
    from PIL import Image, ImageChops

    union = None
    for img in frames:
        rgb = img.convert("RGB")
        w, h = rgb.size
        border = [rgb.getpixel((x, y)) for x in range(0, w, 16) for y in (1, h - 2)]
        bg = tuple(sorted(c[i] for c in border)[len(border) // 2] for i in range(3))
        mask = ImageChops.difference(rgb, Image.new("RGB", rgb.size, bg)).convert("L").point(lambda v: 255 if v > 12 else 0)
        union = mask if union is None else ImageChops.lighter(union, mask)
    if union is None:
        return None
    w, h = union.size
    cols = _widest_run(list(union.resize((w, 1), Image.BOX).getdata()), 255 * 0.3)
    if not cols or cols[1] - cols[0] < w * 0.3:
        return None
    rows = _widest_run(list(union.crop((cols[0], 0, cols[1], h)).resize((1, h), Image.BOX).getdata()), 255 * 0.3)
    if not rows or rows[1] - rows[0] < h * 0.3:
        return None
    bw, bh = cols[1] - cols[0], rows[1] - rows[0]
    # the player's content box is 16:9; anything else means the layout was not recognised (e.g. full-frame slides)
    return (bw, bh, cols[0], rows[0]) if 1.6 <= bw / bh <= 1.95 else None


def layout_box(code: str, src: str) -> tuple[int, int, int, int] | None:
    """Slide area for this session's video, detected once from 12 frames and cached in .cache/sources/<CODE>/."""
    from PIL import Image

    cached = CACHE_DIR / "sources" / code / "slide-area.txt"
    if cached.exists():
        return tuple(int(v) for v in cached.read_text().split(":"))  # type: ignore[return-value]
    probe = subprocess.run(["ffprobe", "-v", "error", "-user_agent", "Mozilla/5.0", "-show_entries", "format=duration",
                            "-of", "csv=p=0", src], check=True, capture_output=True, text=True).stdout
    duration = float(probe.strip() or 0)
    times = [int(duration * (k + 0.5) / 12) for k in range(12)]
    with ThreadPoolExecutor(6) as ex:
        frames = list(ex.map(lambda t: Image.open(io.BytesIO(grab_png(src, t))), times))
    box = slide_box(frames)
    if box:
        cached.parent.mkdir(parents=True, exist_ok=True)
        cached.write_text(":".join(str(v) for v in box))
    return box


def contact_sheet(code: str, src: str, span: str, every: int) -> None:
    from PIL import Image, ImageDraw

    try:
        start, end = (seconds(t) for t in span.split("-"))
    except ValueError:
        raise SystemExit(f"--sheet must be START-END, e.g. 13:00-20:00: {span}") from None
    if every <= 0 or start > end:
        raise SystemExit(f"--sheet needs START <= END and --every > 0: {span}, every {every}")
    times = list(range(start, end + 1, every))
    folder = CACHE_DIR / "sources" / code / "sheets"
    folder.mkdir(parents=True, exist_ok=True)
    stem = span.replace(":", "")
    tmp = Path(tempfile.mkdtemp(dir=folder))  # build every page first; replace the old sheet only when all succeed
    per, cols = 36, 6
    try:
        for page in range(0, len(times), per):  # one page in memory at a time
            with ThreadPoolExecutor(6) as ex:
                tiles = list(ex.map(lambda t: Image.open(io.BytesIO(grab_png(src, t, "scale=480:-2"))).convert("RGB"),
                                    times[page:page + per]))
            tw, th = tiles[0].size
            chunk = list(zip(times[page:page + per], tiles))
            sheet = Image.new("RGB", (tw * cols, th * ((len(chunk) + cols - 1) // cols)))
            draw = ImageDraw.Draw(sheet)
            for i, (t, tile) in enumerate(chunk):
                x, y = (i % cols) * tw, (i // cols) * th
                sheet.paste(tile, (x, y))
                draw.rectangle((x, y, x + 52, y + 14), fill="black")
                draw.text((x + 3, y + 2), f"{t // 60:02d}:{t % 60:02d}", fill="yellow")
            sheet.save(tmp / f"{stem}-{page // per + 1}.jpg", quality=80)
    except BaseException:
        shutil.rmtree(tmp, ignore_errors=True)
        raise
    for old in folder.glob(f"{stem}-*.jpg"):  # earlier pages of this span (e.g. a smaller --every)
        old.unlink()
    for new in sorted(tmp.iterdir()):
        new.replace(folder / new.name)
        print(f"wrote {(folder / new.name).relative_to(CACHE_DIR.parent)}")
    tmp.rmdir()


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("code")
    ap.add_argument("time", nargs="?", help="MM:SS or HH:MM:SS in the on-demand video")
    ap.add_argument("name", nargs="?", help="kebab-case file name without extension, e.g. agent-architecture")
    ap.add_argument("--crop", help="w:h:x:y applied after scaling, or inside the slide with --slide-area (to remove IDs/emails or zoom in)")
    ap.add_argument("--slide-area", action="store_true", help="keep only the slide shown next to the speaker camera")
    ap.add_argument("--width", type=int, default=1600, help="max output width (default 1600)")
    ap.add_argument("--sheet", metavar="START-END", help="contact sheet of the span instead of one frame, e.g. 13:00-20:00")
    ap.add_argument("--every", type=int, default=10, help="seconds between --sheet frames (default 10)")
    args = ap.parse_args()

    if not shutil.which("ffmpeg"):
        raise SystemExit("ffmpeg is required (brew install ffmpeg / apt-get install ffmpeg / winget install ffmpeg)")
    catalog = catalog_index()
    s = catalog.get(args.code)
    if not s:
        raise SystemExit(f"{args.code} is not in catalog/sessions.json")
    if args.sheet:
        contact_sheet(s["code"], video_source(s["code"], s["video"]), args.sheet, args.every)
        return
    if not args.time or not args.name:
        ap.error("time and name are required unless --sheet is given")
    if not NAME.fullmatch(args.name):
        raise SystemExit(f"name must be lowercase kebab-case: {args.name}")
    notes = [p for p in note_files() if note_code(p, catalog) == s["code"]]
    if not notes:
        raise SystemExit(f"create the note first: python tools/new_session.py {s['code']}")
    folder = NOTES_DIR / notes[0].stem
    folder.mkdir(exist_ok=True)
    out = folder / f"{args.name}.jpg"

    hms = parse_time(args.time)
    if args.slide_area:
        from PIL import Image

        src = video_source(s["code"], s["video"])
        box = layout_box(s["code"], src)
        if not box:
            raise SystemExit("no slide area found in this video's layout (full-frame slides need no --slide-area) — use --crop w:h:x:y")
        frame = Image.open(io.BytesIO(grab_png(src, seconds(args.time)))).convert("RGB")
        bw, bh, bx, by = box
        slide = frame.crop((bx, by, bx + bw, by + bh))
        if args.crop:
            cw, ch, cx, cy = (int(v) for v in args.crop.split(":"))
            if cw <= 0 or ch <= 0 or cx < 0 or cy < 0 or cx + cw > bw or cy + ch > bh:
                raise SystemExit(f"--crop {args.crop} must fit inside the slide area {bw}x{bh}")
            slide = slide.crop((cx, cy, cx + cw, cy + ch))
        slide.save(out, quality=90, optimize=True)
        print(f"slide area {bw}:{bh}:{bx}:{by} (source pixels)" + (f", then --crop {args.crop} inside it" if args.crop else ""))
    else:
        vf = f"scale='min({args.width},iw)':-2" + (f",crop={args.crop}" if args.crop else "")
        cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", hms, "-user_agent", "Mozilla/5.0",
               "-i", video_source(s["code"], s["video"]), "-frames:v", "1", "-vf", vf, "-q:v", "3", str(out)]
        subprocess.run(cmd, check=True)
    rel = f"{notes[0].stem}/{out.name}"
    print(f"wrote {out.relative_to(NOTES_DIR.parent.parent)} ({out.stat().st_size // 1024} KB) — check it for IDs/emails before committing\n")
    print(f'<figure markdown="span">\n  ![<무엇을 보여 주는지>]({rel})\n'
          f"  <figcaption>▶ 영상 — <한 줄 설명></figcaption>\n</figure>")


if __name__ == "__main__":
    main()
