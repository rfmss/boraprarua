#!/usr/bin/env python3
"""
Bot Controle Remoto no Telegram — 1 post no celular → Mastodon + Bluesky + X!
100% Python stdlib (zero pip install!).

Segurança:
  - Só responde ao TELEGRAM_ALLOWED_USER_ID configurado no .env.
  - Se TELEGRAM_ALLOWED_USER_ID estiver vazio, o comando /start informa seu ID numérico
    para você colar no .env e travar o bot exclusivamente para você.

Comandos no Telegram:
  - Qualquer texto / foto / vídeo → publica em todas as redes configuradas no .env
  - /masto <texto>  → publica apenas no Mastodon
  - /bsky <texto>   → publica apenas no Bluesky
  - /x <texto>      → publica apenas no X
  - /status         → mostra quais redes estão ativas no .env
  - /ajuda          → lista os comandos
"""
from __future__ import annotations

import json
import mimetypes
import os
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from autopost import (  # noqa: E402
    build_bsky_facets,
    encode_multipart,
    http_json,
    load_dotenv,
    oauth1_header,
)


def tg_call(token: str, method: str, payload: dict | None = None, timeout: int = 40) -> dict:
    url = f"https://api.telegram.org/bot{token}/{method}"
    return http_json(url, data=payload, headers={"User-Agent": "BoraPraRua-TGBridge/1.0"})


def tg_reply(token: str, chat_id: int, text: str) -> None:
    try:
        tg_call(token, "sendMessage", {"chat_id": chat_id, "text": text, "disable_web_page_preview": True})
    except Exception as e:
        print(f"[TG reply err] {e}", flush=True)


def tg_download_file(token: str, file_id: str, dst_dir: Path) -> Path:
    info = tg_call(token, "getFile", {"file_id": file_id})
    fpath = info["result"]["file_path"]
    url = f"https://api.telegram.org/file/bot{token}/{fpath}"
    out = dst_dir / Path(fpath).name
    req = urllib.request.Request(url, headers={"User-Agent": "BoraPraRua-TGBridge/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        out.write_bytes(r.read())
    return out


def trim_text(text: str, limit: int) -> str:
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "…"


def send_mastodon(env: dict[str, str], text: str, media_path: Path | None) -> str:
    inst = env.get("MASTODON_INSTANCE", "https://hachyderm.io").rstrip("/")
    token = env["MASTODON_TOKEN"]
    auth = {"Authorization": f"Bearer {token}", "User-Agent": "BoraPraRua-TGBridge/1.0"}
    media_ids: list[str] = []

    if media_path and media_path.exists():
        ctype = mimetypes.guess_type(str(media_path))[0] or "application/octet-stream"
        body, mtype = encode_multipart(
            {"description": trim_text(text or "Imagem publicada por Rafa Mass", 200)},
            {"file": (media_path.name, media_path.read_bytes(), ctype)},
        )
        req = urllib.request.Request(
            f"{inst}/api/v2/media",
            data=body,
            headers={**auth, "Content-Type": mtype},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=90) as r:
            mresp = json.loads(r.read().decode("utf-8"))
            mid = mresp["id"]
            status_code = r.status
        if status_code == 202:
            for _ in range(30):
                time.sleep(2)
                try:
                    chk = urllib.request.Request(f"{inst}/api/v1/media/{mid}", headers=auth)
                    with urllib.request.urlopen(chk, timeout=15) as cr:
                        if cr.status == 200:
                            break
                except urllib.error.HTTPError:
                    pass
        media_ids.append(mid)

    payload: dict = {"status": trim_text(text, 500), "language": "pt", "visibility": "public"}
    if media_ids:
        payload["media_ids"] = media_ids
    st = http_json(f"{inst}/api/v1/statuses", payload, headers=auth)
    return st.get("url", f"{inst}/@rfmss")


def send_bluesky(env: dict[str, str], text: str, media_path: Path | None) -> str:
    handle = env["BSKY_HANDLE"]
    app_pw = env["BSKY_APP_PASSWORD"]
    pds = "https://bsky.social/xrpc"
    sess = http_json(f"{pds}/com.atproto.server.createSession", {"identifier": handle, "password": app_pw})
    did = sess["did"]
    auth = {"Authorization": f"Bearer {sess['accessJwt']}"}

    clean = trim_text(text, 300)
    rec: dict = {
        "$type": "app.bsky.feed.post",
        "text": clean,
        "facets": build_bsky_facets(clean),
        "langs": ["pt"],
        "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    }

    # Foto até 950 KB sobe direto como imagem no Bluesky
    if media_path and media_path.exists():
        ctype = mimetypes.guess_type(str(media_path))[0] or ""
        if ctype.startswith("image/") and media_path.stat().st_size <= 950_000:
            req = urllib.request.Request(
                f"{pds}/com.atproto.repo.uploadBlob",
                data=media_path.read_bytes(),
                headers={**auth, "Content-Type": ctype, "User-Agent": "BoraPraRua-TGBridge/1.0"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=30) as r:
                blob = json.loads(r.read().decode("utf-8"))["blob"]
            rec["embed"] = {
                "$type": "app.bsky.embed.images",
                "images": [{"alt": trim_text(clean or "Post de Rafa Mass", 200), "image": blob}],
            }

    res = http_json(
        f"{pds}/com.atproto.repo.createRecord",
        {"repo": did, "collection": "app.bsky.feed.post", "record": rec},
        headers=auth,
    )
    rkey = res["uri"].split("/")[-1]
    return f"https://bsky.app/profile/{handle}/post/{rkey}"


def send_x(env: dict[str, str], text: str) -> str:
    url = "https://api.x.com/2/tweets"
    hdr = {
        "Authorization": oauth1_header(
            "POST",
            url,
            env["X_API_KEY"],
            env["X_API_SECRET"],
            env["X_ACCESS_TOKEN"],
            env["X_ACCESS_SECRET"],
        )
    }
    res = http_json(url, {"text": trim_text(text, 280)}, headers=hdr)
    tid = res["data"]["id"]
    return f"https://x.com/xrafamass/status/{tid}"


def configured_networks(env: dict[str, str]) -> list[str]:
    nets = []
    if env.get("MASTODON_TOKEN"):
        nets.append("mastodon")
    if env.get("BSKY_HANDLE") and env.get("BSKY_APP_PASSWORD"):
        nets.append("bluesky")
    if all(env.get(k) for k in ("X_API_KEY", "X_API_SECRET", "X_ACCESS_TOKEN", "X_ACCESS_SECRET")):
        nets.append("x")
    return nets


def register_commands(token: str) -> None:
    try:
        tg_call(
            token,
            "setMyCommands",
            {
                "commands": [
                    {"command": "oi", "description": "Mostrar atalhos e comandos úteis"},
                    {"command": "status", "description": "Ver redes conectadas no .env"},
                    {"command": "masto", "description": "Publicar só no Mastodon"},
                    {"command": "bsky", "description": "Publicar só no Bluesky"},
                    {"command": "ajuda", "description": "Como usar foto, vídeo e texto"},
                ]
            },
        )
    except Exception as e:
        print(f"[TG setMyCommands err] {e}", flush=True)


def shortcuts_message(env: dict[str, str]) -> str:
    nets = configured_networks(env)
    nets_str = ", ".join(nets) if nets else "nenhuma"
    return (
        "🕹️ Oi, Rafa! Atalhos do @rafamassbot:\n\n"
        f"📡 Redes ativas: {nets_str}\n\n"
        "• Mande texto, foto ou vídeo → publica em TODAS as redes ativas\n"
        "• /masto texto → publica só no Mastodon\n"
        "• /bsky texto → publica só no Bluesky\n"
        "• /status → checar redes conectadas (não publica nada)\n"
        "• /oi ou /ajuda → ver estes atalhos de novo\n\n"
        "💡 Dica: mandar 'oi', 'olá', 'menu' ou 'teste' nunca publica nas redes."
    )


def handle_message(token: str, env: dict[str, str], msg: dict) -> None:
    chat_id = msg["chat"]["id"]
    user = msg.get("from", {})
    uid = str(user.get("id", ""))
    allowed = env.get("TELEGRAM_ALLOWED_USER_ID", "").strip()

    raw_text = (msg.get("text") or msg.get("caption") or "").strip()

    if not allowed:
        tg_reply(
            token,
            chat_id,
            f"👋 Bot online!\n\nSeu ID do Telegram é:\n{uid}\n\n"
            f"Coloque no arquivo .env:\nTELEGRAM_ALLOWED_USER_ID={uid}\n\n"
            f"E reinicie o bot para travar o uso só pra você!",
        )
        return

    if uid != allowed:
        return  # Ignora silenciosamente qualquer estranho

    low = raw_text.lower().strip("!?., ")
    if low in ("/start", "/oi", "/ajuda", "/help", "/menu", "oi", "ola", "olá", "menu", "ajuda", "teste"):
        tg_reply(token, chat_id, shortcuts_message(env))
        return

    if low == "/status":
        nets = configured_networks(env)
        tg_reply(token, chat_id, "✅ Redes ativas no .env:\n" + ("\n".join(f"• {n}" for n in nets) or "Nenhuma"))
        return

    # Define alvos pelo comando
    avail = configured_networks(env)
    targets = list(avail)
    body_text = raw_text
    for cmd, net in (("/masto", "mastodon"), ("/bsky", "bluesky"), ("/x", "x")):
        if raw_text.startswith(cmd + " ") or raw_text == cmd:
            targets = [net] if net in avail else []
            body_text = raw_text[len(cmd):].strip()
            break

    if not targets:
        tg_reply(token, chat_id, "⚠️ Rede não configurada no .env. Use /status pra ver as ativas.")
        return

    # Verifica se veio foto ou vídeo anexado
    file_id = None
    if msg.get("photo"):
        file_id = msg["photo"][-1]["file_id"]
    elif msg.get("video"):
        file_id = msg["video"]["file_id"]
    elif msg.get("document") and str(msg["document"].get("mime_type", "")).startswith(("image/", "video/")):
        file_id = msg["document"]["file_id"]

    if not body_text and not file_id:
        return

    tg_reply(token, chat_id, f"⏳ Publicando em: {', '.join(targets)}...")

    results: list[str] = []
    with tempfile.TemporaryDirectory() as td:
        media_path = None
        if file_id:
            try:
                media_path = tg_download_file(token, file_id, Path(td))
            except Exception as e:
                results.append(f"⚠️ Falha ao baixar mídia do Telegram: {e}")

        for net in targets:
            try:
                if net == "mastodon":
                    url = send_mastodon(env, body_text, media_path)
                    results.append(f"🐘 Mastodon: {url}")
                elif net == "bluesky":
                    url = send_bluesky(env, body_text, media_path)
                    results.append(f"🦋 Bluesky: {url}")
                elif net == "x":
                    url = send_x(env, body_text)
                    results.append(f"✖️ X: {url}")
            except Exception as e:
                results.append(f"❌ {net}: {e}")

    tg_reply(token, chat_id, "\n".join(results))


def main() -> None:
    env = load_dotenv(ROOT / ".env")
    token = env.get("TELEGRAM_BOT_TOKEN", "").strip()
    if not token:
        print("ERRO: Preencha TELEGRAM_BOT_TOKEN no arquivo .env primeiro.", file=sys.stderr)
        sys.exit(1)

    me = tg_call(token, "getMe")["result"]
    register_commands(token)
    print(f"✓ Bot @{me['username']} online! Redes ativas: {', '.join(configured_networks(env)) or 'nenhuma'}", flush=True)
    if not env.get("TELEGRAM_ALLOWED_USER_ID"):
        print("⚠️  TELEGRAM_ALLOWED_USER_ID vazio — mande /start pro bot no Telegram pra descobrir seu ID!", flush=True)

    offset = 0
    while True:
        try:
            # Recarrega .env a cada ciclo para pegar novas redes sem reiniciar
            env = load_dotenv(ROOT / ".env")
            upd = tg_call(token, "getUpdates", {"offset": offset, "timeout": 25}, timeout=35)
            for item in upd.get("result", []):
                offset = item["update_id"] + 1
                msg = item.get("message")
                if msg:
                    handle_message(token, env, msg)
        except KeyboardInterrupt:
            print("\nEncerrando bot.", flush=True)
            break
        except Exception as e:
            print(f"[poll err] {e}", flush=True)
            time.sleep(3)


if __name__ == "__main__":
    main()
