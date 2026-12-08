#!/usr/bin/env python3
"""Slice and normalize the 4 mixed ChatGPT+Gemini 4x4 logo sheets into clean transparent WebPs."""

from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw

OUT_SIZE = 1536
CELL_SIZE = OUT_SIZE // 4  # 384
TARGET_LOGO_SPAN = 316.0   # leaves comfortable margin for climax shockwaves

SHEETS = [
    {
        "name": "c1",
        "src": "/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_0_1796762313334.jpg",
        "dst": "assets/sprites/logo-anim-c1.webp",
        "preview": "/tmp/logo-preview-c1.png",
        "ref_idx": 15,
    },
    {
        "name": "c2",
        "src": "/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_1_1796762313334.jpg",
        "dst": "assets/sprites/logo-anim-c2.webp",
        "preview": "/tmp/logo-preview-c2.png",
        "ref_idx": 3,
    },
    {
        "name": "g1",
        "src": "/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_2_1796762313334.jpg",
        "dst": "assets/sprites/logo-anim-g1.webp",
        "preview": "/tmp/logo-preview-g1.png",
        "ref_idx": 15,
    },
    {
        "name": "g2",
        "src": "/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_3_1796762313334.jpg",
        "dst": "assets/sprites/logo-anim-g2.webp",
        "preview": "/tmp/logo-preview-g2.png",
        "ref_idx": 3,
    },
]


def key_black_cell(cell_img: Image.Image, strip_bl_white: bool = False) -> Image.Image:
    """Remove exterior black background with smooth anti-halo glow feathering."""
    rgba = cell_img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    # 1. Flood-fill from 4 edges over dark pixels (max(R,G,B) <= 22)
    exterior = bytearray(w * h)
    q = deque()

    def try_push_dark(x: int, y: int) -> None:
        idx = y * w + x
        if exterior[idx]:
            return
        r, g, b, _ = px[x, y]
        if max(r, g, b) <= 22:
            exterior[idx] = 1
            q.append((x, y))

    for x in range(w):
        try_push_dark(x, 0)
        try_push_dark(x, h - 1)
    for y in range(1, h - 1):
        try_push_dark(0, y)
        try_push_dark(w - 1, y)

    while q:
        cx, cy = q.popleft()
        if cx > 0:
            try_push_dark(cx - 1, cy)
        if cx + 1 < w:
            try_push_dark(cx + 1, cy)
        if cy > 0:
            try_push_dark(cx, cy - 1)
        if cy + 1 < h:
            try_push_dark(cx, cy + 1)

    # 2. Optional cleanup for g1[10] bottom-left white triangle artifact
    if strip_bl_white:
        wq = deque()

        def try_push_white(x: int, y: int) -> None:
            idx = y * w + x
            if exterior[idx]:
                return
            r, g, b, _ = px[x, y]
            if min(r, g, b) >= 232:
                exterior[idx] = 1
                wq.append((x, y))

        for x in range(w // 2):
            try_push_white(x, h - 1)
        for y in range(h // 2, h):
            try_push_white(0, y)

        while wq:
            cx, cy = wq.popleft()
            if cx > 0:
                try_push_white(cx - 1, cy)
            if cx + 1 < w:
                try_push_white(cx + 1, cy)
            if cy > 0:
                try_push_white(cx, cy - 1)
            if cy + 1 < h:
                try_push_white(cx, cy + 1)

    # 3. Compute BFS distance (up to 9 px) from exterior background for glow feathering
    dist = bytearray([255]) * (w * h)
    dq = deque()
    for y in range(h):
        row_off = y * w
        for x in range(w):
            if exterior[row_off + x]:
                dist[row_off + x] = 0
                dq.append((x, y))

    max_feather_dist = 9
    while dq:
        cx, cy = dq.popleft()
        cd = dist[cy * w + cx]
        if cd >= max_feather_dist:
            continue
        nd = cd + 1
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if dist[nidx] > nd:
                    dist[nidx] = nd
                    dq.append((nx, ny))

    # 4. Apply transparency & colored-glow unpremultiply near exterior boundary
    for y in range(h):
        row_off = y * w
        for x in range(w):
            idx = row_off + x
            if exterior[idx]:
                px[x, y] = (0, 0, 0, 0)
                continue
            d = dist[idx]
            if d <= max_feather_dist:
                r, g, b, _ = px[x, y]
                mx = max(r, g, b)
                mn = min(r, g, b)
                if mx < 75:
                    a_f = max(0.0, min(1.0, (mx - 10) / 62.0))
                    a_i = int(round(a_f * 255))
                    if a_i <= 4:
                        px[x, y] = (0, 0, 0, 0)
                    elif (mx - mn) > 12:
                        # Colored fiery/cyan/violet glow: unpremultiply so dark doesn't muddy space
                        inv = 1.0 / max(a_f, 0.10)
                        px[x, y] = (
                            min(255, int(r * inv)),
                            min(255, int(g * inv)),
                            min(255, int(b * inv)),
                            a_i,
                        )
                    else:
                        # Neutral dark outline edge: fade alpha without turning gray
                        px[x, y] = (r, g, b, a_i)

    return rgba


def alpha_bbox(im: Image.Image, alpha_thresh: int = 40):
    """Return bounding box (left, top, right, bottom) of pixels with alpha > alpha_thresh."""
    w, h = im.size
    px = im.load()
    min_x, min_y = w, h
    max_x, max_y = -1, -1
    for y in range(h):
        for x in range(w):
            if px[x, y][3] > alpha_thresh:
                if x < min_x:
                    min_x = x
                if x > max_x:
                    max_x = x
                if y < min_y:
                    min_y = y
                if y > max_y:
                    max_y = y
    if max_x < min_x:
        return (0, 0, w, h)
    return (min_x, min_y, max_x + 1, max_y + 1)


def process_sheet(cfg: dict) -> None:
    src = Image.open(cfg["src"]).convert("RGB")
    sw, sh = src.size
    cells = []
    for r in range(4):
        y0 = round(r * sh / 4)
        y1 = round((r + 1) * sh / 4)
        for c in range(4):
            x0 = round(c * sw / 4)
            x1 = round((c + 1) * sw / 4)
            idx = r * 4 + c
            strip_bl = cfg["name"] == "g1" and idx == 10
            cell = key_black_cell(src.crop((x0, y0, x1, y1)), strip_bl_white=strip_bl)
            cells.append(cell)

    ref_cell = cells[cfg["ref_idx"]]
    bx0, by0, bx1, by1 = alpha_bbox(ref_cell, alpha_thresh=40)
    bw = max(1, bx1 - bx0)
    bh = max(1, by1 - by0)
    ref_cx = (bx0 + bx1) * 0.5
    ref_cy = (by0 + by1) * 0.5
    scale = TARGET_LOGO_SPAN / max(bw, bh)

    out_sheet = Image.new("RGBA", (OUT_SIZE, OUT_SIZE), (0, 0, 0, 0))
    for idx, cell in enumerate(cells):
        cw, ch = cell.size
        nw = max(1, int(round(cw * scale)))
        nh = max(1, int(round(ch * scale)))
        resized = cell.resize((nw, nh), Image.Resampling.LANCZOS)

        # Position resized cell so ref_cx/ref_cy maps to center of 384x384 cell
        dst_cell = Image.new("RGBA", (CELL_SIZE, CELL_SIZE), (0, 0, 0, 0))
        paste_x = int(round(CELL_SIZE * 0.5 - ref_cx * scale))
        paste_y = int(round(CELL_SIZE * 0.5 - ref_cy * scale))
        dst_cell.paste(resized, (paste_x, paste_y), resized)

        r = idx // 4
        c = idx % 4
        out_sheet.paste(dst_cell, (c * CELL_SIZE, r * CELL_SIZE), dst_cell)

    dst_path = Path(cfg["dst"])
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    out_sheet.save(dst_path, format="WEBP", quality=86, method=6)

    # Preview on deep space blue #12235c with subtle cell dividers
    prev = Image.new("RGBA", (OUT_SIZE, OUT_SIZE), (18, 35, 92, 255))
    prev.alpha_composite(out_sheet)
    draw = ImageDraw.Draw(prev)
    for k in range(1, 4):
        pos = k * CELL_SIZE
        draw.line([(pos, 0), (pos, OUT_SIZE)], fill=(70, 110, 180, 140), width=2)
        draw.line([(0, pos), (OUT_SIZE, pos)], fill=(70, 110, 180, 140), width=2)
    prev.convert("RGB").save(cfg["preview"], format="PNG")
    print(
        f"[{cfg['name']}] src={sw}x{sh} ref_bbox=({bx0},{by0},{bx1},{by1}) "
        f"scale={scale:.3f} -> {dst_path} ({dst_path.stat().st_size // 1024} KB)"
    )


def main() -> None:
    for cfg in SHEETS:
        process_sheet(cfg)


if __name__ == "__main__":
    main()
