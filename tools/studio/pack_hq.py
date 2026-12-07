#!/usr/bin/env python3
"""
Bora Pra Rua — Empacotador HQ 3D→2D (48 Poses -> 3 Folhas 4x4 WebP + Contorno Preto Grosso)
Aplica a Lei Permanente do Contorno ao redor da silhueta RGBA pura, trava escala única (ref_h)
nas 3 folhas, ancora matematicamente pés na calçada e gera previews de inspeção em #123c42.
"""

import argparse
import math
import os
import statistics
from PIL import Image, ImageChops, ImageEnhance, ImageFilter

CELL = 320
GRID = 4
SHEET_SIZE = CELL * GRID  # 1280x1280

# Poses de referência em pé para travar 100% a altura entre Folha 1, 2 e 3
STANDING_INDICES = {0, 1, 2, 4, 6, 7, 8, 15, 16, 17, 19, 41}

# Poses aéreas / bolinha (centraliza no meio vertical da célula)
AERIAL_INDICES = {11, 13, 14, 29, 32, 33, 34, 35, 36, 37, 38, 39, 40, 44}

# Queda no chão (rente à calçada)
KNOCKDOWN_INDICES = {45, 46}


def add_hq_outer_contour(rgba: Image.Image, radius: float = 3.2, color=(19, 13, 25)) -> Image.Image:
    """
    Lei Permanente do Contorno: adiciona contorno preto grosso uniforme e suave (HQ)
    ao redor da silhueta externa do lutador, mantendo o interior 100% intacto.
    """
    alpha = rgba.split()[3]
    # Dilatação circular limpa via múltiplos passos / Gaussian + limiarização com antialias
    # Passo 1: expande o alpha suavemente
    blur_r = radius * 1.15
    expanded = alpha.filter(ImageFilter.MaxFilter(5))
    if radius > 2.5:
        expanded = expanded.filter(ImageFilter.MaxFilter(3))
    soft = expanded.filter(ImageFilter.GaussianBlur(radius=0.85))
    # Remapeia curva para borda firme de nanquim (sem halo embaçado!)
    lut = []
    for i in range(256):
        if i < 40:
            lut.append(0)
        elif i > 170:
            lut.append(255)
        else:
            lut.append(int((i - 40) * 255 / 130))
    contour_alpha = soft.point(lut)

    contour_layer = Image.new("RGBA", rgba.size, (*color, 0))
    contour_layer.putalpha(contour_alpha)

    # Leve reforço de contraste/saturação HQ na arte cel-shaded
    rgb = rgba.convert("RGB")
    rgb = ImageEnhance.Contrast(rgb).enhance(1.06)
    rgb = ImageEnhance.Color(rgb).enhance(1.10)
    crisp = rgb.convert("RGBA")
    crisp.putalpha(alpha)

    return Image.alpha_composite(contour_layer, crisp)


def lower_body_center_x(img: Image.Image) -> float:
    """Calcula o centro X nos 40% inferiores da silhueta (pés cravados na calçada)."""
    bbox = img.getbbox()
    if not bbox:
        return img.width / 2.0
    x0, y0, x1, y1 = bbox
    h = max(1, y1 - y0)
    y_start = y0 + int(h * 0.60)
    alpha = img.split()[3]
    xs = []
    for y in range(y_start, y1, 2):
        for x in range(x0, x1, 2):
            if alpha.getpixel((x, y)) > 40:
                xs.append(x)
    if not xs:
        return (x0 + x1) / 2.0
    return (min(xs) + max(xs)) / 2.0


def pack_all(in_dir: str, out_prefix: str, target_h: int = 248, preview_dir: str = None):
    raw_imgs = []
    bboxes = []
    for i in range(48):
        p = os.path.join(in_dir, f"pose_{i:02d}.png")
        im = Image.open(p).convert("RGBA")
        raw_imgs.append(im)
        bboxes.append(im.getbbox())

    # Altura mediana de referência (em pixels da imagem 640x640)
    stand_heights = [
        (bboxes[i][3] - bboxes[i][1]) for i in STANDING_INDICES if bboxes[i] is not None
    ]
    ref_h = statistics.median(stand_heights)
    base_scale = target_h / ref_h
    print(f"Escala única travada: ref_h={ref_h:.1f}px (640) -> target_h={target_h}px (320), scale={base_scale:.4f}")

    os.makedirs(os.path.dirname(out_prefix), exist_ok=True)
    if preview_dir:
        os.makedirs(preview_dir, exist_ok=True)

    for sheet_idx in range(3):
        sheet = Image.new("RGBA", (SHEET_SIZE, SHEET_SIZE), (0, 0, 0, 0))
        for local_idx in range(16):
            pose_idx = sheet_idx * 16 + local_idx
            im = raw_imgs[pose_idx]
            bbox = bboxes[pose_idx]
            if not bbox:
                continue

            crop = im.crop(bbox)
            cw, ch = crop.size

            # Mantém 100% a mesma escala, só reduz se vazar da célula 320x320 (deixando margem pro contorno)
            max_w = CELL - 20
            max_h = CELL - 20
            scale = min(base_scale, max_w / cw, max_h / ch)
            nw = max(1, int(round(cw * scale)))
            nh = max(1, int(round(ch * scale)))
            resized = crop.resize((nw, nh), Image.Resampling.LANCZOS)

            # Coloca num canvas 320x320 com margem antes de aplicar o contorno HQ
            cell_im = Image.new("RGBA", (CELL, CELL), (0, 0, 0, 0))

            if pose_idx in AERIAL_INDICES or pose_idx in KNOCKDOWN_INDICES:
                anchor_x = nw / 2.0
            else:
                anchor_x = lower_body_center_x(resized)

            dx = int(round(CELL / 2.0 - anchor_x))
            dx = max(10, min(CELL - nw - 10, dx))

            if pose_idx in AERIAL_INDICES:
                dy = int(round((CELL - nh) / 2.0))
            elif pose_idx in KNOCKDOWN_INDICES:
                dy = CELL - nh - 14
            else:
                # Ancoragem matemática dos pés na calçada (y = 304)
                dy = CELL - nh - 16
            dy = max(10, min(CELL - nh - 10, dy))

            cell_im.paste(resized, (dx, dy), resized)
            final_cell = add_hq_outer_contour(cell_im, radius=3.2)

            gx = (local_idx % GRID) * CELL
            gy = (local_idx // GRID) * CELL
            sheet.paste(final_cell, (gx, gy), final_cell)

        out_webp = f"{out_prefix}-{sheet_idx + 1}.webp"
        sheet.save(out_webp, "WEBP", quality=92, method=6)
        kb = os.path.getsize(out_webp) / 1024.0
        print(f"Salvo {out_webp} ({kb:.1f} KB)")

        if preview_dir:
            bg = Image.new("RGBA", (SHEET_SIZE, SHEET_SIZE), (18, 60, 66, 255))
            # Linhas guia sutis da grade 4x4 só no preview de auditoria
            preview = Image.alpha_composite(bg, sheet).convert("RGB")
            prev_path = os.path.join(preview_dir, f"preview-sheet-{sheet_idx + 1}.png")
            preview.save(prev_path)
            print(f"Preview: {prev_path}")

    # Gera também montagem 2x2 dos 4 showcases (Burca, Super, Afegão, Vitória NY) com contorno HQ!
    if preview_dir:
        sc_names = [
            "showcase_burka_idle.png",
            "showcase_burka_super.png",
            "showcase_afghan_kick.png",
            "showcase_ny_victory.png"
        ]
        board = Image.new("RGBA", (1024, 1024), (18, 60, 66, 255))
        for idx, name in enumerate(sc_names):
            p = os.path.join(in_dir, name)
            if not os.path.exists(p):
                continue
            im = Image.open(p).convert("RGBA")
            im_hq = add_hq_outer_contour(im, radius=4.8)
            im_hq = im_hq.resize((512, 512), Image.Resampling.LANCZOS)
            bx = (idx % 2) * 512
            by = (idx // 2) * 512
            board.alpha_composite(im_hq, (bx, by))
        board.convert("RGB").save(os.path.join(preview_dir, "showcase-4x.png"))
        print(f"Showcase: {os.path.join(preview_dir, 'showcase-4x.png')}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--in-dir", required=True)
    ap.add_argument("--out-prefix", required=True)
    ap.add_argument("--target-h", type=int, default=248)
    ap.add_argument("--preview-dir", default=None)
    a = ap.parse_args()
    pack_all(a.in_dir, a.out_prefix, a.target_h, a.preview_dir)
