// Reel 029 — Can Instagram tell if a photo is AI? (B rules, facts arm, question CTA)
// Idea: a photo turns around and shows its "back": the file. Clue 1 is a hidden note inside the
// file that AI and editing tools can add; clue 2 is the creator, who has to label realistic AI
// photos. The note can be cut off and systems can miss some. Surprise last: the label costs no
// reach, but an unlabeled realistic AI post stops being recommended.
// Sources: Instagram for Creators post of 2026-12-02; Meta Newsroom post of 2024-02-06.
// Generic phone, photo and file only: no Instagram/Meta/AI-tool logos, no copy of Instagram's UI.

const PURPLE = "#8B6CFF", YEL = "#FFC94D";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 32) => badge(check(C.bg, k), C.green, r);
const noBadge = (r = 32) => badge(cross(C.bg), C.red, r);

// ---------- icons ----------
function magnifier(color = C.ink) {
  return `<circle cx="-10" cy="-10" r="34" fill="none" stroke="${color}" stroke-width="10"/>
    <line x1="16" y1="16" x2="44" y2="44" stroke="${color}" stroke-width="12" stroke-linecap="round"/>`;
}
function sparkle(color = PURPLE, r = 46) { // 4-point "AI tool" star
  const q = r * 0.28;
  return `<path d="M 0 ${-r} Q ${q} ${-q} ${r} 0 Q ${q} ${q} 0 ${r} Q ${-q} ${q} ${-r} 0 Q ${-q} ${-q} 0 ${-r} Z" fill="${color}"/>
    <path d="M ${r * 0.9} ${-r * 0.95} l 6 -14 l 6 14 l 14 6 l -14 6 l -6 14 l -6 -14 l -14 -6 Z" fill="${color}" opacity="0.8"/>`;
}
function person(color = C.ink) { // ~130 high, centred
  return `<circle cx="0" cy="-34" r="30" fill="${color}"/>
    <path d="M -54 64 Q -54 6 0 6 Q 54 6 54 64 Z" fill="${color}"/>`;
}
function scissors(color = C.ink, open = 1) {
  const a = 16 * open;
  return `<g transform="rotate(${-a})"><line x1="0" y1="0" x2="92" y2="-6" stroke="${color}" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="-14" r="18" fill="none" stroke="${color}" stroke-width="9"/></g>
    <g transform="rotate(${a})"><line x1="0" y1="0" x2="92" y2="6" stroke="${color}" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="14" r="18" fill="none" stroke="${color}" stroke-width="9"/></g>`;
}
function toggle(on, label, color = C.green) { // centred switch with label to the right
  const knobX = lerp(-26, 26, on);
  return `<rect x="-58" y="-32" width="116" height="64" rx="32" fill="${on > 0.5 ? color : C.line}"/>
    <circle cx="${knobX}" cy="0" r="24" fill="${C.ink}"/>` + lbl(label, 84, 12, 36, C.ink, 1, "start", 800);
}

// a big photo card (front side): sky, sun, mountains — generic, made-up scene
function photoFront(w = 380, h = 300) {
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${C.blue}"/>
    <circle cx="${w * 0.22}" cy="${-h * 0.16}" r="${h * 0.12}" fill="${YEL}"/>
    <path d="M ${-w / 2} ${h / 2 - 20} L ${-w * 0.18} ${-h * 0.05} L ${w * 0.02} ${h * 0.2} L ${w * 0.2} ${h * 0.02} L ${w / 2} ${h / 2 - 20} L ${w / 2} ${h / 2 - 26} Q ${w / 2} ${h / 2} ${w / 2 - 26} ${h / 2} L ${-w / 2 + 26} ${h / 2} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 26} Z" fill="${C.bg2}"/>`;
}
// the file (back side): a document with a folded corner and pixel rows
function fileBack(w = 380, h = 300, o = 1) {
  let s = `<path d="M ${-w / 2} ${-h / 2 + 20} Q ${-w / 2} ${-h / 2} ${-w / 2 + 20} ${-h / 2} L ${w / 2 - 60} ${-h / 2} L ${w / 2} ${-h / 2 + 60} L ${w / 2} ${h / 2 - 20} Q ${w / 2} ${h / 2} ${w / 2 - 20} ${h / 2} L ${-w / 2 + 20} ${h / 2} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 20} Z" fill="${C.bg2}" stroke="${C.ink}" stroke-width="7"/>
    <path d="M ${w / 2 - 60} ${-h / 2} L ${w / 2 - 60} ${-h / 2 + 60} L ${w / 2} ${-h / 2 + 60}" fill="none" stroke="${C.ink}" stroke-width="6"/>`;
  for (let i = 0; i < 5; i++) {
    const y = -h / 2 + 70 + i * 36;
    for (let j = 0; j < 9; j++) s += `<rect x="${-w / 2 + 30 + j * 34}" y="${y}" width="26" height="22" rx="5" fill="${[C.blue, C.accent, YEL, C.muted][(i * 3 + j) % 4]}" opacity="0.55"/>`;
  }
  return g(s, { o });
}
// the hidden note inside the file
function note(text = "made with AI", color = PURPLE, k = 1, sub = "") {
  const w = 300;
  return g(`<rect x="${-w / 2}" y="-44" width="${w}" height="88" rx="18" fill="${color}"/>
    <path d="M ${w / 2 - 34} -44 L ${w / 2} -44 L ${w / 2} -10 Z" fill="${C.bg}" opacity="0.35"/>` +
    lbl(text, 0, 13, 38, C.ink, 1, "middle", 800) + (sub ? lbl(sub, 0, 82, 26, C.muted, 1, "middle", 700) : ""), { s: k, o: k > 0 ? 1 : 0 });
}
// a small "AI label" tag like on a post (generic, our own design)
function aiTag(k = 1) {
  return g(`<rect x="-78" y="-26" width="156" height="52" rx="26" fill="${C.ink}"/>` +
    at(sparkle(PURPLE, 14), -48, 0) + lbl("AI label", 14, 12, 28, C.bg, 1, "middle", 800), { s: k, o: k > 0 ? 1 : 0 });
}
// a phone showing the photo
function phonePhoto(content = "") {
  return phone({ content: at(photoFront(150, 210), 0, -10) + content });
}
// a post card for the payoff: photo, optional AI tag, reach bar
function postCard(labeled, reachK, o = 1) {
  let s = `<rect x="-200" y="-230" width="400" height="460" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>`;
  s += at(photoFront(340, 240), 0, -70);
  if (labeled) s += at(aiTag(1), -88, -160, { s: 0.9 });
  s += lbl(labeled ? "labeled" : "no label", 0, 100, 34, labeled ? C.ink : C.muted, 1, "middle", 800);
  s += `<rect x="-160" y="140" width="320" height="30" rx="15" fill="${C.line}"/>`;
  s += `<rect x="-160" y="140" width="${Math.max(30, 320 * clamp(reachK))}" height="30" rx="15" fill="${labeled ? C.green : C.red}"/>`;
  s += lbl("recommended", 0, 210, 28, C.muted, 1, "middle", 700);
  return g(s, { o });
}

function SCENE(t, T) {
  // ---------------- Hook: a photo on a phone, a magnifier hunts for "AI" ----------------
  if (t < T.start("twist")) {
    const pA = appear(t, 0.05, 0.4);
    let svg = at(phonePhoto(), 540, 790, { s: lerp(0.85, 1.15, pA), o: pA });
    const mk = prog(t, 0.6, T.start("twist"));
    svg += at(magnifier(C.ink), 540 + 120 * Math.sin(mk * 5), 760 + 70 * Math.cos(mk * 4), { s: 1.3, o: appear(t, 0.5, 0.3) });
    const q = appear(t, T.word("hook", "ai") - 0.1, 0.35);
    svg += lbl("AI?", 800, 620, 72, C.accent, q, "middle", 800);
    return { top: headline(`Can Instagram tell if a photo ${hi("is AI?", C.accent)}`, 86), svg, glow: C.blue };
  }

  // ---------------- Twist: the clue isn't in the picture; it's inside the file ----------------
  if (t < T.start("f1")) {
    const a = T.start("twist"), pic = T.word("twist", "picture"), hid = T.word("twist", "hidden"), file = T.word("twist", "file");
    const inA = ease.out(prog(t, a, a + 0.3));
    // the picture alone: a magnifier finds nothing (crossed)
    const flip = ease.inOut(prog(t, hid - 0.3, hid + 0.35));            // 0 front, 1 back
    const sx = Math.abs(Math.cos(flip * Math.PI));
    const front = flip < 0.5;
    let svg = at(front ? photoFront() : fileBack(), 540, 800, { s: 1 });
    svg = `<g transform="translate(540 800) scale(${sx.toFixed(3)} 1) translate(-540 -800)">${svg}</g>`;
    const nope = appear(t, pic - 0.1, 0.3) * (1 - prog(t, hid - 0.4, hid - 0.2));
    svg += at(magnifier(C.ink), 760, 640, { s: 1.1, o: nope });
    svg += at(noBadge(30), 820, 590, { s: nope, o: nope > 0 ? 1 : 0 });
    // the note peeks out of the file on "file"
    const nk = appear(t, file - 0.1, 0.45);
    svg += at(note("hidden note", PURPLE, nk), 540, 1010);
    svg += lbl("the picture", 540, 1010, 34, C.muted, front ? appear(t, a + 0.2, 0.3, ease.out) * (1 - flip * 2) : 0, "middle", 800);
    const top = t < hid - 0.3
      ? headline(`One big clue ${hi("isn't in the picture", C.accent)}`, 82)
      : headline(`It's hidden ${hi("inside the file", PURPLE)}`, 82);
    return { top, topO: inA, svg, glow: t < hid ? C.blue : PURPLE };
  }

  // ---------------- Fact 1: tools tuck a note into the file; Instagram finds it -> AI label ----------------
  if (t < T.start("f2")) {
    const a = T.start("f1"), tools = T.word("f1", "tools"), tuck = T.word("f1", "tuck"), made = T.word("f1", "made"),
      finds = T.word("f1", "finds"), lab = T.word("f1", "label");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    // left: AI tool writes into the file
    const toolA = appear(t, tools - 0.2, 0.4);
    svg += at(sparkle(PURPLE, 54), 200, 700, { s: toolA, r: 10 * Math.sin(t * 3) });
    svg += lbl("AI / editing tool", 200, 800, 30, C.muted, toolA, "middle", 800);
    const fileA = appear(t, a + 0.1, 0.35, ease.out);
    svg += at(fileBack(260, 220), 540, 720, { o: fileA });
    // the note flies from the tool into the file on "tuck"
    const fly = ease.inOut(prog(t, tuck - 0.1, tuck + 0.6));
    const noteK = appear(t, tuck - 0.2, 0.3);
    svg += at(note("made with AI", PURPLE, noteK * lerp(0.7, 0.85, fly), "C2PA · IPTC signal"), lerp(200, 540, fly), lerp(880, 900, fly), { o: noteK > 0 ? 1 : 0 });
    // pulse when "made with AI" is spoken
    if (t > made - 0.1 && t < made + 0.6) svg += at(`<rect x="-140" y="-48" width="280" height="96" rx="22" fill="none" stroke="${YEL}" stroke-width="6" opacity="${1 - prog(t, made, made + 0.6)}"/>`, 540, 900, { s: lerp(0.9, 1.25, prog(t, made, made + 0.6)) });
    // right: the phone scans the file and the post gets an AI label
    const phA = appear(t, finds - 0.35, 0.4);
    const scan = prog(t, finds - 0.1, finds + 0.6);
    svg += at(phonePhoto(phA > 0 && scan < 1 ? `<rect x="-86" y="${lerp(-170, 150, scan)}" width="172" height="8" rx="4" fill="${C.green}" opacity="0.8"/>` : ""), 870, 820, { s: 0.85 * phA, o: phA > 0 ? 1 : 0 });
    const tagK = appear(t, lab - 0.15, 0.4);
    svg += at(aiTag(tagK), 870, 640);
    svg += `<path d="M 680 820 Q 740 780 770 800" fill="none" stroke="${C.green}" stroke-width="6" stroke-dasharray="12 8" opacity="${ease.out(prog(t, finds - 0.2, finds + 0.2))}"/>`;
    const top = pill("CLUE 1", PURPLE) + headline(`A hidden note: ${hi("made with AI", PURPLE)}`, 80);
    return { top, topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Fact 2: the creator — realistic AI photos need a label ----------------
  if (t < T.start("f3")) {
    const a = T.start("f2"), you = T.word("f2", "you"), month = T.word("f2", "month"), mis = T.word("f2", "mistake"),
      real = T.word("f2", "real"), lab = T.word("f2", "label");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const pA = appear(t, a + 0.05, 0.4);
    svg += at(person(C.ink), 230, 760, { s: 1.1 * pA, o: pA > 0 ? 1 : 0 });
    svg += lbl("you", 230, 880, 40, C.accent, pA, "middle", 800);
    // calendar chip "since Dec 2"
    const cA = appear(t, month - 0.15, 0.35);
    svg += at(`<rect x="-120" y="-40" width="240" height="80" rx="20" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` + lbl("since Dec 2", 0, 13, 36, YEL, 1, "middle", 800), 230, 990, { s: cA, o: cA > 0 ? 1 : 0 });
    // AI photo next to a real photo: which is which?
    const ph = appear(t, mis - 0.25, 0.4, ease.out);
    svg += at(photoFront(220, 170), 560, 720, { o: ph });
    svg += at(photoFront(220, 170), 830, 720, { o: ph });
    svg += lbl("AI photo", 560, 845, 30, PURPLE, ph, "middle", 800);
    svg += lbl("real photo", 830, 845, 30, C.muted, appear(t, real - 0.15, 0.3, ease.out), "middle", 800);
    svg += lbl("=", 695, 735, 60, C.ink, appear(t, real - 0.1, 0.3, ease.out), "middle", 800);
    // the label toggle switches on
    const on = ease.out(prog(t, lab - 0.05, lab + 0.3));
    svg += at(toggle(on, "AI label"), 610, 990, { o: appear(t, real - 0.1, 0.3, ease.out) });
    const top = pill("CLUE 2", C.accent) + headline(`The second clue ${hi("is you", C.accent)}`, 82);
    return { top, topO: inA, svg, glow: C.accent };
  }

  // ---------------- Fact 3: the note can be stripped; systems can miss some ----------------
  if (t < T.start("f4")) {
    const a = T.start("f3"), strip = T.word("f3", "stripped"), says = T.word("f3", "says"), miss = T.word("f3", "miss");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = at(fileBack(300, 240), 420, 760, { o: appear(t, a, 0.3, ease.out) });
    // the note hangs below the file, then is cut and falls away
    const cut = ease.inOut(prog(t, strip - 0.05, strip + 0.4));
    const fall = ease.inOut(prog(t, strip + 0.25, strip + 1.0));
    svg += at(note("made with AI", PURPLE, 0.8), 420, 960 + 260 * fall, { o: 1 - fall, r: 25 * fall });
    const sx = lerp(760, 540, ease.out(prog(t, a + 0.2, strip)));
    svg += at(scissors(C.ink, 1 - cut), sx, 905, { s: 1.1, o: (1 - fall) * appear(t, a + 0.1, 0.3, ease.out) });
    // the AI label on the right fades out; a magnifier with "?"
    const mA = appear(t, says - 0.25, 0.4);
    svg += at(magnifier(C.muted), 820, 760, { s: 1.6 * mA, o: mA > 0 ? 1 : 0 });
    svg += lbl("?", 806, 774, 70, C.accent, mA, "middle", 800);
    svg += lbl("can miss some", 820, 900, 34, C.muted, appear(t, miss, 0.3, ease.out), "middle", 800);
    svg += lbl("Instagram, on its own systems", 820, 950, 28, C.muted, appear(t, says - 0.1, 0.3, ease.out), "middle", 700);
    const top = pill("CATCH", C.red) + headline(`The note ${hi("can be stripped out", C.red)}`, 82);
    return { top, topO: inA, svg, glow: C.red };
  }

  // ---------------- Fact 4 (surprise last): label = no penalty; unlabeled = not recommended ----------------
  if (t < T.start("cta")) {
    const a = T.start("f4"), lab = T.word("f4", "label"), cost = T.word("f4", "cost"), spots = T.word("f4", "spots"),
      without = T.word("f4", "without"), stops = T.word("f4", "stops");
    const inA = ease.out(prog(t, a, a + 0.3));
    const lA = appear(t, a + 0.05, 0.4, ease.out);
    const uA = appear(t, spots - 0.2, 0.4, ease.out);
    const drop = ease.inOut(prog(t, stops - 0.1, stops + 0.6));
    let svg = at(postCard(true, 1), 300, 800, { o: lA, s: 0.95 });
    svg += at(postCard(false, lerp(1, 0.08, drop)), 780, 800, { o: uA, s: 0.95 });
    svg += at(okBadge(prog(t, cost, cost + 0.3), 34), 470, 585, { s: appear(t, cost - 0.1, 0.3), o: t > cost - 0.1 ? 1 : 0 });
    svg += at(noBadge(34), 950, 585, { s: appear(t, stops, 0.3), o: t > stops ? 1 : 0 });
    svg += lbl("realistic AI", 780, 1075, 30, C.red, appear(t, without - 0.1, 0.3, ease.out), "middle", 800);
    const top = t < spots - 0.25
      ? pill("SURPRISE", YEL) + headline(`The label ${hi("doesn't cost you reach", C.green)}`, 80)
      : pill("SURPRISE", YEL) + headline(`No label? ${hi("Not recommended", C.red)}`, 82);
    return { top, topO: inA, svg, glow: t < spots ? C.green : C.red };
  }

  // ---------------- CTA: would you label yours? ----------------
  const a = T.start("cta"), lab = T.word("cta", "label");
  const k = ease.out(prog(t, a, a + 0.35));
  let svg = at(phonePhoto(), 420, 800, { o: k, s: 1.05 });
  const on = 0.5 + 0.5 * Math.sin((t - lab) * 5);
  svg += at(toggle(t > lab ? on : 0, "AI label?"), 660, 800, { o: appear(t, lab - 0.3, 0.3, ease.out) });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Would you ${hi("label yours?", C.accent)}`, 90),
    topO: k, svg, glow: PURPLE,
  };
}

function COVER(T) {
  let svg = at(fileBack(380, 300), 540, 760);
  svg += at(photoFront(330, 250), 470, 700, { r: -6 });
  svg += at(note("made with AI", PURPLE, 1, ""), 640, 950, { r: 4 });
  svg += at(magnifier(C.ink), 800, 640, { s: 1.4 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #29", PURPLE) + headline(`Can Instagram tell if a photo ${hi("is AI?", C.accent)}`, 90),
    svg, glow: PURPLE,
  };
}
