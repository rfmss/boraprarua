#!/usr/bin/env python3
"""Recorta folha 4x4 (16 quadros) de EXPLODE: fundo branco -> transparente por flood-fill
a partir das bordas de CADA célula (tolerância pequena; cremes #F5EFE0 dos brilhos são preservados).
Mantém a célula inteira (320x320) para preservar alinhamento. Saída: WebP 1280x1280 com alpha.
Uso: python3 tools/slice_explode_sheet.py entrada.jpg assets/explode/saida.webp [--preview /tmp/p.png]
"""
import sys
from collections import deque
from PIL import Image

CELL, GRID, TOL = 320, 4, 236  # pixel é "fundo" se min(R,G,B) >= TOL


def clean_cell(cell):
    w, h = cell.size
    px = cell.load()
    seen = bytearray(w * h)
    q = deque()

    def is_bg(x, y):
        r, g, b, _ = px[x, y]
        return min(r, g, b) >= TOL

    for x in range(w):
        for y in (0, h - 1):
            if is_bg(x, y) and not seen[y * w + x]:
                seen[y * w + x] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if is_bg(x, y) and not seen[y * w + x]:
                seen[y * w + x] = 1
                q.append((x, y))
    while q:
        x, y = q.popleft()
        px[x, y] = (255, 255, 255, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and is_bg(nx, ny):
                seen[ny * w + nx] = 1
                q.append((nx, ny))
    return cell


def main():
    src, dst = sys.argv[1], sys.argv[2]
    img = Image.open(src).convert('RGBA').resize((CELL * GRID, CELL * GRID), Image.LANCZOS)
    out = Image.new('RGBA', img.size, (0, 0, 0, 0))
    for i in range(GRID * GRID):
        cx, cy = (i % GRID) * CELL, (i // GRID) * CELL
        cell = clean_cell(img.crop((cx, cy, cx + CELL, cy + CELL)))
        out.paste(cell, (cx, cy))
    out.save(dst, 'WEBP', quality=88, method=6)
    if '--preview' in sys.argv:
        prev = sys.argv[sys.argv.index('--preview') + 1]
        bg = Image.new('RGBA', out.size, (18, 60, 66, 255))
        bg.alpha_composite(out)
        bg.convert('RGB').save(prev)
    print('ok', dst)


if __name__ == '__main__':
    main()
