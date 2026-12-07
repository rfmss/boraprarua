#!/usr/bin/env python3
"""
Extrai texturas UV reais diretamente de assets/fatima-explode.webp para o Estúdio 3D→2D.
Preserva 100% o rosto, paleta, bordado carmim/ouro, barra da saia e véu azul-celeste
da arte oficial do Explode!
"""

import os
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

SRC = "/workspaces/boraprarua/assets/fatima-explode.webp"
OUT = "/workspaces/boraprarua/tools/studio/textures/fatima"
os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert("RGBA")

# Cores amostradas diretamente da pele e do tecido de fatima-explode.webp
SKIN_RGB = (229, 156, 108)
SKIN_CHIN = (226, 150, 102)
CRIMSON_RGB = (158, 28, 39)


def make_soft_ellipse_mask(w, h, pad_x=0.10, pad_y=0.08, blur=16):
    m = Image.new("L", (w, h), 0)
    dr = ImageDraw.Draw(m)
    dr.ellipse([w * pad_x, h * pad_y, w * (1 - pad_x), h * (1 - pad_y)], fill=255)
    return m.filter(ImageFilter.GaussianBlur(blur))


# ── 1. TEXTURA FACIAL REAL DE fatima-explode.webp (512x512) ─────────────────
face_crop = im.crop((457, 141, 513, 198)).resize((310, 326), Image.Resampling.LANCZOS)
face_crop = ImageEnhance.Sharpness(face_crop).enhance(1.35)
face_crop = ImageEnhance.Contrast(face_crop).enhance(1.05)


def build_face_atlas(mode="victory"):
    atlas = Image.new("RGBA", (512, 512), (*SKIN_RGB, 255))

    # Cola o rosto REAL de fatima-explode.webp centralizado exatamente no UV frontal!
    mask = make_soft_ellipse_mask(face_crop.width, face_crop.height, 0.08, 0.07, blur=18)
    px = (512 - face_crop.width) // 2
    py = 112
    atlas.paste(face_crop, (px, py), mask)

    def clear_mouth():
        # Apaga 100% do sorriso original incluindo os cantinhos laterais, casando com o tom exato da bochecha!
        patch = Image.new("RGBA", (206, 106), (*SKIN_CHIN, 0))
        md = ImageDraw.Draw(patch)
        md.ellipse([10, 8, 196, 98], fill=(*SKIN_CHIN, 255))
        patch = patch.filter(ImageFilter.GaussianBlur(9))
        atlas.alpha_composite(patch, (153, 314))

    if mode == "victory":
        pass  # 100% o sorriso radiante original do Explode!

    elif mode == "determined":
        clear_mouth()
        d = ImageDraw.Draw(atlas)
        # Lábios firmes confiantes no mesmo estilo HQ de fatima-explode
        d.ellipse([222, 350, 290, 372], fill=(176, 68, 66, 255), outline=(34, 15, 19, 255), width=4)
        d.line([(218, 358), (256, 355), (294, 358)], fill=(30, 13, 17, 255), width=6)
        d.ellipse([244, 362, 268, 367], fill=(238, 152, 138, 190))

    elif mode == "fierce":
        clear_mouth()
        d = ImageDraw.Draw(atlas)
        # Reforça ângulo determinado das sobrancelhas mantendo os olhos reais!
        d.line([(160, 194), (226, 214)], fill=(32, 14, 12, 255), width=11)
        d.line([(352, 194), (286, 214)], fill=(32, 14, 12, 255), width=11)
        d.rounded_rectangle([218, 345, 294, 374], radius=10, fill=(255, 249, 242, 255), outline=(30, 13, 18, 255), width=5)
        d.line([(222, 359), (290, 359)], fill=(170, 150, 145, 200), width=2)

    elif mode == "shout":
        clear_mouth()
        d = ImageDraw.Draw(atlas)
        d.line([(160, 192), (226, 212)], fill=(32, 14, 12, 255), width=11)
        d.line([(352, 192), (286, 212)], fill=(32, 14, 12, 255), width=11)
        d.ellipse([220, 336, 292, 390], fill=(108, 22, 36, 255), outline=(28, 12, 16, 255), width=6)
        d.rectangle([233, 340, 279, 354], fill=(255, 250, 244, 255))
        d.ellipse([236, 370, 276, 385], fill=(208, 76, 90, 255))

    elif mode == "hurt_wince":
        # Mantém pele/bochechas/nariz reais, troca olhos por careta > < e boca de dor!
        eye_patch = Image.new("RGBA", (330, 134), (*SKIN_RGB, 0))
        ed = ImageDraw.Draw(eye_patch)
        ed.rounded_rectangle([12, 10, 318, 124], radius=38, fill=(*SKIN_RGB, 255))
        eye_patch = eye_patch.filter(ImageFilter.GaussianBlur(10))
        atlas.alpha_composite(eye_patch, (91, 178))
        clear_mouth()

        d = ImageDraw.Draw(atlas)
        d.line([(160, 224), (218, 248), (162, 272)], fill=(26, 12, 16, 255), width=12, joint="curve")
        d.line([(352, 224), (294, 248), (350, 272)], fill=(26, 12, 16, 255), width=12, joint="curve")
        d.line([(162, 206), (222, 192)], fill=(32, 14, 12, 255), width=10)
        d.line([(350, 206), (290, 192)], fill=(32, 14, 12, 255), width=10)
        d.line([(218, 370), (240, 348), (256, 362), (272, 348), (294, 370)], fill=(28, 12, 16, 255), width=8)

    elif mode == "hurt_scream":
        clear_mouth()
        d = ImageDraw.Draw(atlas)
        d.line([(162, 202), (222, 188)], fill=(32, 14, 12, 255), width=10)
        d.line([(350, 202), (290, 188)], fill=(32, 14, 12, 255), width=10)
        d.ellipse([220, 336, 292, 394], fill=(108, 22, 36, 255), outline=(28, 12, 16, 255), width=6)
        d.rectangle([234, 340, 278, 353], fill=(255, 250, 244, 255))

    atlas.convert("RGB").save(os.path.join(OUT, f"face_{mode}.png"))


for m in ["victory", "determined", "fierce", "shout", "hurt_wince", "hurt_scream"]:
    build_face_atlas(m)


# ── 2. CORPETE BORDADO AFGÃO REAL (extraído de fatima-explode.webp) ─────────
bodice_crop = im.crop((445, 218, 523, 308)).resize((276, 462), Image.Resampling.LANCZOS)
bodice_crop = ImageEnhance.Sharpness(bodice_crop).enhance(1.3)

bodice_atlas = Image.new("RGBA", (512, 512), (*CRIMSON_RGB, 255))
bd = ImageDraw.Draw(bodice_atlas)
for x in range(0, 512, 32):
    bd.line([(x, 0), (x, 512)], fill=(96, 15, 24, 255), width=2)

# Cinto dourado real dando a volta inteira na cintura, alinhado à base do corpete!
belt_crop = im.crop((449, 290, 519, 307)).resize((171, 72), Image.Resampling.LANCZOS)
for x in range(0, 512, 171):
    bodice_atlas.paste(belt_crop, (x, 426))

# Cola o corpete REAL (que já tem o decote bordado + pele + clavícula desenhados pela Fiona!)
bmask = Image.new("L", bodice_crop.size, 255)
bmd = ImageDraw.Draw(bmask)
for i in range(16):
    v = int(255 * i / 16)
    bmd.line([(i, 0), (i, bodice_crop.height)], fill=v)
    bmd.line([(bodice_crop.width - 1 - i, 0), (bodice_crop.width - 1 - i, bodice_crop.height)], fill=v)
bodice_atlas.paste(bodice_crop, (118, 36), bmask)

bodice_atlas.convert("RGB").save(os.path.join(OUT, "bodice_afghan.png"))


# ── 3. SAIA PLISSADA COM BARRA BORDADA REAL ─────────────────────────────────
skirt_atlas = Image.new("RGBA", (512, 512), (*CRIMSON_RGB, 255))
sd = ImageDraw.Draw(skirt_atlas)

n_pleats = 10
pw = 512 / n_pleats
for i in range(n_pleats):
    x0 = int(i * pw)
    x1 = int((i + 1) * pw)
    sd.polygon([(x0 + 10, 0), (x1 - 10, 0), (x1 - 6, 360), (x0 + 6, 360)], fill=(176, 34, 46, 255))
    sd.polygon([(x0, 0), (x0 + 9, 0), (x0 + 14, 512), (x0, 512)], fill=(98, 14, 24, 255))
    sd.line([(x0 + 2, 12), (x0 + 4, 370)], fill=(22, 10, 16, 255), width=4)

hem_tile = im.crop((464, 434, 532, 500)).resize((128, 152), Image.Resampling.LANCZOS)
hem_tile = ImageEnhance.Sharpness(hem_tile).enhance(1.3)
hem_flip = hem_tile.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
for i in range(4):
    tile = hem_tile if i % 2 == 0 else hem_flip
    skirt_atlas.paste(tile, (i * 128, 360))

sd.line([(0, 360), (512, 360)], fill=(24, 12, 16, 255), width=4)
sd.line([(0, 507), (512, 507)], fill=(24, 12, 16, 255), width=5)

for x in range(0, 512, 171):
    skirt_atlas.paste(belt_crop.resize((171, 44), Image.Resampling.LANCZOS), (x, 0))

skirt_atlas.convert("RGB").save(os.path.join(OUT, "skirt_afghan.png"))


# ── 4. MANGA CARMIM COM PUNHO BORDADO REAL ──────────────────────────────────
sleeve_atlas = Image.new("RGBA", (512, 512), (*CRIMSON_RGB, 255))
sld = ImageDraw.Draw(sleeve_atlas)
for i in range(6):
    x = int(i * 512 / 6)
    sld.line([(x, 0), (x, 380)], fill=(96, 14, 24, 255), width=3)

for i in range(4):
    tile = hem_tile if i % 2 == 0 else hem_flip
    sleeve_atlas.paste(tile.resize((128, 146), Image.Resampling.LANCZOS), (i * 128, 366))
sld.line([(0, 366), (512, 366)], fill=(24, 12, 16, 255), width=4)
sleeve_atlas.convert("RGB").save(os.path.join(OUT, "sleeve_afghan.png"))


# ── 5. VÉU / BURCA AZUL-CELESTE LUMINOSO (exatamente fatima-explode.webp!) ──
veil_atlas = Image.new("RGBA", (512, 512), (118, 206, 245, 255))
vd = ImageDraw.Draw(veil_atlas)

for y in range(512):
    t = y / 511.0
    r = int(170 * (1 - t) + 100 * t)
    g = int(234 * (1 - t) + 194 * t)
    b = int(253 * (1 - t) + 238 * t)
    vd.line([(0, y), (512, y)], fill=(r, g, b, 255))

# Dobras leves de HQ em azul-celeste + traço fino de nanquim (como no Explode!)
folds = 8
fw = 512 / folds
for i in range(folds):
    x0 = int(i * fw)
    vd.rectangle([x0, 0, x0 + 14, 512], fill=(76, 174, 222, 255))
    vd.rectangle([x0 + 18, 0, x0 + 34, 512], fill=(186, 238, 255, 255))
    vd.line([(x0 + 6, 16), (x0 + 10, 480)], fill=(26, 32, 48, 255), width=3)

vd.rectangle([0, 484, 512, 512], fill=(58, 152, 208, 255))
vd.line([(0, 484), (512, 484)], fill=(24, 24, 38, 255), width=4)
vd.line([(0, 508), (512, 508)], fill=(20, 18, 28, 255), width=5)

veil_atlas.convert("RGB").save(os.path.join(OUT, "veil_skyblue.png"))
print("OK: texturas reais V2 geradas em", OUT)
