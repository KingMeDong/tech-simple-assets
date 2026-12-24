// Reel 039 — Why does your iPhone want another update already?
// Idea: a small "x.x.1" update is a patch kit, not a feature drop. Open the update box and three patch cards fall
// out (Apple's security note for iOS 27.3.1 lists three fixes); one of them closes a hole Apple says may have been
// used against specific, targeted people on older iOS; Apple stays quiet about flaws until the fix is out. Payoff:
// Settings > General > Software Update, then Automatic Updates > Automatically Install (overnight, charging, Wi-Fi).
// Rules = B (B1, B2, B3, B5/D9), structure arm = steps, CTA = topic (send), the topic-CTA arm of experiment 11.
// Sources: Apple Support 149076 (About iOS 27 Updates), 150281 (security content of iOS 27.3.1), 100100 (Apple
// security releases), 118575 (Update your iPhone or iPad).
// Accuracy notes for the visuals: the phone, gear tile, box, cards, chips, toggle and prompt are our own drawings
// in the channel palette, not Apple's design. No logos; "iOS 27.3.1" appears as plain text only. The prompt card in
// the CTA is a generic example ("Update available · Later · Install"), not a copy of an iOS screen.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);

const ORANGE = C.accent, GREEN = C.green, BLUE = C.blue, RED = C.red;

// ---------- drawings ----------
function gear(color = C.ink, r = 34) { // generic settings gear, centred
  let teeth = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    teeth += `<rect x="${-r * 0.17}" y="${-r * 1.18}" width="${r * 0.34}" height="${r * 0.42}" rx="${r * 0.08}" fill="${color}" transform="rotate(${(a * 180) / Math.PI})"/>`;
  }
  return teeth + `<circle r="${r * 0.86}" fill="${color}"/><circle r="${r * 0.36}" fill="${C.bg2}"/>`;
}
function gearTile(k = 1, badgeK = 0, num = "1") { // 120 rounded tile with a gear and an optional red badge
  let s = `<rect x="-60" y="-60" width="120" height="120" rx="28" fill="${C.line}"/>` + gear(C.ink, 34);
  if (badgeK > 0) s += g(`<circle r="26" fill="${RED}"/>` + lbl(num, 0, 11, 30, C.ink), { x: 56, y: -56, s: badgeK });
  return g(s, { s: k });
}
function chip(text, k, color = C.bg2, ink = C.ink, size = 34, w = null) {
  if (k <= 0) return "";
  const ww = w || Math.max(120, text.length * size * 0.56 + 48);
  return g(`<rect x="${-ww / 2}" y="-32" width="${ww}" height="64" rx="32" fill="${color}" stroke="${C.line}" stroke-width="4"/>` + lbl(text, 0, size * 0.36, size, ink), { s: k });
}
function shield(color = GREEN, k = 1) { // ~150 high, centred
  return g(`<path d="M 0 -76 L 62 -52 V 4 Q 62 52 0 78 Q -62 52 -62 4 V -52 Z" fill="${color}"/>
    <path d="M 0 -56 L 44 -38 V 4 Q 44 38 0 58 Z" fill="${C.ink}" opacity="0.18"/>`, { s: k });
}
function box(open = 0) { // an update box, ~220 wide, lid lifts with open 0..1
  const lift = -70 * open, rot = -18 * open;
  return `<rect x="-110" y="-40" width="220" height="150" rx="18" fill="${C.bg2}" stroke="${C.ink}" stroke-width="7"/>
    <g transform="translate(-118 ${-40 + lift}) rotate(${rot})"><rect x="0" y="-34" width="236" height="40" rx="12" fill="${C.bg2}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="100" y="-34" width="36" height="40" fill="${ORANGE}" opacity="0.85"/></g>`;
}
function netIcon(color = C.ink) { // two nodes joined by a line, with a small lock
  return `<circle cx="-34" cy="-8" r="14" fill="${color}"/><circle cx="34" cy="-8" r="14" fill="${color}"/>
    <path d="M -20 -8 H 20" stroke="${color}" stroke-width="7" stroke-dasharray="7 6"/>` + g(lock(1, color, 0.38), { y: 20 });
}
function backupIcon(color = C.ink) { // stacked database discs
  return `<ellipse cx="0" cy="-28" rx="32" ry="11" fill="${color}"/>
    <path d="M -32 -28 V 26 Q -32 38 0 38 Q 32 38 32 26 V -28" fill="none" stroke="${color}" stroke-width="7"/>
    <path d="M -32 -2 Q -32 10 0 10 Q 32 10 32 -2" fill="none" stroke="${color}" stroke-width="6"/>`;
}
function webIcon(color = C.ink) { return globe(color); }
function patchCard(icon, title, k, accent = GREEN, num = "") { // 230 x 250 card
  if (k <= 0) return "";
  let s = `<rect x="-115" y="-125" width="230" height="250" rx="26" fill="${C.bg2}" stroke="${accent}" stroke-width="6"/>`;
  s += g(icon, { y: -30, s: 1.05 });
  s += lbl(title, 0, 72, title.length > 12 ? 26 : 30, C.ink);
  s += lbl("fixed", 0, 106, 24, accent, 1, "middle", 700);
  if (num) s += g(`<circle r="26" fill="${accent}"/>` + lbl(num, 0, 10, 28, C.bg), { x: 100, y: -112 });
  return g(s, { s: k });
}
function target(k, t, color = ORANGE) { // crosshair rings
  if (k <= 0) return "";
  const p = 1 + 0.05 * Math.sin(t * 6);
  return g(`<circle r="70" fill="none" stroke="${color}" stroke-width="7"/><circle r="40" fill="none" stroke="${color}" stroke-width="6"/>
    <circle r="9" fill="${color}"/><path d="M 0 -96 V -54 M 0 54 V 96 M -96 0 H -54 M 54 0 H 96" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`, { s: k * p });
}
function person(color = C.muted) { // generic figure, ~150 high
  return `<circle cx="0" cy="-50" r="34" fill="${color}"/><path d="M -62 72 Q -62 0 0 0 Q 62 0 62 72 Z" fill="${color}"/>`;
}
function bubble(w, h, color = C.bg2, stroke = C.line) { // speech bubble centred, tail bottom-left
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="${color}" stroke="${stroke}" stroke-width="5"/>
    <path d="M ${-w / 2 + 50} ${h / 2 - 2} L ${-w / 2 + 34} ${h / 2 + 34} L ${-w / 2 + 84} ${h / 2 - 2} Z" fill="${color}"/>`;
}
function toggle(on, k = 1) { // ~96 x 52, centred; on: 0..1
  const x = lerp(-22, 22, on), col = on > 0.5 ? GREEN : C.line;
  return g(`<rect x="-48" y="-26" width="96" height="52" rx="26" fill="${col}"/><circle cx="${x}" cy="0" r="21" fill="${C.ink}"/>`, { s: k });
}
function row(text, k, right = "", x0 = -300, w = 600) { // a settings-like row (our own drawing)
  if (k <= 0) return "";
  return g(`<rect x="${x0}" y="-44" width="${w}" height="88" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
    lbl(text, x0 + 34, 12, 34, C.ink, 1, "start") + right, { s: k });
}
function moon(color = C.ink) { return `<path d="M 14 -34 A 36 36 0 1 0 34 14 A 28 28 0 1 1 14 -34 Z" fill="${color}"/>`; }
function plug(color = C.ink) { // charging bolt in a circle
  return `<circle r="36" fill="none" stroke="${color}" stroke-width="7"/><path d="M 6 -24 L -14 4 H 2 L -6 26 L 16 -4 H 0 Z" fill="${color}"/>`;
}
function hand(color = C.ink) { // pointing finger, tip at 0,0
  return `<path d="M -10 0 Q -14 -4 -14 -10 V -60 Q -14 -72 -2 -72 Q 10 -72 10 -60 V -26 Q 22 -34 30 -22 Q 42 -30 48 -16 Q 62 -20 62 0 V 26 Q 62 58 30 62 H 8 Q -14 62 -24 40 L -44 6 Q -50 -6 -38 -10 Q -28 -12 -20 -2 Z"
    fill="${C.bg2}" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>`;
}
function plane(color = C.ink) { // paper plane, ~90 wide
  return `<path d="M -46 6 L 46 -36 L 14 40 L 2 12 Z" fill="${color}"/><path d="M 2 12 L 46 -36" stroke="${C.bg}" stroke-width="4"/>`;
}

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), ct = T.start("cta");

  // ---------------- Hook: the settings tile gets a red badge; 27.3 -> 27.3.1 ----------------
  if (t < tw) {
    const up = T.word("hook", "update"), al = T.word("hook", "already");
    const content = g(gearTile(1, appear(t, up - 0.1, 0.35)), { y: -40 }) + lbl("Software", 0, 70, 22, C.muted, 1, "middle", 700) + lbl("Update", 0, 96, 22, C.muted, 1, "middle", 700);
    let svg = at(phone({ glow: t > up ? ORANGE : null, content }), 400, 840, { s: 1.15 * appear(t, 0, 0.35) });
    const vk = appear(t, al - 0.15, 0.35);
    svg += at(chip("27.3", vk, C.bg2, C.muted, 38, 170), 800, 720);
    if (vk > 0) svg += at(okBadge(1, 22), 885, 690, { s: vk });
    svg += `<path d="M 800 770 V 830" stroke="${C.muted}" stroke-width="6" stroke-dasharray="8 8" opacity="${vk}"/>`;
    svg += at(chip("27.3.1", appear(t, al, 0.35), ORANGE, C.bg, 38, 190), 800, 880);
    svg += lbl("?", 800, 1010, 100, ORANGE, appear(t, al + 0.25, 0.3, ease.out));
    return { top: headline(`Why does your iPhone want ${hi("another update")} already?`, 80), svg, glow: ORANGE };
  }

  // ---------------- Twist: "new features" crossed out; what's inside stays a question ----------------
  if (t < s1) {
    const nw = T.word("twist", "new"), fe = T.word("twist", "features");
    let svg = "";
    const ck = appear(t, tw, 0.35);
    let card = `<rect x="-230" y="-90" width="460" height="180" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` + lbl("NEW FEATURES", 0, 16, 50, C.ink);
    for (let i = 0; i < 3; i++) card += g(`<path d="M 0 -18 L 5 -5 L 18 0 L 5 5 L 0 18 L -5 5 L -18 0 L -5 -5 Z" fill="${ORANGE}"/>`, { x: -200 + i * 30, y: -62 + (i % 2) * 18, s: 0.8 });
    svg += at(card, 540, 640, { s: ck });
    const sk = prog(t, fe, fe + 0.4);
    if (sk > 0) svg += `<path d="M 330 ${640 - 2} L ${330 + 420 * sk} ${640 - 2}" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`;
    svg += at(`<rect x="-150" y="-110" width="300" height="220" rx="28" fill="none" stroke="${C.muted}" stroke-width="6" stroke-dasharray="16 12"/>` + lbl("?", 0, 34, 120, C.muted), 540, 930, { s: appear(t, fe + 0.2, 0.4) });
    return { top: headline(`This one isn't about ${hi("new features")}`, 84), svg, glow: C.blue };
  }

  // ---------------- Step 1: open the box: three security fixes ----------------
  if (t < s2) {
    const ins = T.word("s1", "inside"), ap = T.word("s1", "Apple's"), se = T.word("s1", "security"), th = T.word("s1", "Three");
    let svg = "";
    const open = ease.inOut(prog(t, ins - 0.1, ins + 0.5));
    const boxY = lerp(820, 1000, ease.inOut(prog(t, se - 0.4, se + 0.2)));
    svg += at(box(open), 540, boxY, { s: appear(t, s1, 0.35) });
    svg += lbl("iOS 27.3.1", 540, boxY + 60, 34, C.ink, appear(t, s1 + 0.1, 0.3, ease.out));
    svg += lbl("Apple's note: security fixes", 540, 560, 36, GREEN, appear(t, ap, 0.35, ease.out));
    const cards = [[netIcon(), "network traffic", -1], [backupIcon(), "backups", 0], [webIcon(), "websites", 1]];
    cards.forEach(([icon, title, i], n) => {
      const k = appear(t, se + 0.1 + n * 0.2, 0.45);
      if (k <= 0) return;
      const fly = ease.out(prog(t, se + 0.1 + n * 0.2, se + 0.6 + n * 0.2));
      const x = lerp(540, 540 + i * 300, fly), y = lerp(boxY, 760, fly);
      svg += at(patchCard(icon, title, 1, GREEN, t > th + n * 0.12 ? String(n + 1) : ""), x, y, { s: 0.86 * k });
    });
    return { top: pill("STEP 1", ORANGE) + headline(`Look ${hi("inside")}`, 84), topO: appear(t, s1, 0.3, ease.out), svg, glow: t > se ? GREEN : C.blue };
  }

  // ---------------- Step 2: one fix closed a hole used against specific, targeted people; Apple stays quiet until the fix ----------------
  if (t < s3) {
    const ap = T.word("s2", "Apple"), at1 = T.word("s2", "attack"), sp = T.word("s2", "specific"), ol = T.word("s2", "older"),
      an = T.word("s2", "And"), di = T.word("s2", "discuss"), fx = T.word("s2", "fix");
    let svg = "";
    const part2 = prog(t, an - 0.2, an + 0.3); // second half: the quiet-until-fixed bubble
    const k1 = 1 - part2;
    // the backup card, centre, with a target on "attack"
    const ck = appear(t, s2 + 0.1, 0.4);
    svg += at(patchCard(backupIcon(), "backups", 1, ORANGE, "2"), 330, 760, { s: 0.95 * ck * lerp(1, 0.7, part2), o: lerp(1, 0.35, part2) });
    if (k1 > 0) {
      svg += at(target(appear(t, at1 - 0.1, 0.4), t), 330, 730, { o: k1 });
      svg += lbl("extremely sophisticated attack", 330, 930, 30, ORANGE, appear(t, at1, 0.35, ease.out) * k1);
      // specific, targeted people: one figure in a target
      const pk = appear(t, sp - 0.1, 0.4);
      svg += at(person(ORANGE), 780, 720, { s: 0.85 * pk, o: k1 });
      svg += at(target(pk, t), 780, 700, { s: 1.2, o: 0.8 * k1 });
      svg += lbl("specific, targeted", 780, 860, 32, C.ink, pk * k1);
      svg += lbl("people", 780, 900, 32, C.ink, pk * k1);
      svg += at(chip("older iOS (before 27.3)", appear(t, ol - 0.1, 0.35), C.bg2, C.muted, 30, 400), 780, 990, { o: k1 });
    }
    // part 2: Apple keeps quiet until the fix is out
    if (part2 > 0) {
      const qk = appear(t, an - 0.1, 0.4);
      const fk = prog(t, fx - 0.1, fx + 0.4);
      let b = bubble(420, 170, C.bg2, fk > 0.5 ? GREEN : C.line);
      if (fk < 0.5) b += lbl("…", 0, 4, 90, C.muted) + g(lock(1, C.muted, 0.7), { x: 150, y: -10 });
      else b += g(shield(GREEN, 0.55), { x: -120, y: 0 }) + lbl("fix is out", 50, 14, 46, C.ink);
      svg += at(b, 660, 760, { s: qk * (1 + 0.06 * Math.sin(Math.PI * fk)) });
      svg += lbl("Apple doesn't discuss a flaw", 660, 920, 32, C.ink, appear(t, di - 0.1, 0.35, ease.out));
      svg += lbl("until the fix is out", 660, 962, 32, fk > 0.5 ? GREEN : C.muted, appear(t, di + 0.2, 0.35, ease.out));
    }
    return { top: pill("STEP 2", ORANGE) + headline(`Why it ${hi("matters")}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: part2 > 0.5 && t > fx ? GREEN : ORANGE };
  }

  // ---------------- Step 3: install it, then let it install itself overnight ----------------
  if (t < ct) {
    const se = T.word("s3", "Settings"), ge = T.word("s3", "General"), so = T.word("s3", "Software"), au = T.word("s3", "Automatic"),
      tu = T.word("s3", "turn"), am = T.word("s3", "Automatically"), ov = T.word("s3", "overnight"), ch = T.word("s3", "charges"), wi = T.word("s3", "Wi-Fi");
    let svg = "";
    // before the path: the update tile, waiting
    const wk = appear(t, s3, 0.35) * (1 - prog(t, se - 0.2, se + 0.2));
    if (wk > 0) svg += at(gearTile(1.4, 1), 540, 840, { s: wk });
    // the path: Settings › General › Software Update
    const pathY = 580;
    svg += at(chip("Settings", appear(t, se - 0.1, 0.35), C.bg2, C.ink, 30, 180), 180, pathY);
    svg += lbl("›", 296, pathY + 12, 40, C.muted, appear(t, ge - 0.2, 0.3, ease.out));
    svg += at(chip("General", appear(t, ge - 0.1, 0.35), C.bg2, C.ink, 30, 170), 400, pathY);
    svg += lbl("›", 506, pathY + 12, 40, C.muted, appear(t, so - 0.2, 0.3, ease.out));
    svg += at(chip("Software Update", appear(t, so - 0.1, 0.35), ORANGE, C.bg, 30, 300), 680, pathY);
    // rows
    svg += at(row("Automatic Updates", appear(t, au - 0.1, 0.35), lbl("›", 270, 14, 44, C.muted)), 540, 710);
    const on = ease.inOut(prog(t, am + 0.1, am + 0.5));
    svg += at(row("Automatically Install", appear(t, tu - 0.1, 0.35), g(toggle(on), { x: 220 })), 540, 820);
    // overnight, charging, Wi-Fi
    const icons = [[moon(C.ink), "overnight", ov], [plug(GREEN), "charging", ch], [wifiIcon(C.ink, 9), "Wi-Fi", wi]];
    icons.forEach(([ic, name, w], i) => {
      const k = appear(t, w - 0.1, 0.35);
      if (k <= 0) return;
      const x = 270 + i * 270;
      svg += at(`<circle r="62" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` + g(ic, { y: i === 2 ? -12 : 0, s: 0.9 }), x, 960, { s: k });
      svg += lbl(name, x, 1062, 30, C.ink, k);
    });
    return { top: pill("STEP 3", ORANGE) + headline(`Install it, ${hi("automatically")}`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: on > 0.5 ? GREEN : ORANGE };
  }

  // ---------------- CTA: send this to someone who always taps "Later" ----------------
  const sd = T.word("cta", "Send"), al = T.word("cta", "always"), tp = T.word("cta", "taps"), la = T.word("cta", "later");
  let svg = "";
  const pk = appear(t, sd - 0.05, 0.35);
  const fly = ease.inOut(prog(t, sd + 0.2, sd + 1.0));
  svg += at(plane(ORANGE), lerp(260, 860, fly), lerp(640, 560, fly), { s: pk, r: -8 });
  // a generic prompt card with Later / Install
  const ck = appear(t, al - 0.3, 0.4);
  let card = `<rect x="-280" y="-130" width="560" height="260" rx="34" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
    g(gearTile(0.55, 1), { x: -200, y: -50 }) + lbl("Update available", -130, -36, 38, C.ink, 1, "start") +
    lbl("(example)", -130, 2, 24, C.muted, 1, "start", 700);
  card += `<rect x="-250" y="40" width="230" height="64" rx="32" fill="${C.line}"/>` + lbl("Later", -135, 84, 32, C.ink);
  card += `<rect x="20" y="40" width="230" height="64" rx="32" fill="${ORANGE}"/>` + lbl("Install", 135, 84, 32, C.bg);
  svg += at(card, 540, 860, { s: ck });
  // repeated taps on "Later"
  for (let i = 0; i < 3; i++) {
    const tt = tp - 0.1 + i * 0.22;
    const r = prog(t, tt, tt + 0.35);
    if (r > 0 && r < 1) svg += `<circle cx="480" cy="935" r="${lerp(10, 70, r)}" fill="none" stroke="${C.ink}" stroke-width="5" opacity="${1 - r}"/>`;
  }
  const hk = appear(t, al, 0.35);
  if (hk > 0) svg += at(hand(C.ink), 482, 1007 + 10 * Math.max(0, Math.sin(t * 14)), { s: hk });
  return { top: headline(`Send this to someone who always taps ${hi("later")}`, 82), svg, glow: ORANGE };
}

function COVER(T) {
  const content = g(gearTile(1, 1), { y: -40 }) + lbl("Software", 0, 70, 22, C.muted, 1, "middle", 700) + lbl("Update", 0, 96, 22, C.muted, 1, "middle", 700);
  let svg = at(phone({ glow: ORANGE, content }), 380, 860, { s: 1.15 });
  svg += at(shield(GREEN, 1.25), 790, 760);
  svg += at(check(C.bg, 1), 790, 760, { s: 1.4 });
  svg += at(chip("27.3.1", 1, ORANGE, C.bg, 40, 200), 790, 940);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #39", ORANGE) + headline(`Why does your iPhone want ${hi("another update")} already?`, 80),
    svg: g(svg, { y: 40 }), glow: ORANGE,
  };
}
