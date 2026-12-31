// Reel 047 — Why does your phone get hot? (evergreen, B rules, facts arm, follow CTA)
// First Reel under D10 (full-frame visual hook, playbook V14) and D11 (answer by second 8–10, V15).
// Idea: one giant phone fills the frame from the first frame on, glowing on a warm red-orange background,
// heat shimmer rising beside it and a thermometer climbing on its screen. The twist splits the thermometer
// into "warm: normal" and "too hot". The rule (unplug, move somewhere cooler, wait until it cools) is spoken
// by second ~9.7, and the whole frame cools from red to blue with it. Then the facts: what normally warms
// a phone, how it protects itself when it's too hot (charging slows or stops, screen dims, flash off),
// the signal weakening as radios drop into low power, and Apple's line that very hot conditions can
// permanently shorten battery life: so not in a hot car.
// Rules = B (B1, B2, B3, B5/D9), structure arm = facts, CTA = follow (experiment 11 / D8).
// Sources: Apple Support "If your iPhone or iPad gets too hot or too cold"; Google Pixel Phone Help
// "Help keep your Pixel phone from feeling too warm or hot" — quoted in script.json and outline.md.
// All phones, icons, thermometers and the car are our own drawings in the channel palette: no logos,
// no product shapes, no copied OS screens or warning screens. No temperatures are shown as readings.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

const ORANGE = C.accent, GREEN = C.green, BLUE = C.blue, RED = C.red, YEL = "#FFC94D", HOT = "#FF3B2F";
const HL = 112;            // headline size: about 1.5x the old default of 78 (D10)
const PX = 540, PY = 1150, PS = 2.5;           // the giant phone: centre and scale (500 x 1000 px)
const SX0 = PX - 86 * PS, SX1 = PX + 86 * PS;   // visible screen, x 325..755
const SY0 = PY - 186 * PS, SY1 = PY + 186 * PS;  // screen y 685..1615 (captions cover y 1105..1245)

// ---------- colour helpers ----------
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join(""); };

// full-frame background: hot (red/orange) at heat 1, cool (deep blue) at heat 0. Fills the whole frame (D10).
function backdrop(t, heat) {
  const top = mix("#0A1A33", "#3B0F14", heat), bot = mix("#15406E", "#A3361A", heat);
  const glowC = mix("#3D9BFF", "#FF6A2B", heat);
  const gy = 1150;
  return `<defs><linearGradient id="bgL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
    <radialGradient id="bgR" cx="0.5" cy="${gy / 1920}" r="0.6"><stop offset="0" stop-color="${glowC}" stop-opacity="0.55"/><stop offset="1" stop-color="${glowC}" stop-opacity="0"/></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#bgL)"/><rect width="1080" height="1920" fill="url(#bgR)"/>`;
}

// heat shimmer rising beside the phone (and over the lower frame)
function heatWaves(t, k) {
  if (k <= 0.01) return "";
  let s = "";
  const xs = [170, 255, 825, 910];
  xs.forEach((x0, i) => {
    let d = "";
    for (let y = 1700; y >= 640; y -= 24) {
      const x = x0 + 12 * Math.sin(y / 60 + t * 2.4 + i * 1.7);
      d += (y === 1700 ? "M" : "L") + ` ${x.toFixed(0)} ${y}`;
    }
    const col = i % 2 ? YEL : ORANGE;
    s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${0.42 * k}" stroke-dasharray="80 60" stroke-dashoffset="${((t * 70 + i * 37) % 140).toFixed(0)}"/>`;
  });
  return s;
}

function bigPhone(heat, content = "") {
  const glow = mix("#3D9BFF", HOT, heat);
  const sc = mix("#2F7BD0", "#FF5A2B", heat);
  return `<rect x="${PX - 86 * PS - 50}" y="${PY - 200 * PS - 50}" width="${172 * PS + 100}" height="${400 * PS + 100}" rx="150" fill="${glow}" opacity="${0.22 + 0.12 * heat}"/>` +
    at(phone({ screen: mix("#13284A", "#2A1418", heat) }), PX, PY, { s: PS }) +
    `<defs><linearGradient id="scrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc}" stop-opacity="0"/><stop offset="0.45" stop-color="${sc}" stop-opacity="0.18"/><stop offset="1" stop-color="${sc}" stop-opacity="0.75"/></linearGradient></defs>
    <rect x="${SX0 + 35}" y="${SY0 + 35}" width="${SX1 - SX0 - 70}" height="${SY1 - SY0 - 70}" rx="70" fill="url(#scrG)"/>` + content;
}

// thermometer centred at x, tube from y0 to y1 (bulb below y1); level 0..1
function thermo(x, y0, y1, level, color) {
  const h = y1 - y0, fillH = h * clamp(level);
  let ticks = "";
  for (let i = 1; i < 6; i++) ticks += `<line x1="${x + 40}" y1="${y0 + (h * i) / 6}" x2="${x + 62}" y2="${y0 + (h * i) / 6}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
  return `<rect x="${x - 34}" y="${y0 - 10}" width="68" height="${h + 40}" rx="34" fill="${C.bg}" stroke="${C.ink}" stroke-width="9"/>
    <rect x="${x - 18}" y="${y1 - fillH}" width="36" height="${fillH + 30}" rx="18" fill="${color}"/>
    <circle cx="${x}" cy="${y1 + 52}" r="56" fill="${C.bg}" stroke="${C.ink}" stroke-width="9"/>
    <circle cx="${x}" cy="${y1 + 52}" r="40" fill="${color}"/>${ticks}`;
}

// ---------- icons (centred at 0,0, about 120 px) ----------
const ic = {
  plug: (k = 0) => `<rect x="-34" y="-58" width="68" height="70" rx="14" fill="${C.ink}"/>
    <line x1="-16" y1="-58" x2="-16" y2="-90" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
    <line x1="16" y1="-58" x2="16" y2="-90" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
    <path d="M 0 12 V 70" stroke="${C.ink}" stroke-width="14" stroke-linecap="round" transform="translate(0 ${18 * k})"/>`,
  sun: (c = YEL) => { let r = `<circle r="34" fill="${c}"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; r += `<line x1="${Math.cos(a) * 48}" y1="${Math.sin(a) * 48}" x2="${Math.cos(a) * 66}" y2="${Math.sin(a) * 66}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`; } return r; },
  snow: (c = BLUE) => { let r = ""; for (let i = 0; i < 3; i++) r += `<line x1="0" y1="-58" x2="0" y2="58" stroke="${c}" stroke-width="12" stroke-linecap="round" transform="rotate(${i * 60})"/>`; return r + `<circle r="14" fill="${c}"/>`; },
  hourglass: (c = C.ink) => `<path d="M -40 -58 H 40 M -40 58 H 40 M -32 -58 C -32 -14 32 -14 32 0 C 32 14 -32 14 -32 58 M 32 -58 C 32 -14 -32 -14 -32 0 C -32 14 32 14 32 58" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
  coil: (c = C.ink) => `<ellipse rx="62" ry="22" cy="30" fill="none" stroke="${c}" stroke-width="10"/><ellipse rx="38" ry="12" cy="30" fill="none" stroke="${c}" stroke-width="8"/>
    <path d="M -20 -10 Q 0 -30 20 -10 M -34 -30 Q 0 -60 34 -30" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`,
  pad: (c = C.ink) => `<rect x="-64" y="-34" width="128" height="68" rx="34" fill="none" stroke="${c}" stroke-width="10"/>
    <line x1="-34" y1="-8" x2="-34" y2="8" stroke="${c}" stroke-width="9" stroke-linecap="round"/><line x1="-42" y1="0" x2="-26" y2="0" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="30" cy="-6" r="7" fill="${c}"/><circle cx="42" cy="8" r="7" fill="${c}"/>`,
  play: (c = C.ink) => `<rect x="-62" y="-44" width="124" height="88" rx="18" fill="none" stroke="${c}" stroke-width="10"/><path d="M -14 -22 L 22 0 L -14 22 Z" fill="${c}"/>`,
  camera: (c = C.ink) => `<rect x="-62" y="-36" width="124" height="80" rx="16" fill="none" stroke="${c}" stroke-width="10"/><rect x="-26" y="-52" width="52" height="20" rx="6" fill="${c}"/><circle cy="4" r="22" fill="none" stroke="${c}" stroke-width="10"/>`,
  update: (c = C.ink) => `<path d="M 44 -22 A 50 50 0 1 0 50 10" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M 30 -38 L 50 -20 L 26 -8" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><line x1="0" y1="-20" x2="0" y2="16" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M -14 4 L 0 18 L 14 4" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  shield: (c = GREEN) => `<path d="M 0 -64 L 52 -44 V 0 C 52 34 26 56 0 66 C -26 56 -52 34 -52 0 V -44 Z" fill="${c}"/>`,
  battery: (fill = 1, c = C.ink, fc = GREEN, cap = 1) => `<rect x="-70" y="-36" width="${140 * cap}" height="72" rx="14" fill="none" stroke="${c}" stroke-width="9"/>
    <rect x="${-70 + 140 * cap + 4}" y="-16" width="12" height="32" rx="5" fill="${c}"/>
    <rect x="-60" y="-26" width="${Math.max(0, (140 * cap - 20) * clamp(fill))}" height="52" rx="8" fill="${fc}"/>`,
  bolt: (c = YEL) => `<path d="M 8 -44 L -22 6 H 0 L -8 44 L 24 -8 H 2 Z" fill="${c}"/>`,
  flash: (c = C.ink) => `<rect x="-48" y="-48" width="96" height="96" rx="22" fill="none" stroke="${c}" stroke-width="9"/><path d="M 6 -30 L -16 4 H 2 L -6 30 L 18 -6 H 0 Z" fill="${c}"/>`,
  car: (c = C.ink) => `<path d="M -150 30 V -6 Q -150 -20 -132 -24 L -96 -30 L -60 -74 Q -50 -84 -34 -84 H 52 Q 68 -84 80 -72 L 116 -30 L 138 -24 Q 152 -18 152 -4 V 30 Z" fill="${C.bg2}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M -46 -30 L -24 -66 H 16 V -30 Z M 32 -30 V -66 H 60 L 92 -30 Z" fill="${mix("#13284A", "#FF6A2B", 0.5)}" opacity="0.8"/>
    <circle cx="-92" cy="34" r="28" fill="${C.bg}" stroke="${c}" stroke-width="10"/><circle cx="92" cy="34" r="28" fill="${C.bg}" stroke="${c}" stroke-width="10"/>`,
};
const tile = (inner, c = C.ink, w = 170, h = 150) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="28" fill="${C.bg}" opacity="0.85" stroke="${c}" stroke-width="6"/>${inner}`;
const tag = (str, color, size = 34) => {
  const w = str.length * size * 0.56 + 44;
  return `<rect x="${-w / 2}" y="${-size * 0.95}" width="${w}" height="${size * 1.6}" rx="${size * 0.8}" fill="${color}"/>` + lbl(str, 0, size * 0.28, size, C.bg, 1, "middle", 800);
};
const okBadge = (k, r = 40) => k <= 0 ? "" : g(badge(g(check(C.bg, k), { s: r / 34 }), GREEN, r), {});
const noBadge = (k, r = 40) => k <= 0 ? "" : g(badge(g(cross(C.bg), { s: r / 34 }), RED, r), { s: k });

function sigBars(n, color, dim = C.line) {
  let s = "";
  for (let i = 0; i < 4; i++) s += `<rect x="${-120 + i * 64}" y="${60 - (i + 1) * 46}" width="46" height="${(i + 1) * 46}" rx="10" fill="${i < n ? color : dim}"/>`;
  return s;
}

function SCENE(t, T) {
  const tw = T.start("twist"), py = T.start("pay"), f1 = T.start("f1"), f2 = T.start("f2"), f3 = T.start("f3"), f4 = T.start("f4"), ct = T.start("cta");

  // ---------------- HOOK: giant hot phone from frame 0 (no fade-in: D10) ----------------
  if (t < tw) {
    const heat = 1;
    const lvl = lerp(0.55, 0.85, ease.inOut(prog(t, 0, T.word("hook", "hot") + 0.3)));
    let svg = backdrop(t, heat) + heatWaves(t, 1);
    svg += bigPhone(heat, thermo(PX, SY0 + 40, 990, lvl, HOT));
    svg += at(`<circle r="64" fill="${HOT}"/>` + lbl("!", 0, 30, 92, C.ink), 690, 760, { s: 0.9 + 0.08 * Math.sin(t * 9) });
    return { top: headline(`Why does your phone get ${hi("hot", YEL)}?`, HL), svg, glow: ORANGE };
  }

  // ---------------- TWIST: warm is normal, too hot is not ----------------
  if (t < py) {
    const li = T.word("twist", "little"), no = T.word("twist", "normal"), too = T.word("twist", "Too"), nt = T.word("twist", "not");
    const lvl = t < too ? lerp(0.8, 0.42, ease.inOut(prog(t, tw, li + 0.5))) : lerp(0.42, 0.92, ease.out(prog(t, too, too + 0.5)));
    const heat = t < too ? 0.75 : 1;
    let svg = backdrop(t, heat) + heatWaves(t, heat);
    const zoneW = appear(t, li - 0.05, 0.3), zoneH = appear(t, too - 0.05, 0.3);
    let inner = thermo(450, SY0 + 40, 990, lvl, t < too ? ORANGE : HOT);
    if (zoneW > 0) inner += g(lbl("warm", 620, 930, 46, ORANGE) + at(okBadge(appear(t, no - 0.05, 0.35), 34), 620, 990, {}), { o: zoneW });
    if (zoneH > 0) inner += g(lbl("too hot", 615, 770, 46, HOT) + at(noBadge(appear(t, nt - 0.05, 0.35), 34), 620, 830, {}), { o: zoneH });
    svg += bigPhone(heat, inner);
    return { top: headline(`Warm is ${hi("normal", GREEN)}.<br>Too hot is ${hi("not", YEL)}.`, 104), svg, glow: ORANGE };
  }

  // ---------------- PAY (answer by ~9.7 s, D11): unplug, cooler, wait ----------------
  if (t < f1) {
    const un = T.word("pay", "unplug"), co = T.word("pay", "cooler"), ut = T.word("pay", "until"), cs = T.word("pay", "cools");
    const heat = 1 - ease.inOut(prog(t, co - 0.1, cs + 0.6));
    let svg = backdrop(t, heat) + heatWaves(t, heat);
    let inner = "";
    const rows = [
      [un, () => at(ic.plug(ease.out(prog(t, un + 0.1, un + 0.5))), 0, 8, { s: 0.55 }), "unplug", ORANGE],
      [co, () => at(ic.sun(YEL), -34, 0, { s: 0.36 }) + at(`<path d="M -10 0 H 14 M 6 -9 L 16 0 L 6 9" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 0, 0) + at(ic.snow(BLUE), 40, 0, { s: 0.34 }), "cooler spot", BLUE],
      [ut, () => at(ic.hourglass(C.ink), 0, 0, { s: 0.6 }), "let it cool", GREEN],
    ];
    rows.forEach(([w, icon, txt, col], i) => {
      const k = appear(t, w - 0.1, 0.35);
      if (k <= 0) return;
      const y = 760 + i * 122;
      inner += g(`<rect x="${SX0 + 14}" y="${y - 52}" width="${SX1 - SX0 - 28}" height="104" rx="28" fill="${C.bg}" opacity="0.88" stroke="${col}" stroke-width="6"/>` +
        at(icon(), SX0 + 78, y, { s: 1.1 }) + lbl(txt, SX0 + 168, y + 15, 42, C.ink, 1, "start", 800), { o: k });
    });
    svg += bigPhone(heat, inner);
    return { top: pill("THE RULE", YEL) + headline(`Too hot? ${hi("Unplug, cool it, wait.", YEL)}`, 96), topO: 1, svg, glow: heat > 0.5 ? ORANGE : BLUE };
  }

  // ---------------- F1: what normally warms it up ----------------
  if (t < f2) {
    const ws = ["Wireless", "gaming", "streaming", "camera", "update"].map(w => T.word("f1", w));
    const nm = T.word("f1", "normal");
    const heat = lerp(0.1, 0.6, ease.out(prog(t, f1, f1 + 1.2)));
    let svg = backdrop(t, heat) + heatWaves(t, heat * 0.6);
    let inner = "", svgT = "";
    const icons = [ic.coil, ic.pad, ic.play, ic.camera, ic.update];
    const names = ["wireless charging", "gaming", "streaming", "camera", "big update"];
    const pos = [[185, 720], [895, 720], [185, 880], [895, 880], [185, 1040]];
    icons.forEach((f, i) => {
      const k = appear(t, ws[i] - 0.08, 0.35);
      if (k <= 0) return;
      const [x, y] = pos[i];
      svgT += at(tile(g(f(C.ink), { y: -16, s: 0.82 }) + lbl(names[i], 0, 58, names[i].length > 10 ? 24 : 30, YEL, 1, "middle", 800), ORANGE, 230, 150), x, y, { s: k });
    });
    const nk = appear(t, nm - 0.1, 0.4);
    if (nk > 0) inner += at(okBadge(nk, 110), 540, 860, {}) + lbl("normal", 540, 1030, 56, GREEN, nk);
    svg += bigPhone(heat, inner) + svgT;
    return { top: pill("NORMAL", GREEN) + headline(`These ${hi("warm it up")}`, 104), topO: appear(t, f1, 0.3, ease.out), svg, glow: ORANGE };
  }

  // ---------------- F2: too hot -> it protects itself ----------------
  if (t < f3) {
    const pr = T.word("f2", "protects"), ch = T.word("f2", "Charging"), sl = T.word("f2", "slows"), sp = T.word("f2", "stops"),
      dm = T.word("f2", "dims"), fl = T.word("f2", "flash");
    const heat = 1;
    let svg = backdrop(t, heat) + heatWaves(t, 1);
    let inner = "";
    // screen dims: a dark veil over the screen, under the labels so they stay readable
    const dk = ease.inOut(prog(t, dm - 0.1, dm + 0.5));
    if (dk > 0) inner += `<rect x="${SX0}" y="${SY0}" width="${SX1 - SX0}" height="${SY1 - SY0}" rx="70" fill="#000" opacity="${0.5 * dk}"/>`;
    // the shield appears on "protects", then moves up and shrinks to make room
    const shk = appear(t, pr - 0.1, 0.4), up = ease.inOut(prog(t, ch - 0.2, ch + 0.3));
    if (shk > 0) inner += at(ic.shield(GREEN) + g(check(C.bg, ease.out(prog(t, pr, pr + 0.4))), { s: 1.1, y: -2 }), 540, lerp(820, 745, up), { s: shk * lerp(1.5, 0.75, up) });
    if (dk > 0) inner += at(tag("screen dims", YEL, 36), 540, 845, { s: appear(t, dm - 0.1, 0.35) });
    // charging: the fill grows, then slows and stops
    const ck = appear(t, ch - 0.1, 0.35);
    if (ck > 0) {
      const fill = t < sl ? lerp(0.2, 0.55, prog(t, ch, sl)) : t < sp ? lerp(0.55, 0.62, prog(t, sl, sp)) : 0.62;
      const paused = t > sp + 0.1;
      inner += g(at(ic.battery(fill, C.ink, paused ? YEL : GREEN) + at(ic.bolt(paused ? C.muted : YEL), 0, 0, { s: 0.7 }), 440, 960, { s: 1.15 }) +
        lbl(paused ? "charging paused" : "charging slower", 440, 1045, 28, paused ? YEL : C.ink, 1), { o: ck });
    }
    // flash off
    const fk = appear(t, fl - 0.1, 0.35);
    if (fk > 0) inner += at(ic.flash(C.ink) + slash(54, ease.out(prog(t, fl, fl + 0.4)), HOT), 665, 960, { s: fk * 1.15 }) + lbl("flash off", 665, 1045, 28, C.ink, fk);
    svg += bigPhone(heat, inner);
    return { top: pill("TOO HOT", HOT) + headline(`It ${hi("protects itself", YEL)}`, 104), topO: appear(t, f2, 0.3, ease.out), svg, glow: ORANGE };
  }

  // ---------------- F3: signal can weaken (radios in low power) ----------------
  if (t < f4) {
    const sg = T.word("f3", "signal"), wk = T.word("f3", "weaken"), lo = T.word("f3", "low");
    const heat = 1;
    let svg = backdrop(t, heat) + heatWaves(t, 1);
    const n = t < wk ? 4 : Math.max(1, 4 - Math.floor(prog(t, wk, wk + 0.9) * 3.99));
    let inner = at(sigBars(n, n > 2 ? GREEN : YEL), 560, 860, { s: 1.3 * appear(t, f3 - 0.05, 0.35) });
    const lk = appear(t, lo - 0.1, 0.35);
    if (lk > 0) inner += at(tag("low power", YEL, 40), 540, 1030, { s: lk });
    svg += bigPhone(heat, inner);
    return { top: headline(`Even your ${hi("signal", YEL)}`, HL), topO: appear(t, f3, 0.3, ease.out), svg, glow: ORANGE };
  }

  // ---------------- F4: Apple — heat can shorten battery life; not in a hot car ----------------
  if (t < ct) {
    const ap = T.word("f4", "Apple"), sh = T.word("f4", "shorten"), so = T.word("f4", "So"), car = T.word("f4", "car");
    const heat = 1;
    let svg = backdrop(t, heat) + heatWaves(t, 1);
    let inner = "";
    if (t < so) {
      const cap = lerp(1, 0.62, ease.inOut(prog(t, sh, sh + 0.9)));
      inner += at(ic.battery(0.9, C.ink, GREEN, cap), 525, 860, { s: 2.2 * appear(t, f4 - 0.05, 0.35) });
      inner += lbl("battery life", 540, 1000, 50, YEL, appear(t, sh, 0.3, ease.out)) + lbl("in very hot conditions", 540, 1055, 32, C.ink, appear(t, sh, 0.3, ease.out), "middle", 700);
      svg += bigPhone(heat, inner);
      return { top: pill("APPLE SAYS", YEL) + headline(`Heat can ${hi("shorten battery life", YEL)}`, 96), topO: appear(t, f4, 0.3, ease.out), svg, glow: ORANGE };
    }
    // the car: phone left on the dashboard in the sun
    const ck = appear(t, so - 0.05, 0.4);
    svg += at(ic.sun(YEL), 840, 760, { s: 1.5 * ck, r: t * 30 });
    svg += at(ic.car(C.ink), 520, 900, { s: 2.6 * ck });
    svg += at(`<rect x="-26" y="-44" width="52" height="88" rx="12" fill="${C.bg2}" stroke="${HOT}" stroke-width="7"/>`, 520, 760, { s: ck, r: -12 });
    svg += at(noBadge(appear(t, car - 0.05, 0.35), 70), 760, 1010, {});
    return { top: pill("APPLE SAYS", YEL) + headline(`Not in a ${hi("hot car", YEL)}`, HL), topO: 1, svg, glow: ORANGE };
  }

  // ---------------- CTA: follow ----------------
  const fo = T.word("cta", "Follow"), ev = T.word("cta", "every");
  let svg = backdrop(t, 0.6) + heatWaves(t, 0.3);
  const bk = appear(t, fo - 0.1, 0.4);
  const press = t > fo + 0.5 && t < fo + 0.75 ? 0.92 : 1;
  const done = t > fo + 0.7;
  svg += at(`<rect x="-230" y="-70" width="460" height="140" rx="70" fill="${done ? C.bg2 : C.accent}" stroke="${C.accent}" stroke-width="6"/>` +
    lbl(done ? "Following" : "+ Follow", 0, 20, 56, done ? C.accent : C.bg, 1, "middle", 800), 540, 760, { s: bk * press });
  for (let i = 0; i < 7; i++) {
    const k = appear(t, ev - 0.2 + i * 0.07, 0.25);
    if (k <= 0) continue;
    svg += at(`<rect x="-48" y="-48" width="96" height="96" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      g(phone({}), { s: 0.16 }), 213 + i * 109, 960, { s: k });
  }
  svg += lbl("one a day", 540, 1070, 34, YEL, appear(t, ev, 0.3, ease.out), "middle", 700);
  return { top: headline(`Follow for ${hi("one of these")} every day`, 96), svg, glow: C.accent };
}

function COVER(T) {
  const t = 0.9;
  let svg = backdrop(t, 1) + heatWaves(t, 1);
  svg += bigPhone(1, thermo(PX, SY0 + 40, 990, 0.85, HOT));
  svg += at(`<circle r="64" fill="${HOT}"/>` + lbl("!", 0, 30, 92, C.ink), 690, 760, {});
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #47", YEL) + headline(`Why does your phone get ${hi("hot", YEL)}?`, HL),
    svg, glow: ORANGE,
  };
}
