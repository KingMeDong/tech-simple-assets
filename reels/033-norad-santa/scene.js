// Reel 033 — Why does the military track Santa on Christmas Eve? (Christmas Eve, timely)
// Idea: a 1955 newspaper ad says "call Santa"; a home rotary phone dials and the call lands on an
// unlisted line at a military air defense center instead. A colonel picks up at his desk and has
// the radar checked. CONAD hands over to NORAD (1958); today a globe of incoming calls and a row of
// volunteer headsets; then the surprise: almost no government money, the tech is donated; payoff: the number.
// Source: NORAD's own Santa site (noradsanta.org, NORAD HQ pages), quoted in script.json / outline.md.
// No NORAD logo, no copy of the tracker site, no photos of real people; the newspaper and all
// phone numbers except 1-877-HI-NORAD are made-up illustrations. The radar never shows a sleigh.

const RED = "#E8443A", RED2 = "#B5302A", PAPER = "#EFE3C8", PINK = "#3B3226", GOLD = "#FFC94D";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const rnd = s => { const n = Math.sin(s * 12.9898) * 43758.5453; return n - Math.floor(n); };
const flipX = (inner, x, y, sx, o = 1) =>
  `<g transform="translate(${x} ${y}) scale(${Math.max(0.001, Math.abs(sx)).toFixed(3)} 1)" opacity="${clamp(o)}">${inner}</g>`;

// ---------- icons ----------
function santaHat(color = RED) { // ~140 wide, band centred at 0,0
  return `<path d="M -58 0 Q -44 -72 8 -94 Q 52 -108 74 -70 Q 54 -80 36 -62 Q 30 -30 58 0 Z" fill="${color}"/>
    <rect x="-70" y="-8" width="140" height="32" rx="16" fill="${C.ink}"/>
    <circle cx="78" cy="-66" r="17" fill="${C.ink}"/>`;
}

function handset(color = RED2) { // ~220 wide, centred
  return `<path d="M -110 -8 Q -110 -34 -84 -34 L 84 -34 Q 110 -34 110 -8 L 110 6 Q 110 18 96 18 L 64 18 Q 52 18 52 6 L 52 -4 L -52 -4 L -52 6 Q -52 18 -64 18 L -96 18 Q -110 18 -110 6 Z" fill="${color}"/>`;
}

// old desk phone; lift: 0 handset on cradle, 1 picked up; ring: shake amount; spin: dial rotation (deg)
function rotaryPhone(t, { ring = 0, lift = 0, spin = 0, color = RED, dark = RED2 } = {}) {
  const shake = ring > 0 ? Math.sin(t * 55) * 5 * ring : 0;
  let s = `<path d="M -122 72 L -96 -28 Q -90 -50 -68 -50 L 68 -50 Q 90 -50 96 -28 L 122 72 Q 124 86 108 86 L -108 86 Q -124 86 -122 72 Z" fill="${color}"/>`;
  s += `<rect x="-82" y="-68" width="28" height="24" rx="8" fill="${dark}"/><rect x="54" y="-68" width="28" height="24" rx="8" fill="${dark}"/>`;
  let dial = `<circle r="54" fill="${C.ink}"/>`;
  for (let i = 0; i < 10; i++) {
    const a = (-50 + i * 29) * Math.PI / 180;
    dial += `<circle cx="${(Math.cos(a) * 37).toFixed(1)}" cy="${(Math.sin(a) * 37).toFixed(1)}" r="8" fill="${PINK}"/>`;
  }
  dial += `<circle r="18" fill="${color}"/>`;
  s += `<g transform="translate(0 20) rotate(${spin.toFixed(1)})">${dial}</g>`;
  s += g(handset(dark), { y: -84 - 110 * lift, x: 70 * lift, r: -18 * lift });
  return g(s, { r: shake, y: ring > 0 ? -Math.abs(Math.sin(t * 27)) * 4 * ring : 0 });
}

function ringArcs(t, k, r0 = 160, color = C.ink) {
  let s = "";
  for (let i = 0; i < 2; i++) {
    const r = r0 + i * 44, op = k * (0.55 + 0.45 * Math.sin(t * 14 - i * 1.6));
    s += `<path d="M ${(-r * 0.94).toFixed(1)} ${(-r * 0.34).toFixed(1)} A ${r} ${r} 0 0 0 ${(-r * 0.94).toFixed(1)} ${(r * 0.34).toFixed(1)}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" opacity="${clamp(op).toFixed(3)}"/>`;
    s += `<path d="M ${(r * 0.94).toFixed(1)} ${(-r * 0.34).toFixed(1)} A ${r} ${r} 0 0 1 ${(r * 0.94).toFixed(1)} ${(r * 0.34).toFixed(1)}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" opacity="${clamp(op).toFixed(3)}"/>`;
  }
  return s;
}

// a generic green radar scope; it only ever shows the sweep (never a "sleigh" blip)
function radarScope(t, r = 200, { speed = 1.8, color = C.green } = {}) {
  let s = `<circle r="${r}" fill="#0D2A23" stroke="${color}" stroke-width="7"/>`;
  for (const f of [0.34, 0.67]) s += `<circle r="${(r * f).toFixed(1)}" fill="none" stroke="${color}" stroke-width="3" opacity="0.45"/>`;
  s += `<line x1="${-r}" y1="0" x2="${r}" y2="0" stroke="${color}" stroke-width="2" opacity="0.35"/><line x1="0" y1="${-r}" x2="0" y2="${r}" stroke="${color}" stroke-width="2" opacity="0.35"/>`;
  const a = t * speed;
  for (let i = 0; i < 8; i++) {
    const a0 = a - i * 0.08, a1 = a - (i + 1) * 0.08;
    s += `<path d="M 0 0 L ${(Math.cos(a0) * r).toFixed(1)} ${(Math.sin(a0) * r).toFixed(1)} A ${r} ${r} 0 0 0 ${(Math.cos(a1) * r).toFixed(1)} ${(Math.sin(a1) * r).toFixed(1)} Z" fill="${color}" opacity="${(0.3 * (1 - i / 8)).toFixed(3)}"/>`;
  }
  s += `<line x1="0" y1="0" x2="${(Math.cos(a) * r).toFixed(1)}" y2="${(Math.sin(a) * r).toFixed(1)}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle r="8" fill="${color}"/>`;
  return s;
}

// a made-up 1950s newspaper page with a "call Santa" ad; num: highlight of the ad's phone line
function newspaper(num = 0) { // centred, 620 x 460
  let s = `<rect x="-310" y="-230" width="620" height="460" rx="10" fill="${PAPER}"/>`;
  s += lbl("THE NEWS", 0, -158, 60, PINK, 1, "middle", 800);
  s += `<line x1="-280" y1="-138" x2="280" y2="-138" stroke="${PINK}" stroke-width="4"/>`;
  s += lbl("1955", 0, -108, 24, PINK, 0.8, "middle", 700);
  s += `<line x1="-280" y1="-96" x2="280" y2="-96" stroke="${PINK}" stroke-width="2"/>`;
  for (let i = 0; i < 10; i++) {
    const w = 210 - 70 * rnd(i + 2);
    s += `<rect x="-280" y="${-72 + i * 28}" width="${w.toFixed(0)}" height="12" rx="6" fill="${PINK}" opacity="0.28"/>`;
  }
  // the ad box
  s += `<rect x="-30" y="-78" width="310" height="290" rx="8" fill="none" stroke="${PINK}" stroke-width="5" stroke-dasharray="14 8"/>`;
  s += at(santaHat(RED), 125, -2, { s: 0.55 });
  s += lbl("KIDS!", 125, 60, 34, PINK, 1, "middle", 800);
  s += lbl("CALL SANTA!", 125, 104, 40, RED, 1, "middle", 800);
  s += `<rect x="${(-10).toFixed(0)}" y="130" width="270" height="62" rx="12" fill="${num > 0 ? GOLD : "none"}" opacity="${num > 0 ? num : 1}"/>`;
  s += lbl("CALL TODAY", 125, 172, 30, PINK, 1, "middle", 800);
  return s;
}

// a building with lit windows and a small radar dish on the roof (base at y = 0)
function hqBuilding(color = C.muted, lit = 1) {
  let s = `<rect x="-150" y="-170" width="300" height="170" rx="10" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>`;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    s += `<rect x="${-118 + c * 64}" y="${-140 + r * 56}" width="40" height="32" rx="5" fill="${GOLD}" opacity="${(0.25 + 0.75 * lit * (0.6 + 0.4 * rnd(r * 4 + c))).toFixed(2)}"/>`;
  }
  s += `<line x1="80" y1="-170" x2="80" y2="-206" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M 44 -232 A 48 48 0 0 0 118 -196" fill="none" stroke="${C.green}" stroke-width="9" stroke-linecap="round"/>`;
  return s;
}

function headsetPerson(color = C.ink, accent = C.green) { // ~60 wide, centred on head
  return `<circle r="18" fill="${color}"/>
    <path d="M -26 48 Q -26 22 0 22 Q 26 22 26 48 Z" fill="${color}"/>
    <path d="M -22 -2 A 22 22 0 0 1 22 -2" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
    <rect x="-27" y="-6" width="9" height="16" rx="4" fill="${accent}"/><rect x="18" y="-6" width="9" height="16" rx="4" fill="${accent}"/>
    <path d="M -22 10 Q -20 22 -6 22" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`;
}

function serverIcon(color = C.ink) {
  let s = "";
  for (let i = 0; i < 3; i++) {
    s += `<rect x="-62" y="${-58 + i * 40}" width="124" height="32" rx="8" fill="none" stroke="${color}" stroke-width="7"/>`;
    s += `<circle cx="-38" cy="${-42 + i * 40}" r="6" fill="${C.green}"/><line x1="-10" y1="${-42 + i * 40}" x2="40" y2="${-42 + i * 40}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return s;
}
function webIcon(color = C.ink) { // generic browser window with a dotted route (not any real site)
  return `<rect x="-70" y="-56" width="140" height="112" rx="12" fill="none" stroke="${color}" stroke-width="7"/>
    <line x1="-70" y1="-30" x2="70" y2="-30" stroke="${color}" stroke-width="6"/>
    <circle cx="-52" cy="-43" r="5" fill="${color}"/><circle cx="-36" cy="-43" r="5" fill="${color}"/>
    <path d="M -46 36 Q -20 -6 10 14 Q 34 30 48 -10" fill="none" stroke="${C.blue}" stroke-width="6" stroke-dasharray="4 10" stroke-linecap="round"/>
    <circle cx="48" cy="-10" r="9" fill="${RED}"/>`;
}
function lineIcon(color = C.ink) { // handset + curly cord
  let cord = "M -40 16";
  for (let i = 0; i < 6; i++) cord += ` q 6 18 12 0`;
  return g(handset(color), { s: 0.55, y: -20 }) + `<path d="${cord}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
}

function planeIcon(color = C.ink) {
  return `<path d="M -60 6 L 64 -48 L 22 58 L 4 20 Z" fill="${color}"/><path d="M 4 20 L 64 -48 L 14 30 Z" fill="${C.muted}"/>`;
}

function chip(big, small, color, o = 1) { // 320 x 180, centred
  return g(`<rect x="-160" y="-90" width="320" height="180" rx="28" fill="${C.bg2}" stroke="${color}" stroke-width="6"/>` +
    lbl(big, 0, 8, 72, color, 1, "middle", 800) + lbl(small, 0, 60, 34, C.ink, 1, "middle", 700), { o });
}

function tag(text, color, size = 34, textColor = C.bg) { // pill centred at 0,0
  const w = text.length * size * 0.66 + 48;
  return `<rect x="${(-w / 2).toFixed(1)}" y="${-size * 0.95}" width="${w.toFixed(1)}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, textColor, 1, "middle", 800);
}

// ---------- scene ----------
function SCENE(t, T) {
  // ---------------- Hook: a radar sweeps, a Santa hat with a question mark ----------------
  if (t < T.start("twist")) {
    const k = appear(t, 0.05, 0.45, ease.out);
    let svg = at(radarScope(t, 250), 540, 820, { s: lerp(0.85, 1, k), o: k });
    const h = appear(t, T.word("hook", "santa") - 0.15, 0.4);
    svg += at(santaHat(RED), 540, 700 + 8 * Math.sin(t * 4), { s: 0.9 * h, o: h > 0 ? 1 : 0, r: 6 * Math.sin(t * 3) });
    svg += lbl("?", 540, 850, 120, C.ink, appear(t, T.word("hook", "santa"), 0.3, ease.out), "middle", 800);
    const d = appear(t, T.word("hook", "christmas") - 0.1, 0.35);
    svg += at(tag("DEC 24", RED, 36, C.ink), 800, 600, { s: d, o: d > 0 ? 1 : 0, r: -6 });
    return { top: headline(`Why does the military ${hi("track Santa", RED)} on Christmas Eve?`, 84), svg, glow: C.green };
  }

  // ---------------- Twist: an old phone rings, "wrong number" ----------------
  if (t < T.start("f1")) {
    const a = T.start("twist"), wr = T.word("twist", "wrong");
    const inA = ease.out(prog(t, a, a + 0.3));
    const p = appear(t, a, 0.35);
    let svg = at(ringArcs(t, p, 190), 540, 900) + at(rotaryPhone(t, { ring: 1 }), 540, 900, { s: 1.5 * p, o: p > 0 ? 1 : 0 });
    const w = appear(t, wr - 0.12, 0.35);
    svg += at(tag("WRONG NUMBER", RED, 46, C.ink), 540, 640, { s: w, o: w > 0 ? 1 : 0, r: -4 });
    return { top: headline(`It started with a ${hi("wrong number", RED)}`, 92), topO: inA, svg, glow: RED };
  }

  // ---------------- Fact: 1955, the ad, the call that went to the wrong place ----------------
  if (t < T.start("f2")) {
    const a = T.start("f1"), call = T.word("f1", "call"), acc = T.word("f1", "accidentally"), dial = T.word("f1", "dialed"),
      unl = T.word("f1", "unlisted"), mil = T.word("f1", "military");
    const inA = ease.out(prog(t, a, a + 0.3));
    const swap = prog(t, acc - 0.45, acc - 0.05);              // newspaper -> phone line
    let svg = "";
    if (swap < 1) {
      const n = appear(t, a + 0.05, 0.45, ease.out);
      const hl = prog(t, call - 0.15, call + 0.2);
      svg += g(newspaper(hl), { x: 540, y: 820 + lerp(140, 0, n), r: -3, o: n * (1 - swap) });
    }
    if (swap > 0) {
      const o = ease.out(swap);
      // home phone (left), dial spins on "dialed"
      const spin = -300 * ease.inOut(prog(t, dial - 0.1, dial + 0.7));
      svg += at(rotaryPhone(t, { spin, color: C.blue, dark: "#2A6FC0" }), 230, 880, { s: 0.85, o });
      svg += lbl("a kid's phone", 230, 1010, 32, C.muted, o, "middle", 800);
      // the line
      const lk = ease.out(prog(t, dial, dial + 0.6));
      svg += `<line x1="350" y1="860" x2="${lerp(350, 620, lk).toFixed(1)}" y2="860" stroke="${C.ink}" stroke-width="6" stroke-dasharray="14 12" opacity="${o}"/>`;
      // destination: "Santa?" flips over to an unlisted line, then a military air defense center
      const fl = prog(t, unl - 0.2, unl + 0.2), sx = Math.cos(fl * Math.PI);
      const front = `<rect x="-150" y="-110" width="300" height="220" rx="26" fill="${C.bg2}" stroke="${C.muted}" stroke-width="5"/>` +
        at(santaHat(RED), 0, -6, { s: 0.6 }) + lbl("Santa?", 0, 78, 40, C.ink, 1, "middle", 800);
      const back = `<rect x="-150" y="-110" width="300" height="220" rx="26" fill="${C.bg2}" stroke="${RED}" stroke-width="5"/>` +
        lbl("an unlisted", 0, -22, 40, C.ink, 1, "middle", 800) + lbl("number", 0, 26, 40, C.ink, 1, "middle", 800) +
        at(tag("NOT SANTA", RED, 28, C.ink), 0, 76, { r: -5 });
      const card = fl < 0.5 ? front : back;
      const mk = prog(t, mil - 0.25, mil + 0.25);
      svg += flipX(card, 790, 860, sx, o * (1 - mk) * (lk > 0.6 ? 1 : lk / 0.6));
      if (mk > 0) {
        const m = ease.out(mk);
        svg += at(ringArcs(t, m, 200, C.green), 790, 860, { o: 0.6 * m });
        svg += at(hqBuilding(C.muted, 1), 790, 960, { s: lerp(0.7, 1, m), o: m });
        svg += lbl("military air", 790, 1020, 34, C.green, m, "middle", 800);
        svg += lbl("defense center", 790, 1060, 34, C.green, m, "middle", 800);
      }
    }
    const top = t < acc - 0.3
      ? pill("1955", GOLD) + headline(`A newspaper ad: ${hi("call Santa!", RED)}`, 84)
      : t < mil - 0.2
        ? pill("1955", GOLD) + headline(`One kid dialed ${hi("the wrong number", RED)}`, 84)
        : pill("1955", GOLD) + headline(`…and reached the ${hi("military", C.green)}`, 84);
    return { top, topO: inA, svg, glow: t < mil ? GOLD : C.green };
  }

  // ---------------- Fact: the colonel answers and has the radar checked ----------------
  if (t < T.start("f3")) {
    const a = T.start("f2"), ans = T.word("f2", "answered"), rad = T.word("f2", "radar"), san = T.word("f2", "santa");
    const inA = ease.out(prog(t, a, a + 0.3));
    const d = appear(t, a, 0.4, ease.out);
    let svg = "";
    // desk
    svg += g(`<rect x="90" y="960" width="900" height="110" rx="14" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      `<line x1="70" y1="960" x2="1010" y2="960" stroke="${C.muted}" stroke-width="8" stroke-linecap="round"/>`, { o: d });
    // nameplate (text only)
    svg += g(`<rect x="130" y="985" width="380" height="66" rx="10" fill="${GOLD}"/>` +
      lbl("COL. HARRY SHOUP", 320, 1018, 30, C.bg, 1, "middle", 800) + lbl("Director of Operations", 320, 1044, 22, C.bg, 1, "middle", 700),
      { o: appear(t, a + 0.2, 0.35, ease.out) });
    // phone on the desk: rings until answered, then the handset comes up
    const lift = ease.out(prog(t, ans - 0.15, ans + 0.35));
    const ring = 1 - prog(t, ans - 0.2, ans);
    svg += at(ringArcs(t, ring * d, 150), 300, 860);
    svg += at(rotaryPhone(t, { ring, lift }), 300, 872, { s: 1.05, o: d });
    // radar console on the right lights up on "radar"
    const r = appear(t, rad - 0.25, 0.4, ease.out);
    svg += g(`<rect x="590" y="630" width="340" height="330" rx="24" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>`, { o: d });
    svg += at(radarScope(t, 140, { speed: 2.4 }), 760, 790, { o: lerp(0.15, 1, r) });
    svg += lbl("Santa?", 760, 615, 38, C.green, appear(t, san - 0.15, 0.3, ease.out), "middle", 800);
    const top = pill("1955", GOLD) + (t < rad - 0.3
      ? headline(`A ${hi("colonel", GOLD)} picked up`, 84)
      : headline(`He had the ${hi("radar checked for Santa", C.green)}`, 84));
    return { top, topO: inA, svg, glow: t > rad ? C.green : GOLD };
  }

  // ---------------- Fact: NORAD since 1958; 1,000+ volunteers, hundreds of thousands of calls ----------------
  if (t < T.start("f4")) {
    const a = T.start("f3"), yr = T.word("f3", "fifty-eight"), nor = T.word("f3", "norad"),
      vol = T.word("f3", "volunteers"), hun = T.word("f3", "hundreds"), dec = T.word("f3", "christmas");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    const pA = 1 - prog(t, vol - 0.55, vol - 0.2);
    if (pA > 0) {
      const c1 = appear(t, a + 0.05, 0.35), ak = ease.out(prog(t, yr - 0.1, yr + 0.4)), c2 = appear(t, nor - 0.12, 0.35);
      svg += at(chip("CONAD", "1955", C.muted), 285, 780, { s: c1, o: (c1 > 0 ? 1 : 0) * pA });
      svg += g(`<line x1="460" y1="780" x2="${lerp(460, 610, ak).toFixed(1)}" y2="780" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" opacity="${ak > 0.02 ? 1 : 0}"/>` +
        `<path d="M 590 760 L 618 780 L 590 800" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${ak > 0.9 ? 1 : 0}"/>`, { o: pA });
      svg += at(chip("NORAD", "1958", C.blue), 795, 780, { s: c2, o: (c2 > 0 ? 1 : 0) * pA });
      svg += at(santaHat(RED), lerp(285, 795, ease.inOut(prog(t, nor, nor + 0.8))), 650, { s: 0.5, o: c1 * pA });
    }
    if (pA < 1) {
      const pB = 1 - pA;
      // globe with calls coming in from all around
      svg += at(globe(C.blue), 540, 720, { s: 1.5 * ease.out(pB), o: pB });
      const N = 10;
      for (let i = 0; i < N; i++) {
        const ang = (i / N) * Math.PI * 2 + 0.3;
        const ox = 540 + Math.cos(ang) * 400, oy = 720 + Math.sin(ang) * 150;
        const ck = ease.out(prog(t, hun - 0.2 + i * 0.1, hun + 0.35 + i * 0.1));
        if (ck <= 0) continue;
        const mx = (ox + 540) / 2, my = (oy + 720) / 2 - 70;
        const ex = lerp(ox, 540, ck), ey = lerp(oy, 720, ck);
        svg += `<path d="M ${ox.toFixed(1)} ${oy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="5" stroke-dasharray="10 9" opacity="0.85"/>`;
        svg += at(handset(C.accent), ox, oy, { s: 0.28, o: Math.min(1, ck * 3), r: 8 * Math.sin(t * 30 + i) });
      }
      // a row of volunteers with headsets
      for (let i = 0; i < 20; i++) {
        const row = Math.floor(i / 10), col = i % 10;
        const v = appear(t, vol - 0.2 + i * 0.04, 0.3);
        svg += at(headsetPerson(C.ink, C.green), 130 + col * 91, 962 + row * 74, { s: 0.85 * v, o: v > 0 ? 1 : 0 });
      }
      const dk = appear(t, dec - 0.1, 0.35);
      svg += at(tag("DEC 24", RED, 40, C.ink), 540, 720, { s: dk, o: dk > 0 ? 1 : 0, r: -5 });
    }
    const top = pill("SINCE 1958", C.blue) + (t < vol - 0.3
      ? headline(`${hi("NORAD", C.blue)} took it over`, 84)
      : t < hun - 0.2
        ? headline(`${hi("1,000+ volunteers", C.green)} answer the phones`, 80)
        : headline(`${hi("Hundreds of thousands", C.accent)} of calls`, 80));
    return { top, topO: inA, svg, glow: t > hun ? C.accent : C.blue };
  }

  // ---------------- Surprise: almost no government money; companies donate the tech ----------------
  if (t < T.start("pay")) {
    const a = T.start("f4"), no = T.word("f4", "no"), comp = T.word("f4", "companies"), srv = T.word("f4", "servers"),
      web = T.word("f4", "website"), ph = T.word("f4", "phone");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = "";
    // the money bar: a long empty track, filled only a sliver
    const b = appear(t, a + 0.05, 0.35, ease.out), fk = ease.out(prog(t, no - 0.1, no + 0.4));
    svg += g(`<rect x="90" y="590" width="900" height="150" rx="26" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      lbl("government money", 130, 645, 36, C.ink, 1, "start", 800) + lbl("minimal", 950, 645, 36, GOLD, fk, "end", 800) +
      `<rect x="130" y="672" width="820" height="38" rx="19" fill="${C.line}"/>` +
      `<rect x="130" y="672" width="${lerp(38, 46, fk).toFixed(1)}" height="38" rx="19" fill="${GOLD}" opacity="${fk}"/>`, { o: b });
    // an almost empty money jar (illustration), until the donated things arrive
    const jk = appear(t, a + 0.15, 0.4, ease.out) * (1 - prog(t, srv - 0.45, srv - 0.15));
    if (jk > 0) {
      svg += at(`<path d="M -110 -120 L -110 110 Q -110 140 -80 140 L 80 140 Q 110 140 110 110 L 110 -120" fill="none" stroke="${C.muted}" stroke-width="9" stroke-linecap="round"/>` +
        `<rect x="-128" y="-150" width="256" height="34" rx="12" fill="${C.muted}"/>` +
        `<ellipse cx="0" cy="${lerp(40, 118, ease.out(prog(t, no - 0.2, no + 0.3)))}" rx="46" ry="16" fill="${GOLD}" opacity="${fk}"/>` +
        lbl("$", 0, -6, 90, GOLD, 0.35, "middle", 800), 540, 905, { o: jk, s: lerp(0.9, 1, jk) });
    }
    // three donated things
    const items = [[srv, serverIcon(C.ink), "servers"], [web, webIcon(C.ink), "website"], [ph, lineIcon(C.ink), "phone lines"]];
    items.forEach(([tw, icon, name], i) => {
      const k = appear(t, tw - 0.2, 0.35);
      const x = 230 + i * 310;
      svg += at(`<rect x="-135" y="-130" width="270" height="260" rx="26" fill="${C.bg2}" stroke="${C.green}" stroke-width="5"/>` +
        at(icon, 0, -40) + lbl(name, 0, 64, 34, C.ink, 1, "middle", 800) + at(tag("DONATED", C.green, 26), 0, 108), x, 925, { s: k, o: k > 0 ? 1 : 0 });
    });
    const top = pill("THE SURPRISE", GOLD) + (t < comp - 0.2
      ? headline(`Almost ${hi("no government money", GOLD)}`, 84)
      : headline(`Companies ${hi("donate the tech", C.green)}`, 84));
    return { top, topO: inA, svg, glow: t > comp ? C.green : GOLD };
  }

  // ---------------- Payoff: you can call too ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const inA = ease.out(prog(t, a, a + 0.3));
    const steps = [["one", "1-"], ["eight", "1-8"], ["seven", "1-87"], ["seven,", "1-877-"], ["h", "1-877-H"], ["i", "1-877-HI-"], ["norad", "1-877-HI-NORAD"]];
    // second "seven" is the next word after the first one: look it up by order in the timeline
    const ws = window.TIMELINE.words.filter(o => o.seg === "pay");
    const idx = ws.findIndex(o => /^one/i.test(o.w));
    let shown = "";
    for (let i = 0; i < steps.length; i++) {
      const w = idx >= 0 ? ws[idx + i] : null;
      if (w && t >= w.start - 0.05) shown = steps[i][1];
    }
    const c = appear(t, a + 0.05, 0.4, ease.out);
    let svg = g(`<rect x="80" y="590" width="920" height="480" rx="36" fill="${C.bg2}" stroke="${C.green}" stroke-width="6"/>`, { o: c });
    const ring = shown ? 1 : 0;
    svg += at(ringArcs(t, ring * 0.8, 120, C.green), 540, 690) + at(handset(C.green), 540, 690, { s: 0.75 * c, r: ring ? 6 * Math.sin(t * 40) : 0, o: c });
    svg += lbl(shown || "&#8203;", 540, 830, 86, C.ink, c, "middle", 800);
    const full = shown.endsWith("NORAD") ? 1 : 0;
    svg += lbl("= 1-877-446-6723", 540, 890, 38, C.muted, appear(t, ws.length ? ws[ws.length - 1].start : a, 0.3, ease.out) * full, "middle", 700);
    svg += lbl("Dec 24 · 4 a.m. to midnight MST", 540, 958, 38, GOLD, appear(t, a + 0.4, 0.3, ease.out), "middle", 800);
    svg += lbl("or follow along on noradsanta.org", 540, 1022, 32, C.muted, appear(t, a + 0.7, 0.3, ease.out), "middle", 700);
    const top = pill("YOUR TURN", C.green) + headline(`Want to ${hi("try it?", C.green)}`, 92);
    return { top, topO: inA, svg, glow: C.green };
  }

  // ---------------- CTA: send it to the Santa tracker in your life ----------------
  const a = T.start("cta"), snd = T.word("cta", "send");
  const k = ease.out(prog(t, a, a + 0.35));
  let svg = at(ringArcs(t, k * 0.7, 150), 380, 880) + at(rotaryPhone(t, { ring: 0.6 }), 380, 880, { s: 1.1, o: k });
  svg += at(santaHat(RED), 380, 700, { s: 0.6 * k, r: 8 * Math.sin(t * 5) });
  const pk = ease.out(prog(t, snd, snd + 0.9));
  svg += `<path d="M 520 840 Q 640 700 ${lerp(560, 780, pk).toFixed(1)} ${lerp(800, 700, pk).toFixed(1)}" fill="none" stroke="${C.muted}" stroke-width="5" stroke-dasharray="10 10" opacity="${pk}"/>`;
  svg += at(planeIcon(C.ink), lerp(560, 800, pk), lerp(800, 690, pk) + 6 * Math.sin(t * 6), { s: 1.1 * appear(t, snd - 0.1, 0.35), r: -8 });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Send this to someone who ${hi("tracks Santa every year", RED)}`, 80),
    topO: k, svg, glow: RED,
  };
}

function COVER(T) {
  let svg = at(radarScope(1.1, 300), 540, 860, { o: 0.55 });
  svg += at(ringArcs(0.2, 1, 200), 540, 900) + at(rotaryPhone(0.5, { ring: 0 }), 540, 900, { s: 1.55, r: -4 });
  svg += at(tag("WRONG NUMBER", RED, 44, C.ink), 540, 660, { r: -5 });
  svg += at(santaHat(RED), 820, 1060, { s: 0.75, r: 10 });
  svg += lbl("1955", 250, 1080, 54, GOLD, 1, "middle", 800);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #33", C.green) + headline(`Why does the military ${hi("track Santa?", RED)}`, 84),
    svg, glow: RED,
  };
}
