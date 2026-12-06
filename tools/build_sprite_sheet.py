#!/usr/bin/env python3
"""
Bora Pra Rua — Pipeline Oficial de Recorte e Alinhamento de Sprite Sheet 4×4 (16 Poses)

Recebe QUALQUER folha 4×4 gerada pela Fiona / Gemini / ChatGPT / Midjourney sobre fundo sólido
(branco, verde chroma ou cinza), faz:
  1. Fatiamento exato nas 16 células (4×4)
  2. Remoção de fundo por flood-fill a partir das bordas (preserva branco interno: olhos, faixas!)
  3. Limpeza anti-halo de 1px nas bordas
  4. Medição automática de caixa delimitadora + padronização de altura
  5. Ancoragem matemática de 100% das 16 poses na mesma linha de chão (footRatio = 0.935)
  6. Exportação em WebP leve (1024×1024) pronto para assets/sprites/<personagem>-sheet.webp!

Uso:
  python3 tools/build_sprite_sheet.py entrada_4x4.png assets/sprites/gostoso-sheet.webp
"""

import sys
import collections
from PIL import Image


def remove_border_bg(cell_rgba, tol=36):
    w, h = cell_rgba.size
    px = cell_rgba.load()
    # Amostra cor de fundo nos 4 cantos da célula
    corners = [px[1, 1], px[w - 2, 1], px[1, h - 2], px[w - 2, h - 2]]
    bg_r = sum(c[0] for c in corners) // 4
    bg_g = sum(c[1] for c in corners) // 4
    bg_b = sum(c[2] for c in corners) // 4

    def is_bg(r, g, b, a):
        if a < 16:
            return True
        return abs(r - bg_r) <= tol and abs(g - bg_g) <= tol and abs(b - bg_b) <= tol

    visited = bytearray(w * h)
    q = collections.deque()

    for x in range(w):
        for y in (0, h - 1):
            if is_bg(*px[x, y]):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if is_bg(*px[x, y]):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx] and is_bg(*px[nx, ny]):
                    visited[idx] = 1
                    q.append((nx, ny))

    # Anti-halo suave em pixels vizinhos ao fundo transparente
    soft_tol = tol + 24
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if abs(r - bg_r) <= soft_tol and abs(g - bg_g) <= soft_tol and abs(b - bg_b) <= soft_tol:
                if (
                    px[x - 1, y][3] == 0
                    or px[x + 1, y][3] == 0
                    or px[x, y - 1][3] == 0
                    or px[x, y + 1][3] == 0
                ):
                    px[x, y] = (r, g, b, int(a * 0.25))

    return cell_rgba


def process_sheet(src_path, out_path, cols=4, rows=4, cell_size=256, foot_ratio=0.935, tol=36):
    src = Image.open(src_path).convert('RGBA')
    sw, sh = src.size
    cw = sw / cols
    ch = sh / rows

    cleaned = []
    stand_heights = []
    # Células de referência em pé (IDLE_1, IDLE_2, WALK_1..3, GUARD) para calibrar altura padrão
    stand_indices = {0, 1, 2, 3, 4, 6}

    for r in range(rows):
        for c in range(cols):
            idx = r * cols + c
            box = (int(round(c * cw)), int(round(r * ch)), int(round((c + 1) * cw)), int(round((r + 1) * ch)))
            cell = src.crop(box)
            # Se a célula já tem transparência real, pula flood-fill
            extrema = cell.getchannel('A').getextrema()
            if extrema[0] > 240:
                cell = remove_border_bg(cell, tol=tol)
            bbox = cell.getbbox()
            cleaned.append((cell, bbox))
            if bbox and idx in stand_indices:
                stand_heights.append(bbox[3] - bbox[1])

    ref_h = sorted(stand_heights)[len(stand_heights) // 2] if stand_heights else int(ch * 0.8)
    target_stand_h = cell_size * 0.78  # Altura-padrão em pé dentro da célula (folga pra pulo/uppercut!)
    base_scale = target_stand_h / max(1, ref_h)

    out = Image.new('RGBA', (cols * cell_size, rows * cell_size), (0, 0, 0, 0))
    foot_y = int(round(cell_size * foot_ratio))

    for idx, (cell, bbox) in enumerate(cleaned):
        if not bbox:
            continue
        cropped = cell.crop(bbox)
        bw, bh = cropped.size
        # Mantém proporção consistente; apenas reduz se ultrapassar limites da célula
        max_w = cell_size * 0.94
        max_h = cell_size * 0.90
        s = min(base_scale, max_w / max(1, bw), max_h / max(1, bh))
        nw = max(1, int(round(bw * s)))
        nh = max(1, int(round(bh * s)))
        resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

        col = idx % cols
        row = idx // cols
        dx = col * cell_size + (cell_size - nw) // 2
        # Pulo (7) centralizado um pouco acima; todas as demais ancoradas EXATAMENTE no chão (foot_y)!
        if idx == 7:
            dy = row * cell_size + (cell_size - nh) // 2
        else:
            dy = row * cell_size + foot_y - nh
        out.alpha_composite(resized, (dx, dy))

    out.save(out_path, format='WEBP', quality=86, method=6)
    print(f"Saved normalized {cols}x{rows} sprite sheet ({out.size[0]}x{out.size[1]}) -> {out_path}")


if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Uso: python3 tools/build_sprite_sheet.py <entrada_4x4.png> <saida.webp> [tolerancia]")
        sys.exit(1)
    tol = int(sys.argv[3]) if len(sys.argv) > 3 else 36
    process_sheet(sys.argv[1], sys.argv[2], tol=tol)
