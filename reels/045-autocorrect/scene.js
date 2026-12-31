// Reel 045 — Why does autocorrect change words you typed right? (evergreen, B rules, facts arm, topic CTA)
// First Reel under D10 (full-frame hook, playbook V14) and D11 (answer by second 8–10, V15).
// Idea: you type "pho", your phone makes it "phone". Google says its keyboard guesses from where your
// finger landed and which word usually comes next; it maps fuzzy touches to nearby keys and picks the
// likeliest word, which isn't always the one you meant; Google even used undone autocorrects to train
// it. Payoff: iPhone Text Replacement with a blank shortcut; Google's keyboard: Add to dictionary.
// Sources: Google Research blog "The Machine Intelligence Behind Gboard" (2017), Apple Support 104995 and
// the iPhone User Guide on text replacements, Gboard Help 7068415 — quoted in script.json and outline.md.
// Every phone, keyboard, bubble and card is our own drawing: no logos, no copied iOS/Android keyboard.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const typed = (s, k) => s.slice(0, Math.round(s.length * clamp(k)));

const PAPER = "#F4F1EA", KEY = "#D8D2C6", INKD = C.bg, YEL = "#FFC94D";
const HL = 112; // headline size (D10: about 1.5x the old 78)

function tag(text, color, x, y, o = 1, size = 30, dark = true) {
  if (o <= 0) return "";
  const w = text.length * size * 0.58 + 44;
  return at(`<rect x="${-w / 2}" y="${-size * 0.95}" width="${w}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, dark ? C.bg : C.ink, 1, "middle", 800), x, y, { s: o });
}
const says = (who, o) => `<div style="opacity:${clamp(o)};font-weight:700;font-size:34px;color:${C.muted};margin-top:12px">${who}</div>`;

// ---------- the lower third: a big keyboard of blank keycaps that keeps "typing" (picture only, no text) ----------
function keyBand(t, top = 1275, lit = C.accent, k = 1) {
  let s = `<rect x="0" y="${top}" width="1080" height="${1920 - top}" fill="#101C35" opacity="${k}"/>`;
  const rows = [10, 9, 7];
  const kw = 92, gap = 14;
  rows.forEach((n, r) => {
    const rowW = n * kw + (n - 1) * gap, x0 = (1080 - rowW) / 2, y = top + 40 + r * 118;
    for (let i = 0; i < n; i++) {
      const phase = (Math.sin(i * 12.9898 + r * 78.233) * 43758.5453) % 1;
      const on = ((t * 2.2 + Math.abs(phase)) % 1) < 0.12;
      s += `<rect x="${x0 + i * (kw + gap)}" y="${y}" width="${kw}" height="98" rx="18" fill="${on ? lit : "#1E2D50"}" opacity="${k * (on ? 0.95 : 1)}"/>`;
    }
  });
  s += `<rect x="290" y="${top + 40 + 3 * 118}" width="500" height="98" rx="18" fill="#1E2D50" opacity="${k}"/>`;
  return s;
}

// ---------- the big phone (hook, twist, CTA): fills the lower 60% of the frame ----------
// x 140–940, top at `top`, bleeds off the bottom. Light chat screen, a text field, suggestion chips,
// and a keyboard of blank keys below y 1250 (no letters there: text stays inside the safe zone).
function bigPhone(t, { top = 770, field = "", fieldColor = INKD, flash = 0, under = 0, chips = null, received = "", pressed = -1, extra = "" } = {}) {
  const x0 = 140, w = 800;
  let s = `<rect x="${x0}" y="${top}" width="${w}" height="${1920 - top + 80}" rx="76" fill="${C.bg2}" stroke="${C.ink}" stroke-width="12"/>`;
  s += `<rect x="${x0 + 22}" y="${top + 22}" width="${w - 44}" height="${1920 - top + 40}" rx="58" fill="${PAPER}"/>`;
  s += `<rect x="${540 - 70}" y="${top + 38}" width="140" height="30" rx="15" fill="${C.bg2}"/>`;
  // received bubble
  if (received) s += `<rect x="190" y="${top + 90}" width="360" height="84" rx="36" fill="${KEY}"/>` + lbl(received, 214, top + 146, 40, INKD, 1, "start", 700);
  // text field
  s += `<rect x="180" y="${top + 90}" width="720" height="110" rx="40" fill="#FFFFFF" stroke="${C.blue}" stroke-width="6"/>`;
  if (field) s += field;
  // suggestion chips
  if (chips) s += chips;
  // keyboard of blank keys
  const ky = Math.max(top + 400, 1268);
  s += `<rect x="${x0 + 22}" y="${ky - 22}" width="${w - 44}" height="${1920 - ky + 40}" fill="#E4DED3"/>`;
  [10, 9, 7].forEach((n, r) => {
    const kw = 62, gap = 10, rowW = n * kw + (n - 1) * gap, xs = 540 - rowW / 2, y = ky + r * 96;
    for (let i = 0; i < n; i++) {
      const on = pressed === r * 10 + i;
      s += `<rect x="${xs + i * (kw + gap)}" y="${y}" width="${kw}" height="80" rx="14" fill="${on ? C.accent : "#FFFFFF"}"/>`;
    }
  });
  s += `<rect x="330" y="${ky + 3 * 96}" width="420" height="80" rx="14" fill="#FFFFFF"/>`;
  return s + extra;
}

// the typed sentence in the field: one <text> with a <tspan> for the corrected word (so spacing is exact);
// the corrected word is underlined in red for a moment (Apple: Auto-Correction temporarily underlines words it corrects)
function fieldText(top, base, word, cursorOn, { wordColor = INKD, under = 0, flash = 0 } = {}) {
  const y = top + 164, size = 58;
  let s = "";
  if (flash > 0) s += `<rect x="180" y="${top + 90}" width="720" height="110" rx="40" fill="none" stroke="${C.red}" stroke-width="${6 + 8 * flash}" opacity="${flash}"/>`;
  const deco = under > 0.5 ? ` text-decoration="underline"` : "";
  s += `<text x="214" y="${y}" class="svgt" style="font-size:${size}px;font-weight:700" fill="${INKD}" xml:space="preserve">${base}<tspan fill="${wordColor}" style="font-weight:800"${deco}>${word}</tspan>${cursorOn ? `<tspan fill="${C.blue}">|</tspan>` : ""}</text>`;
  return s;
}
function chipRow(top, items, k = 1) { // items: [{text, color, w, on}]
  let s = "", x = 190;
  items.forEach(it => {
    const w = it.w || 220;
    s += `<rect x="${x}" y="${top + 230}" width="${w}" height="74" rx="37" fill="${it.on ? it.color : "#FFFFFF"}" stroke="${it.color}" stroke-width="5" opacity="${k}"/>` +
      lbl(it.text, x + w / 2, top + 280, 38, it.on ? "#FFFFFF" : INKD, k, "middle", 800);
    x += w + 20;
  });
  return s;
}

// ---------- big keys (f1) ----------
function keyCap(ch, x, y, s = 170, glow = 0, color = C.accent) {
  return `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="30" fill="${PAPER}"/>` +
    (glow > 0 ? `<rect x="${x - s / 2 - 10}" y="${y - s / 2 - 10}" width="${s + 20}" height="${s + 20}" rx="36" fill="none" stroke="${color}" stroke-width="${6 + 10 * glow}" opacity="${glow}"/>` : "") +
    lbl(ch, x, y + s * 0.2, s * 0.55, INKD, 1, "middle", 800);
}
function fingertip(color = "#E8B48A") { // a fingertip from below, ~150 wide
  return `<path d="M -70 200 L -70 -10 Q -70 -80 0 -80 Q 70 -80 70 -10 L 70 200 Z" fill="${color}"/>
    <path d="M -38 -48 Q 0 -66 38 -48 Q 40 -10 0 -6 Q -40 -10 -38 -48 Z" fill="#F6D7BD"/>`;
}
function brainChip(color = C.green) {
  return `<rect x="-90" y="-90" width="180" height="180" rx="30" fill="none" stroke="${color}" stroke-width="10"/>` +
    [-50, 0, 50].map(d => `<line x1="${d}" y1="-90" x2="${d}" y2="-120" stroke="${color}" stroke-width="10" stroke-linecap="round"/><line x1="${d}" y1="90" x2="${d}" y2="120" stroke="${color}" stroke-width="10" stroke-linecap="round"/><line x1="-90" y1="${d}" x2="-120" y2="${d}" stroke="${color}" stroke-width="10" stroke-linecap="round"/><line x1="90" y1="${d}" x2="120" y2="${d}" stroke="${color}" stroke-width="10" stroke-linecap="round"/>`).join("") +
    `<path d="M -40 10 Q -40 -40 0 -40 Q 40 -40 40 10 Q 40 40 0 40 Q -40 40 -40 10 Z" fill="${color}"/>`;
}
function undoArrow(color = C.blue, k = 1) {
  return `<path d="M 60 30 Q 60 -40 -10 -40 L -50 -40" fill="none" stroke="${color}" stroke-width="16" stroke-linecap="round" opacity="${k}"/>
    <path d="M -30 -72 L -66 -40 L -30 -8" fill="none" stroke="${color}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="${k}"/>`;
}
function card(x, y, w, h, stroke, k = 1) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="${C.bg2}" stroke="${stroke}" stroke-width="7" opacity="${clamp(k)}"/>`;
}

function SCENE(t, T) {
  const tw = T.start("twist"), an = T.start("ans"), f1 = T.start("f1"), f2 = T.start("f2"),
    f3 = T.start("f3"), py = T.start("pay"), ct = T.start("cta");

  // ---------------- Hook: you type "pho", it becomes "phone" ----------------
  if (t < tw) {
    const top = 770 + 40 * (1 - ease.out(prog(t, 0, 0.5)));
    const typeK = lerp(0.8, 1, prog(t, 0, 0.35));    // frame 0 already shows "Wanna get p…"; done by 0.35 s
    const swap = t > 0.75;                           // autocorrect fires
    const fl = swap ? 1 - prog(t, 0.75, 1.6) : 0;
    const under = swap ? ease.out(prog(t, 0.75, 1.05)) : 0;
    const full = "Wanna get ";
    const shown = typed(full + "pho", typeK);
    const base = shown.slice(0, Math.min(shown.length, full.length));
    const word = swap ? "phone" : shown.slice(full.length);
    const field = fieldText(top, base, word, Math.floor(t * 3) % 2 === 0 || t < 0.75, { wordColor: swap ? C.red : INKD, under, flash: fl });
    const chips = chipRow(top, [{ text: "pho", color: C.blue, w: 200 }, { text: "phone", color: C.red, w: 240, on: swap }, { text: "photo", color: C.blue, w: 220 }], appear(t, 0.2, 0.3, ease.out));
    const pressed = t < 0.75 ? [22, 27, 18, 15][Math.floor(t * 6) % 4] : -1;
    let svg = bigPhone(t, { top, field, chips, pressed });
    if (swap) svg += tag("I typed that right!", C.red, 700, top + 16, appear(t, 0.9, 0.3), 36, false);
    return { top: headline(`Why does ${hi("autocorrect")} change words you typed ${hi("right", C.green)}?`, 104), svg, glow: C.red };
  }

  // ---------------- Twist: it's not reading your mind, it's betting ----------------
  if (t < an) {
    const be = T.word("twist", "betting");
    const top = 770;
    const field = fieldText(top, "Wanna get ", "phone", false, { wordColor: C.red, under: 1 });
    const bk = ease.out(prog(t, be - 0.2, be + 0.4));
    // the chips turn into bets: bars under each candidate (illustration, no numbers)
    let chips = chipRow(top, [{ text: "pho", color: C.blue, w: 200 }, { text: "phone", color: C.red, w: 240, on: true }, { text: "photo", color: C.blue, w: 220 }]);
    [[190, 200, 0.25], [410, 240, 0.9], [670, 220, 0.4]].forEach(([x, w, v]) => {
      chips += `<rect x="${x}" y="${top + 318}" width="${w}" height="22" rx="11" fill="#D8D2C6" opacity="${bk}"/><rect x="${x}" y="${top + 318}" width="${w * v * bk}" height="22" rx="11" fill="${v > 0.8 ? C.red : C.blue}" opacity="${bk}"/>`;
    });
    let svg = bigPhone(t, { top, field, chips });
    svg += tag("its bet", C.red, 530, top + 16, appear(t, be - 0.1, 0.3), 38, false);
    return { top: headline(`Not mind reading. ${hi("A bet.", C.red)}`, HL), svg, glow: C.red };
  }

  // ---------------- Answer (by second ~9): where your finger landed + which word comes next ----------------
  if (t < f1) {
    const fi = T.word("ans", "finger"), wh = T.word("ans", "which"), ne = T.word("ans", "next"), st = T.word("ans", "stop"), go = T.word("ans", "Google");
    let svg = keyBand(t, 1275, C.accent, appear(t, an, 0.3, ease.out));
    // left: a fingertip lands between two keys, rings show the fuzzy touch
    const lk = appear(t, an + 0.1, 0.35);
    svg += at(keyCap("o", -100, 0, 180) + keyCap("p", 100, 0, 180), 290, 860, { s: lk });
    const fk = ease.out(prog(t, fi - 0.4, fi + 0.1));
    svg += at(g(rings(t, 1.0, C.accent, 30, 130, 3), { o: fk }) + g(fingertip(), { y: lerp(300, 70, fk), s: 0.75, o: fk }), 320, 870);
    svg += tag("where your finger landed", C.accent, 290, 1062, appear(t, fi, 0.3) * (1 - appear(t, st - 0.15, 0.2, ease.out)), 30);
    // right: which word usually comes next
    const wk = appear(t, wh - 0.2, 0.35);
    svg += at(card(-150, -66, 300, 132, C.blue) + lbl("get", 0, 22, 64, C.ink, 1, "middle", 800), 790, 800, { s: wk });
    svg += `<path d="M 790 874 V 914" stroke="${C.blue}" stroke-width="10" stroke-linecap="round" opacity="${wk}"/><path d="M 770 896 L 790 922 L 810 896" fill="none" stroke="${C.blue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="${wk}"/>`;
    const nk = appear(t, ne - 0.3, 0.35);
    svg += at(card(-150, -66, 300, 132, C.red) + lbl("phone", 0, 22, 64, C.red, 1, "middle", 800), 790, 1000, { s: nk });
    svg += lbl("what usually comes next", 790, 708, 34, C.blue, appear(t, ne - 0.1, 0.3, ease.out), "middle", 800);
    // "you can stop it"
    svg += tag("and you can stop it", C.green, 290, 1062, appear(t, st - 0.1, 0.3), 30);
    return {
      top: pill("THE ANSWER", C.green) + headline(`Your touch + ${hi("the next word")}`, HL) + says("Google says, for its keyboard", appear(t, go - 0.05, 0.3, ease.out)),
      topO: appear(t, an, 0.25, ease.out), svg, glow: C.green,
    };
  }

  // ---------------- f1: fuzzy touches map to nearby keys (fat fingers) ----------------
  if (t < f2) {
    const fu = T.word("f1", "fuzzy"), ne = T.word("f1", "nearby"), fa = T.word("f1", "fat");
    let svg = keyBand(t, 1275, C.accent);
    const keys = [["i", 290, 720], ["o", 490, 720], ["p", 690, 720], ["k", 390, 920], ["l", 590, 920]];
    const gk = ease.out(prog(t, ne - 0.2, ne + 0.5));
    const glow = { o: 1, p: 0.7, i: 0.3, l: 0.45, k: 0.2 };
    keys.forEach(([ch, x, y], i) => { svg += at(keyCap(ch, 0, 0, 180, glow[ch] * gk, ch === "o" ? C.green : C.accent), x, y, { s: appear(t, f1 + i * 0.05, 0.3) }); });
    // the fuzzy touch: a blob between o, p and l
    const tk = appear(t, fu - 0.15, 0.35);
    svg += at(`<ellipse rx="${130}" ry="${105}" fill="${C.accent}" opacity="0.28"/>` + g(rings(t, 0.9, C.accent, 20, 150, 3), {}) + `<circle r="16" fill="${C.accent}"/>`, 600, 830, { s: tk });
    svg += tag("fat fingers miss", C.accent, 540, 1080, appear(t, fa - 0.1, 0.3), 36);
    return { top: pill("YOUR TOUCH", C.accent) + headline(`A fuzzy tap, ${hi("nearby keys")}`, HL), topO: appear(t, f1, 0.25, ease.out), svg, glow: C.accent };
  }

  // ---------------- f2: it picks the likeliest word, not always the one you meant ----------------
  if (t < f3) {
    const li = T.word("f2", "likeliest"), me = T.word("f2", "meant");
    let svg = keyBand(t, 1275, C.blue);
    const rows = [["phone", 0.92, C.red], ["photo", 0.45, C.blue], ["pho", 0.22, C.blue]];
    rows.forEach(([w, v, col], i) => {
      const k = appear(t, f2 + 0.15 + i * 0.12, 0.35);
      const y = 710 + i * 140;
      const bw = 330 * v * ease.out(prog(t, f2 + 0.3, li + 0.2));
      svg += at(card(-450, -58, 900, 116, i === 0 ? C.red : C.line) + lbl(w, -410, 22, 58, i === 0 ? C.red : C.ink, 1, "start", 800) +
        `<rect x="-130" y="-14" width="330" height="28" rx="14" fill="${C.line}"/><rect x="-130" y="-14" width="${bw}" height="28" rx="14" fill="${col}"/>`, 540, y, { s: k });
    });
    svg += tag("likeliest", C.red, 875, 710, appear(t, li, 0.3), 30, false);
    svg += tag("you meant", C.blue, 875, 990, appear(t, me - 0.15, 0.3), 30, false);
    if (t > me) svg += at(`<rect x="-450" y="-58" width="900" height="116" rx="34" fill="none" stroke="${C.blue}" stroke-width="9"/>`, 540, 990, { s: appear(t, me, 0.3) });
    svg += lbl("(illustration)", 540, 1086, 26, C.muted, appear(t, li, 0.3, ease.out), "middle", 700);
    return { top: pill("ITS BET", C.red) + headline(`The likeliest word ${hi("wins", C.red)}`, HL), topO: appear(t, f2, 0.25, ease.out), svg, glow: C.red };
  }

  // ---------------- f3: Google used undone autocorrects to train it ----------------
  if (t < py) {
    const un = T.word("f3", "undone"), tr = T.word("f3", "train");
    let svg = keyBand(t, 1275, C.green);
    // a field with "phone" that is undone back to "pho"
    const uk = ease.inOut(prog(t, un - 0.1, un + 0.5));
    svg += at(`<rect x="-400" y="-80" width="800" height="160" rx="50" fill="${PAPER}"/>` +
      lbl(uk < 0.5 ? "phone" : "pho", 0, 28, 84, uk < 0.5 ? C.red : C.blue, 1, "middle", 800), 540, 730, { s: appear(t, f3, 0.35) });
    svg += at(undoArrow(C.blue, appear(t, un - 0.2, 0.3)), 470, 885, { s: 0.9 });
    svg += lbl("undone", 600, 900, 38, C.blue, appear(t, un, 0.3, ease.out), "start", 800);
    // the undo flows into training
    const fk = ease.out(prog(t, un + 0.3, tr + 0.2));
    if (fk > 0.02) svg += `<path d="M 300 1010 H ${lerp(300, 450, fk)}" stroke="${C.green}" stroke-width="12" stroke-linecap="round" stroke-dasharray="20 16"/>`;
    svg += at(brainChip(C.green), 540, 1010, { s: 0.5 * appear(t, tr - 0.3, 0.35) });
    svg += lbl("a lesson for the model", 650, 1022, 34, C.green, appear(t, tr, 0.3, ease.out), "start", 800);
    return { top: pill("GOOGLE SAYS", C.green) + headline(`Undone fixes ${hi("trained it", C.green)}`, HL), topO: appear(t, f3, 0.25, ease.out), svg, glow: C.green };
  }

  // ---------------- pay: how to stop it ----------------
  if (t < ct) {
    const ip = T.word("pay", "iPhone"), tx = T.word("pay", "Text"), bl = T.word("pay", "blank"), gk = T.word("pay", "Google's"), ul = T.word("pay", "underlined"), di = T.word("pay", "dictionary");
    let svg = keyBand(t, 1275, C.green, 1);
    // iPhone card
    const ik = appear(t, ip - 0.2, 0.35);
    svg += at(card(-460, 0, 920, 230, C.blue) +
      lbl("iPhone", -420, 62, 44, C.blue, 1, "start", 800) +
      lbl("Settings › General › Keyboard ›", -420, 118, 34, C.ink, appear(t, tx - 0.4, 0.3, ease.out), "start", 700) +
      lbl("Text Replacement", -420, 162, 40, C.ink, appear(t, tx - 0.1, 0.3, ease.out), "start", 800) +
      lbl("Phrase: your word · Shortcut: (blank)", -420, 210, 32, YEL, appear(t, bl - 0.3, 0.3, ease.out), "start", 800), 540, 628, { s: ik });
    // Google's keyboard card
    const gk2 = appear(t, gk - 0.2, 0.35);
    svg += at(card(-460, 0, 920, 230, C.green) +
      lbl("Google's keyboard (Gboard)", -420, 62, 40, C.green, 1, "start", 800) +
      lbl("Tap the word underlined in red", -420, 128, 36, C.ink, appear(t, ul - 0.2, 0.3, ease.out), "start", 700) +
      `<rect x="-420" y="${140}" width="${300 * appear(t, ul, 0.3, ease.out)}" height="7" rx="3" fill="${C.red}"/>` +
      lbl("→ Add to dictionary", -420, 200, 40, YEL, appear(t, di - 0.3, 0.3, ease.out), "start", 800), 540, 872, { s: gk2 });
    return { top: pill("YOUR FIX", C.green) + headline(`Tell it you were ${hi("right", C.green)}`, HL), topO: appear(t, py, 0.25, ease.out), svg, glow: C.green };
  }

  // ---------------- CTA: which word does yours keep changing? ----------------
  const wo = T.word("cta", "word");
  const top = 720;
  const field = fieldText(top, "", "your word → ???", Math.floor(t * 3) % 2 === 0, { wordColor: C.red });
  let svg = bigPhone(t, { top, field, received: "" });
  svg += at(`<path d="M -70 -50 H 70 Q 90 -50 90 -30 V 30 Q 90 50 70 50 H -10 L -40 80 L -36 50 H -70 Q -90 50 -90 30 V -30 Q -90 -50 -70 -50 Z" fill="${C.accent}"/>` +
    lbl("?", 0, 26, 76, C.bg, 1, "middle", 800), 800, top + 300, { s: appear(t, wo - 0.2, 0.35) });
  return { top: headline(`Which word does ${hi("yours")} keep changing?`, HL), svg, glow: C.accent };
}

function COVER(T) {
  const top = 820;
  const field = fieldText(top, "Wanna get ", "phone", false, { wordColor: C.red, under: 1, flash: 0.8 });
  const chips = chipRow(top, [{ text: "pho", color: C.blue, w: 200 }, { text: "phone", color: C.red, w: 240, on: true }, { text: "photo", color: C.blue, w: 220 }]);
  let svg = bigPhone(0, { top, field, chips });
  svg += tag("I typed that right!", C.red, 700, top + 16, 1, 36, false);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #45", C.accent) + headline(`Why does ${hi("autocorrect")} change the right word?`, 100),
    svg, glow: C.red,
  };
}
