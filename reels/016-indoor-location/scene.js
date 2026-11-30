// Reel 016 — How does your phone know where you are… indoors?
// Idea: the phone is a pure listener. GPS satellites broadcast one way, like lighthouses
// (GPS.gov); the phone times the signals (FAA: delay -> distance; four satellites -> position
// and time). Walls and roofs block the satellites (Apple, GPS.gov), so the phone falls back to
// nearby Wi-Fi networks and cell towers whose locations are already mapped (Apple; Google adds
// motion sensors). Times on screen (12:00:00.000 / .070) are made-up example values.

const SIG = "#5BD1FF";            // satellite signal colour
const FLOOR = "#172A4C";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30) => badge(check(C.bg, k), C.green, r);

// ---------- icons ----------
function satIcon(color = C.ink, lit = 0) { // ~190 wide, tilted panels
  const panel = (x) => `<g transform="translate(${x} 0)"><rect x="-34" y="-22" width="68" height="44" rx="5" fill="${SIG}" opacity="0.85"/>
      <line x1="-11" y1="-22" x2="-11" y2="22" stroke="${C.bg}" stroke-width="3"/><line x1="11" y1="-22" x2="11" y2="22" stroke="${C.bg}" stroke-width="3"/>
      <line x1="-34" y1="0" x2="34" y2="0" stroke="${C.bg}" stroke-width="3"/></g>`;
  return `<line x1="-60" y1="0" x2="60" y2="0" stroke="${color}" stroke-width="6"/>${panel(-62)}${panel(62)}
    <rect x="-24" y="-24" width="48" height="48" rx="10" fill="${C.bg2}" stroke="${color}" stroke-width="6"/>
    <path d="M -14 24 L 0 44 L 14 24" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>
    ${lit > 0.05 ? `<circle cx="0" cy="0" r="${10 + 6 * lit}" fill="${SIG}"/>` : `<circle cx="0" cy="0" r="9" fill="${color}"/>`}`;
}
function lighthouse(t, color = C.ink, k = 1) { // base at y 110, lamp at y -70
  const ang = Math.sin(t * 1.6) * 38;
  return `<g transform="translate(0 -70) rotate(${ang.toFixed(1)})" opacity="${0.55 * k}">
      <path d="M 0 0 L -230 -70 L -230 70 Z" fill="${C.accent}" opacity="0.35"/><path d="M 0 0 L 230 -70 L 230 70 Z" fill="${C.accent}" opacity="0.35"/></g>
    <path d="M -46 110 L -30 -40 L 30 -40 L 46 110 Z" fill="${C.bg2}" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M -40 40 L 40 40 M -36 0 L 36 0" stroke="${C.red}" stroke-width="14" opacity="0.8"/>
    <rect x="-34" y="-86" width="68" height="46" rx="8" fill="${C.accent}" stroke="${color}" stroke-width="6"/>
    <path d="M -40 -86 L 0 -118 L 40 -86 Z" fill="${color}"/>`;
}
function cellTower(color = C.ink, lit = 0) { // base at y 90
  return `<path d="M -40 90 L 0 -60 L 40 90 M -27 40 L 27 40 M -16 0 L 16 0 M -27 40 L 16 0 M 27 40 L -16 0"
      fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="0" cy="-70" r="${12 + 5 * lit}" fill="${lit > 0.05 ? C.green : color}"/>
    ${lit > 0.05 ? `<path d="M -30 -100 A 42 42 0 0 1 30 -100 M -50 -118 A 70 70 0 0 1 50 -118" fill="none" stroke="${C.green}" stroke-width="6" stroke-linecap="round" opacity="${lit}"/>` : ""}`;
}
function stopwatch(k, color = C.ink) { // k: 0..1 hand sweep
  const a = -90 + 360 * k;
  const x = 46 * Math.cos(a * Math.PI / 180), y = 46 * Math.sin(a * Math.PI / 180);
  return `<rect x="-14" y="-82" width="28" height="18" rx="5" fill="${color}"/>
    <circle r="62" fill="${C.bg2}" stroke="${color}" stroke-width="8"/>
    <path d="M 0 -62 A 62 62 0 ${k > 0.5 ? 1 : 0} 1 ${(62 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(62 * Math.sin(a * Math.PI / 180)).toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="10" opacity="${k > 0.01 ? 1 : 0}"/>
    <line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <circle r="8" fill="${color}"/>`;
}
function gyro(t, color = C.accent) { // 3 rings, gently turning
  const r = t * 40;
  return `<ellipse rx="54" ry="54" fill="none" stroke="${color}" stroke-width="6"/>
    <ellipse rx="54" ry="18" fill="none" stroke="${color}" stroke-width="6" transform="rotate(${r.toFixed(1)})"/>
    <ellipse rx="18" ry="54" fill="none" stroke="${color}" stroke-width="6" transform="rotate(${(r * 0.6).toFixed(1)})"/>
    <circle r="10" fill="${color}"/>`;
}
function axes(t, color = C.ink) { // accelerometer arrows
  const w = Math.sin(t * 3) * 6;
  const arr = (x2, y2) => `<line x1="0" y1="0" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
  return `<g transform="translate(${w.toFixed(1)} 0)">${arr(62, 0)}${arr(0, -62)}${arr(-40, 40)}
    <path d="M 62 -12 L 80 0 L 62 12 Z M -12 -62 L 0 -80 L 12 -62 Z M -52 36 L -54 56 L -34 52 Z" fill="${color}"/></g>`;
}
function bookmark(color = C.accent) { return `<path d="M -50 -70 H 50 V 74 L 0 36 L -50 74 Z" fill="${color}"/>`; }

// blue location dot with accuracy ring
function dot(t, k = 1, grey = false, ring = 46) {
  const col = grey ? C.muted : C.blue;
  const pulse = 1 + 0.12 * Math.sin(t * 5);
  return `<circle r="${(ring * pulse).toFixed(1)}" fill="${col}" opacity="${0.2 * k}"/>
    <circle r="20" fill="${C.ink}" opacity="${k}"/><circle r="14" fill="${col}" opacity="${k}"/>`;
}

// mini map for phone screens (172 x 300, centred)
function mapScreen(t, content = "") {
  let s = `<rect x="-86" y="-150" width="172" height="300" rx="20" fill="${FLOOR}"/>`;
  for (let x = -60; x <= 60; x += 60) s += `<rect x="${x - 6}" y="-150" width="12" height="300" fill="${C.line}"/>`;
  for (let y = -100; y <= 100; y += 100) s += `<rect x="-86" y="${y - 6}" width="172" height="12" fill="${C.line}"/>`;
  return s + content;
}

// building cross-section: roof at y0, floors inside
function building(x0, y0, w, h, floors = 2, roofCol = C.ink) {
  let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" fill="${C.bg2}" opacity="0.85"/>
    <rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" fill="none" stroke="${C.ink}" stroke-width="7"/>
    <rect x="${x0 - 16}" y="${y0 - 12}" width="${w + 32}" height="24" rx="10" fill="${roofCol}"/>`;
  for (let i = 1; i < floors; i++) {
    const y = y0 + (h * i) / floors;
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + w}" y2="${y}" stroke="${C.line}" stroke-width="8"/>`;
  }
  return s;
}

// one-way signal: dashed line from a to b, dashes flow toward b
function signal(ax, ay, bx, by, t, k = 1, color = SIG, o = 0.9) {
  const ex = lerp(ax, bx, k), ey = lerp(ay, by, k);
  return `<line x1="${ax}" y1="${ay}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${color}" stroke-width="6"
    stroke-dasharray="14 14" stroke-dashoffset="${(-t * 60).toFixed(1)}" opacity="${o}"/>`;
}

function packet(lines, w = 360, color = SIG) { // centred card
  const h = 30 + lines.length * 52;
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="${C.bg2}" stroke="${color}" stroke-width="5"/>`;
  lines.forEach(([txt, col, size], i) => { s += lbl(txt, 0, -h / 2 + 58 + i * 52, size || 34, col || C.ink, 1, "middle", 800); });
  return s;
}

const SATS4 = [{ x: 190, y: 640 }, { x: 410, y: 590 }, { x: 670, y: 590 }, { x: 890, y: 640 }];

function SCENE(t, T) {
  // ---------------- Hook: someone walks through a building; the dot follows ----------------
  if (t < T.start("twist")) {
    const ind = T.word("hook", "indoors");
    let svg = "";
    // satellites drifting above
    [{ x: 210, y: 600 }, { x: 540, y: 580 }, { x: 870, y: 600 }].forEach((s, i) => {
      svg += at(satIcon(C.ink), s.x + Math.sin(t * 0.7 + i) * 12, s.y, { s: 0.8, r: -12 + i * 12 });
    });
    svg += building(150, 690, 780, 360, 2);
    // dot walking along the lower floor
    const px = 260 + ((t * 120) % 560);
    svg += at(dot(t), px, 960);
    const q = appear(t, ind - 0.1, 0.35);
    svg += at(`<circle r="34" fill="${C.accent}"/>` + lbl("?", 0, 14, 44, C.bg, 1, "middle", 800), px + 52, 900, { s: q, o: q });
    return { top: headline(`How does your phone know where you are… ${hi("indoors?", C.blue)}`, 80), svg, glow: C.blue };
  }

  // ---------------- Twist: one-way, like lighthouses; your phone only listens ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist");
    const way = T.word("twist", "way"), light = T.word("twist", "lighthouses"), lis = T.word("twist", "listens");
    const inA = ease.out(prog(t, a, a + 0.4));
    const P = { x: 540, y: 965 };
    let svg = "";
    const sats = [{ x: 210, y: 620 }, { x: 540, y: 590 }, { x: 870, y: 620 }];
    sats.forEach((s, i) => {
      const sa = appear(t, a + i * 0.12, 0.35);
      svg += signal(s.x, s.y + 40, P.x, P.y - 130, t, ease.out(prog(t, a + 0.3 + i * 0.15, a + 1.1 + i * 0.15)), SIG, 0.8 * sa);
      svg += at(satIcon(C.ink), s.x, s.y, { s: 0.85 * sa, o: sa });
    });
    // lighthouse comparison
    const lA = appear(t, light - 0.25, 0.4);
    const lhOut = 1 - ease.out(prog(t, lis - 0.3, lis + 0.1));
    svg += at(lighthouse(t, C.ink, lA), 200, 930, { s: 0.9 * lA, o: lA * lhOut });
    // phone: receive only
    const phA = appear(t, a + 0.3, 0.4);
    const lisA = appear(t, lis - 0.15, 0.35);
    svg += at(phone({ content: mapScreen(t), glow: lisA > 0.5 ? SIG : null }), P.x, P.y, { s: 0.6 * phA, o: phA });
    svg += at(`<line x1="0" y1="40" x2="0" y2="-40" stroke="${C.muted}" stroke-width="8" stroke-linecap="round"/>
      <path d="M -16 -26 L 0 -46 L 16 -26" fill="none" stroke="${C.muted}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
      g(slash(46, prog(t, lis, lis + 0.3)), {}), 760, 930, { o: lisA, s: lisA });
    svg += lbl("sends nothing back", 760, 1040, 30, C.red, lisA, "middle", 800);
    svg += lbl("one way", 375, 790, 34, SIG, appear(t, way - 0.1, 0.3, ease.out), "middle", 800);
    const top = lisA > 0.5
      ? headline(`Your phone ${hi("only listens", SIG)}`, 84)
      : headline(`Satellites ${hi("don't track you", SIG)}`, 84);
    return { top, topO: inA, svg, glow: SIG };
  }

  // ---------------- Step 1: each satellite sends where it is + when it sent ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1");
    const where = T.word("s1", "where"), time = T.word("s1", "time");
    const S = { x: 240, y: 640 }, P = { x: 820, y: 980 };
    let svg = at(satIcon(C.ink, 1), S.x, S.y, { s: 1.05 });
    svg += signal(S.x + 40, S.y + 50, P.x - 60, P.y - 110, t, ease.out(prog(t, a + 0.2, a + 0.8)), SIG, 0.7);
    svg += at(phone({ content: mapScreen(t) }), P.x, P.y, { s: 0.6 });
    // packet travelling along the line
    const fly = ease.inOut(prog(t, where - 0.3, T.end("s1")));
    const pa = appear(t, where - 0.2, 0.35);
    const px = lerp(S.x + 140, P.x - 200, fly), py = lerp(S.y + 130, P.y - 170, fly);
    const tA = ease.out(prog(t, time - 0.15, time + 0.25));
    svg += at(packet([["my position: x, y, z", C.ink, 32], [tA > 0.05 ? "sent 12:00:00.000" : "…", SIG, 34]], 380), px, py, { s: lerp(0.8, 1, pa), o: pa });
    svg += lbl("example values", 540, 1095, 26, C.muted, tA * 0.9, "middle", 600);
    return { top: pill("STEP 1", SIG) + headline(`Each satellite sends ${hi("where", SIG)} + ${hi("when", SIG)}`, 76), svg, glow: SIG };
  }

  // ---------------- Step 2: delay -> distance ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2");
    const late = T.word("s2", "late"), arr = T.word("s2", "arrives"), del = T.word("s2", "delay"), dist = T.word("s2", "distance");
    const S = { x: 200, y: 640 }, P = { x: 935, y: 985 };
    let svg = at(satIcon(C.ink), S.x, S.y, { s: 0.95 });
    svg += at(phone({ content: mapScreen(t) }), P.x, P.y, { s: 0.6 });
    const sw = ease.inOut(prog(t, late - 0.2, arr + 0.3));
    svg += at(stopwatch(sw * 0.7), 680, 612, { s: 0.85, o: appear(t, a, 0.3, ease.out) });
    const arrA = appear(t, arr - 0.1, 0.3, ease.out);
    svg += lbl("sent 12:00:00.000", 680, 718, 34, C.muted, appear(t, a + 0.1, 0.3, ease.out), "middle", 800);
    svg += lbl("arrived 12:00:00.070", 680, 764, 34, C.ink, arrA, "middle", 800);
    const dA = appear(t, del - 0.1, 0.35);
    svg += at(`<rect x="-160" y="-38" width="320" height="76" rx="38" fill="${C.accent}"/>` + lbl("delay 0.070 s", 0, 13, 36, C.bg, 1, "middle", 800), 680, 828, { s: dA, o: dA });
    // distance ruler satellite -> phone
    const rk = ease.out(prog(t, dist - 0.25, dist + 0.35));
    const x1 = S.x + 10, y1 = S.y + 75, x2 = P.x - 85, y2 = P.y + 95;
    svg += `<line x1="${x1}" y1="${y1}" x2="${lerp(x1, x2, rk).toFixed(1)}" y2="${lerp(y1, y2, rk).toFixed(1)}" stroke="${C.green}" stroke-width="8" stroke-linecap="round" opacity="${rk > 0 ? 1 : 0}"/>`;
    svg += lbl("distance", 300, 880, 38, C.green, rk, "middle", 800);
    svg += lbl("example values", 640, 1095, 26, C.muted, arrA * 0.9, "middle", 600);
    return { top: pill("STEP 2", C.accent) + headline(`Delay → ${hi("distance", C.green)}`, 84), svg, glow: C.accent };
  }

  // ---------------- Step 3: four satellites -> position + time ----------------
  if (t < T.start("s4")) {
    const a = T.start("s3");
    const four = T.word("s3", "four"), where = T.word("s3", "where"), time = T.word("s3", "time");
    const P = { x: 540, y: 1000 };
    let circ = "";
    SATS4.forEach((s, i) => {
      const sa = appear(t, four - 0.5 + i * 0.12, 0.35);
      const R = Math.hypot(P.x - s.x, P.y - s.y);
      const rk = ease.out(prog(t, four - 0.3 + i * 0.15, four + 0.5 + i * 0.15));
      circ += `<circle cx="${s.x}" cy="${s.y}" r="${(R * rk).toFixed(1)}" fill="none" stroke="${SIG}" stroke-width="5" opacity="${0.75 * sa}"/>`;
    });
    let svg = `<defs><clipPath id="c3"><rect x="70" y="545" width="940" height="550" rx="24"/></clipPath></defs><g clip-path="url(#c3)">${circ}</g>`;
    SATS4.forEach((s, i) => { const sa = appear(t, four - 0.5 + i * 0.12, 0.35); svg += at(satIcon(C.ink), s.x, s.y, { s: 0.65 * sa, o: sa }); });
    const wA = appear(t, where - 0.1, 0.4);
    svg += at(dot(t, wA), P.x, P.y, { s: lerp(0.6, 1, wA) });
    svg += at(okBadge(prog(t, where, where + 0.35), 24), P.x + 46, P.y - 40, { o: wA });
    const cA = appear(t, time - 0.15, 0.35);
    svg += at(`<rect x="-120" y="-34" width="240" height="68" rx="34" fill="${C.bg2}" stroke="${SIG}" stroke-width="4"/>` + lbl("+ the time", 0, 12, 32, C.ink, 1, "middle", 800), P.x + 230, P.y + 40, { s: cA, o: cA });
    const nA = appear(t, four - 0.15, 0.35);
    svg += at(`<circle r="40" fill="${SIG}"/>` + lbl("4", 0, 15, 46, C.bg, 1, "middle", 800), 120, 1040, { s: nA, o: nA });
    return { top: pill("STEP 3", C.green) + headline(`4 satellites → ${hi("you", C.blue)} + the time`, 80), svg, glow: SIG };
  }

  // ---------------- Indoors: walls and roofs block the satellites ----------------
  if (t < T.start("s5")) {
    const a = T.start("s4");
    const walls = T.word("s4", "walls"), blk = T.word("s4", "block");
    const roofY = 760;
    let svg = "";
    const sats = [{ x: 210, y: 600 }, { x: 540, y: 580 }, { x: 870, y: 600 }];
    const bA = ease.out(prog(t, walls - 0.3, walls + 0.2));
    const hitK = ease.out(prog(t, blk - 0.35, blk + 0.15));
    sats.forEach((s, i) => {
      svg += at(satIcon(C.ink), s.x, s.y, { s: 0.75 });
      const ty = lerp(s.y + 40, roofY - 14, hitK);
      svg += `<line x1="${s.x}" y1="${s.y + 40}" x2="${s.x}" y2="${ty.toFixed(1)}" stroke="${SIG}" stroke-width="6" stroke-dasharray="14 14" stroke-dashoffset="${(-t * 60).toFixed(1)}" opacity="0.85"/>`;
      if (hitK > 0.95) svg += at(cross(C.red), s.x, roofY - 44, { s: 0.9 * appear(t, blk + 0.1 + i * 0.08, 0.25) });
    });
    svg += at(building(150, roofY, 780, 300, 2, hitK > 0.95 ? C.red : C.ink), 0, lerp(80, 0, bA), { o: bA });
    const grey = ease.out(prog(t, blk, blk + 0.4));
    svg += at(dot(t, lerp(1, 0.7, grey), grey > 0.5), 540, 980);
    svg += lbl("searching…", 540, 1050, 30, C.muted, grey, "middle", 700);
    return { top: headline(`Walls and roofs ${hi("block", C.red)} them`, 84), topO: ease.out(prog(t, a, a + 0.3)), svg, glow: C.red };
  }

  // ---------------- Plan B: nearby Wi-Fi and cell towers, already mapped ----------------
  if (t < T.start("pay")) {
    const a = T.start("s5");
    const near = T.word("s5", "nearby"), wifi = T.word("s5", "wi-fi"), cell = T.word("s5", "cell"), mapped = T.word("s5", "mapped");
    let svg = building(110, 640, 690, 400, 1);
    const routers = [{ x: 230, y: 760 }, { x: 680, y: 760 }, { x: 450, y: 960 }];
    const P = { x: 420, y: 860 };
    routers.forEach((r, i) => {
      const ra = appear(t, Math.min(near, wifi - 0.3) + i * 0.12, 0.35);
      svg += at(rings(t + i * 0.3, 1.4, C.green, 20, 120, 2), r.x, r.y - 10, { o: ra });
      svg += at(wifiIcon(C.green, 8), r.x, r.y - 20, { s: 0.65 * ra, o: ra });
      const mk = appear(t, mapped - 0.2 + i * 0.1, 0.3, ease.out);
      svg += at(`<path d="M 0 0 C -18 -20 -18 -44 0 -48 C 18 -44 18 -20 0 0 Z" fill="${C.accent}"/><circle cx="0" cy="-30" r="7" fill="${C.bg}"/>`, r.x + 46, r.y - 26, { s: mk, o: mk });
      const lk = ease.out(prog(t, mapped + 0.1, mapped + 0.6));
      svg += `<line x1="${P.x}" y1="${P.y}" x2="${lerp(P.x, r.x, lk).toFixed(1)}" y2="${lerp(P.y, r.y - 10, lk).toFixed(1)}" stroke="${C.green}" stroke-width="4" stroke-dasharray="8 10" opacity="${lk * 0.8}"/>`;
    });
    const cA = appear(t, cell - 0.2, 0.4);
    const lit = cA > 0.9 ? 0.6 + 0.4 * Math.sin(t * 4) : 0;
    svg += at(cellTower(C.ink, lit), 905, 960, { s: cA, o: cA });
    svg += lbl("cell tower", 905, 1080, 28, C.muted, cA, "middle", 700);
    const back = ease.out(prog(t, mapped + 0.1, mapped + 0.6));
    svg += at(dot(t, lerp(0.5, 1, back), back < 0.5), P.x, P.y);
    svg += lbl("locations already mapped", 455, 1088, 30, C.accent, appear(t, mapped - 0.1, 0.3, ease.out), "middle", 800);
    return { top: headline(`Plan B: ${hi("Wi-Fi", C.green)} + ${hi("cell towers", C.green)}`, 80), topO: ease.out(prog(t, a, a + 0.3)), svg, glow: C.green };
  }

  // ---------------- Payoff: some phones also mix in motion sensors ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const mot = T.word("pay", "motion");
    let svg = building(110, 640, 860, 430, 1);
    // footstep path with the dot following
    const k = prog(t, a, T.end("pay") + 0.3);
    const pts = [[230, 980], [380, 920], [520, 960], [680, 880], [840, 930]];
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    pts.slice(1).forEach(p => { d += ` L ${p[0]} ${p[1]}`; });
    svg += `<path d="${d}" fill="none" stroke="${C.muted}" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round" opacity="0.7"/>`;
    const seg = Math.min(3, Math.floor(k * 4)), f = k * 4 - seg;
    const px = lerp(pts[seg][0], pts[seg + 1][0], f), py = lerp(pts[seg][1], pts[seg + 1][1], f);
    svg += at(dot(t), px, py);
    const sA = appear(t, mot - 0.2, 0.4);
    svg += at(gyro(t), 330, 760, { s: 0.8 * sA, o: sA }) + lbl("gyroscope", 330, 850, 28, C.accent, sA, "middle", 800);
    svg += at(axes(t), 760, 770, { s: 0.85 * sA, o: sA }) + lbl("accelerometer", 760, 850, 28, C.ink, sA, "middle", 800);
    return { top: headline(`Some phones add ${hi("motion sensors", C.accent)}`, 82), topO: ease.out(prog(t, a, a + 0.3)), svg, glow: C.accent };
  }

  // ---------------- CTA: save this for the next time your map spins ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  const spin = (t - a) * 220;
  let svg = at(bookmark(C.accent), 360, 830, { s: lerp(0.6, 1.25, k), o: k });
  const screen = mapScreen(t, `<g transform="rotate(${spin.toFixed(1)})"><path d="M 0 0 L -34 -80 A 86 86 0 0 1 34 -80 Z" fill="${C.blue}" opacity="0.35"/></g>` + dot(t, 1, false, 30));
  svg += at(phone({ content: screen }), 730, 860, { s: 0.6 * k, o: k });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Save this for the next time your map ${hi("spins", C.accent)}`, 84),
    topO: k, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = "";
  [{ x: 200, y: 720 }, { x: 540, y: 690 }, { x: 880, y: 720 }].forEach((s, i) => {
    svg += at(satIcon(C.ink), s.x, s.y, { s: 0.55, r: -12 + i * 12 });
    svg += `<line x1="${s.x}" y1="${s.y + 40}" x2="${s.x}" y2="${808}" stroke="${SIG}" stroke-width="6" stroke-dasharray="14 14" opacity="0.85"/>`;
    svg += at(cross(C.red), s.x, 790, { s: 0.8 });
  });
  svg += building(150, 840, 780, 340, 1, C.red);
  [{ x: 290, y: 980 }, { x: 790, y: 980 }].forEach(r => {
    svg += at(rings(0.6, 1.4, C.green, 20, 120, 2), r.x, r.y - 10) + at(wifiIcon(C.green, 8), r.x, r.y - 20, { s: 0.65 });
  });
  svg += at(dot(0.3, 1, false, 60), 540, 1060, { s: 1.3 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #16", C.accent) + headline(`How does your phone know where you are ${hi("indoors?", C.blue)}`, 92),
    svg, glow: C.blue,
  };
}
