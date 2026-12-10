// Reel 027 — Why does your video start blurry, then get sharp?
// Idea: adaptive streaming. The same video exists as a ladder of copies (Apple's example: nine,
// 416x234 to 1920x1080), each copy is cut into ~6 s pieces, and for every next piece the player picks
// the copy the connection can handle. Apple's default is a middle copy (960x540 at 2 Mbit/s), so the
// picture often starts soft and climbs. Rules = B, structure arm = steps, CTA = save.
// Sources: RFC 8216 (HTTP Live Streaming), Apple HLS authoring specification, Apple HLS overview.
// Accuracy notes for the visuals: the ladder shows Apple's example H.264 table (resolution and average
// bit rate); the picks in the grid are an illustration of one possible run, not a real player log; the
// "connection" meter is illustrative and has no units. No app, logo or real player UI.

const PURPLE = "#8B6CFF";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

// Apple's example ladder (16:9 H.264, item 1.25): resolution and average bit rate in kbit/s
const LADDER = [
  ["416×234", 145], ["640×360", 365], ["768×432", 730], ["768×432", 1100], ["960×540", 2000],
  ["1280×720", 3000], ["1280×720", 4500], ["1920×1080", 6000], ["1920×1080", 7800],
];
const DEFAULT_ROW = 4; // 960x540 at 2000 kbit/s
// blur for each rung (0 = tiny copy, 8 = sharpest)
const BLUR = [9, 7, 5.5, 4.5, 3.2, 2.2, 1.4, 0.6, 0];

// one <defs> block with a blur filter per strength; ids are stable within a frame
function blurDefs(levels) {
  return `<defs>${levels.map(([id, s]) =>
    `<filter id="${id}" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="${s.toFixed(2)}"/></filter>`).join("")}</defs>`;
}

// ---------- the video picture: sunset over the sea with a sailboat, centred, w x h ----------
function pic(t, w, h, id, filterId = null) {
  const x0 = -w / 2, y0 = -h / 2;
  const boat = x0 + w * (0.2 + ((t * 0.03) % 0.6));
  const wave = Math.sin(t * 2) * h * 0.01;
  const inner = `
      <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#3B2F6B"/>
      <rect x="${x0}" y="${y0 + h * 0.18}" width="${w}" height="${h * 0.22}" fill="#6B3F7A"/>
      <rect x="${x0}" y="${y0 + h * 0.36}" width="${w}" height="${h * 0.16}" fill="#C4566A"/>
      <circle cx="${x0 + w * 0.62}" cy="${y0 + h * 0.5}" r="${Math.min(w, h) * 0.16}" fill="${C.accent}"/>
      <rect x="${x0}" y="${y0 + h * 0.52}" width="${w}" height="${h * 0.48}" fill="#1E3A6E"/>
      <rect x="${x0 + w * 0.5}" y="${y0 + h * 0.56 + wave}" width="${w * 0.24}" height="${h * 0.02}" rx="2" fill="#FFB26B" opacity="0.8"/>
      <rect x="${x0 + w * 0.44}" y="${y0 + h * 0.64 - wave}" width="${w * 0.36}" height="${h * 0.02}" rx="2" fill="#FFB26B" opacity="0.55"/>
      <g transform="translate(${boat} ${y0 + h * 0.6})">
        <path d="M ${-w * 0.07} 0 L ${w * 0.07} 0 L ${w * 0.05} ${h * 0.035} L ${-w * 0.05} ${h * 0.035} Z" fill="${C.ink}"/>
        <path d="M 0 0 L 0 ${-h * 0.14} L ${w * 0.06} ${-h * 0.01} Z" fill="${C.ink}"/>
      </g>
      <rect x="${x0}" y="${y0 + h * 0.8}" width="${w}" height="${h * 0.2}" fill="#142A52"/>`;
  return `<clipPath id="c_${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="${Math.min(18, w * 0.08)}"/></clipPath>
    <g clip-path="url(#c_${id})"><g${filterId ? ` filter="url(#${filterId})"` : ""}>${inner}</g></g>`;
}

const SCR_W = 172, SCR_H = 372; // inner screen of lib phone()
function vidPhone(t, blur, id, { glow = null } = {}) {
  const defs = blurDefs([[`pb_${id}`, Math.max(0.01, blur)]]);
  return defs + phone({ glow, content: pic(t, SCR_W, SCR_H, id, `pb_${id}`) });
}

function spinner(t, k = 1, color = C.ink) { // loading ring
  const a = (t * 360 * 1.4) % 360;
  return g(`<circle r="34" fill="none" stroke="${C.line}" stroke-width="9"/>
    <path d="M 0 -34 A 34 34 0 0 1 34 0" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" transform="rotate(${a})"/>`, { o: k });
}

// ---------- the quality ladder (STEP 1) ----------
// rows from bottom (0, tiny) to top (8, full HD)
const LAD = { x: 120, yTop: 650, yBot: 1015 };
const rowY = r => lerp(LAD.yBot, LAD.yTop, r / 8);
function ladder(t, shown, hiRow = -1, hiK = 0) {
  let s = blurDefs(BLUR.map((b, i) => [`lb${i}`, Math.max(0.01, b)]));
  const maxLog = Math.log(7800), minLog = Math.log(145);
  for (let r = 0; r < 9; r++) {
    const k = clamp(shown * 9 - r);
    if (k <= 0) continue;
    const y = rowY(r);
    const [res, kb] = LADDER[r];
    const barW = lerp(90, 470, (Math.log(kb) - minLog) / (maxLog - minLog));
    const isHi = r === hiRow;
    s += at(pic(t, 64, 36, `l${r}`, `lb${r}`) +
      `<rect x="-32" y="-18" width="64" height="36" rx="7" fill="none" stroke="${isHi ? C.accent : C.line}" stroke-width="${isHi ? 4 : 2}"/>`,
      LAD.x + 37, y, { o: k, s: lerp(0.7, 1, k) });
    s += `<rect x="${LAD.x + 92}" y="${y - 14}" width="${barW * k}" height="28" rx="14" fill="${isHi ? C.accent : (r === 8 ? C.green : C.blue)}" opacity="${0.35 + 0.65 * (r / 8)}"/>`;
    s += lbl(res, LAD.x + 92 + barW * k + 16, y + 10, 28, isHi ? C.accent : C.ink, k, "start", 800);
    s += lbl(kb < 1000 ? `${kb} kbit/s` : `${(kb / 1000).toFixed(1).replace(/\.0$/, "")} Mbit/s`, 1000, y + 10, 24, C.muted, k * 0.9, "end", 700);
  }
  if (hiK > 0 && hiRow >= 0) s += at(`<circle r="30" fill="none" stroke="${C.accent}" stroke-width="5"/>`, LAD.x + 37, rowY(hiRow), { s: lerp(1.8, 1.4, hiK), o: hiK * 0.9 });
  return s;
}

// ---------- the piece grid (STEP 2 / STEP 3) ----------
const GR = { x0: 300, x1: 1000, yTop: 660, yBot: 1010, cols: 6 };
const colX = c => lerp(GR.x0, GR.x1, (c + 0.5) / GR.cols);
const gRowY = r => lerp(GR.yBot, GR.yTop, r / 8);
const CW = (GR.x1 - GR.x0) / GR.cols - 10, CH = 36;
function grid(t, { cut = 1, labels = 1, dim = 0, fill = 1 } = {}) {
  let s = "";
  // row labels: only three anchors to stay readable
  const anchors = { 0: "tiny", 4: "960×540", 8: "full HD" };
  for (let r = 0; r < 9; r++) {
    const y = gRowY(r);
    if (anchors[r]) s += lbl(anchors[r], GR.x0 - 20, y + 10, 28, r === 4 ? C.ink : C.muted, labels, "end", 800);
    const fullW = (GR.x1 - GR.x0) - 10;
    if (cut < 1) {
      // one long strip that gets cut into pieces
      s += `<rect x="${GR.x0 + 5}" y="${y - CH / 2}" width="${fullW * fill}" height="${CH}" rx="8" fill="${C.blue}" opacity="${(0.25 + 0.55 * (r / 8)) * (1 - dim)}"/>`;
    }
    for (let c = 0; c < GR.cols; c++) {
      const x = colX(c) - CW / 2;
      if (cut >= 1 || clamp(cut * GR.cols - c) > 0) {
        const k = cut >= 1 ? 1 : clamp(cut * GR.cols - c);
        s += `<rect x="${x}" y="${y - CH / 2}" width="${CW}" height="${CH}" rx="8" fill="${C.blue}" opacity="${(0.25 + 0.55 * (r / 8)) * (1 - dim) * k}"/>`;
      }
    }
  }
  // cut lines sweeping across
  if (cut > 0 && cut < 1) {
    for (let c = 1; c < GR.cols; c++) {
      const x = lerp(GR.x0, GR.x1, c / GR.cols);
      const k = clamp(cut * GR.cols - c + 1);
      s += `<line x1="${x}" y1="${GR.yTop - 30}" x2="${x}" y2="${lerp(GR.yTop - 30, GR.yBot + 30, k)}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 8" opacity="${k}"/>`;
    }
  }
  return s;
}

// selected copy per piece for one illustrative run: starts at the middle (default), then climbs
const PICKS = [4, 5, 7, 8, 8, 8];
function picks(t, n, { stepK = 1 } = {}) {
  // n: number of pieces already picked (can be fractional for the last one)
  let s = "", path = "";
  for (let c = 0; c < GR.cols; c++) {
    const k = clamp(n - c);
    if (k <= 0) break;
    const x = colX(c), y = gRowY(PICKS[c]);
    s += `<rect x="${x - CW / 2 - 3}" y="${y - CH / 2 - 3}" width="${CW + 6}" height="${CH + 6}" rx="10" fill="${PICKS[c] === 8 ? C.green : C.accent}" opacity="${k}"/>`;
    path += (c === 0 ? "M" : " L") + ` ${x} ${y}`;
  }
  if (path) s = `<path d="${path}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${0.8 * stepK}"/>` + s;
  return s;
}

function playhead(n) { // vertical playhead over the current piece
  const c = clamp(Math.floor(n), 0, GR.cols - 1);
  const x = lerp(GR.x0, GR.x1, clamp(n / GR.cols));
  return `<line x1="${x}" y1="${GR.yTop - 40}" x2="${x}" y2="${GR.yBot + 30}" stroke="${C.ink}" stroke-width="4" opacity="0.7"/>
    <path d="M ${x - 14} ${GR.yTop - 58} L ${x + 14} ${GR.yTop - 58} L ${x} ${GR.yTop - 40} Z" fill="${C.ink}"/>`;
}

function pieceBrace(k) { // "≈ 6 s" over the first piece
  const x0 = colX(0) - CW / 2, x1 = colX(0) + CW / 2, y = GR.yTop - 44;
  return g(`<path d="M ${x0} ${y + 14} L ${x0} ${y} L ${x1} ${y} L ${x1} ${y + 14}" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>` +
    lbl("≈ 6 s", (x0 + x1) / 2, y - 14, 32, C.accent, 1), { o: k });
}

function bookmark(k = 1, color = C.accent) {
  return g(`<path d="M -46 -64 L 46 -64 L 46 70 L 0 36 L -46 70 Z" fill="${color}"/>`, { o: k, s: lerp(0.6, 1, k) });
}

function SCENE(t, T) {
  // ---------------- Hook: blurry video on a phone sharpens ----------------
  if (t < T.start("twist")) {
    const tB = T.word("hook", "blurry"), tS = T.word("hook", "sharp");
    const spin = 1 - appear(t, tB - 0.2, 0.3, ease.out);
    const blur = t < tS ? lerp(14, 9, prog(t, 0, tS)) : lerp(9, 0, prog(t, tS, tS + 0.7));
    let svg = at(vidPhone(t, blur, "h", { glow: C.blue }), 540, 860, { s: 1.2 });
    svg += at(spinner(t, spin), 540, 860);
    const sharpTag = appear(t, tS, 0.4);
    svg += at(`<rect x="-120" y="-36" width="240" height="72" rx="36" fill="${C.green}"/>` + lbl("sharp", 0, 12, 36, C.bg), 820, 700, { o: sharpTag, s: lerp(0.6, 1, sharpTag) });
    const blurTag = appear(t, tB, 0.35) * (1 - appear(t, tS, 0.3, ease.out));
    svg += at(`<rect x="-120" y="-36" width="240" height="72" rx="36" fill="${C.bg2}" stroke="${C.accent}" stroke-width="5"/>` + lbl("blurry", 0, 12, 36, C.accent), 260, 700, { o: blurTag, s: lerp(0.6, 1, blurTag) });
    return { top: headline(`Why does your video start ${hi("blurry", C.accent)}, then get ${hi("sharp?", C.green)}`, 84), svg, glow: C.blue };
  }

  // ---------------- Twist: not one video, several copies, switching ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const one = appear(t, T.word("twist", "one"), 0.35);
    const sev = appear(t, T.word("twist", "several"), 0.6, ease.out);
    const sw = T.word("twist", "switching");
    let svg = blurDefs(BLUR.map((b, i) => [`tb${i}`, Math.max(0.01, b)]));
    // five copies fanning out from the centre
    const rowsShown = [0, 2, 4, 6, 8];
    rowsShown.forEach((r, i) => {
      const x = lerp(540, 200 + i * 170, sev), y = lerp(860, 860 + (i - 2) * 0, sev);
      const rot = lerp(0, (i - 2) * 4, sev);
      svg += at(pic(t, 150, 250, `t${i}`, `tb${r}`) + `<rect x="-75" y="-125" width="150" height="250" rx="16" fill="none" stroke="${C.ink}" stroke-width="4"/>`,
        x, y, { r: rot, o: i === 2 ? 1 : sev });
      svg += lbl(LADDER[r][0], x, 1030, 26, C.muted, sev, "middle", 700);
    });
    // "just one video" cross before the fan-out
    svg += at(badge(cross(C.bg), C.red, 36), 640, 720, { o: one * (1 - sev), s: lerp(0.5, 1, one) });
    // switching highlight jumping between copies
    if (t >= sw - 0.1) {
      const seq = [2, 1, 3, 4, 2, 3];
      const idx = seq[Math.min(seq.length - 1, Math.floor((t - sw) / 0.55))];
      const x = 200 + idx * 170;
      svg += `<rect x="${x - 86}" y="${860 - 136}" width="172" height="272" rx="22" fill="none" stroke="${C.accent}" stroke-width="8"/>`;
    }
    const swapTop = t >= T.word("twist", "several") - 0.1;
    const top = swapTop
      ? headline(`Several ${hi("copies", C.blue)}, and it ${hi("keeps switching", C.accent)}`, 80)
      : headline(`Not just ${hi("one video", C.red)}`, 84);
    return { top, topO: inA, svg, glow: C.blue };
  }

  // ---------------- STEP 1: the ladder of copies ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const show = prog(t, a, T.word("s1", "nine") + 0.3);
    const tiny = appear(t, T.word("s1", "tiny"), 0.4);
    const hd = appear(t, T.word("s1", "full"), 0.4);
    const hiRow = t >= T.word("s1", "full") - 0.05 ? 8 : (t >= T.word("s1", "tiny") - 0.05 ? 0 : -1);
    let svg = ladder(t, show, hiRow, hiRow === 8 ? hd : tiny);
    const ex = appear(t, T.word("s1", "apple's"), 0.4);
    svg += at(`<rect x="-200" y="-30" width="400" height="60" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="3"/>` +
      lbl("Apple's example: 9 copies", 0, 10, 28, C.ink), 790, 1068, { o: ex });
    return { top: pill("STEP 1", C.blue) + headline(`The same video in ${hi("different qualities", C.blue)}`, 78), topO: inA, svg, glow: C.blue };
  }

  // ---------------- STEP 2: every copy cut into ~6 s pieces ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const fill = appear(t, a, 0.6, ease.out);
    const cut = prog(t, T.word("s2", "cut"), T.word("s2", "pieces") + 0.6);
    const six = appear(t, T.word("s2", "six"), 0.45);
    let svg = grid(t, { cut: cut >= 1 ? 1 : cut, fill });
    svg += pieceBrace(six);
    return { top: pill("STEP 2", C.accent) + headline(`Every copy is cut into ${hi("short pieces", C.accent)}`, 78), topO: inA, svg, glow: C.accent };
  }

  // ---------------- STEP 3: the player picks a copy for each next piece ----------------
  if (t < T.start("why")) {
    const a = T.start("s3");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const tP = T.word("s3", "picks");
    const n = t < tP ? 0 : 1 + prog(t, tP + 0.4, T.word("s3", "apple") - 0.1) * 5; // 1 → 6 pieces
    const def = appear(t, T.word("s3", "default"), 0.45);
    const notS = appear(t, T.word("s3", "sharpest"), 0.45);
    let svg = grid(t, { dim: 0.25 });
    svg += picks(t, n);
    if (n > 0) svg += playhead(Math.min(GR.cols - 0.001, n - 0.5));
    // connection meter (illustrative)
    const lvl = n <= 0 ? 0.45 : lerp(0.45, 0.95, clamp((n - 1) / 3));
    svg += `<rect x="305" y="1048" width="230" height="22" rx="11" fill="${C.line}" opacity="${inA}"/>
      <rect x="305" y="1048" width="${230 * lvl}" height="22" rx="11" fill="${C.green}" opacity="${inA}"/>` +
      lbl("your connection", 555, 1068, 28, C.muted, inA, "start", 700);
    // default label on the first pick
    if (def > 0) svg += at(`<rect x="-150" y="-30" width="300" height="60" rx="30" fill="${C.accent}"/>` + lbl("default", 0, 11, 32, C.bg), colX(0) + 40, gRowY(DEFAULT_ROW) + 66, { o: def, s: lerp(0.6, 1, def) });
    if (notS > 0) svg += at(`<rect x="-170" y="-28" width="340" height="56" rx="28" fill="${C.bg}" stroke="${C.green}" stroke-width="4"/>` + lbl("not the sharpest", 0, 10, 28, C.green), colX(0) + 40, gRowY(DEFAULT_ROW) + 130, { o: notS, s: lerp(0.6, 1, notS) });
    return { top: pill("STEP 3", PURPLE) + headline(`Each piece: ${hi("the copy your connection can handle", PURPLE)}`, 72), topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Why: keep playing, best quality the connection allows ----------------
  if (t < T.start("pay")) {
    const a = T.start("why");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const k1 = appear(t, T.word("why", "playing"), 0.45);
    const k2 = appear(t, T.word("why", "best"), 0.45);
    let svg = "";
    // card 1: no stopping (spinner crossed out, play keeps going)
    svg += at(`<rect x="-200" y="-170" width="400" height="340" rx="30" fill="${C.bg2}" stroke="${C.green}" stroke-width="5"/>` +
      at(spinner(t, 1, C.muted), 0, -40) + at(slash(52, k1, C.red), 0, -40) +
      lbl("no stopping", 0, 90, 38, C.ink) + at(badge(check(C.bg, k1), C.green, 34), 160, -130),
      300, 860, { o: k1, s: lerp(0.7, 1, k1) });
    // card 2: quality bar matches the connection bar
    const q = lerp(0.2, 0.8, appear(t, T.word("why", "allows") - 0.4, 0.8, ease.out));
    svg += at(`<rect x="-220" y="-170" width="440" height="340" rx="30" fill="${C.bg2}" stroke="${C.blue}" stroke-width="5"/>` +
      bar(-170, -60, 340, 0.8, C.green, "connection", "") + bar(-170, 60, 340, q, C.blue, "quality", "") +
      at(badge(check(C.bg, k2), C.green, 34), 180, -130),
      770, 860, { o: k2, s: lerp(0.7, 1, k2) });
    return { top: headline(`The goal: ${hi("keep playing", C.green)}, at the ${hi("best quality", C.blue)} it can`, 78), topO: inA, svg, glow: C.green };
  }

  // ---------------- Payoff: not broken, playing it safe, then climbing up ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const tSafe = T.word("pay", "safe"), tUp = T.word("pay", "climbing");
    const broken = appear(t, T.word("pay", "broken"), 0.35) * (1 - appear(t, T.word("pay", "it's"), 0.3, ease.out));
    const blur = t < tUp ? 6 : lerp(6, 0, prog(t, tUp, tUp + 0.9));
    let svg = at(vidPhone(t, blur, "p"), 330, 860, { s: 1.1 });
    svg += at(`<rect x="-150" y="-38" width="300" height="76" rx="38" fill="${C.bg2}" stroke="${C.red}" stroke-width="5"/>` + lbl("broken?", 0, 13, 36, C.red), 330, 620, { o: broken });
    svg += at(badge(cross(C.bg), C.red, 30), 455, 600, { o: broken });
    // small staircase climbing to the right
    const climb = prog(t, tUp - 0.2, tUp + 1.0);
    const steps = [[620, 1000], [720, 1000], [720, 900], [820, 900], [820, 780], [920, 780], [920, 680]];
    let d = "", total = 0;
    for (let i = 0; i < steps.length; i++) d += (i ? " L " : "M ") + steps[i][0] + " " + steps[i][1];
    for (let i = 1; i < steps.length; i++) total += Math.hypot(steps[i][0] - steps[i - 1][0], steps[i][1] - steps[i - 1][1]);
    const safe = appear(t, tSafe, 0.4);
    svg += `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="${safe}"/>`;
    svg += `<path d="${d}" fill="none" stroke="${C.green}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${total}" stroke-dashoffset="${total * (1 - climb)}" opacity="${safe}"/>`;
    svg += lbl("start safe", 670, 1050, 28, C.accent, safe, "middle", 800);
    svg += lbl("sharp", 920, 640, 32, C.green, climb, "middle", 800);
    const top = t >= T.word("pay", "it's") - 0.1
      ? headline(`The player ${hi("plays it safe", C.accent)}, then ${hi("climbs up", C.green)}`, 82)
      : headline(`Not a ${hi("broken video", C.red)}`, 84);
    return { top, topO: inA, svg, glow: safe > 0.5 ? C.green : C.red };
  }

  // ---------------- CTA: save ----------------
  const a = T.start("cta");
  const inA = appear(t, a - 0.05, 0.3, ease.out);
  const bm = appear(t, T.word("cta", "save"), 0.4);
  let svg = at(vidPhone(t, 0, "c"), 430, 860, { s: 1.1 });
  svg += at(bookmark(bm), 760, 820, { s: 1.1 });
  return { top: headline(`${hi("Save this", C.accent)} for your next blurry start`, 84), topO: inA, svg, glow: C.accent };
}

function COVER(T) {
  // phone: left half blurry, right half sharp; staircase of copies on the right
  const defs = blurDefs([["cvb", 8]]);
  const half = `<clipPath id="cvl"><rect x="${-SCR_W / 2}" y="${-SCR_H / 2}" width="${SCR_W / 2}" height="${SCR_H}"/></clipPath>
    <clipPath id="cvr"><rect x="0" y="${-SCR_H / 2}" width="${SCR_W / 2}" height="${SCR_H}"/></clipPath>
    <g clip-path="url(#cvl)">${pic(12, SCR_W, SCR_H, "cv1", "cvb")}</g>
    <g clip-path="url(#cvr)">${pic(12, SCR_W, SCR_H, "cv2")}</g>
    <line x1="0" y1="${-SCR_H / 2}" x2="0" y2="${SCR_H / 2}" stroke="${C.ink}" stroke-width="3" stroke-dasharray="8 6"/>`;
  let svg = defs + at(phone({ content: half }), 330, 950, { s: 1.2 });
  const steps = [[600, 1130], [700, 1130], [700, 1010], [800, 1010], [800, 880], [900, 880], [900, 750]];
  const d = steps.map((p, i) => (i ? "L " : "M ") + p[0] + " " + p[1]).join(" ");
  svg += `<path d="${d}" fill="none" stroke="${C.green}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += lbl("blurry", 640, 1180, 34, C.accent, 1, "middle", 800) + lbl("sharp", 900, 705, 34, C.green, 1, "middle", 800);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #27", PURPLE) + headline(`Why does your video start ${hi("blurry", C.accent)}, then get ${hi("sharp?", C.green)}`, 82),
    svg, glow: C.blue,
  };
}
