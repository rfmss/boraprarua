#!/usr/bin/env python3
"""
Bora Pra Rua — Pipeline Oficial de Recorte e Alinhamento de Sprite Sheet 4×4 (16 Poses)
Suporta tanto o piloto legado (legacy1/legacy2) quanto o Padrão Oficial 3 Folhas = 48 Poses (ask1/ask2/ask3).

Recursos:
  1. Fatiamento exato nas 16 células (4×4)
  2. Remoção de fundo por flood-fill a partir das bordas (+ limpeza opcional de bolsões brancos fechados;
     use --protect-white para personagens de camisa branca como o Biro / Luly / Mallipe ou bandeiras brancas!)
  3. Remoção opcional de artefatos soltos nas células de disparo SP/Hadouken
  4. Anti-halo suave de 1px nas bordas
  5. Escala uniforme travada por --ref-h (mede ref_h na Folha 1 e reaplica exatamente o mesmo ref_h nas Folhas 2 e 3!)
  6. Ancoragem matemática nos PÉS (eixo Y = footRatio) e no centro do CORPO/PERNAS (eixo X),
     centralizando automaticamente poses aéreas, bolinha giratória e quedas horizontais
  7. Preview opcional em fundo escuro contrastante (--preview) para inspeção visual de halo/buracos
  8. Exportação em WebP leve (1280×1280) pronto para assets/sprites/<personagem>-sheet-<n>.webp!

Exemplos:
  # Folha 1 do Biro (imprime ref_h no terminal!)
  python3 tools/build_sprite_sheet.py biro_f1.jpg assets/sprites/biro-sheet-1.webp --layout ask1 --protect-white --preview /tmp/biro-f1-preview.png

  # Folha 2 e Folha 3 usando EXATAMENTE o ref_h retornado pela Folha 1:
  python3 tools/build_sprite_sheet.py biro_f2.jpg assets/sprites/biro-sheet-2.webp --layout ask2 --ref-h 444 --protect-white
  python3 tools/build_sprite_sheet.py biro_f3.jpg assets/sprites/biro-sheet-3.webp --layout ask3 --ref-h 444 --protect-white
"""

import argparse
import collections
from PIL import Image

LAYOUT_PROFILES = {
    'legacy1': {
        'stand': {0, 1, 2, 3, 4, 6},
        'air_centered': {7},
        'ground_centered_x': set(),
        'keep_main': {13},
    },
    'legacy2': {
        'stand': {5, 6, 7},
        'air_centered': {4, 8, 9, 10, 11, 12, 13, 14},
        'ground_centered_x': {15},
        'keep_main': {12},
    },
    'ask1': {
        'stand': {0, 1, 2, 4, 5, 6, 7, 8, 15},
        'air_centered': {13, 14},
        'ground_centered_x': set(),
        'keep_main': set(),
    },
    'ask2': {
        'stand': {0, 1, 2, 3, 4, 5, 6, 7, 14, 15},
        'air_centered': set(),
        'ground_centered_x': set(),
        'keep_main': {15},
    },
    'ask3': {
        'stand': {9, 10, 11},
        'air_centered': {0, 1, 2, 3, 4, 5, 6, 7, 8, 12},
        'ground_centered_x': {13, 14, 15},
        'keep_main': {8},
    },
    'compact16': {
        'stand': {0, 1, 2, 3, 6, 7, 8, 9, 12, 13, 15},
        'air_centered': {5},
        'ground_centered_x': {14},
        'keep_main': {12},
    },
}


def remove_border_bg(cell_rgba, tol=34, clean_closed_white=True):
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

    # Limpa bolsões brancos fechados (ex.: triângulo entre cotovelo e cintura) quando NÃO houver roupa branca protegida
    bbox = cell_rgba.getbbox()
    if clean_closed_white and bbox and bg_r > 235 and bg_g > 235 and bg_b > 235:
        top_y, bot_y = bbox[1], bbox[3]
        seen_in = bytearray(w * h)
        for y in range(top_y + int((bot_y - top_y) * 0.22), bot_y - int((bot_y - top_y) * 0.14)):
            for x in range(bbox[0] + 2, bbox[2] - 2):
                idx = y * w + x
                if seen_in[idx]:
                    continue
                r, g, b, a = px[x, y]
                if a > 200 and r >= 242 and g >= 242 and b >= 242:
                    comp = []
                    cq = collections.deque([(x, y)])
                    seen_in[idx] = 1
                    min_cy, max_cy = y, y
                    while cq:
                        cx, cy = cq.popleft()
                        comp.append((cx, cy))
                        if cy < min_cy:
                            min_cy = cy
                        if cy > max_cy:
                            max_cy = cy
                        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                            if 0 <= nx < w and 0 <= ny < h:
                                nidx = ny * w + nx
                                if not seen_in[nidx]:
                                    nr, ng, nb, na = px[nx, ny]
                                    if na > 200 and nr >= 238 and ng >= 238 and nb >= 238:
                                        seen_in[nidx] = 1
                                        cq.append((nx, ny))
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
    """Mantém apenas o maior componente conectado (remove bolinha de fogo/linhas soltas no SP/Hadouken!)."""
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


def process_sheet(
    src_path,
    out_path,
    cols=4,
    rows=4,
    cell_size=320,
    foot_ratio=0.935,
    tol=34,
    layout='legacy1',
    ref_h_override=None,
    protect_white=False,
    preview_path=None,
):
    profile = LAYOUT_PROFILES[layout]
    src = Image.open(src_path).convert('RGBA')
    sw, sh = src.size
    cw = sw / cols
    ch = sh / rows

    cleaned = []
    stand_heights = []
    stand_indices = profile['stand']
    air_centered = profile['air_centered']
    ground_centered_x = profile['ground_centered_x']
    keep_main_indices = profile['keep_main']

    for r in range(rows):
        for c in range(cols):
            idx = r * cols + c
            box = (int(round(c * cw)), int(round(r * ch)), int(round((c + 1) * cw)), int(round((r + 1) * ch)))
            cell = src.crop(box)
            extrema = cell.getchannel('A').getextrema()
            if extrema[0] > 240:
                cell = remove_border_bg(cell, tol=tol, clean_closed_white=not protect_white)
            if idx in keep_main_indices:
                cell = keep_main_component(cell)
            bbox = cell.getbbox()
            cleaned.append((cell, bbox))
            if bbox and idx in stand_indices:
                stand_heights.append(bbox[3] - bbox[1])

    measured_ref_h = sorted(stand_heights)[len(stand_heights) // 2] if stand_heights else int(ch * 0.8)
    ref_h = float(ref_h_override) if ref_h_override else float(measured_ref_h)
    target_stand_h = cell_size * 0.77
    base_scale = target_stand_h / max(1.0, ref_h)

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

        if idx in air_centered:
            local_dx = (cell_size - nw) // 2
            dy = row * cell_size + (cell_size - nh) // 2
        elif idx in ground_centered_x:
            local_dx = (cell_size - nw) // 2
            dy = row * cell_size + foot_y - nh
        else:
            pivot_x = compute_lower_body_center_x(resized)
            ideal_dx = int(round(cell_size * 0.46 - pivot_x))
            local_dx = max(4, min(cell_size - nw - 4, ideal_dx))
            dy = row * cell_size + foot_y - nh

        dx = col * cell_size + local_dx
        out.alpha_composite(resized, (dx, dy))

    out.save(out_path, format='WEBP', quality=86, method=6)
    print(
        f"Saved normalized {cols}x{rows} sprite sheet ({out.size[0]}x{out.size[1]}, layout={layout}, "
        f"ref_h={ref_h:.1f}, measured_ref_h={measured_ref_h}, protect_white={protect_white}) -> {out_path}"
    )

    if preview_path:
        bg = Image.new('RGBA', out.size, (18, 60, 66, 255))
        bg.alpha_composite(out)
        bg.convert('RGB').save(preview_path)
        print(f"Saved contrast preview (#123c42) -> {preview_path}")


def main():
    parser = argparse.ArgumentParser(
        description='Recorta, remove fundo, normaliza escala e ancora sprite sheets 4x4 do Bora Pra Rua.'
    )
    parser.add_argument('src', help='Imagem de entrada 4x4 (PNG/JPG/WEBP)')
    parser.add_argument('out', help='Caminho de saída .webp')
    parser.add_argument('tol_pos', nargs='?', type=int, default=None, help='Tolerância opcional posicional (legado)')
    parser.add_argument('--tol', type=int, default=34, help='Tolerância RGB da remoção de fundo (padrão: 34)')
    parser.add_argument(
        '--layout',
        choices=sorted(LAYOUT_PROFILES.keys()),
        default='legacy1',
        help='Mapa de células: legacy1, legacy2, ask1, ask2, ask3 (padrão: legacy1)',
    )
    parser.add_argument(
        '--ref-h',
        type=float,
        default=None,
        help='Trava a altura de referência da Folha 1 (ex.: --ref-h 444) ao processar Folhas 2 e 3',
    )
    parser.add_argument(
        '--protect-white',
        action='store_true',
        help='Protege áreas brancas internas (camisa branca do Biro/Luly/Mallipe ou bandeiras)',
    )
    parser.add_argument(
        '--preview',
        default=None,
        help='Salva preview sobre fundo escuro #123c42 para inspecionar halos/buracos',
    )
    args = parser.parse_args()
    tol = args.tol_pos if args.tol_pos is not None else args.tol

    process_sheet(
        args.src,
        args.out,
        tol=tol,
        layout=args.layout,
        ref_h_override=args.ref_h,
        protect_white=args.protect_white,
        preview_path=args.preview,
    )


if __name__ == '__main__':
    main()
