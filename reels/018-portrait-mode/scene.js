// Reel 018 — How portrait mode blurs the background.
// SCENE(t, T) returns {top, svg, html, glow, noCaptions, topO} for time t.
// One illustrated "photo" (generic person, trees, city lights at dusk) seen in three ways:
// the colour photo, its depth map (white = near, black = far) and the person mask.
// The background layers get blurred in proportion to their distance; the person stays sharp.

const NEAR = C.accent, DEPTH = C.blue, MASK = C.green;
const FX = 110, FY = 560, FW = 860, FH = 520;   // photo frame on screen
const HEAD = { x: 430, y: 268, rx: 72, ry: 84 }; // in frame coordinates

const label = (x, y, txt, color, size = 34, anchor = "start", o = 1) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" class="svgt" style="font-size:${size}px;font-weight:800" fill="${color}" opacity="${clamp(o)}">${txt}</text>`;
function tag(x, y, txt, color, size = 30, o = 1, anchor = "middle") {
  if (o <= 0) return "";
  const w = txt.length * size * 0.56 + 28, h = size + 18;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return `<g opacity="${clamp(o)}"><rect x="${x0}" y="${y - size * 0.82 - 9}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.bg}" opacity="0.88"/>` +
    label(x0 + w / 2, y, txt, color, size, "middle") + `</g>`;
}
const rnd = i => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); };
const okBadge = (k, r = 26) => badge(check(C.bg, k), C.green, r);
const noBadge = (r = 26) => badge(`<g transform="scale(0.7)">${cross(C.bg)}</g>`, C.red, r);

// ---------- defs: gradients + per-frame blur filters ----------
function defs(blur = {}, extra = "") {
  let f = "";
  for (const [id, sd] of Object.entries(blur)) {
    if (sd > 0.05) f += `<filter id="bl_${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${sd.toFixed(2)}"/></filter>`;
  }
  return `<defs>
    <clipPath id="fclip"><rect width="${FW}" height="${FH}" rx="28"/></clipPath>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17204A"/><stop offset="0.75" stop-color="#3E2F63"/><stop offset="1" stop-color="#6A3F5E"/></linearGradient>
    <linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3460"/><stop offset="1" stop-color="#394676"/></linearGradient>
    <linearGradient id="dgnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2E2E"/><stop offset="1" stop-color="#A4A4A4"/></linearGradient>
    <linearGradient id="leg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F4F4F4"/><stop offset="1" stop-color="#101010"/></linearGradient>
    <radialGradient id="glass" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#5A6FA8"/><stop offset="0.6" stop-color="#1A2547"/><stop offset="1" stop-color="#0A1022"/></radialGradient>
    ${f}${extra}</defs>`;
}
const fl = (s, id, sd) => (sd > 0.05 ? `<g filter="url(#bl_${id})">${s}</g>` : s);
const blurSet = k => ({ far: 13 * k, gnd: 5 * k, lit: 2.4 * k, mid: 7 * k });

// ---------- the scene, in frame coordinates (0..860, 0..520) ----------
const BUILDINGS = [[-20, 60, 140], [45, 50, 190], [100, 70, 120], [175, 45, 210], [225, 80, 150], [310, 60, 240],
  [375, 70, 170], [450, 55, 220], [510, 75, 130], [590, 60, 200], [655, 70, 160], [730, 55, 230], [790, 90, 140]];
const HORIZON = 382;

function farLayer(mode, sh) {
  if (mode === "mask") return `<rect x="-80" y="-80" width="1020" height="700" fill="#060606"/>`;
  const dx = 1.5 * sh;
  let s = mode === "depth" ? `<rect x="-80" y="-80" width="1020" height="${HORIZON + 80}" fill="#0E0E0E"/>`
    : `<rect x="-80" y="-80" width="1020" height="${HORIZON + 80}" fill="url(#sky)"/><ellipse cx="430" cy="${HORIZON}" rx="420" ry="90" fill="#FF8A5A" opacity="0.22"/>`;
  BUILDINGS.forEach(([x, w, h], i) => {
    s += `<rect x="${x + dx}" y="${HORIZON - h}" width="${w}" height="${h + 4}" fill="${mode === "depth" ? "#232323" : (i % 2 ? "#232C55" : "#2A3562")}"/>`;
    if (mode === "color") for (let r = 0; r < Math.floor(h / 26); r++) for (let c = 0; c < Math.floor(w / 18); c++) {
      if (rnd(i * 97 + r * 13 + c) > 0.62) s += `<rect x="${x + dx + 6 + c * 18}" y="${HORIZON - h + 10 + r * 26}" width="8" height="11" fill="#FFC870" opacity="0.85"/>`;
    }
  });
  return s;
}
function groundLayer(mode, sh) {
  if (mode === "mask") return "";
  return `<rect x="-80" y="${HORIZON}" width="1020" height="${FH - HORIZON + 80}" fill="url(#${mode === "depth" ? "dgnd" : "gnd"})" transform="translate(${3 * sh} 0)"/>`;
}
// string lights: a sagging wire with warm bulbs; blurred they turn into big soft discs (bokeh)
function lightsLayer(mode, k, sh) {
  if (mode === "mask") return "";
  const dx = 2 * sh, cols = ["#FFC870", "#FF9F5A", "#FFE09A"];
  const P = u => [lerp(-30, 890, u) + dx, (1 - u) * (1 - u) * 118 + 2 * (1 - u) * u * 232 + u * u * 108];
  let s = mode === "color" && k < 0.9 ? `<path d="M ${-30 + dx} 118 Q ${430 + dx} 232 ${890 + dx} 108" fill="none" stroke="#4A4060" stroke-width="2" opacity="${1 - k}"/>` : "";
  for (let i = 0; i <= 20; i++) {
    const [x, y] = P(i / 20);
    if (mode === "depth") { s += `<circle cx="${x}" cy="${y + 6}" r="5" fill="#2C2C2C"/>`; continue; }
    const r = lerp(6, 21, k), c = cols[i % 3];
    s += `<circle cx="${x}" cy="${y + 6}" r="${r}" fill="${c}" opacity="${lerp(0.95, 0.62, k)}"/>`;
  }
  for (let i = 0; i < 16; i++) {   // far street lights on the horizon
    const x = 20 + i * 55 + rnd(i) * 20, r = lerp(3, 12, k);
    if (mode === "depth") s += `<circle cx="${x + dx}" cy="${HORIZON - 4}" r="3" fill="#2A2A2A"/>`;
    else s += `<circle cx="${x + dx}" cy="${HORIZON - 4}" r="${r}" fill="${cols[(i + 1) % 3]}" opacity="${lerp(0.9, 0.5, k)}"/>`;
  }
  return s;
}
function tree(cx, ty, scale, mode) {
  const crown = mode === "depth" ? "#6E6E6E" : "#2C6E5E", hiC = mode === "depth" ? "#767676" : "#3D8B74", trunk = mode === "depth" ? "#6A6A6A" : "#4A3A35";
  return `<g transform="translate(${cx} ${ty}) scale(${scale})">
    <rect x="-12" y="40" width="24" height="170" fill="${trunk}"/>
    <circle cx="0" cy="0" r="88" fill="${crown}"/><circle cx="-62" cy="46" r="60" fill="${crown}"/><circle cx="62" cy="50" r="62" fill="${crown}"/>
    <circle cx="-22" cy="-26" r="42" fill="${hiC}"/><circle cx="40" cy="14" r="34" fill="${hiC}"/></g>`;
}
function midLayer(mode, sh) {
  if (mode === "mask") return "";
  return `<g transform="translate(${7 * sh} 0)">${tree(105, 225, 1, mode)}${tree(775, 205, 1.08, mode)}</g>`;
}
const JACKET = "M 222 540 C 228 455 285 410 360 398 C 382 395 402 402 430 424 C 458 402 478 395 500 398 C 575 410 632 455 638 540 Z";
const NECK = "M 402 330 L 458 330 L 463 404 L 397 404 Z";
const STRANDS = [[505, 196, 548, 150, 572, 138], [513, 222, 556, 196, 590, 196], [497, 180, 520, 128, 534, 104], [360, 200, 330, 160, 300, 150], [470, 170, 488, 130, 470, 98], [516, 250, 560, 240, 584, 252]];
function personLayer(mode, sh, { strands = 1, strandBlur = 0 } = {}) {
  const dx = 16 * sh;
  const fill = mode === "color" ? null : "#F2F2F2";
  const skin = fill || "#E8B08A", hair = fill || "#D9A04A", jacket = fill || NEAR, collar = fill || "#C9592F";
  let s = `<g transform="translate(${dx} 0)">`;
  s += `<path d="${NECK}" fill="${skin}"/>`;
  s += `<path d="${JACKET}" fill="${jacket}"/>`;
  if (!fill) s += `<path d="M 360 398 C 382 395 402 402 430 424 L 430 470 C 410 440 385 418 360 398 Z" fill="${collar}" opacity="0.6"/><path d="M 500 398 C 478 395 458 402 430 424 L 430 470 C 450 440 475 418 500 398 Z" fill="${collar}" opacity="0.6"/>`;
  s += `<ellipse cx="${HEAD.x}" cy="${HEAD.y - 18}" rx="${HEAD.rx + 12}" ry="${HEAD.ry + 10}" fill="${hair}"/>`;
  s += `<ellipse cx="${HEAD.x}" cy="${HEAD.y}" rx="${HEAD.rx}" ry="${HEAD.ry}" fill="${skin}"/>`;
  s += `<path d="M 356 250 C 372 190 470 178 506 246 C 478 214 400 210 356 250 Z" fill="${hair}"/>`;
  if (strands > 0 && mode === "color") {
    const st = STRANDS.map(([x0, y0, x1, y1, x2, y2]) => `<path d="M ${x0} ${y0} Q ${x1} ${y1} ${x2} ${y2}" fill="none" stroke="${hair}" stroke-width="3" stroke-linecap="round"/>`).join("");
    s += `<g opacity="${clamp(strands)}" ${strandBlur > 0.05 ? 'filter="url(#bl_hair)"' : ""}>${st}</g>`;
  }
  return s + `</g>`;
}
// full photo at blur level k (0 = all sharp, 1 = portrait), view shift sh (-1..1)
function photo(mode, k, sh = 0, opt = {}) {
  return fl(farLayer(mode, sh), "far", 13 * k) + fl(groundLayer(mode, sh), "gnd", 5 * k) + fl(lightsLayer(mode, k, sh), "lit", 2.4 * k) +
    fl(midLayer(mode, sh), "mid", 7 * k) + personLayer(mode, sh, opt);
}
// put frame-space content on screen; s scales about the frame centre
function framed(inner, { dx = 0, dy = 0, s = 1, o = 1, border = C.line, bw = 4, fill = null } = {}) {
  if (o <= 0) return "";
  return `<g transform="translate(${FX + FW / 2 + dx} ${FY + FH / 2 + dy}) scale(${s}) translate(${-FW / 2} ${-FH / 2})" opacity="${clamp(o)}">` +
    (fill ? `<rect width="${FW}" height="${FH}" rx="28" fill="${fill}"/>` : "") +
    `<g clip-path="url(#fclip)">${inner}</g><rect width="${FW}" height="${FH}" rx="28" fill="none" stroke="${border}" stroke-width="${bw}"/></g>`;
}
// frame coords -> screen coords
const sx = x => FX + x, sy = y => FY + y;

// tap-to-focus brackets around the face
function focusBox(s = 1, o = 1, color = "#FFD36A") {
  if (o <= 0) return "";
  const hw = 95, hh = 105, L = 30;
  const c = (x, y, ax, ay) => `M ${x + ax * L} ${y} L ${x} ${y} L ${x} ${y + ay * L}`;
  return g(`<path d="${c(-hw, -hh, 1, 1)} ${c(hw, -hh, -1, 1)} ${c(-hw, hh, 1, -1)} ${c(hw, hh, -1, -1)}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`,
    { x: sx(HEAD.x), y: sy(HEAD.y - 6), s, o });
}

// hook frame: the photo's background melts into blur (focus pull). tv < 0 = the end card, leading into t = 0.
function hookK(tv) { return tv >= 0 ? ease.inOut(prog(tv, 0.1, 1.15)) : 1 - ease.inOut(prog(tv, -1.15, -0.05)); }
function hookFrame(tv, { s = 1, dx = 0, fo = 1 } = {}) {
  const k = hookK(tv);
  const fs = tv >= 0 ? 1 + 0.28 * (1 - ease.out(prog(tv, 0, 0.45))) : 1 + 0.28 * ease.inOut(prog(tv, -0.45, 0));
  return defs(blurSet(k)) + framed(photo("color", k), { s, dx }) + focusBox(fs, fo);
}
const QTOP = () => headline(`How does portrait mode<br>${hi("blur the background?")}`, 76);

// small icons
function lensIcon(r, o = 1) {
  return `<g opacity="${o}"><circle r="${r + r * 0.18}" fill="#202B4A" stroke="${C.line}" stroke-width="${Math.max(2, r * 0.05)}"/><circle r="${r}" fill="url(#glass)"/>` +
    `<circle r="${r * 0.55}" fill="none" stroke="#7A8CC0" stroke-width="${Math.max(1.5, r * 0.03)}" opacity="0.6"/><circle cx="${-r * 0.3}" cy="${-r * 0.32}" r="${r * 0.16}" fill="#FFFFFF" opacity="0.35"/></g>`;
}
function chipIcon(color = C.blue) {
  let pins = "";
  for (let i = -2; i <= 2; i++) pins += `<rect x="${i * 14 - 3}" y="-46" width="6" height="12" fill="${color}"/><rect x="${i * 14 - 3}" y="34" width="6" height="12" fill="${color}"/><rect x="-46" y="${i * 14 - 3}" width="12" height="6" fill="${color}"/><rect x="34" y="${i * 14 - 3}" width="12" height="6" fill="${color}"/>`;
  return pins + `<rect x="-36" y="-36" width="72" height="72" rx="10" fill="${C.bg2}" stroke="${color}" stroke-width="5"/><text y="12" text-anchor="middle" class="svgt" style="font-size:30px;font-weight:800" fill="${color}">f(x)</text>`;
}
function netIcon(t, color = MASK) {
  const cols = [[-70, [-40, 0, 40]], [0, [-60, -20, 20, 60]], [70, [-40, 0, 40]]];
  let s = "";
  for (let c = 0; c < 2; c++) for (const y0 of cols[c][1]) for (const y1 of cols[c + 1][1]) s += `<line x1="${cols[c][0]}" y1="${y0}" x2="${cols[c + 1][0]}" y2="${y1}" stroke="${color}" stroke-width="2" opacity="0.35"/>`;
  cols.forEach(([x, ys], c) => ys.forEach((y, i) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 6 - c * 1.3 + i);
    s += `<circle cx="${x}" cy="${y}" r="11" fill="${C.bg2}" stroke="${color}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${4 + 3 * pulse}" fill="${color}" opacity="${0.4 + 0.6 * pulse}"/>`;
  }));
  return s;
}
function plate(x, y, w, h, o = 1) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${C.bg}" opacity="${0.9 * clamp(o)}" stroke="${C.line}" stroke-width="${3 * clamp(o)}"/>`; }

// magnifier for the payoff: head edge with stray hair, coarse depth-map blocks, smudged strands
const MAG = { x: 838, y: 800, r: 168 };
function magnifier(t, a, grid, smudge) {
  if (a <= 0) return { svg: "", extra: "" };
  const Z = 3.2, cx0 = 538, cy0 = 188;            // zoom around the hair on the right of the head (frame coords)
  const toZ = (x, y) => [(x - cx0) * Z, (y - cy0) * Z];
  const B = 56;                                    // one depth-map "pixel" on screen
  const insideHead = (x, y) => { const fx = x / Z + cx0, fy = y / Z + cy0; return ((fx - HEAD.x) / (HEAD.rx + 12)) ** 2 + ((fy - HEAD.y + 18) / (HEAD.ry + 10)) ** 2 <= 1; };
  let near = "", cells = "";
  for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
    const x = i * B, y = j * B;
    if (insideHead(x + B / 2, y + B / 2)) near += `<rect x="${x}" y="${y}" width="${B}" height="${B}"/>`;
    cells += `<rect x="${x}" y="${y}" width="${B}" height="${B}" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="${0.55 * grid}"/>`;
  }
  const hairPath = STRANDS.slice(0, 3).concat([STRANDS[4], STRANDS[5]]).map(([x0, y0, x1, y1, x2, y2]) => {
    const [a0, b0] = toZ(x0, y0), [a1, b1] = toZ(x1, y1), [a2, b2] = toZ(x2, y2);
    return `<path d="M ${a0} ${b0} Q ${a1} ${b1} ${a2} ${b2}" fill="none" stroke="#FFD98A" stroke-width="9" stroke-linecap="round"/>`;
  }).join("");
  const [hx, hy] = toZ(HEAD.x, HEAD.y - 18);
  const bg = `<rect x="-300" y="-300" width="600" height="600" fill="#3A2E60"/><circle cx="-60" cy="-120" r="70" fill="#FFC870" opacity="0.55"/><circle cx="110" cy="-30" r="80" fill="#FF9F5A" opacity="0.45"/><circle cx="60" cy="140" r="60" fill="#FFE09A" opacity="0.35"/>`;
  const head = `<ellipse cx="${hx}" cy="${hy}" rx="${(HEAD.rx + 12) * Z}" ry="${(HEAD.ry + 10) * Z}" fill="#D9A04A"/>`;
  const extra = `<clipPath id="magclip"><circle r="${MAG.r}"/></clipPath><clipPath id="nearclip">${near}</clipPath>`;
  let s = `<g transform="translate(${MAG.x} ${MAG.y}) scale(${a})"><g clip-path="url(#magclip)">${bg}${head}`;
  s += `<g ${smudge > 0.05 ? 'filter="url(#bl_hair)"' : ""}>${hairPath}</g>`;          // strands, smudged outside the near blocks
  s += `<g clip-path="url(#nearclip)">${hairPath}</g>`;                                 // sharp where the depth map says "near"
  s += `<g opacity="${0.22 * grid}" fill="#FFFFFF">${near}</g>${cells}`;
  s += `</g><circle r="${MAG.r}" fill="none" stroke="${C.ink}" stroke-width="7"/></g>`;
  return { svg: s, extra };
}

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), s4 = T.start("s4"),
    s5 = T.start("s5"), pay = T.start("pay");

  // ---------------- Hook ----------------
  if (t < tw) return { top: QTOP(), svg: hookFrame(t), glow: NEAR };

  // ---------------- Twist: not the lens, computed ----------------
  if (t < s1) {
    const lens = T.word("twist", "lens"), comp = T.word("twist", "computed");
    const a1 = appear(t, lens - 0.2, 0.35), a2 = appear(t, comp - 0.25, 0.35);
    // a scan line re-computes the blur across the photo
    const scan = ease.inOut(prog(t, comp - 0.2, comp + 0.9));
    let svg = defs(blurSet(1), `<clipPath id="scanL"><rect x="-10" y="-10" width="${scan * FW + 10}" height="${FH + 20}"/></clipPath>`);
    let inner = photo("color", 1);
    if (scan > 0 && scan < 1) inner += `<g clip-path="url(#scanL)"><g opacity="0.22">${Array.from({ length: 44 }, (_, i) => `<line x1="${i * 20}" y1="0" x2="${i * 20}" y2="${FH}" stroke="#FFFFFF" stroke-width="1"/>`).join("")}${Array.from({ length: 27 }, (_, i) => `<line x1="0" y1="${i * 20}" x2="${FW}" y2="${i * 20}" stroke="#FFFFFF" stroke-width="1"/>`).join("")}</g></g>` +
      `<rect x="${scan * FW - 3}" y="0" width="6" height="${FH}" fill="${DEPTH}"/>`;
    svg += framed(inner) + focusBox(1, 1 - a1 * 0.6);
    svg += g(lensIcon(46) + g(noBadge(24), { x: 44, y: 40 }), { x: sx(110), y: sy(105), s: a1 });
    svg += tag(sx(110), sy(205), "lens", C.ink, 28, a1);
    svg += g(chipIcon(DEPTH) + g(okBadge(1, 24), { x: 44, y: 40 }), { x: sx(750), y: sy(105), s: a2 });
    svg += tag(sx(750), sy(205), "software", DEPTH, 28, a2);
    return { top: headline(`Not the lens. ${hi("It's computed.", DEPTH)}`, 84), svg, glow: DEPTH };
  }

  // ---------------- s1: tiny lens, everything sharp ----------------
  if (t < s2) {
    const tiny = T.word("s1", "tiny"), every = T.word("s1", "everything"), sharp = T.word("s1", "sharp");
    const k = 1 - ease.inOut(prog(t, every - 0.3, sharp - 0.1));
    const ov = appear(t, s1 + 0.05, 0.35, ease.out) * (1 - ease.out(prog(t, every - 0.2, every + 0.3)));
    let svg = defs(blurSet(k)) + framed(photo("color", k));
    if (ov > 0) {
      const big = appear(t, s1 + 0.1, 0.4), sm = appear(t, tiny - 0.2, 0.35);
      svg += `<g opacity="${clamp(ov)}">${plate(FX + 40, FY + 40, FW - 80, FH - 80)}` +
        g(lensIcon(120), { x: sx(260), y: sy(240), s: big }) + label(sx(260), sy(450), "big camera lens", C.ink, 32, "middle", big) +
        g(`<rect x="-46" y="-46" width="92" height="92" rx="24" fill="#202B4A" stroke="${C.line}" stroke-width="3"/>` + lensIcon(14), { x: sx(620), y: sy(240), s: sm }) +
        label(sx(620), sy(450), "phone lens", NEAR, 32, "middle", sm) + label(sx(620), sy(330), "tiny", NEAR, 30, "middle", sm) + `</g>`;
    }
    const ok = appear(t, sharp - 0.15, 0.35);
    if (ok > 0) {
      svg += g(okBadge(ok), { x: sx(HEAD.x + 105), y: sy(150) }) + tag(sx(HEAD.x + 105), sy(212), "sharp", C.ink, 26, ok);
      svg += g(okBadge(ok), { x: sx(105), y: sy(130) }) + tag(sx(105), sy(192), "sharp", C.ink, 26, ok);
      svg += g(okBadge(ok), { x: sx(650), y: sy(60) }) + tag(sx(650), sy(122), "sharp", C.ink, 26, ok);
    }
    return { top: headline(`Tiny lens, so ${hi("everything is sharp")}`, 80), svg, glow: NEAR };
  }

  // ---------------- s2: STEP 1, measure depth (two views, split pixels) ----------------
  if (t < s3) {
    const two = T.word("s2", "two"), closer = T.word("s2", "closer"), split = T.word("s2", "split"), one = T.word("s2", "lens");
    const camA = appear(t, two - 0.2, 0.35);
    const flipOn = ease.out(prog(t, two, two + 0.4)) * (1 - ease.out(prog(t, split - 0.4, split)));
    const phase = Math.floor((t - two) * 2.6) % 2;        // flip between view 1 and view 2
    const sh = t > two ? (phase ? 1 : -1) * flipOn : 0;
    let svg = defs(blurSet(0)) + framed(photo("color", 0, sh));
    // cameras plate (top-left inside the frame)
    if (camA > 0) {
      const act = sh < 0 ? 0 : 1;
      svg += `<g opacity="${clamp(camA)}">${plate(sx(18), sy(18), 230, 92)}` +
        [0, 1].map(i => g(lensIcon(18) + `<circle r="27" fill="none" stroke="${DEPTH}" stroke-width="5" opacity="${act === i && flipOn > 0.2 ? 1 : 0}"/>`, { x: sx(70 + i * 70), y: sy(64) })).join("") +
        label(sx(190), sy(74), act === 0 ? "1" : "2", DEPTH, 34, "middle", flipOn > 0.2 ? 1 : 0) + `</g>`;
    }
    // shift arrows: near moves a lot, far barely moves
    const sa = appear(t, closer - 0.2, 0.35, ease.out) * flipOn;
    if (sa > 0) {
      const arrow = (x, y, len, color) => `<g opacity="${clamp(sa)}"><line x1="${x - len}" y1="${y}" x2="${x + len}" y2="${y}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>` +
        `<path d="M ${x - len + 16} ${y - 13} L ${x - len} ${y} L ${x - len + 16} ${y + 13} M ${x + len - 16} ${y - 13} L ${x + len} ${y} L ${x + len - 16} ${y + 13}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      svg += arrow(sx(430), sy(492), 70, NEAR) + tag(sx(430), sy(470) - 40, "near: big shift", NEAR, 28, sa);
      svg += arrow(sx(735), sy(372), 16, C.ink) + tag(sx(735), sy(330), "far: tiny shift", C.ink, 26, sa);
    }
    // split pixels panel
    const sp = appear(t, split - 0.3, 0.4, ease.out);
    if (sp > 0) {
      const gap = 10 * ease.out(prog(t, split + 0.2, split + 0.8));
      let px = "";
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        const x = c * 96 - 144, y = r * 96 - 96;
        px += `<rect x="${x - gap / 2}" y="${y}" width="${43}" height="88" rx="8" fill="${DEPTH}" opacity="0.85"/><rect x="${x + 45 + gap / 2}" y="${y}" width="${43}" height="88" rx="8" fill="${NEAR}" opacity="0.85"/>`;
      }
      const ol = appear(t, Math.min(one - 0.2, split + 0.5), 0.35);
      svg += `<g opacity="${clamp(sp)}">${plate(FX + 30, FY + 30, FW - 60, FH - 60)}</g>` +
        g(px, { x: sx(560), y: sy(255), s: sp }) +
        label(sx(560), sy(400), "every pixel → 2 halves", C.ink, 32, "middle", sp) +
        label(sx(560), sy(445), "= 2 views", DEPTH, 32, "middle", sp) +
        g(lensIcon(58), { x: sx(180), y: sy(245), s: ol }) + label(sx(180), sy(370), "one lens", NEAR, 32, "middle", ol);
    }
    const sub = t >= split - 0.3;
    return {
      top: pill("STEP 1", DEPTH) + headline(sub ? `One lens? ${hi("Split every pixel", DEPTH)}` : `Measure ${hi("depth", DEPTH)}: two views`, 80),
      topO: appear(t, s2, 0.3, ease.out), svg, glow: DEPTH,
    };
  }

  // ---------------- s3: the depth map ----------------
  if (t < s4) {
    const dm = T.word("s3", "depth"), br = T.word("s3", "white"), dk = T.word("s3", "black");
    const wipe = ease.inOut(prog(t, dm - 0.35, dm + 0.6));
    let svg = defs(blurSet(0), `<clipPath id="wipe"><rect x="-10" y="-10" width="${wipe * FW + 10}" height="${FH + 20}"/></clipPath>`);
    let inner = photo("color", 0) + `<g clip-path="url(#wipe)">${photo("depth", 0)}</g>`;
    if (wipe > 0 && wipe < 1) inner += `<rect x="${wipe * FW - 3}" y="0" width="6" height="${FH}" fill="${DEPTH}"/>`;
    svg += framed(inner, { border: wipe > 0.5 ? DEPTH : C.line });
    const lg = appear(t, br - 0.3, 0.35, ease.out);
    if (lg > 0) svg += `<g opacity="${clamp(lg)}">${plate(sx(560), sy(420), 270, 78)}<rect x="${sx(580)}" y="${sy(448)}" width="140" height="24" rx="6" fill="url(#leg)" stroke="${C.line}" stroke-width="2"/>` +
      label(sx(580), sy(442), "near", C.ink, 22) + label(sx(720), sy(442), "far", C.muted, 22, "end") + label(sx(735), sy(470), "depth", DEPTH, 24) + `</g>`;
    svg += tag(sx(HEAD.x), sy(130) - 10, "white = near", C.ink, 30, appear(t, br - 0.1, 0.3));
    svg += tag(sx(640), sy(70), "black = far", C.muted, 30, appear(t, dk - 0.1, 0.3));
    return { top: headline(`The ${hi("depth map", DEPTH)}`, 84), svg, glow: DEPTH };
  }

  // ---------------- s4: STEP 2, a neural network finds the person ----------------
  if (t < s5) {
    const nn = T.word("s4", "neural"), cut = T.word("s4", "cuts");
    const m = ease.inOut(prog(t, s4 + 0.1, s4 + 0.7));
    let svg = defs(blurSet(0));
    let inner = `<g opacity="${1 - m}">${photo("depth", 0)}</g><g opacity="${m}">${photo("mask", 0)}</g>`;
    // tracing outline around the person
    const tr = ease.inOut(prog(t, cut - 0.3, cut + 0.9));
    if (tr > 0) inner += `<g fill="none" stroke="${MASK}" stroke-width="6" stroke-linejoin="round" pathLength="100" stroke-dasharray="${100 * tr} 100">` +
      `<path d="${JACKET}" pathLength="100" stroke-dasharray="${100 * tr} 100"/><ellipse cx="${HEAD.x}" cy="${HEAD.y - 18}" rx="${HEAD.rx + 12}" ry="${HEAD.ry + 10}" pathLength="100" stroke-dasharray="${100 * tr} 100"/></g>`;
    svg += framed(inner, { border: m > 0.5 ? MASK : DEPTH });
    const na = appear(t, nn - 0.25, 0.4);
    svg += g(`<rect x="-110" y="-90" width="220" height="180" rx="22" fill="${C.bg}" opacity="0.9" stroke="${C.line}" stroke-width="3"/>` + netIcon(t), { x: sx(140), y: sy(120), s: na });
    svg += tag(sx(140), sy(250), "trained to find people", MASK, 26, na);
    svg += tag(sx(700), sy(300), "person", MASK, 30, appear(t, cut + 0.2, 0.3));
    return { top: pill("STEP 2", MASK) + headline(`Find the ${hi("person", MASK)}`, 84), topO: appear(t, s4, 0.3, ease.out), svg, glow: MASK };
  }

  // ---------------- s5: STEP 3, blur by distance (layers peel apart) ----------------
  if (t < pay) {
    const bl = T.word("s5", "blurred"), far = T.word("s5", "farther"), subj = T.word("s5", "subject");
    const peel = ease.inOut(prog(t, s5 + 0.05, s5 + 0.8)) * (1 - ease.inOut(prog(t, subj + 0.15, pay - 0.05)));
    const k = ease.inOut(prog(t, bl - 0.3, far + 0.2));
    const kFar = k, kMid = k * ease.inOut(prog(t, bl, far + 0.4));
    let svg = defs({ far: 13 * kFar, gnd: 5 * kFar, lit: 2.4 * kFar, mid: 7 * kMid });
    const back = fl(farLayer("color", 0), "far", 13 * kFar) + fl(groundLayer("color", 0), "gnd", 5 * kFar) + fl(lightsLayer("color", kFar, 0), "lit", 2.4 * kFar);
    const mid = fl(midLayer("color", 0), "mid", 7 * kMid);
    const front = personLayer("color", 0);
    const bc = peel > 0.02 ? NEAR : C.line;
    svg += framed(back, { dx: 70 * peel, dy: -34 * peel, s: 1 - 0.16 * peel, border: peel > 0.02 ? C.muted : C.line, bw: 3 });
    svg += framed(mid, { dx: 30 * peel, dy: -12 * peel, s: 1 - 0.08 * peel, border: peel > 0.02 ? "#3D8B74" : "none", bw: 3, fill: peel > 0.02 ? `rgba(255,255,255,${0.04 * peel})` : null, o: 1 });
    svg += framed(front, { dx: -14 * peel, dy: 14 * peel, s: 1 - 0.04 * peel, border: peel > 0.02 ? bc : "none", bw: 3 });
    const la = clamp(peel * 1.6 - 0.4);
    svg += tag(sx(800), sy(40), "far: most blur", C.ink, 26, la * appear(t, bl, 0.3), "end");
    svg += tag(sx(830), sy(250), "trees: some blur", C.ink, 26, la * appear(t, far - 0.3, 0.3), "end");
    svg += tag(sx(200), sy(500), "subject: sharp", NEAR, 28, la);
    return { top: pill("STEP 3", NEAR) + headline(`Blur by ${hi("distance")}`, 84), topO: appear(t, s5, 0.3, ease.out), svg, glow: NEAR };
  }

  // ---------------- Payoff: why stray hairs can get blurred ----------------
  if (t < T.narrationEnd) {
    const hairW = T.word("pay", "hair"), px = T.word("pay", "pixels"), fine = T.word("pay", "fine");
    const a = ease.out(prog(t, hairW - 0.3, hairW + 0.3));
    const grid = ease.out(prog(t, px - 0.4, px + 0.2));
    const smudge = ease.inOut(prog(t, fine - 0.2, fine + 0.6));
    const mg = magnifier(t, a, grid, smudge);
    let svg = defs({ ...blurSet(1), hair: 6 * smudge }, mg.extra || "");
    const sh = ease.inOut(prog(t, pay - 0.1, hairW + 0.1));
    const fs = 1 - 0.2 * sh, fdx = -110 * sh;
    svg += framed(photo("color", 1, 0, { strandBlur: smudge }), { s: fs, dx: fdx });
    // link from the hair on the photo to the magnifier
    const hx = 540 + fdx + (540 - FW / 2) * fs, hy = FY + FH / 2 + (178 - FH / 2) * fs;
    if (a > 0) svg += `<circle cx="${hx}" cy="${hy}" r="${42 * a}" fill="none" stroke="${C.ink}" stroke-width="5"/>` +
      `<line x1="${hx + 40}" y1="${hy}" x2="${MAG.x - MAG.r}" y2="${MAG.y - 30}" stroke="${C.ink}" stroke-width="5" opacity="${a}"/>`;
    svg += mg.svg || "";
    svg += tag(MAG.x - 40, MAG.y + MAG.r + 48, "1 block = 1 depth pixel", C.ink, 26, grid);
    svg += tag(MAG.x - 40, MAG.y - MAG.r - 24, "strand < 1 block", NEAR, 26, appear(t, fine - 0.1, 0.3));
    return { top: headline(`Why ${hi("hair")} can get blurred`, 84), topO: appear(t, pay, 0.3, ease.out), svg, glow: NEAR };
  }

  // ---------------- End card: the photo grows back and un-blurs into the first frame (seamless loop) ----------------
  const tv = t - T.total;
  const back = ease.inOut(prog(t, T.narrationEnd, T.narrationEnd + 0.45));
  const mgOut = 1 - ease.out(prog(t, T.narrationEnd, T.narrationEnd + 0.3));
  const mg = magnifier(t, mgOut, 1, 1);
  let svg = hookFrame(tv, { s: lerp(0.8, 1, back), dx: lerp(-110, 0, back), fo: ease.out(prog(t, T.narrationEnd + 0.2, T.narrationEnd + 0.6)) });
  if (mgOut > 0) svg += `<defs>${mg.extra}<filter id="bl_hair" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>` + mg.svg;
  return { noCaptions: true, top: QTOP(), topO: ease.out(prog(t, T.narrationEnd, T.narrationEnd + 0.5)), svg, glow: NEAR };
}

function COVER(T) {
  // left half: the depth map; right half: the finished portrait
  const half = `<clipPath id="halfL"><rect x="-10" y="-10" width="${FW / 2 + 10}" height="${FH + 20}"/></clipPath>`;
  const inner = photo("color", 1) + `<g clip-path="url(#halfL)">${photo("depth", 0)}</g><rect x="${FW / 2 - 3}" y="0" width="6" height="${FH}" fill="${DEPTH}"/>`;
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #18", C.accent) + headline(`How does portrait mode ${hi("blur the background?")}`, 92),
    svg: defs(blurSet(1), half) + framed(inner, { dy: 150 }) + tag(sx(215), sy(640), "depth map", DEPTH, 30) + tag(sx(645), sy(640), "portrait", NEAR, 30),
    glow: NEAR,
  };
}
