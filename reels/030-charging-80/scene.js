// Reel 030 — Why does your phone stop charging at 80%?
// Idea: the phone isn't broken, it's waiting. A full charge held for hours wears the battery, so the phone
// pauses near 80 percent, learns when you usually unplug (about 14 days), and tops up just before then.
// Apple Support 108055 (Optimized Battery Charging on iPhone) and Google Pixel Help 6090612 (Adaptive
// Charging). Our own battery, graph and card drawings; no logos, no copies of real settings screens.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 26, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);
const noBadge = (r = 26) => badge(g(cross(C.bg), { s: r / 34 }), C.red, r);
const CHG = C.green, HOLD = C.blue, WEAR = C.accent;

// ---------- drawings ----------
function bolt(color, s = 1) {
  return g(`<path d="M 8 -40 L -22 6 L -2 6 L -10 40 L 22 -8 L 2 -8 Z" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`, { s });
}
function pauseIcon(color = HOLD) { // centred, r 34
  return `<circle r="34" fill="${color}"/><rect x="-14" y="-16" width="9" height="32" rx="3" fill="${C.bg}"/><rect x="5" y="-16" width="9" height="32" rx="3" fill="${C.bg}"/>`;
}
// big battery, centred at 0,0, 220 x 380 body; fill from the bottom
function bigBat(level, color, { pause = 0, glow = 0, pct = null, plug = 1, mark80 = 0 } = {}) {
  const lv = clamp(level), ih = 348, h = ih * lv;
  let s = "";
  if (glow > 0) s += `<rect x="-130" y="-210" width="260" height="420" rx="46" fill="${color}" opacity="${0.16 * glow}"/>`;
  if (plug > 0) s += `<g opacity="${plug}"><line x1="0" y1="190" x2="0" y2="232" stroke="${C.muted}" stroke-width="12" stroke-linecap="round"/>
      <rect x="-26" y="226" width="52" height="34" rx="9" fill="${C.muted}"/></g>`;
  s += `<rect x="-45" y="-214" width="90" height="28" rx="8" fill="${C.ink}"/>
    <rect x="-110" y="-190" width="220" height="380" rx="34" fill="${C.bg2}" stroke="${C.ink}" stroke-width="10"/>
    <rect x="-94" y="${174 - h}" width="188" height="${h}" rx="20" fill="${color}"/>`;
  if (mark80 > 0) s += `<line x1="-124" y1="${174 - ih * 0.8}" x2="124" y2="${174 - ih * 0.8}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="12 10" opacity="${0.8 * mark80}"/>`;
  s += g(bolt(C.ink), { y: 0, s: 1.25, o: 0.85 });
  if (pause > 0) s += at(pauseIcon(), 108, -176, { s: pause });
  if (pct !== false) s += lbl(`${pct ?? Math.round(lv * 100)}%`, 0, 318, 60, C.ink, 1, "middle", 800);
  return s;
}
function clockIcon(h, m, color = C.ink, r = 46) { // analogue face, hands at h:m
  const ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI - Math.PI / 2, am = m / 60 * 2 * Math.PI - Math.PI / 2;
  return `<circle r="${r}" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>
    <line x1="0" y1="0" x2="${r * 0.5 * Math.cos(ah)}" y2="${r * 0.5 * Math.sin(ah)}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="${r * 0.74 * Math.cos(am)}" y2="${r * 0.74 * Math.sin(am)}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
    <circle r="6" fill="${color}"/>`;
}
function pin(color = C.accent, inner = "") { // map pin, tip at 0,0, 90 wide
  return `<path d="M 0 0 C -18 -34 -45 -54 -45 -86 A 45 45 0 0 1 45 -86 C 45 -54 18 -34 0 0 Z" fill="${color}"/>
    <circle cx="0" cy="-86" r="24" fill="${C.bg}"/>${g(inner, { y: -86 })}`;
}
function houseGlyph(color = C.ink) {
  return `<path d="M -14 4 L 0 -10 L 14 4 M -9 0 V 12 H 9 V 0" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function suitcase(color = C.ink) { // centred, 120 x 96
  return `<path d="M -24 -48 V -62 H 24 V -48" fill="none" stroke="${color}" stroke-width="8" stroke-linejoin="round"/>
    <rect x="-60" y="-48" width="120" height="96" rx="16" fill="${C.bg2}" stroke="${color}" stroke-width="8"/>
    <line x1="-30" y1="-48" x2="-30" y2="48" stroke="${color}" stroke-width="6"/><line x1="30" y1="-48" x2="30" y2="48" stroke="${color}" stroke-width="6"/>`;
}
function bookmark(k) {
  return `<path d="M -70 -100 H 70 V 100 L 0 50 L -70 100 Z" fill="${C.accent}" stroke="${C.accent}" stroke-width="10" stroke-linejoin="round" transform="scale(${k})"/>`;
}

// ---------- the overnight graph (illustration) ----------
// plot x 150..930 = 11 pm .. 7 am (97.5 px per hour), y 1000 = 0 %, 640 = 100 %
const GX0 = 150, GX1 = 930, GY0 = 1025, GY1 = 680;
const gx = hr => GX0 + (GX1 - GX0) * (hr / 8);           // hr: hours after 11 pm
const gy = p => GY0 - (GY0 - GY1) * (p / 100);
const CURVE = [[0, 28], [1.5, 80], [6, 80], [7, 100], [8, 100]]; // full one hour before unplug (Google)
function curvePts(u) { // points up to fraction u of the night
  const xEnd = 8 * clamp(u), pts = [];
  for (let i = 0; i < CURVE.length; i++) {
    const [h, p] = CURVE[i];
    if (h <= xEnd) { pts.push([h, p]); continue; }
    const [h0, p0] = CURVE[i - 1];
    pts.push([xEnd, lerp(p0, p, (xEnd - h0) / (h - h0))]);
    break;
  }
  return pts;
}
function graph(u, { o = 1, bracket = 0, labels = 1, holdK = 0 } = {}) {
  const pts = curvePts(u);
  let s = `<line x1="${GX0}" y1="${GY0}" x2="${GX1}" y2="${GY0}" stroke="${C.line}" stroke-width="6"/>
    <line x1="${GX0}" y1="${gy(80)}" x2="${GX1}" y2="${gy(80)}" stroke="${C.line}" stroke-width="4" stroke-dasharray="10 10"/>
    <line x1="${GX0}" y1="${gy(100)}" x2="${GX1}" y2="${gy(100)}" stroke="${C.line}" stroke-width="4" stroke-dasharray="10 10"/>`;
  s += lbl("80%", GX0 - 14, gy(80) + 11, 30, C.muted, labels, "end", 800) + lbl("100%", GX0 - 14, gy(100) + 11, 30, C.muted, labels, "end", 800);
  s += lbl("plug in", gx(0), GY0 + 44, 30, C.muted, labels, "middle", 800) + lbl("unplug", gx(8), GY0 + 44, 30, C.muted, labels, "middle", 800);
  s += lbl("overnight (example)", 540, GY0 + 44, 26, C.muted, labels * 0.8, "middle", 700);
  if (pts.length > 1) {
    const d = pts.map(([h, p], i) => `${i ? "L" : "M"} ${gx(h).toFixed(1)} ${gy(p).toFixed(1)}`).join(" ");
    const last = pts[pts.length - 1];
    s += `<path d="${d} L ${gx(last[0]).toFixed(1)} ${GY0} L ${gx(0)} ${GY0} Z" fill="${CHG}" opacity="0.14"/>`;
    s += `<path d="${d}" fill="none" stroke="${CHG}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<circle cx="${gx(last[0])}" cy="${gy(last[1])}" r="14" fill="${C.ink}"/>`;
  }
  if (holdK > 0) s += `<rect x="${gx(1.5)}" y="${gy(80) - 34}" width="${gx(6) - gx(1.5)}" height="68" rx="20" fill="${HOLD}" opacity="${0.18 * holdK}"/>` +
    at(pauseIcon(), (gx(1.5) + gx(6)) / 2, gy(80) - 64, { s: 0.8 * holdK }) + lbl("holds at 80%", (gx(1.5) + gx(6)) / 2, gy(80) + 70, 32, HOLD, holdK, "middle", 800);
  if (bracket > 0) {
    const y = gy(100) - 40, x0 = gx(7), x1 = gx(8);
    s += `<g opacity="${clamp(bracket)}"><path d="M ${x0} ${y + 16} V ${y} H ${x1} V ${y + 16}" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linejoin="round"/>
      ${lbl("≈ 1 h", (x0 + x1) / 2, y - 14, 34, C.accent, 1, "middle", 800)}${lbl("Google, Pixel", (x0 + x1) / 2 - 20, y - 52, 24, C.muted, 1, "middle", 700)}</g>`;
  }
  return `<g opacity="${clamp(o)}">${s}</g>`;
}

// ---------- 14-day grid (illustration) ----------
function dayGrid(t, t0, t1, learnK) {
  let s = "";
  const cw = 112, ch = 96, x0 = 540 - 3.5 * cw, y0 = 680;
  for (let i = 0; i < 14; i++) {
    const r = Math.floor(i / 7), c = i % 7;
    const x = x0 + c * cw + cw / 2, y = y0 + r * (ch + 24) + ch / 2;
    const k = appear(t, lerp(t0, t1, i / 13), 0.25, ease.out);
    const lit = k > 0;
    s += `<rect x="${x - 48}" y="${y - 42}" width="96" height="84" rx="16" fill="${lit ? C.bg2 : C.bg}" stroke="${lit ? HOLD : C.line}" stroke-width="4"/>`;
    s += lbl(`${i + 1}`, x - 30, y - 14, 22, C.muted, 1, "middle", 700);
    // a little night bar with the unplug dot at the same spot every day
    s += `<rect x="${x - 34}" y="${y + 6}" width="68" height="12" rx="6" fill="${C.line}"/>`;
    if (lit) s += `<rect x="${x - 34}" y="${y + 6}" width="${68 * k}" height="12" rx="6" fill="${CHG}" opacity="0.7"/>
      <circle cx="${x + 26}" cy="${y + 12}" r="${10 * k}" fill="${C.accent}"/>`;
  }
  if (learnK > 0) { // dashed line through the unplug dots: same time, learned
    const xs = x0 + 6 * cw + cw / 2 + 26;
    s += `<line x1="${x0 + cw / 2 + 26}" y1="${y0 + ch / 2 + 12}" x2="${x0 + cw / 2 + 26 + (xs - x0 - cw / 2 - 26) * learnK}" y2="${y0 + ch / 2 + 12}" stroke="${C.accent}" stroke-width="4" stroke-dasharray="8 8"/>`;
  }
  return s;
}

// ---------- notification card (our own design) ----------
function notif(k, nowK, t) {
  const y = 760;
  let s = `<rect x="200" y="${y}" width="680" height="150" rx="34" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>`;
  s += at(bigBat(0.8, HOLD, { plug: 0, pct: false }), 270, y + 75, { s: 0.22 });
  s += lbl("Charging on hold", 330, y + 62, 36, C.ink, 1, "start", 800);
  s += lbl("Full by 6:00 (example)", 330, y + 110, 30, C.muted, 1, "start", 700);
  let b = "";
  if (nowK > 0) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 9);
    b = at(`<rect x="-150" y="-40" width="300" height="80" rx="40" fill="${C.accent}"/><rect x="-158" y="-48" width="316" height="96" rx="48" fill="none" stroke="${C.accent}" stroke-width="4" opacity="${0.5 * pulse}"/>` +
      lbl("Charge Now", 0, 12, 36, C.bg, 1, "middle", 800), 540, y + 230, { s: nowK });
  }
  return `<g opacity="${clamp(k)}" transform="translate(0 ${lerp(-40, 0, clamp(k))})">${s}</g>` + b;
}

const HOOKTOP = (s = 84) => headline(`Why does your phone stop charging at ${hi("80%")}?`, s);
const BX = 540, BY = 845, BS = 0.85;

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), tr = T.start("travel"),
    tp = T.start("tip"), ct = T.start("cta");

  // ---------------- Hook: the battery fills, then stops at 80 ----------------
  if (t < tw) {
    const e80 = T.word("hook", "80");
    const lv = lerp(0.34, 0.8, ease.out(prog(t, 0, e80)));
    const ps = appear(t, e80 - 0.05, 0.35);
    let svg = at(bigBat(lv, lv >= 0.79 ? HOLD : CHG, { pause: ps, glow: 1, mark80: ps }), BX, BY, { s: BS });
    const q = appear(t, e80 + 0.25, 0.35);
    svg += at(`<circle r="46" fill="${C.accent}"/>` + lbl("?", 0, 17, 54, C.bg, 1, "middle", 800), 790, 700, { s: q, r: 8 * Math.sin(t * 5) });
    return { top: HOOKTOP(), svg, glow: ps > 0.5 ? HOLD : CHG };
  }

  // ---------------- Twist: not broken, waiting for you ----------------
  if (t < s1) {
    const br = T.word("twist", "broken"), wt = T.word("twist", "waiting"), yu = T.word("twist", "you");
    let svg = at(bigBat(0.8, HOLD, { pause: 1, glow: 1, mark80: 1 }), BX, BY, { s: BS });
    const bk = appear(t, br - 0.2, 0.3) * (1 - prog(t, wt - 0.1, wt + 0.25));
    if (bk > 0) svg += at(`<rect x="-110" y="-34" width="220" height="68" rx="34" fill="${C.bg2}" stroke="${C.red}" stroke-width="5"/>` +
      lbl("broken?", 0, 12, 36, C.red, 1, "middle", 800) + (t > br + 0.17 ? g(slash(110, prog(t, br + 0.15, br + 0.45), C.red), { s: 0.9 }) : ""), 300, 690, { s: bk });
    const wk = appear(t, wt - 0.1, 0.35);
    if (wk > 0) svg += at(`<rect x="-120" y="-34" width="240" height="68" rx="34" fill="${C.bg2}" stroke="${HOLD}" stroke-width="5"/>` +
      lbl("waiting", -16, 12, 36, HOLD, 1, "middle", 800) + `<circle cx="78" cy="2" r="6" fill="${HOLD}" opacity="${0.4 + 0.6 * ((t * 3) % 1 > 0.33)}"/><circle cx="98" cy="2" r="6" fill="${HOLD}" opacity="${0.4 + 0.6 * ((t * 3) % 1 > 0.66)}"/>`, 300, 690, { s: wk });
    const yk = appear(t, yu - 0.15, 0.4);
    if (yk > 0) svg += at(clockIcon(7, 0, C.accent, 52) + lbl("you", 0, 96, 34, C.accent, 1, "middle", 800), 810, 720, { s: yk });
    return { top: headline(`Not broken. It's ${hi("waiting", HOLD)}`, 84), svg, glow: HOLD };
  }

  // ---------------- Step 1: full for hours = wear; so it pauses at 80 ----------------
  if (t < s2) {
    const hr = T.word("s1", "hours"), we = T.word("s1", "wear"), so = T.word("s1", "so"), ip = T.word("s1", "iphone"),
      pa = T.word("s1", "pause"), e80 = T.word("s1", "80");
    const sw = ease.inOut(prog(t, so - 0.1, so + 0.5)); // switch from "100% for hours" to "pause at 80"
    let svg = "";
    // left: full battery, hours tick by, wear meter grows
    const lft = 1 - 0.55 * sw;
    svg += at(bigBat(1, WEAR, { glow: 1 - sw, plug: 1 }), 330, 830, { s: 0.72, o: lft });
    const ck = appear(t, hr - 0.2, 0.35);
    if (ck > 0) svg += at(clockIcon(((t - hr) * 3) % 12, ((t - hr) * 180) % 60, C.ink, 40), 330, 610, { s: ck, o: lft });
    const wk = ease.out(prog(t, we - 0.1, we + 0.9));
    svg += `<g opacity="${clamp(appear(t, we - 0.2, 0.3, ease.out) * lft)}">` + lbl("wear", 460, 790, 32, WEAR, 1, "start", 800) +
      `<rect x="420" y="760" width="28" height="200" rx="14" fill="${C.line}"/><rect x="420" y="${960 - 200 * wk}" width="28" height="${200 * wk}" rx="14" fill="${WEAR}"/></g>`;
    // right: the same phone pausing at 80
    const rk = appear(t, so - 0.05, 0.4);
    if (rk > 0) {
      const pk = appear(t, pa - 0.1, 0.35);
      svg += at(bigBat(0.8, HOLD, { pause: pk, glow: pk, mark80: pk }), 750, 830, { s: 0.72 * rk });
      svg += lbl("iPhone (Apple)", 750, 610, 30, C.muted, appear(t, ip - 0.1, 0.3, ease.out), "middle", 800);
      svg += at(okBadge(appear(t, e80, 0.4, ease.out), 26), 880, 700, { o: appear(t, e80 - 0.05, 0.3) });
    }
    return { top: pill("STEP 1", HOLD) + headline(`Hours at 100% ${hi("wear the battery", WEAR)}`, 80), topO: appear(t, s1, 0.3, ease.out), svg, glow: sw > 0.5 ? HOLD : WEAR };
  }

  // ---------------- Step 2: it learns when you unplug (about 14 days) ----------------
  if (t < s3) {
    const le = T.word("s2", "learns"), un = T.word("s2", "unplug"), tk = T.word("s2", "takes"), wk = T.word("s2", "weeks");
    let svg = dayGrid(t, le - 0.2, wk + 0.1, ease.out(prog(t, un - 0.1, un + 0.8)));
    const ck = appear(t, un - 0.15, 0.4);
    if (ck > 0) svg += at(clockIcon(7, 0, C.accent, 44), 400, 960, { s: ck }) + lbl("usual unplug time", 460, 972, 34, C.accent, ck, "start", 800);
    const dk = appear(t, wk - 0.1, 0.4);
    if (dk > 0) svg += at(`<rect x="-160" y="-38" width="320" height="76" rx="38" fill="${HOLD}"/>` + lbl("≈ 14 days", 0, 14, 42, C.bg, 1, "middle", 800), 540, 620, { s: dk });
    else svg += lbl("learning…", 540, 632, 34, C.muted, appear(t, tk - 0.3, 0.3, ease.out), "middle", 800);
    return { top: pill("STEP 2", HOLD) + headline(`It ${hi("learns", HOLD)} when you unplug`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: HOLD };
  }

  // ---------------- Step 3: the last 20% just before you unplug ----------------
  if (t < tr) {
    const fi = T.word("s3", "fills"), tw0 = T.word("s3", "20"), go = T.word("s3", "google"), ho = T.word("s3", "hour");
    // night progress: up to the 80% hold during "fills", the ramp on "20 percent", then the rest
    let u = 0;
    if (t < fi) u = lerp(0, 0.19, prog(t, s3, fi));
    else if (t < tw0) u = lerp(0.19, 0.74, prog(t, fi, tw0));
    else u = lerp(0.74, 1, ease.out(prog(t, tw0, tw0 + 0.9)));
    let svg = graph(u, { holdK: appear(t, fi + 0.3, 0.4, ease.out), bracket: appear(t, ho - 0.15, 0.35, ease.out) });
    const gk = appear(t, go - 0.1, 0.3, ease.out);
    svg += lbl("last 20%", gx(6.2) - 30, gy(100) - 24, 30, C.accent, appear(t, tw0, 0.3, ease.out) * (1 - gk), "middle", 800);
    return { top: pill("STEP 3", HOLD) + headline(`The last 20% ${hi("just in time", CHG)}`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: CHG };
  }

  // ---------------- Travel: it learns places; 9 charges of 5 h+ in one spot ----------------
  if (t < tp) {
    const pl = T.word("travel", "places"), ni = T.word("travel", "nine"), fv = T.word("travel", "five"),
      sp = T.word("travel", "spot"), tp0 = T.word("travel", "trip"), ps = T.word("travel", "pause");
    let svg = "";
    const hk = appear(t, tr - 0.05, 0.4), tk = T.word("travel", "too"), ap = T.word("travel", "apple");
    svg += at(pin(HOLD, houseGlyph(C.ink)), 300, 780, { s: hk });
    const rg = appear(t, tk - 0.1, 0.4, ease.out);
    if (rg > 0) svg += `<ellipse cx="300" cy="790" rx="${110 * rg}" ry="${34 * rg}" fill="none" stroke="${HOLD}" stroke-width="5" stroke-dasharray="12 10" opacity="${0.8}"/>` +
      lbl("this spot", 300, 860, 30, HOLD, rg * (1 - prog(t, ni - 0.3, ni)), "middle", 800);
    const apk = appear(t, ap - 0.1, 0.35, ease.out);
    svg += lbl("needs:", 300, 560, 34, C.muted, apk * (1 - prog(t, ni - 0.3, ni)), "middle", 800);
    // nine charge chips around the home pin
    for (let i = 0; i < 9; i++) {
      const ck = appear(t, lerp(ni - 0.15, sp, i / 8), 0.25);
      if (ck <= 0) continue;
      const a = -Math.PI * 0.95 + (i / 8) * Math.PI * 0.9, R = 150;
      svg += at(`<rect x="-26" y="-16" width="52" height="32" rx="8" fill="${C.bg2}" stroke="${CHG}" stroke-width="4"/><rect x="-20" y="-10" width="${40 * ck}" height="20" rx="4" fill="${CHG}"/>`,
        300 + R * Math.cos(a), 720 + R * Math.sin(a), { s: ck });
    }
    const nk = appear(t, ni - 0.1, 0.35);
    svg += lbl(`${Math.max(1, Math.min(9, Math.round(1 + 8 * prog(t, ni - 0.15, sp))))} ×`, 220, 905, 52, CHG, nk, "middle", 800);
    svg += lbl("5 h+", 360, 905, 52, CHG, appear(t, fv - 0.1, 0.3, ease.out), "middle", 800);
    svg += lbl("Apple, iPhone", 300, 955, 26, C.muted, nk, "middle", 700);
    // trip: a new place, charging straight to full
    const trk = appear(t, tp0 - 0.15, 0.4);
    if (trk > 0) {
      svg += at(suitcase(C.ink), 760, 640, { s: 0.8 * trk });
      const lv = lerp(0.55, 1, ease.out(prog(t, ps - 0.3, ps + 0.9)));
      svg += at(bigBat(lv, CHG, { plug: 1 }), 760, 870, { s: 0.48 * trk });
      svg += lbl("new place", 760, 1072, 30, C.muted, trk, "middle", 800);
      const nok = appear(t, ps - 0.1, 0.35);
      if (nok > 0) svg += at(`<rect x="-118" y="-30" width="236" height="60" rx="30" fill="${C.bg2}" stroke="${C.red}" stroke-width="4"/>` + lbl("no pause", 18, 11, 30, C.red, 1, "middle", 800) + at(noBadge(18), -82, 0), 760, 740, { s: nok });
    }
    return { top: headline(`It learns ${hi("places", HOLD)} too`, 84), svg, glow: HOLD };
  }

  // ---------------- Tip: the notification says when; Charge Now ----------------
  if (t < ct) {
    const no = T.word("tip", "notification"), dn = T.word("tip", "done"), cn = T.word("tip", "charge");
    const nk = appear(t, no - 0.25, 0.4, ease.out);
    let svg = notif(nk, appear(t, cn - 0.15, 0.35), t);
    const ck = appear(t, dn - 0.2, 0.35);
    svg += at(clockIcon(6, 0, C.accent, 38), 955, 835, { s: ck });
    const full = prog(t, cn + 0.2, cn + 6); // charging simply resumes; no instant top-up
    if (t > cn + 0.2) svg += lbl(`${Math.round(80 + 20 * full)}% · charging resumes`, 540, 1080, 38, CHG, appear(t, cn + 0.2, 0.3, ease.out), "middle", 800);
    return { top: headline(`Need it ${hi("full now?")}`, 84), svg, glow: C.accent };
  }

  // ---------------- CTA: save ----------------
  const sv = T.word("cta", "save");
  const bk = appear(t, sv - 0.1, 0.4);
  let svg = at(bigBat(0.8, HOLD, { pause: 1, mark80: 1 }), BX, BY, { s: BS, o: 0.35 });
  svg += at(bookmark(1), 540, 800, { s: bk });
  return { top: headline(`Save this for the next time it ${hi("stops at 80%")}`, 80), svg, glow: C.accent };
}

function COVER(T) {
  let svg = graph(1, { holdK: 1, bracket: 0, labels: 1 });
  svg += at(bigBat(0.8, HOLD, { pause: 1, plug: 0, mark80: 1 }), 540, 1225, { s: 0.42 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #30", HOLD) + headline(`Why does your phone stop charging at ${hi("80%")}?`, 82),
    svg: g(svg, { y: 60 }), glow: HOLD,
  };
}
