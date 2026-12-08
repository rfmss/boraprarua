#!/usr/bin/env python3
"""Build standalone 3D extruded SVG logo with Panama Hat + clean additive VFX WebP sheet."""

import base64
import io
import math
from pathlib import Path
from PIL import Image, ImageChops

PROJ_SHEET = Path("assets/sprites/projectiles-sheet.webp")
VFX_SRC = Path("/home/rafamass/.gemini/antigravity-cli/brain/6054b448-0a73-4fc1-99ee-55634e945770/.user_uploaded/uploaded_media_1796769277929.jpg")

PANAMA_OUT = Path("assets/panama-hat.webp")
LOGO_SVG_OUT = Path("assets/logo-bora-pra-rua.svg")
VFX_OUT = Path("assets/sprites/logo-vfx-sheet.webp")

# Ascending slope matching measured reference (-11.16 deg)
SLOPE = -0.1972


def extrude_block_polygons(x: float, y: float, w: float, h: float, ex: float, ey: float):
    """Return (front_pts, right_pts, bottom_pts) for a vertical-sided ascending 3D block."""
    tl = (x, y)
    tr = (x + w, y + w * SLOPE)
    br = (x + w, y + w * SLOPE + h)
    bl = (x, y + h)

    tr_e = (tr[0] + ex, tr[1] + ey)
    br_e = (br[0] + ex, br[1] + ey)
    bl_e = (bl[0] + ex, bl[1] + ey)

    def fmt(pts):
        return " ".join(f"{px:.1f},{py:.1f}" for px, py in pts)

    return fmt([tl, tr, br, bl]), fmt([tr, tr_e, br_e, br]), fmt([bl, br, br_e, bl_e])


def star_points(cx: float, cy: float, r_outer: float, r_inner: float, rot_deg: float = -18.0) -> str:
    pts = []
    for i in range(10):
        ang = math.radians(rot_deg + i * 36.0)
        r = r_outer if i % 2 == 0 else r_inner
        pts.append((cx + math.cos(ang) * r, cy + math.sin(ang) * r))
    return " ".join(f"{px:.1f},{py:.1f}" for px, py in pts)


def extract_panama_hat() -> str:
    """Crop clean Panama Hat from projectiles-sheet cell (row=1, col=0) -> WebP + base64 PNG data URI."""
    sheet = Image.open(PROJ_SHEET).convert("RGBA")
    cw = sheet.width // 4
    ch = sheet.height // 4
    cell = sheet.crop((0, ch, cw, ch * 2))
    bbox = cell.getbbox()
    if bbox:
        pad = 6
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(cell.width, bbox[2] + pad)
        y1 = min(cell.height, bbox[3] + pad)
        cell = cell.crop((x0, y0, x1, y1))

    PANAMA_OUT.parent.mkdir(parents=True, exist_ok=True)
    cell.save(PANAMA_OUT, format="WEBP", quality=90, method=6)

    # Embedded PNG data-URI (works universally inside <img>, Canvas, ImageMagick, SVG)
    emb = cell.copy()
    emb.thumbnail((300, 300), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    emb.save(buf, format="PNG", optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    print(f"[panama-hat] {cell.size} -> {PANAMA_OUT} ({PANAMA_OUT.stat().st_size // 1024} KB), data-uri={len(b64) // 1024} KB")
    return f"data:image/png;base64,{b64}"


def build_logo_svg(hat_data_uri: str) -> None:
    """Generate standalone modular 3D extruded SVG logo (viewBox 0 0 2000 1058)."""
    # Exact 6 modular 3D blocks matching reference layout (painter's order back -> front)
    # 1. Green BORA (top-left)
    bora_f, bora_r, bora_b = extrude_block_polygons(68, 260, 818, 178, 70, 56)
    # 2. White STAR cube (top-center)
    star_f, star_r, star_b = extrude_block_polygons(924, 100, 198, 188, 78, 62)
    # 3. Huge Red PRA RUA (center-left)
    red_f, red_r, red_b = extrude_block_polygons(70, 446, 1300, 366, 110, 88)
    # 4. Huge Yellow PANAMA cube (center-right)
    yel_f, yel_r, yel_b = extrude_block_polygons(1414, 218, 404, 386, 108, 86)
    # 5. Small Green FLAG cube (bottom-right)
    flg_f, flg_r, flg_b = extrude_block_polygons(1652, 634, 212, 152, 64, 50)
    # 6. Blue JOGO DE LUTA (bottom-center-right)
    blu_f, blu_r, blu_b = extrude_block_polygons(802, 796, 798, 148, 66, 52)

    # SkewY transform matrix for upright vertical text/graphics climbing at -11.16 deg:
    # skewY(-11.16deg) around local origin (x, y)
    skew_deg = math.degrees(math.atan(SLOPE))  # -11.156 deg

    # Star inside white cube front face (center ~ x=1023, y=100 + 99*SLOPE + 94 = 174.5)
    star_cx = 924 + 198 * 0.5
    star_cy = 100 + (198 * 0.5) * SLOPE + 188 * 0.5
    star_pts = star_points(0, 0, 74, 30, rot_deg=-90)

    # Brazilian flag center inside green flag front face
    flg_cx = 1652 + 212 * 0.5
    flg_cy = 634 + (212 * 0.5) * SLOPE + 152 * 0.5

    # Panama hat placement centered inside yellow cube front face
    yel_cx = 1414 + 404 * 0.5
    yel_cy = 218 + (404 * 0.5) * SLOPE + 386 * 0.5

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1058" width="2000" height="1058" role="img" aria-label="Bora Pra Rua — Jogo de Luta">
  <defs>
    <style>
      .bpr-heavy {{
        font-family: 'Barlow Condensed', 'Impact', 'Arial Narrow', 'Roboto Condensed', sans-serif;
        font-weight: 900;
        font-style: normal;
        text-anchor: middle;
        dominant-baseline: central;
      }}
      .bpr-light {{
        font-family: 'Barlow Condensed', 'Arial Narrow', 'Roboto Condensed', sans-serif;
        font-weight: 300;
        font-style: normal;
      }}
    </style>
  </defs>

  <!-- 1. BLOCO VERDE: BORA -->
  <g id="blk-bora">
    <polygon points="{bora_b}" fill="#007F16" />
    <polygon points="{bora_r}" fill="#009A1F" />
    <polygon points="{bora_f}" fill="#01B51E" />
    <g transform="translate(477, {260 + 409 * SLOPE + 91:.1f}) skewY({skew_deg:.2f}) scale(0.92, 1.08)">
      <text class="bpr-heavy" x="0" y="0" font-size="152" letter-spacing="4" fill="#FFFFFF">BORA</text>
    </g>
  </g>

  <!-- 2. CUBO BRANCO: ESTRELA VERMELHA -->
  <g id="blk-star">
    <polygon points="{star_b}" fill="#C7CBCA" />
    <polygon points="{star_r}" fill="#E5E7E6" />
    <polygon points="{star_f}" fill="#FFFFFF" />
    <g transform="translate({star_cx:.1f}, {star_cy:.1f}) skewY({skew_deg:.2f})">
      <polygon points="{star_pts}" fill="#FD0002" />
    </g>
  </g>

  <!-- 3. BLOCO VERMELHO DOMINANTE: PRA RUA -->
  <g id="blk-prarua">
    <polygon points="{red_b}" fill="#BE0000" />
    <polygon points="{red_r}" fill="#D70101" />
    <polygon points="{red_f}" fill="#FD0002" />
    <g transform="translate(720, {446 + 650 * SLOPE + 186:.1f}) skewY({skew_deg:.2f}) scale(0.84, 1.18)">
      <text class="bpr-heavy" x="0" y="0" font-size="258" letter-spacing="-2" fill="#FFFFFF">PRA RUA</text>
    </g>
  </g>

  <!-- 4. CUBO AMARELO: CHAPÉU PANAMÁ -->
  <g id="blk-panama">
    <polygon points="{yel_b}" fill="#DF9A00" />
    <polygon points="{yel_r}" fill="#F1B600" />
    <polygon points="{yel_f}" fill="#FED501" />
    <image href="{hat_data_uri}" x="{yel_cx - 178:.1f}" y="{yel_cy - 148:.1f}" width="356" height="296" preserveAspectRatio="xMidYMid meet" />
  </g>

  <!-- 5. CUBO VERDE: BANDEIRA DO BRASIL -->
  <g id="blk-flag">
    <polygon points="{flg_b}" fill="#00811A" />
    <polygon points="{flg_r}" fill="#009B22" />
    <polygon points="{flg_f}" fill="#01B51E" />
    <g transform="translate({flg_cx:.1f}, {flg_cy:.1f}) skewY({skew_deg:.2f})">
      <polygon points="0,-54 84,0 0,54 -84,0" fill="#FED501" />
      <circle cx="0" cy="0" r="34" fill="#0034D0" />
      <path d="M -32,-4 Q 0,-18 32,6 L 30,15 Q 0,-9 -30,5 Z" fill="#FFFFFF" />
    </g>
  </g>

  <!-- 6. BLOCO AZUL: JOGO DE LUTA -->
  <g id="blk-sub">
    <polygon points="{blu_b}" fill="#002497" />
    <polygon points="{blu_r}" fill="#002EB2" />
    <polygon points="{blu_f}" fill="#0034D0" />
    <g transform="translate(1201, {796 + 399 * SLOPE + 76:.1f}) skewY({skew_deg:.2f}) scale(0.88, 1.06)">
      <text x="0" y="0" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF">
        <tspan class="bpr-light" font-size="102" letter-spacing="1">JOGO DE</tspan><tspan class="bpr-heavy" dx="22" font-size="112" letter-spacing="2">LUTA</tspan>
      </text>
    </g>
  </g>
</svg>
'''
    LOGO_SVG_OUT.write_text(svg, encoding="utf-8")
    print(f"[logo-svg] -> {LOGO_SVG_OUT} ({LOGO_SVG_OUT.stat().st_size // 1024} KB)")


def build_vfx_sheet() -> None:
    """Convert 4x4 additive VFX sheet to clean WebP with pure #000000 black floor."""
    im = Image.open(VFX_SRC).convert("RGB")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if max(r, g, b) <= 10:
                px[x, y] = (0, 0, 0)
    VFX_OUT.parent.mkdir(parents=True, exist_ok=True)
    im.save(VFX_OUT, format="WEBP", quality=86, method=6)
    print(f"[vfx-sheet] {w}x{h} -> {VFX_OUT} ({VFX_OUT.stat().st_size // 1024} KB)")


def main() -> None:
    hat_uri = extract_panama_hat()
    build_logo_svg(hat_uri)
    build_vfx_sheet()


if __name__ == "__main__":
    main()
