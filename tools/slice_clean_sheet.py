#!/usr/bin/env python3
"""
Recortador Cirúrgico de Sprite Sheets 4x4 com Suporte a Smear Frames (Vultos)
- Remove fundo branco por flood-fill + bolsões fechados (>35px, preservando olhos/dentes)
- Detecta as 16 células reais por agrupamento espacial (mantém 100% os traços de smear/vulto
  próximos ao membro, sem jamais roubar ponta de pé de uma célula vizinha!)
- Trava a altura exata da Folha 1 (--ref-h) e ancora matematicamente os pés na calçada.
"""

import argparse
import os
import statistics
from collections import deque
from PIL import Image

CELL = 320
GRID = 4
SHEET_SIZE = CELL * GRID

AERIAL_BY_LAYOUT = {
    "ask1": {11, 13, 14},
    "ask2": {13},        # 29 LAUNCHER_EXTREME (ask48)
    "ask2p": {12, 15},   # 28 LAUNCHER_EXTREME, 31 AIR_MP_SMEAR (ask64 Folha 2 Socos)
    "ask3k": {7},        # 39 AIR_MK_SMEAR (ask64 Folha 3 Chutes)
    "ask3": {0, 1, 2, 3, 4, 5, 6, 7, 8, 12},
    "ask4": {0, 1, 2, 3, 4, 5, 6, 7, 8, 12},
    "projectiles": set(range(16)),  # centralizado em cada célula 320x320
}
KNOCKDOWN_BY_LAYOUT = {
    "ask3": {13, 14},
    "ask4": {13, 14},
}


def is_white(r, g, b, tol=36):
    return r >= 255 - tol and g >= 255 - tol and b >= 255 - tol


def remove_white_bg(src: Image.Image, tol=36, protect_white=True) -> Image.Image:
    w, h = src.size
    px = src.load()
    vis = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if is_white(*px[x, y][:3], tol):
                vis[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not vis[y][x] and is_white(*px[x, y][:3], tol):
                vis[y][x] = True
                q.append((x, y))

    out = src.copy()
    opx = out.load()
    while q:
        x, y = q.popleft()
        opx[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not vis[ny][nx] and is_white(*px[nx, ny][:3], tol):
                vis[ny][nx] = True
                q.append((nx, ny))

    # Limpa bolsões brancos fechados entre pernas/braços/smears (mantendo roupas brancas, olhos e dentes!)
    pocket_min = 55 if protect_white else 16
    pocket_tol = 10 if protect_white else 26
    vis2 = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if not vis2[y][x] and opx[x, y][3] > 0 and is_white(*opx[x, y][:3], tol=pocket_tol):
                q2 = deque([(x, y)])
                vis2[y][x] = True
                pts = []
                border_dark = 0
                border_other = 0
                while q2:
                    cx, cy = q2.popleft()
                    pts.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h:
                            npix = opx[nx, ny]
                            if npix[3] > 0 and is_white(*npix[:3], tol=pocket_tol):
                                if not vis2[ny][nx]:
                                    vis2[ny][nx] = True
                                    q2.append((nx, ny))
                            elif npix[3] > 0 and protect_white:
                                # Checa até 3px pra fora para pular anti-alias da linha preta
                                dx, dy = nx - cx, ny - cy
                                min_luma = 255.0
                                for step in (1, 2, 3):
                                    rx = max(0, min(w - 1, cx + dx * step))
                                    ry = max(0, min(h - 1, cy + dy * step))
                                    rr, gg, bb, aa = opx[rx, ry]
                                    if aa > 0:
                                        ll = 0.299 * rr + 0.587 * gg + 0.114 * bb
                                        if ll < min_luma:
                                            min_luma = ll
                                if min_luma < 120:
                                    border_dark += 1
                                else:
                                    border_other += 1
                if len(pts) > pocket_min:
                    if not protect_white or (border_dark + border_other > 0 and border_dark / (border_dark + border_other) >= 0.62):
                        for cx, cy in pts:
                            opx[cx, cy] = (0, 0, 0, 0)

    # Remove halo branco de 1px na borda externa
    apx = out.split()[3].load()
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if apx[x, y] > 0:
                r, g, b, a = opx[x, y]
                if r > 185 and g > 185 and b > 185 and (
                    apx[x - 1, y] == 0 or apx[x + 1, y] == 0 or apx[x, y - 1] == 0 or apx[x, y + 1] == 0
                ):
                    opx[x, y] = (0, 0, 0, 0)
    return out


def extract_16_with_smears(clean: Image.Image):
    """
    1. Acha todas as ilhas conectadas (grandes = personagens; pequenas = traços de smear/vulto).
    2. Seleciona os 16 personagens principais e ordena em grade 4x4.
    3. Reatribui cada ilha de smear/vulto ao personagem cuja distância até a borda do bbox é menor!
    """
    w, h = clean.size
    apx = clean.split()[3].load()
    sw, sh = w // 2, h // 2
    vis = [[False] * sw for _ in range(sh)]
    all_comps = []

    for y in range(sh):
        for x in range(sw):
            if not vis[y][x] and apx[x * 2, y * 2] > 35:
                q = deque([(x, y)])
                vis[y][x] = True
                pts = []
                minx = maxx = x
                miny = maxy = y
                while q:
                    cx, cy = q.popleft()
                    pts.append((cx, cy))
                    if cx < minx: minx = cx
                    if cx > maxx: maxx = cx
                    if cy < miny: miny = cy
                    if cy > maxy: maxy = cy
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < sw and 0 <= ny < sh and not vis[ny][nx] and apx[nx * 2, ny * 2] > 35:
                            vis[ny][nx] = True
                            q.append((nx, ny))
                all_comps.append({
                    "x0": minx * 2, "y0": miny * 2,
                    "x1": min(w, (maxx + 1) * 2), "y1": min(h, (maxy + 1) * 2),
                    "cnt": len(pts), "pts": pts
                })

    # Os 16 maiores componentes são os 16 personagens!
    all_comps.sort(key=lambda c: c["cnt"], reverse=True)
    mains = all_comps[:16]
    extras = [c for c in all_comps[16:] if c["cnt"] >= 3]

    # Ordena os 16 personagens em 4 fileiras de 4
    mains.sort(key=lambda c: (c["y0"] + c["y1"]) / 2.0)
    rows = [sorted(mains[r * 4:(r + 1) * 4], key=lambda c: (c["x0"] + c["x1"]) / 2.0) for r in range(4)]
    ordered = [c for r in rows for c in r]

    # Associa cada traço de smear (extra) ao personagem mais próximo (distância < 55px)
    groups = [[m] for m in ordered]
    for ex in extras:
        ecx = (ex["x0"] + ex["x1"]) / 2.0
        ecy = (ex["y0"] + ex["y1"]) / 2.0
        best_i = -1
        best_d = 1e9
        for i, m in enumerate(ordered):
            dx = max(m["x0"] - ecx, 0.0, ecx - m["x1"])
            dy = max(m["y0"] - ecy, 0.0, ecy - m["y1"])
            d = (dx * dx + dy * dy) ** 0.5
            if d < best_d:
                best_d = d
                best_i = i
        if best_i != -1 and best_d < 55.0:
            groups[best_i].append(ex)

    # Reconstrói cada célula isolada (só os pixels das ilhas daquele grupo!)
    cells = []
    cpx = clean.load()
    for grp in groups:
        gx0 = max(0, min(c["x0"] for c in grp) - 4)
        gy0 = max(0, min(c["y0"] for c in grp) - 4)
        gx1 = min(w, max(c["x1"] for c in grp) + 4)
        gy1 = min(h, max(c["y1"] for c in grp) + 4)

        mask_cells = set()
        for c in grp:
            for sx, sy in c["pts"]:
                mask_cells.add((sx, sy))

        iso = Image.new("RGBA", (gx1 - gx0, gy1 - gy0), (0, 0, 0, 0))
        ipx = iso.load()
        for y in range(gy0, gy1):
            sy = y // 2
            for x in range(gx0, gx1):
                sx = x // 2
                if (sx, sy) in mask_cells or (sx - 1, sy) in mask_cells or (sx + 1, sy) in mask_cells or (sx, sy - 1) in mask_cells or (sx, sy + 1) in mask_cells:
                    p = cpx[x, y]
                    if p[3] > 0:
                        ipx[x - gx0, y - gy0] = p
        bb = iso.getbbox()
        cells.append(iso.crop(bb) if bb else iso)
    return cells


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("out")
    ap.add_argument("--layout", default="ask1", choices=["ask1", "ask2", "ask2p", "ask3k", "ask3", "ask4", "projectiles"])
    ap.add_argument("--ref-h", type=float, default=None)
    ap.add_argument("--target-h", type=float, default=248.0)
    ap.add_argument("--tol", type=int, default=36)
    ap.add_argument("--protect-white", action="store_true")
    ap.add_argument("--preview", default=None)
    args = ap.parse_args()

    src = Image.open(args.src).convert("RGBA")
    clean = remove_white_bg(src, tol=args.tol, protect_white=args.protect_white)
    cells = extract_16_with_smears(clean)

    if args.ref_h is not None:
        ref_h = args.ref_h
    else:
        stand = [cells[i].height for i in (0, 1, 2, 4, 6, 7, 8, 15) if i < len(cells)]
        ref_h = statistics.median(stand)
    base_scale = args.target_h / ref_h
    print(f"layout={args.layout} ref_h={ref_h:.1f} -> scale={base_scale:.4f}")

    aerial = AERIAL_BY_LAYOUT.get(args.layout, set())
    knockdown = KNOCKDOWN_BY_LAYOUT.get(args.layout, set())

    sheet = Image.new("RGBA", (SHEET_SIZE, SHEET_SIZE), (0, 0, 0, 0))
    for idx, iso in enumerate(cells):
        iw, ih = iso.size
        scale = min(base_scale, (CELL - 16) / iw, (CELL - 16) / ih)
        nw, nh = max(1, int(round(iw * scale))), max(1, int(round(ih * scale)))
        res = iso.resize((nw, nh), Image.Resampling.LANCZOS)

        if idx in aerial or idx in knockdown:
            ax = nw / 2.0
        else:
            ra = res.split()[3]
            xs = [xx for yy in range(int(nh * 0.60), nh, 2) for xx in range(0, nw, 2) if ra.getpixel((xx, yy)) > 40]
            ax = (min(xs) + max(xs)) / 2.0 if xs else nw / 2.0

        dx = max(8, min(CELL - nw - 8, int(round(CELL / 2.0 - ax))))
        if idx in aerial:
            dy = int(round((CELL - nh) / 2.0))
        elif idx in knockdown:
            dy = max(8, CELL - nh - 14)
        else:
            dy = max(8, CELL - nh - 16)

        gx, gy = (idx % GRID) * CELL, (idx // GRID) * CELL
        sheet.paste(res, (gx + dx, gy + dy), res)

    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    sheet.save(args.out, "WEBP", quality=92, method=6)
    print(f"Saved {args.out} ({os.path.getsize(args.out) / 1024:.1f} KB)")

    if args.preview:
        bg = Image.new("RGBA", (SHEET_SIZE, SHEET_SIZE), (18, 60, 66, 255))
        Image.alpha_composite(bg, sheet).convert("RGB").save(args.preview)
        print(f"Preview: {args.preview}")


if __name__ == "__main__":
    main()
