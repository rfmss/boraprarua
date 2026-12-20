#!/usr/bin/env python3
"""
Publicador Unificado de Lançamento — Bora Pra Rua (#BoraPraRuaOGame)
Zero dependências externas (100% Python stdlib)!

Redes suportadas via APIs oficiais (sem bot de navegador, sem CAPTCHA):
  - mastodon  (Hachyderm / qualquer instância ActivityPub — suporta vídeo MP4 ou imagem OG + thread)
  - bluesky   (AT Protocol com App Password — card externo com thumbnail OG + facets + thread)
  - lemmy     (API HTTP v3 — posta em comunidades BR/PT/FGC como jogos@lemmy.eco.br)
  - x         (X API v2 com OAuth 1.0a puro — thread Post 1 + Reply 1 + imagem OG opcional)

Uso seguro (SEMPRE roda em --dry-run por padrão até você passar --publish!):
  python3 tools/autopost.py --target all
  python3 tools/autopost.py --target mastodon --publish
  python3 tools/autopost.py --target bluesky --publish
  python3 tools/autopost.py --target lemmy --community jogos@lemmy.eco.br --publish
  python3 tools/autopost.py --target x --publish
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LAUNCH_DIR = ROOT / "media" / "lancamento-20-12"
OG_IMG = ROOT / "assets" / "og-bora-pra-rua.jpg"
VIDEO_16X9 = LAUNCH_DIR / "01-lancamento-16x9.mp4"

# ==================== TEXTOS OFICIAIS DE LANÇAMENTO (v0.58.8) ====================

MASTODON_POST_1 = """Presente de fim de ano da oficina: deixei uma ficha grátis na máquina. 🕹️✨

Tá no ar BORA PRA RUA — fliperama arcade 2D brasileiro em estilo HQ, grátis, sem anúncios e 100% offline (celular, PC, Bluetooth, PWA e APK).

• 8 lutadores + Mary Tag-In
• Modo Torre (8 andares + Chefão Quântico PB ⚡)
• 7 cenários vivos (do Brasil até Cascais!)
• Combos aéreos e finais EXPLODE!

👉 https://boraprarua.games

#BoraPraRuaOGame #JogoBrasileiro #Fliperama #IndieDev #CreativeTech #GameDevBR"""

MASTODON_REPLY_1 = """Sobre o projeto: 10 anos dirigindo projetos digitais, hoje construindo jogos e ferramentas abertas na web (HTML5 Canvas + Vanilla JS 60Hz + PWA offline + APK compilado no GitHub Actions com SHA-256).

Tem capinha comemorativa de grafite de Natal ativa agora (e todas as 26 capitais do Brasil + DF agendadas pra 2027!). Achou bug ou quer sugerir lutador? Usa a OFICINA DO BETA dentro do próprio jogo.

Portfólio e outros projetos: https://rafa.pro.br
#BoraPraRuaOGame #WebGames #OpenWeb"""

BSKY_POST_1 = """Presente de fim de ano da oficina: deixei uma ficha grátis na máquina pra vocês. 🕹️✨

Tá no ar BORA PRA RUA — fliperama arcade 2D brasileiro em estilo HQ, grátis, sem anúncios e 100% offline.

8 lutadores • 7 cenários • Modo Torre • PWA & APK.

👉 https://boraprarua.games
#BoraPraRuaOGame"""

BSKY_REPLY_1 = """Roda no celular (em pé ou deitado), PC e controle Bluetooth — instala offline (ícone "Bora") ou baixa o APK Android verificável no GitHub.

Tem capinha de grafite de Natal ativa agora e as 27 capitais do Brasil agendadas pra 2027! Ideias e bugs direto na OFICINA DO BETA no jogo. 🥊 #BoraPraRuaOGame"""

X_POST_1 = """Presente de fim de ano da oficina: deixei uma ficha grátis na máquina pra vocês. 🕹️✨

Tá no ar BORA PRA RUA — fliperama arcade 2D brasileiro com estética de HQ, gratuito, sem anúncios e 100% offline (celular, PC, controle Bluetooth e APK Android).

• 8 lutadores (64 a 128 poses + viradas ao vivo) + Mary Tag-In
• Modo Torre (8 andares, fase bônus e Chefão Quântico PB ⚡)
• 7 cenários vivos (do Brasil até Cascais!)
• Combos aéreos, QUEBRA TUDO!! e finais EXPLODE!

Jogue agora direto no navegador:
👉 https://boraprarua.games
#BoraPraRuaOGame"""

X_REPLY_1 = """Roda 100% offline: instala como app pelo navegador (PWA — ícone "Bora") ou baixa o APK Android direto (com código aberto, SHA-256 e VirusTotal no GitHub pra quem quiser conferir).

Tem capinha de grafite de Natal ativa agora (e as 27 capitais do Brasil agendadas pra 2027!). Achou bug ou quer sugerir lutador? Usa a OFICINA DO BETA dentro do próprio jogo!

Quer fortalecer o domínio e a hospedagem? Apoio voluntário PIX R$ 13 (rafamass@proton.me) com prestação de contas aberta aqui. 🥊 #BoraPraRuaOGame"""

LEMMY_TITLE_PT = "Lancei BORA PRA RUA — fliperama arcade 2D brasileiro grátis no navegador (8 lutadores, 7 cenários, Modo Torre, 60fps + PWA/APK offline)"
LEMMY_BODY_PT = """Oi pessoal! Queria compartilhar o lançamento do **Bora Pra Rua** (`#BoraPraRuaOGame`), um fliperama arcade 2D independente que desenvolvi em **HTML5 Canvas + Vanilla JS** (sem frameworks, loop 60Hz Zero-GC) + Web Audio API espacial.

*(Transparência de criação: fui diretor de arte por 10 anos e hoje construo jogos e ferramentas próprias usando IA como parceira de execução — todo o conceito, direção de arte, mecânica e código foram dirigidos e montados na oficina.)*

O que já tá jogável hoje (**100% gratuito, sem anúncios e sem cadastro**):
- **8 lutadores jogáveis** (64 a 128 poses com viradas visuais ao vivo) + Mary Tag-In
- **Modo Torre de 8 andares** (Conquista Melhor de 3 ou Torre Rápida) + Fase Bônus + Chefão Quântico PB
- **7 cenários vivos:** Rua Brasileira, Av. Paulista, Brasília, Praia do Nordeste, Cascais, Cabana na Floresta e Arena Quântica PB
- Funciona no PC, celular (em pé ou deitado com Editor Livre de HUD), controle Bluetooth com vibração, PWA offline e APK Android compilado no GitHub Actions (SHA-256 + VirusTotal)

Quem quiser testar e mandar bugs ou sugestões de próximos lutadores/cenários pra 2027, tem uma aba **OFICINA DO BETA** dentro do próprio jogo:
https://boraprarua.games"""

LEMMY_TITLE_EN = "I launched BORA PRA RUA — a free Brazilian 2D arcade fighting game running at 60fps in the browser (8 fighters, Tower Mode, Bluetooth gamepad, PWA/APK offline)"
LEMMY_BODY_EN = """Hey folks! Sharing the launch of **Bora Pra Rua** (`#BoraPraRuaOGame`), a free Brazilian 2D arcade fighting game built with **HTML5 Canvas + Vanilla JS** (zero frameworks, 60Hz Zero-GC loop) and spatial Web Audio API.

*(Transparency note: 10 years as an art director, now building independent web games and tools with AI as an execution partner — concept, art direction, mechanics and polish directed end-to-end.)*

What's playable right now (**100% free, no ads, no login**):
- **8 playable fighters** (64–128 comic-style poses with mid-match visual reveals) + Tag-In
- **8-floor Tower Mode** + Bonus Stage + Quantum Boss Stage
- **7 animated stages** (São Paulo, Brasília, Northeast Brazil, Cascais, Quantum Lab, etc.)
- Works on desktop, mobile (portrait & landscape with free HUD editor), Bluetooth controllers with rumble, offline PWA, and verifiable Android APK built via GitHub Actions

Play directly in your browser (feedback & bug reports built right into the game):
https://boraprarua.games"""


# ==================== UTILITÁRIOS HTTP / .ENV ====================

def load_dotenv(path: Path) -> dict[str, str]:
    env = dict(os.environ)
    if path.exists():
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and v:
                env[k] = v
    return env


def http_json(url: str, data: dict | None = None, headers: dict | None = None, method: str | None = None) -> dict:
    hdrs = {"User-Agent": "BoraPraRua-Autopost/1.0"}
    if headers:
        hdrs.update(headers)
    body = None
    if data is not None:
        body = json.dumps(data).encode("utf-8")
        hdrs.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=body, headers=hdrs, method=method or ("POST" if body else "GET"))
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            raw = resp.read().decode("utf-8", "ignore")
            return json.loads(raw) if raw.strip() else {}
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", "ignore")
        raise RuntimeError(f"HTTP {e.code} em {url}: {err_body[:500]}") from e


def encode_multipart(fields: dict[str, str], files: dict[str, tuple[str, bytes, str]]) -> tuple[bytes, str]:
    boundary = f"----BprBoundary{secrets.token_hex(12)}"
    parts: list[bytes] = []
    for k, v in fields.items():
        parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8"))
    for k, (fname, fbytes, ctype) in files.items():
        header = (
            f"--{boundary}\r\n"
            f"Content-Disposition: form-data; name=\"{k}\"; filename=\"{fname}\"\r\n"
            f"Content-Type: {ctype}\r\n\r\n"
        ).encode("utf-8")
        parts.append(header + fbytes + b"\r\n")
    parts.append(f"--{boundary}--\r\n".encode("utf-8"))
    return b"".join(parts), f"multipart/form-data; boundary={boundary}"


# ==================== 1. MASTODON ====================

def post_mastodon(env: dict[str, str], publish: bool, use_video: bool) -> None:
    inst = env.get("MASTODON_INSTANCE", "https://hachyderm.io").rstrip("/")
    token = env.get("MASTODON_TOKEN", "")
    media_path = VIDEO_16X9 if (use_video and VIDEO_16X9.exists()) else OG_IMG

    print("\n================ MASTODON ================")
    print(f"Instância: {inst}")
    print(f"Mídia:     {media_path.name} ({media_path.stat().st_size / 1024:.1f} KB)")
    print(f"Post 1 ({len(MASTODON_POST_1)}/500 chars):\n{MASTODON_POST_1}\n")
    print(f"Reply 1 ({len(MASTODON_REPLY_1)}/500 chars):\n{MASTODON_REPLY_1}\n")

    if not publish:
        print("[DRY-RUN] Nada enviado. Use --publish para publicar no Mastodon.")
        return
    if not token:
        raise RuntimeError("Faltando MASTODON_TOKEN no .env")

    auth = {"Authorization": f"Bearer {token}", "User-Agent": "BoraPraRua-Autopost/1.0"}
    ctype = mimetypes.guess_type(str(media_path))[0] or "application/octet-stream"
    body, mtype = encode_multipart(
        {"description": "Clipe e arte oficial de Bora Pra Rua — fliperama arcade 2D brasileiro jogável em boraprarua.games"},
        {"file": (media_path.name, media_path.read_bytes(), ctype)},
    )
    req = urllib.request.Request(f"{inst}/api/v2/media", data=body, headers={**auth, "Content-Type": mtype}, method="POST")
    with urllib.request.urlopen(req, timeout=90) as r:
        media_resp = json.loads(r.read().decode("utf-8"))
        media_id = media_resp["id"]
        http_status = r.status

    # Se retornou 202 (vídeo processando), aguarda ficar pronto
    if http_status == 202:
        print("Aguardando processamento do vídeo no Mastodon...")
        for _ in range(30):
            time.sleep(2)
            try:
                chk = urllib.request.Request(f"{inst}/api/v1/media/{media_id}", headers=auth)
                with urllib.request.urlopen(chk, timeout=15) as cr:
                    if cr.status == 200:
                        break
            except urllib.error.HTTPError:
                pass

    st1 = http_json(
        f"{inst}/api/v1/statuses",
        {"status": MASTODON_POST_1, "media_ids": [media_id], "language": "pt", "visibility": "public"},
        headers=auth,
    )
    print(f"✓ Mastodon Post 1 publicado: {st1.get('url')}")
    time.sleep(1.5)
    st2 = http_json(
        f"{inst}/api/v1/statuses",
        {"status": MASTODON_REPLY_1, "in_reply_to_id": st1["id"], "language": "pt", "visibility": "public"},
        headers=auth,
    )
    print(f"✓ Mastodon Reply 1 publicado: {st2.get('url')}")


# ==================== 2. BLUESKY (AT PROTOCOL) ====================

def build_bsky_facets(text: str) -> list[dict]:
    facets = []
    btext = text.encode("utf-8")
    # Links https://...
    for m in re.finditer(rb"https?://[^\s]+", btext):
        uri = m.group(0).decode("utf-8").rstrip(".,!?)")
        facets.append({
            "index": {"byteStart": m.start(), "byteEnd": m.start() + len(uri.encode("utf-8"))},
            "features": [{"$type": "app.bsky.richtext.facet#link", "uri": uri}],
        })
    # Hashtags #...
    for m in re.finditer(rb"(?<!\S)#([A-Za-z0-9_]+)", btext):
        facets.append({
            "index": {"byteStart": m.start(), "byteEnd": m.end()},
            "features": [{"$type": "app.bsky.richtext.facet#tag", "tag": m.group(1).decode("utf-8")}],
        })
    return facets


def post_bluesky(env: dict[str, str], publish: bool) -> None:
    handle = env.get("BSKY_HANDLE", "rafamass.bsky.social")
    app_pw = env.get("BSKY_APP_PASSWORD", "")

    print("\n================ BLUESKY ================")
    print(f"Handle:  @{handle}")
    print(f"Card OG: {OG_IMG.name} ({OG_IMG.stat().st_size / 1024:.1f} KB)")
    print(f"Post 1 ({len(BSKY_POST_1)}/300 chars):\n{BSKY_POST_1}\n")
    print(f"Reply 1 ({len(BSKY_REPLY_1)}/300 chars):\n{BSKY_REPLY_1}\n")

    if not publish:
        print("[DRY-RUN] Nada enviado. Use --publish para publicar no Bluesky.")
        return
    if not app_pw:
        raise RuntimeError("Faltando BSKY_APP_PASSWORD no .env")

    pds = "https://bsky.social/xrpc"
    sess = http_json(f"{pds}/com.atproto.server.createSession", {"identifier": handle, "password": app_pw})
    did = sess["did"]
    jwt = sess["accessJwt"]
    auth = {"Authorization": f"Bearer {jwt}"}

    # Sobe thumbnail OG como blob pro card clicável do link
    req = urllib.request.Request(
        f"{pds}/com.atproto.repo.uploadBlob",
        data=OG_IMG.read_bytes(),
        headers={**auth, "Content-Type": "image/jpeg", "User-Agent": "BoraPraRua-Autopost/1.0"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        blob = json.loads(r.read().decode("utf-8"))["blob"]

    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    rec1 = {
        "$type": "app.bsky.feed.post",
        "text": BSKY_POST_1,
        "facets": build_bsky_facets(BSKY_POST_1),
        "langs": ["pt"],
        "createdAt": now,
        "embed": {
            "$type": "app.bsky.embed.external",
            "external": {
                "uri": "https://boraprarua.games/",
                "title": "Bora Pra Rua — Fliperama Arcade 2D Brasileiro",
                "description": "8 lutadores, 7 cenários vivos, Modo Torre e combos aéreos — grátis no navegador, PWA offline e APK Android.",
                "thumb": blob,
            },
        },
    }
    p1 = http_json(
        f"{pds}/com.atproto.repo.createRecord",
        {"repo": did, "collection": "app.bsky.feed.post", "record": rec1},
        headers=auth,
    )
    rkey1 = p1["uri"].split("/")[-1]
    print(f"✓ Bluesky Post 1 publicado: https://bsky.app/profile/{handle}/post/{rkey1}")

    time.sleep(1.5)
    now2 = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    rec2 = {
        "$type": "app.bsky.feed.post",
        "text": BSKY_REPLY_1,
        "facets": build_bsky_facets(BSKY_REPLY_1),
        "langs": ["pt"],
        "createdAt": now2,
        "reply": {
            "root": {"uri": p1["uri"], "cid": p1["cid"]},
            "parent": {"uri": p1["uri"], "cid": p1["cid"]},
        },
    }
    p2 = http_json(
        f"{pds}/com.atproto.repo.createRecord",
        {"repo": did, "collection": "app.bsky.feed.post", "record": rec2},
        headers=auth,
    )
    rkey2 = p2["uri"].split("/")[-1]
    print(f"✓ Bluesky Reply 1 publicado: https://bsky.app/profile/{handle}/post/{rkey2}")


# ==================== 3. LEMMY ====================

def post_lemmy(env: dict[str, str], publish: bool, community: str, lang: str) -> None:
    inst = env.get("LEMMY_INSTANCE", "https://lemmy.world").rstrip("/")
    user = env.get("LEMMY_USERNAME", "")
    pw = env.get("LEMMY_PASSWORD", "")

    title = LEMMY_TITLE_EN if lang == "en" else LEMMY_TITLE_PT
    body = LEMMY_BODY_EN if lang == "en" else LEMMY_BODY_PT

    print("\n================ LEMMY ================")
    print(f"Instância:  {inst}")
    print(f"Comunidade: !{community}")
    print(f"Título:     {title}")
    print(f"URL:        https://boraprarua.games/")
    print(f"Corpo:\n{body}\n")

    if not publish:
        print("[DRY-RUN] Nada enviado. Use --publish --community jogos@lemmy.eco.br para publicar.")
        return
    if not (user and pw):
        raise RuntimeError("Faltando LEMMY_USERNAME / LEMMY_PASSWORD no .env")

    login = http_json(f"{inst}/api/v3/user/login", {"username_or_email": user, "password": pw})
    jwt = login["jwt"]
    auth = {"Authorization": f"Bearer {jwt}"}

    q = urllib.parse.urlencode({"name": community})
    comm = http_json(f"{inst}/api/v3/community?{q}", headers=auth)
    cid = comm["community_view"]["community"]["id"]

    resp = http_json(
        f"{inst}/api/v3/post",
        {
            "name": title,
            "community_id": cid,
            "url": "https://boraprarua.games/",
            "body": body,
        },
        headers=auth,
    )
    post_id = resp["post_view"]["post"]["id"]
    print(f"✓ Lemmy post publicado: {inst}/post/{post_id}")


# ==================== 4. X / TWITTER (OAuth 1.0a puro) ====================

def oauth1_header(method: str, url: str, ck: str, cs: str, tk: str, ts: str) -> str:
    params = {
        "oauth_consumer_key": ck,
        "oauth_nonce": secrets.token_hex(16),
        "oauth_signature_method": "HMAC-SHA1",
        "oauth_timestamp": str(int(time.time())),
        "oauth_token": tk,
        "oauth_version": "1.0",
    }
    encoded = "&".join(f"{urllib.parse.quote(k, safe='')}={urllib.parse.quote(v, safe='')}" for k, v in sorted(params.items()))
    base = "&".join([method.upper(), urllib.parse.quote(url, safe=""), urllib.parse.quote(encoded, safe="")])
    key = f"{urllib.parse.quote(cs, safe='')}&{urllib.parse.quote(ts, safe='')}"
    sig = base64.b64encode(hmac.new(key.encode("utf-8"), base.encode("utf-8"), hashlib.sha1).digest()).decode("utf-8")
    params["oauth_signature"] = sig
    return "OAuth " + ", ".join(f'{k}="{urllib.parse.quote(v, safe="")}"' for k, v in sorted(params.items()))


def post_x(env: dict[str, str], publish: bool) -> None:
    ck = env.get("X_API_KEY", "")
    cs = env.get("X_API_SECRET", "")
    tk = env.get("X_ACCESS_TOKEN", "")
    ts = env.get("X_ACCESS_SECRET", "")

    print("\n================ X / TWITTER ================")
    print(f"Post 1 ({len(X_POST_1)} chars):\n{X_POST_1}\n")
    print(f"Reply 1 ({len(X_REPLY_1)} chars):\n{X_REPLY_1}\n")
    if len(X_POST_1) > 280:
        print("Nota: Post 1 tem >280 chars (compatível com X Premium pago; se a API limitar a 280, encurte antes).")

    if not publish:
        print("[DRY-RUN] Nada enviado. Use --publish para publicar no X.")
        return
    if not all((ck, cs, tk, ts)):
        raise RuntimeError("Faltando X_API_KEY / X_API_SECRET / X_ACCESS_TOKEN / X_ACCESS_SECRET no .env")

    url = "https://api.x.com/2/tweets"
    h1 = {"Authorization": oauth1_header("POST", url, ck, cs, tk, ts)}
    t1 = http_json(url, {"text": X_POST_1}, headers=h1)
    tid1 = t1["data"]["id"]
    print(f"✓ X Post 1 publicado: https://x.com/xrafamass/status/{tid1}")

    time.sleep(2)
    h2 = {"Authorization": oauth1_header("POST", url, ck, cs, tk, ts)}
    t2 = http_json(url, {"text": X_REPLY_1, "reply": {"in_reply_to_tweet_id": tid1}}, headers=h2)
    tid2 = t2["data"]["id"]
    print(f"✓ X Reply 1 publicado: https://x.com/xrafamass/status/{tid2}")


def main() -> None:
    ap = argparse.ArgumentParser(description="Publicador de lançamento Bora Pra Rua (#BoraPraRuaOGame)")
    ap.add_argument("--target", choices=["all", "mastodon", "bluesky", "lemmy", "x"], default="all")
    ap.add_argument("--community", default="jogos@lemmy.eco.br", help="Comunidade do Lemmy (ex: jogos@lemmy.eco.br, brasil@lemmy.eco.br, fgc@lemmy.world)")
    ap.add_argument("--lang", choices=["pt", "en"], default="pt", help="Idioma do post no Lemmy")
    ap.add_argument("--image-only", action="store_true", help="No Mastodon, usar o card OG em vez do vídeo 16:9")
    ap.add_argument("--publish", action="store_true", help="Dispara de verdade (sem esta flag, roda em modo seguro DRY-RUN)")
    args = ap.parse_args()

    env = load_dotenv(ROOT / ".env")
    targets = ["mastodon", "bluesky", "lemmy", "x"] if args.target == "all" else [args.target]

    for t in targets:
        if t == "mastodon":
            post_mastodon(env, args.publish, use_video=not args.image_only)
        elif t == "bluesky":
            post_bluesky(env, args.publish)
        elif t == "lemmy":
            post_lemmy(env, args.publish, args.community, args.lang)
        elif t == "x":
            post_x(env, args.publish)


if __name__ == "__main__":
    main()
