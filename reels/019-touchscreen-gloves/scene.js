// Reel 019 — Why doesn't your touchscreen work with gloves on?
// Idea: look through the glass. A grid of see-through electrodes (rows across, columns down),
// a chip pulsing one layer and listening on the other, crossing by crossing (Microchip TB3064,
// mutual capacitance). A bare finger steals some signal at a crossing: the "change" meter jumps
// over the touch threshold. A wool glove keeps the finger too far away: the change stays under
// the threshold. A touchscreen glove's conductive fingertip fibers do the stealing instead
// (Franz Mensch, Ejendals/TEGERA). Generic phone, generic app tiles, no logos, no brand UI.

const WOOL = "#9B3D5A", WOOL2 = "#C9708A", SKIN = "#E7B08C", SKIN2 = "#C98E6B", NAIL = "#F7DCCB", SILVER = "#E3ECF7";
const GLASS = "#9CC7FF";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30) => badge(check(C.bg, k), C.blue, r);
const noBadge = (r = 30) => badge(g(cross(C.bg), { s: 0.8 }), C.red, r);
const pulse = (t, f = 6) => 0.5 + 0.5 * Math.sin(t * f);

// ---------------- top-view grid ----------------
const COLS = [150, 250, 350, 450, 550, 650, 750];   // orange, run down (transmit)
const ROWS = [650, 740, 830, 920, 1010];             // blue, run across (listen)
const GXL = 105, GXR = 795, GYT = 605, GYB = 1055;
const DIA = 32;
const dia = (x, y, h, color, fo = 0.28) =>
  `<path d="M ${x} ${y - h} L ${x + h} ${y} L ${x} ${y + h} L ${x - h} ${y} Z" fill="${color}" fill-opacity="${fo}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`;

function rowEl(y, k, o = 1, color = C.blue, hot = 0) {
  if (k <= 0 || o <= 0) return "";
  const xe = lerp(GXL, GXR, clamp(k));
  let s = `<line x1="${GXL}" y1="${y}" x2="${xe.toFixed(1)}" y2="${y}" stroke="${color}" stroke-width="${6 + 4 * hot}" stroke-linecap="round"/>`;
  for (let i = 0; i < COLS.length - 1; i++) {
    const x = (COLS[i] + COLS[i + 1]) / 2;
    if (x < xe) s += dia(x, y, DIA * ease.back(clamp((xe - x) / 60)), color, 0.28 + 0.3 * hot);
  }
  return `<g opacity="${clamp(o)}">${s}</g>`;
}
function colEl(x, k, o = 1, color = C.accent, hot = 0) {
  if (k <= 0 || o <= 0) return "";
  const ye = lerp(GYT, GYB, clamp(k));
  let s = `<line x1="${x}" y1="${GYT}" x2="${x}" y2="${ye.toFixed(1)}" stroke="${color}" stroke-width="${6 + 4 * hot}" stroke-linecap="round"/>`;
  for (let i = 0; i < ROWS.length - 1; i++) {
    const y = (ROWS[i] + ROWS[i + 1]) / 2;
    if (y < ye) s += dia(x, y, DIA * ease.back(clamp((ye - y) / 60)), color, 0.28 + 0.3 * hot);
  }
  return `<g opacity="${clamp(o)}">${s}</g>`;
}
// whole grid; options: rowK/colK draw-in, rowO/colO opacity, hotRow/hotCol highlight
function grid({ rowK = 1, colK = 1, rowO = 1, colO = 1, hotRow = -1, hotCol = -1, hotK = 1, dim = 1 } = {}) {
  let s = "";
  COLS.forEach((x, i) => { s += colEl(x, colK, colO * (i === hotCol ? 1 : dim), C.accent, i === hotCol ? hotK : 0); });
  ROWS.forEach((y, i) => { s += rowEl(y, rowK, rowO * (i === hotRow ? 1 : dim), C.blue, i === hotRow ? hotK : 0); });
  return s;
}
// raster scan: for each receiver row, every transmitter column in turn (TB3064 steps 6-7)
const scanNode = (t, t0, rate) => { const n = Math.max(0, Math.floor((t - t0) * rate)); return { c: n % COLS.length, r: Math.floor(n / COLS.length) % ROWS.length }; };
function colPulses(t, x, o = 1) { // pulses running down a transmitting column
  let s = "";
  for (let i = 0; i < 3; i++) {
    const k = ((t * 1.4) + i / 3) % 1;
    const y = lerp(GYT, GYB, k);
    s += `<circle cx="${x}" cy="${y.toFixed(1)}" r="20" fill="${C.accent}" opacity="${0.25 * o}"/><circle cx="${x}" cy="${y.toFixed(1)}" r="10" fill="#FFD9C2" opacity="${o}"/>`;
  }
  return s;
}
function listenMark(t, y, o = 1) { // small "listening" waves at the right end of a row
  let s = "";
  for (let i = 0; i < 3; i++) {
    const k = ((t * 1.2) + i / 3) % 1;
    s += `<path d="M ${GXR + 18 + 26 * k} ${y - 26 - 10 * k} Q ${GXR + 34 + 26 * k} ${y} ${GXR + 18 + 26 * k} ${y + 26 + 10 * k}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" opacity="${o * (1 - k)}"/>`;
  }
  return s;
}
const scanRing = (x, y, o = 1, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="6" opacity="${clamp(o)}"/>`;
function heat(x, y, k, r = 95) {
  if (k <= 0) return "";
  return `<defs><radialGradient id="heatg"><stop offset="0" stop-color="#FFE7A3" stop-opacity="0.95"/><stop offset="0.45" stop-color="${C.accent}" stop-opacity="0.7"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="${x}" cy="${y}" r="${(r * ease.out(clamp(k))).toFixed(1)}" fill="url(#heatg)"/>`;
}

// ---------------- the "change" meter (right side) ----------------
const MX = 945, MT = 640, MB = 1020, TH = 0.45;
function meter(v, { o = 1, state = "" } = {}) {
  if (o <= 0) return "";
  const hgt = MB - MT, vy = MB - hgt * clamp(v), ty = MB - hgt * TH;
  const over = v >= TH;
  const fill = over ? C.blue : C.muted;
  let s = lbl("CHANGE", MX, MT - 22, 26, C.ink, 1, "middle", 800);
  s += `<rect x="${MX - 34}" y="${MT}" width="68" height="${hgt}" rx="18" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>`;
  if (v > 0.005) s += `<rect x="${MX - 26}" y="${vy.toFixed(1)}" width="52" height="${(MB - 8 - vy).toFixed(1)}" rx="12" fill="${fill}"/>`;
  s += `<line x1="${MX - 52}" y1="${ty}" x2="${MX + 52}" y2="${ty}" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/>`;
  s += lbl("threshold", MX, ty - 14, 22, C.ink, 0.85, "middle", 700);
  if (state === "ok") s += at(okBadge(1, 30), MX - 82, MB - 30);
  if (state === "no") s += at(noBadge(30), MX - 82, MB - 30);
  return g(s, { o });
}

// ---------------- fingers (top view): tip at 0,0, body runs down-right ----------------
const FLEN = 340;
function knit(w, len, id, y0 = -22) { // knitted-stitch pattern clipped to a capsule (y0..len)
  let p = "";
  for (let yy = y0 + 8; yy < len; yy += 24)
    for (let xx = -w / 2 + 12; xx < w / 2; xx += 22)
      p += `M ${xx - 8} ${yy} L ${xx} ${yy + 9} L ${xx + 8} ${yy} `;
  return `<clipPath id="${id}"><rect x="${-w / 2}" y="${y0}" width="${w}" height="${len - y0}" rx="${w / 2}"/></clipPath>
    <path d="${p}" fill="none" stroke="${WOOL2}" stroke-width="4" stroke-linecap="round" opacity="0.75" clip-path="url(#${id})"/>`;
}
function fiberTip(w, k, id) { // conductive fibers knitted into the fingertip
  if (k <= 0) return "";
  let p = "";
  for (let i = 0; i < 5; i++) {
    const yy = -4 + i * 18;
    p += `M ${-w / 2} ${yy} Q ${-w / 4} ${yy - 8} 0 ${yy} T ${w / 2} ${yy} `;
  }
  return `<clipPath id="${id}"><rect x="${-w / 2}" y="-22" width="${w}" height="104" rx="${w / 2}"/></clipPath>
    <g clip-path="url(#${id})" opacity="${clamp(k)}">
      <rect x="${-w / 2}" y="-22" width="${w}" height="104" fill="#5D6B85"/>
      <path d="${p}" fill="none" stroke="${SILVER}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
}
function fingerTop(kind = "skin", { o = 1, fib = 1, ghost = 0, id = "ft" } = {}) {
  let s = `<ellipse cx="10" cy="12" rx="70" ry="40" fill="#000" opacity="0.25"/>`;
  if (kind === "skin") {
    s += `<rect x="-60" y="-16" width="120" height="${FLEN + 16}" rx="60" fill="${SKIN}" stroke="${SKIN2}" stroke-width="4"/>
      <rect x="-38" y="2" width="76" height="92" rx="34" fill="${NAIL}" opacity="0.95"/>
      <path d="M -40 190 Q 0 178 40 190 M -36 206 Q 0 196 36 206" fill="none" stroke="${SKIN2}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    const w = 150;
    s += `<rect x="${-w / 2}" y="-22" width="${w}" height="${FLEN + 22}" rx="${w / 2}" fill="${WOOL}"/>` + knit(w, FLEN, id + "k");
    if (kind === "smart") s += fiberTip(w, fib, id + "f");
    s += `<rect x="${-w / 2}" y="-22" width="${w}" height="${FLEN + 22}" rx="${w / 2}" fill="none" stroke="#6E2840" stroke-width="5"/>`;
  }
  const op = clamp(o) * (1 - 0.65 * clamp(ghost));
  return `<g opacity="${op.toFixed(3)}">${s}</g>`;
}
const placeFinger = (inner, x, y, lift = 0) => // lift moves the finger back along its body
  `<g transform="translate(${(x + lift * 0.57).toFixed(1)} ${(y + lift * 0.82).toFixed(1)}) rotate(-35)">${inner}</g>`;

// ---------------- side view (cross-section) ----------------
const SX0 = 110, SX1 = 820, GT = 880, GB = 928;           // glass top/bottom
const TXY = 948, RXY = 980;                                // transmit dots, receive bar
const TXS = [150, 240, 330, 420, 510, 600, 690, 780];
const CX = 470;                                            // contact x
function sideBase(o = 1) {
  let s = `<rect x="${SX0}" y="${GT}" width="${SX1 - SX0}" height="${GB - GT}" rx="10" fill="${GLASS}" fill-opacity="0.16" stroke="${GLASS}" stroke-opacity="0.55" stroke-width="3"/>
    <line x1="${SX0 + 12}" y1="${GT + 9}" x2="${SX1 - 12}" y2="${GT + 9}" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>`;
  s += `<line x1="${SX0}" y1="${RXY}" x2="${SX1}" y2="${RXY}" stroke="${C.blue}" stroke-width="10" stroke-linecap="round"/>`;
  TXS.forEach(x => { s += `<rect x="${x - 20}" y="${TXY - 7}" width="40" height="14" rx="6" fill="${C.accent}"/>`; });
  s += lbl("glass", SX1, GT - 16, 26, GLASS, 0.9, "end", 700);
  s += lbl("electrodes", SX0, RXY + 52, 26, C.muted, 1, "start", 700);
  return g(s, { o });
}
// field arcs from transmit dots to the receive bar; bend toward a target point by k
function fieldArcs(t, bendK, tx, ty, o = 1, reach = 1) {
  let s = "";
  TXS.forEach((x, i) => {
    const d = Math.abs(x - tx);
    const pull = clamp(bendK * (1 - d / 260));
    const x2 = x + 45;
    const h = 46 + 6 * Math.sin(t * 3 + i);
    const cy = lerp(TXY - h, ty, pull * reach);
    const cx = lerp((x + x2) / 2, tx, pull * 0.8);
    s += `<path d="M ${x} ${TXY} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${RXY}" fill="none" stroke="${C.accent}" stroke-width="3" stroke-opacity="${(0.25 + 0.45 * pull) * o}"/>`;
  });
  return s;
}
// charge dots flowing from nearby transmit dots up to a point; stopAt < 1 makes them fade early
function stealDots(t, k, tx, ty, stopAt = 1, o = 1) {
  if (k <= 0) return "";
  let s = "";
  [-1, 0, 1, 2].forEach((j, n) => {
    const sx = CX + j * 90 - 45;
    for (let i = 0; i < 3; i++) {
      const p = ((t * 0.9) + i / 3 + n * 0.17) % 1;
      if (p > stopAt) continue;
      const fade = stopAt < 1 ? 1 - clamp((p - stopAt * 0.6) / (stopAt * 0.4)) : 1;
      const x = lerp(sx, tx, p), y = lerp(TXY, ty, p) - Math.sin(Math.PI * p) * 30;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${C.blue}" opacity="${(clamp(k) * fade * o).toFixed(3)}"/>`;
    }
  });
  return s;
}
// side-view finger: tip at 0,0 pointing down-left, body up-right; glove = 0 bare, 1 wool, 2 smart
function fingerSide(glove = 0, { fib = 1, o = 1, id = "fs" } = {}) {
  const L = 470;
  let s = "";
  if (glove === 0) {
    s += `<rect x="-56" y="${-L}" width="112" height="${L}" rx="56" fill="${SKIN}" stroke="${SKIN2}" stroke-width="4"/>
      <path d="M -56 -120 Q -20 -132 0 -126" fill="none" stroke="${SKIN2}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    const gw = 112 + 2 * 60, gap = 60;
    s += `<rect x="${-gw / 2}" y="${-L}" width="${gw}" height="${L}" rx="${gw / 2}" fill="${WOOL}"/>` +
      `<g transform="translate(0 ${-L})">${knit(gw, L, id + "k", 0)}</g>`;
    if (glove === 2) s += fiberSide(gw, L, fib, id + "f");
    s += `<rect x="${-gw / 2}" y="${-L}" width="${gw}" height="${L}" rx="${gw / 2}" fill="none" stroke="#6E2840" stroke-width="5"/>`;
    // the finger inside (cut-away)
    s += `<rect x="-56" y="${-L}" width="112" height="${L - gap}" rx="56" fill="${SKIN}" stroke="${SKIN2}" stroke-width="4" opacity="0.95"/>`;
  }
  return `<g opacity="${clamp(o)}">${s}</g>`;
}
// side-view fingertip fibers, clipped to the glove capsule
function fiberSide(gw, L, k, id) {
  if (k <= 0) return "";
  let p = "";
  for (let i = 0; i < 6; i++) { const yy = -10 - i * 19; p += `M ${-gw / 2} ${yy} Q ${-gw / 4} ${yy - 9} 0 ${yy} T ${gw / 2} ${yy} `; }
  return `<clipPath id="${id}"><rect x="${-gw / 2}" y="${-L}" width="${gw}" height="${L}" rx="${gw / 2}"/></clipPath>
    <g clip-path="url(#${id})" opacity="${clamp(k)}"><rect x="${-gw / 2}" y="-125" width="${gw}" height="125" fill="#5D6B85"/>
    <path d="${p}" fill="none" stroke="${SILVER}" stroke-width="5" stroke-linecap="round"/></g>`;
}
// place a side-view finger so its lowest point rests on the glass at x = cx (r = radius of its tip)
const R_BARE = 56, R_GLOVE = 116;
const S35 = Math.sin(35 * Math.PI / 180), C35 = Math.cos(35 * Math.PI / 180);
const placeSide = (inner, r, cx = CX, dy = 0) =>
  `<g transform="translate(${(cx - r * S35).toFixed(1)} ${(GT - 2 - r + r * C35 + dy).toFixed(1)}) rotate(35)">${inner}</g>`;
function pushArrow(k, crossK) { // a "push" arrow above the finger, crossed out
  if (k <= 0) return "";
  let s = `<line x1="0" y1="-70" x2="0" y2="40" stroke="${C.red}" stroke-width="14" stroke-linecap="round"/>
    <path d="M -34 10 L 0 52 L 34 10" fill="none" stroke="${C.red}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>` +
    lbl("PUSH", 0, -96, 38, C.red, 1, "middle", 800);
  if (crossK > 0) s += g(slash(80, clamp(crossK), C.ink), {});
  return g(s, { o: clamp(k) });
}

// ---------------- phone (top view), hook and cta ----------------
const PX = 440, PY = 840, PW = 330, PH = 500;
const TILES = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) TILES.push([PX - 92 + c * 92, PY - 150 + r * 96]);
const TCOL = [C.accent, C.blue, "#8B6CFF", C.green, C.red, C.blue, C.accent, "#8B6CFF", C.green, C.red, C.accent, C.blue];
const TAPI = 4;
function phoneTop(lit = 0, nope = 0) {
  let s = `<rect x="${PX - PW / 2}" y="${PY - PH / 2}" width="${PW}" height="${PH}" rx="54" fill="${C.bg2}" stroke="${C.ink}" stroke-width="10"/>
    <rect x="${PX - PW / 2 + 18}" y="${PY - PH / 2 + 18}" width="${PW - 36}" height="${PH - 36}" rx="38" fill="${C.screen}"/>
    <rect x="${PX - 40}" y="${PY - PH / 2 + 32}" width="80" height="22" rx="11" fill="${C.bg}"/>`;
  TILES.forEach(([x, y], i) => {
    const on = i === TAPI ? lit : 0;
    s += `<rect x="${x - 34}" y="${y - 34}" width="68" height="68" rx="18" fill="${TCOL[i]}" opacity="${0.55 + 0.45 * on}"/>`;
  });
  if (lit > 0) s += `<rect x="${TILES[TAPI][0] - 46}" y="${TILES[TAPI][1] - 46}" width="92" height="92" rx="24" fill="none" stroke="${C.ink}" stroke-width="6" opacity="${clamp(lit)}"/>`;
  if (nope > 0) s += at(noBadge(30), TILES[TAPI][0] - 70, TILES[TAPI][1] - 70, { o: nope, s: lerp(0.6, 1, nope) });
  return s;
}
function tapCycle(t, t0, period) { // returns {lift, ring, hitK} for a repeating tap
  if (t < t0) return { lift: 120, ring: -1, hit: -1 };
  const p = ((t - t0) % period) / period;
  const lift = p < 0.35 ? lerp(120, 0, ease.inOut(p / 0.35)) : p < 0.55 ? 0 : lerp(0, 120, ease.inOut((p - 0.55) / 0.45));
  return { lift, ring: p >= 0.35 && p < 0.85 ? (p - 0.35) / 0.5 : -1, hit: p >= 0.35 ? (p - 0.35) : -1 };
}
const tapRing = (x, y, k, color) => (k < 0 ? "" : `<circle cx="${x}" cy="${y}" r="${lerp(30, 110, k).toFixed(1)}" fill="none" stroke="${color}" stroke-width="6" opacity="${(1 - k).toFixed(3)}"/>`);

// ======================================================================
function SCENE(t, T) {
  // ---------------- Hook: a gloved finger taps, nothing happens ----------------
  if (t < T.start("twist")) {
    const tc = tapCycle(t, -0.2, 1.1);
    const [tx, ty] = TILES[TAPI];
    let svg = phoneTop(0, tc.hit >= 0 && tc.hit < 0.6 ? ease.out(clamp(tc.hit / 0.1)) : 0);
    svg += tapRing(tx, ty, tc.ring, C.red);
    svg += placeFinger(fingerTop("wool", { id: "hk" }), tx, ty, tc.lift);
    return { top: headline(`Why doesn't your touchscreen work with ${hi("gloves on?", C.accent)}`, 82), svg, glow: C.red };
  }

  // ---------------- Twist: not a push, a tiny steal (side view) ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist");
    const push = T.word("twist", "push"), its = T.word("twist", "it's"), steal = T.word("twist", "steal"), el = T.word("twist", "electricity");
    const inA = ease.out(prog(t, a, a + 0.35));
    const fy = lerp(-40, 0, ease.out(prog(t, a, a + 0.6)));
    let svg = sideBase(inA);
    const bend = ease.inOut(prog(t, steal - 0.4, steal + 0.4));
    svg += fieldArcs(t, bend, CX, GT - 4, inA);
    svg += stealDots(t, prog(t, steal, steal + 0.3), CX, GT - 6);
    svg += placeSide(fingerSide(0, { o: inA }), R_BARE, CX, fy);
    // tip glow on "electricity"
    const gk = prog(t, el, el + 0.4);
    if (gk > 0) svg += `<circle cx="${CX}" cy="${GT - 10}" r="${40 + 14 * pulse(t)}" fill="${C.blue}" opacity="${0.35 * gk}"/>`;
    svg += at(pushArrow(appear(t, a + 0.3, 0.3, ease.out) * (1 - prog(t, its, its + 0.3)), prog(t, push + 0.1, push + 0.45)), 300, 720);
    const second = t >= its;
    const top = second ? headline(`It's a tiny ${hi("steal", C.blue)}`, 86) : headline(`It isn't a ${hi("push", C.red)}`, 86);
    const topO = second ? ease.out(prog(t, its, its + 0.25)) : inA;
    return { top, topO, svg, glow: second ? C.blue : C.red };
  }

  // ---------------- Step 1: a grid of see-through electrodes ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1");
    const gr = T.word("s1", "grid"), acr = T.word("s1", "across"), dn = T.word("s1", "down");
    const inA = ease.out(prog(t, a, a + 0.35));
    // zoom through the glass
    const z = ease.inOut(prog(t, a, a + 1.2));
    let svg = "";
    const ghost = appear(t, a + 0.15, 0.6, ease.out), gB = 1 + 0.6 * ease.out(prog(t, gr - 0.1, gr + 0.3));
    svg += grid({ rowK: 1, colK: 1, rowO: 0.22 * ghost * gB, colO: 0.22 * ghost * gB });
    svg += grid({ rowK: ease.inOut(prog(t, acr - 0.5, acr + 0.5)), colK: 0, rowO: 1, colO: 0 });
    svg += grid({ rowK: 0, colK: ease.inOut(prog(t, dn - 0.4, dn + 0.5)), rowO: 0, colO: 1 });
    // glass panel flying past the camera
    if (z < 1) {
      const s = lerp(0.85, 2.4, z);
      svg += g(`<rect x="-230" y="-260" width="460" height="520" rx="60" fill="${GLASS}" fill-opacity="0.14" stroke="${GLASS}" stroke-width="6"/>
        <line x1="-150" y1="-200" x2="-40" y2="-200" stroke="#fff" stroke-opacity="0.5" stroke-width="10" stroke-linecap="round"/>
        <line x1="-170" y1="-170" x2="-110" y2="-170" stroke="#fff" stroke-opacity="0.35" stroke-width="10" stroke-linecap="round"/>`,
        { x: 450, y: 830, s, o: (1 - z) * (1 - z) });
    }
    // light sheen to say "see-through"
    svg += `<rect x="${GXL - 30}" y="${GYT - 30}" width="${GXR - GXL + 60}" height="${GYB - GYT + 60}" rx="30" fill="${GLASS}" fill-opacity="${0.05 * ghost}" stroke="${GLASS}" stroke-opacity="${0.25 * ghost}" stroke-width="3"/>`;
    const lA = appear(t, acr, 0.3, ease.out), lD = appear(t, dn, 0.3, ease.out);
    svg += lbl("across →", GXR + 12, ROWS[0] - 30, 30, C.blue, lA, "end", 800);
    svg += lbl("down ↓", COLS[0] - 30, GYB + 44, 30, C.accent, lD, "start", 800);
    return { top: pill("STEP 1", C.blue) + headline(`A grid of ${hi("see-through", C.blue)} electrodes`, 78), topO: inA, svg, glow: C.blue };
  }

  // ---------------- Step 2: pulse one layer, listen on the other ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2");
    const pu = T.word("s2", "pulses"), li = T.word("s2", "listens"), cr = T.word("s2", "crossing");
    const inA = ease.out(prog(t, a, a + 0.35));
    let svg = "";
    const sweeping = t >= cr - 0.2;
    let hc = -1, hr = -1;
    if (sweeping) { const n = scanNode(t, cr - 0.2, 9); hc = n.c; hr = n.r; }
    else if (t >= pu - 0.2) { hc = Math.floor((t - pu + 0.2) * 2.2) % COLS.length; hr = t >= li - 0.1 ? 2 : -1; }
    svg += grid({ hotCol: hc, hotRow: hr, dim: hc >= 0 ? 0.45 : 1 });
    if (hc >= 0) svg += colPulses(t, COLS[hc]);
    if (hr >= 0) svg += listenMark(t, ROWS[hr]);
    if (hc >= 0 && hr >= 0) svg += scanRing(COLS[hc], ROWS[hr], 1);
    const lp = appear(t, pu, 0.3, ease.out), ll = appear(t, li, 0.3, ease.out);
    if (hc >= 0) svg += lbl("pulse", COLS[hc], GYT - 18, 30, C.accent, lp, "middle", 800);
    if (hr >= 0) svg += lbl("listen", GXR + 42, ROWS[hr] + 66, 30, C.blue, ll, "middle", 800);
    svg += meter(0.04 + 0.02 * pulse(t, 17), { o: appear(t, li, 0.4, ease.out) });
    return {
      top: pill("STEP 2", C.accent) + headline(`${hi("Pulse", C.accent)} one way, ${hi("listen", C.blue)} the other`, 78),
      topO: inA, svg, glow: C.accent,
    };
  }

  // ---------------- Step 3: the finger steals some signal; the chip finds it ----------------
  if (t < T.start("pay")) {
    const a = T.start("s3");
    const fi = T.word("s3", "finger"), pl = T.word("s3", "pulls"), sp = T.word("s3", "spots"), ch = T.word("s3", "change");
    const rw = T.word("s3", "row"), cl = T.word("s3", "column"), tc = T.word("s3", "touched");
    const inA = ease.out(prog(t, a, a + 0.35));
    const FC = 4, FR = 2, fx = COLS[FC], fy = ROWS[FR];
    // scan keeps running until "spots", then parks on the finger's crossing
    let n = scanNode(t, a - 3, 9);
    const parked = t >= sp;
    if (parked) n = { c: FC, r: FR };
    const onFinger = n.c === FC && n.r === FR;
    let svg = grid({ hotCol: n.c, hotRow: n.r, dim: 0.45, hotK: 1 });
    svg += colPulses(t, COLS[n.c], parked ? 0.5 : 1);
    // pulses get pulled into the finger
    const pk = prog(t, pl - 0.1, pl + 0.4);
    if (pk > 0) {
      for (let i = 0; i < 6; i++) {
        const k = ((t * 1.1) + i / 6) % 1;
        const ang = i * 1.05;
        const sx = fx + Math.cos(ang) * 120, sy = fy + Math.sin(ang) * 95;
        svg += `<circle cx="${lerp(sx, fx, k).toFixed(1)}" cy="${lerp(sy, fy, k).toFixed(1)}" r="9" fill="${C.blue}" opacity="${(clamp(pk) * (1 - k)).toFixed(3)}"/>`;
      }
    }
    // the finger: slides in on "finger", turns to a ghost once the chip "spots" it
    const fin = ease.out(prog(t, fi - 0.3, fi + 0.4));
    const ghost = prog(t, sp - 0.1, sp + 0.4);
    const hk = prog(t, ch - 0.1, ch + 0.4);
    svg += heat(fx, fy, hk * (0.9 + 0.1 * pulse(t)));
    svg += placeFinger(fingerTop("skin", { o: fin, ghost }), fx, fy, lerp(380, 0, fin));
    svg += scanRing(COLS[n.c], ROWS[n.r], 1, onFinger && parked ? 36 + 4 * pulse(t, 8) : 30);
    // row and column call-outs
    const rK = prog(t, rw - 0.1, rw + 0.3), cK = prog(t, cl - 0.1, cl + 0.3);
    if (rK > 0) svg += `<line x1="${GXL}" y1="${fy}" x2="${GXR}" y2="${fy}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 10" opacity="${rK}"/>` + lbl("row 3", GXL, fy - 46, 30, C.ink, rK, "start", 800);
    if (cK > 0) svg += `<line x1="${fx}" y1="${GYT}" x2="${fx}" y2="${GYB}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 10" opacity="${cK}"/>` + lbl("column 5", fx + 18, GYT - 14, 30, C.ink, cK, "start", 800);
    const tK = appear(t, tc, 0.3);
    svg += at(`<rect x="-118" y="-34" width="236" height="68" rx="34" fill="${C.blue}"/>` + lbl("TOUCH", 0, 12, 36, C.bg, 1, "middle", 800), 300, 1010, { o: tK, s: tK });
    // meter: tiny for empty crossings, jumps over the threshold at the finger
    const base = 0.04 + 0.02 * pulse(t, 17);
    const v = parked ? lerp(base, 0.82, ease.out(prog(t, ch - 0.1, ch + 0.35))) : base;
    svg += meter(v, { state: v >= TH ? "ok" : "" });
    return { top: pill("STEP 3", C.blue) + headline(`Your finger ${hi("steals", C.blue)} some signal`, 78), topO: inA, svg, glow: C.blue };
  }

  // ---------------- Payoff: a wool glove keeps the finger too far away ----------------
  if (t < T.start("fix")) {
    const a = T.start("pay");
    const fa = T.word("pay", "far"), ch = T.word("pay", "change"), sm = T.word("pay", "small");
    const inA = ease.out(prog(t, a, a + 0.35));
    let svg = sideBase();
    svg += fieldArcs(t, 0.9, CX, GT + 6, 1, 0.5);
    svg += stealDots(t, 1, CX, GT - 30, 0.55);
    svg += placeSide(fingerSide(1, { id: "pg" }), R_GLOVE, CX, lerp(-60, 0, inA));
    // gap between skin and glass
    const gk = appear(t, fa - 0.2, 0.35, ease.out);
    if (gk > 0) {
      // the skin's lowest point sits R_GLOVE - R_BARE = 60 px above the glass, straight above the contact
      const sx = CX, sy = GT - 2 - (R_GLOVE - R_BARE);
      svg += g(`<line x1="${sx}" y1="${sy + 4}" x2="${sx}" y2="${GT - 4}" stroke="${C.red}" stroke-width="6"/>
        <line x1="${sx - 16}" y1="${sy + 4}" x2="${sx + 16}" y2="${sy + 4}" stroke="${C.red}" stroke-width="6"/>
        <line x1="${sx - 16}" y1="${GT - 4}" x2="${sx + 16}" y2="${GT - 4}" stroke="${C.red}" stroke-width="6"/>
        <line x1="${CX - 120}" y1="${GT - 70}" x2="${sx - 22}" y2="${sy + 22}" stroke="${C.red}" stroke-width="4"/>` +
        lbl("too far", CX - 130, GT - 62, 34, C.red, 1, "end", 800), { o: gk });
    }
    const v = lerp(0.03, 0.2, ease.out(prog(t, ch - 0.2, ch + 0.4))) + 0.015 * pulse(t, 17);
    svg += meter(v, { state: t >= sm ? "no" : "" });
    const sK = appear(t, sm, 0.3, ease.out);
    svg += lbl("too small", MX, MB - 8 - 380 * v - 22, 26, C.red, sK, "middle", 800);
    return { top: headline(`Most gloves ${hi("don't conduct", C.red)}`, 86), topO: inA, svg, glow: C.red };
  }

  // ---------------- Fix: conductive fingertip fibers do the stealing ----------------
  if (t < T.start("cta")) {
    const a = T.start("fix");
    const fb = T.word("fix", "fibers"), st = T.word("fix", "stealing");
    const inA = ease.out(prog(t, a, a + 0.35));
    const fib = ease.out(prog(t, fb - 0.3, fb + 0.3));
    let svg = sideBase();
    const reach = lerp(0.5, 1, fib);
    svg += fieldArcs(t, 0.9, CX, GT - 4, 1, reach);
    svg += stealDots(t, 1, CX, GT - 8, lerp(0.55, 1, fib));
    svg += placeSide(fingerSide(2, { fib, id: "fx" }), R_GLOVE, CX);
    if (fib > 0) svg += `<circle cx="${CX}" cy="${GT - 14}" r="${54 + 10 * pulse(t)}" fill="${C.blue}" opacity="${0.22 * fib}"/>`;
    const fl = appear(t, fb, 0.3, ease.out);
    svg += g(`<line x1="${CX - 60}" y1="${GT - 40}" x2="${CX - 150}" y2="${GT - 150}" stroke="${SILVER}" stroke-width="4"/>` +
      lbl("conductive", CX - 160, GT - 200, 30, SILVER, 1, "end", 800) + lbl("fibers", CX - 160, GT - 164, 30, SILVER, 1, "end", 800), { o: fl });
    const v = lerp(0.18, 0.8, ease.out(prog(t, st - 0.3, st + 0.3))) + 0.015 * pulse(t, 17);
    svg += meter(v, { state: v >= TH ? "ok" : "" });
    return { top: headline(`Touchscreen gloves: ${hi("conductive tips", C.blue)}`, 86), topO: inA, svg, glow: C.blue };
  }

  // ---------------- CTA: open question ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.3));
  const tc = tapCycle(t, a - 0.1, 1.1);
  const [tx, ty] = TILES[TAPI];
  let svg = phoneTop(0, 0);
  svg += tapRing(tx, ty, tc.ring, C.ink);
  svg += placeFinger(fingerTop("wool", { id: "ck" }), tx, ty, tc.lift);
  const q = 0.5 + 0.5 * Math.sin(t * 6);
  svg += at(`<circle r="70" fill="${C.accent}"/>` + lbl("?", 0, 24, 72, C.bg, 1, "middle", 800), 830, 680, { s: k * (1 + 0.06 * q), o: k });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Do your gloves work on your ${hi("phone?", C.accent)}`, 86),
    topO: k, svg, glow: C.accent,
  };
}

function COVER(T) {
  const FC = 4, FR = 2, fx = COLS[FC], fy = ROWS[FR];
  let svg = grid({ hotCol: FC, hotRow: FR, dim: 0.5 });
  svg += scanRing(fx, fy, 1, 36);
  svg += placeFinger(fingerTop("wool", { id: "cv" }), fx, fy, 0);
  svg += meter(0.12, { state: "no" });
  svg = g(svg, { y: 110 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #19", C.accent) + headline(`Why doesn't your touchscreen work with ${hi("gloves on?", C.accent)}`, 84),
    svg, glow: C.red,
  };
}
