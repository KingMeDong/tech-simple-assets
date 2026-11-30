// Reel 015 — How wireless charging works without touching.
// SCENE(t, T) returns {top, svg, html, glow, noCaptions, topO} for time t.
// Side view (x-ray): a charging pad at the bottom, a phone lying above it.
// Colours: pad current = accent (orange), magnetic field = blue, phone current/battery = green.

const CUR = C.accent, FIELD = C.blue, PHONE = C.green;
const TAU = Math.PI * 2;
const PERIOD = 1.6;                       // visual period of the alternating current (not to scale)
const OM = TAU / PERIOD;
const PH0 = 1.0;                          // phase at t = 0: the field is already strong in the first frame
const fieldVal = t => Math.sin(OM * t + PH0);   // field strength and direction (+ = up through the middle)
const fieldRate = t => Math.cos(OM * t + PH0);  // how fast it changes -> what the phone coil "feels"

const label = (x, y, txt, color, size = 34, anchor = "start", o = 1) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" class="svgt" style="font-size:${size}px;font-weight:800" fill="${color}" opacity="${clamp(o)}">${txt}</text>`;
const okBadge = (k, r = 34) => badge(check(C.bg, k), C.green, r);
// label on a dark plate, for busy spots
function tag(x, y, txt, color, size = 30, o = 1, anchor = "middle") {
  if (o <= 0) return "";
  const w = txt.length * size * 0.56 + 28, h = size + 18;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return `<g opacity="${clamp(o)}"><rect x="${x0}" y="${y - size * 0.82 - 9}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.bg}" opacity="0.88"/>` +
    label(x0 + w / 2, y, txt, color, size, "middle") + `</g>`;
}

// ---------- geometry ----------
const CX = 540;
const PAD_Y = 960;          // pad slab centre
const PHONE_Y = 715;        // phone slab centre (resting position)
const COIL = [-140, -108, -76, -44, 44, 76, 108, 140];   // wire turns, seen in cross-section

// ---------- magnetic field lines ----------
// Each line runs up through the middle of both coils, arcs out over the phone,
// comes down outside and returns under the pad.
function loopPath(s, i) {
  const { xi, xo, yt, yb, ym, ht, hb } = loopGeom(s, i);
  return `M ${xi} ${yb} L ${xi} ${yt} C ${xi} ${yt - ht} ${xo} ${yt - ht} ${xo} ${ym} C ${xo} ${yb + hb} ${xi} ${yb + hb} ${xi} ${yb}`;
}
function loopGeom(s, i) {
  return { xi: CX + s * (8 + 13 * i), xo: CX + s * (300 + 50 * i), yt: 698 - 20 * i, yb: 985 + 10 * i, ym: 840, ht: 100 + 30 * i, hb: 70 + 20 * i };
}
const bez = (p0, p1, p2, p3, u) => {
  const m = 1 - u;
  return [m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0],
          m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1]];
};
// point on a field line, u in [0,1): up the middle, out over the top, back under the pad
function loopPoint(s, i, u) {
  const q = loopGeom(s, i);
  u = ((u % 1) + 1) % 1;
  if (u < 0.25) { const k = u / 0.25; return [q.xi, lerp(q.yb, q.yt, k)]; }
  if (u < 0.62) { const k = (u - 0.25) / 0.37; return bez([q.xi, q.yt], [q.xi, q.yt - q.ht], [q.xo, q.yt - q.ht], [q.xo, q.ym], k); }
  const k = (u - 0.62) / 0.38; return bez([q.xo, q.ym], [q.xo, q.yb + q.hb], [q.xi, q.yb + q.hb], [q.xi, q.yb], k);
}
function fieldLines(t, alpha = 1, strength = 1) {
  if (alpha <= 0 || strength <= 0) return "";
  const v = fieldVal(t);
  const o = alpha * strength * (0.25 + 0.75 * Math.abs(v));
  const travel = -0.09 * Math.cos(OM * t + PH0);      // chevrons run up the middle while v > 0, down while v < 0
  const dir = v >= 0 ? 1 : -1;
  let s = "";
  for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
    const oi = clamp(o * (1 - i * 0.12));
    const lo = clamp(alpha * strength * 0.5 * (1 - i * 0.12));   // lines stay steady; chevrons + arrow show the flip
    s += `<path d="${loopPath(side, i)}" fill="none" stroke="${FIELD}" stroke-width="${5 - i * 0.5}" stroke-linecap="round" opacity="${lo.toFixed(3)}"/>`;
    for (const u0 of [0.12, 0.45, 0.78]) {
      const u = u0 + travel + i * 0.05;
      const [x, y] = loopPoint(side, i, u), [x2, y2] = loopPoint(side, i, u + 0.01 * dir);
      const ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
      s += `<path d="M -9 -11 L 5 0 L -9 11" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})" fill="none" stroke="${FIELD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${oi.toFixed(3)}"/>`;
    }
  }
  return s;
}
// big arrow in the gap: which way the field points right now
function fieldArrow(t, alpha = 1) {
  const v = fieldVal(t) * alpha;
  if (Math.abs(v) < 0.04) return "";
  const len = 120 * Math.abs(v), dir = Math.sign(v);
  const y0 = 840 + dir * len / 2, y1 = 840 - dir * len / 2;
  return `<line x1="${CX}" y1="${y0}" x2="${CX}" y2="${y1 + dir * 18}" stroke="${FIELD}" stroke-width="14" stroke-linecap="round" opacity="${clamp(alpha)}"/>
    <path d="M ${CX - 26} ${y1 + dir * 26} L ${CX} ${y1} L ${CX + 26} ${y1 + dir * 26}" fill="none" stroke="${FIELD}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="${clamp(alpha)}"/>`;
}

// ---------- the pad ----------
function pad(t, o = {}) {
  const on = o.on ?? 1, hl = o.hl || 0;
  const v = fieldVal(t);
  let s = "";
  // power cable on the left; dots slide back and forth = alternating current
  s += `<path d="M 260 ${PAD_Y} H 120 Q 96 ${PAD_Y} 96 ${PAD_Y + 24} V 1060" fill="none" stroke="${C.muted}" stroke-width="10" stroke-linecap="round"/>`;
  if (on > 0) {
    const shift = 18 * Math.cos(OM * t + PH0);
    for (let k = 0; k < 4; k++) {
      const p = 30 + k * 52 + shift;            // position along the cable, 0..230
      const [x, y] = p < 140 ? [250 - p, PAD_Y] : [96, PAD_Y + 24 + (p - 140)];
      s += `<circle cx="${x}" cy="${y}" r="7" fill="${CUR}" opacity="${clamp(on)}"/>`;
    }
  }
  s += `<rect x="250" y="${PAD_Y - 32}" width="580" height="64" rx="32" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>`;
  if (hl > 0) s += `<rect x="${CX - 166}" y="${PAD_Y - 22}" width="332" height="44" rx="22" fill="none" stroke="${CUR}" stroke-width="5" stroke-dasharray="10 8" opacity="${clamp(hl)}"/>`;
  for (const dx of COIL) {
    const glow = on * (0.35 + 0.65 * Math.abs(v));
    s += `<circle cx="${CX + dx}" cy="${PAD_Y}" r="11" fill="${on > 0.02 ? CUR : C.line}" opacity="${on > 0.02 ? clamp(glow) : 1}"/>`;
  }
  s += label(250, PAD_Y + 70, "charging pad", C.muted, 28, "start", o.labO ?? 1);
  return s;
}

// ---------- the phone (side view, x-ray) ----------
function phoneSide(t, o = {}) {
  const x = CX + (o.dx || 0), y = PHONE_Y - (o.lift || 0);
  const link = o.link ?? 1, batt = o.batt ?? 0.6, hl = o.hl || 0, alpha = o.alpha ?? 1;
  const ind = link * Math.abs(fieldRate(t)) * (o.fieldOn ?? 1);   // induced current: strongest while the field changes fastest
  let s = `<rect x="${x - 230}" y="${y - 36}" width="460" height="72" rx="24" fill="${C.bg2}" stroke="${C.ink}" stroke-width="7"/>`;
  // battery bar
  s += `<rect x="${x - 190}" y="${y - 24}" width="290" height="22" rx="11" fill="${C.line}"/>
    <rect x="${x - 190}" y="${y - 24}" width="${Math.max(22, 290 * clamp(batt))}" height="22" rx="11" fill="${PHONE}"/>
    <rect x="${x + 102}" y="${y - 18}" width="8" height="10" rx="3" fill="${C.line}"/>`;
  if (hl > 0) s += `<rect x="${x - 162}" y="${y + 4}" width="324" height="34" rx="17" fill="none" stroke="${PHONE}" stroke-width="5" stroke-dasharray="10 8" opacity="${clamp(hl)}"/>`;
  for (const dx of COIL) s += `<circle cx="${x + dx}" cy="${y + 21}" r="9" fill="${ind > 0.03 ? PHONE : C.line}" opacity="${ind > 0.03 ? clamp(0.3 + 0.7 * ind) : 1}"/>`;
  s += label(x - 230, y - 56, "phone", C.muted, 28, "start", o.labO ?? 1);
  if (o.battLab) s += label(x + 120, y - 56, `${Math.round(100 * clamp(batt))}%`, PHONE, 30, "start", o.battLab);
  return g(s, { o: alpha });
}

// a coil, seen from above: wire wound in circles (twist inset)
function coilTop(x, y, color, k = 1) {
  let d = "";
  const turns = 4.2 * clamp(k), n = Math.max(2, Math.round(160 * clamp(k)));
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * turns * TAU, r = 10 + (i / n) * turns * 11;
    d += `${i ? "L" : "M"} ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)} `;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
}

// the opening state; also the loop's last frames (tv < 0)
function hookFrame(tv) {
  return fieldLines(tv) + fieldArrow(tv) + pad(tv) + phoneSide(tv);
}

const QTOP = () => headline(`How does wireless charging work ${hi("without touching?")}`, 86);

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), s4 = T.start("s4"), pay = T.start("pay");

  // ---------------- Hook ----------------
  if (t < tw) return { top: QTOP(), svg: hookFrame(t), glow: FIELD };

  // ---------------- Twist: two coils + an invisible field ----------------
  if (t < s1) {
    const coils = T.word("twist", "coils"), mag = T.word("twist", "magnetic");
    const hl = appear(t, coils - 0.15, 0.35, ease.out);
    const fb = 1 + 0.5 * ease.out(prog(t, mag - 0.1, mag + 0.4));
    let svg = fieldLines(t, Math.min(1, 0.55 + 0.45 * (fb - 1) * 2)) + fieldArrow(t, 0.6 + 0.4 * (fb - 1) * 2);
    svg += pad(t, { hl }) + phoneSide(t, { hl });
    svg += tag(295, PHONE_Y + 12, "coil", PHONE, 30, hl, "end") + tag(845, PAD_Y + 12, "coil", CUR, 30, hl, "start");
    // inset: a coil is wire wound in circles
    const ins = appear(t, coils - 0.1, 0.4);
    if (ins > 0) svg += g(`<circle r="78" fill="${C.bg}" stroke="${C.line}" stroke-width="4"/>` + coilTop(0, 0, CUR, prog(t, coils, coils + 0.9)), { x: 880, y: 585, s: ins }) +
      tag(785, 596, "a coil = wound wire", C.ink, 26, ins, "end");
    return { top: headline(`Still wire: ${hi("two coils", CUR)} + a ${hi("magnetic field", FIELD)}`, 80), svg, glow: FIELD };
  }

  // ---------------- Step 1: alternating current -> flipping field ----------------
  if (t < s2) {
    const alt = T.word("s1", "alternating"), mag = T.word("s1", "magnetic"), flp = T.word("s1", "flipping");
    const on = ease.out(prog(t, alt - 0.3, alt + 0.3));
    const fa = ease.out(prog(t, mag - 0.2, mag + 0.5));
    const ph = 1 - ease.out(prog(t, s1, s1 + 0.4));        // phone fades out for this step
    let svg = fieldLines(t, fa) + fieldArrow(t, ease.out(prog(t, flp - 0.3, flp + 0.2)));
    svg += pad(t, { on: Math.max(on, 0.0) }) + phoneSide(t, { alpha: ph });
    svg += label(120, PAD_Y - 52, "alternating current", CUR, 30, "start", on);
    const fl = appear(t, flp - 0.2, 0.35, ease.out);
    if (fl > 0) svg += label(CX + 90, 800, fieldVal(t) >= 0 ? "field: up" : "field: down", FIELD, 34, "start", fl);
    return { top: pill("STEP 1", C.blue) + headline(`Current flips, so ${hi("the field flips", FIELD)}`, 80), topO: appear(t, s1, 0.3, ease.out), svg, glow: CUR };
  }

  // ---------------- Step 2: the phone's coil picks it up ----------------
  if (t < s3) {
    const sec = T.word("s2", "second"), cur = T.word("s2", "current"), con = T.word("s2", "contact");
    const drop = ease.out(prog(t, sec - 0.3, sec + 0.5));
    const link = ease.out(prog(t, cur - 0.4, cur + 0.2));
    let svg = fieldLines(t) + fieldArrow(t, 0.8) + pad(t);
    svg += phoneSide(t, { lift: lerp(260, 0, drop), alpha: drop, link, hl: appear(t, sec - 0.1, 0.3, ease.out) * (1 - prog(t, cur, cur + 0.6)) });
    if (link > 0) svg += tag(785, PHONE_Y + 12, "current", PHONE, 30, link, "start");
    const nc = appear(t, con - 0.25, 0.35, ease.out);
    if (nc > 0) svg += g(`<line x1="0" y1="${PHONE_Y + 44}" x2="0" y2="${PAD_Y - 40}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="8 8"/>
      <path d="M -14 ${PHONE_Y + 60} L 0 ${PHONE_Y + 44} L 14 ${PHONE_Y + 60} M -14 ${PAD_Y - 56} L 0 ${PAD_Y - 40} L 14 ${PAD_Y - 56}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
      label(22, 850, "no contact", C.ink, 32, "start"), { x: 300, o: nc });
    return { top: pill("STEP 2", C.green) + headline(`The field makes ${hi("current in your phone", PHONE)}`, 80), topO: appear(t, s2, 0.3, ease.out), svg, glow: PHONE };
  }

  // ---------------- Step 3: charge, then switch off ----------------
  if (t < s4) {
    const bat = T.word("s3", "battery"), sig = T.word("s3", "signals"), full = T.word("s3", "full");
    const batt = lerp(0.35, 1, ease.inOut(prog(t, bat - 0.4, full - 0.3)));
    const off = ease.out(prog(t, full - 0.1, full + 0.6));
    const on = 1 - off;
    let svg = fieldLines(t, 1, on) + fieldArrow(t, on) + pad(t, { on }) + phoneSide(t, { batt, battLab: 1, fieldOn: on });
    // the phone talks back: little waves from the phone down to the pad
    const sa = appear(t, sig - 0.2, 0.3, ease.out) * (1 - off * 0.6);
    if (sa > 0) {
      let w = "";
      for (let i = 0; i < 3; i++) {
        const k = ((t - sig) * 1.4 + i / 3) % 1;
        const yy = lerp(PHONE_Y + 50, PAD_Y - 40, (k + 1) % 1);
        w += `<path d="M ${300} ${yy} Q ${340} ${yy + 16} ${380} ${yy}" fill="none" stroke="${PHONE}" stroke-width="6" stroke-linecap="round" opacity="${0.9 * (1 - ((k + 1) % 1))}"/>`;
      }
      svg += g(w, { o: sa }) + tag(CX, 612, off > 0.5 ? "battery full: pad switches off" : "phone signals the pad", PHONE, 30, sa);
    }
    if (off > 0.6) svg += g(okBadge(prog(t, full + 0.5, full + 0.8)), { x: 860, y: PHONE_Y - 66, s: appear(t, full + 0.5) });
    return { top: pill("STEP 3", C.accent) + headline(`Charge it, then ${hi("switch off", PHONE)}`, 80), topO: appear(t, s3, 0.3, ease.out), svg, glow: PHONE };
  }

  // ---------------- Position matters ----------------
  if (t < pay) {
    const offc = T.word("s4", "off"), far = T.word("s4", "farther"), mag = T.word("s4", "magnets"), snap = T.word("s4", "snap");
    const back = ease.back(prog(t, snap - 0.1, snap + 0.45));
    const dx = lerp(0, 200, ease.inOut(prog(t, offc - 0.3, offc + 0.5))) * (1 - back);
    const lift = lerp(0, 110, ease.inOut(prog(t, far - 0.2, far + 0.5))) * (1 - back);
    const link = clamp(1 - Math.abs(dx) / 220) * clamp(1 - lift / 190);
    const on = ease.out(prog(t, s4, s4 + 0.5));
    let svg = fieldLines(t, on) + fieldArrow(t, on) + pad(t, { on }) + phoneSide(t, { dx, lift, link, fieldOn: on });
    const weak = clamp((1 - link) * 1.6) * (1 - back);
    if (weak > 0.05) svg += tag(Math.min(CX + dx, 640), PHONE_Y - lift + 104, "less field reaches the coil", C.accent, 30, weak);
    const mg = appear(t, mag - 0.2, 0.35);
    if (mg > 0) {
      const ring = (x, y) => g(`<rect x="-34" y="-9" width="32" height="18" rx="5" fill="${C.red}"/><rect x="2" y="-9" width="32" height="18" rx="5" fill="${C.blue}"/>`, { x, y, s: mg });
      svg += ring(CX - 190, PAD_Y - 38) + ring(CX + 190, PAD_Y - 38);
      svg += ring(CX + dx - 190, PHONE_Y - lift + 44) + ring(CX + dx + 190, PHONE_Y - lift + 44);
      svg += tag(CX, 1088, "magnets line it up", C.ink, 30, appear(t, mag - 0.1, 0.3, ease.out) * (1 - prog(t, snap + 0.8, snap + 1.2)));
    }
    if (back > 0.9) svg += g(okBadge(prog(t, snap + 0.45, snap + 0.75)), { x: 860, y: PHONE_Y - 66, s: appear(t, snap + 0.45) });
    return { top: headline(`Why ${hi("position", C.accent)} matters`, 84), topO: appear(t, s4, 0.3, ease.out), svg, glow: FIELD };
  }

  // ---------------- Payoff ----------------
  if (t < T.narrationEnd) {
    const a = ease.out(prog(t, pay, pay + 0.4));
    return { top: headline(`No contact. Just ${hi("two coils", CUR)} and a ${hi("flipping field", FIELD)}`, 80), topO: a, svg: hookFrame(t), glow: FIELD };
  }

  // ---------------- Loop back to the first frame ----------------
  const tv = t - T.total;                        // continues smoothly into t = 0
  return { noCaptions: true, top: QTOP(), topO: ease.out(prog(t, T.narrationEnd, T.narrationEnd + 0.5)), svg: hookFrame(tv), glow: FIELD };
}

function COVER(T) {
  const tc = 0.35;   // a moment where the field is strong
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #15", C.accent) + headline(`How does ${hi("wireless charging")} work?`, 104),
    svg: g(fieldLines(tc) + fieldArrow(tc) + pad(tc, { labO: 0 }) + phoneSide(tc, { labO: 0 }), { y: 190 }),
    glow: FIELD,
  };
}
