#!/usr/bin/env python3
"""Recortador Alta Qualidade (Supersampled Anti-Halo) para folhas 4x4 de EXPLODE.
Baseado no pipeline limpo de tools/slice_clean_sheet.py:
1. Remove fundo branco EM RESOLUÇÃO NATIVA ALTA (antes de reduzir pra 320x320!) -> supersampling LANCZOS.
2. Zera pixels transparentes para (0,0,0,0) (evita vazamento branco bilinear no Canvas2D).
3. Limpa bolsões fechados com proteção de brancos internos (olhos, faixas, letras, travesseiros)
   ou modo --clear-interior-cells para grades de cadeia e tela jali da burca.
4. De-halo suave em 2 passadas nas bordas (descontamina RGB misturado com fundo branco).
5. Opcionalmente aplica fade orgânico nas bordas de células de cratera/explosão (--edge-fade-cells)
   para eliminar qualquer corte quadrado ao compor na arena.
"""
import argparse
import math
import os
from collections import deque
from PIL import Image

CELL = 320
GRID = 4


def is_bg_white(r, g, b, tol=36, max_sat=26):
    mx = max(r, g, b)
    mn = min(r, g, b)
    return mn >= 255 - tol and (mx - mn) <= max_sat


def clean_cell_hires(cell: Image.Image, tol=36, max_sat=26, protect_white=True,
                     clear_interior=False, edge_fade=False) -> Image.Image:
    w, h = cell.size
    out = cell.convert("RGBA")
    px = out.load()

    # 1. Flood-fill externo a partir das 4 bordas da célula
    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_bg_white(r, g, b, tol, max_sat) and not seen[y * w + x]:
                seen[y * w + x] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = px[x, y]
            if is_bg_white(r, g, b, tol, max_sat) and not seen[y * w + x]:
                seen[y * w + x] = 1
                q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not seen[idx]:
                    r, g, b, _ = px[nx, ny]
                    if is_bg_white(r, g, b, tol, max_sat):
                        seen[idx] = 1
                        q.append((nx, ny))

    # 2. Bolsões brancos internos
    if clear_interior:
        # Modo grades / tela jali: limpa todo bolsão branco/cinza muito claro de baixa saturação
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a > 0 and is_bg_white(r, g, b, tol=max(28, tol - 4), max_sat=20):
                    px[x, y] = (0, 0, 0, 0)
    else:
        # Mesmo heurístico inteligente de slice_clean_sheet.py (preserva branco de roupas/olhos/letras!)
        pocket_min = 48 if protect_white else 16
        pocket_tol = 12 if protect_white else 26
        vis2 = bytearray(w * h)
        for y in range(h):
            for x in range(w):
                idx = y * w + x
                if not vis2[idx] and px[x, y][3] > 0 and is_bg_white(*px[x, y][:3], tol=pocket_tol, max_sat=18):
                    q2 = deque([(x, y)])
                    vis2[idx] = 1
                    pts = []
                    border_dark = 0
                    border_other = 0
                    while q2:
                        cx, cy = q2.popleft()
                        pts.append((cx, cy))
                        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                            if 0 <= nx < w and 0 <= ny < h:
                                nidx = ny * w + nx
                                npix = px[nx, ny]
                                if npix[3] > 0 and is_bg_white(*npix[:3], tol=pocket_tol, max_sat=18):
                                    if not vis2[nidx]:
                                        vis2[nidx] = 1
                                        q2.append((nx, ny))
                                elif npix[3] > 0 and protect_white:
                                    dx, dy = nx - cx, ny - cy
                                    min_luma = 255.0
                                    for step in (1, 2, 3):
                                        rx = max(0, min(w - 1, cx + dx * step))
                                        ry = max(0, min(h - 1, cy + dy * step))
                                        rr, gg, bb, aa = px[rx, ry]
                                        if aa > 0:
                                            ll = 0.299 * rr + 0.587 * gg + 0.114 * bb
                                            if ll < min_luma:
                                                min_luma = ll
                                    if min_luma < 115:
                                        border_dark += 1
                                    else:
                                        border_other += 1
                    if len(pts) > pocket_min:
                        if not protect_white or (border_dark + border_other > 0 and border_dark / (border_dark + border_other) >= 0.68):
                            for cx, cy in pts:
                                px[cx, cy] = (0, 0, 0, 0)

    # 3. De-halo suave em 2 passadas (remove borda esbranquiçada e suaviza anti-alias do traço)
    for pass_i in range(2):
        alpha_copy = [px[x, y][3] for y in range(h) for x in range(w)]
        luma_cut = 216 if pass_i == 0 else 224
        luma_lo = 135 if pass_i == 0 else 165
        sat_lim = 30 if pass_i == 0 else 22
        for y in range(1, h - 1):
            row_off = y * w
            for x in range(1, w - 1):
                a = alpha_copy[row_off + x]
                if a == 0:
                    continue
                # Checa se encosta em pixel transparente (vizinhança 8-conectada)
                if (
                    alpha_copy[row_off + x - 1] < 64
                    or alpha_copy[row_off + x + 1] < 64
                    or alpha_copy[row_off - w + x] < 64
                    or alpha_copy[row_off + w + x] < 64
                    or (pass_i == 0 and (
                        alpha_copy[row_off - w + x - 1] == 0
                        or alpha_copy[row_off - w + x + 1] == 0
                        or alpha_copy[row_off + w + x - 1] == 0
                        or alpha_copy[row_off + w + x + 1] == 0
                    ))
                ):
                    r, g, b, _ = px[x, y]
                    mx = max(r, g, b)
                    mn = min(r, g, b)
                    luma = 0.299 * r + 0.587 * g + 0.114 * b
                    if (mx - mn) <= sat_lim and luma >= luma_lo:
                        if luma >= luma_cut:
                            px[x, y] = (0, 0, 0, 0)
                        else:
                            # Un-blend suave contra fundo branco -> contorno escuro limpo + alpha parcial
                            new_a = int(round((luma_cut - luma) / float(luma_cut - luma_lo) * a))
                            if new_a <= 12:
                                px[x, y] = (0, 0, 0, 0)
                            else:
                                af = new_a / 255.0
                                nr = max(0, min(255, int(round((r - 255.0 * (1.0 - af)) / af))))
                                ng = max(0, min(255, int(round((g - 255.0 * (1.0 - af)) / af))))
                                nb = max(0, min(255, int(round((b - 255.0 * (1.0 - af)) / af))))
                                px[x, y] = (nr, ng, nb, new_a)

    # 4. Opcional: fade orgânico nas bordas da célula (elimina cortes quadrados em crateras/asfalto)
    if edge_fade:
        margin_x = w * 0.14
        margin_y = h * 0.10
        for y in range(h):
            # Fade mais suave na base e nas laterais
            fy = 1.0
            if y < margin_y:
                fy = y / margin_y
            elif y > h - margin_y * 1.15:
                fy = (h - 1 - y) / (margin_y * 1.15)
            fy = max(0.0, min(1.0, fy))
            for x in range(w):
                r, g, b, a = px[x, y]
                if a == 0:
                    continue
                fx = 1.0
                if x < margin_x:
                    fx = x / margin_x
                elif x > w - margin_x:
                    fx = (w - 1 - x) / margin_x
                fx = max(0.0, min(1.0, fx))
                # Smoothstep
                f = fx * fy
                if f < 1.0:
                    sf = f * f * (3.0 - 2.0 * f)
                    na = int(round(a * sf))
                    px[x, y] = (r, g, b, na) if na > 4 else (0, 0, 0, 0)

    return out


def parse_cell_set(spec: str):
    if not spec:
        return set()
    res = set()
    for part in spec.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            a, b = part.split("-", 1)
            res.update(range(int(a), int(b) + 1))
        else:
            res.add(int(part))
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--tol", type=int, default=36)
    ap.add_argument("--max-sat", type=int, default=26)
    ap.add_argument("--no-protect-white", action="store_true")
    ap.add_argument("--clear-interior-cells", default="", help="Ex: 0-15 ou 4-11")
    ap.add_argument("--edge-fade-cells", default="", help="Ex: 8-15 para suavizar cortes quadrados")
    ap.add_argument("--preview", default=None)
    args = ap.parse_args()

    clear_set = parse_cell_set(args.clear_interior_cells)
    fade_set = parse_cell_set(args.edge_fade_cells)

    src_img = Image.open(args.src).convert("RGBA")
    sw, sh = src_img.size
    cw, ch = sw / GRID, sh / GRID
    print(f"{os.path.basename(args.dst)}: src={sw}x{sh} (cell={cw:.1f}x{ch:.1f} -> {CELL}x{CELL} LANCZOS)")

    out = Image.new("RGBA", (CELL * GRID, CELL * GRID), (0, 0, 0, 0))
    for i in range(GRID * GRID):
        col, row = i % GRID, i // GRID
        x0 = int(round(col * cw))
        y0 = int(round(row * ch))
        x1 = int(round((col + 1) * cw))
        y1 = int(round((row + 1) * ch))
        raw_cell = src_img.crop((x0, y0, x1, y1))
        clean = clean_cell_hires(
            raw_cell,
            tol=args.tol,
            max_sat=args.max_sat,
            protect_white=not args.no_protect_white,
            clear_interior=(i in clear_set),
            edge_fade=(i in fade_set),
        )
        # Reduz SOMENTE DEPOIS de recortar em alta resolução -> borda lisa com anti-alias perfeito!
        resized = clean.resize((CELL, CELL), Image.Resampling.LANCZOS)
        out.paste(resized, (col * CELL, row * CELL))

    os.makedirs(os.path.dirname(args.dst) or ".", exist_ok=True)
    out.save(args.dst, "WEBP", quality=94, method=6)
    print(f"Saved {args.dst} ({os.path.getsize(args.dst) / 1024:.1f} KB)")

    if args.preview:
        bg = Image.new("RGBA", out.size, (18, 60, 66, 255))
        Image.alpha_composite(bg, out).convert("RGB").save(args.preview)
        print(f"Preview {args.preview}")


if __name__ == "__main__":
    main()
