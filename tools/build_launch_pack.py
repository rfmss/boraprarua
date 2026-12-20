#!/usr/bin/env python3
"""
Fábrica de Mídia de Lançamento — Bora Pra Rua (#BoraPraRuaOGame)
Gera em media/lancamento-20-12/:
  - 01-lancamento-16x9.mp4 (14.5s, 1280x720 — X, Bluesky, Mastodon, Lemmy, Reddit)
  - 02-lancamento-9x16.mp4 (14.5s, 1080x1920 — Reels, TikTok, Shorts, Loops)
  - 03-story-1-abertura.png (1080x1920 — Instagram Stories com área pro sticker de Link)
  - 03-story-2-destaques.png (1080x1920 — Instagram Stories)
  - 04-card-og-1200x630.jpg (card oficial atualizado sem 'desenhado a mao')
"""
from __future__ import annotations

import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
COMBOS = ROOT / "media" / "combos"
OG_IMG = ROOT / "assets" / "og-bora-pra-rua.jpg"
OUT = ROOT / "media" / "lancamento-20-12"

FONT_DISPLAY = "/usr/share/fonts/abattis-cantarell-fonts/Cantarell-ExtraBold.otf"
FONT_BOLD = "/usr/share/fonts/abattis-cantarell-fonts/Cantarell-Bold.otf"
FONT_MONO = "/usr/share/fonts/adobe-source-code-pro-fonts/SourceCodePro-Bold.otf"

# Cores da Bíblia (zero #000000 / #ffffff absolutos)
C_INK = (16, 20, 28)
C_PAPER = (246, 245, 240)
C_GOLD = (254, 213, 1)
C_RED = (218, 28, 34)
C_CYAN = (42, 180, 245)


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def draw_centered_text(
    draw: ImageDraw.ImageDraw,
    cx: int,
    y: int,
    text: str,
    font: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int],
    stroke_width: int = 0,
    stroke_fill: tuple[int, int, int] = C_INK,
) -> int:
    bbox = draw.textbbox((0, 0), text, font=font, stroke_width=stroke_width)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text(
        (cx - tw // 2, y),
        text,
        font=font,
        fill=fill,
        stroke_width=stroke_width,
        stroke_fill=stroke_fill,
    )
    return th


def draw_pill(
    draw: ImageDraw.ImageDraw,
    cx: int,
    y: int,
    text: str,
    font: ImageFont.FreeTypeFont,
    bg: tuple[int, int, int],
    fg: tuple[int, int, int],
    px: int = 28,
    py: int = 12,
    border: tuple[int, int, int] | None = C_INK,
) -> int:
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    bw = tw + px * 2
    bh = th + py * 2
    x0 = cx - bw // 2
    y0 = y
    if border:
        draw.rounded_rectangle(
            (x0 + 5, y0 + 5, x0 + bw + 5, y0 + bh + 5),
            radius=14,
            fill=C_INK,
        )
    draw.rounded_rectangle(
        (x0, y0, x0 + bw, y0 + bh),
        radius=14,
        fill=bg,
        outline=border,
        width=4 if border else 0,
    )
    draw.text((cx - tw // 2, y0 + py - bbox[1]), text, font=font, fill=fg)
    return bh


def make_endcard_16x9(path: Path) -> None:
    W, H = 1280, 720
    art = Image.open(OG_IMG).convert("RGB")
    # Enquadra 1200x630 em 1280x720 mantendo logo intacto e faixa limpa embaixo
    bg = art.resize((W, H), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(18))
    overlay = Image.new("RGBA", (W, H), (14, 18, 28, 130))
    canvas = Image.alpha_composite(bg.convert("RGBA"), overlay)

    # Arte principal centralizada no topo-meio com moldura limpa
    aw = 1040
    ah = round(aw * art.height / art.width)
    art_r = art.resize((aw, ah), Image.Resampling.LANCZOS)
    ax = (W - aw) // 2
    ay = 22
    draw = ImageDraw.Draw(canvas)
    draw.rounded_rectangle((ax - 4, ay - 4, ax + aw + 4, ay + ah + 4), radius=14, fill=C_INK)
    canvas.paste(art_r, (ax, ay))

    # Faixa CTA na base
    draw = ImageDraw.Draw(canvas)
    f_cta = load_font(FONT_DISPLAY, 34)
    f_sub = load_font(FONT_MONO, 22)
    draw_pill(draw, W // 2, 588, "JOGUE GRÁTIS • BORAPRARUA.GAMES", f_cta, C_GOLD, C_INK, px=34, py=12)
    draw_centered_text(draw, W // 2, 668, "#BoraPraRuaOGame   •   GRÁTIS NO NAVEGADOR   •   PWA OFFLINE & APK ANDROID", f_sub, C_PAPER)

    canvas.convert("RGB").save(path, "PNG")


def make_vertical_frame_overlay(path: Path) -> None:
    """Overlay transparente 1080x1920 para o vídeo 9:16 (Reels/TikTok/Shorts)."""
    W, H = 1080, 1920
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(ov)

    f_kicker = load_font(FONT_MONO, 30)
    f_big = load_font(FONT_DISPLAY, 62)
    f_sub = load_font(FONT_BOLD, 34)
    f_cta = load_font(FONT_DISPLAY, 40)

    # Topo (zona segura Reels/TikTok: começa em y=200)
    draw_pill(draw, W // 2, 200, "FLIPERAMA ARCADE 2D BRASILEIRO", f_kicker, C_GOLD, C_INK, px=28, py=10)
    draw_centered_text(draw, W // 2, 290, "JOGUE GRÁTIS NO", f_big, C_PAPER, stroke_width=6)
    draw_centered_text(draw, W // 2, 368, "NAVEGADOR", f_big, C_GOLD, stroke_width=6)

    # Base (zona segura acima dos controles do Reels/TikTok: y=1320..1580)
    draw_centered_text(draw, W // 2, 1340, "8 LUTADORES  •  7 CENÁRIOS  •  MODO TORRE", f_sub, C_PAPER, stroke_width=4)
    draw_centered_text(draw, W // 2, 1396, "SEM ANÚNCIOS  •  PWA OFFLINE & APK ANDROID", f_sub, C_CYAN, stroke_width=4)
    draw_pill(draw, W // 2, 1475, "BORAPRARUA.GAMES", f_cta, C_RED, C_PAPER, px=42, py=14)
    draw_centered_text(draw, W // 2, 1575, "#BoraPraRuaOGame", f_kicker, C_GOLD, stroke_width=3)

    ov.save(path, "PNG")


def make_endcard_9x16(path: Path) -> None:
    W, H = 1080, 1920
    art = Image.open(OG_IMG).convert("RGB")
    # Fundo borrado vertical
    scale_bg = H / art.height
    bg_w = round(art.width * scale_bg)
    bg = art.resize((bg_w, H), Image.Resampling.LANCZOS)
    bg = bg.crop(((bg_w - W) // 2, 0, (bg_w - W) // 2 + W, H)).filter(ImageFilter.GaussianBlur(24))
    canvas = Image.alpha_composite(bg.convert("RGBA"), Image.new("RGBA", (W, H), (14, 18, 28, 155)))

    draw = ImageDraw.Draw(canvas)
    f_kicker = load_font(FONT_MONO, 30)
    f_big = load_font(FONT_DISPLAY, 64)
    f_cta = load_font(FONT_DISPLAY, 44)
    f_sub = load_font(FONT_BOLD, 32)

    draw_pill(draw, W // 2, 230, "PRESENTE DE FIM DE ANO DA OFICINA", f_kicker, C_GOLD, C_INK, px=26, py=10)
    draw_centered_text(draw, W // 2, 325, "BORA PRA RUA", f_big, C_PAPER, stroke_width=6)

    # Arte oficial no meio
    aw = 980
    ah = round(aw * art.height / art.width)
    art_r = art.resize((aw, ah), Image.Resampling.LANCZOS)
    ax, ay = (W - aw) // 2, 470
    draw.rounded_rectangle((ax - 6, ay - 6, ax + aw + 6, ay + ah + 6), radius=16, fill=C_INK)
    canvas.paste(art_r, (ax, ay))

    draw = ImageDraw.Draw(canvas)
    draw_centered_text(draw, W // 2, 1055, "8 LUTADORES  •  7 CENÁRIOS  •  MODO TORRE", f_sub, C_PAPER, stroke_width=4)
    draw_centered_text(draw, W // 2, 1110, "CELULAR, PC, BLUETOOTH, PWA & APK", f_sub, C_CYAN, stroke_width=4)
    draw_pill(draw, W // 2, 1210, "BORAPRARUA.GAMES", f_cta, C_GOLD, C_INK, px=46, py=18)
    draw_centered_text(draw, W // 2, 1340, "#BoraPraRuaOGame   •   @xrafamass", f_kicker, C_PAPER, stroke_width=3)

    canvas.convert("RGB").save(path, "PNG")


def make_stories(out_dir: Path) -> None:
    W, H = 1080, 1920
    art = Image.open(OG_IMG).convert("RGB")
    scale_bg = H / art.height
    bg_w = round(art.width * scale_bg)
    bg_base = art.resize((bg_w, H), Image.Resampling.LANCZOS)
    bg_base = bg_base.crop(((bg_w - W) // 2, 0, (bg_w - W) // 2 + W, H)).filter(ImageFilter.GaussianBlur(24))

    f_kicker = load_font(FONT_MONO, 28)
    f_big = load_font(FONT_DISPLAY, 62)
    f_mid = load_font(FONT_BOLD, 34)
    f_small = load_font(FONT_MONO, 26)

    # Story 1: Abertura + espaço livre marcado pro Sticker de LINK
    s1 = Image.alpha_composite(bg_base.convert("RGBA"), Image.new("RGBA", (W, H), (15, 19, 30, 150)))
    d = ImageDraw.Draw(s1)
    draw_pill(d, W // 2, 220, "LANÇAMENTO • GRÁTIS NO NAVEGADOR", f_kicker, C_GOLD, C_INK, px=26, py=10)
    draw_centered_text(d, W // 2, 315, "A RUA ENTROU", f_big, C_PAPER, stroke_width=6)
    draw_centered_text(d, W // 2, 392, "NO FLIPERAMA.", f_big, C_GOLD, stroke_width=6)

    aw = 960
    ah = round(aw * art.height / art.width)
    art_r = art.resize((aw, ah), Image.Resampling.LANCZOS)
    ax, ay = (W - aw) // 2, 520
    d.rounded_rectangle((ax - 6, ay - 6, ax + aw + 6, ay + ah + 6), radius=16, fill=C_INK)
    s1.paste(art_r, (ax, ay))

    d = ImageDraw.Draw(s1)
    draw_centered_text(d, W // 2, 1080, "8 LUTADORES  •  7 CENÁRIOS  •  MODO TORRE", f_mid, C_PAPER, stroke_width=4)
    draw_centered_text(d, W // 2, 1138, "SEM CADASTRO  •  SEM ANÚNCIOS  •  100% OFFLINE", f_mid, C_CYAN, stroke_width=4)
    # Espaço limpo em y=1260..1460 pro usuário colar o Sticker de Link do Instagram!
    draw_centered_text(d, W // 2, 1560, "BORAPRARUA.GAMES   •   #BoraPraRuaOGame", f_small, C_GOLD, stroke_width=3)
    s1.convert("RGB").save(out_dir / "03-story-1-abertura.png", "PNG")

    # Story 2: Vitrine de recursos + convite
    s2 = Image.alpha_composite(bg_base.convert("RGBA"), Image.new("RGBA", (W, H), (16, 20, 32, 178)))
    d2 = ImageDraw.Draw(s2)
    draw_pill(d2, W // 2, 220, "#BoraPraRuaOGame", f_kicker, C_RED, C_PAPER, px=28, py=10)
    draw_centered_text(d2, W // 2, 320, "O QUE JÁ TÁ", f_big, C_PAPER, stroke_width=6)
    draw_centered_text(d2, W // 2, 398, "RODANDO EM 60FPS", f_big, C_GOLD, stroke_width=6)

    items = [
        ("01", "8 LUTADORES + MARY TAG-IN", "64 a 128 poses + viradas ao vivo no 1º especial"),
        ("02", "MODO TORRE DE 8 ANDARES", "Fase Bônus, Chefão Quântico PB e finais EXPLODE"),
        ("03", "7 CENÁRIOS VIVOS", "Av. Paulista, Brasília, Praia NE, Cascais e mais"),
        ("04", "JOGUE EM QUALQUER LUGAR", "Celular, PC, controle Bluetooth, PWA ou APK direto"),
    ]
    y = 540
    f_num = load_font(FONT_MONO, 34)
    f_it = load_font(FONT_DISPLAY, 34)
    f_desc = load_font(FONT_BOLD, 26)
    for num, title, desc in items:
        d2.rounded_rectangle((74, y + 6, W - 74 + 6, y + 172 + 6), radius=16, fill=C_INK)
        d2.rounded_rectangle((70, y, W - 70, y + 172), radius=16, fill=(28, 34, 52), outline=C_INK, width=4)
        d2.rounded_rectangle((96, y + 26, 176, y + 90), radius=10, fill=C_GOLD)
        d2.text((112, y + 36), num, font=f_num, fill=C_INK)
        d2.text((202, y + 28), title, font=f_it, fill=C_PAPER)
        d2.text((202, y + 84), desc, font=f_desc, fill=(196, 206, 226))
        y += 206

    draw_pill(d2, W // 2, 1425, "TESTA UM ROUND: BORAPRARUA.GAMES", f_kicker, C_GOLD, C_INK, px=30, py=14)
    draw_centered_text(d2, W // 2, 1545, "POSTA SEU PRINT COM #BoraPraRuaOGame", f_small, C_PAPER, stroke_width=3)
    s2.convert("RGB").save(out_dir / "03-story-2-destaques.png", "PNG")


def run_ffmpeg(cmd: list[str]) -> None:
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"ffmpeg failed:\n{res.stderr[-1500:]}")


def pick_vcodec() -> list[str]:
    out = subprocess.run(["ffmpeg", "-hide_banner", "-encoders"], capture_output=True, text=True).stdout
    if "libx264" in out:
        return ["-c:v", "libx264", "-preset", "medium", "-crf", "20"]
    return ["-c:v", "libopenh264", "-b:v", "4500k"]


def build_videos(tmp: Path) -> None:
    vcodec = pick_vcodec()
    # 4 cortes de 3.0s cada (12.0s de gameplay dinâmico) + 2.5s cartela final = 14.5s total!
    # Começa no Boss Quântico PB (raios Tesla — gancho anti-shadowban imediato nos primeiros 2s!)
    clips = [
        (COMBOS / "04-boss-quantico-pb-tesla.mp4", 3.5, 3.0),
        (COMBOS / "01-gostoso-paulista-fazol.mp4", 3.0, 3.0),
        (COMBOS / "03-fatima-praia-nordeste.mp4", 4.0, 3.0),
        (COMBOS / "02-luly-brasilia-rampa.mp4", 4.0, 3.0),
    ]

    end16 = tmp / "end16.png"
    end9 = tmp / "end9.png"
    ov9 = tmp / "ov9.png"
    make_endcard_16x9(end16)
    make_endcard_9x16(end9)
    make_vertical_frame_overlay(ov9)

    # 1) Normaliza e recorta cada trecho para 1280x720 30fps aac 44.1kHz stereo
    seg_paths: list[Path] = []
    for i, (src, ss, dur) in enumerate(clips):
        seg = tmp / f"seg_{i}.mp4"
        run_ffmpeg([
            "ffmpeg", "-y", "-ss", str(ss), "-t", str(dur), "-i", str(src),
            "-vf", "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p",
            "-af", "aresample=44100,aformat=channel_layouts=stereo",
            *vcodec,
            "-c:a", "aac", "-b:a", "128k",
            str(seg),
        ])
        seg_paths.append(seg)

    # Cartela 16:9 com 2.5s + áudio silencioso limpo (fade-out suave no gameplay anterior)
    end16_mp4 = tmp / "end16.mp4"
    run_ffmpeg([
        "ffmpeg", "-y", "-loop", "1", "-t", "2.5", "-i", str(end16),
        "-f", "lavfi", "-t", "2.5", "-i", "anullsrc=r=44100:cl=stereo",
        "-vf", "fps=30,format=yuv420p",
        *vcodec,
        "-c:a", "aac", "-b:a", "128k", "-shortest",
        str(end16_mp4),
    ])

    # Concat 12s de gameplay limpo (base pro 16:9 e pro 9:16)
    gameplay12 = tmp / "gameplay12.mp4"
    concat_inputs = []
    fc_parts = []
    for i, sp in enumerate(seg_paths):
        concat_inputs += ["-i", str(sp)]
        fc_parts.append(f"[{i}:v][{i}:a]")
    fc = "".join(fc_parts) + f"concat=n={len(seg_paths)}:v=1:a=1[v][a];[a]afade=t=in:st=0:d=0.15,afade=t=out:st=11.4:d=0.6[af]"
    run_ffmpeg([
        "ffmpeg", "-y", *concat_inputs,
        "-filter_complex", fc,
        "-map", "[v]", "-map", "[af]",
        *vcodec,
        "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart",
        str(gameplay12),
    ])

    # Vídeo final 16:9 (14.5s)
    out16 = OUT / "01-lancamento-16x9.mp4"
    run_ffmpeg([
        "ffmpeg", "-y", "-i", str(gameplay12), "-i", str(end16_mp4),
        "-filter_complex", "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]",
        "-map", "[v]", "-map", "[a]",
        *vcodec, "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
        str(out16),
    ])

    # Vídeo 9:16 (1080x1920): fundo borrado do próprio gameplay + gameplay 16:9 nítido no centro + overlay editorial!
    vert12 = tmp / "vert12.mp4"
    fc_vert = (
        "[0:v]split=2[bg][fg];"
        "[bg]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=24:4,eq=brightness=-0.18[bgb];"
        "[fg]scale=1040:-2[fgs];"
        "[bgb][fgs]overlay=(W-w)/2:(H-h)/2-20[comp];"
        "[comp][1:v]overlay=0:0,fps=30,setsar=1,format=yuv420p[vout]"
    )
    run_ffmpeg([
        "ffmpeg", "-y", "-i", str(gameplay12), "-i", str(ov9),
        "-filter_complex", fc_vert,
        "-map", "[vout]", "-map", "0:a",
        *vcodec,
        "-c:a", "aac", "-b:a", "128k",
        str(vert12),
    ])

    end9_mp4 = tmp / "end9.mp4"
    run_ffmpeg([
        "ffmpeg", "-y", "-loop", "1", "-t", "2.5", "-i", str(end9),
        "-f", "lavfi", "-t", "2.5", "-i", "anullsrc=r=44100:cl=stereo",
        "-vf", "fps=30,setsar=1,format=yuv420p",
        *vcodec,
        "-c:a", "aac", "-b:a", "128k", "-shortest",
        str(end9_mp4),
    ])

    out9 = OUT / "02-lancamento-9x16.mp4"
    run_ffmpeg([
        "ffmpeg", "-y", "-i", str(vert12), "-i", str(end9_mp4),
        "-filter_complex", "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]",
        "-map", "[v]", "-map", "[a]",
        *vcodec, "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
        str(out9),
    ])


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    shutil.copy2(OG_IMG, OUT / "04-card-og-1200x630.jpg")
    make_stories(OUT)
    with tempfile.TemporaryDirectory() as td:
        build_videos(Path(td))
    print("Pacote gerado com sucesso em:", OUT)
    for f in sorted(OUT.iterdir()):
        print(f"  - {f.name:28s} {f.stat().st_size / 1024:7.1f} KB")


if __name__ == "__main__":
    main()
