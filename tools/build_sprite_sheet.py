#!/usr/bin/env python3
"""
Bora Pra Rua — Pipeline Oficial de Recorte e Alinhamento de Sprite Sheet 4×4 (16 Poses)

Recebe QUALQUER folha 4×4 gerada pela Fiona / Gemini / ChatGPT / Midjourney sobre fundo sólido
(branco, verde chroma ou cinza), faz:
  1. Fatiamento exato nas 16 células (4×4)
  2. Remoção de fundo por flood-fill a partir das bordas + limpeza de buracos brancos fechados (axila/braço)
  3. Remoção opcional de artefatos soltos (ex.: bolinha de fogo solta fora das mãos no Hadouken)
  4. Anti-halo suave de 1px nas bordas
  5. Escala uniforme calibrada pelas poses em pé (sem encolher agachado nem estourar uppercut)
  6. Ancoragem matemática nos PÉS (eixo Y = footRatio) e no centro do CORPO/PERNAS (eixo X),
     garantindo que socos e chutes avancem PRA FRENTE sem escorregar os pés pra trás!
  7. Exportação em WebP leve (1280×1280) pronto para assets/sprites/<personagem>-sheet.webp!

Uso:
  python3 tools/build_sprite_sheet.py entrada_4x4.jpg assets/sprites/gostoso-sheet.webp
"""

import sys
import collections
from PIL import Image


def remove_border_bg(cell_rgba, tol=34):
    w, h = cell_rgba.size
    px = cell_rgba.load()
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

    # Limpa bolsões brancos fechados (ex.: triângulo entre cotovelo e cintura) preservando tênis e dentes!
    bbox = cell_rgba.getbbox()
    if bbox and bg_r > 235 and bg_g > 235 and bg_b > 235:
        top_y, bot_y = bbox[1], bbox[3]
        seen_in = bytearray(w * h)
        for y in range(top_y + int((bot_y - top_y) * 0.22), bot_y - int((bot_y - top_y) * 0.14)):
            for x in range(bbox[0] + 2, bbox[2] - 2):
                idx = y * w + x
                if seen_in[idx]:
                    continue
                r, g, b, a = px[x, y]
                if a > 200 and r >= 242 and g >= 242 and b >= 242:
                    # Flood-fill do bolsão branco fechado
                    comp = []
                    cq = collections.deque([(x, y)])
                    seen_in[idx] = 1
                    min_cy, max_cy = y, y
                    while cq:
                        cx, cy = cq.popleft()
                        comp.append((cx, cy))
                        if cy < min_cy: min_cy = cy
                        if cy > max_cy: max_cy = cy
                        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                            if 0 <= nx < w and 0 <= ny < h:
                                nidx = ny * w + nx
                                if not seen_in[nidx]:
                                    nr, ng, nb, na = px[nx, ny]
                                    if na > 200 and nr >= 238 and ng >= 238 and nb >= 238:
                                        seen_in[nidx] = 1
                                        cq.append((nx, ny))
                    # Bolsões de fundo entre braço/torso têm área razoável e não são sorriso/tênis
                    if len(comp) >= 40 and max_cy < bot_y - int((bot_y - top_y) * 0.12):
                        for cx, cy in comp:
                            px[cx, cy] = (0, 0, 0, 0)

    # Anti-halo suave de 1px nos pixels encostados na transparência
    soft_tol = tol + 28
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
                    px[x, y] = (r, g, b, int(a * 0.22))

    return cell_rgba


def keep_main_component(cell_rgba):
    """Mantém apenas o maior componente conectado (remove bolinha de fogo/linhas soltas no Hadouken!)."""
    w, h = cell_rgba.size
    px = cell_rgba.load()
    seen = bytearray(w * h)
    best = []
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            if seen[idx] or px[x, y][3] < 24:
                continue
            comp = []
            q = collections.deque([(x, y)])
            seen[idx] = 1
            while q:
                cx, cy = q.popleft()
                comp.append((cx, cy))
                for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        nidx = ny * w + nx
                        if not seen[nidx] and px[nx, ny][3] >= 24:
                            seen[nidx] = 1
                            q.append((nx, ny))
            if len(comp) > len(best):
                best = comp
    if not best:
        return cell_rgba
    keep = set(best)
    for y in range(h):
        for x in range(w):
            if px[x, y][3] > 0 and (x, y) not in keep:
                px[x, y] = (0, 0, 0, 0)
    return cell_rgba


def compute_lower_body_center_x(cropped_rgba):
    """Calcula o centro X das pernas/quadril (40% inferiores) para socos/chutes avançarem sem recuar os pés!"""
    w, h = cropped_rgba.size
    px = cropped_rgba.load()
    y0 = int(h * 0.56)
    xs = []
    for y in range(y0, h):
        for x in range(w):
            if px[x, y][3] > 120:
                xs.append(x)
    if not xs:
        return w * 0.5
    return (min(xs) + max(xs)) * 0.5


def process_sheet(src_path, out_path, cols=4, rows=4, cell_size=320, foot_ratio=0.935, tol=34):
    src = Image.open(src_path).convert('RGBA')
    sw, sh = src.size
    cw = sw / cols
    ch = sh / rows

    cleaned = []
    stand_heights = []
    stand_indices = {0, 1, 2, 3, 4, 6}

    for r in range(rows):
        for c in range(cols):
            idx = r * cols + c
            box = (int(round(c * cw)), int(round(r * ch)), int(round((c + 1) * cw)), int(round((r + 1) * ch)))
            cell = src.crop(box)
            extrema = cell.getchannel('A').getextrema()
            if extrema[0] > 240:
                cell = remove_border_bg(cell, tol=tol)
            # Remove fireball solta na célula 13 (HADOUKEN) para o projétil do jogo sair limpo das palmas!
            if idx == 13:
                cell = keep_main_component(cell)
            bbox = cell.getbbox()
            cleaned.append((cell, bbox))
            if bbox and idx in stand_indices:
                stand_heights.append(bbox[3] - bbox[1])

    ref_h = sorted(stand_heights)[len(stand_heights) // 2] if stand_heights else int(ch * 0.8)
    target_stand_h = cell_size * 0.77
    base_scale = target_stand_h / max(1, ref_h)

    out = Image.new('RGBA', (cols * cell_size, rows * cell_size), (0, 0, 0, 0))
    foot_y = int(round(cell_size * foot_ratio))

    for idx, (cell, bbox) in enumerate(cleaned):
        if not bbox:
            continue
        cropped = cell.crop(bbox)
        bw, bh = cropped.size
        max_w = cell_size * 0.94
        max_h = cell_size * 0.90
        s = min(base_scale, max_w / max(1, bw), max_h / max(1, bh))
        nw = max(1, int(round(bw * s)))
        nh = max(1, int(round(bh * s)))
        resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

        col = idx % cols
        row = idx // cols

        # Ancoragem X pelo centro das pernas/base (evita recuar o boneco quando o braço/perna estica pra frente!)
        pivot_x = compute_lower_body_center_x(resized)
        # Mantém dentro dos limites da célula sem cortar mão/pé estendido
        ideal_dx = int(round(cell_size * 0.46 - pivot_x))
        local_dx = max(4, min(cell_size - nw - 4, ideal_dx))
        dx = col * cell_size + local_dx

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
    tol = int(sys.argv[3]) if len(sys.argv) > 3 else 34
    process_sheet(sys.argv[1], sys.argv[2], tol=tol)
