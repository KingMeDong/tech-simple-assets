// Reel 014 — How does Ctrl+Z know what you just did?
// Idea (owner's own): undo is not a time machine of saved copies. Many apps keep a list
// (a stack) of what you did, each step with a note on how to reverse it. Ctrl+Z takes the
// top step and runs it backwards, moves it to a second (redo) stack, and a new change
// clears that redo stack. Visual language: a paper document, keycaps and action cards.

const PAPER = "#F4F1EA", PAPER_INK = "#0B1426", PAPER_LINE = "#D9D3C4";
const COL = { typed: C.blue, bold: "#B07CFF", del: C.red, bye: C.accent };

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

// key press envelope: 0 → 1 (down) → 0 (up)
function press(t, t0, hold = 0.16) {
  if (t < t0) return 0;
  const d = t - t0;
  if (d < 0.07) return d / 0.07;
  if (d < 0.07 + hold) return 1;
  return clamp(1 - (d - 0.07 - hold) / 0.1);
}

// ---------- primitives ----------
function keycap(label, w, p = 0) { // centred, 120 high; p = pressed 0..1
  const lift = lerp(-14, -3, p);
  return `<rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="24" fill="#05091A"/>
    <g transform="translate(0 ${lift})">
      <rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="24" fill="#D8D1C2"/>
      <rect x="${-w / 2 + 10}" y="-54" width="${w - 20}" height="98" rx="18" fill="${PAPER}"/>
      <text x="0" y="${label.length > 1 ? 10 : 18}" text-anchor="middle" style="font-family:Inter;font-weight:800;font-size:${label.length > 1 ? 44 : 60}px" fill="${PAPER_INK}">${label}</text>
    </g>`;
}
function combo(p = 0, first = "Ctrl", w1 = 190) { // "Ctrl" + "Z", centred
  return at(keycap(first, w1, p), -w1 / 2 - 30, 0) +
    lbl("+", 0, 18, 56, C.muted, 1, "middle", 800) +
    at(keycap("Z", 124, p), 92, 0);
}

function cursor(x, y, t, h = 50) {
  const on = Math.floor(t * 2.4) % 2 === 0;
  return on ? `<rect x="${x + 4}" y="${y - h + 8}" width="5" height="${h}" fill="${C.blue}"/>` : "";
}

// generic document; st = { hello, bold, meet, bye } each 0..1
function doc(t, st, showCursor = true) {
  const helloTxt = "hello".slice(0, Math.round(5 * clamp(st.hello)));
  const byeTxt = "bye".slice(0, Math.round(3 * clamp(st.bye || 0)));
  const wHello = st.bold > 0.5 ? 800 : 500;
  const helloW = helloTxt.length * (wHello === 800 ? 31 : 28);
  let s = `<rect x="-205" y="-255" width="410" height="510" rx="28" fill="#000" opacity="0.35" transform="translate(10 14)"/>
    <rect x="-205" y="-255" width="410" height="510" rx="28" fill="${PAPER}"/>
    <circle cx="-168" cy="-222" r="9" fill="${C.red}"/><circle cx="-140" cy="-222" r="9" fill="#F5C451"/><circle cx="-112" cy="-222" r="9" fill="${C.green}"/>
    <line x1="-205" y1="-196" x2="205" y2="-196" stroke="${PAPER_LINE}" stroke-width="3"/>`;
  // line 1: hello (typed, maybe bold)
  s += `<text x="-160" y="-118" style="font-family:Inter;font-weight:${wHello};font-size:54px" fill="${PAPER_INK}">${helloTxt}</text>`;
  if (st.bold > 0.05 && helloTxt) s += `<rect x="-164" y="-168" width="${helloW + 10}" height="64" rx="10" fill="${COL.bold}" opacity="${0.18 * clamp(st.bold)}"/>`;
  // line 2: an existing line that gets deleted and restored
  const m = clamp(st.meet);
  s += `<text x="-160" y="-38" opacity="${m}" transform="translate(${lerp(-30, 0, m)} 0)" style="font-family:Inter;font-weight:500;font-size:46px" fill="${PAPER_INK}">Meeting at 5</text>`;
  // line 3: bye
  s += `<text x="-160" y="40" style="font-family:Inter;font-weight:500;font-size:54px" fill="${PAPER_INK}">${byeTxt}</text>`;
  // placeholder lines
  for (const [y, w] of [[96, 300], [140, 250], [184, 320]]) s += `<rect x="-160" y="${y}" width="${w}" height="16" rx="8" fill="${PAPER_LINE}"/>`;
  if (showCursor) {
    if (st.bye > 0) s += cursor(-160 + byeTxt.length * 28, 40, t);
    else s += cursor(-160 + helloW, -118, t);
  }
  return s;
}

function card(label, sub, color, subO = 0, w = 380) { // centred, 100 high
  const ly = lerp(12, -6, clamp(subO));
  return `<rect x="${-w / 2}" y="-50" width="${w}" height="100" rx="20" fill="${C.bg2}" stroke="${color}" stroke-width="5"/>
    <rect x="${-w / 2}" y="-50" width="20" height="100" rx="10" fill="${color}"/>
    <text x="${-w / 2 + 42}" y="${ly}" class="svgt" style="font-size:34px;font-weight:800" fill="${C.ink}">${label}</text>
    <text x="${-w / 2 + 42}" y="32" class="svgt" style="font-size:25px;font-weight:600" opacity="${clamp(subO)}" fill="${C.muted}">${sub}</text>`;
}
const CARDS = {
  c1: ["typed “hello”", "undo: delete “hello”", COL.typed],
  c2: ["made it bold", "undo: make it normal", COL.bold],
  c3: ["deleted a line", "undo: put the line back", COL.del],
  c4: ["typed “bye”", "undo: delete “bye”", COL.bye],
};
const cardOf = (id, subO = 0, w = 380) => card(CARDS[id][0], CARDS[id][1], CARDS[id][2], subO, w);

const UNDO_X = 740, REDO_X = 330;
const slotY = i => 1010 - i * 116;

function pileLabel(text, x, color, o = 1) {
  return `<g opacity="${clamp(o)}"><rect x="${x - 90}" y="552" width="180" height="56" rx="28" fill="${color}"/>
    ${lbl(text, x, 591, 30, C.bg, 1, "middle", 800)}</g>`;
}

function bin(lid = 0) { // trash can, centred, ~120 high
  return `<g transform="rotate(${-lid * 18} -50 -52)"><rect x="-62" y="-66" width="124" height="16" rx="8" fill="${C.muted}"/>
      <rect x="-20" y="-80" width="40" height="16" rx="6" fill="${C.muted}"/></g>
    <path d="M -50 -44 L 50 -44 L 40 62 L -40 62 Z" fill="none" stroke="${C.muted}" stroke-width="10" stroke-linejoin="round"/>
    <line x1="-16" y1="-24" x2="-12" y2="42" stroke="${C.muted}" stroke-width="8" stroke-linecap="round"/>
    <line x1="16" y1="-24" x2="12" y2="42" stroke="${C.muted}" stroke-width="8" stroke-linecap="round"/>`;
}

function arrowCurve(x0, y0, x1, y1, k, color) { // dashed curved arrow drawn up to k
  const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 150;
  const L = 900;
  return `<path d="M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"
      stroke-dasharray="${L * clamp(k)} ${L}"/>` +
    (k > 0.95 ? `<path d="M ${x1 - 26} ${y1 - 30} L ${x1} ${y1} L ${x1 + 8} ${y1 - 38}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : "");
}

const HOOK_TOP = (size = 96) => headline(`How does ${hi("Ctrl+Z")} know what you just did?`, size);

// ---------- scene ----------
function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"),
    pay = T.start("pay"), lim = T.start("limit"), cta = T.start("cta");

  // HOOK: "hello" is typed from frame 0, Ctrl+Z is pressed, the word un-types.
  if (t < tw - 0.15) {
    const pT = 1.05;
    const typed = t < pT ? prog(t, 0, 0.85) : 1 - prog(t, pT + 0.08, pT + 0.45);
    const p = press(t, pT, 0.25);
    const svg = at(doc(t, { hello: typed, bold: 0, meet: 1, bye: 0 }), 330, 850, { s: 0.78 }) +
      at(combo(p), 790, 820, { s: 0.85 }) +
      (t > pT ? lbl("undo!", 790, 950, 40, C.accent, appear(t, pT + 0.05, 0.25), "middle", 800) : "");
    return { top: HOOK_TOP(), svg, glow: C.blue };
  }

  // TWIST: not copies, a list.
  if (t < s1 - 0.15) {
    const wCopies = T.word("twist", "copies"), wList = T.word("twist", "list");
    let copies = "";
    for (let i = 0; i < 3; i++) {
      const k = appear(t, tw - 0.15 + i * 0.12, 0.3, ease.out);
      copies += at(`<rect x="-110" y="-140" width="220" height="280" rx="18" fill="${PAPER}" opacity="${0.55 + i * 0.2}"/>
        <rect x="-80" y="-100" width="140" height="14" rx="7" fill="${PAPER_LINE}"/><rect x="-80" y="-70" width="110" height="14" rx="7" fill="${PAPER_LINE}"/>`,
        300 + (i - 1) * 46, 800 + (i - 1) * -26, { o: k, r: (i - 1) * 6 });
    }
    const xk = appear(t, wCopies, 0.3);
    const xs = at(cross(C.red), 300, 800, { s: 3.2 * xk, o: xk });
    let list = "";
    ["c1", "c2", "c3"].forEach((id, i) => {
      const k = appear(t, wList + i * 0.18, 0.35);
      list += at(cardOf(id, 0, 330), 770, 680 + i * 120 + (1 - k) * 40, { o: k });
    });
    const svg = copies + xs + list +
      lbl("old copies", 300, 1040, 36, C.muted, appear(t, tw + 0.2, 0.3), "middle", 800) +
      lbl("a list of steps", 770, 1040, 36, C.green, appear(t, wList, 0.3), "middle", 800);
    const top = headline(`Not copies. ${hi("A list.", C.green)}`, 84);
    return { top, svg, glow: C.green };
  }

  // shared state for steps 1–3 / payoff
  const w1a = T.word("s1", "every"), w1b = T.word("s1", "goes"), w1c = T.word("s1", "stack"),
    wNote = T.word("s1", "note");
  const drop = (t0) => appear(t, t0, 0.4, ease.back);

  // STEP 1: every change goes on top of a stack, with a note on how to reverse it.
  if (t < s2 - 0.15) {
    const k1 = drop(w1a), k2 = drop(w1b), k3 = drop(w1c);
    const subO = appear(t, wNote, 0.4, ease.out);
    const st = { hello: prog(t, w1a, w1a + 0.5), bold: k2 > 0.5 ? 1 : 0, meet: 1 - clamp(k3), bye: 0 };
    let svg = at(doc(t, st), 290, 800, { s: 0.78 });
    [["c1", k1], ["c2", k2], ["c3", k3]].forEach(([id, k], i) => {
      if (k > 0) svg += at(cardOf(id, subO), UNDO_X, slotY(i) - (1 - Math.min(1, k)) * 260, { o: clamp(k * 1.5) });
    });
    svg += lbl("newest on top", UNDO_X, slotY(2) - 78, 28, C.muted, appear(t, w1c + 0.3, 0.3), "middle", 700);
    const top = pill("STEP 1", C.blue) + headline(`Every change goes on a ${hi("stack", C.blue)}`, 84);
    return { top, topO: appear(t, s1 - 0.15, 0.3, ease.out), svg, glow: C.blue };
  }

  // STEP 2: Ctrl+Z (or Cmd+Z on a Mac) takes the top step and runs it backwards.
  const wPress = T.word("s2", "control"), wCmd = T.word("s2", "command"),
    wTakes = T.word("s2", "takes"), wRuns = T.word("s2", "runs"), wBack = T.word("s2", "backwards");
  const lift = appear(t, wTakes, 0.45, ease.out);           // top card lifts off
  const spin = ease.inOut(prog(t, wRuns, wRuns + 0.7));    // card runs backwards
  const restored = prog(t, wBack, wBack + 0.4);            // the line comes back
  if (t < s3 - 0.15) {
    const keysO = 1 - prog(t, wTakes - 0.1, wTakes + 0.2);
    const p = Math.max(press(t, wPress), press(t, wCmd));
    const macO = appear(t, wCmd, 0.3, ease.out);
    const st = { hello: 1, bold: 1, meet: restored, bye: 0 };
    let svg = at(doc(t, st), 290, 800, { s: 0.78 });
    svg += at(cardOf("c1", 1), UNDO_X, slotY(0)) + at(cardOf("c2", 1), UNDO_X, slotY(1));
    const cy = lerp(slotY(2), 690, lift);
    svg += at(cardOf("c3", 1), UNDO_X, cy, { r: -360 * spin, s: lerp(1, 0.92, lift) });
    if (spin > 0) svg += at(`<path d="M 30 -40 A 50 50 0 1 0 48 18" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 18 -58 L 34 -38 L 10 -24" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
      470, 690, { o: 1 - prog(t, wBack + 0.6, wBack + 1.0), s: 0.9 });
    svg += at(combo(p), UNDO_X, 618, { s: 0.62, o: keysO });
    svg += lbl("Cmd+Z on a Mac", UNDO_X, 702, 30, C.muted, macO * keysO, "middle", 700);
    const top = pill("STEP 2", C.accent) + headline(`${hi("Ctrl+Z")} runs the top step ${hi("backwards")}`, 76);
    return { top, topO: appear(t, s2 - 0.15, 0.3, ease.out), svg, glow: C.accent };
  }

  // from step 3 on: two piles, UNDO (right) and REDO (left)
  const wMoves = T.word("s3", "moves"), wRedo = T.word("s3", "redo");
  const mv = ease.inOut(prog(t, wMoves, wMoves + 0.6));

  // STEP 3: the step moves to a second stack, so redo can bring it back.
  if (t < pay - 0.15) {
    const docO = 1 - prog(t, s3 - 0.15, s3 + 0.25);
    let svg = docO > 0 ? at(doc(t, { hello: 1, bold: 1, meet: 1, bye: 0 }, false), 290, 800, { s: 0.78, o: docO }) : "";
    const pilesO = appear(t, s3 + 0.1, 0.35, ease.out);
    svg += pileLabel("UNDO", UNDO_X, C.blue, pilesO) + pileLabel("REDO", REDO_X, C.green, pilesO);
    svg += at(cardOf("c1", 1), UNDO_X, slotY(0)) + at(cardOf("c2", 1), UNDO_X, slotY(1));
    svg += at(cardOf("c3", 1), lerp(UNDO_X, REDO_X, mv), lerp(690, slotY(0), mv) - Math.sin(mv * Math.PI) * 80, { s: lerp(0.92, 1, mv) });
    const ak = prog(t, wRedo, wRedo + 0.7);
    if (ak > 0) svg += arrowCurve(REDO_X + 60, slotY(0) - 70, UNDO_X - 40, slotY(2) - 40, ak, C.green) +
      lbl("redo brings it back", REDO_X, 690, 30, C.green, ak, "middle", 800);
    const top = pill("STEP 3", C.green) + headline(`Into the ${hi("redo", C.green)} stack`, 84);
    return { top, topO: appear(t, s3 - 0.15, 0.3, ease.out), svg, glow: C.green };
  }

  // PAYOFF: type something new, and the redo stack is cleared.
  if (t < lim - 0.15) {
    const wType = T.word("pay", "type"), wRedo2 = T.word("pay", "redo"), wClr = T.word("pay", "cleared");
    const k4 = appear(t, wType, 0.4, ease.back);
    const raise = ease.out(prog(t, pay - 0.1, pay + 0.4));
    const binO = appear(t, wRedo2, 0.3, ease.out);
    const gone = ease.inOut(prog(t, wClr, wClr + 0.5));
    let svg = pileLabel("UNDO", UNDO_X, C.blue) + pileLabel("REDO", REDO_X, C.green, 1 - 0.6 * gone);
    svg += at(cardOf("c1", 1), UNDO_X, slotY(0)) + at(cardOf("c2", 1), UNDO_X, slotY(1));
    if (k4 > 0) svg += at(cardOf("c4", 1), UNDO_X, slotY(2) - (1 - Math.min(1, k4)) * 260, { o: clamp(k4 * 1.5) });
    svg += at(bin(gone > 0 && gone < 1 ? 1 : 0), REDO_X, 990, { o: binO });
    const ry = lerp(slotY(0), 800, raise);
    if (gone < 1) svg += at(cardOf("c3", 1), REDO_X, lerp(ry, 990, gone), { s: lerp(1, 0.25, gone), o: 1 - gone * 0.9 });
    if (gone > 0.6) svg += at(cross(C.red), REDO_X + 120, 580, { s: 1.2 * appear(t, wClr + 0.3, 0.3) });
    svg += lbl("new change", UNDO_X, slotY(2) - 78, 28, C.accent, appear(t, wType + 0.2, 0.3), "middle", 800);
    const top = headline(`Type something new: ${hi("redo is cleared", C.red)}`, 84);
    return { top, topO: appear(t, pay - 0.15, 0.3, ease.out), svg, glow: C.red };
  }

  // LIMIT: the list isn't endless; Office keeps the last 100 steps by default.
  if (t < cta - 0.15) {
    const wLimit = T.word("limit", "limit"), wKeeps = T.word("limit", "keeps"), wHund = T.word("limit", "hundred");
    const rate = 0.32; // a new mini card every 0.32 s
    const n = Math.max(0, (t - lim) / rate);
    let svg = "";
    const cols = [C.blue, "#B07CFF", C.red, C.accent, C.green];
    const capY = 640; // the limit line
    for (let i = 0; i < 9; i++) {
      // card i from the top; position shifts down as new cards arrive
      const idx = Math.floor(n) - i;
      if (idx < 0) continue;
      const frac = n - Math.floor(n);
      const y = capY + 40 + (i + ease.out(clamp(frac * 2))) * 46;
      const fall = y > 1000 ? clamp((y - 1000) / 46) : 0;
      svg += `<rect x="${330 - 160}" y="${y - 18 + fall * 30}" width="320" height="36" rx="12" fill="${C.bg2}" stroke="${cols[idx % 5]}" stroke-width="4" opacity="${1 - fall}"/>`;
    }
    const capO = appear(t, wLimit, 0.3, ease.out);
    svg += `<line x1="140" y1="${capY}" x2="520" y2="${capY}" stroke="${C.red}" stroke-width="6" stroke-dasharray="18 12" opacity="${capO}"/>` +
      lbl("limit", 330, capY - 20, 30, C.red, capO, "middle", 800) +
      lbl("oldest steps drop off", 330, 1070, 28, C.muted, appear(t, wLimit + 0.3, 0.3), "middle", 700);
    const count = Math.round(100 * ease.out(prog(t, wKeeps, wHund + 0.2)));
    const nk = appear(t, wKeeps, 0.3, ease.out);
    svg += `<text x="770" y="860" text-anchor="middle" opacity="${nk}" style="font-family:Inter;font-weight:800;font-size:170px;font-variant-numeric:tabular-nums" fill="${C.ink}">${count}</text>` +
      lbl("steps", 770, 930, 48, C.accent, nk, "middle", 800) +
      lbl("Microsoft Office default", 770, 990, 30, C.muted, appear(t, T.word("limit", "microsoft"), 0.3), "middle", 700);
    const top = headline(`The list has a ${hi("limit", C.red)}`, 92);
    return { top, topO: appear(t, lim - 0.15, 0.3, ease.out), svg, glow: C.accent };
  }

  // CTA: send it to the Ctrl+Z spammer
  const p = press(t, cta + 0.3 + Math.floor((t - cta - 0.3) / 0.22) * 0.22, 0.06);
  let svg = at(combo(t > cta + 0.3 ? p : 0), 540, 800, { s: 1.15 });
  for (let i = 0; i < 4; i++) {
    const t0 = cta + 0.4 + i * 0.44, k = prog(t, t0, t0 + 0.8);
    if (k > 0 && k < 1) svg += lbl("undo", 540 + (i % 2 ? 250 : -250), 800 - k * 120, 38, C.accent, 1 - k, "middle", 800);
  }
  const top = headline(`Send this to the friend who spams ${hi("Ctrl+Z")}`, 88);
  return { top, topO: appear(t, cta - 0.15, 0.3, ease.out), svg, glow: C.accent };
}

function COVER(T) {
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #14", C.accent) + HOOK_TOP(100),
    svg: at(doc(0, { hello: 1, bold: 1, meet: 0.35, bye: 0 }, false), 300, 900, { s: 0.74 }) +
      at(cardOf("c1", 1, 340), 760, 1010) + at(cardOf("c2", 1, 340), 760, 900) + at(cardOf("c3", 1, 340), 760, 790) +
      at(combo(0.6), 540, 1200, { s: 0.85 }),
    glow: C.blue,
  };
}
