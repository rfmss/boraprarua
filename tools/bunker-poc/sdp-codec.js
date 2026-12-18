// Bora Pra Rua — Bunker PoC SDP Codec (DataChannel-only -> Binary -> Base45 RFC 9285)
// Comprime um SDP WebRTC de ~2.000 bytes para ~62–87 bytes binarios (~100–135 chars Base45 = QR Versao 5–6).

const BASE45_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
const BASE45_MAP = new Int8Array(128).fill(-1);
for (let i = 0; i < BASE45_ALPHABET.length; i++) {
  BASE45_MAP[BASE45_ALPHABET.charCodeAt(i)] = i;
}

export function encodeBase45(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i += 2) {
    if (i + 1 < bytes.length) {
      const x = (bytes[i] << 8) | bytes[i + 1];
      const e = Math.floor(x / 2025);
      const rem = x % 2025;
      const d = Math.floor(rem / 45);
      const c = rem % 45;
      out += BASE45_ALPHABET[c] + BASE45_ALPHABET[d] + BASE45_ALPHABET[e];
    } else {
      const x = bytes[i];
      const d = Math.floor(x / 45);
      const c = x % 45;
      out += BASE45_ALPHABET[c] + BASE45_ALPHABET[d];
    }
  }
  return out;
}

export function decodeBase45(str) {
  const clean = String(str || '').trim().toUpperCase();
  const out = [];
  for (let i = 0; i < clean.length; i += 3) {
    const rem = clean.length - i;
    if (rem === 1) throw new Error('Base45 invalido (comprimento)');
    const c = BASE45_MAP[clean.charCodeAt(i)];
    const d = BASE45_MAP[clean.charCodeAt(i + 1)];
    if (c < 0 || d < 0) throw new Error('Caractere invalido no Base45');
    if (rem >= 3) {
      const e = BASE45_MAP[clean.charCodeAt(i + 2)];
      if (e < 0) throw new Error('Caractere invalido no Base45');
      const x = c + d * 45 + e * 2025;
      if (x > 65535) throw new Error('Overflow Base45');
      out.push((x >> 8) & 0xff, x & 0xff);
    } else {
      const x = c + d * 45;
      if (x > 255) throw new Error('Overflow Base45 final');
      out.push(x & 0xff);
    }
  }
  return new Uint8Array(out);
}

function isPrivateIPv4(ip) {
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) return false;
  const p = ip.split('.').map(Number);
  if (p.some((n) => n < 0 || n > 255)) return false;
  if (p[0] === 10) return true;
  if (p[0] === 192 && p[1] === 168) return true;
  if (p[0] === 172 && p[1] >= 16 && p[1] <= 31) return true;
  if (p[0] === 169 && p[1] === 254) return true; // link-local
  return false;
}

function isAnyIPv4(ip) {
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) return false;
  const p = ip.split('.').map(Number);
  return !p.some((n) => n < 0 || n > 255);
}

function ipv4Priority(ip) {
  // Prioriza faixas tipicas de Hotspot Android/iOS (192.168.43.x, 192.168.x.x, 172.20.10.x, 10.x)
  if (ip.startsWith('192.168.')) return 100;
  if (ip.startsWith('172.20.')) return 95;
  if (ip.startsWith('172.')) return 85;
  if (ip.startsWith('10.')) return 80;
  if (ip.startsWith('169.254.')) return 40;
  if (ip === '127.0.0.1') return 10;
  return 50;
}

function parseUuidHex(host) {
  const m = host.match(/^([0-9a-fA-F]{8})-([0-9a-fA-F]{4})-([0-9a-fA-F]{4})-([0-9a-fA-F]{4})-([0-9a-fA-F]{12})\.local$/);
  if (!m) return null;
  const hex = (m[1] + m[2] + m[3] + m[4] + m[5]).toLowerCase();
  const bytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

function formatUuidLocal(bytes) {
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}.local`;
}

export function inspectSdpCandidates(sdp) {
  const lines = String(sdp || '').split(/\r?\n/);
  const ipv4 = [];
  const mdns = [];
  const ipv6 = [];
  const other = [];
  const seen = new Set();

  for (const line of lines) {
    if (!line.startsWith('a=candidate:')) continue;
    // a=candidate:<foundation> <component> <protocol> <priority> <address> <port> typ <type> ...
    const parts = line.slice('a=candidate:'.length).trim().split(/\s+/);
    if (parts.length < 8) continue;
    const proto = parts[2].toLowerCase();
    const addr = parts[4];
    const port = parseInt(parts[5], 10);
    const typ = parts[7];
    if (proto !== 'udp' || typ !== 'host' || !port || port < 1 || port > 65535) continue;
    const key = `${addr}:${port}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (isAnyIPv4(addr)) {
      ipv4.push({ addr, port, isPrivate: isPrivateIPv4(addr), prio: ipv4Priority(addr) });
    } else if (addr.endsWith('.local')) {
      mdns.push({ addr, port });
    } else if (addr.includes(':')) {
      ipv6.push({ addr, port });
    } else {
      other.push({ addr, port });
    }
  }

  ipv4.sort((a, b) => b.prio - a.prio);
  return { ipv4, mdns, ipv6, other };
}

/**
 * Compacta um RTCSessionDescriptionInit (DataChannel-only) em string Base45 super curta.
 * Formato binario v1:
 * [0]: header = (version:2=1 << 6) | (isAnswer:1 << 5) | (setup:2 << 3) | (midIsZero:1 << 2)
 *      setup: 0=actpass, 1=active, 2=passive
 * [1]: ufragLen (1B) + ufrag ASCII
 * [..]: pwdLen (1B) + pwd ASCII
 * [..]: fingerprint SHA-256 (32B binarios crus)
 * [..]: numIpv4 (1B, 0..4) -> cada um: 4B IPv4 + 2B port (BE)
 * [..]: numMdns (1B, 0..2) -> cada um: 16B UUID + 2B port (BE)
 * (se mid != "0": midLen 1B + mid ASCII)
 */
export function compactSdp(desc) {
  const sdp = desc && desc.sdp ? String(desc.sdp) : '';
  const type = desc && desc.type === 'answer' ? 'answer' : 'offer';

  const ufragM = sdp.match(/a=ice-ufrag:([^\r\n]+)/);
  const pwdM = sdp.match(/a=ice-pwd:([^\r\n]+)/);
  const fpM = sdp.match(/a=fingerprint:sha-256\s+([0-9A-Fa-f:]+)/);
  const setupM = sdp.match(/a=setup:(actpass|active|passive)/);
  const midM = sdp.match(/a=mid:([^\r\n]+)/);

  if (!ufragM || !pwdM || !fpM) {
    throw new Error('SDP incompleto (sem ufrag, pwd ou fingerprint sha-256)');
  }

  const ufrag = ufragM[1].trim();
  const pwd = pwdM[1].trim();
  const fpHex = fpM[1].replace(/:/g, '').trim();
  if (fpHex.length !== 64) throw new Error('Fingerprint SHA-256 invalido');
  const setupStr = setupM ? setupM[1] : (type === 'offer' ? 'actpass' : 'active');
  const setupCode = setupStr === 'active' ? 1 : setupStr === 'passive' ? 2 : 0;
  const mid = midM ? midM[1].trim() : '0';
  const midIsZero = mid === '0' ? 1 : 0;

  const { ipv4, mdns } = inspectSdpCandidates(sdp);

  // Seleciona ate 3 IPv4 (priorizando privados LAN/Hotspot)
  const chosenIpv4 = ipv4.slice(0, 3);
  // So inclui mDNS .local se nao houver IPv4 privado (mantem QR pequeno!), ou 1 fallback se houver espaco
  const chosenMdns = [];
  if (!chosenIpv4.some((c) => c.isPrivate)) {
    for (const m of mdns) {
      const uuid = parseUuidHex(m.addr);
      if (uuid) {
        chosenMdns.push({ uuid, port: m.port, addr: m.addr });
        if (chosenMdns.length >= 2) break;
      }
    }
  }

  const enc = new TextEncoder();
  const ufragB = enc.encode(ufrag);
  const pwdB = enc.encode(pwd);
  const midB = midIsZero ? new Uint8Array(0) : enc.encode(mid);

  const fpB = new Uint8Array(32);
  for (let i = 0; i < 32; i++) fpB[i] = parseInt(fpHex.slice(i * 2, i * 2 + 2), 16);

  const totalLen =
    1 +
    1 + ufragB.length +
    1 + pwdB.length +
    32 +
    1 + chosenIpv4.length * 6 +
    1 + chosenMdns.length * 18 +
    (midIsZero ? 0 : 1 + midB.length);

  const buf = new Uint8Array(totalLen);
  let off = 0;
  buf[off++] = (1 << 6) | ((type === 'answer' ? 1 : 0) << 5) | (setupCode << 3) | (midIsZero << 2);
  buf[off++] = ufragB.length;
  buf.set(ufragB, off); off += ufragB.length;
  buf[off++] = pwdB.length;
  buf.set(pwdB, off); off += pwdB.length;
  buf.set(fpB, off); off += 32;

  buf[off++] = chosenIpv4.length;
  for (const c of chosenIpv4) {
    const oct = c.addr.split('.').map(Number);
    buf[off++] = oct[0]; buf[off++] = oct[1]; buf[off++] = oct[2]; buf[off++] = oct[3];
    buf[off++] = (c.port >> 8) & 0xff;
    buf[off++] = c.port & 0xff;
  }

  buf[off++] = chosenMdns.length;
  for (const m of chosenMdns) {
    buf.set(m.uuid, off); off += 16;
    buf[off++] = (m.port >> 8) & 0xff;
    buf[off++] = m.port & 0xff;
  }

  if (!midIsZero) {
    buf[off++] = midB.length;
    buf.set(midB, off); off += midB.length;
  }

  const code = encodeBase45(buf);
  return {
    code,
    rawBytes: buf.length,
    base45Chars: code.length,
    type,
    ipv4: chosenIpv4,
    mdns: chosenMdns.map((m) => ({ addr: m.addr, port: m.port }))
  };
}

export function expandSdp(base45Str) {
  const buf = decodeBase45(base45Str);
  if (buf.length < 38) throw new Error('Codigo QR muito curto');

  const dec = new TextDecoder();
  let off = 0;
  const header = buf[off++];
  const ver = (header >> 6) & 0x3;
  if (ver !== 1) throw new Error(`Versao de codigo nao suportada: ${ver}`);

  const type = ((header >> 5) & 0x1) ? 'answer' : 'offer';
  const setupCode = (header >> 3) & 0x3;
  const setupStr = setupCode === 1 ? 'active' : setupCode === 2 ? 'passive' : 'actpass';
  const midIsZero = (header >> 2) & 0x1;

  const ufragLen = buf[off++];
  const ufrag = dec.decode(buf.subarray(off, off + ufragLen)); off += ufragLen;

  const pwdLen = buf[off++];
  const pwd = dec.decode(buf.subarray(off, off + pwdLen)); off += pwdLen;

  const fpBytes = buf.subarray(off, off + 32); off += 32;
  const fpStr = Array.from(fpBytes, (b) => b.toString(16).toUpperCase().padStart(2, '0')).join(':');

  const numIpv4 = buf[off++];
  const candidates = [];
  for (let i = 0; i < numIpv4; i++) {
    const ip = `${buf[off]}.${buf[off + 1]}.${buf[off + 2]}.${buf[off + 3]}`;
    const port = (buf[off + 4] << 8) | buf[off + 5];
    off += 6;
    candidates.push({ kind: 'ipv4', addr: ip, port });
  }

  const numMdns = buf[off++];
  for (let i = 0; i < numMdns; i++) {
    const uuid = buf.subarray(off, off + 16);
    const port = (buf[off + 16] << 8) | buf[off + 17];
    off += 18;
    candidates.push({ kind: 'mdns', addr: formatUuidLocal(uuid), port });
  }

  let mid = '0';
  if (!midIsZero && off < buf.length) {
    const midLen = buf[off++];
    mid = dec.decode(buf.subarray(off, off + midLen));
  }

  const lines = [
    'v=0',
    'o=- 543210987654321 2 IN IP4 127.0.0.1',
    's=-',
    't=0 0',
    `a=group:BUNDLE ${mid}`,
    'a=msid-semantic: WMS',
    'm=application 9 UDP/DTLS/SCTP webrtc-datachannel',
    'c=IN IP4 0.0.0.0',
    `a=ice-ufrag:${ufrag}`,
    `a=ice-pwd:${pwd}`,
    'a=ice-options:trickle',
    `a=fingerprint:sha-256 ${fpStr}`,
    `a=setup:${setupStr}`,
    `a=mid:${mid}`,
    'a=sctp-port:5000',
    'a=max-message-size:262144'
  ];

  let prio = 2122260223;
  candidates.forEach((c, idx) => {
    lines.push(`a=candidate:${idx + 1} 1 udp ${prio - idx * 100} ${c.addr} ${c.port} typ host generation 0`);
  });
  lines.push('a=end-of-candidates');

  return {
    type,
    sdp: lines.join('\r\n') + '\r\n',
    meta: { type, setup: setupStr, mid, candidates }
  };
}
