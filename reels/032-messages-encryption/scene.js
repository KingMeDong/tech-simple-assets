// Reel 032 — Can anyone read your messages on the way?
// Idea: a chat bubble is locked into scrambled data on your phone, crosses the company's server as noise
// (the server only "sees" scramble, its eye struck through), and only your friend's phone unlocks it; every
// message gets a new key. Payoff: you can check the lock yourself (60-digit number or QR code on both phones).
// Sources: WhatsApp privacy page, WhatsApp blog "End-to-end encryption", WhatsApp Encryption Overview
// (white paper v10, 2026-10-30). Rules = B, structure arm = steps.
// Accuracy notes for the visuals: phones, bubbles, server, keys, digits and the QR-style grid are our own
// drawings in the channel palette, not WhatsApp's design; the digits and the grid are made-up examples
// (labelled "example"), not a real security code or a scannable code. No logos, no real app UI.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);

const MSG = "See you at 8?";
const GLY = "#%@*7Q9x!$kZ3+=?/fW";
const LOCKC = C.accent, KEYC = C.accent, SAFE = C.green;

// deterministic pseudo-random numbers
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// text with a fraction k of its characters scrambled (left to right); the glyphs flicker every 0.12 s
function scram(str, k, t, seed = 0) {
  const tick = Math.floor(t / 0.12);
  let out = "";
  for (let i = 0; i < str.length; i++) {
    if (i / str.length < k) out += GLY[Math.floor(rnd(i * 7 + tick * 13 + seed) * GLY.length)];
    else out += str[i];
  }
  return out.replace(/ /g, "\u00a0");
}

// ---------- drawings ----------
// chat bubble centred at 0,0; tail on the left or right; lockK: 0 open lock, 1 closed (null = no lock)
function bubble(text, { w = 380, h = 112, fill = C.blue, color = C.ink, tail = "left", size = 46, lockK = null, stroke = null } = {}) {
  const tx = tail === "left" ? -w / 2 + 26 : w / 2 - 26, dir = tail === "left" ? -1 : 1;
  let s = `<path d="M ${tx} ${h / 2 - 8} L ${tx + dir * 30} ${h / 2 + 22} L ${tx - dir * 22} ${h / 2 - 8} Z" fill="${fill}"/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="5"` : ""}/>
    ${lbl(text, 0, size * 0.36, size, color, 1, "middle", 800)}`;
  if (lockK !== null) s += at(lock(lockK, LOCKC, 0.62), w / 2 - 6, -h / 2 - 4);
  return s;
}
// locked message: dark bubble with flickering scramble
function locked(t, { w = 380, h = 112, tail = "left", size = 46, lockK = 1, seed = 0, scr = 1 } = {}) {
  return bubble(scram(MSG, scr, t, seed), { w, h, fill: C.bg2, color: C.muted, tail, size, lockK, stroke: LOCKC });
}
function key(color = KEYC) { // ~110 wide, centred
  return `<circle cx="-32" cy="0" r="22" fill="none" stroke="${color}" stroke-width="11"/>
    <path d="M -10 0 H 52 M 36 0 V 18 M 52 0 V 14" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function eye(color = C.ink) { // ~110 wide, centred
  return `<path d="M -54 0 Q 0 -44 54 0 Q 0 44 -54 0 Z" fill="${C.bg2}" stroke="${color}" stroke-width="8" stroke-linejoin="round"/>
    <circle r="17" fill="${color}"/>`;
}
// server rack centred at 0,0 (w x h) with an optional display line of noise
function server({ w = 230, h = 210, noise = "", noiseO = 0, label = "", labelO = 1 } = {}) {
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>`;
  const uh = (h - 40) / 3;
  for (let i = 0; i < 3; i++) {
    const y = -h / 2 + 20 + i * uh;
    s += `<rect x="${-w / 2 + 20}" y="${y}" width="${w - 40}" height="${uh - 12}" rx="10" fill="${C.screen}"/>
      <circle cx="${w / 2 - 44}" cy="${y + (uh - 12) / 2}" r="7" fill="${C.green}"/><circle cx="${w / 2 - 66}" cy="${y + (uh - 12) / 2}" r="7" fill="${C.muted}"/>
      <rect x="${-w / 2 + 38}" y="${y + (uh - 12) / 2 - 4}" width="${w * 0.34}" height="8" rx="4" fill="${C.line}"/>`;
  }
  if (noiseO > 0) s += `<g opacity="${clamp(noiseO)}"><rect x="${-w / 2 - 40}" y="${-h / 2 - 88}" width="${w + 80}" height="64" rx="16" fill="${C.bg}" stroke="${C.muted}" stroke-width="4"/>
      ${lbl(noise, 0, -h / 2 - 43, 38, C.muted, 1, "middle", 800)}</g>`;
  if (label) s += lbl(label, 0, h / 2 + 46, 32, C.muted, labelO, "middle", 800);
  return s;
}
// digits on a phone screen: 6 rows x 10 = 60 digits (made-up example), typed in with k
const DIG = Array.from({ length: 60 }, (_, i) => Math.floor(rnd(i + 40) * 10)).join("");
function digitScreen(k, hl = -1) {
  let s = "";
  const n = Math.round(60 * clamp(k));
  for (let r = 0; r < 6; r++) {
    const row = DIG.slice(r * 10, r * 10 + 10).split("").map((d, i) => (r * 10 + i < n ? d : "\u00a0")).join("");
    if (r === hl) s += `<rect x="-80" y="${-100 + r * 42 - 26}" width="160" height="36" rx="8" fill="${SAFE}" opacity="0.25"/>`;
    s += `<text x="0" y="${-100 + r * 42}" text-anchor="middle" class="svgt" style="font-size:24px;font-weight:700;letter-spacing:1px" fill="${C.ink}">${row}</text>`;
  }
  return s;
}
// QR-style grid (decorative, not a real code), centred, size px
function qrGrid(size = 140, color = C.ink) {
  const n = 21, c = size / n;
  let s = `<rect x="${-size / 2 - 8}" y="${-size / 2 - 8}" width="${size + 16}" height="${size + 16}" rx="8" fill="${C.ink}"/>`;
  const finder = (cx, cy) => `<rect x="${cx}" y="${cy}" width="${7 * c}" height="${7 * c}" fill="${C.bg}"/>
    <rect x="${cx + c}" y="${cy + c}" width="${5 * c}" height="${5 * c}" fill="${C.ink}"/><rect x="${cx + 2 * c}" y="${cy + 2 * c}" width="${3 * c}" height="${3 * c}" fill="${C.bg}"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const inF = (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12);
    if (!inF && rnd(i * 31 + j * 7 + 5) > 0.52) s += `<rect x="${-size / 2 + i * c}" y="${-size / 2 + j * c}" width="${c + 0.4}" height="${c + 0.4}" fill="${C.bg}"/>`;
  }
  s += finder(-size / 2, -size / 2) + finder(size / 2 - 7 * c, -size / 2) + finder(-size / 2, size / 2 - 7 * c);
  return s;
}
function plane(color = C.accent) { // paper plane, ~120 wide
  return `<path d="M -60 6 L 62 -48 L 30 58 L 6 22 Z" fill="${color}"/><path d="M 6 22 L 62 -48 L -6 30 Z" fill="${C.bg}" opacity="0.35"/>`;
}
function person(color = C.muted) { // generic figure, ~90 high
  return `<circle cx="0" cy="-26" r="20" fill="${color}"/><path d="M -36 44 Q -36 2 0 2 Q 36 2 36 44 Z" fill="${color}"/>`;
}

// ---------- the travelling path (hook / twist / step 2) ----------
const PL = 175, PR = 905, PY = 900;
function pathLine(o = 1) {
  return `<line x1="${PL + 80}" y1="${PY}" x2="${PR - 80}" y2="${PY}" stroke="${C.line}" stroke-width="8" stroke-dasharray="18 16" stroke-linecap="round" opacity="${clamp(o)}"/>`;
}
const smallPhone = (x, glow = null, s = 0.62, content = "") => at(phone({ glow, content }), x, PY, { s });

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"),
    su = T.start("surprise"), ct = T.start("cta");

  // ---------------- Hook: a message flies between two phones; eyes along the way ----------------
  if (t < tw) {
    const an = T.word("hook", "anyone"), wy = T.word("hook", "way");
    let svg = pathLine(appear(t, 0, 0.3, ease.out));
    svg += smallPhone(PL, C.blue) + smallPhone(PR);
    svg += lbl("you", PL, PY + 170, 32, C.muted) + lbl("friend", PR, PY + 170, 32, C.muted);
    const u = ease.inOut(prog(t, 0.1, tw + 0.2));
    svg += at(bubble(MSG, { w: 330, h: 96, size: 40 }), lerp(PL + 120, 540, u), PY - 110, { s: appear(t, 0, 0.3) });
    // three peeking eyes along the way (the question: can anyone?)
    const ex = [[330, 640], [540, 580], [750, 640]];
    ex.forEach(([x, y], i) => {
      const k = appear(t, an + i * 0.18, 0.3);
      if (k > 0) svg += at(eye(C.muted) + lbl("?", 70, -26, 44, C.accent, 1, "middle", 800), x, y, { s: 0.8 * k });
    });
    const wk = appear(t, wy - 0.1, 0.35, ease.out);
    if (wk > 0) svg += `<path d="M ${PL + 80} ${PY + 50} H ${PR - 80}" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" opacity="${wk}" stroke-dasharray="${(PR - PL - 160) * wk} 2000"/>` +
      lbl("on the way", 540, PY + 98, 34, C.accent, wk);
    return { top: headline(`Can anyone read your messages ${hi("on the way?")}`, 84), svg, glow: C.blue };
  }

  // ---------------- Twist: the company in the middle; its eye is struck through ----------------
  if (t < s1) {
    const so = T.word("twist", "some"), nt = T.word("twist", "not"), co = T.word("twist", "company"), de = T.word("twist", "delivers");
    let svg = pathLine() + smallPhone(PL, C.blue) + smallPhone(PR);
    svg += lbl("you", PL, PY + 170, 32, C.muted) + lbl("friend", PR, PY + 170, 32, C.muted);
    const sk = appear(t, tw - 0.05, 0.4);
    svg += at(server({ w: 200, h: 180 }), 540, 690, { s: sk });
    const ek = appear(t, so - 0.1, 0.35);
    svg += at(eye(C.ink), 540, 540, { s: 0.9 * ek });
    if (t > nt - 0.05) svg += at(slash(70, prog(t, nt - 0.05, nt + 0.3)), 540, 540);
    svg += lbl("the company", 540, 820, 34, C.ink, appear(t, co - 0.1, 0.3, ease.out));
    // the message moves on through the middle to the friend
    const u = ease.inOut(prog(t, tw, de + 0.5));
    const x = lerp(540, 690, u);
    svg += at(bubble(MSG, { w: 330, h: 96, size: 40 }), x, PY - 2, { s: 0.9 });
    return { top: headline(`In some chats, not even ${hi("the company")}`, 84), svg, glow: C.blue };
  }

  // ---------------- Step 1: locked on your phone before it leaves; two keys ----------------
  if (t < s2) {
    const pe = T.word("s1", "personal"), lo = T.word("s1", "locked"), be = T.word("s1", "before"), le = T.word("s1", "leaves"),
      on = T.word("s1", "only"), fr = T.word("s1", "friend"), ke = T.word("s1", "key");
    let svg = at(phone({ glow: C.blue }), 250, 820, { s: 0.95 });
    svg += lbl("your phone", 250, 1060, 32, C.muted);
    const bk = appear(t, s1, 0.4);
    const scr = ease.inOut(prog(t, lo - 0.1, lo + 0.5));
    const lk = ease.out(prog(t, lo + 0.1, lo + 0.45));
    const out = ease.inOut(prog(t, be, le + 0.4)); // nudges out of the phone, already locked
    const bx = lerp(600, 700, out), by = lerp(660, 640, out);
    svg += at(scr > 0 ? locked(t, { scr, lockK: lk, seed: 1 }) : bubble(MSG, { lockK: null }), bx, by, { s: bk * 0.95 });
    svg += lbl("personal chat", bx, by - 108, 30, C.blue, appear(t, pe - 0.1, 0.3, ease.out) * (1 - prog(t, lo - 0.2, lo)));
    svg += lbl("locked", bx, by - 108, 32, LOCKC, appear(t, lo + 0.1, 0.3, ease.out));
    const ok = appear(t, be - 0.1, 0.35, ease.out);
    if (ok > 0) svg += `<path d="M 380 ${700 + 60 * (1 - out)} Q 470 760 ${bx - 200} ${by + 50}" fill="none" stroke="${LOCKC}" stroke-width="5" stroke-dasharray="10 10" opacity="${0.8 * ok}"/>` +
      lbl("before it leaves", 690, 790, 32, C.muted, ok);
    // keys: yours and your friend's
    const k1 = appear(t, on - 0.1, 0.35);
    if (k1 > 0) svg += at(key(), 250, 820, { s: 1.1 * k1 });
    const fk = appear(t, fr - 0.15, 0.4);
    if (fk > 0) svg += at(phone({}), 760, 960, { s: 0.42 * fk }) + at(key(), 900, 960, { s: 0.85 * fk }) + lbl("friend", 760, 1070, 30, C.muted, fk);
    const kg = appear(t, ke - 0.1, 0.4, ease.out);
    if (kg > 0) svg += `<circle cx="250" cy="820" r="${80 + 10 * Math.sin(t * 8)}" fill="${KEYC}" opacity="${0.18 * kg}"/><circle cx="900" cy="960" r="${66 + 8 * Math.sin(t * 8)}" fill="${KEYC}" opacity="${0.18 * kg}"/>` +
      lbl("only 2 keys", 900, 880, 30, KEYC, kg);
    return { top: pill("STEP 1", LOCKC) + headline(`Locked ${hi("on your phone")}`, 84), topO: appear(t, s1, 0.3, ease.out), svg, glow: LOCKC };
  }

  // ---------------- Step 2: through the servers as scramble; the company can't read it ----------------
  if (t < s3) {
    const tr = T.word("s2", "travels"), se = T.word("s2", "servers"), sc = T.word("s2", "scrambled"), co = T.word("s2", "company"),
      nt = T.word("s2", "not"), rd = T.word("s2", "read");
    let svg = pathLine() + smallPhone(PL, null) + smallPhone(PR);
    svg += lbl("you", PL, PY + 170, 32, C.muted) + lbl("friend", PR, PY + 170, 32, C.muted);
    const sk = appear(t, se - 0.15, 0.4);
    const noiseO = appear(t, sc - 0.1, 0.3, ease.out);
    svg += at(server({ w: 210, h: 170, noise: scram(MSG, 1, t, 9), noiseO, label: "servers", labelO: sk }), 540, 690, { s: sk });
    // the block: leaves your phone on "travels", under the server until "read", then on to your friend
    let x;
    if (t < rd) x = lerp(PL + 200, 540, ease.inOut(prog(t, tr - 0.1, se + 0.2)));
    else x = lerp(540, PR - 200, ease.inOut(prog(t, rd, s3 + 0.25)));
    svg += at(locked(t, { w: 280, h: 92, size: 36, seed: 3 }), x, PY - 2);
    // beam from the block up to the server while it is underneath
    const bm = prog(t, se - 0.1, se + 0.2) * (1 - prog(t, rd, rd + 0.3));
    if (bm > 0) svg += `<line x1="540" y1="${PY - 60}" x2="540" y2="785" stroke="${C.muted}" stroke-width="6" stroke-dasharray="8 10" opacity="${0.7 * bm}"/>`;
    svg += lbl("what it sees", 385, 570, 30, C.muted, noiseO * (1 - appear(t, co - 0.1, 0.3, ease.out)), "end");
    // the company's eye, struck through
    const ek = appear(t, co - 0.1, 0.35);
    if (ek > 0) svg += at(eye(C.ink), 860, 600, { s: 0.75 * ek }) + lbl("company", 860, 680, 28, C.muted, ek);
    if (t > nt - 0.05) svg += at(slash(60, prog(t, nt - 0.05, nt + 0.3)), 860, 600);
    const ck = appear(t, rd - 0.15, 0.35);
    if (ck > 0) svg += at(`<rect x="-120" y="-32" width="240" height="64" rx="32" fill="${C.bg2}" stroke="${C.red}" stroke-width="5"/>` + lbl("can't read it", 0, 11, 32, C.red), 220, 620, { s: ck });
    return { top: pill("STEP 2", LOCKC) + headline(`It travels ${hi("scrambled")}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: C.blue };
  }

  // ---------------- Step 3: only your friend's phone unlocks it; a new key for every message ----------------
  if (t < su) {
    const un = T.word("s3", "unlock"), ev = T.word("s3", "every"), br = T.word("s3", "brand");
    let svg = at(phone({ glow: SAFE }), 830, 800, { s: 0.95 });
    svg += lbl("friend's phone", 830, 1040, 32, C.muted);
    const op = ease.out(prog(t, un - 0.05, un + 0.35));
    const clear = ease.inOut(prog(t, un + 0.1, un + 0.7));
    const up = ease.inOut(prog(t, ev - 0.2, ev + 0.3)); // the bubble moves up to make room
    const bx = 440, by = lerp(740, 680, up);
    const k = appear(t, s3, 0.4);
    svg += at(key(SAFE), 830, 790, { s: 1.0 * appear(t, s3 + 0.3, 0.4) });
    svg += at(clear < 1 ? locked(t, { scr: 1 - clear, lockK: 1 - op, seed: 5, tail: "right" }) : bubble(MSG, { fill: SAFE, color: C.bg, tail: "right", lockK: 0 }), bx, by, { s: 0.95 * k });
    svg += lbl("unlocked", bx, by + 110, 32, SAFE, appear(t, un + 0.4, 0.3, ease.out) * (1 - up));
    // every message, its own key
    for (let i = 0; i < 4; i++) {
      const ck = appear(t, lerp(ev - 0.05, br, i / 3), 0.3);
      if (ck <= 0) continue;
      const cx = 130 + i * 160, cy = 880;
      const kc = [C.accent, C.blue, "#8B6CFF", SAFE][i];
      svg += at(`<rect x="-70" y="-40" width="140" height="80" rx="24" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
        lbl(scram("msg " + (i + 1), 0, t), -8, 12, 30, C.ink, 1, "middle", 800), cx, cy, { s: ck }) +
        at(key(kc), cx, cy + 92, { s: 0.6 * ck });
    }
    const nk = appear(t, br - 0.1, 0.35, ease.out);
    if (nk > 0) svg += lbl("new key, every message", 370, 1055, 34, C.accent, nk);
    return { top: pill("STEP 3", LOCKC) + headline(`Only ${hi("their phone", SAFE)} unlocks it`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: SAFE };
  }

  // ---------------- Surprise: check the lock yourself (60-digit number or QR code) ----------------
  if (t < ct) {
    const ch = T.word("surprise", "check"), cp = T.word("surprise", "compare"), sx = T.word("surprise", "60"),
      sn = T.word("surprise", "scan"), bo = T.word("surprise", "both"), ma = T.word("surprise", "match"),
      no = T.word("surprise", "no"), nt = T.word("surprise", "not");
    let svg = "";
    const big = 1 - prog(t, ch - 0.3, ch); // the lock pops first, then makes way for the phones
    if (big > 0) svg += at(lock(1, LOCKC, 2.2) + lbl("?", 120, -60, 90, C.ink, 1, "middle", 800), 540, 760, { s: appear(t, su - 0.05, 0.4) * big });
    const pk = appear(t, ch - 0.25, 0.45);
    if (pk > 0) {
      const dk = ease.out(prog(t, cp - 0.05, sx + 0.9));
      const qk = ease.inOut(prog(t, sn - 0.1, sn + 0.35)); // left screen switches to the QR-style grid
      const mk = appear(t, ma - 0.1, 0.4, ease.out);
      const hl = t > bo - 0.3 && t < ma ? Math.floor(((t - (bo - 0.3)) / 0.18)) % 6 : -1; // compare row by row
      const lc = `<g opacity="${1 - qk}">${digitScreen(dk, hl)}</g>` + `<g opacity="${qk}">${qrGrid(140)}</g>`;
      const scanY = -150 + ((t * 260) % 300);
      const rc = `<g opacity="${1 - qk}">${digitScreen(dk, hl)}</g>` +
        `<g opacity="${qk}"><rect x="-74" y="-150" width="148" height="300" rx="12" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="26 120"/>` +
        `<line x1="-70" y1="${scanY}" x2="70" y2="${scanY}" stroke="${SAFE}" stroke-width="6" opacity="${mk > 0 ? 0 : 1}"/>${lbl("scan", 0, 10, 34, C.ink, mk > 0 ? 0 : 1)}` +
        `${mk > 0 ? g(qrGrid(140), { s: 0.75, o: mk }) : ""}</g>`;
      const glowL = mk > 0 ? SAFE : null;
      svg += at(phone({ glow: glowL, content: lc }), 250, 790, { s: 0.95 * pk });
      svg += at(phone({ glow: glowL, content: rc }), 830, 790, { s: 0.95 * pk });
      svg += lbl("you", 250, 1035, 32, C.muted, pk) + lbl("friend", 830, 1035, 32, C.muted, pk);
      const lk = appear(t, sx - 0.1, 0.35, ease.out);
      svg += lbl("60 digits (example)", 540, 548, 34, C.accent, lk * (1 - prog(t, sn - 0.1, sn + 0.2)));
      svg += lbl("or a QR code", 540, 548, 34, C.accent, appear(t, sn + 0.35, 0.3, ease.out) * (1 - mk));
      if (mk > 0) svg += at(okBadge(prog(t, ma, ma + 0.4), 34), 250, 580, { s: mk }) + at(okBadge(prog(t, ma, ma + 0.4), 34), 830, 580, { s: mk }) +
        lbl("match", 540, 548, 40, SAFE, mk);
      // compare: an equals sign between the phones until "no one"
      const eq = appear(t, cp - 0.05, 0.3, ease.out) * (1 - prog(t, no - 0.3, no - 0.1));
      if (eq > 0) svg += lbl("=", 540, 825, 110, mk > 0 ? SAFE : C.muted, eq);
      // no one in the middle
      const mid = appear(t, no - 0.2, 0.35);
      if (mid > 0) {
        svg += at(`<circle r="62" fill="${C.bg}" stroke="${C.muted}" stroke-width="5" stroke-dasharray="10 8"/>` + g(person(C.muted), { y: 8, s: 0.9 }), 540, 790, { s: mid });
        svg += at(cross(C.red), 540, 790, { s: 2.2 * appear(t, no + 0.15, 0.3) });
        svg += lbl("no one", 540, 900, 32, C.ink, mid) + lbl("in the middle", 540, 938, 32, C.ink, mid);
      }
      const nw = appear(t, nt - 0.1, 0.35, ease.out);
      if (nw > 0) svg += at(`<rect x="-180" y="-34" width="360" height="68" rx="34" fill="${C.accent}"/>` + lbl("not even WhatsApp", 0, 12, 34, C.bg), 540, 1040, { s: nw });
    }
    return { top: headline(`Check the lock ${hi("yourself")}`, 84), svg, glow: mk_glow(t, T) };
  }

  // ---------------- CTA: send it to your group chat ----------------
  const sd = T.word("cta", "send"), gr = T.word("cta", "group");
  let svg = "";
  const bubbles = [[380, 650, "left"], [700, 770, "right"], [420, 890, "left"]];
  bubbles.forEach(([x, y, tail], i) => {
    const k = appear(t, gr - 0.3 + i * 0.12, 0.3);
    if (k > 0) svg += at(`<rect x="-150" y="-44" width="300" height="88" rx="30" fill="${i === 1 ? C.blue : C.bg2}"/>` + at(lock(1, LOCKC, 0.45), 120, -42) +
      `<rect x="-110" y="-8" width="${160 - i * 30}" height="16" rx="8" fill="${C.muted}" opacity="0.6"/>`, x, y, { s: k });
  });
  const pk = appear(t, sd - 0.1, 0.4);
  svg += at(plane(), 820, 600, { s: 1.1 * pk, r: -6 + 4 * Math.sin(t * 6) });
  return { top: headline(`Send this to your ${hi("group chat")}`, 84), svg, glow: C.accent };
}

function mk_glow(t, T) { return t > T.word("surprise", "match") - 0.1 ? SAFE : LOCKC; }

function COVER(T) {
  const t = 15.7;
  let svg = pathLine() + smallPhone(PL, C.blue) + smallPhone(PR);
  svg += lbl("you", PL, PY + 170, 32, C.muted) + lbl("friend", PR, PY + 170, 32, C.muted);
  svg += at(server({ w: 210, h: 170, noise: scram(MSG, 1, t, 9), noiseO: 1, label: "" }), 540, 720);
  svg += `<line x1="540" y1="${PY - 60}" x2="540" y2="815" stroke="${C.muted}" stroke-width="6" stroke-dasharray="8 10" opacity="0.7"/>`;
  svg += at(locked(t, { w: 300, h: 92, size: 38, seed: 3 }), 540, PY - 2);
  svg += at(eye(C.ink), 860, 640, { s: 0.75 }) + at(slash(60, 1), 860, 640);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #32", LOCKC) + headline(`Can anyone read your messages ${hi("on the way?")}`, 82),
    svg: g(svg, { y: 60 }), glow: C.blue,
  };
}
