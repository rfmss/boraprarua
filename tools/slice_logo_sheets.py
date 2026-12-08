#!/usr/bin/env python3
"""Slice and stabilize the Gemini 4x4 logo sheets by lettering core (0px jitter)."""

from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw

OUT_SIZE = 1536
CELL_SIZE = OUT_SIZE // 4  # 384
TARGET_TEXT_H = 220.0

G1_SRC = "/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_1_1796763602350.jpg"
G2_SRC = "/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_0_1796763602350.jpg"


def key_black_cell(cell_img: Image.Image, strip_bl_white: bool = False) -> Image.Image:
    """Remove exterior black background with smooth anti-halo glow feathering."""
    rgba = cell_img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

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
                        inv = 1.0 / max(a_f, 0.10)
                        px[x, y] = (
                            min(255, int(r * inv)),
                            min(255, int(g * inv)),
                            min(255, int(b * inv)),
                            a_i,
                        )
                    else:
                        px[x, y] = (r, g, b, a_i)

    return rgba


def percentile_box(xs, ys, p_lo=0.03, p_hi=0.97):
    xs_s = sorted(xs)
    ys_s = sorted(ys)
    n = len(xs_s)
    i0 = min(n - 1, max(0, int(n * p_lo)))
    i1 = min(n - 1, max(0, int(n * p_hi)))
    x0, x1 = xs_s[i0], xs_s[i1]
    y0, y1 = ys_s[i0], ys_s[i1]
    return (x0, y0, x1, y1, (x0 + x1) * 0.5, (y0 + y1) * 0.5, max(1.0, float(y1 - y0)))


def measure_lettering_core(im: Image.Image, mode: str = "full"):
    """Measure trimmed bounding box of dense yellow BORA and/or cyan RUA pixels."""
    w, h = im.size
    px = im.load()
    margin_x = int(w * 0.09)
    margin_y = int(h * 0.09)
    xs, ys = [], []
    for y in range(margin_y, h - margin_y):
        for x in range(margin_x, w - margin_x):
            r, g, b, a = px[x, y]
            if a < 200:
                continue
            is_yellow = r > 210 and g > 165 and b < 75
            is_cyan = b > 175 and g > 155 and r < 115
            if mode == "bora":
                if is_yellow and y < int(h * 0.52):
                    xs.append(x)
                    ys.append(y)
            else:
                if is_yellow or is_cyan:
                    xs.append(x)
                    ys.append(y)
    if len(xs) < 25:
        return None
    return percentile_box(xs, ys, 0.03, 0.97)


def place_cell(cell: Image.Image, scale: float, anchor_x: float, anchor_y: float, target_x: float, target_y: float) -> Image.Image:
    cw, ch = cell.size
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cell.resize((nw, nh), Image.Resampling.LANCZOS)
    dst = Image.new("RGBA", (CELL_SIZE, CELL_SIZE), (0, 0, 0, 0))
    px = int(round(target_x - anchor_x * scale))
    py = int(round(target_y - anchor_y * scale))
    dst.paste(resized, (px, py), resized)
    return dst


def slice_raw_cells(src_path: str, is_g1: bool = False):
    src = Image.open(src_path).convert("RGB")
    sw, sh = src.size
    cells = []
    for r in range(4):
        y0 = round(r * sh / 4)
        y1 = round((r + 1) * sh / 4)
        for c in range(4):
            x0 = round(c * sw / 4)
            x1 = round((c + 1) * sw / 4)
            idx = r * 4 + c
            strip_bl = is_g1 and idx == 10
            cells.append(key_black_cell(src.crop((x0, y0, x1, y1)), strip_bl_white=strip_bl))
    return cells


def save_sheet_and_preview(placed_cells, dst_path: str, preview_path: str, label: str):
    out_sheet = Image.new("RGBA", (OUT_SIZE, OUT_SIZE), (0, 0, 0, 0))
    for idx, cell in enumerate(placed_cells):
        r = idx // 4
        c = idx % 4
        out_sheet.paste(cell, (c * CELL_SIZE, r * CELL_SIZE), cell)

    dp = Path(dst_path)
    dp.parent.mkdir(parents=True, exist_ok=True)
    out_sheet.save(dp, format="WEBP", quality=86, method=6)

    prev = Image.new("RGBA", (OUT_SIZE, OUT_SIZE), (18, 35, 92, 255))
    prev.alpha_composite(out_sheet)
    draw = ImageDraw.Draw(prev)
    for k in range(1, 4):
        pos = k * CELL_SIZE
        draw.line([(pos, 0), (pos, OUT_SIZE)], fill=(70, 110, 180, 140), width=2)
        draw.line([(0, pos), (OUT_SIZE, pos)], fill=(70, 110, 180, 140), width=2)
    prev.convert("RGB").save(preview_path, format="PNG")
    print(f"[{label}] -> {dp} ({dp.stat().st_size // 1024} KB)")


def main() -> None:
    # --- G1 (Intro 16 frames) ---
    g1_raw = slice_raw_cells(G1_SRC, is_g1=True)
    ref15 = measure_lettering_core(g1_raw[15], mode="full")
    assert ref15 is not None, "Failed to measure g1[15] lettering core"
    _, _, _, _, r15_cx, r15_cy, r15_h = ref15
    base_scale_g1 = TARGET_TEXT_H / r15_h
    placed_15 = place_cell(g1_raw[15], base_scale_g1, r15_cx, r15_cy, CELL_SIZE * 0.5, CELL_SIZE * 0.5)

    # Measure BORA-only yellow core in the placed g1[15] so frames 7,8,11,12 lock to exact same BORA position
    bora_target = measure_lettering_core(placed_15, mode="bora")
    assert bora_target is not None, "Failed to measure BORA core in placed g1[15]"
    _, _, _, _, bt_cx, bt_cy, bt_h = bora_target

    g1_placed = [None] * 16
    g1_placed[15] = placed_15

    for idx in (13, 14):
        core = measure_lettering_core(g1_raw[idx], mode="full")
        if core:
            _, _, _, _, cx, cy, ch = core
            sc = TARGET_TEXT_H / ch
            g1_placed[idx] = place_cell(g1_raw[idx], sc, cx, cy, CELL_SIZE * 0.5, CELL_SIZE * 0.5)
        else:
            g1_placed[idx] = place_cell(g1_raw[idx], base_scale_g1, r15_cx, r15_cy, CELL_SIZE * 0.5, CELL_SIZE * 0.5)

    for idx in (7, 8, 11, 12):
        bcore = measure_lettering_core(g1_raw[idx], mode="bora")
        if bcore:
            _, _, _, _, bx, by, bh = bcore
            sc = bt_h / bh
            g1_placed[idx] = place_cell(g1_raw[idx], sc, bx, by, bt_cx, bt_cy)
        else:
            g1_placed[idx] = place_cell(g1_raw[idx], base_scale_g1, r15_cx, r15_cy, CELL_SIZE * 0.5, CELL_SIZE * 0.5)

    for idx in (0, 1, 2, 3, 4, 5, 6, 9, 10):
        g1_placed[idx] = place_cell(g1_raw[idx], base_scale_g1, r15_cx, r15_cy, CELL_SIZE * 0.5, CELL_SIZE * 0.5)

    save_sheet_and_preview(g1_placed, "assets/sprites/logo-anim-g1.webp", "/tmp/logo-preview-g1.png", "g1")

    # --- G2 (Climax + Loop 16 frames, per-frame lettering core lock) ---
    g2_raw = slice_raw_cells(G2_SRC, is_g1=False)
    g2_placed = []
    for idx, raw_cell in enumerate(g2_raw):
        core = measure_lettering_core(raw_cell, mode="full")
        assert core is not None, f"Failed to measure g2[{idx}] lettering core"
        _, _, _, _, cx, cy, ch = core
        target_h = 228.0 if idx == 1 else TARGET_TEXT_H
        sc = target_h / ch
        g2_placed.append(place_cell(raw_cell, sc, cx, cy, CELL_SIZE * 0.5, CELL_SIZE * 0.5))

    save_sheet_and_preview(g2_placed, "assets/sprites/logo-anim-g2.webp", "/tmp/logo-preview-g2.png", "g2")

    # --- Onion-skin proof of g2 loop frames (4..15) ---
    onion = Image.new("RGBA", (CELL_SIZE, CELL_SIZE), (18, 35, 92, 255))
    for idx in range(4, 16):
        r, g, b, a = g2_placed[idx].split()
        a_soft = a.point(lambda v: int(v * 0.22))
        layer = Image.merge("RGBA", (r, g, b, a_soft))
        onion.alpha_composite(layer)
    onion.convert("RGB").save("/tmp/logo-g2-onionskin.png", format="PNG")
    print("[onionskin] -> /tmp/logo-g2-onionskin.png")


if __name__ == "__main__":
    main()
