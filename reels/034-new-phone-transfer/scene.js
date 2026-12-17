// QR-DATA-START
const QR = {"text": "STEP 1: PAIR UP", "n": 21, "m": ["111111100010001111111", "100000101101101000001", "101110101011001011101", "101110101100101011101", "101110100010101011101", "100000100001001000001", "111111101010101111111", "000000001010000000000", "100000101001011001110", "010111011011100001111", "111101100100100001101", "110000010001101110100", "000110110001100000111", "000000001010101011010", "111111100111010001011", "100000100100010010010", "101110100111000001110", "101110100110101001100", "101110100101101110111", "100000100100101111101", "111111101010110011000"]};
// QR-DATA-END
// Reel 034 — How does your new phone copy everything from your old one?
// Idea: before anything moves, the two phones have to find each other (step 1: pair up — on iPhone with
// Bluetooth + Wi-Fi on and the phones near each other, on a Pixel the old phone scans a QR code on the new
// one), then the data moves (step 2: iCloud = use it right away, direct = both busy until done), and you
// keep both close and plugged in (step 3). Surprise last: Android -> Pixel, texts and photos come along,
// the home screen layout doesn't. Sources: Apple Support 102659 (Quick Start), Google Pixel Help 7129740.
// Our own generic phones, tiles and icons; no logos, no copies of real setup screens.
// QR above is a real code (make_qr.py) with harmless text, so the frame shows a code that actually scans.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 26, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);
const noBadge = (r = 26) => badge(g(cross(C.bg), { s: r / 34 }), C.red, r);
const PAIR = C.blue, MOVE = C.green, PWR = C.accent;
const PURPLE = "#B07CFF", YELLOW = "#FFC845";

const OX = 290, NX = 790, PY = 790; // old phone left, new phone right

// ---------- small drawings ----------
function tile(color, s = 44) { // a generic app tile, centred
  return `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * 0.26}" fill="${color}"/>
    <circle r="${s * 0.17}" fill="${C.bg}" opacity="0.35"/>`;
}
const LAYOUT = [C.accent, C.blue, C.green, PURPLE, C.red, YELLOW, C.green, C.accent, C.blue, YELLOW, PURPLE, C.red];
const cell = i => ({ x: -56 + (i % 3) * 56, y: -128 + Math.floor(i / 3) * 56 });
function homeGrid(k = 1, colors = LAYOUT, o = 1) { // up to 12 tiles in a 3 x 4 grid on the phone screen
  const n = Math.round(clamp(k) * colors.length);
  let s = "";
  for (let i = 0; i < n; i++) { const p = cell(i); s += at(tile(colors[i]), p.x, p.y); }
  return g(s, { o });
}
function emptyGrid(o = 1, color = C.muted) { // dashed outlines where tiles would be
  let s = "";
  for (let i = 0; i < 12; i++) { const p = cell(i); s += `<rect x="${p.x - 22}" y="${p.y - 22}" width="44" height="44" rx="11" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="7 6"/>`; }
  return g(s, { o });
}
function bubble(color = C.green) { // a message bubble, centred, ~80 x 56
  return `<path d="M -40 -28 H 40 A 12 12 0 0 1 52 -16 V 12 A 12 12 0 0 1 40 24 H -14 L -32 38 L -28 24 H -40 A 12 12 0 0 1 -52 12 V -16 A 12 12 0 0 1 -40 -28 Z" fill="${color}"/>
    <rect x="-36" y="-14" width="66" height="8" rx="4" fill="${C.bg}" opacity="0.45"/><rect x="-36" y="4" width="44" height="8" rx="4" fill="${C.bg}" opacity="0.45"/>`;
}
function contact(color = C.blue) {
  return `<circle r="34" fill="${color}"/><circle cy="-8" r="11" fill="${C.bg}" opacity="0.6"/><path d="M -18 20 A 18 16 0 0 1 18 20 Z" fill="${C.bg}" opacity="0.6"/>`;
}
function note(color = PURPLE) {
  return `<rect x="-34" y="-34" width="68" height="68" rx="18" fill="${color}"/>
    <path d="M -6 14 V -16 L 16 -20 V 8" fill="none" stroke="${C.bg}" stroke-width="6" stroke-linejoin="round" opacity="0.7"/>
    <circle cx="-12" cy="14" r="8" fill="${C.bg}" opacity="0.7"/><circle cx="10" cy="8" r="8" fill="${C.bg}" opacity="0.7"/>`;
}
const ITEMS = [k => g(photo(), { s: 0.55 }), () => tile(C.blue, 48), () => bubble(C.green), () => contact(C.blue), () => tile(C.accent, 48), () => note()];

// a stream of items flying from (x0,y0) to (x1,y1) along an arc; items emitted after `stop` are not drawn
function stream(t, t0, x0, y0, x1, y1, { n = 6, period = 1.3, arc = 90, stop = Infinity, s = 0.8, kinds = ITEMS, o = 1 } = {}) {
  let out = "";
  for (let i = 0; i < n; i++) {
    const ph = (t - t0) / period - i / n;
    if (ph < 0) continue;
    const te = t0 + (Math.floor(ph) + i / n) * period;
    if (te > stop) continue;
    const k = ph % 1, fade = Math.min(1, k * 6, (1 - k) * 6);
    out += at(kinds[(i + Math.floor(ph) * n) % kinds.length](), lerp(x0, x1, k), lerp(y0, y1, k) - arc * Math.sin(Math.PI * k), { s, o: fade * o });
  }
  return out;
}
function ring(k, r = 46, color = MOVE, sw = 11) { // progress ring, centred
  const L = 2 * Math.PI * r * clamp(k);
  return `<circle r="${r}" fill="${C.bg}" opacity="0.7"/><circle r="${r}" fill="none" stroke="${C.line}" stroke-width="${sw}"/>
    <circle r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${L} 9999" transform="rotate(-90)"/>`;
}
function cloud(color = C.blue) { // ~170 wide, centred
  return `<circle cx="-42" cy="8" r="34" fill="${color}"/><circle cx="4" cy="-16" r="46" fill="${color}"/><circle cx="48" cy="10" r="32" fill="${color}"/>
    <rect x="-76" y="8" width="156" height="36" rx="18" fill="${color}"/>`;
}
function hourglass(color = C.ink) {
  return `<path d="M -22 -30 H 22 M -22 30 H 22 M -16 -30 C -16 -6 16 6 16 30 M 16 -30 C 16 -6 -16 6 -16 30" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -9 22 L 0 12 L 9 22 Z" fill="${color}"/>`;
}
function bolt(color, s = 1) {
  return g(`<path d="M 8 -40 L -22 6 L -2 6 L -10 40 L 22 -8 L 2 -8 Z" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`, { s });
}
function cable(k, color = C.muted) { // charging cable rising into the phone's bottom (phone centred at 0,0)
  const y0 = lerp(330, 206, ease.out(clamp(k)));
  return `<line x1="0" y1="${y0 + 30}" x2="0" y2="330" stroke="${color}" stroke-width="12" stroke-linecap="round"/>
    <rect x="-22" y="${y0}" width="44" height="34" rx="8" fill="${color}"/>`;
}
function bow(k = 1) { // a gift bow, centred
  return g(`<path d="M 0 0 C -50 -46 -78 -6 -40 10 C -24 16 -10 8 0 0 Z" fill="${C.red}"/>
    <path d="M 0 0 C 50 -46 78 -6 40 10 C 24 16 10 8 0 0 Z" fill="${C.red}"/>
    <path d="M -4 4 L -26 44 M 4 4 L 26 44" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/>
    <circle r="12" fill="${C.accent}"/>`, { s: k });
}
function toggle(on, color = C.green) { // generic switch, centred, 76 x 42
  return `<rect x="-38" y="-21" width="76" height="42" rx="21" fill="${on > 0.5 ? color : C.line}"/>
    <circle cx="${lerp(-17, 17, clamp(on))}" r="16" fill="${C.ink}"/>`;
}
function qrCard(size, o = 1) { // the real QR code on a white card, centred, `size` px wide incl. quiet zone
  const n = QR.n, m = size / (n + 4), off = -size / 2 + 2 * m;
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (QR.m[r][c] === "1") d += `M${(off + c * m).toFixed(2)} ${(off + r * m).toFixed(2)}h${m.toFixed(2)}v${m.toFixed(2)}h${(-m).toFixed(2)}z`;
  return g(`<rect x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" rx="6" fill="#FFFFFF"/><path d="${d}" fill="#0B1426"/>`, { o });
}
function brackets(w, color = C.green, len = 26, sw = 7) { // viewfinder corners around a w x w square
  const h = w / 2;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) =>
    `<path d="M ${sx * h} ${sy * (h - len)} V ${sy * h} H ${sx * (h - len)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`).join("");
}
function bookmark(k) {
  return `<path d="M -70 -100 H 70 V 100 L 0 50 L -70 100 Z" fill="${C.accent}" stroke="${C.accent}" stroke-width="10" stroke-linejoin="round" transform="scale(${k})"/>`;
}
const tag = (str, x, y, color, o = 1, size = 34) => lbl(str, x, y, size, color, o, "middle", 800);
const phoneAt = (x, y, content = "", { s = 1, o = 1, glow = null, r = 0 } = {}) => at(phone({ glow, content }), x, y, { s, o, r });

// ---------- scene ----------
const HOOKTOP = () => headline(`How does your new phone ${hi("copy everything")} from your old one?`, 76);

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), lf = T.start("left"), ct = T.start("cta");

  // ---------------- Hook: old phone full, new phone (with a bow) fills up — how? ----------------
  if (t < tw) {
    const cp = T.word("hook", "copy"), on = T.word("hook", "one");
    const inO = appear(t, 0, 0.4, ease.out), inN = appear(t, 0.15, 0.4, ease.out);
    let svg = phoneAt(lerp(OX - 120, OX, inO), PY, homeGrid(1), { o: inO });
    const fill = ease.inOut(prog(t, cp + 0.5, tw + 0.2));
    svg += phoneAt(lerp(NX + 120, NX, inN), PY, homeGrid(fill), { o: inN, glow: MOVE });
    svg += at(bow(1 - prog(t, cp - 0.2, cp + 0.15)), NX + 78, PY - 196, { o: inN, r: 8 * Math.sin(t * 4) });
    svg += stream(t, cp - 0.1, OX + 70, PY - 70, NX - 70, PY - 70, { period: 1.1, arc: 120 });
    svg += tag("old", OX, PY + 262, C.muted, inO) + tag("new", NX, PY + 262, MOVE, inN);
    const q = appear(t, on - 0.1, 0.35);
    if (q > 0) svg += at(`<circle r="44" fill="${C.accent}"/>` + lbl("?", 0, 17, 54, C.bg, 1, "middle", 800), 540, PY + 110, { s: q, r: 8 * Math.sin(t * 5) });
    return { top: HOOKTOP(), svg, glow: MOVE };
  }

  // ---------------- Twist: first they have to find each other ----------------
  if (t < s1) {
    const fd = T.word("twist", "find"), ea = T.word("twist", "each"), ot = T.word("twist", "other");
    const sp = ease.out(prog(t, tw, tw + 0.45));
    const xo = lerp(OX, OX - 40, sp), xn = lerp(NX, NX + 40, sp);
    let svg = phoneAt(xo, PY, homeGrid(1), {});
    svg += phoneAt(xn, PY, homeGrid(1 - sp) + emptyGrid(sp * 0.6), { glow: PAIR });
    const rk = appear(t, fd - 0.15, 0.3, ease.out);
    if (rk > 0) svg += at(rings(t, 1.1, PAIR, 60, 230, 3), xo, PY, { o: rk }) + at(rings(t + 0.4, 1.1, PAIR, 60, 230, 3), xn, PY, { o: rk });
    const lk = prog(t, ea - 0.1, ot + 0.3);
    if (lk > 0) svg += `<line x1="${xo + 110}" y1="${PY}" x2="${lerp(xo + 110, xn - 110, ease.out(lk))}" y2="${PY}" stroke="${PAIR}" stroke-width="8" stroke-dasharray="16 14" stroke-linecap="round"/>`;
    const q = appear(t, ot + 0.1, 0.35);
    if (q > 0) svg += at(`<circle r="44" fill="${C.accent}"/>` + lbl("?", 0, 17, 54, C.bg, 1, "middle", 800), 540, PY, { s: q, r: 8 * Math.sin(t * 5) });
    svg += tag("old", xo, PY + 262, C.muted) + tag("new", xn, PY + 262, PAIR);
    return { top: headline(`First, they have to ${hi("find each other", PAIR)}`, 84), svg, glow: PAIR };
  }

  // ---------------- Step 1: pair up (iPhone: Bluetooth + Wi-Fi, nearby; Pixel: QR code) ----------------
  if (t < s2) {
    const top = pill("STEP 1", PAIR) + headline(`They ${hi("pair up", PAIR)}`, 84), topO = appear(t, s1, 0.3, ease.out);
    const px = T.word("s1", "pixel") - 0.3;
    if (t < px) {
      const bt = T.word("s1", "bluetooth"), wf = T.word("s1", "wi-fi"), nb = T.word("s1", "nearby");
      const scr = g(at(btIcon(C.ink, 7), -40, -56, { s: 0.75 }) + at(toggle(prog(t, bt - 0.1, bt + 0.2)), 34, -56)
        + at(wifiIcon(C.ink, 7), -40, 28, { s: 0.62 }) + at(toggle(prog(t, wf - 0.1, wf + 0.2)), 34, 26), {});
      let svg = phoneAt(OX, PY, scr, { glow: t > wf ? PAIR : null });
      const bk = appear(t, bt - 0.1, 0.35), wk = appear(t, wf - 0.1, 0.35);
      svg += at(okBadge(bk, 22), OX + 118, PY - 56, { s: bk }) + at(okBadge(wk, 22), OX + 118, PY + 26, { s: wk });
      const mv = ease.inOut(prog(t, nb - 0.35, nb + 0.25));
      const xn = lerp(900, 660, mv);
      svg += phoneAt(xn, PY, emptyGrid(0.6), { o: lerp(0.45, 1, mv), glow: mv > 0.9 ? PAIR : null });
      if (mv > 0.9) {
        const ra = appear(t, nb + 0.15, 0.3, ease.out);
        svg += at(rings(t, 1.0, PAIR, 40, 140, 2), (OX + xn) / 2, PY, { o: ra });
        svg += `<path d="M ${OX + 112} ${PY + 236} V ${PY + 250} H ${xn - 112} V ${PY + 236}" fill="none" stroke="${MOVE}" stroke-width="6" stroke-linecap="round" opacity="${ra}"/>`;
        svg += tag("nearby", (OX + xn) / 2, PY + 300, MOVE, ra, 32);
      }
      svg += tag("old iPhone", OX, PY + 262, C.muted) + (mv < 0.9 ? tag("new iPhone", xn, PY + 262, C.muted, lerp(0.45, 1, mv)) : "");
      return { top, topO, svg, glow: PAIR };
    }
    // Pixel: the new phone shows a QR code, the old phone scans it
    const qr = T.word("s1", "qr"), sc = T.word("s1", "scans"), it = T.word("s1", "it");
    const inP = appear(t, px, 0.35, ease.out);
    const qk = appear(t, qr - 0.15, 0.35, ease.out);
    let svg = phoneAt(NX, PY, qrCard(150, qk), { o: inP, glow: qk > 0.5 ? PAIR : null });
    const sk = prog(t, sc - 0.15, sc + 0.25);
    if (sk > 0) {
      // camera beam from the old phone towards the code (illustration)
      svg += `<path d="M ${OX + 104} ${PY - 50} L ${NX - 82} ${PY - 82} L ${NX - 82} ${PY + 68} Z" fill="${PAIR}" opacity="${0.16 * sk}"/>`;
      const sl = ((t - sc) / 0.9) % 1; // thin translucent scan line over the code
      if (t < it + 0.1) svg += `<rect x="${NX - 72}" y="${PY - 72 + 144 * sl}" width="144" height="3" fill="${C.green}" opacity="0.5"/>`;
    }
    const prev = sk > 0 ? at(brackets(118, t > it ? C.green : C.ink) + qrCard(96, 0.9 * sk), 0, -10) : at(brackets(118, C.ink, 26, 6), 0, -10, { o: 0.6 });
    svg += phoneAt(OX, PY, prev, { o: inP, r: lerp(0, 6, sk) });
    const ok = appear(t, it - 0.05, 0.35);
    if (ok > 0) svg += at(okBadge(prog(t, it, it + 0.3), 40), 540, PY + 4, { s: ok }) + tag("paired", 540, PY + 92, C.green, ok, 32);
    svg += tag("old phone", OX, PY + 262, C.muted, inP) + tag("new Pixel", NX, PY + 262, PAIR, inP);
    return { top, topO, svg, glow: PAIR };
  }

  // ---------------- Step 2: the data moves (iPhone: iCloud = use it now, direct = both busy) ----------------
  if (t < s3) {
    const dm = T.word("s2", "data"), ip = T.word("s2", "iphone"), ic = T.word("s2", "icloud"), ra = T.word("s2", "right"),
      dr = T.word("s2", "direct"), bz = T.word("s2", "busy"), dn = T.word("s2", "done");
    const top0 = pill("STEP 2", MOVE);
    const CLX = 540, CLY = 660;
    // phase A: data moves (before the routes)
    if (t < ip - 0.1) {
      let svg = phoneAt(OX, PY, homeGrid(1)) + phoneAt(NX, PY, homeGrid(prog(t, dm, ip + 0.4) * 0.5), { glow: MOVE });
      svg += stream(t, dm - 0.2, OX + 70, PY - 70, NX - 70, PY - 70, { period: 1.0, arc: 110 });
      svg += at(ring(prog(t, dm, ip + 2) * 0.6), NX, PY + 110, { s: appear(t, dm - 0.1, 0.3) });
      svg += tag("old", OX, PY + 262, C.muted) + tag("new", NX, PY + 262, MOVE);
      return { top: top0 + headline(`The data ${hi("moves", MOVE)}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: MOVE };
    }
    // phase B: two routes on iPhone
    const rIn = appear(t, ip - 0.1, 0.4, ease.out);
    const cloudOn = t < dr - 0.1, directOn = t >= dr - 0.1;
    let svg = "";
    // routes
    const cO = cloudOn ? 1 : 0.3, dO = directOn ? 1 : 0.3;
    svg += `<path d="M ${CLX + 70} ${CLY + 30} Q ${NX - 40} ${CLY + 20} ${NX - 30} ${PY - 205}" fill="none" stroke="${C.blue}" stroke-width="7" stroke-dasharray="14 12" opacity="${rIn * cO}"/>`;
    svg += `<line x1="${OX + 112}" y1="${PY + 60}" x2="${NX - 112}" y2="${PY + 60}" stroke="${C.accent}" stroke-width="7" stroke-dasharray="14 12" opacity="${rIn * dO}"/>`;
    svg += at(cloud(cloudOn ? C.blue : C.line), CLX, CLY, { s: rIn * 0.9 });
    svg += tag("iCloud", CLX, CLY + 92, cloudOn ? C.blue : C.muted, rIn, 32);
    svg += tag("direct", 540, PY + 118, directOn ? C.accent : C.muted, rIn, 32);
    // the new phone
    let newScr = "", oldScr = homeGrid(1), newGlow = null;
    if (cloudOn) {
      const ck = appear(t, ic - 0.1, 0.3, ease.out);
      if (t > ic - 0.1) svg += stream(t, ic - 0.1, CLX + 40, CLY + 30, NX - 10, PY - 120, { period: 0.9, arc: 30, n: 4, o: ck, s: 0.6 });
      const use = appear(t, ra - 0.15, 0.35);
      newScr = homeGrid(lerp(0.25, 1, ease.out(prog(t, ic, ra)))) + (use > 0 ? at(okBadge(prog(t, ra - 0.1, ra + 0.2), 34), 0, 120, { s: use }) : "");
      newGlow = use > 0.5 ? C.green : C.blue;
    } else {
      const bk = appear(t, bz - 0.15, 0.35), dk = prog(t, dn - 0.05, dn + 0.25);
      svg += stream(t, dr - 0.1, OX + 70, PY + 10, NX - 70, PY + 10, { period: 0.9, arc: 50, n: 5, stop: dn - 0.5, s: 0.6 });
      const pk = lerp(0.15, 1, ease.inOut(prog(t, dr, dn + 0.1)));
      const spin = t > bz ? 180 * ease.inOut(((t - bz) / 1.2) % 1) : 0;
      const busy = () => (bk > 0 ? `<rect x="-86" y="-186" width="172" height="372" rx="28" fill="${C.bg}" opacity="${0.55 * bk}"/>`
        + (dk < 1 ? at(hourglass(C.ink), 0, -40, { s: bk * (1 - dk), r: spin }) : "") : "")
        + at(ring(pk, 40, C.accent, 10) + (dk > 0 ? g(check(C.green, dk), { s: 0.9 }) : ""), 0, 90);
      oldScr = homeGrid(1) + busy();
      newScr = homeGrid(pk) + busy();
      newGlow = C.accent;
    }
    svg = phoneAt(OX, PY, oldScr, { glow: directOn ? C.accent : null }) + phoneAt(NX, PY, newScr, { glow: newGlow }) + svg;
    svg += tag("old iPhone", OX, PY + 262, C.muted) + tag("new iPhone", NX, PY + 262, C.muted);
    const hl = cloudOn ? headline(`${hi("iCloud", C.blue)}: use it now`, 84) : headline(`${hi("Direct", C.accent)}: both busy`, 84);
    return { top: top0 + hl, svg, glow: cloudOn ? C.blue : C.accent };
  }

  // ---------------- Step 3: keep them close and plugged in until it's finished ----------------
  if (t < lf) {
    const cl = T.word("s3", "close"), pl = T.word("s3", "plugged"), fn = T.word("s3", "finished");
    const top = pill("STEP 3", PWR) + headline(`Keep them ${hi("close", MOVE)}<br>+ ${hi("plugged in", PWR)}`, 84), topO = appear(t, s3, 0.3, ease.out);
    const ck = ease.inOut(prog(t, cl - 0.3, cl + 0.3));
    const xo = lerp(OX - 60, 380, ck), xn = lerp(NX + 60, 700, ck);
    const pk = prog(t, pl - 0.15, pl + 0.35);
    const full = lerp(0.55, 1, ease.inOut(prog(t, s3 + 0.2, fn + 0.1)));
    const fk = prog(t, fn - 0.05, fn + 0.3);
    const scr = homeGrid(1) + at(ring(full, 42, fk > 0 ? MOVE : PWR, 10) + (fk > 0 ? g(check(MOVE, fk), { s: 0.9 }) : ""), 0, 110);
    const gl = pk > 0.5 ? PWR : null;
    let svg = phoneAt(xo, PY, cable(pk) + scr, { s: 0.92, glow: gl }) + phoneAt(xn, PY, cable(pk) + scr, { s: 0.92, glow: gl });
    const bo = appear(t, cl + 0.05, 0.3, ease.out);
    if (bo > 0) {
      svg += tag("close", 540, PY - 30, MOVE, bo, 32);
      svg += at(`<path d="M -44 0 H 44 M -30 -12 L -44 0 L -30 12 M 30 -12 L 44 0 L 30 12" fill="none" stroke="${MOVE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, 540, PY + 6, { o: bo });
    }
    if (pk > 0) svg += at(bolt(PWR, 0.9), 540, PY + 150, { s: appear(t, pl, 0.3) });
    return { top, topO, svg, glow: pk > 0.5 ? PWR : MOVE };
  }

  // ---------------- Surprise: Android -> Pixel, texts and photos come along, the layout doesn't ----------------
  if (t < ct) {
    const an = T.word("left", "another"), tx = T.word("left", "texts"), ph = T.word("left", "photos"),
      hm = T.word("left", "home"), ly = T.word("left", "layout"), dz = T.word("left", "doesn");
    const top = pill("THE SURPRISE", C.accent) + headline(`Not ${hi("everything", C.red)}<br>comes along`, 84), topO = appear(t, lf, 0.3, ease.out);
    const S = 0.68, Y = 918;
    const rk = appear(t, an - 0.1, 0.35, ease.out);
    // the new phone receives texts and photos; its home screen stays unarranged (dashed)
    const tIn = prog(t, tx + 0.35, tx + 0.75), pIn = prog(t, ph + 0.35, ph + 0.75);
    const newScr = emptyGrid(0.55) + (tIn > 0 ? at(bubble(C.green), -36, 120, { s: 0.7 * ease.back(tIn) }) : "") + (pIn > 0 ? at(photo(), 40, 126, { s: 0.45 * ease.back(pIn) }) : "");
    // the old phone's layout tries to leave and is stopped
    const lift = prog(t, hm - 0.1, ly + 0.1), back = prog(t, ly + 0.1, ly + 0.5);
    const gx = 120 * ease.out(lift) * (1 - ease.out(back));
    let svg = phoneAt(OX, Y, homeGrid(1, LAYOUT, lift > 0 && back < 1 ? 0.25 : 1), { s: S }) + phoneAt(NX, Y, newScr, { s: S, glow: MOVE });
    if (lift > 0 && back < 1) svg += at(homeGrid(1, LAYOUT), OX + gx, Y, { s: S });
    // flying texts and photos
    const fly = (k, x0, x1, inner) => (k > 0 && k < 1 ? at(inner, lerp(x0, x1, ease.inOut(k)), Y - 30 - 70 * Math.sin(Math.PI * k), {}) : "");
    svg += fly(prog(t, tx - 0.15, tx + 0.45), OX + 40, NX - 30, g(bubble(C.green), { s: 0.75 }));
    svg += fly(prog(t, ph - 0.15, ph + 0.45), OX + 40, NX + 30, g(photo(), { s: 0.5 }));
    // the barrier for the layout
    const r3 = appear(t, ly - 0.05, 0.35);
    if (r3 > 0) {
      svg += `<line x1="540" y1="${Y - 130}" x2="540" y2="${Y + 120}" stroke="${C.red}" stroke-width="8" stroke-linecap="round" opacity="${r3}"/>`;
      svg += at(noBadge(28), 540, Y - 4, { s: r3 });
    }
    // checklist from Google's table ("Other Android to Pixel")
    const row = (y, str, k, ok, col) => (k > 0 ? at(ok ? okBadge(1, 22) : noBadge(22), 330, y, { s: k }) + lbl(str, 370, y + 12, 36, col, k, "start", 800) : "");
    svg += row(602, "texts", appear(t, tx + 0.4, 0.3), true, C.ink);
    svg += row(652, "photos", appear(t, ph + 0.4, 0.3), true, C.ink);
    svg += row(702, "home screen layout", r3, false, C.red);
    const nt = appear(t, dz + 0.1, 0.35, ease.out);
    if (nt > 0) svg += lbl("(Pixel to Pixel, it does)", 370, 748, 26, C.muted, nt, "start", 700);
    // from another Android to a Pixel
    svg += tag("other Android", OX, Y + 172, C.muted, rk, 28) + tag("Pixel", NX, Y + 172, MOVE, rk, 28);
    svg += at(`<path d="M -40 0 H 34 M 18 -14 L 34 0 L 18 14" fill="none" stroke="${C.muted}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, 540, Y + 162, { o: rk });
    return { top, topO, svg, glow: r3 > 0.5 ? C.red : MOVE };
  }

  // ---------------- CTA: save ----------------
  const sv = T.word("cta", "save");
  const bk = appear(t, sv - 0.1, 0.4);
  let svg = phoneAt(OX, PY, homeGrid(1), { o: 0.3 }) + phoneAt(NX, PY, homeGrid(1), { o: 0.3 });
  svg += at(bookmark(1), 540, PY, { s: bk });
  return { top: headline(`Save this before you set up your ${hi("new phone")}`, 80), svg, glow: C.accent };
}

function COVER(T) {
  let svg = phoneAt(OX, PY, homeGrid(1)) + phoneAt(NX, PY, homeGrid(0.5) + at(ring(0.6), 0, 110), { glow: MOVE });
  svg += at(bow(1), NX + 78, PY - 196, { r: 8 });
  // a frozen stream of items between the phones
  const items = [[0.2, 0], [0.45, 2], [0.7, 1]];
  for (const [k, i] of items) svg += at(ITEMS[i](), lerp(OX + 70, NX - 70, k), PY - 70 - 120 * Math.sin(Math.PI * k), { s: 0.8 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #34", MOVE) + headline(`How does your new phone ${hi("copy everything")}?`, 80),
    svg: g(svg, { y: 110 }), glow: MOVE,
  };
}
