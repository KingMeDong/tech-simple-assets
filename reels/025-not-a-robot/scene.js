// Reel 025 — Does the "I'm not a robot" box just check your click?
// Idea: a generic checkbox widget (no logo, not the real widget design). The click is only part of
// the check: Google says its risk analysis considers the whole engagement with the box (before,
// during, after). Steps: before the click counts → tick, usually through → only when unsure, the
// picture puzzle. Why: in 2014 Google said AI read the hardest warped text 99.8% of the time.
// Another version has no box at all: a score from 0.0 to 1.0. Rules = B, structure arm = steps.
// Sources: Google Online Security Blog 2014-12-03 (No CAPTCHA reCAPTCHA), developers.google.com
// reCAPTCHA "Choosing the type" and "reCAPTCHA v3", Google Cloud reCAPTCHA overview.
// Accuracy notes: no specific signals are shown or named (Google doesn't list them); the cursor
// trail is a neutral illustration of "what you do before you click". The picture grid uses generic
// shapes. The score dial labels follow the v3 docs: 0.0 "very likely a bot", 1.0 "very likely good".

const PURPLE = "#8B6CFF";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

// ---------- generic checkbox widget, centred, 560 x 150 ----------
// state: tick 0..1, spin 0..1 (spinner instead of box), hl highlight colour of the box border
function widget(t, { tick = 0, spin = 0, border = C.ink, o = 1 } = {}) {
  let s = `<rect x="-280" y="-75" width="560" height="150" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>`;
  const bx = -210, by = 0;
  if (spin > 0 && tick < 0.05) {
    const a = t * 540;
    s += `<g transform="translate(${bx} ${by}) rotate(${a})" opacity="${spin}"><circle r="26" fill="none" stroke="${C.line}" stroke-width="8"/>
      <path d="M 0 -26 A 26 26 0 0 1 26 0" fill="none" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/></g>`;
  } else {
    s += `<rect x="${bx - 32}" y="${by - 32}" width="64" height="64" rx="12" fill="${tick > 0 ? "none" : C.screen}" stroke="${border}" stroke-width="6" opacity="${1 - tick * 0.0}"/>`;
    if (tick > 0) s += at(check(C.green, tick), bx, by, { s: 1.15 });
  }
  s += lbl("I'm not a robot", -140, 14, 42, C.ink, 1, "start", 700);
  return g(s, { o });
}

// mouse pointer, tip at 0,0
function cursor(color = C.ink) {
  return `<path d="M 0 0 L 0 54 L 14 41 L 24 64 L 34 59 L 24 37 L 42 37 Z" fill="${color}" stroke="${C.bg}" stroke-width="4" stroke-linejoin="round"/>`;
}

// wavy cursor trail from (x0,y0) to (x1,y1), drawn up to k
function trail(t, x0, y0, x1, y1, k, color = C.blue) {
  const n = 40; let d = "";
  for (let i = 0; i <= n * clamp(k); i++) {
    const u = i / n;
    const x = lerp(x0, x1, u) + Math.sin(u * 9 + 0.6) * 26 * (1 - u);
    const y = lerp(y0, y1, u) + Math.cos(u * 7) * 34 * (1 - u);
    d += (i === 0 ? "M " : " L ") + x.toFixed(1) + " " + y.toFixed(1);
  }
  return d ? `<path d="${d}" fill="none" stroke="${color}" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round" opacity="0.9"/>` : "";
}
function trailEnd(x0, y0, x1, y1, k) {
  const u = clamp(k);
  return [lerp(x0, x1, u) + Math.sin(u * 9 + 0.6) * 26 * (1 - u), lerp(y0, y1, u) + Math.cos(u * 7) * 34 * (1 - u)];
}

// before / during / after strip, centred, 840 wide; on[i] 0..1
function phaseStrip(on) {
  const names = ["before", "during", "after"], cols = [C.blue, C.accent, PURPLE];
  let s = "";
  for (let i = 0; i < 3; i++) {
    const x = -280 + i * 280, k = clamp(on[i]);
    s += `<rect x="${x - 125}" y="-44" width="250" height="88" rx="44" fill="${k > 0.5 ? cols[i] : C.bg2}" stroke="${cols[i]}" stroke-width="5" opacity="${0.35 + 0.65 * k}"/>`;
    s += lbl(names[i], x, 14, 40, k > 0.5 ? C.bg : C.ink, 0.4 + 0.6 * k);
    if (i < 2) s += `<path d="M ${x + 132} 0 L ${x + 148} 0" stroke="${C.muted}" stroke-width="6" stroke-linecap="round"/>`;
  }
  return s;
}

// 3x3 picture puzzle with generic shapes; sel = how many tiles are picked (0..3); o opacity
function puzzle(t, sel = 0, o = 1) {
  const picks = [0, 4, 8]; // tiles with the "clue" shape (a star)
  let s = `<rect x="-200" y="-250" width="400" height="500" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>`;
  s += `<rect x="-180" y="-232" width="360" height="72" rx="12" fill="${C.blue}"/>` + lbl("Select all ★", 0, -183, 36, C.bg, 1, "middle", 800);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const i = r * 3 + c, x = -120 + c * 120, y = -80 + r * 120;
    const isPick = picks.includes(i);
    const picked = isPick && picks.indexOf(i) < sel;
    s += `<rect x="${x - 54}" y="${y - 54}" width="108" height="108" rx="12" fill="${C.screen}" stroke="${picked ? C.green : C.line}" stroke-width="${picked ? 8 : 3}"/>`;
    if (isPick) s += `<path d="M ${x} ${y - 30} L ${x + 9} ${y - 9} L ${x + 31} ${y - 9} L ${x + 13} ${y + 5} L ${x + 20} ${y + 28} L ${x} ${y + 14} L ${x - 20} ${y + 28} L ${x - 13} ${y + 5} L ${x - 31} ${y - 9} L ${x - 9} ${y - 9} Z" fill="${C.accent}"/>`;
    else if (i % 2) s += `<circle cx="${x}" cy="${y}" r="24" fill="${C.muted}" opacity="0.8"/>`;
    else s += `<rect x="${x - 22}" y="${y - 22}" width="44" height="44" rx="6" fill="${C.muted}" opacity="0.8"/>`;
    if (picked) s += at(badge(check(C.bg, 1), C.green, 20), x + 38, y - 38, { s: 0.8 });
  }
  return g(s, { o });
}

// human-or-bot meter: needle position v 0 (bot) .. 1 (human); centred, ~560 wide
function meter(v, { left = "bot", right = "human", o = 1, mid = "" } = {}) {
  let s = "";
  const R = 230;
  const arc = (a0, a1, col) => {
    const p = a => [Math.cos(Math.PI * (1 - a)) * R, -Math.sin(Math.PI * (1 - a)) * R];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `<path d="M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="34"/>`;
  };
  s += arc(0, 0.33, C.red) + arc(0.335, 0.665, C.muted) + arc(0.67, 1, C.green);
  const ang = Math.PI * (1 - clamp(v));
  s += `<line x1="0" y1="0" x2="${Math.cos(ang) * (R - 40)}" y2="${-Math.sin(ang) * (R - 40)}" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><circle r="20" fill="${C.ink}"/>`;
  s += lbl(left, -R, 60, 36, C.red) + lbl(right, R, 60, 36, C.green);
  if (mid) s += lbl(mid, 0, 72, 34, C.muted);
  return g(s, { o });
}

// warped text card
function warped(t, o = 1) {
  const chars = "kR7wQ";
  let s = `<rect x="-250" y="-90" width="500" height="180" rx="22" fill="${C.ink}"/>`;
  for (let i = 0; i < chars.length; i++) {
    const x = -170 + i * 85, y = 22 + Math.sin(i * 1.7 + t * 1.2) * 16, r = Math.sin(i * 2.3) * 22;
    s += `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" class="svgt" style="font-size:96px;font-weight:800;font-style:italic" fill="${C.bg}" text-anchor="middle">${chars[i]}</text>`;
  }
  s += `<path d="M -230 ${10 + Math.sin(t) * 8} C -100 -50, 40 70, 230 -6" fill="none" stroke="${C.bg}" stroke-width="7" opacity="0.7"/>`;
  return g(s, { o });
}

function aiChip(color = PURPLE) {
  let s = `<rect x="-80" y="-70" width="160" height="140" rx="22" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>`;
  for (let i = -2; i <= 2; i++) {
    s += `<line x1="${i * 26}" y1="-70" x2="${i * 26}" y2="-92" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<line x1="${i * 26}" y1="70" x2="${i * 26}" y2="92" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
  }
  return s + lbl("AI", 0, 18, 56, C.ink, 1, "middle", 800);
}

// score dial 0.0 .. 1.0 (horizontal bar style), value v
function scoreBar(v, o = 1) {
  const w = 760, x0 = -w / 2;
  let s = `<rect x="${x0}" y="-30" width="${w}" height="60" rx="30" fill="${C.line}"/>`;
  s += `<defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="${C.red}"/><stop offset="0.5" stop-color="${C.muted}"/><stop offset="1" stop-color="${C.green}"/></linearGradient></defs>`;
  s += `<rect x="${x0}" y="-30" width="${w}" height="60" rx="30" fill="url(#sg)" opacity="0.85"/>`;
  const x = x0 + w * clamp(v);
  s += `<path d="M ${x} -52 L ${x - 22} -88 L ${x + 22} -88 Z" fill="${C.ink}"/>`;
  s += `<rect x="${x - 70}" y="-160" width="140" height="66" rx="16" fill="${C.ink}"/>` + lbl(v.toFixed(1), x, -114, 44, C.bg, 1, "middle", 800);
  s += lbl("0.0", x0, 84, 40, C.ink) + lbl("1.0", x0 + w, 84, 40, C.ink);
  s += lbl("very likely a bot", x0 + 10, 130, 30, C.red, 1, "start", 700) + lbl("very likely good", x0 + w - 10, 130, 30, C.green, 1, "end", 700);
  return g(s, { o });
}

function SCENE(t, T) {
  const WX = 540, WY = 760; // widget position

  // ---------------- Hook: pointer moves to the box and clicks ----------------
  if (t < T.start("twist")) {
    const tClick = T.word("hook", "click");
    const mv = appear(t, 0.1, Math.max(0.4, tClick - 0.15), ease.inOut);
    const tick = appear(t, tClick, 0.35, ease.out);
    const [cx, cy] = [lerp(860, WX + (-210 + 6) * 1.15, mv), lerp(1050, WY + 6, mv)];
    let svg = at(widget(t, { tick }), WX, WY, { s: 1.15 });
    svg += lbl("?", WX + 350, WY - 80, 120, C.accent, appear(t, T.word("hook", "just"), 0.3));
    svg += at(cursor(), cx, cy, { s: t > tClick && t < tClick + 0.12 ? 0.9 : 1 });
    return { top: headline(`Does the “I'm not a robot” box ${hi("just check your click?", C.accent)}`, 76), svg, glow: C.blue };
  }

  // ---------------- Twist: only part of it; before, during, after ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const part = appear(t, T.word("twist", "part"), 0.4, ease.out);
    const goo = appear(t, T.word("twist", "google"), 0.4, ease.out);
    const on = [appear(t, T.word("twist", "before"), 0.3), appear(t, T.word("twist", "during"), 0.3), appear(t, T.word("twist", "after"), 0.3)];
    let svg = at(widget(t, { tick: 1 }), WX, lerp(WY, 640, goo), { s: lerp(1, 0.85, goo) });
    // the click is a small slice of a bigger bar
    svg += at(`<rect x="-380" y="-22" width="760" height="44" rx="22" fill="${C.line}"/>
      <rect x="-30" y="-22" width="60" height="44" rx="10" fill="${C.accent}"/>` + lbl("the click", 0, -40, 32, C.accent), WX, 880, { o: part * (1 - goo) });
    svg += at(phaseStrip(on), WX, 900, { o: goo, s: lerp(0.8, 1, goo) });
    svg += lbl("Google, on its reCAPTCHA check", WX, 1010, 30, C.muted, goo);
    const top = goo > 0.5
      ? headline(`It looks at ${hi("everything", C.blue)} you do with the box`, 80)
      : headline(`The click is ${hi("only part of it", C.accent)}`, 84);
    return { top, topO: inA, svg, glow: C.blue };
  }

  // ---------------- STEP 1: what you do before you click counts ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const k = prog(t, a + 0.2, T.end("s1") - 0.2);
    const cnt = appear(t, T.word("s1", "counts"), 0.4);
    const x0 = 200, y0 = 1040, x1 = WX - 210 + 6, y1 = 640 + 6;
    let svg = at(widget(t, { tick: 0, border: C.blue }), WX, 640, { s: 0.85 });
    svg += trail(t, x0, y0, x1 + 70, y1 + 60, ease.inOut(k) * 0.92);
    const [cx, cy] = trailEnd(x0, y0, x1 + 70, y1 + 60, ease.inOut(k) * 0.92);
    svg += at(cursor(), cx, cy);
    svg += lbl("before the click", 300, 1100, 34, C.blue, appear(t, T.word("s1", "before"), 0.3), "middle");
    svg += at(`<rect x="-120" y="-40" width="240" height="80" rx="40" fill="${C.blue}"/>` + lbl("counts", 0, 13, 38, C.bg), 820, 960, { s: lerp(0.6, 1, cnt), o: cnt });
    return { top: pill("STEP 1", C.blue) + headline(`Before you click, it ${hi("already counts", C.blue)}`, 80), topO: inA, svg, glow: C.blue };
  }

  // ---------------- STEP 2: tick, usually through ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const tTick = T.word("s2", "tick");
    const spin = appear(t, tTick, 0.2, ease.out) * (1 - appear(t, tTick + 0.9, 0.1, ease.out));
    const tick = appear(t, tTick + 0.9, 0.35, ease.out);
    const thr = appear(t, T.word("s2", "through"), 0.45, ease.out);
    const most = appear(t, T.word("s2", "most"), 0.4);
    let svg = at(widget(t, { tick, spin }), WX, lerp(720, 640, thr));
    svg += at(cursor(), WX - 210 + 10 + 40 * most, 720 + 12 + 60 * most, { o: 1 - thr });
    // a door / gate opening
    svg += at(`<rect x="-150" y="-110" width="300" height="220" rx="20" fill="none" stroke="${C.green}" stroke-width="8"/>
      <rect x="-150" y="-110" width="${lerp(300, 40, thr)}" height="220" rx="20" fill="${C.green}" opacity="0.35"/>
      <path d="M -40 0 L 60 0 M 30 -30 L 60 0 L 30 30" stroke="${C.green}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, WX, 930, { o: thr, s: lerp(0.7, 1, thr) });
    svg += lbl("most of the time", WX, 1090, 34, C.green, most * thr);
    return { top: pill("STEP 2", C.green) + headline(`Tick the box. Usually: ${hi("you're through", C.green)}`, 80), topO: inA, svg, glow: C.green };
  }

  // ---------------- STEP 3: not sure → picture puzzle for more clues ----------------
  if (t < T.start("why")) {
    const a = T.start("s3");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const unsure = appear(t, T.word("s3", "tell"), 0.4, ease.out);
    const pz = appear(t, T.word("s3", "picture"), 0.5, ease.out);
    const tClues = T.word("s3", "clues");
    const sel = Math.floor(clamp((t - (T.word("s3", "puzzle") + 0.2)) / 0.45, 0, 3));
    const wob = 0.5 + Math.sin(t * 5) * 0.12 * (1 - pz * 0.4);
    let svg = at(meter(wob, { mid: "not sure", o: 1 - pz }), WX, lerp(880, 820, unsure), { s: lerp(0.8, 1, unsure), o: appear(t, a, 0.3, ease.out) });
    if (pz > 0) {
      svg += at(meter(wob, { mid: "", o: 1 }), 250, 680, { s: 0.42, o: pz });
      svg += at(puzzle(t, sel, 1), 700, 830, { s: lerp(0.7, 0.92, pz), o: pz });
      const cl = appear(t, tClues, 0.4);
      // clue dots flowing from the puzzle into the meter
      for (let i = 0; i < 4; i++) {
        const k = ((t * 0.9) + i / 4) % 1;
        svg += `<circle cx="${lerp(560, 300, k)}" cy="${lerp(820, 690, k)}" r="10" fill="${C.green}" opacity="${cl * Math.min(1, (1 - k) * 3, k * 6)}"/>`;
      }
      svg += lbl("more clues", 380, 900, 32, C.green, cl);
    }
    return { top: pill("STEP 3", C.accent) + headline(`Not sure? ${hi("Then the picture puzzle", C.accent)}`, 80), topO: inA, svg, glow: C.accent };
  }

  // ---------------- Why: warped text is no longer a test (99.8%) ----------------
  if (t < T.start("score")) {
    const a = T.start("why");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const yr = appear(t, T.word("why", "twenty"), 0.4, ease.out);
    const ai = appear(t, T.word("why", "AI"), 0.45);
    const tNum = T.word("why", "ninety");
    const num = appear(t, tNum, 0.5, ease.out); // no count-up: every paused frame shows the true figure
    let svg = at(warped(t), WX, lerp(760, 680, ai));
    svg += at(`<rect x="-130" y="-38" width="260" height="76" rx="38" fill="${C.bg2}" stroke="${C.muted}" stroke-width="4"/>` + lbl("Google, 2014", 0, 12, 34, C.ink), 860, 520, { o: yr });
    if (ai > 0) {
      svg += at(aiChip(), 300, 960, { s: lerp(0.6, 0.95, ai), o: ai });
      svg += `<path d="M 400 930 Q 480 860 ${lerp(400, 520, ai)} ${lerp(930, 800, ai)}" fill="none" stroke="${PURPLE}" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round" opacity="${ai}"/>`;
    }
    if (t >= tNum - 0.05) {
      svg += at(lbl("99.8%", 0, 0, 120, PURPLE, 1, "middle", 800), 760, 1000, { s: lerp(0.6, 1, num), o: num });
      svg += lbl("of even the hardest warped text", 760, 1060, 30, C.muted, num);
    }
    const top = t >= tNum - 0.2
      ? headline(`AI read it ${hi("99.8% of the time", PURPLE)}`, 82)
      : headline(`Why not ${hi("a typing test?", PURPLE)}`, 84);
    return { top, topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Score: no box at all, 0 to 1 ----------------
  if (t < T.start("cta")) {
    const a = T.start("score");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const gone = appear(t, T.word("score", "box"), 0.5, ease.out);
    const bar = appear(t, T.word("score", "score"), 0.45, ease.out);
    const tClose = T.word("score", "close");
    // needle sweeps 0 → 1 → settles low at "close to zero"
    let v = 0.5 + 0.45 * Math.sin((t - a) * 2.2);
    if (t >= tClose) v = lerp(v, 0.1, appear(t, tClose, 0.6, ease.out));
    let svg = at(widget(t, { tick: 0 }) + (gone > 0.02 ? slash(260, gone, C.red) : ""), WX, 660, { s: lerp(0.9, 0.6, gone), o: lerp(1, 0.6, bar) * (1 - bar * 0.4) });
    svg += lbl("no box", WX, 780, 34, C.red, gone * (1 - bar));
    svg += at(scoreBar(v, bar), WX, 950, { s: lerp(0.8, 1, bar) });
    const top = t >= tClose - 0.1
      ? headline(`Close to 0 ${hi("looks like a bot", C.red)}`, 84)
      : headline(`No box at all: ${hi("a score from 0 to 1", C.green)}`, 80);
    return { top, topO: inA, svg, glow: t >= tClose ? C.red : C.green };
  }

  // ---------------- CTA ----------------
  const a = T.start("cta");
  const inA = appear(t, a - 0.05, 0.3, ease.out);
  const sel = Math.floor(clamp((t - a - 0.3) / 0.5, 0, 3));
  let svg = at(puzzle(t, sel, 1), WX, 830, { s: 0.95 });
  return {
    top: headline(`Send this to the friend who ${hi("always gets the puzzle", C.accent)}`, 76),
    topO: inA, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = at(widget(12, { tick: 1 }), 540, 700, { s: 1.0 });
  svg += at(cursor(), 540 - 210 + 30, 700 + 30);
  svg += at(scoreBar(0.9, 1), 540, 1010, { s: 0.85 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #25", C.blue) + headline(`Does the “I'm not a robot” box ${hi("just check your click?", C.accent)}`, 78),
    svg, glow: C.blue,
  };
}
