// Reel 041 — What does your Screen Time actually count? (New Year's Day 2027 slot)
// Idea: a "day report" that fills up beat by beat. Minutes first, then a pickup counter that
// ticks each time a hand lifts the phone (an unlock counter on Android), a notification bell
// with per-app chips, then phone, tablet and laptop merging into one report when the sharing
// switch turns on. Payoff: where to find it on each phone, and an Android app timer that dims
// an app until a clock hits midnight.
// Sources: Apple iPhone User Guide "Set up Screen Time for yourself on iPhone" (iOS 27) and
// Android Help "Manage how you spend time on your Android phone with Digital Wellbeing",
// quoted in script.json / outline.md. Generic phones, tablet, laptop and app tiles only:
// no logos, no copied iOS or Android screens; app names are "App A/B/C".

const GOLD = "#FFC94D", PURPLE = "#A78BFA", PINK = "#FF6FA8";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
function tag(text, color, size = 34, textColor = C.bg) { // pill centred at 0,0
  const w = text.length * size * 0.62 + 48;
  return `<rect x="${(-w / 2).toFixed(1)}" y="${-size * 0.95}" width="${w.toFixed(1)}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, textColor, 1, "middle", 800);
}

// ---------- drawings ----------
const APPC = [C.blue, C.accent, C.green, PURPLE, PINK];
function appTile(color, k = 1, dim = 0) { // ~84 square, centred
  const c = dim > 0 ? C.muted : color;
  return `<rect x="-42" y="-42" width="84" height="84" rx="22" fill="${c}" opacity="${(lerp(1, 0.35, dim) * k).toFixed(2)}"/>` +
    `<circle r="16" fill="${C.bg}" opacity="${(0.55 * k * lerp(1, 0.5, dim)).toFixed(2)}"/>`;
}
// a big time readout on a phone screen
function timeReadout(h, m, color = C.ink) {
  return lbl(`${h}h ${String(m).padStart(2, "0")}m`, 0, 18, 52, color, 1, "middle", 800);
}
// day timeline: 24 slots with lit blocks, centred, width w
function dayTimeline(w, k, blocks, color = C.blue, label = "TODAY") {
  const x0 = -w / 2;
  let s = `<rect x="${x0}" y="-22" width="${w}" height="44" rx="14" fill="${C.line}"/>`;
  blocks.forEach(([a, b], i) => {
    const show = clamp(k * blocks.length - i);
    if (show <= 0) return;
    const bx = x0 + w * a / 24, bw = w * (b - a) / 24 * show;
    s += `<rect x="${bx.toFixed(1)}" y="-22" width="${Math.max(6, bw).toFixed(1)}" height="44" rx="10" fill="${color}"/>`;
  });
  s += lbl(label, x0, -40, 28, C.muted, 1, "start", 800);
  s += lbl("0:00", x0, 62, 24, C.muted, 1, "start", 700) + lbl("24:00", x0 + w, 62, 24, C.muted, 1, "end", 700);
  return s;
}
// per-app usage bars (generic names)
function appBars(k, rows, w = 520) {
  let s = "";
  rows.forEach(([name, mins, color], i) => {
    const y = i * 92, show = clamp(k * rows.length - i);
    s += at(appTile(color, show), -w / 2 - 70, y, { s: 0.7 });
    s += `<rect x="${-w / 2}" y="${y - 16}" width="${w}" height="32" rx="16" fill="${C.line}" opacity="${show.toFixed(2)}"/>`;
    s += `<rect x="${-w / 2}" y="${y - 16}" width="${Math.max(32, w * mins / 60 * ease.out(show)).toFixed(1)}" height="32" rx="16" fill="${color}" opacity="${show.toFixed(2)}"/>`;
    s += lbl(name, -w / 2, y - 28, 26, C.ink, show, "start", 800) + lbl(`${Math.round(mins * ease.out(show))}m`, w / 2, y - 28, 26, color, show, "end", 800);
  });
  return s;
}
// a counter card
function counter(title, value, color, w = 300) {
  return `<rect x="${-w / 2}" y="-80" width="${w}" height="160" rx="30" fill="${C.bg2}" stroke="${color}" stroke-width="6"/>` +
    lbl(title, 0, -30, 28, color, 1, "middle", 800) + lbl(String(value), 0, 52, 76, C.ink, 1, "middle", 800);
}
function hand(color = C.ink) { // a simple raised hand / grab shape, ~120 high
  return `<path d="M -34 60 L -34 -6 Q -34 -22 -20 -22 Q -6 -22 -6 -6 L -6 -40 Q -6 -56 8 -56 Q 22 -56 22 -40 L 22 -10 Q 22 -24 36 -24 Q 50 -24 50 -10 L 50 34 Q 50 70 14 70 L -10 70 Q -28 70 -34 60 Z" fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>`;
}
function bell(color = GOLD) { // ~100 high
  return `<path d="M -40 26 Q -36 -40 0 -44 Q 36 -40 40 26 L 50 38 L -50 38 Z" fill="${color}"/>` +
    `<circle cy="50" r="12" fill="${color}"/><rect x="-6" y="-58" width="12" height="16" rx="6" fill="${color}"/>`;
}
function notifCard(name, color, w = 400) {
  return `<rect x="${-w / 2}" y="-38" width="${w}" height="76" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
    at(appTile(color), -w / 2 + 44, 0, { s: 0.5 }) + lbl(name, -w / 2 + 86, 10, 30, C.ink, 1, "start", 800) +
    `<rect x="${w / 2 - 120}" y="-8" width="90" height="16" rx="8" fill="${C.line}"/>`;
}
function tablet(color = C.ink) { // ~260 x 340
  return `<rect x="-130" y="-170" width="260" height="340" rx="28" fill="${C.bg2}" stroke="${color}" stroke-width="8"/>` +
    `<rect x="-110" y="-150" width="220" height="300" rx="16" fill="${C.screen}"/>`;
}
function toggle(on, label) { // ~120 wide switch with a label to its right
  const kx = lerp(-26, 26, on);
  return `<rect x="-60" y="-30" width="120" height="60" rx="30" fill="${on > 0.5 ? C.green : C.line}"/>` +
    `<circle cx="${kx.toFixed(1)}" cy="0" r="24" fill="${C.ink}"/>` + lbl(label, 84, 11, 32, C.ink, 1, "start", 800);
}
function pathCard(device, path, color, w = 760) {
  return `<rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="28" fill="${C.bg2}" stroke="${color}" stroke-width="6"/>` +
    lbl(device, -w / 2 + 34, -8, 30, color, 1, "start", 800) + lbl(path, -w / 2 + 34, 36, 34, C.ink, 1, "start", 800);
}
function hourglass(color = GOLD, k = 0) { // ~90 high; k drains the top
  return `<path d="M -32 -46 L 32 -46 L 4 0 L 32 46 L -32 46 L -4 0 Z" fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M ${-24 * (1 - k)} ${-38 + 30 * k} L ${24 * (1 - k)} ${-38 + 30 * k} L 0 -4 Z" fill="${color}"/>` +
    `<path d="M ${-26 * k} 40 L ${26 * k} 40 L 0 ${40 - 30 * k} Z" fill="${color}"/>`;
}
function clockFace(hourA, minA, color = C.ink) { // r 90
  let s = `<circle r="90" fill="${C.bg2}" stroke="${color}" stroke-width="8"/>`;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    s += `<line x1="${(Math.sin(a) * 70).toFixed(1)}" y1="${(-Math.cos(a) * 70).toFixed(1)}" x2="${(Math.sin(a) * 80).toFixed(1)}" y2="${(-Math.cos(a) * 80).toFixed(1)}" stroke="${C.muted}" stroke-width="${i % 3 ? 4 : 7}" stroke-linecap="round"/>`;
  }
  const hnd = (a, len, w, c) => `<line x1="0" y1="0" x2="${(Math.sin(a) * len).toFixed(1)}" y2="${(-Math.cos(a) * len).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return s + hnd(hourA, 44, 10, color) + hnd(minA, 66, 7, C.accent) + `<circle r="8" fill="${color}"/>`;
}
function spark(t, x, y, color, phase = 0, size = 1) { // small firework burst
  const k = ((t * 0.7 + phase) % 1);
  let s = "";
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, r0 = 10 + 50 * k, r1 = r0 + 18;
    s += `<line x1="${(x + Math.cos(a) * r0 * size).toFixed(1)}" y1="${(y + Math.sin(a) * r0 * size).toFixed(1)}" x2="${(x + Math.cos(a) * r1 * size).toFixed(1)}" y2="${(y + Math.sin(a) * r1 * size).toFixed(1)}" stroke="${color}" stroke-width="6" stroke-linecap="round" opacity="${(1 - k).toFixed(2)}"/>`;
  }
  return s;
}
function bookmark(color = C.accent) {
  return `<path d="M -40 -60 L 40 -60 L 40 60 L 0 30 L -40 60 Z" fill="${color}"/>`;
}

const BLOCKS = [[7, 7.6], [8.4, 9.2], [12.1, 12.9], [15.5, 16], [18.2, 19.6], [21, 22.4]];

// ---------- scene ----------
function SCENE(t, T) {
  // ---------------- Hook: the report number everyone looks at ----------------
  if (t < T.start("twist")) {
    const k = appear(t, 0.05, 0.45, ease.out);
    const cnt = T.word("hook", "count");
    const mins = Math.round(lerp(0, 247, ease.out(prog(t, 0.1, cnt + 0.3))));
    let svg = at(phone({ glow: C.blue, content: lbl("SCREEN TIME", 0, -60, 26, C.muted, 1, "middle", 800) + timeReadout(Math.floor(mins / 60), mins % 60) }), 540, 820, { s: lerp(0.9, 1.1, k), o: k });
    svg += lbl("?", 760, 700, 140, C.accent, appear(t, cnt - 0.1, 0.3), "middle", 800);
    return { top: headline(`What does your Screen Time ${hi("actually count?", C.accent)}`, 86), svg, glow: C.blue };
  }

  // ---------------- Twist: not just minutes; how often you reach for it ----------------
  if (t < T.start("f1")) {
    const a = T.start("twist"), mn = T.word("twist", "minutes"), oft = T.word("twist", "often"), rch = T.word("twist", "reach");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = at(dayTimeline(820, ease.out(prog(t, a, mn + 0.6)), BLOCKS, C.blue, "MINUTES"), 540, 640);
    // a hand reaches for the phone again and again; a counter ticks
    const lift = Math.max(0, Math.sin((t - rch) * 6));
    const on = t > rch - 0.2;
    svg += at(phone({ content: lbl("SCREEN TIME", 0, -40, 22, C.muted, 1, "middle", 800) }), 400, 930 - (on ? lift * 40 : 0), { s: 0.62 });
    svg += at(hand(C.ink), 400, 1060 - (on ? lift * 40 : 0), { s: 0.85, o: appear(t, oft - 0.3, 0.3, ease.out) });
    const n = on ? 1 + Math.floor(Math.max(0, t - rch) * 1.9) : 0;
    svg += at(counter("PICKUPS", Math.max(1, n), C.accent, 280), 760, 930, { s: appear(t, rch - 0.2, 0.35), o: t > rch - 0.2 ? 1 : 0 });
    const top = t < oft - 0.35 ? headline(`Not ${hi("just minutes", C.blue)}`, 92)
      : headline(`It counts how often you ${hi("reach for your phone", C.accent)}`, 84);
    return { top, topO: inA, svg, glow: t < oft ? C.blue : C.accent };
  }

  // ---------------- Fact (Android): screen time = apps you've had on screen, and for how long ----------------
  if (t < T.start("f2")) {
    const a = T.start("f1"), apps = T.word("f1", "apps"), scr = T.word("f1", "had") + 0.28, lng = T.word("f1", "long");
    const inA = ease.out(prog(t, a, a + 0.3));
    // phone whose screen shows app tiles
    const lit = appear(t, apps - 0.2, 0.3, ease.out);
    let tiles = "";
    [[-44, -70], [44, -70], [-44, 20], [44, 20]].forEach(([x, y], i) => { tiles += at(appTile(APPC[i], lit), x, y, { s: 0.75 }); });
    let svg = at(phone({ glow: C.green, content: tiles }), 250, 860, { s: 0.9 });
    svg += lbl("on screen", 250, 1080, 30, C.green, appear(t, scr - 0.2, 0.3, ease.out), "middle", 800);
    const bk = prog(t, scr - 0.1, lng + 0.4);
    svg += at(appBars(bk, [["App A", 42, C.blue], ["App B", 27, C.accent], ["App C", 15, C.green]], 360), 680, 740, { o: appear(t, scr - 0.25, 0.3, ease.out) });
    svg += lbl("and for how long", 680, 1040, 30, C.muted, appear(t, lng - 0.5, 0.3, ease.out), "middle", 800);
    const top = pill("ON ANDROID", C.green) + headline(`Screen time = ${hi("apps on screen", C.green)}`, 86);
    return { top, topO: inA, svg, glow: C.green };
  }

  // ---------------- Fact: pickups (iPhone) and unlocks (Android) ----------------
  if (t < T.start("f3")) {
    const a = T.start("f2"), pk = T.word("f2", "pick"), an = T.word("f2", "Android"), ul = T.word("f2", "unlock");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    // left: iPhone pickups
    const lift = Math.max(0, Math.sin((t - pk) * 6));
    const pOn = t > pk - 0.2;
    svg += at(phone({ content: "" }), 290, 900 - (pOn ? lift * 40 : 0), { s: 0.55 });
    svg += at(hand(C.ink), 290, 1015 - (pOn ? lift * 40 : 0), { s: 0.75, o: appear(t, a + 0.2, 0.3, ease.out) });
    const n1 = pOn ? 38 + Math.floor(Math.max(0, t - pk) * 1.9) : 38;
    svg += at(counter("PICKUPS", n1, C.accent, 280), 290, 680, { s: appear(t, a + 0.1, 0.35), o: t > a + 0.1 ? 1 : 0 });
    svg += lbl("iPhone", 290, 1090, 32, C.ink, appear(t, T.word("f2", "iPhone") - 0.1, 0.3, ease.out), "middle", 800);
    // right: Android unlocks
    const r = appear(t, an - 0.2, 0.35);
    const uk = prog(t, ul - 0.1, ul + 0.35);
    svg += at(phone({ content: at(lock(1 - uk, C.ink, 0.9), 0, 10) }), 790, 900, { s: 0.55, o: r > 0 ? 1 : 0 });
    const n2 = t > ul ? 52 + Math.floor((t - ul) * 1.9) : 52;
    svg += at(counter("TIMES OPENED", n2, C.green, 330), 790, 680, { s: r, o: r > 0 ? 1 : 0 });
    svg += lbl("Android", 790, 1090, 32, C.ink, r, "middle", 800);
    const top = pill("PICKUPS", C.accent) + (t < an - 0.2
      ? headline(`Your iPhone counts ${hi("every pickup", C.accent)}`, 84)
      : headline(`On Android: ${hi("every unlock", C.green)}`, 86));
    return { top, topO: inA, svg, glow: t < an ? C.accent : C.green };
  }

  // ---------------- Fact: notifications are counted, Android shows which apps ----------------
  if (t < T.start("f4")) {
    const a = T.start("f3"), cnt = T.word("f3", "counted"), wh = T.word("f3", "which"), sent = T.word("f3", "sent");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const ring = Math.sin(t * 18) * 8 * (1 - prog(t, a, a + 1.2));
    svg += at(bell(GOLD), 250, 760, { s: appear(t, a, 0.35), r: ring });
    const n = Math.floor(lerp(61, 74, ease.out(prog(t, a, cnt + 0.8))));
    svg += at(counter("NOTIFICATIONS", n, GOLD, 340), 250, 990, { s: appear(t, a + 0.2, 0.35), o: t > a + 0.2 ? 1 : 0 });
    const names = [["App A", C.blue], ["App B", C.accent], ["App C", C.green], ["App D", PURPLE]];
    names.forEach(([nm, col], i) => {
      const ap = appear(t, a + 0.25 + i * 0.45, 0.35, ease.out);
      const showName = t > wh - 0.15;
      svg += at(notifCard(showName ? nm : "", col, 420), 720, 640 + i * 110, { o: ap, s: lerp(0.9, 1, ap) });
    });
    svg += at(tag("WHICH APPS", C.green, 28), 720, 1090, { s: appear(t, wh - 0.1, 0.3), o: t > wh - 0.1 ? 1 : 0 });
    const top = pill("NOTIFICATIONS", GOLD) + (t < wh - 0.25
      ? headline(`Notifications ${hi("get counted too", GOLD)}`, 86)
      : headline(`Android shows ${hi("which apps sent them", C.green)}`, 84));
    return { top, topO: inA, svg, glow: GOLD };
  }

  // ---------------- Fact: iPhone + iPad + Mac in one report with Share Across Devices ----------------
  if (t < T.start("pay")) {
    const a = T.start("f4"), sh = T.word("f4", "Share"), on = T.word("f4", "on,"), inc = T.word("f4", "include"), ipad = T.word("f4", "iPad"), mac = T.word("f4", "Mac");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const sw = prog(t, on - 0.15, on + 0.15);
    svg += at(toggle(sw, "Share Across Devices"), 280, 610, { o: appear(t, sh - 0.2, 0.3, ease.out) });
    // devices
    const dP = appear(t, a + 0.1, 0.35), dT = appear(t, ipad - 0.2, 0.35), dL = appear(t, mac - 0.2, 0.35);
    svg += at(phone({ content: "" }), 200, 860, { s: 0.55 * dP, o: dP > 0 ? 1 : 0 });
    svg += at(tablet(C.ink), 420, 880, { s: 0.5 * dT, o: dT > 0 ? 1 : 0 });
    svg += at(laptop(C.ink), 650, 900, { s: 0.95 * dL, o: dL > 0 ? 1 : 0 });
    svg += lbl("iPhone", 200, 1010, 28, C.ink, dP, "middle", 800) + lbl("iPad", 420, 1010, 28, C.ink, dT, "middle", 800) + lbl("Mac", 650, 1010, 28, C.ink, dL, "middle", 800);
    // merged report bar
    const m = ease.out(prog(t, inc - 0.1, mac + 0.4));
    const segs = [[C.blue, 0.42, dP], [PURPLE, 0.28, dT], [C.green, 0.22, dL]];
    let x = 0, bars = `<rect x="0" y="-22" width="280" height="44" rx="14" fill="${C.line}"/>`;
    segs.forEach(([col, w, k]) => { const ww = 280 * w * clamp(k) * m; if (ww > 1) bars += `<rect x="${x.toFixed(1)}" y="-22" width="${ww.toFixed(1)}" height="44" rx="10" fill="${col}"/>`; x += ww; });
    svg += at(bars + lbl("ONE REPORT", 0, -40, 28, C.muted, 1, "start", 800), 730, 760, { o: appear(t, inc - 0.25, 0.3, ease.out) });
    if (m > 0) svg += `<path d="M 700 860 Q 760 820 800 790" fill="none" stroke="${C.muted}" stroke-width="4" stroke-dasharray="8 10" opacity="${(0.7 * m).toFixed(2)}"/>`;
    const top = pill("ACROSS DEVICES", PURPLE) + headline(`Your iPhone report ${hi("can include iPad and Mac", PURPLE)}`, 82);
    return { top, topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Payoff: where to see it; Android app timer dims an app until midnight ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay"), st = T.word("pay", "Settings,"), sc = T.word("pay", "Screen"), dg = T.word("pay", "Digital"),
      tm = T.word("pay", "timer"), cl = T.word("pay", "closes"), ro = T.word("pay", "runs"), md = T.word("pay", "midnight");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const partA = 1 - prog(t, tm - 0.9, tm - 0.6);
    if (partA > 0) {
      const c1 = appear(t, sc - 0.25, 0.35), c2 = appear(t, dg - 0.25, 0.35);
      svg += at(pathCard("iPhone", "Settings › Screen Time", C.blue), 540, 700, { s: c1, o: (c1 > 0 ? 1 : 0) * partA });
      svg += at(pathCard("Android", "Settings › Digital Wellbeing", C.green), 540, 880, { s: c2, o: (c2 > 0 ? 1 : 0) * partA });
      svg += lbl("Settings", 540, 600, 34, C.muted, appear(t, st - 0.2, 0.3, ease.out) * partA * (1 - c1), "middle", 800);
    }
    if (partA < 1) {
      const pB = 1 - partA;
      const dim = prog(t, cl - 0.05, cl + 0.35);
      const drain = prog(t, tm, ro + 0.3);
      svg += at(appTile(C.accent, 1, dim), 320, 790, { s: 2.0, o: pB });
      svg += lbl("App A", 320, 920, 32, C.ink, pB * (1 - 0.5 * dim), "middle", 800);
      svg += at(hourglass(GOLD, drain), 520, 700, { s: 1.1, o: pB });
      svg += lbl(dim > 0.5 ? "time's up · app closed" : "app timer", 320, 980, 30, dim > 0.5 ? C.red : GOLD, pB, "middle", 800);
      // clock sweeps to midnight
      const ck = ease.inOut(prog(t, ro, md + 0.3));
      svg += at(clockFace(lerp(-1.1, 0, ck), lerp(-13.2, 0, ck)), 760, 800, { o: pB * appear(t, ro - 0.3, 0.3, ease.out) });
      svg += lbl("until midnight", 760, 945, 32, GOLD, appear(t, md - 0.1, 0.3, ease.out) * pB, "middle", 800);
    }
    const top = (t < tm - 0.7 ? pill("CHECK YOURS", C.green) : pill("ON ANDROID", C.green)) + (t < tm - 0.7
      ? headline(`See ${hi("yours", C.green)} in Settings`, 92)
      : headline(`An app timer ${hi("closes the app", GOLD)} until midnight`, 84));
    return { top, topO: inA, svg, glow: t < tm ? C.green : GOLD };
  }

  // ---------------- CTA: save this for the new year ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  let svg = at(phone({ glow: C.accent, content: lbl("2027", 0, 0, 56, GOLD, 1, "middle", 800) + lbl("SCREEN TIME", 0, -70, 22, C.muted, 1, "middle", 800) }), 450, 820, { s: 1.0, o: k });
  svg += at(bookmark(C.accent), 720, 760, { s: appear(t, T.word("cta", "Save") - 0.05, 0.35), o: t > T.word("cta", "Save") - 0.05 ? 1 : 0 });
  svg += spark(t, 230, 620, GOLD, 0.1) + spark(t, 830, 600, PINK, 0.5) + spark(t, 820, 980, C.green, 0.8, 0.8);
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Save this for your ${hi("first check of 2027", C.accent)}`, 90),
    topO: k, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = at(phone({ glow: C.blue, content: lbl("SCREEN TIME", 0, -60, 26, C.muted, 1, "middle", 800) + timeReadout(4, 7) }), 330, 850, { s: 1.0, r: -4 });
  svg += at(counter("PICKUPS", 41, C.accent, 280), 770, 700);
  svg += at(bell(GOLD), 700, 950, { s: 0.8 }) + at(tag("74", GOLD, 30), 790, 900);
  svg += at(dayTimeline(820, 1, BLOCKS, C.blue, "TODAY"), 540, 1160);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #41", C.blue) + headline(`What does ${hi("Screen Time", C.accent)} count?`, 92),
    svg, glow: C.blue,
  };
}
