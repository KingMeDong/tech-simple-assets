// Reel 044 — Why does your Wi-Fi get slow in other rooms? (evergreen, B rules, steps arm, follow CTA)
// Idea: a top-down floor plan of a three-room home. The internet line into the router is fine; what fades is
// the radio trip to the far room: rings from the router lose strength with distance and at every wall, door
// and heavy piece of furniture. Two bands race down two lanes: 2.4 GHz is slower but gets through the walls,
// 5 GHz is faster but runs out of range, so a phone far away may switch to the slower one. Payoff: move the
// router to the middle, up high, out in the open (not in a corner or under a desk); a mesh point goes
// halfway to the weak room, not into it.
// Rules = B (B1, B2, B3, B5/D9), structure arm = steps, CTA = follow (experiment 11 / D8).
// Sources: Google Home and Nest Help (mesh network; where to place your Wifi devices; how many points; bands),
// Microsoft Support "Wi-Fi and your home layout" — quoted in script.json and outline.md.
// All rooms, routers, phones, rings, runners and bars are our own drawings in the channel palette:
// no logos, no product shapes, no copied app or OS screens. The signal bars are illustrations, not readings.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

const ORANGE = C.accent, GREEN = C.green, BLUE = C.blue, RED = C.red, YEL = "#FFC94D";
const B24 = ORANGE;  // 2.4 GHz runner
const B5 = BLUE;     // 5 GHz runner

// ---------- floor plan (absolute coordinates) ----------
const FP = { x0: 120, y0: 620, x1: 960, y1: 1060 };
const W1 = 400, W2 = 680;                   // inner walls (x)
const D1 = [930, 1020], D2 = [660, 750];    // door gaps (y ranges) in wall 1 and wall 2

function floorPlan(k = 1, hiWalls = 0, hiDoors = 0) {
  if (k <= 0) return "";
  const { x0, y0, x1, y1 } = FP;
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="18" fill="${C.bg2}" opacity="0.55"/>`;
  s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="18" fill="none" stroke="${C.ink}" stroke-width="12"/>`;
  const wallCol = hiWalls > 0.5 ? ORANGE : C.ink;
  const wall = (x, gap) => `<path d="M ${x} ${y0} V ${gap[0]} M ${x} ${gap[1]} V ${y1}" stroke="${wallCol}" stroke-width="${12 + 6 * hiWalls}" stroke-linecap="round"/>`;
  s += wall(W1, D1) + wall(W2, D2);
  // door swings
  const door = (x, gap, dir) => `<path d="M ${x} ${gap[0]} L ${x + dir * (gap[1] - gap[0])} ${gap[0]}" stroke="${hiDoors > 0.5 ? ORANGE : C.muted}" stroke-width="${6 + 4 * hiDoors}" stroke-linecap="round"/>
    <path d="M ${x + dir * (gap[1] - gap[0])} ${gap[0]} A ${gap[1] - gap[0]} ${gap[1] - gap[0]} 0 0 ${dir > 0 ? 1 : 0} ${x} ${gap[1]}" fill="none" stroke="${C.muted}" stroke-width="3" stroke-dasharray="6 6"/>`;
  s += door(W1, D1, 1) + door(W2, D2, 1);
  return g(s, { o: k });
}
// signal strength at distance r from a router at x: fades with distance, and drops at each wall it crosses
function strength(rx, px, py, ry) {
  const d = Math.hypot(px - rx, py - ry);
  let f = clamp(1 - d / 900);
  const lo = Math.min(rx, px), hi = Math.max(rx, px);
  if (lo < W1 && hi > W1) f *= 0.6;
  if (lo < W2 && hi > W2) f *= 0.6;
  return f;
}
// radio rings from a router, clipped to the floor plan, fading with distance and past each wall
function wifiRings(t, rx, ry, k = 1, color = GREEN, period = 2.2, rMax = 900) {
  if (k <= 0) return "";
  let s = "";
  for (let i = 0; i < 4; i++) {
    const p = ((t / period) + i / 4) % 1;
    const r = lerp(40, rMax, p);
    let o = (1 - p) * 0.9;
    if (rx + r > W1 && rx < W1) o *= 0.6;
    if (rx + r > W2 && rx < W2) o *= 0.6;
    s += `<circle cx="${rx}" cy="${ry}" r="${r}" fill="none" stroke="${color}" stroke-width="${lerp(10, 4, p)}" opacity="${o * k}"/>`;
  }
  return `<defs><clipPath id="fpclip"><rect x="${FP.x0}" y="${FP.y0}" width="${FP.x1 - FP.x0}" height="${FP.y1 - FP.y0}" rx="18"/></clipPath></defs><g clip-path="url(#fpclip)">${s}</g>`;
}
function routerBox(color = C.ink, glow = null) { // ~120 wide, centred
  return (glow ? `<circle r="70" fill="${glow}" opacity="0.18"/>` : "") +
    `<rect x="-58" y="-18" width="116" height="44" rx="12" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>
    <line x1="-34" y1="-18" x2="-44" y2="-58" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <line x1="34" y1="-18" x2="44" y2="-58" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-30" cy="4" r="6" fill="${GREEN}"/><circle cx="-10" cy="4" r="6" fill="${GREEN}"/>`;
}
function smallPhone(k = 1, content = "", glow = null) { return g(phone({ glow, content }), { s: 0.34 * k }); }
function wifiBars(level, color = GREEN) { // wifi fan, 3 arcs + dot; level 0..3; base dot at 0,0
  const arc = (r, on) => `<path d="M ${-r * 0.71} ${-r * 0.71} A ${r} ${r} 0 0 1 ${r * 0.71} ${-r * 0.71}" fill="none" stroke="${on ? color : C.line}" stroke-width="9" stroke-linecap="round"/>`;
  return `<circle r="8" fill="${level > 0 ? color : C.line}"/>${arc(24, level >= 1)}${arc(46, level >= 2)}${arc(68, level >= 3)}`;
}
function spinner(t, color = C.muted, r = 22) {
  const a = (t * 360) % 360;
  return `<g transform="rotate(${a})"><path d="M 0 ${-r} A ${r} ${r} 0 1 1 ${-r} 0" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/></g>`;
}
function sofa(color = C.muted) { // top-down sofa, ~150 x 80
  return `<rect x="-75" y="-40" width="150" height="80" rx="16" fill="${color}" opacity="0.85"/>
    <rect x="-60" y="-22" width="120" height="48" rx="10" fill="${C.bg2}" opacity="0.6"/>`;
}
function desk(color = C.muted) { // top-down desk, ~170 x 90
  return `<rect x="-85" y="-45" width="170" height="90" rx="10" fill="none" stroke="${color}" stroke-width="7" stroke-dasharray="14 8"/>`;
}
function globeLine(k, color = GREEN) { // the internet line from outside (top-left) into the router
  if (k <= 0) return "";
  return `<path d="M 160 ${FP.y0 - 30} V ${RA.y} H ${RA.x - 62}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${600 * k} 600"/>`;
}
function tag(text, color, size = 30, ink = C.bg, w = null) {
  const ww = w || text.length * size * 0.58 + 40;
  return `<rect x="${-ww / 2}" y="${-size * 0.85}" width="${ww}" height="${size * 1.7}" rx="${size * 0.85}" fill="${color}"/>` + lbl(text, 0, size * 0.35, size, ink);
}
function runner(color, t, k = 1) { // a little running figure, ~70 high, centred at the hip
  const ph = Math.sin(t * 18);
  return g(`<circle cx="6" cy="-44" r="13" fill="${color}"/>
    <path d="M 2 -30 L -4 4" stroke="${color}" stroke-width="10" stroke-linecap="round"/>
    <path d="M -4 4 L ${-16 + 10 * ph} 34 M -4 4 L ${12 - 10 * ph} 34" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 0 -20 L ${-20 - 8 * ph} -6 M 0 -20 L ${20 + 8 * ph} -10" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`, { s: k });
}

// nth occurrence (1-based) of a word inside a segment; T.word only finds the first
function wordN(segId, w, n) {
  const norm = x => x.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const hits = window.TIMELINE.words.filter(o => o.seg === segId && norm(o.w) === norm(w));
  return hits.length >= n ? hits[n - 1].start : T.word(segId, w);
}

const RA = { x: 230, y: 840 };   // router in room 1 (start)
const PH = { x: 860, y: 840 };   // phone in the far room

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), ct = T.start("cta");

  // ---------------- Hook: the far room has a weak fan and a spinner ----------------
  if (t < tw) {
    const sl = T.word("hook", "slow"), ot = T.word("hook", "other");
    let svg = floorPlan(appear(t, 0, 0.4, ease.out));
    svg += wifiRings(t, RA.x, RA.y, appear(t, 0.1, 0.4, ease.out));
    svg += at(routerBox(C.ink, GREEN), RA.x, RA.y, { s: appear(t, 0.1, 0.35) });
    const pk = appear(t, sl - 0.2, 0.35);
    svg += at(smallPhone(1, "", ORANGE), PH.x, PH.y, { s: pk });
    if (pk > 0) {
      svg += at(wifiBars(1, ORANGE), PH.x, PH.y - 110, { s: 0.7 * pk });
      svg += at(spinner(t, ORANGE), PH.x, PH.y + 4, { s: pk });
    }
    svg += lbl("?", PH.x, 1015, 80, ORANGE, appear(t, ot, 0.3, ease.out));
    return { top: headline(`Why does your Wi-Fi get ${hi("slow")} in other rooms?`, 82), svg, glow: ORANGE };
  }

  // ---------------- Twist: the internet line is fine; the radio trip to the far room is the weak part ----------------
  if (t < s1) {
    const it = T.word("twist", "internet"), ra = T.word("twist", "radio"), tr = T.word("twist", "trip");
    let svg = floorPlan(1);
    const lk = prog(t, it - 0.3, it + 0.4);
    svg += globeLine(lk, GREEN);
    if (lk > 0) svg += at(globe(GREEN), 160, FP.y0 - 60, { s: 0.5 * appear(t, it - 0.3, 0.35) });
    svg += lbl("internet", 210, FP.y0 - 50, 30, GREEN, appear(t, it, 0.3, ease.out), "start");
    if (t > it + 0.2) svg += at(okBadge(appear(t, it + 0.2, 0.35)), 375, FP.y0 - 60);
    svg += at(routerBox(C.ink, GREEN), RA.x, RA.y);
    svg += at(smallPhone(1, "", ORANGE), PH.x, PH.y);
    svg += at(spinner(t, ORANGE), PH.x, PH.y + 4);
    // the radio trip: a dashed path that grows from router to phone, passing two walls
    const pk = ease.inOut(prog(t, ra - 0.1, tr + 0.5));
    if (pk > 0) {
      const x2 = lerp(RA.x + 60, PH.x - 50, pk);
      svg += `<path d="M ${RA.x + 60} ${RA.y} H ${x2}" stroke="${ORANGE}" stroke-width="10" stroke-dasharray="18 14" stroke-linecap="round"/>`;
      [W1, W2].forEach((wx, i) => { if (x2 > wx) svg += at(`<circle r="26" fill="none" stroke="${ORANGE}" stroke-width="7"/>`, wx, RA.y, { s: appear(t, ra + 0.3 + i * 0.3, 0.3) }); });
    }
    svg += lbl("the radio trip", (RA.x + PH.x) / 2, RA.y - 50, 34, ORANGE, appear(t, tr, 0.35, ease.out));
    return { top: headline(`Often not your internet. ${hi("The radio trip")}`, 80), svg, glow: t > ra ? ORANGE : GREEN };
  }

  // ---------------- Step 1: distance and walls ----------------
  if (t < s2) {
    const fa = T.word("s1", "farther"), we = T.word("s1", "weaker"), wa = wordN("s1", "Walls", 2), dr = T.word("s1", "doors"),
      fu = T.word("s1", "furniture"), wy = T.word("s1", "way");
    const hw = prog(t, wa - 0.1, wa + 0.1) * (1 - prog(t, dr - 0.05, dr + 0.1));
    const hd = prog(t, dr - 0.1, dr + 0.1) * (1 - prog(t, fu - 0.3, fu));
    let svg = floorPlan(1, hw, hd);
    svg += wifiRings(t, RA.x, RA.y, 1);
    svg += at(routerBox(C.ink, GREEN), RA.x, RA.y);
    // the phone walks away from the router on "farther"; its bars drop on "weaker"
    const walk = ease.inOut(prog(t, fa - 0.2, we + 0.2));
    const px = lerp(RA.x + 110, PH.x, walk);
    const lvl = strength(RA.x, px, RA.y, RA.y);
    const level = lvl > 0.6 ? 3 : lvl > 0.3 ? 2 : 1;
    const col = level === 3 ? GREEN : level === 2 ? YEL : ORANGE;
    svg += at(smallPhone(1, "", col), px, PH.y + 20);
    svg += at(wifiBars(level, col), px, PH.y - 100, { s: 0.7 });
    // labels for distance
    svg += lbl("farther", (RA.x + px) / 2, RA.y + 150, 30, C.muted, appear(t, fa, 0.3, ease.out) * (1 - prog(t, wa - 0.2, wa)));
    // heavy furniture: a sofa appears in the middle room on "heavy"
    const sk = appear(t, T.word("s1", "heavy") - 0.1, 0.35);
    svg += at(sofa(C.muted), 540, 960, { s: sk });
    if (sk > 0) svg += lbl("heavy furniture", 540, 1030, 26, C.muted, sk);
    // obstacle chips
    svg += at(tag("walls", ORANGE, 28), 400, 590, { s: appear(t, wa - 0.05, 0.3) });
    svg += at(tag("doors", ORANGE, 28), 680, 590, { s: appear(t, dr - 0.05, 0.3) });
    return { top: pill("STEP 1", ORANGE) + headline(`Distance and ${hi("walls")}`, 84), topO: appear(t, s1, 0.3, ease.out), svg, glow: t > wy ? ORANGE : GREEN };
  }

  // ---------------- Step 2: two bands as two runners ----------------
  if (t < s3) {
    const tw2 = wordN("s2", "two", 3), re = T.word("s2", "reaches"), th = T.word("s2", "through"), fs = T.word("s2", "faster"),
      sh = T.word("s2", "shorter"), fr = T.word("s2", "away"), sw = T.word("s2", "switch"), sl = T.word("s2", "slower");
    let svg = "";
    // two lanes across three rooms, with the two walls as gates
    const L1 = 760, L2 = 920, xa = 200, xb = 860;
    const lk = appear(t, s2, 0.4, ease.out);
    [L1, L2].forEach(y => { svg += `<rect x="${xa}" y="${y - 50}" width="${xb - xa}" height="100" rx="20" fill="${C.bg2}" opacity="${0.8 * lk}"/>`; });
    [W1, W2].forEach(wx => { svg += `<rect x="${wx - 9}" y="${L1 - 70}" width="18" height="${L2 - L1 + 140}" rx="9" fill="${C.ink}" opacity="${0.85 * lk}"/>`; });
    svg += at(routerBox(C.ink, GREEN), 140, (L1 + L2) / 2, { s: 0.6 * lk });
    // 2.4 GHz runner: starts on "Two", steady pace, passes both walls (dims a little), reaches the end
    const t24 = prog(t, tw2, sh + 0.6);
    if (t > tw2 - 0.2) {
      const x = lerp(xa + 60, xb - 70, ease.inOut(t24));
      let o = 1; if (x > W1) o *= 0.85; if (x > W2) o *= 0.85;
      svg += at(runner(B24, t), x, L1 + 8, { s: 1.1, o });
      svg += at(tag("2.4 GHz", B24, 28), 290, L1 - 82, { s: appear(t, tw2 - 0.1, 0.3) });
      svg += lbl("reaches farther, through walls", 610, L1 - 72, 28, B24, appear(t, th, 0.35, ease.out), "middle", 800);
    }
    // 5 GHz runner: starts on "faster", sprints, slows at the first wall and stops fading at the second
    if (t > fs - 0.3) {
      const p5 = prog(t, fs - 0.2, sh + 0.4);
      const x = lerp(xa + 60, W2 + 40, ease.out(p5));
      const o = x > W2 ? 0.35 : x > W1 ? 0.7 : 1;
      svg += at(runner(B5, t * (p5 < 1 ? 1.4 : 0)), x, L2 + 8, { s: 1.1, o });
      svg += at(tag("5 GHz", B5, 28), 280, L2 + 92, { s: appear(t, fs - 0.3, 0.3) });
      svg += lbl("faster, shorter range", 600, L2 + 102, 28, B5, appear(t, sh, 0.35, ease.out), "middle", 800);
      if (p5 >= 1) svg += at(`<circle r="26" fill="none" stroke="${B5}" stroke-width="6" stroke-dasharray="8 8"/>`, W2 + 70, L2 + 8, { o: 0.7 });
    }
    // far away: the phone at the end of the lanes switches from 5 to 2.4
    const fk = appear(t, fr - 0.1, 0.35);
    if (fk > 0) {
      const swk = prog(t, sw - 0.1, sw + 0.3);
      svg += at(smallPhone(0.8, "", swk > 0.5 ? B24 : B5), 935, (L1 + L2) / 2, { s: fk });
      svg += at(tag(swk > 0.5 ? "2.4 GHz" : "5 GHz", swk > 0.5 ? B24 : B5, 24), 925, L1 - 118, { s: fk });
      svg += lbl("slower", 935, L2 + 150, 28, B24, appear(t, sl, 0.3, ease.out));
    }
    return { top: pill("STEP 2", ORANGE) + headline(`Two bands, ${hi("two ranges")}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: t > sw ? B24 : B5 };
  }

  // ---------------- Step 3: move the router: middle, up high, in the open; a mesh point goes halfway ----------------
  if (t < ct) {
    const mo = T.word("s3", "move"), mi = T.word("s3", "Middle"), up = T.word("s3", "high"), op = T.word("s3", "open"),
      co = T.word("s3", "corner"), de = T.word("s3", "desk"), ad = T.word("s3", "Adding"), ha = T.word("s3", "halfway"), we = T.word("s3", "weak"), nt = wordN("s3", "not", 2);
    const meshPart = prog(t, ad - 0.2, ad + 0.2);
    let svg = floorPlan(1);
    // start: router in a corner under a desk; on "Middle" it slides to the middle of the home
    const cornerP = { x: 190, y: 1000 }, midP = { x: 540, y: 840 };
    const mv = ease.inOut(prog(t, mi - 0.1, mi + 0.6));
    const rp = { x: lerp(cornerP.x, midP.x, mv), y: lerp(cornerP.y, midP.y, mv) };
    svg += at(desk(C.muted), cornerP.x + 10, cornerP.y, { o: 1 - 0.6 * mv });
    svg += wifiRings(t, rp.x, rp.y, 1, GREEN, 2.2, lerp(500, 900, mv));
    const lift = 1 + 0.25 * ease.out(prog(t, up - 0.1, up + 0.3)); // "up high": the router grows a little and gets a shelf
    if (t > up - 0.1) svg += at(`<rect x="-80" y="34" width="160" height="16" rx="8" fill="${C.muted}"/>`, rp.x, rp.y, { s: lift, o: appear(t, up - 0.1, 0.3) });
    svg += at(routerBox(C.ink, GREEN), rp.x, rp.y, { s: lift });
    svg += at(tag("middle", GREEN, 26), 540, 660, { s: appear(t, mi, 0.3) });
    svg += at(tag("up high", GREEN, 26), 540, 1005, { s: appear(t, up, 0.3) * (1 - meshPart) });
    svg += at(tag("in the open", GREEN, 26), 800, 660, { s: appear(t, op, 0.3) * (1 - meshPart) });
    // "not in a corner or under a desk": a red cross on the old spot
    const xk = appear(t, co - 0.1, 0.35) * (1 - meshPart);
    if (xk > 0) svg += at(`<circle r="46" fill="${C.bg}" stroke="${RED}" stroke-width="6"/>` + g(cross(RED), { s: 1.1 }), cornerP.x, cornerP.y, { s: xk });
    svg += at(tag("not in a corner", RED, 24), 260, 600, { s: appear(t, co, 0.3) * (1 - meshPart) });
    svg += at(tag("not under a desk", RED, 24), 270, 1100 - 40, { s: appear(t, de, 0.3) * (1 - meshPart) });
    // mesh point: a ghost point in the far room is crossed out; the real one lands halfway
    if (meshPart > 0) {
      const farX = 870, halfX = (midP.x + farX) / 2 + 20;
      svg += at(smallPhone(0.8, "", ORANGE), 905, 1000, { s: meshPart, o: 0.8 });
      const gk = appear(t, we - 0.2, 0.35);
      svg += at(`<circle r="40" fill="none" stroke="${C.muted}" stroke-width="6" stroke-dasharray="8 8"/>`, farX, 760, { s: gk });
      const nk = appear(t, nt, 0.3);
      if (nk > 0) svg += at(g(cross(RED), { s: 1.1 }), farX, 760, { s: nk });
      const hk = appear(t, ha - 0.1, 0.4);
      if (hk > 0) {
        svg += wifiRings(t + 0.5, halfX, 840, hk, GREEN, 2.2, 400);
        svg += at(`<circle r="34" fill="${GREEN}"/><circle r="12" fill="${C.bg}"/>`, halfX, 840, { s: hk });
        svg += at(tag("halfway", GREEN, 26), halfX, 1010, { s: hk });
      }
      svg += at(tag("mesh point", GREEN, 26), 700, 660, { s: appear(t, ad, 0.3) });
    }
    return { top: pill("STEP 3", ORANGE) + headline(`Move the ${hi("router")}`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: t > mi + 0.4 ? GREEN : ORANGE };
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
      g(wifiBars(1 + (i % 3), GREEN), { y: 22, s: 0.42 }), 213 + i * 109, 900, { s: k });
  }
  svg += lbl("one a day", 540, 1010, 32, C.muted, appear(t, ev, 0.3, ease.out), "middle", 700);
  return { top: headline(`Follow for ${hi("one of these")} every day`, 86), svg, glow: C.accent };
}

const okBadge = (k, r = 30) => k <= 0 ? "" : g(badge(g(check(C.bg, k), { s: r / 34 }), GREEN, r), {});

function COVER(T) {
  let svg = floorPlan(1);
  svg += wifiRings(0.9, RA.x, RA.y, 1);
  svg += at(routerBox(C.ink, GREEN), RA.x, RA.y);
  svg += at(smallPhone(1, "", ORANGE), PH.x, PH.y);
  svg += at(wifiBars(1, ORANGE), PH.x, PH.y - 110, { s: 0.7 });
  svg += at(spinner(0.3, ORANGE), PH.x, PH.y + 4);
  svg += lbl("?", 600, 990, 110, ORANGE);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #44", ORANGE) + headline(`Why does your Wi-Fi get ${hi("slow")} in other rooms?`, 82),
    svg: g(svg, { y: 20 }), glow: ORANGE,
  };
}
