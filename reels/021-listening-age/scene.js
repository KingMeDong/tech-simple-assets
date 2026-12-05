// Reel 021 — How does Spotify guess your listening age? (Spotify Wrapped 2026, topical follow-up to 017)
// Idea: a release-year axis. Your most-played songs land on it at their release years, a second
// (muted) histogram shows people your age, and a five-year window slides along until it locks
// where you out-listen them. Then the reminiscence-bump idea on a simple life line.
// Source: Spotify Newsroom 2026 Wrapped Explained (method, eligibility) + 2025 Wrapped post.
// Spotify gives no formula from span to age, so the Reel never shows a computed age: the
// "listening age" badge only ever shows "?". All songs and bar heights are generic examples.
// No logos, no brand colours: our own navy/orange/blue/purple palette only.

const PURPLE = "#8B6CFF";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30) => badge(check(C.bg, k), C.blue, r);

// ---------- year axis ----------
const AX0 = 130, AX1 = 950, AY = 990, Y0 = 1970, Y1 = 2026;
const yx = y => lerp(AX0, AX1, (y - Y0) / (Y1 - Y0));
const STEP = (AX1 - AX0) / (Y1 - Y0); // px per year (~14.6)
const rnd = s => { const n = Math.sin(s * 12.9898) * 43758.5453; return n - Math.floor(n); };
// example data (not real): you have a bump around 2003-2007; people your age lean newer
const youV = y => 14 + 14 * rnd(y) + (y >= 2011 ? (y - 2011) * 11 : 0) + (y >= 2003 && y <= 2007 ? 150 + 26 * rnd(y + 0.5) : 0);
const peerV = y => 16 + 12 * rnd(y + 7.1) + (y >= 2009 ? (y - 2009) * 13 : 0) + (y >= 1999 && y <= 2008 ? 30 : 0);
const SPAN0 = 2003; // the example span: 2003-2007

function axis(t, k = 1, o = 1) { // k: draw-in progress
  let s = `<line x1="${AX0 - 20}" y1="${AY}" x2="${lerp(AX0 - 20, AX1 + 20, k).toFixed(1)}" y2="${AY}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  for (let d = 1970; d <= 2020; d += 10) {
    const x = yx(d), dk = appear(t, 0, 0.3, ease.out) * (k > (d - Y0) / (Y1 - Y0) ? 1 : 0);
    s += `<line x1="${x}" y1="${AY}" x2="${x}" y2="${AY + 18}" stroke="${C.ink}" stroke-width="5" opacity="${dk}"/>`;
    s += lbl(String(d), x, AY + 60, 30, C.muted, dk, "middle", 700);
  }
  s += lbl("release year →", AX1 + 20, AY + 108, 28, C.muted, k * 0.9, "end", 700);
  return g(s, { o });
}

// histograms: kY / kP = grow progress (0..1), sweep from left to right
function bars(kY, kP, { shuffle = 0, t = 0, dimOut = 0, span = SPAN0 } = {}) {
  let s = "";
  for (let y = Y0; y <= Y1; y++) {
    const x = yx(y), pos = (y - Y0) / (Y1 - Y0);
    const dim = y >= span && y <= span + 4 ? 0 : dimOut;
    const gP = ease.out(clamp(kP * 1.6 - pos * 0.6));
    const gY = ease.out(clamp(kY * 1.6 - pos * 0.6));
    let hy = youV(y), hp = peerV(y);
    if (shuffle > 0) { // cta: bars jump around ("makes no sense")
      const j = 60 + 160 * rnd(y + Math.floor(t * 5) * 3.3);
      hy = lerp(hy, j, shuffle);
    }
    if (gP > 0) s += `<rect x="${(x - 7).toFixed(1)}" y="${(AY - 4 - hp * gP).toFixed(1)}" width="14" height="${(hp * gP).toFixed(1)}" rx="4" fill="${C.blue}" opacity="${0.42 * (1 - dim)}"/>`;
    if (gY > 0) s += `<rect x="${(x - 4.5).toFixed(1)}" y="${(AY - 4 - hy * gY).toFixed(1)}" width="9" height="${(hy * gY).toFixed(1)}" rx="4" fill="${C.accent}" opacity="${1 - 0.6 * dim}"/>`;
  }
  return s;
}

function legend(oY, oP) {
  return at(`<rect x="0" y="-18" width="36" height="36" rx="8" fill="${C.accent}"/>` + lbl("you", 52, 12, 32, C.ink, 1, "start", 800), 140, 620, { o: oY }) +
    at(`<rect x="0" y="-18" width="36" height="36" rx="8" fill="${C.blue}" opacity="0.6"/>` + lbl("people your age", 52, 12, 32, C.ink, 1, "start", 800), 400, 620, { o: oP });
}

// five-year window over [y0, y0+4]
function windowBox(y0, lock = 0, o = 1) {
  const x0 = yx(y0) - STEP / 2 - 6, x1 = yx(y0 + 4) + STEP / 2 + 6, top = 730, bot = AY + 8;
  const col = lock > 0.5 ? C.accent : C.ink;
  let s = "";
  if (lock > 0) s += `<rect x="${x0 - 10}" y="${top - 10}" width="${x1 - x0 + 20}" height="${bot - top + 20}" rx="22" fill="${C.accent}" opacity="${0.16 * lock}"/>`;
  s += `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" rx="16" fill="none" stroke="${col}" stroke-width="${lerp(5, 8, lock)}" stroke-dasharray="${lock > 0.5 ? "0" : "18 12"}"/>`;
  s += lbl("5 years", (x0 + x1) / 2, top - 18, 30, col, 1 - prog(lock, 0, 0.4), "middle", 800);
  s += `<text x="${(x0 + x1) / 2}" y="${top - 20}" text-anchor="middle" opacity="${prog(lock, 0.45, 1)}" class="svgt" style="font-size:38px;font-weight:800" fill="${C.accent}">your span <tspan style="font-size:24px;font-weight:600" fill="${C.muted}">(example)</tspan></text>`;
  return g(s, { o });
}

// "listening age" badge: never a number
function ageBadge(t, s = 1, o = 1) {
  const q = 1 + 0.05 * Math.sin(t * 5);
  return at(`<rect x="-170" y="-92" width="340" height="184" rx="34" fill="${C.bg2}" stroke="${PURPLE}" stroke-width="6"/>` +
    lbl("LISTENING AGE", 0, -36, 30, PURPLE, 1, "middle", 800) +
    g(lbl("?", 0, 50, 104, C.ink, 1, "middle", 800), { s: q }), 0, 0, { s, o });
}

// generic song chip, centred, 190 x 64
function chip(name, year, color, o = 1) { // centred, 270 x 64
  return g(`<rect x="-135" y="-32" width="270" height="64" rx="20" fill="${C.bg2}" stroke="${color}" stroke-width="4"/>` +
    `<circle cx="-101" cy="0" r="18" fill="${color}"/>` + g(note(C.bg), { x: -101, y: 0, s: 0.24 }) +
    lbl(name, -73, 10, 28, C.ink, 1, "start", 800) + lbl(String(year), 115, 10, 26, color, 1, "end", 700), { o });
}
function note(color = C.ink) { // ~90 high
  return `<ellipse cx="-14" cy="28" rx="20" ry="15" transform="rotate(-20 -14 28)" fill="${color}"/>
    <line x1="4" y1="26" x2="4" y2="-44" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 4 -44 C 18 -34 34 -30 30 -10" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
}
function person(color, s = 1, o = 1) { // ~150 high, feet at y=70
  return g(`<circle cx="0" cy="-42" r="34" fill="${color}"/><path d="M -56 70 Q -56 0 0 0 Q 56 0 56 70 Z" fill="${color}"/>`, { s, o });
}
function calendarIcon(color = C.ink) { // ~100
  return `<rect x="-46" y="-40" width="92" height="86" rx="14" fill="none" stroke="${color}" stroke-width="8"/>
    <line x1="-46" y1="-12" x2="46" y2="-12" stroke="${color}" stroke-width="8"/>
    <line x1="-22" y1="-54" x2="-22" y2="-30" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <line x1="22" y1="-54" x2="22" y2="-30" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="-18" cy="14" r="7" fill="${color}"/><circle cx="8" cy="14" r="7" fill="${color}"/><circle cx="-18" cy="32" r="7" fill="${color}"/>`;
}

const SONGS = [["Song A", 2005], ["Song B", 2019], ["Song C", 2023], ["Song D", 2004], ["Song E", 2025], ["Song F", 2006]];

function SCENE(t, T) {
  // ---------------- Hook: axis draws in, notes drop, "listening age ?" badge ----------------
  if (t < T.start("twist")) {
    const k = ease.out(prog(t, 0, 1.1));
    let svg = axis(t, k);
    // notes dropping onto random years
    for (let i = 0; i < 7; i++) {
      const y = [1984, 1999, 2005, 2012, 2018, 2023, 1993][i];
      const d = prog(t, 0.1 + i * 0.22, 0.6 + i * 0.22);
      if (d > 0) svg += at(note(i % 2 ? C.blue : C.accent), yx(y), lerp(640, AY - 40, ease.out(d)), { s: 0.42, o: d < 1 ? 1 : 0.85 });
    }
    const b = appear(t, 0.5, 0.45);
    svg += at(ageBadge(t), 540, 760, { s: lerp(0.7, 1, b), o: b });
    return { top: headline(`How does Spotify guess your ${hi("listening age?", C.accent)}`, 84), svg, glow: PURPLE };
  }

  // ---------------- Twist: not just how old your songs are → you vs people your age ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist"), cmp = T.word("twist", "compares");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    if (t < cmp - 0.2) {
      // song chips with release years (how old your songs are)
      SONGS.slice(0, 4).forEach(([n, y], i) => {
        const c = appear(t, a + 0.1 + i * 0.18, 0.35);
        svg += at(chip(n, y, i % 2 ? C.blue : C.accent), i % 2 ? 700 : 380, 650 + Math.floor(i / 2) * 110, { s: c, o: c });
      });
      const q = appear(t, a + 0.9, 0.3);
      svg += lbl("how old?", 540, 940, 46, C.muted, q, "middle", 800);
      return { top: headline(`Not just ${hi("how old", C.accent)} your songs are`, 82), topO: inA, svg, glow: C.accent };
    }
    const b = cmp - 0.2;
    const pY = appear(t, b, 0.4), pP = appear(t, b + 0.25, 0.4), vs = appear(t, b + 0.45, 0.3);
    svg += at(person(C.accent), 300, 800, { s: lerp(0.6, 1.05, pY), o: pY });
    svg += lbl("you", 300, 940, 40, C.accent, pY, "middle", 800);
    [[-70, 10, 0.85], [70, 10, 0.85], [0, -10, 1]].forEach(([dx, dy, s], i) => {
      svg += at(person(C.blue, s, 0.55 + 0.2 * i), 780 + dx, 790 + dy, { s: lerp(0.6, 1, pP), o: pP });
    });
    svg += lbl("people your age", 780, 940, 40, C.blue, pP, "middle", 800);
    svg += lbl("vs", 540, 820, 64, C.ink, vs, "middle", 800);
    return { top: headline(`It compares you with ${hi("people your age", C.blue)}`, 82), topO: ease.out(prog(t, b, b + 0.3)), svg, glow: C.blue };
  }

  // ---------------- Step 1: top songs land on the release-year axis ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1"), songs = T.word("s1", "songs"), rel = T.word("s1", "released");
    const inA = ease.out(prog(t, a, a + 0.35));
    const kY = prog(t, rel, rel + 1.4);
    let svg = axis(t, 1);
    // chips appear in two rows, then drop to their release years and become dots
    SONGS.forEach(([n, y], i) => {
      const c = appear(t, songs - 0.2 + i * 0.12, 0.3);
      const d = ease.inOut(prog(t, rel - 1.0 + i * 0.12, rel - 0.3 + i * 0.12));
      const x0 = 230 + (i % 3) * 310, y0 = 650 + Math.floor(i / 3) * 90;
      const x = lerp(x0, yx(y), d), yy = lerp(y0, AY - 30, d);
      if (d < 1) svg += at(chip(n, y, C.accent), x, yy, { s: c * lerp(1, 0.3, d), o: c * (1 - 0.6 * d) });
      else svg += at(`<circle r="13" fill="${C.accent}"/>`, yx(y), AY - 30 - 10 * Math.sin(Math.PI * prog(t, rel - 0.3 + i * 0.12, rel + 0.1 + i * 0.12)), { o: 1 - kY });
    });
    // your histogram grows once the songs have landed (continues into step 2)
    svg += bars(kY, 0);
    svg += legend(appear(t, rel + 0.2, 0.3, ease.out), 0);
    return { top: pill("STEP 1", C.accent) + headline(`Your top songs → ${hi("release years", C.accent)}`, 76), topO: inA, svg, glow: C.accent };
  }

  // ---------------- Step 2: people your age fade in on the same axis ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2"), ppl = T.word("s2", "people"), rel = T.word("s1", "released");
    const inA = ease.out(prog(t, a, a + 0.35));
    const kY = prog(t, rel, rel + 1.4), kP = prog(t, ppl - 0.5, ppl + 1.1);
    const svg = axis(t, 1) + bars(kY, kP) + legend(1, appear(t, ppl - 0.4, 0.35, ease.out));
    return { top: pill("STEP 2", C.blue) + headline(`Compare with ${hi("people your age", C.blue)}`, 76), topO: inA, svg, glow: C.blue };
  }

  // ---------------- Step 3: a five-year window slides until you out-listen them ----------------
  if (t < T.start("why")) {
    const a = T.start("s3"), fnd = T.word("s3", "finds"), more = T.word("s3", "more"), est = T.word("s3", "estimate");
    const inA = ease.out(prog(t, a, a + 0.35));
    const slide = ease.inOut(prog(t, fnd - 0.1, more + 0.2));
    const y0 = Math.round(lerp(2021, SPAN0, slide));
    const lock = ease.out(prog(t, more + 0.2, more + 0.6));
    let svg = axis(t, 1) + bars(1, 1, { dimOut: 0.55 * lock }) + legend(1, 1);
    svg += windowBox(y0, lock, appear(t, fnd - 0.2, 0.3, ease.out));
    // the span feeds the estimate: dashed connector into a "listening age ?" badge (never a number)
    const bA = appear(t, est - 0.25, 0.4), cA = ease.out(prog(t, est - 0.45, est - 0.05));
    const cx0 = yx(SPAN0) - STEP / 2 - 12, cx1 = 450;
    svg += `<line x1="${cx0}" y1="800" x2="${lerp(cx0, cx1, cA).toFixed(1)}" y2="800" stroke="${PURPLE}" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round" opacity="${cA > 0 ? 1 : 0}"/>`;
    svg += at(ageBadge(t), 290, 800, { s: lerp(0.6, 0.85, bA), o: bA });
    const top = t > more + 0.2
      ? pill("STEP 3", PURPLE) + headline(`You played it ${hi("more than they did", C.accent)}`, 76)
      : pill("STEP 3", PURPLE) + headline(`Find ${hi("the 5-year span", PURPLE)}`, 76);
    return { top, topO: inA, svg, glow: t > more ? C.accent : PURPLE };
  }

  // ---------------- Why: the reminiscence-bump idea on a life line ----------------
  if (t < T.start("elig")) {
    const a = T.start("why"), conn = T.word("why", "connected"), late = T.word("why", "late"), rem = T.word("why", "reminiscence");
    const inA = ease.out(prog(t, a, a + 0.35));
    const LX0 = 140, LX1 = 940, LY = 900, BX0 = 330, BX1 = 470, BC = (BX0 + BX1) / 2;
    const lk = ease.out(prog(t, a + 0.1, a + 1.0));
    let svg = `<line x1="${LX0}" y1="${LY}" x2="${lerp(LX0, LX1, lk).toFixed(1)}" y2="${LY}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
    svg += `<circle cx="${LX0}" cy="${LY}" r="12" fill="${C.ink}" opacity="${lk}"/>` + lbl("born", LX0, LY + 60, 32, C.muted, lk, "middle", 800);
    svg += `<circle cx="${LX1}" cy="${LY}" r="12" fill="${C.ink}" opacity="${prog(lk, 0.9, 1)}"/>` + lbl("today", LX1, LY + 60, 32, C.muted, prog(lk, 0.9, 1), "middle", 800);
    // a "you are here" marker walks along the line while the idea is set up
    const walk = ease.inOut(prog(t, a + 0.6, conn));
    svg += at(person(C.accent, 0.42), lerp(LX0, LX1, walk), LY - 34, { o: 1 - prog(t, late - 0.4, late) });
    // late-teens bracket with a soft glow
    const bk = appear(t, late - 0.15, 0.4, ease.out);
    svg += `<rect x="${BX0}" y="${LY - 160}" width="${BX1 - BX0}" height="160" rx="18" fill="${C.accent}" opacity="${0.18 * bk + 0.08 * bk * Math.sin(t * 4)}"/>`;
    svg += `<path d="M ${BX0} ${LY + 18} V ${LY + 34} H ${BX1} V ${LY + 18}" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" opacity="${bk}"/>`;
    svg += lbl("late teens", BC, LY + 84, 34, C.accent, bk, "middle", 800);
    // notes pop up along life at "connected", then cluster in the late-teens bracket
    for (let i = 0; i < 6; i++) {
      const p = appear(t, conn - 0.3 + i * 0.12, 0.35);
      const nk = ease.inOut(prog(t, late - 0.4 + i * 0.12, late + 0.4 + i * 0.12));
      const sx = 200 + 140 * i, sy = 700 + 50 * (i % 2);
      const ex = BX0 + 28 + 42 * (i % 3), ey = LY - 120 + 52 * Math.floor(i / 3);
      if (p > 0) svg += at(note(i % 2 ? C.accent : C.ink), lerp(sx, ex, nk), lerp(sy, ey, nk) - Math.sin(Math.PI * nk) * 60 + 5 * Math.sin(t * 3 + i), { s: 0.36 * p, o: p });
    }
    // the "bump": a curve over the life line that peaks at the late teens
    const ck = ease.out(prog(t, rem - 0.2, rem + 0.7));
    const curve = `M ${LX0} ${LY - 24} H ${BC - 170} C ${BC - 90} ${LY - 24}, ${BC - 80} ${LY - 230}, ${BC} ${LY - 230} S ${BC + 90} ${LY - 24}, ${BC + 170} ${LY - 24} H ${LX1}`;
    svg += `<path d="${curve}" fill="none" stroke="${PURPLE}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - ck).toFixed(3)}" opacity="${ck > 0 ? 1 : 0}"/>`;
    const rk = appear(t, rem - 0.1, 0.4);
    svg += at(`<rect x="-200" y="-38" width="400" height="76" rx="38" fill="${PURPLE}"/>` + lbl("reminiscence bump", 0, 12, 34, C.bg, 1, "middle", 800), BC + 20, 590, { s: rk, o: rk });
    const top = headline(`The idea: ${hi("music from our late teens", C.accent)}`, 80);
    return { top, topO: inA, svg, glow: C.accent };
  }

  // ---------------- Eligibility: birth date + 5 songs from one 5-year span ----------------
  if (t < T.start("cta")) {
    const a = T.start("elig"), acc = T.word("elig", "account"), birth = T.word("elig", "birth"), songs = T.word("elig", "songs");
    const inA = ease.out(prog(t, a, a + 0.35));
    let svg = "";
    const r1 = appear(t, acc - 0.2, 0.35, ease.out), c1 = prog(t, birth + 0.2, birth + 0.5);
    svg += g(`<rect x="110" y="610" width="860" height="170" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      at(calendarIcon(C.ink), 210, 700, { s: 0.9 }) + lbl("Birth date on your account", 300, 712, 40, C.ink, 1, "start", 800), { o: r1, x: lerp(80, 0, r1) });
    svg += at(okBadge(c1, 36), 905, 695, { s: appear(t, birth + 0.2, 0.3), o: c1 > 0 ? 1 : 0 });
    const r2 = appear(t, songs - 0.5, 0.35, ease.out), c2 = prog(t, songs + 0.4, songs + 0.7);
    let mini = "";
    for (let i = 0; i < 5; i++) mini += `<rect x="${-46 + i * 20}" y="${-10 - i * 9}" width="14" height="${40 + i * 9}" rx="4" fill="${C.accent}"/>`;
    svg += g(`<rect x="110" y="820" width="860" height="170" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      at(mini, 210, 920) + lbl("5+ songs from one", 300, 895, 40, C.ink, 1, "start", 800) + lbl("5-year span", 300, 945, 40, C.accent, 1, "start", 800), { o: r2, x: lerp(80, 0, r2) });
    svg += at(okBadge(c2, 36), 905, 905, { s: appear(t, songs + 0.4, 0.3), o: c2 > 0 ? 1 : 0 });
    return { top: headline(`To get ${hi("a listening age", PURPLE)}`, 84), topO: inA, svg, glow: PURPLE };
  }

  // ---------------- CTA: the friend whose listening age makes no sense ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  let svg = axis(t, 1) + bars(1, 1, { shuffle: k, t });
  svg += at(ageBadge(t), 540, 700, { s: 0.85, r: 6 * Math.sin(t * 7), o: k });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Send this to the friend whose listening age ${hi("makes no sense", C.accent)}`, 76),
    topO: k, svg, glow: PURPLE,
  };
}

function COVER(T) {
  let svg = axis(5, 1) + bars(1, 1, { dimOut: 0.55 }) + windowBox(SPAN0, 1);
  svg += `<line x1="${yx(SPAN0) - STEP / 2 - 12}" y1="800" x2="450" y2="800" stroke="${PURPLE}" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>`;
  svg += at(ageBadge(0), 290, 800, { s: 0.85 });
  svg = g(svg, { y: 90 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #21", PURPLE) + headline(`How does Spotify guess your ${hi("listening age?", C.accent)}`, 92),
    svg, glow: PURPLE,
  };
}
