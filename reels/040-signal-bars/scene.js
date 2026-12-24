// Reel 040 — Do more signal bars mean faster internet? (evergreen, B rules, facts arm, follow CTA)
// Idea: the familiar four-bar icon is taken apart. It only measures the signal from the nearby
// cell site, not how busy that site is; there's no standard, so two phones side by side disagree;
// a crowd around one cell site drains the speed gauge while every phone still shows full bars;
// on some plans your data packets wait behind other traffic. Payoff: full bars but slow = the cell
// may just be busy; the gauge climbs back when the crowd thins or at a quieter cell.
// Sources: Apple iPhone User Guide (status icons), T-Mobile "What do the bars on my phone mean?",
// Verizon "Network Management Information" — quoted in script.json and outline.md.
// All phones, bars, cell sites, gauges and packets are our own drawings in the channel palette:
// no logos, no copied iOS or Android status bars, no carrier branding.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

const YEL = "#FFC94D", PURP = "#A98BFF", TEAL = "#4FD6D0";
const SIG = C.green;     // signal strength
const BUSY = C.accent;   // demand / crowd
const SLOW = C.red;

// ---------- icons ----------
// four signal bars, bottom-centred at 0,0; level 0..4 (fractional fills the next bar partly)
function barsIcon(level, { w = 150, h = 130, color = SIG, off = C.line } = {}) {
  const bw = w / 4 - 10;
  let s = "";
  for (let i = 0; i < 4; i++) {
    const bh = h * (0.3 + 0.7 * i / 3);
    const x = -w / 2 + i * (w / 4) + 5;
    const f = clamp(level - i);
    s += `<rect x="${x}" y="${-bh}" width="${bw}" height="${bh}" rx="${bw * 0.25}" fill="${off}"/>`;
    if (f > 0) s += `<rect x="${x}" y="${-bh}" width="${bw}" height="${bh}" rx="${bw * 0.25}" fill="${color}" opacity="${f}"/>`;
  }
  return s;
}
// a generic cell site: a lattice mast with three antenna panels; base at 0,0, ~300 high
function cellSite(color = C.ink, s = 1) {
  return g(`<path d="M -70 0 L -14 -250 M 70 0 L 14 -250 M -56 -60 L 52 -60 M -42 -120 L 38 -120 M -28 -180 L 26 -180
    M -56 -60 L 38 -120 M 52 -60 L -42 -120 M -42 -120 L 26 -180 M 38 -120 L -28 -180" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    <rect x="-40" y="-300" width="22" height="70" rx="6" fill="${color}"/><rect x="-11" y="-306" width="22" height="76" rx="6" fill="${color}"/><rect x="18" y="-300" width="22" height="70" rx="6" fill="${color}"/>
    <line x1="-90" y1="0" x2="90" y2="0" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`, { s });
}
// a small phone (centred), with bars at its top
function miniPhone(level, { color = SIG, glow = null, spin = null } = {}) {
  let s = (glow ? `<rect x="-58" y="-98" width="116" height="196" rx="30" fill="${glow}" opacity="0.2"/>` : "") +
    `<rect x="-46" y="-86" width="92" height="172" rx="22" fill="${C.bg2}" stroke="${C.ink}" stroke-width="6"/>
     <rect x="-36" y="-76" width="72" height="152" rx="14" fill="${C.screen}"/>`;
  s += g(barsIcon(level, { w: 60, h: 46, color }), { x: 0, y: -22 });
  if (spin !== null) s += g(spinner(spin), { y: 36, s: 0.8 });
  return s;
}
function spinner(t, c = C.muted) {
  let s = "";
  for (let i = 0; i < 8; i++) {
    const o = ((i + Math.floor(t * 10)) % 8) / 8;
    s += `<line x1="0" y1="-26" x2="0" y2="-14" stroke="${c}" stroke-width="6" stroke-linecap="round" opacity="${0.2 + 0.8 * o}" transform="rotate(${i * 45})"/>`;
  }
  return s;
}
// a speed gauge: half circle, needle at k (0 slow .. 1 fast); centred at its hub
function gauge(k, { r = 120, label = "speed" } = {}) {
  const a0 = Math.PI, a = Math.PI * (1 + clamp(k));
  const nx = Math.cos(a) * (r - 26), ny = Math.sin(a) * (r - 26);
  const arc = (from, to, col) => {
    const x1 = Math.cos(from) * r, y1 = Math.sin(from) * r, x2 = Math.cos(to) * r, y2 = Math.sin(to) * r;
    return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round"/>`;
  };
  const col = k < 0.34 ? SLOW : k < 0.67 ? YEL : C.green;
  return arc(a0, a0 + Math.PI * 0.999, C.line) + (k > 0.01 ? arc(a0, a, col) : "") +
    `<line x1="0" y1="0" x2="${nx}" y2="${ny}" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/><circle r="16" fill="${C.ink}"/>` +
    lbl(label, 0, 56, 32, C.muted, 1, "middle", 800);
}
function packet(color, w = 70) {
  return `<rect x="${-w / 2}" y="-24" width="${w}" height="48" rx="14" fill="${color}"/>`;
}
function person(color = C.muted) {
  return `<circle cy="-34" r="16" fill="${color}"/><path d="M -24 12 Q -24 -12 0 -12 Q 24 -12 24 12 Z" fill="${color}"/>`;
}
function tag(text, color, x, y, o = 1, size = 28, dark = true) {
  if (o <= 0) return "";
  const w = text.length * size * 0.58 + 40;
  return at(`<rect x="${-w / 2}" y="${-size * 0.95}" width="${w}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, dark ? C.bg : C.ink, 1, "middle", 800), x, y, { s: o });
}
// radio waves between two points (dashes travelling a→b)
function waves(t, x1, y1, x2, y2, color, o = 1) {
  if (o <= 0) return "";
  let s = "";
  for (let i = 0; i < 5; i++) {
    const k = ((t * 0.9) + i / 5) % 1;
    const x = lerp(x1, x2, k), y = lerp(y1, y2, k);
    s += `<circle cx="${x}" cy="${y}" r="${lerp(8, 13, Math.sin(k * Math.PI))}" fill="${color}" opacity="${o * Math.sin(k * Math.PI)}"/>`;
  }
  return s;
}

// crowd positions around a cell site at (cx, base)
const CROWD = [[-300, -40], [-210, 30], [-120, 60], [120, 60], [210, 30], [300, -40], [-360, 110], [-250, 130], [250, 130], [360, 110], [-160, 170], [160, 170], [0, 150], [-60, 210], [60, 210]];

function SCENE(t, T) {
  const tw = T.start("twist"), f1 = T.start("f1"), f2 = T.start("f2"), f3 = T.start("f3"),
    f4 = T.start("f4"), py = T.start("pay"), ct = T.start("cta");

  // ---------------- Hook: big bars fill up; next to them, the speed gauge stays low ----------------
  if (t < tw) {
    const ba = T.word("hook", "bars"), fa = T.word("hook", "faster");
    let svg = "";
    const lv = 4 * ease.out(prog(t, 0.1, ba + 0.4));
    svg += at(barsIcon(lv, { w: 300, h: 260 }), 330, 960, { s: appear(t, 0, 0.35) });
    const gk = appear(t, fa - 0.25, 0.35);
    if (gk > 0) {
      const wob = 0.12 + Math.sin(t * 9) * 0.03;
      svg += at(gauge(wob), 760, 900, { s: gk });
      svg += at(lbl("?", 0, 0, 120, C.accent, 1, "middle", 800), 760, 700, { s: appear(t, fa, 0.3) });
    }
    return { top: headline(`Do more signal bars mean ${hi("faster internet?")}`, 86), svg, glow: C.blue };
  }

  // ---------------- Twist: the bars measure only ONE thing ----------------
  if (t < f1) {
    const on = T.word("twist", "only"), one = T.word("twist", "one");
    let svg = "";
    svg += at(barsIcon(4, { w: 300, h: 260 }), 540, 990);
    const ok = appear(t, one - 0.1, 0.35);
    if (ok > 0) svg += at(`<circle r="64" fill="${C.accent}"/>` + lbl("1", 0, 26, 76, C.bg, 1, "middle", 800), 760, 700, { s: ok });
    // a ruler line under the bars on "only"
    const rk = prog(t, on - 0.1, on + 0.4);
    if (rk > 0) svg += `<line x1="${380}" y1="1030" x2="${lerp(380, 700, ease.out(rk))}" y2="1030" stroke="${C.muted}" stroke-width="8" stroke-linecap="round"/>` +
      [0, 1, 2, 3, 4].map(i => `<line x1="${380 + i * 80}" y1="1030" x2="${380 + i * 80}" y2="1050" stroke="${C.muted}" stroke-width="6" opacity="${clamp(rk * 5 - i)}"/>`).join("");
    return { top: headline(`The bars measure ${hi("only one thing")}`, 86), svg, glow: C.blue };
  }

  // ---------------- f1 (WHAT BARS SHOW): signal strength from the nearby cell site, not how busy it is ----------------
  if (t < f2) {
    const st = T.word("f1", "strong"), bu = T.word("f1", "busy");
    let svg = "";
    const sk = appear(t, f1 - 0.05, 0.4);
    svg += at(cellSite(C.ink), 300, 1030, { s: 0.9 * sk });
    svg += lbl("cell site", 300, 1075, 30, C.muted, sk);
    svg += at(miniPhone(4 * prog(t, st - 0.1, st + 0.8)), 800, 880, { s: 1.5 * appear(t, f1 - 0.05, 0.35) });
    svg += waves(t, 360, 790, 720, 830, SIG, appear(t, st - 0.2, 0.3, ease.out));
    svg += tag("signal strength \u2713", SIG, 800, 1060, appear(t, st, 0.3), 30);
    // "how busy": a faint crowd above the cell site with a crossed-out eye-like "not measured"
    const bk = appear(t, bu - 0.2, 0.35);
    if (bk > 0) {
      [[-120, 0], [-60, -10], [60, -10], [120, 0]].forEach(([dx, dy]) => { svg += at(person(BUSY), 300 + dx, 715 + dy, { o: 0.75 * bk, s: 0.9 }); });
      svg += tag("how busy \u2717", BUSY, 300, 625, bk, 30);
    }
    return { top: pill("WHAT BARS SHOW", SIG) + headline(`Signal strength, ${hi("not traffic", BUSY)}`, 82), topO: appear(t, f1, 0.3, ease.out), svg, glow: SIG };
  }

  // ---------------- f2 (NO STANDARD): two phones side by side, different bars ----------------
  if (t < f3) {
    const nst = T.word("f2", "standard"), mk = T.word("f2", "maker"), lv = T.word("f2", "levels"), sd = T.word("f2", "side"), df = T.word("f2", "different");
    let svg = "";
    const pk = appear(t, f2, 0.35);
    const split = prog(t, df - 0.3, df + 0.3);
    const lA = lerp(3, 4, split), lB = lerp(3, 2, split);
    const bk = appear(t, sd - 0.3, 0.35);
    svg += at(miniPhone(lA), 330, 900, { s: 1.3 * pk });
    svg += at(barsIcon(lA, { w: 190, h: 150 }), 330, 740, { s: pk });
    svg += at(miniPhone(lB, { color: YEL }), 750, 900, { s: 1.3 * bk + 0.0001 });
    svg += at(barsIcon(lB, { w: 190, h: 150, color: YEL }), 750, 740, { s: bk + 0.0001 });
    svg += tag("same spot", C.muted, 540, 900, appear(t, sd - 0.1, 0.3), 28, true);
    // each maker's own levels: two rulers with tick marks at different places
    const tk = appear(t, lv - 0.2, 0.35, ease.out);
    if (tk > 0) {
      const ruler = (x, ticks, col) => `<line x1="${x - 120}" y1="1068" x2="${x + 120}" y2="1068" stroke="${C.line}" stroke-width="8" stroke-linecap="round" opacity="${tk}"/>` +
        ticks.map(p => `<line x1="${x - 120 + 240 * p}" y1="1050" x2="${x - 120 + 240 * p}" y2="1086" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${tk}"/>`).join("");
      svg += ruler(330, [0.2, 0.42, 0.62, 0.8], SIG) + ruler(750, [0.35, 0.6, 0.78, 0.92], YEL);
      svg += lbl("maker A", 330, 1040, 26, C.muted, tk * (1 - split)) + lbl("maker B", 750, 1040, 26, C.muted, tk * (1 - split));
    }
    const nk = appear(t, nst - 0.15, 0.35);
    return { top: pill("NO STANDARD", YEL) + headline(`Two phones, ${hi("two answers", YEL)}`, 84), topO: nk, svg, glow: YEL };
  }

  // ---------------- f3 (WHAT SLOWS YOU): a crowded cell; full bars everywhere, speed drains ----------------
  if (t < f4) {
    const sp = T.word("f3", "Speed"), bu = T.word("f3", "busy"), tm = T.word("f3", "T-Mobile"), fu = T.word("f3", "full"),
      sl = T.word("f3", "slow"), stad = T.word("f3", "stadium"), ru = T.word("f3", "rush");
    let svg = "";
    svg += at(cellSite(C.ink, 0.8), 540, 900);
    // the crowd arrives on "busy"
    CROWD.forEach(([dx, dy], i) => {
      const k = appear(t, bu - 0.2 + i * 0.05, 0.3);
      if (k <= 0) return;
      svg += at(miniPhone(4, { spin: t + i * 0.13 }), 540 + dx, 930 + dy * 0.55, { s: 0.55 * k });
    });
    // the gauge drains as the crowd grows
    const drain = ease.inOut(prog(t, bu, sl + 0.4));
    svg += at(gauge(lerp(0.85, 0.12, drain), { r: 90 }), 860, 620, { s: appear(t, sp - 0.15, 0.35) });
    svg += tag("full bars", SIG, 220, 600, appear(t, fu - 0.1, 0.3), 28);
    svg += tag("slow", SLOW, 220, 670, appear(t, sl - 0.05, 0.3), 28);
    svg += tag("stadium", BUSY, 360, 1080, appear(t, stad - 0.1, 0.3), 28);
    svg += tag("rush hour", BUSY, 720, 1080, appear(t, ru - 0.1, 0.3), 28);
    const sk = appear(t, tm - 0.1, 0.3, ease.out);
    return {
      top: pill("BUSY CELL", BUSY) + headline(`Full bars, ${hi("crowded cell", BUSY)}`, 84) +
        `<div style="opacity:${clamp(sk)};font-weight:700;font-size:32px;color:${C.muted};margin-top:12px">T-Mobile says</div>`,
      topO: appear(t, f3, 0.3, ease.out), svg, glow: BUSY,
    };
  }

  // ---------------- f4 (ON SOME PLANS): your data waits behind other traffic while the cell is busy ----------------
  if (t < py) {
    const pl = T.word("f4", "plans"), vz = T.word("f4", "Verizon"), da = T.word("f4", "data"), be = T.word("f4", "behind"), bu = T.word("f4", "busy");
    let svg = "";
    // a lane from the cell site (right) to your phone (left)
    const lk = appear(t, f4, 0.35, ease.out);
    svg += `<rect x="220" y="760" width="640" height="120" rx="60" fill="${C.bg2}" stroke="${C.line}" stroke-width="6" opacity="${lk}"/>`;
    svg += at(cellSite(C.muted, 0.5), 940, 900, { o: lk });
    svg += at(miniPhone(4), 140, 820, { s: 1.0 * lk });
    // other traffic packets flow left
    for (let i = 0; i < 6; i++) {
      const k = ((t * 0.35) + i / 6) % 1;
      const x = lerp(800, 280, k);
      svg += at(packet(C.blue), x, 820, { o: lk * Math.min(1, (1 - k) * 4, k * 6) });
    }
    // your packet waits at the back while busy
    const yk = appear(t, da - 0.2, 0.35);
    const wait = Math.sin(t * 6) * 3;
    if (yk > 0) svg += at(packet(C.accent, 90), 800 + wait, 820, { s: yk }) + lbl("your data", 800, 730, 30, C.accent, yk, "middle", 800);
    const bk = appear(t, be - 0.15, 0.35);
    if (bk > 0) svg += at(`<path d="M 40 0 H -40 M -18 -22 L -40 0 L -18 22" fill="none" stroke="${C.blue}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` + lbl("other traffic first", 0, 60, 28, C.blue, 1, "middle", 800), 520, 940, { s: bk });
    svg += tag("while the cell is busy", BUSY, 540, 1060, appear(t, bu - 0.1, 0.3), 28);
    svg += tag("on some plans", C.muted, 480, 670, appear(t, pl - 0.1, 0.3), 28);
    const vk = appear(t, vz - 0.1, 0.3, ease.out);
    return {
      top: pill("ON SOME PLANS", PURP) + headline(`Your data can ${hi("wait in line", PURP)}`, 84) +
        `<div style="opacity:${clamp(vk)};font-weight:700;font-size:32px;color:${C.muted};margin-top:12px">Verizon says</div>`,
      topO: appear(t, f4, 0.3, ease.out), svg, glow: PURP,
    };
  }

  // ---------------- pay (YOUR RULE): full bars but slow = maybe a busy cell; speed comes back ----------------
  if (t < ct) {
    const fu = T.word("pay", "full"), sl = T.word("pay", "slow"), bu = T.word("pay", "busy"), dm = T.word("pay", "demand"), qu = T.word("pay", "quieter");
    let svg = "";
    // left: your phone, full bars, spinner until demand drops
    const back = ease.inOut(prog(t, dm - 0.1, dm + 0.8));
    svg += at(miniPhone(4, { spin: back < 0.5 ? t : null, glow: back > 0.5 ? C.green : null }), 250, 830, { s: 1.6 * appear(t, py, 0.35) });
    if (back > 0.5) svg += at(badge(check(C.bg, prog(t, dm + 0.4, dm + 0.8)), C.green, 34), 250, 860, { s: appear(t, dm + 0.35, 0.3) });
    // middle: the busy cell with a crowd that thins out on "demand drops"
    svg += at(cellSite(C.ink, 0.62), 600, 1000, { o: appear(t, bu - 0.3, 0.35, ease.out) });
    CROWD.slice(0, 9).forEach(([dx, dy], i) => {
      const k = appear(t, bu - 0.25 + i * 0.03, 0.3) * (1 - prog(t, dm + i * 0.05, dm + 0.4 + i * 0.05));
      if (k <= 0) return;
      svg += at(person(BUSY), 600 + dx * 0.62, 1000 - 30 + dy * 0.45, { s: 1.5 * k });
    });
    if (back < 0.02) svg += tag("busy?", BUSY, 600, 640, appear(t, bu - 0.1, 0.3), 30);
    // right: the gauge climbs back
    svg += at(gauge(lerp(0.12, 0.85, back), { r: 90 }), 880, 760, { s: appear(t, sl - 0.1, 0.35) });
    // "or at a quieter cell": a second, quiet cell site lights up
    const qk = appear(t, qu - 0.15, 0.35);
    if (qk > 0) svg += at(cellSite(C.green, 0.4), 880, 1010, { s: qk }) + tag("quieter cell", C.green, 880, 1055, qk, 24);
    return { top: pill("YOUR RULE", C.green) + headline(`Full bars but slow? ${hi("Maybe a busy cell", BUSY)}`, 80), topO: appear(t, py, 0.3, ease.out), svg, glow: C.green };
  }

  // ---------------- CTA: follow ----------------
  const fo = T.word("cta", "Follow"), ev = T.word("cta", "every");
  let svg = "";
  const bk = appear(t, fo - 0.1, 0.4);
  const press = t > fo + 0.5 && t < fo + 0.75 ? 0.92 : 1;
  const done = t > fo + 0.7;
  svg += at(`<rect x="-210" y="-62" width="420" height="124" rx="62" fill="${done ? C.bg2 : C.accent}" stroke="${C.accent}" stroke-width="6"/>` +
    lbl(done ? "Following" : "+ Follow", 0, 18, 50, done ? C.accent : C.bg, 1, "middle", 800), 540, 700, { s: bk * press });
  for (let i = 0; i < 7; i++) {
    const k = appear(t, ev - 0.2 + i * 0.07, 0.25);
    if (k <= 0) continue;
    svg += at(`<rect x="-44" y="-44" width="88" height="88" rx="20" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      g(barsIcon(1 + (i % 4), { w: 44, h: 34 }), { y: 18 }), 213 + i * 109, 900, { s: k });
  }
  svg += lbl("one a day", 540, 1010, 32, C.muted, appear(t, ev, 0.3, ease.out));
  return { top: headline(`Follow for ${hi("one of these")} every day`, 86), svg, glow: C.accent };
}

function COVER(T) {
  let svg = "";
  svg += at(barsIcon(4, { w: 300, h: 260 }), 330, 990);
  svg += at(gauge(0.12), 770, 930);
  svg += at(g(spinner(0.4, C.ink), { s: 1.6 }), 770, 720);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #40", SIG) + headline(`Do more signal bars mean ${hi("faster internet?")}`, 86),
    svg, glow: C.blue,
  };
}
