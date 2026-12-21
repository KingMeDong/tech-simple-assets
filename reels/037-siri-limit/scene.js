// Reel 037 — Why does your new Siri have a daily limit? (iOS 27.3, released 14 Dec 2026)
// Idea: a daily "allowance" meter. A hard question floats off the phone to a server rack with
// bigger models; the server time is what's metered (per device, per feature category); at the
// limit a notice slides in, a timer request still works, a complex request pauses; a clock
// sweeps to midnight and the meter empties, yesterday's leftover doesn't carry over.
// Sources: Apple Support 127901, Apple Newsroom (27.3 updates, Dec 2026; Apple Intelligence, Jun 2024),
// quoted in script.json / outline.md. Generic phone and server drawings only: no Apple logo, no Siri
// orb or Siri UI, no real notification design. The request texts are Apple's own examples.

const GOLD = "#FFC94D", AMBER = "#FFB547";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
function tag(text, color, size = 34, textColor = C.bg) { // pill centred at 0,0
  const w = text.length * size * 0.62 + 48;
  return `<rect x="${(-w / 2).toFixed(1)}" y="${-size * 0.95}" width="${w.toFixed(1)}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, textColor, 1, "middle", 800);
}

// ---------- drawings ----------
// generic "listening" bars on a phone screen (not Siri's design)
function voiceBars(t, k = 1, color = C.blue) {
  let s = "";
  for (let i = 0; i < 5; i++) {
    const h = (18 + 44 * Math.abs(Math.sin(t * 7 + i * 1.3))) * k;
    s += `<rect x="${-56 + i * 26}" y="${(-h / 2).toFixed(1)}" width="14" height="${h.toFixed(1)}" rx="7" fill="${color}"/>`;
  }
  return s;
}

// a speech bubble centred at 0,0 with a tail at the bottom-left
function bubble(lines, w, color = C.ink, fill = C.bg2, size = 34, tail = true) {
  const h = 34 + lines.length * size * 1.25;
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="${fill}" stroke="${color}" stroke-width="6"/>`;
  if (tail) s += `<path d="M ${-w / 2 + 40} ${h / 2 - 3} L ${-w / 2 + 30} ${h / 2 + 34} L ${-w / 2 + 84} ${h / 2 - 3} Z" fill="${fill}" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>` +
    `<rect x="${-w / 2 + 42}" y="${h / 2 - 10}" width="40" height="10" fill="${fill}"/>`;
  lines.forEach((ln, i) => { s += lbl(ln, 0, -h / 2 + 17 + size * 1.02 + i * size * 1.25, size, C.ink, 1, "middle", 800); });
  return s;
}

// a server rack (base centred at 0,0, about 260 wide, 340 high)
function serverRack(t, color = C.ink, busy = 0) {
  let s = `<rect x="-130" y="-340" width="260" height="340" rx="22" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>`;
  for (let i = 0; i < 5; i++) {
    const y = -312 + i * 62;
    s += `<rect x="-102" y="${y}" width="204" height="44" rx="10" fill="none" stroke="${C.line}" stroke-width="5"/>`;
    const on = busy > 0 && Math.sin(t * 9 + i * 2.1) > 0 ? 1 : 0.35;
    s += `<circle cx="-74" cy="${y + 22}" r="8" fill="${C.green}" opacity="${on}"/>`;
    s += `<line x1="-44" y1="${y + 22}" x2="72" y2="${y + 22}" stroke="${C.muted}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
  }
  return s;
}

// stacked "model" layers; size 0..1 grows the stack
function modelStack(k, color = C.accent) {
  let s = "";
  const n = 2 + Math.round(4 * k);
  for (let i = 0; i < n; i++) {
    const w = 120 + 26 * i;
    s += `<rect x="${-w / 2}" y="${-24 - i * 30}" width="${w}" height="22" rx="11" fill="${color}" opacity="${(0.45 + 0.55 * (i + 1) / n).toFixed(2)}"/>`;
  }
  return s;
}

// a horizontal allowance meter, centred at 0,0, width w; k = filled share
function meter(w, k, color, label = "", sub = "", warn = 0) {
  const x = -w / 2;
  let s = `<rect x="${x}" y="-20" width="${w}" height="40" rx="20" fill="${C.line}"/>`;
  s += `<rect x="${x}" y="-20" width="${Math.max(40, w * clamp(k)).toFixed(1)}" height="40" rx="20" fill="${color}"/>`;
  s += `<line x1="${x + w + 10}" y1="-38" x2="${x + w + 10}" y2="38" stroke="${C.red}" stroke-width="8" stroke-linecap="round" opacity="${(0.4 + 0.6 * warn).toFixed(2)}"/>`;
  if (label) s += lbl(label, x, -38, 32, C.ink, 1, "start", 800);
  if (sub) s += lbl(sub, x + w, -38, 32, color, 1, "end", 800);
  return s;
}

function clockFace(hourA, minA, color = C.ink) { // r 120
  let s = `<circle r="120" fill="${C.bg2}" stroke="${color}" stroke-width="9"/>`;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    s += `<line x1="${(Math.sin(a) * 96).toFixed(1)}" y1="${(-Math.cos(a) * 96).toFixed(1)}" x2="${(Math.sin(a) * 108).toFixed(1)}" y2="${(-Math.cos(a) * 108).toFixed(1)}" stroke="${C.muted}" stroke-width="${i % 3 ? 4 : 8}" stroke-linecap="round"/>`;
  }
  const hand = (a, len, w, c) => `<line x1="0" y1="0" x2="${(Math.sin(a) * len).toFixed(1)}" y2="${(-Math.cos(a) * len).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  s += hand(hourA, 58, 12, color) + hand(minA, 88, 8, C.accent) + `<circle r="10" fill="${color}"/>`;
  return s;
}

function timerIcon(color = C.green) { // r ~40
  return `<circle r="40" fill="none" stroke="${color}" stroke-width="8"/><rect x="-10" y="-60" width="20" height="14" rx="5" fill="${color}"/>` +
    `<line x1="0" y1="0" x2="0" y2="-26" stroke="${color}" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="18" y2="10" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`;
}
function pauseIcon(color = AMBER) {
  return `<circle r="36" fill="${color}"/><rect x="-15" y="-16" width="10" height="32" rx="4" fill="${C.bg}"/><rect x="5" y="-16" width="10" height="32" rx="4" fill="${C.bg}"/>`;
}
function infoDot(color = C.blue) {
  return `<circle r="22" fill="${color}"/><rect x="-4" y="-4" width="8" height="18" rx="4" fill="${C.bg}"/><circle cy="-12" r="5" fill="${C.bg}"/>`;
}
// a generic notice card (not a copy of any real notification design)
function notice(w = 760) {
  return `<rect x="${-w / 2}" y="-58" width="${w}" height="116" rx="30" fill="${C.bg2}" stroke="${C.blue}" stroke-width="6"/>` +
    at(infoDot(C.blue), -w / 2 + 62, 0) + lbl("Daily limit reached", -w / 2 + 110, 12, 40, C.ink, 1, "start", 800);
}
function deviceCard(label, k, color, icon) { // 300 x 250 card centred
  return `<rect x="-150" y="-125" width="300" height="250" rx="28" fill="${C.bg2}" stroke="${color}" stroke-width="5"/>` +
    at(g(icon, { s: 0.7 }), 0, -48) + lbl(label, 0, 46, 30, C.ink, 1, "middle", 800) + at(meter(220, k, color), 0, 92);
}
function miniPhone(color = C.ink) { // ~70 x 130
  return `<rect x="-36" y="-66" width="72" height="132" rx="16" fill="none" stroke="${color}" stroke-width="7"/><rect x="-12" y="-56" width="24" height="7" rx="3" fill="${color}"/>`;
}
function photoTool(color = C.accent) { // a photo with a sparkle "edit" mark
  return `<rect x="-52" y="-40" width="104" height="80" rx="12" fill="none" stroke="${color}" stroke-width="7"/>` +
    `<path d="M -38 28 L -12 -2 L 6 16 L 18 6 L 38 28 Z" fill="${color}"/>` +
    `<path d="M 44 -58 L 50 -44 L 64 -38 L 50 -32 L 44 -18 L 38 -32 L 24 -38 L 38 -44 Z" fill="${GOLD}"/>`;
}

// ---------- scene ----------
function SCENE(t, T) {
  // ---------------- Hook: a phone listens, a daily meter with a red limit line ----------------
  if (t < T.start("twist")) {
    const k = appear(t, 0.05, 0.45, ease.out);
    let svg = at(phone({ glow: C.blue, content: voiceBars(t, k) }), 540, 800, { s: lerp(0.9, 1.1, k), o: k });
    const d = appear(t, T.word("hook", "daily") - 0.15, 0.35, ease.out);
    const lim = prog(t, T.word("hook", "limit") - 0.1, T.word("hook", "limit") + 0.3);
    svg += at(meter(640, lerp(0.2, 0.96, ease.out(d)), C.accent, "TODAY", "", lim * (0.5 + 0.5 * Math.sin(t * 16))), 520, 1060, { o: d });
    return { top: headline(`Why does your new Siri have a ${hi("daily limit?", C.accent)}`, 84), svg, glow: C.blue };
  }

  // ---------------- Twist: the hard question floats off the phone ----------------
  if (t < T.start("f1")) {
    const a = T.start("twist"), hard = T.word("twist", "hard"), stay = T.word("twist", "stay");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = at(phone({ content: voiceBars(t, 0.6) }), 400, 900, { s: 1.0 });
    const b = appear(t, hard - 0.15, 0.35);
    const fly = ease.inOut(prog(t, stay - 0.1, stay + 1.0));
    const bx = lerp(560, 800, fly), by = lerp(740, 620, fly);
    svg += at(bubble(["hard", "question?"], 260, C.accent, C.bg2, 40), bx, by, { s: b * lerp(1, 0.85, fly), o: b > 0 ? 1 : 0, r: lerp(0, 8, fly) });
    // dotted trail out of the phone
    if (fly > 0) svg += `<path d="M 470 780 Q 620 640 ${bx.toFixed(1)} ${(by + 60).toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="5" stroke-dasharray="10 12" opacity="${(0.8 * fly).toFixed(2)}"/>`;
    // a small everyday bubble stays put
    const s2 = appear(t, a + 0.2, 0.35);
    svg += at(bubble(["timer"], 170, C.green, C.bg2, 34), 300, 620, { s: s2, o: s2 > 0 ? 1 : 0 });
    return { top: headline(`The hard questions ${hi("don't stay on your phone", C.accent)}`, 84), topO: inA, svg, glow: C.accent };
  }

  // ---------------- Fact: some AI on the phone, complex requests to bigger server models ----------------
  if (t < T.start("f2")) {
    const a = T.start("f1"), iph = T.word("f1", "iphone"), cx = T.word("f1", "complex"), go = T.word("f1", "go"),
      srv = T.word("f1", "servers"), big = T.word("f1", "bigger"), pw = T.word("f1", "powerful");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = at(phone({ content: voiceBars(t, 0.5, C.green) }), 250, 850, { s: 0.95 });
    const on = appear(t, iph - 0.2, 0.35);
    svg += at(tag("ON YOUR PHONE", C.green, 28), 250, 1078, { s: on, o: on > 0 ? 1 : 0 });
    svg += at(check(C.green, ease.out(prog(t, iph, iph + 0.4))), 250, 850);
    // server on the right
    const sv = appear(t, srv - 0.35, 0.4, ease.out);
    svg += at(serverRack(t, C.ink, sv), 790, 1050, { s: 0.75, o: sv });
    svg += lbl("Apple's servers", 790, 1092, 32, C.ink, sv, "middle", 800);
    // bigger models grow above the rack
    const mk = ease.out(prog(t, big - 0.15, pw + 0.4));
    svg += at(modelStack(mk, C.accent), 790, 780, { o: appear(t, big - 0.2, 0.3, ease.out) });
    svg += lbl("bigger models", 640, 700, 32, C.accent, appear(t, big, 0.3, ease.out), "end", 800);
    // the complex request travels phone -> server
    const tr = ease.inOut(prog(t, go - 0.1, srv + 0.2));
    const cb = appear(t, cx - 0.15, 0.35);
    svg += at(bubble(["complex"], 210, C.accent, C.bg2, 34, false), lerp(330, 760, tr), lerp(640, 600, tr) - 40 * Math.sin(tr * Math.PI),
      { s: cb * lerp(1, 0.7, tr), o: (cb > 0 ? 1 : 0) * (1 - prog(t, srv + 0.2, srv + 0.5)) });
    if (tr > 0) svg += `<path d="M 330 700 Q 545 560 ${lerp(330, 760, tr).toFixed(1)} ${lerp(700, 690, tr).toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="5" stroke-dasharray="10 12" opacity="${(0.7 * (1 - prog(t, srv + 0.4, srv + 1))).toFixed(2)}"/>`;
    const top = pill("WHERE IT RUNS", C.blue) + (t < cx - 0.2
      ? headline(`Some AI runs ${hi("right on your phone", C.green)}`, 84)
      : headline(`Complex requests go to ${hi("Apple's servers", C.accent)}`, 84));
    return { top, topO: inA, svg, glow: t < cx ? C.green : C.accent };
  }

  // ---------------- Fact: server power is metered; reliable for everyone; per device, per feature ----------------
  if (t < T.start("f3")) {
    const a = T.start("f2"), lim = T.word("f2", "limited"), rel = T.word("f2", "reliable"), dev = T.word("f2", "device"),
      ev = dev - 0.18, ph = T.word("f2", "photo"), sep = T.word("f2", "separate");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const partA = 1 - prog(t, ev - 0.45, ev - 0.15);
    if (partA > 0) {
      const sv = appear(t, a, 0.4, ease.out);
      svg += at(serverRack(t, C.ink, 1), 540, 1000, { s: 0.85, o: sv * partA });
      const mk = appear(t, lim - 0.3, 0.4, ease.out);
      svg += at(meter(560, lerp(0.15, 0.6, ease.out(prog(t, lim - 0.2, rel + 0.8))), C.accent, "SERVER TIME", "daily"), 540, 650, { o: mk * partA });
      // many people's phones sharing the same servers
      const rk = appear(t, rel - 0.3, 0.4, ease.out);
      for (let i = 0; i < 6; i++) {
        const side = i < 3 ? -1 : 1, row = i % 3;
        const x = 540 + side * 340, y = 790 + row * 120;
        svg += at(miniPhone(C.muted), x, y, { s: 0.75 * rk, o: (rk > 0 ? 1 : 0) * partA });
        svg += `<line x1="${x - side * 34}" y1="${y}" x2="${540 - side * 120}" y2="${y}" stroke="${C.muted}" stroke-width="4" stroke-dasharray="6 10" opacity="${(0.6 * rk * partA).toFixed(2)}"/>`;
      }
    }
    if (partA < 1) {
      const pB = 1 - partA;
      const d1 = appear(t, ev - 0.2, 0.35), d2 = appear(t, dev - 0.05, 0.35), d3 = appear(t, ph - 0.2, 0.35);
      svg += at(deviceCard("this phone", 0.7, C.accent, miniPhone(C.ink)), 230, 720, { s: d1 * 0.95, o: (d1 > 0 ? 1 : 0) * pB });
      svg += at(deviceCard("another device", 0.25, C.blue, miniPhone(C.ink)), 540, 955, { s: d2 * 0.95, o: (d2 > 0 ? 1 : 0) * pB });
      svg += at(deviceCard("photo tools", 0.45, GOLD, photoTool(C.ink)), 850, 720, { s: d3 * 0.95, o: (d3 > 0 ? 1 : 0) * pB });
      const sk = appear(t, sep - 0.1, 0.35);
      svg += at(tag("SEPARATE", GOLD, 26), 850, 590, { s: sk, o: sk > 0 ? 1 : 0, r: -5 });
    }
    const top = pill("THE LIMIT", C.accent) + (t < rel - 0.3
      ? headline(`That server power is ${hi("what's limited", C.accent)}`, 84)
      : t < ev - 0.3
        ? headline(`Apple: it keeps things ${hi("reliable for everyone", C.green)}`, 80)
        : headline(`Every device gets ${hi("its own limit", C.accent)}`, 84));
    return { top, topO: inA, svg, glow: t < ev ? C.accent : GOLD };
  }

  // ---------------- Fact: at the limit — a notice; a timer still works; complex requests pause ----------------
  if (t < T.start("f4")) {
    const a = T.start("f3"), lim = T.word("f3", "limit"), nt = T.word("f3", "notice"), evd = T.word("f3", "everyday"),
      wk = T.word("f3", "work"), tm = T.word("f3", "timer"), cx = T.word("f3", "complex"), ps = T.word("f3", "pause");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const fill = lerp(0.8, 1, ease.out(prog(t, a, lim + 0.2)));
    svg += at(meter(700, fill, C.accent, "TODAY", fill >= 0.999 ? "full" : "", prog(t, lim, lim + 0.3)), 540, 640);
    const n = ease.out(prog(t, nt - 0.3, nt + 0.1));
    svg += at(notice(780), 540, lerp(560, 760, n), { o: n });
    // the everyday request still works
    const e = appear(t, evd - 0.15, 0.35);
    svg += at(bubble(["Set a timer", "for 3 minutes"], 440, C.green, C.bg2, 34, false), 330, 930, { s: e * 0.95, o: e > 0 ? 1 : 0 });
    svg += at(badge(check(C.bg, ease.out(prog(t, wk - 0.1, wk + 0.3))), C.green, 40), 520, 860, { s: appear(t, wk - 0.15, 0.3), o: t > wk - 0.15 ? 1 : 0 });
    const tk = appear(t, tm - 0.2, 0.35);
    svg += at(timerIcon(C.green), 160, 1050, { s: tk * 0.8, o: tk > 0 ? 1 : 0 }) + lbl("3:00", 250, 1066, 44, C.green, tk, "start", 800);
    // the complex request pauses
    const c = appear(t, cx - 0.2, 0.35);
    svg += at(bubble(["Text Mark the address,", "and when to leave…"], 470, AMBER, C.bg2, 30, false), 765, 1010, { s: c * 0.9, o: c > 0 ? 1 : 0 });
    svg += at(pauseIcon(AMBER), 960, 930, { s: appear(t, ps - 0.15, 0.3), o: t > ps - 0.15 ? 1 : 0 });
    const top = pill("AT THE LIMIT", C.blue) + (t < evd - 0.05
      ? headline(`Hit it, and ${hi("you get a notice", C.blue)}`, 84)
      : t < cx - 0.25
        ? headline(`Everyday requests ${hi("still work", C.green)}`, 84)
        : headline(`Only complex ones ${hi("pause", AMBER)}`, 84));
    return { top, topO: inA, svg, glow: t < evd ? C.blue : t < cx ? C.green : AMBER };
  }

  // ---------------- Payoff: resets around midnight; leftovers don't carry over ----------------
  if (t < T.start("cta")) {
    const a = T.start("f4"), mid = T.word("f4", "midnight"), zn = T.word("f4", "zone"), car = T.word("f4", "carry");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    // clock sweeps to 12
    const ck = ease.inOut(prog(t, a, mid + 0.3));
    const hourA = lerp(-0.9, 0, ck) * 1, minA = lerp(-10.8, 0, ck);
    const c = appear(t, a + 0.05, 0.4, ease.out);
    svg += at(clockFace(hourA, minA), 290, 790, { s: c, o: c > 0 ? 1 : 0 });
    svg += lbl("around midnight", 290, 975, 34, GOLD, appear(t, mid, 0.3, ease.out), "middle", 800);
    svg += lbl("your time zone", 290, 1020, 30, C.muted, appear(t, zn - 0.1, 0.3, ease.out), "middle", 700);
    // yesterday's leftover vs today's fresh meter
    const reset = prog(t, mid - 0.1, mid + 0.4);
    svg += at(meter(360, lerp(0.75, 0, ease.out(reset)), C.accent, "TODAY", reset > 0.9 ? "reset" : ""), 770, 720);
    const lk = appear(t, car - 0.45, 0.4, ease.out);
    svg += at(`<rect x="-180" y="-20" width="360" height="40" rx="20" fill="${C.line}"/><rect x="-180" y="-20" width="250" height="40" rx="20" fill="${C.muted}" opacity="0.45"/>` +
      `<rect x="70" y="-20" width="110" height="40" rx="20" fill="${GOLD}" opacity="${(1 - 0.7 * prog(t, car, car + 0.4)).toFixed(2)}"/>` +
      lbl("YESTERDAY'S LEFTOVER", -180, -38, 28, C.muted, 1, "start", 800), 770, 900, { o: lk });
    svg += at(cross(C.red), 895, 900, { s: appear(t, car, 0.3), o: t > car ? 1 : 0 });
    svg += lbl("doesn't carry over", 770, 990, 34, C.red, appear(t, car + 0.1, 0.3, ease.out), "middle", 800);
    const top = pill("RESET", GOLD) + (t < car - 0.5
      ? headline(`It resets ${hi("around midnight", GOLD)}`, 88)
      : headline(`Leftovers ${hi("don't carry over", C.red)}`, 88));
    return { top, topO: inA, svg, glow: GOLD };
  }

  // ---------------- CTA: have you hit yours? ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  let svg = at(phone({ glow: C.accent, content: voiceBars(t, 0.7, C.accent) }), 540, 800, { s: 1.05, o: k });
  svg += at(meter(560, 0.92, C.accent, "TODAY", "", 0.5 + 0.5 * Math.sin(t * 10)), 540, 1060, { o: k });
  svg += lbl("?", 800, 700, 150, C.accent, k, "middle", 800);
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Have you hit ${hi("yours", C.accent)} yet?`, 96),
    topO: k, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = at(serverRack(0.4, C.ink, 1), 800, 1060, { s: 0.85, o: 0.9 });
  svg += at(modelStack(1, C.accent), 800, 735, { s: 0.85 });
  svg += at(phone({ glow: C.blue, content: voiceBars(0.4, 0.9) }), 300, 830, { s: 0.95, r: -4 });
  svg += `<path d="M 380 700 Q 560 560 700 640" fill="none" stroke="${C.accent}" stroke-width="6" stroke-dasharray="12 12"/>`;
  svg += at(meter(760, 0.95, C.accent, "TODAY", "limit", 1), 540, 1170);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #37", C.blue) + headline(`Why does Siri have a ${hi("daily limit?", C.accent)}`, 88),
    svg, glow: C.accent,
  };
}
