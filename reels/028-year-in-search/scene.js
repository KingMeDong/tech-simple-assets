// Reel 028 — Is Google's top search of the year what we searched most? (Year in Search 2026, topical)
// Idea: two kinds of bar charts. "Most searched" (weather) is tall and flat all year; "trending"
// is small until one month shoots past a 10x line. Then a calendar that stops on Nov 23, and a
// superstar whose bars are high all year, so 10x is out of reach unless they have a big moment.
// Source: Google Trends "Year in Search: Data Methodology" + Google blog post of 2026-12-09.
// Only the method is shown: no list items, no Google logo or Year-in-Search design.
// All bar heights are illustrations, not real data (no axis values are shown).

const PURPLE = "#8B6CFF";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30) => badge(check(C.bg, k), C.green, r);
const noBadge = (r = 30) => badge(cross(C.bg), C.red, r);
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const rnd = s => { const n = Math.sin(s * 12.9898) * 43758.5453; return n - Math.floor(n); };

// ---------- icons ----------
function magnifier(color = C.ink) {
  return `<circle cx="-8" cy="-8" r="22" fill="none" stroke="${color}" stroke-width="8"/>
    <line x1="9" y1="9" x2="26" y2="26" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
}
function cloud(color = C.blue) { // ~120 wide
  return `<path d="M -50 22 Q -70 22 -70 2 Q -70 -18 -48 -20 Q -44 -48 -14 -48 Q 10 -48 18 -28 Q 26 -38 40 -36 Q 62 -32 62 -10 Q 76 -6 76 8 Q 76 22 60 22 Z" fill="${color}"/>
    <line x1="-30" y1="36" x2="-38" y2="54" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <line x1="0" y1="36" x2="-8" y2="54" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <line x1="30" y1="36" x2="22" y2="54" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
}
function star(color = "#FFC94D", r = 40) {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    d += `${i ? "L" : "M"} ${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="${color}"/>`;
}
function note(color = C.ink) { // ~90 high
  return `<ellipse cx="-14" cy="28" rx="20" ry="15" transform="rotate(-20 -14 28)" fill="${color}"/>
    <line x1="4" y1="26" x2="4" y2="-44" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 4 -44 C 18 -34 34 -30 30 -10" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
}

// ---------- monthly bar chart ----------
// vals: 12 heights in px; k: grow progress (sweeps left to right); hiIdx: highlighted month
function chart(x0, x1, base, vals, color, { k = 1, hiIdx = -1, hiColor = C.accent, ghost = null, gk = 1, months = true, o = 1, dimOthers = 0 } = {}) {
  const n = 12, step = (x1 - x0) / n, bw = step * 0.62;
  let s = `<line x1="${x0 - 10}" y1="${base}" x2="${x1 + 10}" y2="${base}" stroke="${C.line}" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const cx = x0 + step * (i + 0.5), gr = ease.out(clamp(k * 1.5 - (i / n) * 0.5));
    if (ghost) {
      const gh = ghost[i] * ease.out(clamp(gk * 1.5 - (i / n) * 0.5));
      if (gh > 0) s += `<rect x="${(cx - bw / 2 - 4).toFixed(1)}" y="${(base - gh).toFixed(1)}" width="${(bw + 8).toFixed(1)}" height="${gh.toFixed(1)}" rx="6" fill="none" stroke="${C.muted}" stroke-width="4" stroke-dasharray="8 6"/>`;
    }
    const h = vals[i] * gr, isHi = i === hiIdx;
    if (h > 0) s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(base - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="6" fill="${isHi ? hiColor : color}" opacity="${isHi ? 1 : 1 - 0.55 * dimOthers}"/>`;
    if (months) s += lbl(MONTHS[i], cx, base + 40, Math.min(30, step * 0.5), C.muted, 0.9, "middle", 700);
  }
  return g(s, { o });
}
const flatVals = (h, seed = 1) => MONTHS.map((_, i) => h * (0.92 + 0.16 * rnd(i + seed)));

// mini panel: a chart with a title, for the side-by-side comparison
function panel(x, title, titleColor, inner, o = 1) {
  return g(`<rect x="${x}" y="560" width="440" height="500" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
    lbl(title, x + 220, 625, 36, titleColor, 1, "middle", 800) + inner, { o });
}
// weather: tall, flat, every month
const WEATHER = flatVals(250, 3);
// a trending search: low, then one month shoots up
const TREND = MONTHS.map((_, i) => (i === 6 ? 270 : 24 + 10 * rnd(i + 9)));

function weatherPanel(t, k, o = 1, extra = "") {
  let s = chart(140, 470, 980, WEATHER, C.blue, { k, months: false });
  s += at(cloud(C.blue), 305, 700, { s: 0.55 });
  s += lbl("weather", 305, 1030, 32, C.blue, 1, "middle", 800);
  return panel(80, "most searched", C.ink, s + extra, o);
}
function trendPanel(t, k, spike, o = 1, extra = "") {
  const vals = TREND.map((v, i) => (i === 6 ? lerp(24, v, spike) : v));
  let s = chart(610, 940, 980, vals, C.muted, { k, hiIdx: 6, hiColor: spike > 0.05 ? C.accent : C.muted, months: false });
  if (spike > 0.6) s += at(`<path d="M 0 -26 L 18 0 L 6 0 L 6 24 L -6 24 L -6 0 L -18 0 Z" fill="${C.accent}"/>`, 775 + 10, 660 - 10 * Math.sin(t * 6), { o: prog(spike, 0.6, 1) });
  s += lbl("a sudden jump", 775, 1030, 32, C.accent, spike, "middle", 800);
  return panel(560, "what trended", C.accent, s + extra, o);
}

// calendar strip: 12 month cells, filled up to Nov 23
function calendar(t, fill, cut, o = 1) {
  const x0 = 110, cw = 71.6, y = 690, h = 150;
  let s = "";
  for (let i = 0; i < 12; i++) {
    const x = x0 + i * cw;
    s += `<rect x="${(x + 3).toFixed(1)}" y="${y}" width="${(cw - 6).toFixed(1)}" height="${h}" rx="12" fill="${C.bg2}" stroke="${C.line}" stroke-width="3"/>`;
    s += lbl(MONTHS[i], x + cw / 2, y + h + 46, 32, C.muted, 1, "middle", 700);
  }
  // counted part: Jan 1 -> Nov 23 (Nov = month 10; 23/30 of it)
  const endFrac = (10 + 23 / 30) / 12;
  const f = Math.min(fill, endFrac);
  if (f > 0) s += `<rect x="${x0 + 3}" y="${y}" width="${(f * 12 * cw - 6).toFixed(1)}" height="${h}" rx="12" fill="${C.accent}" opacity="0.85"/>`;
  // the rest of the year: not counted (hatched)
  if (cut > 0) {
    const xc = x0 + endFrac * 12 * cw;
    for (let j = 0; j < 8; j++) {
      const xx = xc + 4 + j * 22;
      if (xx < x0 + 12 * cw - 6) s += `<line x1="${xx}" y1="${y + h}" x2="${xx + 40}" y2="${y}" stroke="${C.muted}" stroke-width="5" opacity="${0.6 * cut}"/>`;
    }
    s += `<line x1="${xc}" y1="${y - 40}" x2="${xc}" y2="${y + h + 10}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" opacity="${cut}"/>`;
    s += at(`<rect x="-118" y="-36" width="236" height="72" rx="36" fill="${C.ink}"/>` + lbl("Nov 23", 0, 13, 40, C.bg, 1, "middle", 800), xc - 40, y - 82, { s: appear(t, 0, 0.01) * cut, o: cut });
    s += lbl("not counted", xc + 75, y + h + 104, 34, C.muted, cut, "middle", 800);
  }
  s += lbl("Jan 1", x0 + 40, y + h + 104, 34, C.accent, fill > 0 ? 1 : 0, "middle", 800);
  return g(s, { o });
}

// a simple ranked list card (for the CTA)
function listCard(o = 1) {
  let s = `<rect x="-260" y="-200" width="520" height="400" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>`;
  s += lbl("trending list", 0, -140, 34, C.muted, 1, "middle", 800);
  for (let i = 0; i < 4; i++) {
    const y = -80 + i * 74;
    s += lbl(`#${i + 1}`, -210, y + 12, 34, C.ink, 1, "start", 800);
    s += `<rect x="-140" y="${y - 14}" width="${300 - i * 40}" height="30" rx="15" fill="${C.line}"/>`;
  }
  return g(s, { o });
}

function SCENE(t, T) {
  // ---------------- Hook: a search box and a ranked list with question marks ----------------
  if (t < T.start("twist")) {
    const box = appear(t, 0.05, 0.4);
    let svg = at(`<rect x="-400" y="-58" width="800" height="116" rx="58" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      at(magnifier(C.muted), -330, 0, { s: 0.9 }) +
      `<rect x="${-270 + 22 * ((t * 3) % 1 < 0.5 ? 1 : 0)}" y="-30" width="6" height="60" rx="3" fill="${C.accent}" opacity="${(t * 2) % 1 < 0.5 ? 1 : 0}"/>`, 540, 640, { s: lerp(0.8, 1, box), o: box });
    for (let i = 0; i < 3; i++) {
      const r = appear(t, 0.5 + i * 0.25, 0.35);
      const y = 800 + i * 95;
      svg += g(lbl(`#${i + 1}`, 250, y + 14, 46, i === 0 ? C.accent : C.ink, 1, "start", 800) +
        `<rect x="350" y="${y - 22}" width="${380 - i * 60}" height="44" rx="22" fill="${C.line}"/>` +
        lbl("?", 350 + 380 - i * 60 + 40, y + 16, 50, C.accent, 1, "middle", 800), { o: r, x: lerp(60, 0, r) });
    }
    return { top: headline(`Is Google's top search of the year ${hi("what we searched most?", C.accent)}`, 80), svg, glow: C.blue };
  }

  // ---------------- Twist: weather (most searched) vs a sudden jump (what trended) ----------------
  if (t < T.start("f1")) {
    const a = T.start("twist"), wea = T.word("twist", "weather"), lst = T.word("twist", "list"), shot = T.word("twist", "shot");
    const inA = ease.out(prog(t, a, a + 0.3));
    const wP = appear(t, wea - 0.2, 0.4, ease.out), wk = prog(t, wea - 0.1, wea + 0.8);
    const tP = appear(t, lst - 0.3, 0.4, ease.out), tk = prog(t, lst - 0.2, lst + 0.5);
    const spike = ease.out(prog(t, shot - 0.15, shot + 0.45));
    let svg = weatherPanel(t, wk, wP) + trendPanel(t, tk, spike, tP);
    // "not at all": the #1 = most searched idea is struck through first
    const no = appear(t, a + 0.05, 0.3, ease.out) * (1 - prog(t, wea - 0.4, wea - 0.1));
    svg += at(`<rect x="-300" y="-50" width="600" height="100" rx="50" fill="${C.bg2}" stroke="${C.red}" stroke-width="5"/>` +
      lbl("#1 = most searched?", 0, 14, 40, C.ink, 1, "middle", 800) +
      `<line x1="-260" y1="0" x2="${lerp(-260, 260, prog(t, a + 0.2, a + 0.6))}" y2="0" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>`, 540, 800, { o: no });
    const top = t < lst - 0.3
      ? headline(`Not at all. ${hi("Weather", C.blue)} is one of the most searched`, 72)
      : headline(`The list is about what ${hi("suddenly shot up", C.accent)}`, 80);
    return { top, topO: inA, svg, glow: t < lst ? C.blue : C.accent };
  }

  // ---------------- Fact 1: at least 10x in one month vs the same month last year ----------------
  if (t < T.start("f2")) {
    const a = T.start("f1"), ten = T.word("f1", "ten"), single = T.word("f1", "single"), cmp = T.word("f1", "compared"), last = T.word("f1", "last");
    const inA = ease.out(prog(t, a, a + 0.3));
    const LAST = MONTHS.map((_, i) => 22 + 8 * rnd(i + 4));
    const NOW = MONTHS.map((_, i) => (i === 6 ? 300 : 26 + 10 * rnd(i + 11)));
    const gk = prog(t, a + 0.2, a + 1.0);                     // last year's ghosts
    const nk = prog(t, a + 0.5, a + 1.2);                     // this year's bars (spike month still low)
    const spike = ease.out(prog(t, single - 0.1, single + 0.6));
    const vals = NOW.map((v, i) => (i === 6 ? lerp(LAST[6] * 1.2, v, spike) : v));
    const base = 1010, line10 = base - LAST[6] * 10;
    let svg = chart(150, 930, base, vals, C.accent, { k: nk, hiIdx: 6, hiColor: C.accent, ghost: LAST, gk, dimOthers: 0.8 });
    // the 10x line (for that month), drawn on "ten"
    const lk = ease.out(prog(t, ten - 0.2, ten + 0.4));
    svg += `<line x1="150" y1="${line10}" x2="${lerp(150, 930, lk).toFixed(1)}" y2="${line10}" stroke="${C.green}" stroke-width="5" stroke-dasharray="16 10"/>`;
    svg += lbl("10× last year", 930, line10 - 18, 32, C.green, lk, "end", 800);
    // the spike month passes the line: qualifies
    const q = appear(t, single + 0.5, 0.35);
    svg += at(okBadge(prog(t, single + 0.5, single + 0.8), 34), 150 + (930 - 150) / 12 * 6.5, base - 300 - 52, { s: q, o: q > 0 ? 1 : 0 });
    // "compared to that month last year": the dashed ghost of that month gets a label
    const ck = appear(t, cmp - 0.1, 0.35, ease.out);
    const gx = 150 + (930 - 150) / 12 * 6.5;
    svg += lbl("same month,", 360, base - 190, 32, C.ink, ck, "middle", 800);
    svg += lbl("last year", 360, base - 152, 32, C.ink, ck, "middle", 800);
    svg += `<path d="M 430 ${base - 140} Q ${gx - 60} ${base - 120} ${gx - 24} ${base - 40}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="8 6" opacity="${ck}"/>`;
    // legend
    const lg = appear(t, a + 0.3, 0.3, ease.out);
    svg += g(`<rect x="150" y="590" width="34" height="34" rx="6" fill="none" stroke="${C.muted}" stroke-width="4" stroke-dasharray="8 6"/>` + lbl("last year", 198, 618, 30, C.muted, 1, "start", 800) +
      `<rect x="420" y="590" width="34" height="34" rx="6" fill="${C.accent}"/>` + lbl("this year", 468, 618, 30, C.ink, 1, "start", 800), { o: lg });
    const top = pill("RULE 1", C.green) + headline(`At least ${hi("10×", C.green)} in one month`, 80);
    return { top, topO: inA, svg, glow: t > single ? C.accent : C.green };
  }

  // ---------------- Fact 2: Google's year stops on November 23 ----------------
  if (t < T.start("f3")) {
    const a = T.start("f2"), yr = T.word("f2", "year"), nov = T.word("f2", "november");
    const inA = ease.out(prog(t, a, a + 0.3));
    const fill = ease.inOut(prog(t, yr - 0.2, nov + 0.2));
    const cut = ease.out(prog(t, nov, nov + 0.5));
    const svg = calendar(t, fill, cut, appear(t, a, 0.35, ease.out));
    const top = pill("RULE 2", PURPLE) + headline(`Google's year ${hi("stops early", PURPLE)}`, 80);
    return { top, topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Fact 3 (surprise last): superstars rarely make it ----------------
  if (t < T.start("pay")) {
    const a = T.start("f3"), ppl = T.word("f3", "people"), jump = T.word("f3", "jump"), big = T.word("f3", "big"), alb = T.word("f3", "album");
    const inA = ease.out(prog(t, a, a + 0.3));
    const base = 1010;
    const STAR = flatVals(110, 7);
    const k = prog(t, ppl - 0.2, ppl + 0.7);
    const boom = ease.out(prog(t, big - 0.1, big + 0.6));
    const vals = STAR.map((v, i) => (i === 8 ? lerp(v, 400, boom) : v));
    let svg = chart(150, 930, base, vals, C.blue, { k, hiIdx: 8, hiColor: boom > 0.05 ? C.accent : C.blue });
    // the star "always searched" label
    const sA = appear(t, a + 0.05, 0.4);
    svg += at(star("#FFC94D", 44), 540, 620, { s: sA, r: 8 * Math.sin(t * 2) });
    svg += lbl("searched all year", 540, base - 130, 32, C.blue, appear(t, ppl + 0.2, 0.3, ease.out), "middle", 800);
    // 10x would be way up: dashed arrow out of the top of the chart
    const xk = ease.out(prog(t, jump - 0.3, jump + 0.3));
    svg += g(`<line x1="880" y1="${base - 130}" x2="880" y2="${lerp(base - 130, 700, xk)}" stroke="${C.green}" stroke-width="6" stroke-dasharray="14 10"/>` +
      `<path d="M 862 ${lerp(base - 112, 718, xk)} L 880 ${lerp(base - 136, 694, xk)} L 898 ${lerp(base - 112, 718, xk)}" fill="none" stroke="${C.green}" stroke-width="6" stroke-linecap="round"/>` +
      lbl("10×?", 880, 672, 36, C.green, xk, "middle", 800), { o: xk * (1 - 0.6 * boom) });
    // the big moment: one month jumps, a note pops
    const nA = appear(t, alb - 0.3, 0.35);
    svg += at(note(C.accent), 150 + (930 - 150) / 12 * 8.5, base - 400 - 70, { s: 0.55 * nA, o: nA });
    svg += lbl("big moment", 150 + (930 - 150) / 12 * 8.5 - 70, base - 330, 30, C.accent, boom, "end", 800);
    const top = t < big - 0.2
      ? pill("WHY", "#FFC94D") + headline(`Superstars ${hi("rarely make it", "#FFC94D")}`, 80)
      : pill("WHY", "#FFC94D") + headline(`Unless they have a ${hi("big moment", C.accent)}`, 80);
    return { top, topO: inA, svg, glow: t > big ? C.accent : C.blue };
  }

  // ---------------- Payoff: not what's searched most, what suddenly took off ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay"), most = T.word("pay", "most"), took = T.word("pay", "took");
    const inA = ease.out(prog(t, a, a + 0.3));
    const x1 = appear(t, most - 0.2, 0.3), c2 = appear(t, took - 0.1, 0.3);
    let svg = weatherPanel(t, 1, 1, "") + trendPanel(t, 1, 1, 1, "");
    svg += at(noBadge(36), 492, 568, { s: x1, o: x1 > 0 ? 1 : 0 });
    svg += at(okBadge(prog(t, took, took + 0.3), 36), 966, 568, { s: c2, o: c2 > 0 ? 1 : 0 });
    const top = headline(`Not what's searched most: ${hi("what suddenly took off", C.accent)}`, 78);
    return { top, topO: inA, svg, glow: C.accent };
  }

  // ---------------- CTA: your favorite star didn't make the list ----------------
  const a = T.start("cta"), star0 = T.word("cta", "star");
  const k = ease.out(prog(t, a, a + 0.35));
  let svg = at(listCard(), 470, 830, { o: k });
  const sA = appear(t, star0 - 0.2, 0.4);
  svg += at(star("#FFC94D", 56), 850, 640, { s: sA, r: 10 * Math.sin(t * 6) });
  svg += lbl("not on the list", 850, 735, 30, "#FFC94D", sA, "middle", 800);
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Send this to the friend whose favorite star ${hi("didn't make the list", C.accent)}`, 74),
    topO: k, svg, glow: "#FFC94D",
  };
}

function COVER(T) {
  const base = 1050;
  const LAST = MONTHS.map((_, i) => 22 + 8 * rnd(i + 4));
  const NOW = MONTHS.map((_, i) => (i === 6 ? 300 : 26 + 10 * rnd(i + 11)));
  let svg = chart(150, 930, base, NOW, C.accent, { hiIdx: 6, hiColor: C.accent, ghost: LAST, dimOthers: 0.8 });
  const line10 = base - LAST[6] * 10;
  svg += `<line x1="150" y1="${line10}" x2="930" y2="${line10}" stroke="${C.green}" stroke-width="5" stroke-dasharray="16 10"/>`;
  svg += lbl("10× last year", 930, line10 - 18, 32, C.green, 1, "end", 800);
  svg += at(cloud(C.blue), 300, 880, { s: 0.6 }) + lbl("weather?", 300, 960, 34, C.blue, 1, "middle", 800);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #28", PURPLE) + headline(`Is Google's top search ${hi("what we searched most?", C.accent)}`, 88),
    svg, glow: C.accent,
  };
}
