#!/usr/bin/env python3
"""
Fatiador Cutout 2D Limpo (estilo Vanillaware / Spine 2D / Rayman Legends)
Extrai peças 100% limpas e em alta resolução diretamente de assets/fatima-explode.webp,
eliminando qualquer resto de fundo/halftone com máscaras poligonais + maior componente conexo.
"""

import os
from collections import deque
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

SRC = "/workspaces/boraprarua/assets/fatima-explode.webp"
OUT = "/workspaces/boraprarua/tools/studio/parts/fatima"
os.makedirs(OUT, exist_ok=True)

src = Image.open(SRC).convert("RGBA")


def apply_polygon_mask(im: Image.Image, poly_pts, feather: float = 0.0) -> Image.Image:
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).polygon(poly_pts, fill=255)
    if feather > 0:
        m = m.filter(ImageFilter.GaussianBlur(feather))
    out = im.copy()
    r, g, b, a = out.split()
    # Intersecção de alpha
    na = Image.new("L", im.size, 0)
    apx, mpx, napx = a.load(), m.load(), na.load()
    for y in range(im.height):
        for x in range(im.width):
            napx[x, y] = (apx[x, y] * mpx[x, y]) // 255
    out.putalpha(na)
    return out


def keep_largest_component(im: Image.Image, min_alpha: int = 80) -> Image.Image:
    """Mantém apenas a maior ilha conectada (remove qualquer pontinho/fiapo solto!)."""
    w, h = im.size
    a = im.split()[3].load()
    vis = [[False] * w for _ in range(h)]
    best = []
    for y in range(h):
        for x in range(w):
            if not vis[y][x] and a[x, y] >= min_alpha:
                comp = []
                q = deque([(x, y)])
                vis[y][x] = True
                while q:
                    cx, cy = q.popleft()
                    comp.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < w and 0 <= ny < h and not vis[ny][nx] and a[nx, ny] >= min_alpha:
                            vis[ny][nx] = True
                            q.append((nx, ny))
                if len(comp) > len(best):
                    best = comp
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ipx, opx = im.load(), out.load()
    for x, y in best:
        opx[x, y] = ipx[x, y]
    return out


def flood_remove_bg(img: Image.Image, predicate):
    w, h = img.size
    px = img.load()
    vis = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, a = px[x, y]
            if not vis[y][x] and (a == 0 or predicate(r, g, b)):
                vis[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, a = px[x, y]
            if not vis[y][x] and (a == 0 or predicate(r, g, b)):
                vis[y][x] = True
                q.append((x, y))
    out = img.copy()
    opx = out.load()
    while q:
        x, y = q.popleft()
        opx[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not vis[ny][nx]:
                r, g, b, a = px[nx, ny]
                if a == 0 or predicate(r, g, b):
                    vis[ny][nx] = True
                    q.append((nx, ny))
    return out


def upscale_comic(im: Image.Image, scale: float = 2.0) -> Image.Image:
    nw, nh = int(round(im.width * scale)), int(round(im.height * scale))
    up = im.resize((nw, nh), Image.Resampling.LANCZOS)
    r, g, b, a = up.split()
    rgb = Image.merge("RGB", (r, g, b))
    rgb = ImageEnhance.Sharpness(rgb).enhance(1.30)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.04)
    a = a.point(lambda v: 0 if v < 100 else (255 if v > 180 else int((v - 100) * 255 / 80)))
    res = rgb.convert("RGBA")
    res.putalpha(a)
    return res


def is_bg_color(r, g, b):
    if b > 125 and (b - r) > 20:
        return True
    if r > 190 and g > 165 and b > 90 and (r - b) > 18:
        return True
    if r > 220 and g > 215 and b > 205:
        return True
    return False


# ═══════════════════════════════════════════════════════════════════════════
# 1. CABEÇA REAL 100% LIMPA (Rosto + Cabelo Ondulado + Brincos Dourados)
# ═══════════════════════════════════════════════════════════════════════════
# Crop (418, 114, 554, 214) -> 136 x 100
head_raw = src.crop((418, 114, 554, 214))

# Polígono cirúrgico exatamente por fora do cabelo ondulado e pescoço (corta 100% do arco do véu e cantos!)
head_poly = [
    (68, 2), (88, 5), (104, 17), (118, 37), (129, 58), (132, 78),
    (118, 92), (96, 95), (84, 98), (52, 98), (40, 95),
    (16, 91), (4, 76), (11, 55), (24, 34), (41, 14), (54, 4)
]
head_cut = apply_polygon_mask(head_raw, head_poly)
head_cut = flood_remove_bg(head_cut, is_bg_color)
head_cut = keep_largest_component(head_cut)

# Limpa resquícios de azul nas bordas do cabelo sem encostar nos olhos
hpx = head_cut.load()
for y in range(head_cut.height):
    for x in range(head_cut.width):
        r, g, b, a = hpx[x, y]
        if a > 0 and b > 130 and (b - r) > 25:
            hpx[x, y] = (0, 0, 0, 0)
head_cut = keep_largest_component(head_cut)
head_2x = upscale_comic(head_cut, 2.0)  # 272 x 200 px!

SKIN_CHEEK = (224, 148, 100)

def save_head_expr(mode="victory"):
    im = head_2x.copy()
    mx, my = 135, 140

    def clear_mouth():
        patch = Image.new("RGBA", (78, 38), (*SKIN_CHEEK, 0))
        md = ImageDraw.Draw(patch)
        md.ellipse([4, 3, 74, 35], fill=(*SKIN_CHEEK, 255))
        patch = patch.filter(ImageFilter.GaussianBlur(3.0))
        im.alpha_composite(patch, (mx - 39, my - 18))

    d = ImageDraw.Draw(im)
    if mode == "victory":
        pass  # 100% original fatima-explode.webp!
    elif mode == "determined":
        clear_mouth()
        d.ellipse([mx - 13, my - 4, mx + 13, my + 6], fill=(172, 62, 62, 255), outline=(28, 12, 16, 255), width=2)
        d.line([(mx - 15, my), (mx, my - 1), (mx + 15, my)], fill=(24, 10, 14, 255), width=3)
    elif mode == "fierce":
        clear_mouth()
        d.rounded_rectangle([mx - 15, my - 6, mx + 15, my + 7], radius=4, fill=(255, 248, 240, 255), outline=(26, 11, 16, 255), width=2)
        d.line([(mx - 13, my), (mx + 13, my)], fill=(170, 150, 145, 220), width=1)
        d.line([(92, 76), (124, 86)], fill=(28, 12, 12, 255), width=5)
        d.line([(178, 76), (146, 86)], fill=(28, 12, 12, 255), width=5)
    elif mode == "shout":
        clear_mouth()
        d.ellipse([mx - 15, my - 9, mx + 15, my + 14], fill=(104, 20, 34, 255), outline=(24, 10, 14, 255), width=3)
        d.rectangle([mx - 10, my - 7, mx + 10, my - 2], fill=(255, 250, 244, 255))
        d.ellipse([mx - 8, my + 5, mx + 8, my + 12], fill=(208, 76, 90, 255))
        d.line([(92, 75), (124, 85)], fill=(28, 12, 12, 255), width=5)
        d.line([(178, 75), (146, 85)], fill=(28, 12, 12, 255), width=5)
    elif mode == "hurt_wince":
        ep = Image.new("RGBA", (112, 42), (*SKIN_CHEEK, 0))
        ed = ImageDraw.Draw(ep)
        ed.rounded_rectangle([4, 3, 108, 39], radius=12, fill=(*SKIN_CHEEK, 255))
        ep = ep.filter(ImageFilter.GaussianBlur(3))
        im.alpha_composite(ep, (79, 82))
        clear_mouth()
        d.line([(94, 92), (118, 102), (94, 112)], fill=(24, 10, 14, 255), width=5)
        d.line([(176, 92), (152, 102), (176, 112)], fill=(24, 10, 14, 255), width=5)
        d.line([(mx - 16, my + 6), (mx - 6, my - 4), (mx, my + 3), (mx + 6, my - 4), (mx + 16, my + 6)], fill=(24, 10, 14, 255), width=4)
    elif mode == "hurt_scream":
        clear_mouth()
        d.ellipse([mx - 15, my - 10, mx + 15, my + 16], fill=(104, 20, 34, 255), outline=(24, 10, 14, 255), width=3)
        d.rectangle([mx - 9, my - 8, mx + 9, my - 3], fill=(255, 250, 244, 255))

    im.save(os.path.join(OUT, f"head_{mode}.png"))

for m in ["victory", "determined", "fierce", "shout", "hurt_wince", "hurt_scream"]:
    save_head_expr(m)


# ═══════════════════════════════════════════════════════════════════════════
# 2. CORPETE BORDADO REAL (x=444..526, y=218..310 — começa limpo nos ombros!)
# ═══════════════════════════════════════════════════════════════════════════
bodice_raw = src.crop((444, 218, 526, 310))  # 82 x 92
bodice_poly = [
    (12, 2), (70, 2), (76, 22), (71, 66), (69, 91), (13, 91), (11, 66), (6, 22)
]
bodice_cut = apply_polygon_mask(bodice_raw, bodice_poly)
bodice_2x = upscale_comic(bodice_cut, 2.0)
bodice_2x.save(os.path.join(OUT, "bodice.png"))


# ═══════════════════════════════════════════════════════════════════════════
# 3. SAIA EVASÊ BORDADA REAL (100% limpa, simétrica e afiada!)
# ═══════════════════════════════════════════════════════════════════════════
skirt_raw = src.crop((364, 304, 622, 524))  # 258 x 220
sw, sh = skirt_raw.size
skirt_poly = [
    (85, 0), (155, 0), (244, 178), (222, 216), (118, 218), (12, 214), (24, 168)
]
skirt_cut = apply_polygon_mask(skirt_raw, skirt_poly)

def skirt_bg_pred(r, g, b):
    if is_bg_color(r, g, b):
        return True
    if g > 85 and g > r + 25 and g > b + 20:
        return True
    if b > 90 and b > r + 15:
        return True
    return False

skirt_clean = flood_remove_bg(skirt_cut, skirt_bg_pred)
skirt_clean = keep_largest_component(skirt_clean)
skirt_2x = upscale_comic(skirt_clean, 1.5)
skirt_2x.save(os.path.join(OUT, "skirt.png"))


# ═══════════════════════════════════════════════════════════════════════════
# 4. PUNHO FECHADO REAL 100% LIMPO (zero pontinhos!)
# ═══════════════════════════════════════════════════════════════════════════
fist_raw = src.crop((341, 88, 380, 132))
fist_poly = [(10, 2), (28, 2), (37, 14), (35, 38), (20, 42), (6, 36), (2, 16)]
fist_cut = apply_polygon_mask(fist_raw, fist_poly)
fist_cut = flood_remove_bg(fist_cut, is_bg_color)
fist_cut = keep_largest_component(fist_cut)
fb = fist_cut.getbbox()
if fb:
    fist_cut = fist_cut.crop(fb)
fist_2x = upscale_comic(fist_cut, 2.2)
fist_2x.save(os.path.join(OUT, "fist.png"))


# ═══════════════════════════════════════════════════════════════════════════
# 5. MANGA COM PUNHO BORDADO REAL (rotacionada vertical e 100% limpa!)
# ═══════════════════════════════════════════════════════════════════════════
# Em src, a manga esquerda (carmim + punho dourado) está em x=362..442, y=166..242
sl_raw = src.crop((362, 166, 442, 242))
sl_rot = sl_raw.rotate(-44, resample=Image.Resampling.BICUBIC, expand=True)
# Extrai apenas a tira central limpa da manga (ombro em cima, punho bordado embaixo!)
rw, rh = sl_rot.size
# Inspeciona o centro para recortar limpo
sl_clean = flood_remove_bg(sl_rot, is_bg_color)
# Polígono limpo do braço/manga central
sl_poly = [
    (rw * 0.34, rh * 0.14), (rw * 0.68, rh * 0.14),
    (rw * 0.72, rh * 0.84), (rw * 0.30, rh * 0.84)
]
sl_clean = apply_polygon_mask(sl_clean, sl_poly)
sl_clean = keep_largest_component(sl_clean)
sb = sl_clean.getbbox()
if sb:
    sl_clean = sl_clean.crop(sb)
sleeve_2x = upscale_comic(sl_clean, 2.0)
sleeve_2x.save(os.path.join(OUT, "sleeve_cuff.png"))


# ═══════════════════════════════════════════════════════════════════════════
# PREVIEW DE INSPEÇÃO
# ═══════════════════════════════════════════════════════════════════════════
board = Image.new("RGBA", (960, 620), (18, 60, 66, 255))
for fname, px_x, px_y in [
    ("head_victory.png", 20, 20),
    ("head_determined.png", 310, 20),
    ("head_shout.png", 600, 20),
    ("bodice.png", 20, 250),
    ("skirt.png", 220, 240),
    ("sleeve_cuff.png", 640, 250),
    ("fist.png", 800, 250)
]:
    p = Image.open(os.path.join(OUT, fname)).convert("RGBA")
    p.thumbnail((360, 360), Image.Resampling.LANCZOS)
    board.alpha_composite(p, (px_x, px_y))
board.convert("RGB").save("/tmp/fatima-parts-preview.png")
print("OK! Peças 100% limpas salvas em", OUT)
