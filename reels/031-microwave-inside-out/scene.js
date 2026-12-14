// Reel 031 — Does a microwave cook food from the inside out?
// Idea: a cross-section of a thick piece of food, drawn as rings from the rim to the core.
// Microwaves heat the outer rings (orange) while the core stays blue; the core only warms as
// heat is passed inward ring by ring, and the FDA's "stir, rotate, allow standing time" finishes
// it. Facts arm: no step labels. Everything follows the FDA pages quoted in script.json.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const COLD = "#3D9BFF", HOT = "#FF7A45", WARM = "#FFB347";

// ---------- colour ----------
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mix(a, b, k) {
  const A = hex2rgb(a), B = hex2rgb(b), kk = clamp(k);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], kk))).join(",")})`;
}
const temp = k => (k < 0.5 ? mix(COLD, "#B98CFF", k * 2) : mix("#B98CFF", HOT, (k - 0.5) * 2));

// ---------- icons ----------
// a thick piece of food in cross-section: N rings from the rim (i = 0) to the core
const NR = 6;
function foodXS(temps, R = 230) {
  let s = `<circle r="${R + 10}" fill="${C.bg2}" stroke="${C.line}" stroke-width="6"/>`;
  for (let i = 0; i < NR; i++) {
    const r = R * (1 - i / NR);
    s += `<circle r="${r}" fill="${temp(temps[i])}"/>`;
  }
  // faint ring lines so the layers read as layers
  for (let i = 1; i < NR; i++) s += `<circle r="${R * (1 - i / NR)}" fill="none" stroke="${C.bg}" stroke-width="3" opacity="0.35"/>`;
  return s;
}
function snow(color = C.ink, s = 1) {
  let p = "";
  for (let i = 0; i < 3; i++) p += `<line x1="0" y1="-30" x2="0" y2="30" stroke="${color}" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 60})"/>`;
  return g(p + `<circle r="7" fill="${color}"/>`, { s });
}
function flame(color = HOT, s = 1) {
  return g(`<path d="M 0 -40 C 22 -14 30 6 22 22 C 14 38 -14 38 -22 22 C -30 6 -16 -6 -8 -18 C -4 -4 6 -2 0 -40 Z" fill="${color}"/>`, { s });
}
// incoming microwave: a wavy line from far to the rim, with a moving phase
function wave(t, x0, y0, x1, y1, color = C.ink, o = 1, phase = 0) {
  const n = 40, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const k = i / n, a = Math.sin(k * 6 * Math.PI - t * 9 + phase) * 14 * (1 - k * 0.3);
    d += `${i ? "L" : "M"} ${x0 + dx * k + nx * a} ${y0 + dy * k + ny * a} `;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" opacity="${clamp(o)}"/>`;
}
function waves4(t, R, o, color = C.ink) {
  let s = "";
  const d = Math.SQRT1_2;
  [[-1, 0, 190], [1, 0, 190], [-d, -d, 120], [d, -d, 120], [-d, d, 120], [d, d, 120]].forEach(([x, y, len], i) => {
    s += wave(t, x * (R + len), y * (R + len), x * (R + 18), y * (R + 18), color, o, i);
  });
  return s;
}
// little inward heat arrows along a ring at radius r, travelling inward with time
function heatArrows(t, R, o, inner = 0.25) {
  let s = "";
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4 + 0.2;
    for (let j = 0; j < 2; j++) {
      const k = ((t * 0.55) + j / 2 + i * 0.07) % 1;
      const r = lerp(R * 0.95, R * inner, k);
      const x = Math.cos(ang) * r, y = Math.sin(ang) * r, rot = ang * 180 / Math.PI + 180;
      s += g(`<polyline points="-12,-12 4,0 -12,12" fill="none" stroke="${WARM}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
        { x, y, r: rot, o: o * (k < 0.85 ? 1 : (1 - k) / 0.15) });
    }
  }
  return s;
}
function microwave(t, on = 1, plateRot = 0) {
  // generic oven: body, door window with turntable and bowl, control panel (no brand)
  const glow = on ? `<rect x="-230" y="-130" width="330" height="240" rx="18" fill="${WARM}" opacity="${0.18 + 0.06 * Math.sin(t * 6)}"/>` : "";
  const bx = Math.cos(plateRot) * 40;
  return `<rect x="-280" y="-170" width="560" height="340" rx="34" fill="${C.bg2}" stroke="${C.ink}" stroke-width="9"/>
    <rect x="-246" y="-138" width="362" height="276" rx="20" fill="${C.bg}" stroke="${C.line}" stroke-width="6"/>${glow}
    <ellipse cx="-65" cy="92" rx="140" ry="22" fill="${C.line}"/>
    ${g(`<path d="M -70 -36 H 70 L 52 30 H -52 Z" fill="${C.ink}"/><ellipse cy="-36" rx="70" ry="14" fill="${COLD}"/>`, { x: -65 + bx * 0.25, y: 54, s: 0.95 })}
    <line x1="136" y1="-150" x2="136" y2="150" stroke="${C.line}" stroke-width="6"/>
    <circle cx="208" cy="-72" r="34" fill="none" stroke="${C.ink}" stroke-width="8"/>
    <line x1="208" y1="-72" x2="${208 + Math.cos(t * 2) * 22}" y2="${-72 + Math.sin(t * 2) * 22}" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"/>
    <rect x="176" y="0" width="64" height="22" rx="11" fill="${C.line}"/><rect x="176" y="40" width="64" height="22" rx="11" fill="${C.line}"/><rect x="176" y="80" width="64" height="22" rx="11" fill="${C.line}"/>`;
}
function molecule(t, amp = 1, s = 1) { // water molecule, vibrating
  const j = Math.sin(t * 38) * 10 * amp, r = Math.sin(t * 29) * 14 * amp;
  return g(`<circle r="30" fill="${COLD}"/><circle cx="-30" cy="22" r="17" fill="${C.ink}"/><circle cx="30" cy="22" r="17" fill="${C.ink}"/>`, { x: j, y: Math.cos(t * 33) * 6 * amp, r, s });
}
function carrot(s = 1) {
  return g(`<path d="M -20 -70 L 20 -70 L 0 70 Z" fill="${C.accent}"/>
    <path d="M -8 -70 Q -30 -110 -18 -120 M 0 -70 Q 0 -118 8 -124 M 8 -70 Q 30 -106 26 -118" fill="none" stroke="${C.green}" stroke-width="9" stroke-linecap="round"/>
    <line x1="-12" y1="-30" x2="2" y2="-30" stroke="${C.bg}" stroke-width="4"/><line x1="-4" y1="10" x2="8" y2="10" stroke="${C.bg}" stroke-width="4"/>`, { s });
}
function drop(color = COLD, s = 1) { return g(`<path d="M 0 -22 C 12 -6 16 4 16 10 A 16 16 0 0 1 -16 10 C -16 4 -12 -6 0 -22 Z" fill="${color}"/>`, { s }); }
function loaf(s = 1) {
  return g(`<path d="M -70 30 V -10 C -70 -50 -40 -60 0 -60 C 40 -60 70 -50 70 -10 V 30 Z" fill="#C99A62"/><rect x="-70" y="24" width="140" height="18" rx="6" fill="#A97C46"/>`, { s });
}
function spoon(rot = 0, s = 1) {
  return g(`<ellipse cx="0" cy="-60" rx="26" ry="36" fill="${C.ink}"/><rect x="-7" y="-28" width="14" height="110" rx="7" fill="${C.ink}"/>`, { r: rot, s });
}
function turntable(t, s = 1) {
  const a = t * 120;
  return g(`<ellipse rx="90" ry="30" fill="none" stroke="${C.ink}" stroke-width="8"/>
    ${g(`<path d="M 70 -18 A 90 30 0 0 1 -40 27" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"/><polyline points="-58,16 -40,27 -48,44" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`, {})}
    <circle cx="${Math.cos(a * Math.PI / 180) * 60}" cy="${Math.sin(a * Math.PI / 180) * 20}" r="12" fill="${C.ink}"/>`, { s });
}
function clock(k, s = 1) { // k: 0..1 hand progress
  const a = -Math.PI / 2 + k * 2 * Math.PI;
  return g(`<circle r="62" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>
    <path d="M 0 0 L 0 -62 A 62 62 0 ${k > 0.5 ? 1 : 0} 1 ${Math.cos(a) * 62} ${Math.sin(a) * 62} Z" fill="${C.green}" opacity="0.35"/>
    <line x1="0" y1="0" x2="${Math.cos(a) * 46}" y2="${Math.sin(a) * 46}" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
    <circle r="8" fill="${C.ink}"/>`, { s });
}
function card(x, y, w, h, color, o = 1) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${C.bg2}" stroke="${color}" stroke-width="5" opacity="${clamp(o)}"/>`;
}

const HOOK_TOP = () => headline(`Does a microwave cook food from the ${hi("inside out?")}`, 86);
const CX = 540, CY = 820, R = 220;
const ringsOuter = k => Array.from({ length: NR }, (_, i) => (i < 2 ? k * (i === 0 ? 1 : 0.85) : 0.05));
const spread = (base, k) => base.map((v, i) => Math.max(v, clamp(k * 1.6 - (i - 1) * 0.28) * (1 - i * 0.07)));

function SCENE(t, T) {
  // ---------------- Hook: a running microwave, bowl turning; "?" on "inside" ----------------
  if (t < T.start("twist")) {
    const k = clamp(0.4 + t * 0.6);
    const q = appear(t, T.word("hook", "inside") - 0.15, 0.35);
    let svg = at(microwave(t, 1, t * 2.4), CX, 830, { s: lerp(0.9, 1.05, ease.out(k)), r: lerp(-2, 0, ease.out(k)) });
    svg += lbl("?", 900, 640, 150, C.accent, q, "middle", 800);
    return { top: HOOK_TOP(), svg, glow: WARM };
  }

  // ---------------- Twist: not at all; the middle can stay cold ----------------
  if (t < T.start("water")) {
    const a = T.start("twist");
    const inA = ease.out(prog(t, a, a + 0.4));
    const cold = T.word("twist", "middle");
    const heatK = ease.out(prog(t, a, a + 1.2));
    const temps = ringsOuter(heatK).map((v, i) => (i < 3 ? Math.max(v, heatK * (i === 2 ? 0.55 : 0)) : 0.02));
    let svg = at(foodXS(temps, R), CX, CY, { s: lerp(0.7, 1, inA), o: inA });
    const sk = appear(t, cold - 0.15, 0.35);
    svg += at(snow(C.ink, 1.25), CX, CY, { s: sk, o: sk });
    svg += lbl("cold middle", CX, CY + 12 + 60, 34, C.ink, sk, "middle", 800);
    svg += at(flame(HOT, 0.9), CX + R + 40, CY - R + 30, { o: inA }) + lbl("hot outside", CX + R - 10, CY - R - 40, 30, HOT, inA, "middle", 800);
    const top = t < cold - 0.3 ? headline(`${hi("Not at all.", C.red)}`, 96)
      : headline(`…which is why the middle can stay ${hi("cold", COLD)}`, 84);
    return { top, topO: inA, svg, glow: COLD };
  }

  // ---------------- Water: microwaves make water molecules vibrate -> heat ----------------
  if (t < T.start("veg")) {
    const a = T.start("water");
    const inA = ease.out(prog(t, a, a + 0.4));
    const vib = T.word("water", "vibrate"), ht = T.word("water", "heat");
    const amp = ease.out(prog(t, vib - 0.4, vib + 0.2));
    const hk = ease.out(prog(t, ht - 0.3, ht + 0.6));
    let svg = card(140, 560, 800, 520, mix(COLD, HOT, hk), inA);
    // waves come in from the left
    svg += g(wave(t, 120, 820, 330, 820, C.ink, 1, 0) + wave(t, 120, 720, 330, 760, C.ink, 1, 1) + wave(t, 120, 920, 330, 880, C.ink, 1, 2), { o: inA * (1 - hk * 0.6) });
    const pos = [[460, 700], [640, 690], [800, 760], [520, 880], [700, 900], [860, 960], [430, 1000]];
    pos.forEach(([x, y], i) => { svg += at(molecule(t + i * 0.3, amp, 0.9), x, y, { o: inA }); });
    svg += lbl("water molecules", 640, 620, 32, C.muted, inA, "middle", 800);
    // heat glow over the molecules
    svg += `<rect x="150" y="570" width="780" height="500" rx="22" fill="${HOT}" opacity="${0.18 * hk}"/>`;
    svg += at(flame(HOT, 1.1), 860, 630, { s: hk, o: hk });
    const top = t < ht - 0.4 ? headline(`Microwaves make water ${hi("vibrate", COLD)}`, 84)
      : headline(`…and that vibration turns into ${hi("heat")}`, 84);
    return { top, topO: inA, svg, glow: t < ht ? COLD : HOT };
  }

  // ---------------- Veg: watery food can cook faster ----------------
  if (t < T.start("outer")) {
    const a = T.start("veg");
    const inA = ease.out(prog(t, a, a + 0.4));
    const v = T.word("veg", "vegetables"), f = T.word("veg", "faster");
    const vA = appear(t, a + 0.05, 0.35, ease.out);
    const fast = ease.inOut(prog(t, f - 0.6, f + 0.6));
    let svg = at(carrot(1.3), 330, 760, { o: vA });
    for (let i = 0; i < 3; i++) svg += at(drop(COLD, 1.1), 230 + i * 100, 620 + (i % 2) * 30 + Math.sin(t * 3 + i) * 8, { o: vA });
    svg += at(loaf(1.3), 760, 790, { o: vA * 0.9 });
    svg += lbl("watery food", 330, 930, 34, C.ink, vA, "middle", 800) + lbl("other food", 760, 930, 34, C.muted, vA, "middle", 800);
    svg += bar(170, 1000, 320, fast * 1.0, HOT, "", "") + bar(600, 1000, 320, fast * 0.45, C.muted, "", "");
    svg += lbl("can cook faster", 330, 1080, 30, HOT, appear(t, f - 0.1, 0.3, ease.out), "middle", 800);
    return { top: headline(`Watery food, like fresh vegetables, ${hi("can cook faster")}`, 80), topO: inA, svg, glow: C.green };
  }

  // ---------------- Outer: in thick food, mostly the outer layers get heated ----------------
  if (t < T.start("middle")) {
    const a = T.start("outer");
    const inA = ease.out(prog(t, a, a + 0.4));
    const th = T.word("outer", "thick"), ol = T.word("outer", "outer");
    const hk = ease.out(prog(t, ol - 0.5, ol + 0.6));
    const temps = ringsOuter(hk);
    let svg = at(foodXS(temps, R), CX, CY, { o: inA, s: lerp(0.85, 1, ease.out(prog(t, th - 0.3, th + 0.3))) });
    svg += at(waves4(t, R, inA * (0.5 + 0.5 * hk)), CX, CY);
    const lk = appear(t, ol - 0.1, 0.3, ease.out);
    // pointer to the outer layers
    svg += `<line x1="${CX + R * 0.93}" y1="${CY + R * 0.36}" x2="${CX + R + 44}" y2="${CY + 70}" stroke="${HOT}" stroke-width="5" opacity="${lk}"/>`;
    svg += lbl("outer layers", CX + R + 120, CY + 84, 32, HOT, lk, "middle", 800);
    svg += lbl("thick food", CX - R - 140, CY - 90, 30, C.muted, appear(t, th - 0.2, 0.3, ease.out), "middle", 800);
    return { top: headline(`In thick food: mostly the ${hi("outer layers")}`, 84), topO: inA, svg, glow: HOT };
  }

  // ---------------- Middle: heat passed inward, second-hand ----------------
  if (t < T.start("fda")) {
    const a = T.start("middle");
    const inA = ease.out(prog(t, a, a + 0.3));
    const pk = prog(t, T.word("middle", "passed") - 0.4, T.start("fda"));
    const temps = spread(ringsOuter(1), pk * 0.75);
    let svg = at(foodXS(temps, R), CX, CY);
    svg += at(heatArrows(t, R, inA), CX, CY);
    const sk = 1 - clamp(pk * 1.3);
    svg += at(snow(C.ink, 1.0), CX, CY, { o: sk });
    svg += lbl("second-hand", CX, CY - R - 34, 34, WARM, appear(t, T.word("middle", "second") - 0.1, 0.3, ease.out), "middle", 800);
    return { top: headline(`The middle gets its heat ${hi("second-hand", WARM)}`, 84), topO: inA, svg, glow: WARM };
  }

  // ---------------- FDA: stir, rotate, allow standing time; standing time finishes the cooking ----------------
  if (t < T.start("pay")) {
    const a = T.start("fda");
    const inA = ease.out(prog(t, a, a + 0.35));
    const st = T.word("fda", "stir"), ro = T.word("fda", "rotate"), sd = T.word("fda", "standing"), fin = T.word("fda", "finishes");
    const pre = 0.3 * inA;
    const k1 = Math.max(pre, appear(t, st - 0.15, 0.3)), k2 = Math.max(pre, appear(t, ro - 0.15, 0.3)), k3 = Math.max(pre, appear(t, sd - 0.15, 0.3));
    const y0 = 540;
    let svg = card(90, y0, 280, 250, C.ink, k1) + at(spoon(Math.sin(t * 5) * 25, 0.9), 230, y0 + 120, { o: k1 }) + lbl("stir", 230, y0 + 228, 34, C.ink, k1, "middle", 800);
    svg += card(400, y0, 280, 250, C.ink, k2) + at(turntable(t, 1.1), 540, y0 + 110, { o: k2 }) + lbl("rotate", 540, y0 + 228, 34, C.ink, k2, "middle", 800);
    const ck = prog(t, sd, T.start("pay"));
    svg += card(710, y0, 280, 250, C.green, k3) + at(clock(ck, 1.1), 850, y0 + 110, { o: k3 }) + lbl("let it stand", 850, y0 + 228, 32, C.green, k3, "middle", 800);
    // below: the food finishing during standing time
    const fk = ease.inOut(prog(t, fin - 1.0, fin + 0.8));
    const temps = spread(ringsOuter(1), lerp(0.75, 1.0, prog(t, a, sd))).map(v => Math.max(v, fk * 0.95));
    svg += at(foodXS(temps, 115), 540, 935, { o: inA });
    const done = appear(t, T.word("fda", "cooking") - 0.1, 0.35);
    svg += at(badge(check(C.bg, prog(t, T.word("fda", "cooking"), T.word("fda", "cooking") + 0.35)), C.green, 40), 690, 850, { s: done, o: done });
    svg += lbl("Source: U.S. FDA", 250, 1070, 26, C.muted, inA, "middle", 600);
    const top = t < sd - 0.2 ? headline(`The FDA: ${hi("stir, rotate", C.ink)}, and…`, 84)
      : headline(`…${hi("standing time", C.green)} finishes the cooking`, 84);
    return { top, topO: inA, svg, glow: C.green };
  }

  // ---------------- Payoff: in thick food, the middle is the last to get the heat ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const inA = ease.out(prog(t, a, a + 0.35));
    const seq = prog(t, a + 0.2, T.word("pay", "last") + 0.4);
    const temps = Array.from({ length: NR }, (_, i) => clamp(seq * NR * 1.15 - i));
    let svg = at(foodXS(temps, R), CX, CY, { o: inA });
    const lk = appear(t, T.word("pay", "last") - 0.1, 0.35);
    svg += lbl("1st", CX + R - 40, CY - R - 24, 34, HOT, inA, "middle", 800);
    svg += `<line x1="${CX}" y1="${CY}" x2="${CX + 290}" y2="${CY + 150}" stroke="${C.ink}" stroke-width="5" opacity="${lk}"/>`;
    svg += lbl("last", CX + 330, CY + 200, 44, C.ink, lk, "middle", 800);
    return { top: headline(`The middle is the ${hi("last")} to get the heat`, 86), topO: inA, svg, glow: HOT };
  }

  // ---------------- CTA: send ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  const bob = Math.sin((t - a) * 4) * 8;
  let svg = at(foodXS(Array(NR).fill(0).map((_, i) => (i < 2 ? 0.95 : 0.05)), 170), 540, 860 + bob, { o: k });
  svg += at(snow(C.ink, 1.0), 540, 860 + bob, { o: k });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Send this to someone with ${hi("cold leftovers", COLD)}`, 86),
    topO: k,
    svg,
    glow: COLD,
  };
}

function COVER(T) {
  const temps = [1, 0.85, 0.35, 0.05, 0.02, 0.02];
  let svg = at(foodXS(temps, 220), 540, 960);
  svg += at(snow(C.ink, 1.3), 540, 960);
  svg += at(waves4(0.4, 220, 0.9), 540, 960);
  svg += lbl("hot outside", 880, 1230, 34, HOT, 1, "middle", 800) + lbl("cold middle", 540, 1050, 34, C.ink, 1, "middle", 800);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #31", C.accent) + HOOK_TOP(),
    svg,
    glow: COLD,
  };
}
