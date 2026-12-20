#!/usr/bin/env python3
"""
Ilha de Edição Definitiva — Bora Pra Rua (#BoraPraRuaOGame)
Substitui os arquivos oficiais em media/lancamento-20-12/ (e copia pra Downloads/lancamento-bora-pra-rua/):
  - 01-lancamento-16x9.mp4 (1280x720, 30fps, ~15.5s — X, Reddit, Mastodon, YouTube)
  - 02-lancamento-9x16.mp4 (1080x1920 FULL-BLEED sem caixa borrada no meio!, 30fps, ~15.5s — Reels, TikTok, Shorts, Loops)

Recursos:
  - Abre direto no logo 3D explodindo em raios azuis (recorte limpo da abertura #98!)
  - 13 cortes frenéticos (0.90s a 1.15s) sem 1 frame parado — a pessoa só respira depois!
  - No 9:16: 100% FULL-BLEED com PAN + ZOOM + CAMERA SHAKE acompanhando cada rosto/golpe/EXPLODE!
  - Mixagem em camadas: BGM stage-quantico-boss + sons reais das gravações + ko_impact_boom na cartela final!
"""
from __future__ import annotations

import shutil
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
INBOX = ROOT / "media" / "inbox-telegram"
OUT = ROOT / "media" / "lancamento-20-12"
DL_OUT = Path.home() / "Downloads" / "lancamento-bora-pra-rua"
OG_IMG = ROOT / "assets" / "og-bora-pra-rua.jpg"
LOGO_3D = ROOT / "assets" / "logo-bora-pra-rua.webp"
BGM = ROOT / "assets" / "bgm" / "stage-quantico-boss.mp3"
BOOM_SFX = ROOT / "assets" / "sfx" / "ko_impact_boom.mp3"

FONT_DISPLAY = "/usr/share/fonts/abattis-cantarell-fonts/Cantarell-ExtraBold.otf"
FONT_BOLD = "/usr/share/fonts/abattis-cantarell-fonts/Cantarell-Bold.otf"
FONT_MONO = "/usr/share/fonts/adobe-source-code-pro-fonts/SourceCodePro-Bold.otf"

C_INK = (16, 20, 28)
C_PAPER = (246, 245, 240)
C_GOLD = (254, 213, 1)
C_RED = (218, 28, 34)
C_CYAN = (42, 180, 245)


def pick_vcodec() -> list[str]:
    out = subprocess.run(["ffmpeg", "-hide_banner", "-encoders"], capture_output=True, text=True).stdout
    if "libx264" in out:
        return ["-c:v", "libx264", "-preset", "medium", "-crf", "19"]
    return ["-c:v", "libopenh264", "-b:v", "6200k"]


def run_ff(cmd: list[str]) -> None:
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"ffmpeg error:\n{r.stderr[-1500:]}")


def draw_centered(draw: ImageDraw.ImageDraw, cx: int, y: int, txt: str, font, fill, sw: int = 0) -> None:
    bb = draw.textbbox((0, 0), txt, font=font, stroke_width=sw)
    draw.text((cx - (bb[2] - bb[0]) // 2, y), txt, font=font, fill=fill, stroke_width=sw, stroke_fill=C_INK)


def draw_pill(draw: ImageDraw.ImageDraw, cx: int, y: int, txt: str, font, bg, fg, px=30, py=11) -> None:
    bb = draw.textbbox((0, 0), txt, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    bw, bh = tw + px * 2, th + py * 2
    x0 = cx - bw // 2
    draw.rounded_rectangle((x0 + 5, y + 5, x0 + bw + 5, y + bh + 5), radius=14, fill=C_INK)
    draw.rounded_rectangle((x0, y, x0 + bw, y + bh), radius=14, fill=bg, outline=C_INK, width=4)
    draw.text((cx - tw // 2, y + py - bb[1]), txt, font=font, fill=fg)


def make_endcard_16x9(path: Path) -> None:
    W, H = 1280, 720
    art = Image.open(OG_IMG).convert("RGB")
    bg = art.resize((W, H), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(18))
    canvas = Image.alpha_composite(bg.convert("RGBA"), Image.new("RGBA", (W, H), (14, 18, 28, 120)))
    aw = 1040
    ah = round(aw * art.height / art.width)
    art_r = art.resize((aw, ah), Image.Resampling.LANCZOS)
    ax, ay = (W - aw) // 2, 20
    d = ImageDraw.Draw(canvas)
    d.rounded_rectangle((ax - 5, ay - 5, ax + aw + 5, ay + ah + 5), radius=16, fill=C_INK)
    canvas.paste(art_r, (ax, ay))
    d = ImageDraw.Draw(canvas)
    f_cta = ImageFont.truetype(FONT_DISPLAY, 34)
    f_sub = ImageFont.truetype(FONT_MONO, 21)
    draw_pill(d, W // 2, 586, "JOGUE GRÁTIS • BORAPRARUA.GAMES", f_cta, C_GOLD, C_INK, px=36, py=12)
    draw_centered(d, W // 2, 668, "#BoraPraRuaOGame  •  PC, IPHONE & ANDROID (PWA)  •  APK ANDROID", f_sub, C_PAPER)
    canvas.convert("RGB").save(path, "PNG")


def make_fullbleed_hud_9x16(path: Path, top_badge: str, bot_sub: str) -> None:
    """HUD ultraleve transparente 1080x1920 para o vídeo 9:16 FULL-BLEED (85% da tela 100% livre!)."""
    W, H = 1080, 1920
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)

    # Vinheta sutil só nas extremidades (topo e base) pra leitura sem tapar a luta
    for y in range(280):
        alpha = int(125 * (1 - y / 280) ** 1.6)
        d.line([(0, y), (W, y)], fill=(12, 15, 22, alpha))
    for i in range(360):
        y = H - 1 - i
        alpha = int(145 * (1 - i / 360) ** 1.6)
        d.line([(0, y), (W, y)], fill=(12, 15, 22, alpha))

    f_badge = ImageFont.truetype(FONT_DISPLAY, 32)
    f_sub = ImageFont.truetype(FONT_BOLD, 30)
    f_url = ImageFont.truetype(FONT_DISPLAY, 38)
    f_tag = ImageFont.truetype(FONT_MONO, 26)

    draw_pill(d, W // 2, 150, top_badge, f_badge, C_GOLD, C_INK, px=30, py=11)
    draw_centered(d, W // 2, 1500, bot_sub, f_sub, C_PAPER, sw=4)
    draw_pill(d, W // 2, 1555, "BORAPRARUA.GAMES", f_url, C_RED, C_PAPER, px=38, py=12)
    draw_centered(d, W // 2, 1650, "#BoraPraRuaOGame", f_tag, C_GOLD, sw=3)
    ov.save(path, "PNG")


def make_endcard_9x16(path: Path) -> None:
    W, H = 1080, 1920
    art = Image.open(OG_IMG).convert("RGB")
    sb = H / art.height
    bw = round(art.width * sb)
    bg = art.resize((bw, H), Image.Resampling.LANCZOS)
    bg = bg.crop(((bw - W) // 2, 0, (bw - W) // 2 + W, H)).filter(ImageFilter.GaussianBlur(22))
    canvas = Image.alpha_composite(bg.convert("RGBA"), Image.new("RGBA", (W, H), (14, 18, 28, 140)))

    d = ImageDraw.Draw(canvas)
    f_k = ImageFont.truetype(FONT_MONO, 30)
    f_big = ImageFont.truetype(FONT_DISPLAY, 68)
    f_cta = ImageFont.truetype(FONT_DISPLAY, 44)
    f_sub = ImageFont.truetype(FONT_BOLD, 31)

    draw_pill(d, W // 2, 220, "PRESENTE DE FIM DE ANO", f_k, C_GOLD, C_INK, px=28, py=10)
    draw_centered(d, W // 2, 315, "BORA PRA RUA", f_big, C_PAPER, sw=6)

    aw = 980
    ah = round(aw * art.height / art.width)
    art_r = art.resize((aw, ah), Image.Resampling.LANCZOS)
    ax, ay = (W - aw) // 2, 465
    d.rounded_rectangle((ax - 6, ay - 6, ax + aw + 6, ay + ah + 6), radius=16, fill=C_INK)
    canvas.paste(art_r, (ax, ay))

    d = ImageDraw.Draw(canvas)
    draw_centered(d, W // 2, 1050, "8 LUTADORES  •  7 CENÁRIOS  •  MODO TORRE", f_sub, C_PAPER, sw=4)
    draw_centered(d, W // 2, 1106, "PC, IPHONE, ANDROID (PWA)  •  APK ANDROID", f_sub, C_CYAN, sw=4)
    draw_pill(d, W // 2, 1205, "BORAPRARUA.GAMES", f_cta, C_GOLD, C_INK, px=46, py=18)
    draw_centered(d, W // 2, 1338, "#BoraPraRuaOGame   •   @xrafamass", f_k, C_PAPER, sw=3)
    canvas.convert("RGB").save(path, "PNG")


def build_shot_16x9(
    src: Path,
    ss: float,
    dur: float,
    dst: Path,
    vcodec: list[str],
    mode: str,
    flash: bool,
    cx_frac: float,
    cy_frac: float,
    pre_crop: str | None = None,
) -> None:
    if mode == "punch_in":
        z_expr = f"1.04+0.25*min(1\\,t/{dur:.2f})"
        sh_x, sh_y = "0", "0"
    elif mode == "snap_out":
        z_expr = f"1.32-0.25*min(1\\,t/{dur:.2f})"
        sh_x = "if(lt(t\\,0.20)\\,15*sin(t*98)\\,0)"
        sh_y = "if(lt(t\\,0.20)\\,10*cos(t*118)\\,0)"
    else:
        z_expr = f"1.16+0.22*min(1\\,t/{dur:.2f})"
        sh_x = "if(lt(t\\,0.16)\\,10*sin(t*105)\\,0)"
        sh_y = "if(lt(t\\,0.16)\\,8*cos(t*120)\\,0)"

    sw = f"trunc(1280*({z_expr})/2)*2"
    sh = f"trunc(720*({z_expr})/2)*2"
    cx = f"max(0\\,min(iw-1280\\,trunc(iw*{cx_frac:.2f}-640+({sh_x}))))"
    cy = f"max(0\\,min(ih-720\\,trunc(ih*{cy_frac:.2f}-360+({sh_y}))))"

    vf = ["fps=30"]
    if pre_crop:
        vf.append(pre_crop)
    vf += [
        f"scale=w='{sw}':h='{sh}':eval=frame:flags=bilinear",
        f"crop=1280:720:x='{cx}':y='{cy}'",
        "eq=contrast=1.07:saturation=1.15",
    ]
    if flash:
        vf.append("eq=brightness='if(lt(t\\,0.065)\\,0.48*(1-t/0.065)\\,0)'")
    vf.append("setsar=1,format=yuv420p")

    run_ff([
        "ffmpeg", "-y", "-ss", f"{ss:.2f}", "-t", f"{dur:.2f}", "-i", str(src),
        "-vf", ",".join(vf),
        "-af", "aresample=44100,aformat=channel_layouts=stereo,volume=0.85",
        *vcodec, "-c:a", "aac", "-b:a", "128k",
        str(dst),
    ])


def build_shot_9x16_fullbleed(
    src: Path,
    ss: float,
    dur: float,
    dst: Path,
    vcodec: list[str],
    mode: str,
    flash: bool,
    pan_x0: float,
    pan_x1: float,
    cy_frac: float = 0.50,
    pre_crop: str | None = None,
) -> None:
    """
    100% FULL-BLEED 1080x1920!
    Escala a altura pra 1920*zoom (ex: 1960..2240px) mantendo a proporção 16:9 (largura ~3480..3980px),
    e faz PAN + ZOOM + SHAKE acompanhando a ação exata de pan_x0 → pan_x1 sem nenhuma tarja borrada!
    """
    if mode == "punch_in":
        z_expr = f"1.02+0.16*min(1\\,t/{dur:.2f})"
        sh_x, sh_y = "0", "0"
    elif mode == "snap_out":
        z_expr = f"1.22-0.18*min(1\\,t/{dur:.2f})"
        sh_x = "if(lt(t\\,0.20)\\,18*sin(t*98)\\,0)"
        sh_y = "if(lt(t\\,0.20)\\,14*cos(t*118)\\,0)"
    else:
        z_expr = f"1.06+0.14*min(1\\,t/{dur:.2f})"
        sh_x = "if(lt(t\\,0.16)\\,12*sin(t*105)\\,0)"
        sh_y = "if(lt(t\\,0.16)\\,9*cos(t*120)\\,0)"

    # Mantém 16:9 exato com altura >= 1920*z (largura = trunc(1920*16/9*z/2)*2 = trunc(3414*z/2)*2)
    sw = f"trunc(3414*({z_expr})/2)*2"
    sh = f"trunc(1920*({z_expr})/2)*2"
    px_expr = f"({pan_x0:.3f}+({pan_x1 - pan_x0:.3f})*min(1\\,t/{dur:.2f}))"
    cx = f"max(0\\,min(iw-1080\\,trunc(iw*{px_expr}-540+({sh_x}))))"
    cy = f"max(0\\,min(ih-1920\\,trunc(ih*{cy_frac:.2f}-960+({sh_y}))))"

    vf = ["fps=30"]
    if pre_crop:
        vf.append(pre_crop)
    vf += [
        f"scale=w='{sw}':h='{sh}':eval=frame:flags=bilinear",
        f"crop=1080:1920:x='{cx}':y='{cy}'",
        "eq=contrast=1.07:saturation=1.16",
    ]
    if flash:
        vf.append("eq=brightness='if(lt(t\\,0.065)\\,0.48*(1-t/0.065)\\,0)'")
    vf.append("setsar=1,format=yuv420p")

    run_ff([
        "ffmpeg", "-y", "-ss", f"{ss:.2f}", "-t", f"{dur:.2f}", "-i", str(src),
        "-vf", ",".join(vf),
        "-an", *vcodec,
        str(dst),
    ])


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    DL_OUT.mkdir(parents=True, exist_ok=True)
    vcodec = pick_vcodec()

    # #98 tem a área de jogo 16:9 no meio de 576x1280: recorte limpo 576x324 em y=478!
    CROP_98 = "crop=576:324:0:478"

    # Roteiro definitivo (13 cortes eletrizantes = 13.05s + 2.55s cartela final = 15.60s!)
    # (arquivo, ss, dur, mode, flash, cx16, cy16, pan9_x0, pan9_x1, cy9, pre_crop)
    shots = [
        ("9422598_tg_9422598.mp4", 6.15, 1.00, "punch_in",    False, 0.50, 0.50, 0.50, 0.50, 0.50, CROP_98),  # Logo 3D raios elétricos!
        ("9422605_tg_9422605.mp4", 0.95, 0.95, "snap_out",    True,  0.48, 0.52, 0.42, 0.52, 0.52, None),     # Cut-in ARMA SECRETA!!
        ("9422605_tg_9422605.mp4", 3.35, 0.95, "tight_punch", True,  0.55, 0.50, 0.50, 0.62, 0.50, None),     # PILILIM!! + raios azuis
        ("9422601_tg_9422601.mp4", 11.8, 1.00, "punch_in",    True,  0.50, 0.52, 0.44, 0.56, 0.52, None),     # Cut-in NÃO NOS CALARÃO!!
        ("9422602_tg_9422602.mp4", 24.1, 1.00, "snap_out",    True,  0.50, 0.46, 0.52, 0.48, 0.45, None),     # QUEBRA TUDO!! (31 HITS)
        ("9422607_tg_9422607.mp4", 15.9, 0.95, "tight_punch", False, 0.65, 0.35, 0.55, 0.72, 0.35, None),     # Combo aéreo 16 HITS Praia NE
        ("9422609_tg_9422609.mp4", 7.15, 0.90, "snap_out",    True,  0.48, 0.50, 0.42, 0.52, 0.50, None),     # Cut-in PESSOAL, URGENTE!!
        ("9422612_tg_9422612.mp4", 18.15,1.00, "tight_punch", True,  0.45, 0.55, 0.36, 0.48, 0.55, None),     # ♥ BEIJO NEON!! ♥ (17 HITS)
        ("9422600_tg_9422600.mp4", 16.2, 1.00, "punch_in",    True,  0.52, 0.55, 0.42, 0.56, 0.55, None),     # ABRE O SIGILO!! (Cabana)
        ("9422610_tg_9422610.mp4", 14.95,0.95, "snap_out",    True,  0.50, 0.52, 0.44, 0.56, 0.52, None),     # FREE PALESTINE!! (27 HITS)
        ("9422611_tg_9422611.mp4", 26.4, 1.00, "snap_out",    True,  0.50, 0.50, 0.48, 0.52, 0.50, None),     # CENSURA NUNCA MAIS!!
        ("9422603_tg_9422603.mp4", 12.15,1.15, "snap_out",    True,  0.50, 0.50, 0.46, 0.52, 0.50, None),     # EXPLODE Selfie + Cogumelo!
        ("9422605_tg_9422605.mp4", 11.45,1.20, "punch_in",    True,  0.50, 0.55, 0.44, 0.56, 0.55, None),     # EXPLODE Jaula + LULY GANHOU!
    ]
    action_dur = sum(s[2] for s in shots)
    end_dur = 2.55
    total_dur = action_dur + end_dur

    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        end16 = tmp / "end16.png"
        end9 = tmp / "end9.png"
        hud_a = tmp / "hud_a.png"
        hud_b = tmp / "hud_b.png"
        hud_c = tmp / "hud_c.png"

        make_endcard_16x9(end16)
        make_endcard_9x16(end9)
        make_fullbleed_hud_9x16(hud_a, "FLIPERAMA BRASILEIRO GRÁTIS", "8 LUTADORES  •  7 CENÁRIOS  •  60 FPS")
        make_fullbleed_hud_9x16(hud_b, "MODO TORRE • COMBOS AÉREOS", "SEM ANÚNCIOS  •  100% OFFLINE")
        make_fullbleed_hud_9x16(hud_c, "PC • IPHONE • ANDROID", "PWA OFFLINE  •  APK ANDROID DIRETO")

        segs16: list[Path] = []
        segs9: list[Path] = []
        for idx, (fname, ss, dur, mode, flash, cx16, cy16, p0, p1, cy9, pcrop) in enumerate(shots):
            s16 = tmp / f"s16_{idx:02d}.mp4"
            s9 = tmp / f"s9_{idx:02d}.mp4"
            build_shot_16x9(INBOX / fname, ss, dur, s16, vcodec, mode, flash, cx16, cy16, pcrop)
            if idx == 0 and LOGO_3D.exists():
                # Corte 01 no 9:16: raios azuis full-bleed de #98 + logo 3D 100% legível crescendo no centro!
                run_ff([
                    "ffmpeg", "-y", "-ss", f"{ss:.2f}", "-t", f"{dur:.2f}", "-i", str(INBOX / fname),
                    "-loop", "1", "-t", f"{dur:.2f}", "-i", str(LOGO_3D),
                    "-filter_complex", (
                        f"[0:v]fps=30,{pcrop},scale=3414:1920:flags=bilinear,crop=1080:1920:1167:0,boxblur=10:2,eq=brightness=-0.06:saturation=1.25[bg];"
                        f"[1:v]fps=30,scale=w='trunc(980*(0.84+0.18*min(1\\,t/{dur:.2f}))/2)*2':h=-2:eval=frame:flags=bilinear[lg];"
                        "[bg][lg]overlay=(W-w)/2:(H-h)/2,setsar=1,format=yuv420p[vout]"
                    ),
                    "-map", "[vout]", "-an", *vcodec, "-shortest", str(s9),
                ])
            else:
                build_shot_9x16_fullbleed(INBOX / fname, ss, dur, s9, vcodec, mode, flash, p0, p1, cy9, pcrop)
            segs16.append(s16)
            segs9.append(s9)
            print(f"  ✓ Corte {idx+1:02d}/{len(shots)} 16:9 + 9:16 full-bleed ({fname[-10:]})", flush=True)

        # Concat 16:9 action (com áudio real)
        act16 = tmp / "act16.mp4"
        inp16, fc16 = [], []
        for i, sf in enumerate(segs16):
            inp16 += ["-i", str(sf)]
            fc16.append(f"[{i}:v][{i}:a]")
        run_ff([
            "ffmpeg", "-y", *inp16,
            "-filter_complex", "".join(fc16) + f"concat=n={len(segs16)}:v=1:a=1[v][a]",
            "-map", "[v]", "-map", "[a]",
            *vcodec, "-c:a", "aac", "-b:a", "160k",
            str(act16),
        ])

        # Concat 9:16 FULL-BLEED action + 3 HUDs discretos trocando no ritmo
        act9_raw = tmp / "act9_raw.mp4"
        inp9, fc9 = [], []
        for i, sf in enumerate(segs9):
            inp9 += ["-i", str(sf)]
            fc9.append(f"[{i}:v]")
        run_ff([
            "ffmpeg", "-y", *inp9,
            "-filter_complex", "".join(fc9) + f"concat=n={len(segs9)}:v=1:a=0[v]",
            "-map", "[v]",
            *vcodec, "-an",
            str(act9_raw),
        ])

        act9 = tmp / "act9.mp4"
        t1, t2 = action_dur / 3.0, 2.0 * action_dur / 3.0
        run_ff([
            "ffmpeg", "-y", "-i", str(act9_raw), "-i", str(hud_a), "-i", str(hud_b), "-i", str(hud_c),
            "-filter_complex", (
                f"[0:v][1:v]overlay=0:0:enable='lt(t,{t1:.2f})'[c1];"
                f"[c1][2:v]overlay=0:0:enable='between(t,{t1:.2f},{t2:.2f})'[c2];"
                f"[c2][3:v]overlay=0:0:enable='gte(t,{t2:.2f})',fps=30,setsar=1,format=yuv420p[vout]"
            ),
            "-map", "[vout]", *vcodec, "-an",
            str(act9),
        ])

        # Cartelas finais com zoom suave + flash
        end16_mp4 = tmp / "end16.mp4"
        run_ff([
            "ffmpeg", "-y", "-loop", "1", "-t", f"{end_dur:.2f}", "-i", str(end16),
            "-vf", (
                f"fps=30,scale=w='trunc(1280*(1.0+0.09*min(1\\,t/{end_dur:.2f}))/2)*2':"
                f"h='trunc(720*(1.0+0.09*min(1\\,t/{end_dur:.2f}))/2)*2':eval=frame:flags=bilinear,"
                "crop=1280:720:x='trunc((iw-1280)/2)':y='trunc((ih-720)/2)',"
                "eq=brightness='if(lt(t\\,0.08)\\,0.5*(1-t/0.08)\\,0)',setsar=1,format=yuv420p"
            ),
            *vcodec, "-an", str(end16_mp4),
        ])

        end9_mp4 = tmp / "end9.mp4"
        run_ff([
            "ffmpeg", "-y", "-loop", "1", "-t", f"{end_dur:.2f}", "-i", str(end9),
            "-vf", (
                f"fps=30,scale=w='trunc(1080*(1.0+0.09*min(1\\,t/{end_dur:.2f}))/2)*2':"
                f"h='trunc(1920*(1.0+0.09*min(1\\,t/{end_dur:.2f}))/2)*2':eval=frame:flags=bilinear,"
                "crop=1080:1920:x='trunc((iw-1080)/2)':y='trunc((ih-1920)/2)',"
                "eq=brightness='if(lt(t\\,0.08)\\,0.5*(1-t/0.08)\\,0)',setsar=1,format=yuv420p"
            ),
            *vcodec, "-an", str(end9_mp4),
        ])

        # Master Audio (SFX reais + BGM boss + ko_impact_boom no corte da cartela!)
        master_audio = tmp / "master.m4a"
        boom_ms = int(action_dur * 1000)
        run_ff([
            "ffmpeg", "-y",
            "-i", str(act16),
            "-ss", "14.0", "-t", f"{total_dur:.2f}", "-i", str(BGM),
            "-i", str(BOOM_SFX),
            "-filter_complex", (
                f"[0:a]aresample=44100,aformat=channel_layouts=stereo,apad=whole_dur={total_dur:.2f},volume=0.72[sfx];"
                f"[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.70,afade=t=in:st=0:d=0.10,afade=t=out:st={total_dur-0.70:.2f}:d=0.70[bgm];"
                f"[2:a]aresample=44100,aformat=channel_layouts=stereo,adelay={boom_ms}|{boom_ms},volume=1.18[boom];"
                "[sfx][bgm][boom]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[aout]"
            ),
            "-map", "[aout]", "-c:a", "aac", "-b:a", "160k", "-t", f"{total_dur:.2f}",
            str(master_audio),
        ])

        # Substitui os arquivos OFICIAIS 01-lancamento-16x9.mp4 e 02-lancamento-9x16.mp4!
        out16 = OUT / "01-lancamento-16x9.mp4"
        run_ff([
            "ffmpeg", "-y", "-i", str(act16), "-i", str(end16_mp4), "-i", str(master_audio),
            "-filter_complex", "[0:v][1:v]concat=n=2:v=1:a=0[vout]",
            "-map", "[vout]", "-map", "2:a",
            *vcodec, "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", "-shortest",
            str(out16),
        ])

        out9 = OUT / "02-lancamento-9x16.mp4"
        run_ff([
            "ffmpeg", "-y", "-i", str(act9), "-i", str(end9_mp4), "-i", str(master_audio),
            "-filter_complex", "[0:v][1:v]concat=n=2:v=1:a=0[vout]",
            "-map", "[vout]", "-map", "2:a",
            *vcodec, "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", "-shortest",
            str(out9),
        ])

        # Remove versões intermediárias antigas e sincroniza Downloads/lancamento-bora-pra-rua/
        for old_name in ("trailer-16x9-frenetico.mp4", "trailer-9x16-frenetico.mp4"):
            (OUT / old_name).unlink(missing_ok=True)
            (DL_OUT / old_name).unlink(missing_ok=True)
        shutil.copy2(out16, DL_OUT / out16.name)
        shutil.copy2(out9, DL_OUT / out9.name)

        print(f"✓ OFICIAL 16:9 substituído: {out16.name} ({out16.stat().st_size/1024:.1f} KB)")
        print(f"✓ OFICIAL 9:16 FULL-BLEED substituído: {out9.name} ({out9.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    main()
