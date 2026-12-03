// Reel 020 — How does fast charging know how much power to send?
// Idea: charger and phone "chat" over the cable's signal (CC) wire before the power line steps up.
// USB Power Delivery spec R3.3 (USB-IF): Default Contract at 5 V on attach; the Source advertises its
// Source Capabilities (e.g. 5/9/15/20 V); the Sink requests one; the Source accepts and then supplies it.
// A Source offering more than 3 A must first discover the cable (e-marker) and limit its offer to it.
// Generic charger brick, phone and cable in our own palette; no logos, no brand names on screen.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 26) => badge(g(check(C.bg, k), { s: r / 34 }), C.blue, r);
const noBadge = (r = 26) => badge(g(cross(C.bg), { s: r / 34 }), C.red, r);
const SIG = C.blue, PWR = C.accent;

// ---------- layout ----------
const BRICK = [200, 900], PHONE = [880, 880];
const CAB = { p0: [282, 950], p1: [450, 960], p2: [880, 1100], p3: [880, 1024] };
const bez = (p0, p1, p2, p3, u) => {
  const v = 1 - u;
  return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0],
          v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]];
};
const cabPt = (u, plug = 0) => bez(CAB.p0, CAB.p1, [CAB.p2[0], CAB.p2[1] + plug], [CAB.p3[0], CAB.p3[1] + plug], u);
const cabD = (dx, dy, plug = 0) =>
  `M ${CAB.p0[0] + dx} ${CAB.p0[1] + dy} C ${CAB.p1[0] + dx} ${CAB.p1[1] + dy} ${CAB.p2[0] + dx} ${CAB.p2[1] + dy + plug} ${CAB.p3[0] + dx} ${CAB.p3[1] + dy + plug}`;

// ---------- devices ----------
function bolt(color, s = 1) {
  return g(`<path d="M 8 -40 L -22 6 L -2 6 L -10 40 L 22 -8 L 2 -8 Z" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`, { s });
}
function brick(o = {}) { // centred, 160 x 200; port on the right edge at (+82, +50)
  const lit = o.lit ?? 0;
  return `<rect x="-112" y="-52" width="34" height="16" rx="4" fill="${C.muted}"/><rect x="-112" y="22" width="34" height="16" rx="4" fill="${C.muted}"/>
    <rect x="-80" y="-100" width="160" height="200" rx="30" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>
    ${g(bolt(lit > 0 ? PWR : C.muted), { y: -18, s: 0.9, o: 0.55 + 0.45 * lit })}
    <rect x="66" y="38" width="16" height="26" rx="5" fill="${C.bg}" stroke="${C.ink}" stroke-width="4"/>`;
}
function battery(level, color) { // centred, 76 x 140
  const h = 118 * clamp(level);
  return `<rect x="-38" y="-62" width="76" height="132" rx="14" fill="none" stroke="${C.ink}" stroke-width="7"/>
    <rect x="-16" y="-76" width="32" height="12" rx="4" fill="${C.ink}"/>
    <rect x="-29" y="${61 - h}" width="58" height="${h}" rx="7" fill="${color}"/>
    ${g(bolt(C.ink), { y: 2, s: 0.75, o: 0.9 })}`;
}
function phoneDev(level, color) {
  return g(phone({ content: battery(level, color) }), { s: 0.7 });
}
// the cable with its two wires we care about: power (VBUS) and signal (CC)
function cable({ pwr = 0, sig = 0, plug = 0, dim = 1 } = {}) {
  const pc = pwr > 0 ? PWR : C.muted;
  return `<g opacity="${dim}">
    <path d="${cabD(0, 0, plug)}" fill="none" stroke="${C.line}" stroke-width="40" stroke-linecap="round"/>
    <path d="${cabD(0, 0, plug)}" fill="none" stroke="${C.bg2}" stroke-width="30" stroke-linecap="round"/>
    <path d="${cabD(-6, -6, plug)}" fill="none" stroke="${pc}" stroke-width="7" opacity="${0.35 + 0.65 * clamp(pwr)}" stroke-linecap="round"/>
    ${pwr > 0.5 ? `<path d="${cabD(-6, -6, plug)}" fill="none" stroke="${PWR}" stroke-width="18" opacity="${0.18 * pwr}" stroke-linecap="round"/>` : ""}
    <path d="${cabD(6, 7, plug)}" fill="none" stroke="${SIG}" stroke-width="5" opacity="${0.3 + 0.7 * clamp(sig)}" stroke-linecap="round"/>
    <rect x="${CAB.p3[0] - 22}" y="${CAB.p3[1] + plug - 4}" width="44" height="58" rx="12" fill="${C.ink}"/>
    <rect x="${CAB.p0[0] - 4}" y="${CAB.p0[1] - 22}" width="56" height="44" rx="12" fill="${C.ink}"/>
  </g>`;
}
// message packets on the signal wire: dir +1 charger -> phone, -1 phone -> charger
function packets(t, t0, t1, dir = 1, n = 3) {
  if (t < t0 || t > t1) return "";
  let s = "";
  const fade = Math.min(prog(t, t0, t0 + 0.15), 1 - prog(t, t1 - 0.15, t1));
  for (let i = 0; i < n; i++) {
    const k = ((t - t0) * 1.3 + i / n) % 1;
    const [x, y] = cabPt(dir > 0 ? k : 1 - k);
    s += `<circle cx="${x + 6}" cy="${y + 7}" r="20" fill="${SIG}" opacity="${0.25 * fade}"/><circle cx="${x + 6}" cy="${y + 7}" r="10" fill="${SIG}" opacity="${fade}"/>`;
  }
  return s;
}
function bubble(x, y, w, h, tail, color, inner, o = 1, s = 1) { // tail: [x, y] absolute, pointing down
  const tx = clamp(tail[0], x + 40, x + w - 40);
  const body = `<path d="M ${tx - 22} ${y + h - 2} L ${tail[0]} ${tail[1]} L ${tx + 22} ${y + h - 2} Z" fill="${C.bg2}" stroke="${color}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${C.bg2}" stroke="${color}" stroke-width="5"/>
    <rect x="${tx - 19}" y="${y + h - 8}" width="38" height="10" fill="${C.bg2}"/>${inner}`;
  const cx = x + w / 2, cy = y + h / 2;
  return `<g opacity="${clamp(o)}" transform="translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})">${body}</g>`;
}
function dots(t, x, y, color) { // typing indicator
  let s = "";
  for (let i = 0; i < 3; i++) s += `<circle cx="${x + (i - 1) * 34}" cy="${y - 8 * Math.max(0, Math.sin(t * 7 - i * 0.9))}" r="10" fill="${color}"/>`;
  return s;
}
function gauge(v, o = 1, x = 545, y = 905, shown = null) { // 0-20 V half dial
  const r = 92, ang = v2 => Math.PI * (1 + v2 / 20);
  let ticks = "";
  for (const tv of [0, 5, 9, 15, 20]) {
    const a = ang(tv);
    ticks += `<line x1="${(r - 14) * Math.cos(a)}" y1="${(r - 14) * Math.sin(a)}" x2="${(r + 4) * Math.cos(a)}" y2="${(r + 4) * Math.sin(a)}" stroke="${C.muted}" stroke-width="5"/>`;
    ticks += lbl(tv, (r + 30) * Math.cos(a), (r + 30) * Math.sin(a) + 9, 24, C.muted);
  }
  const a = ang(v), hot = clamp((v - 5) / 4);
  const col = hot > 0.5 ? PWR : C.ink;
  const arcEnd = [r * Math.cos(a), r * Math.sin(a)];
  const fill = v > 0.05 ? `<path d="M ${-r} 0 A ${r} ${r} 0 0 1 ${arcEnd[0].toFixed(1)} ${arcEnd[1].toFixed(1)}" fill="none" stroke="${hot > 0.5 ? PWR : C.blue}" stroke-width="14" stroke-linecap="round"/>` : "";
  return at(`<path d="M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${C.line}" stroke-width="14" stroke-linecap="round"/>${fill}${ticks}
    <line x1="0" y1="0" x2="${(r - 22) * Math.cos(a)}" y2="${(r - 22) * Math.sin(a)}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>
    <circle r="14" fill="${col}"/>${lbl(`${shown ?? Math.round(v)} V`, 0, 66, 50, col, 1, "middle", 800)}`, x, y, { o });
}
const VCHIPS = [5, 9, 15, 20];
function menu(t, pops, pick = -1, okK = 0) { // inside the charger bubble at x 70-520, y 585-765
  let s = lbl(okK > 0.5 ? "OK: 9 V" : "I can do:", 110, 640, 38, okK > 0.5 ? SIG : C.muted, 1, "start", 800);
  if (okK > 0) s += at(okBadge(okK, 24), 300, 627, { o: okK });
  VCHIPS.forEach((v, i) => {
    const k = pops[i];
    if (k <= 0) return;
    const x = 150 + i * 100, y = 712, chosen = i === pick;
    const fade = pick >= 0 && !chosen ? 0.35 : 1;
    s += at(`<rect x="-46" y="-32" width="92" height="64" rx="18" fill="${chosen ? PWR : C.bg}" stroke="${chosen ? PWR : C.line}" stroke-width="4"/>` +
      lbl(`${v} V`, 0, 12, 32, chosen ? C.bg : C.ink, 1, "middle", 800), x, y, { s: k, o: fade });
  });
  return s;
}
function inset(t, sigK, o) { // cable cross-section, centre 540 x 690
  const wire = (x, y, r, col, glow = 0) => `${glow > 0 ? `<circle cx="${x}" cy="${y}" r="${r + 16}" fill="${col}" opacity="${0.3 * glow}"/>` : ""}<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
  const pulse = sigK * (0.6 + 0.4 * Math.sin(t * 9));
  const [mx, my] = cabPt(0.5);
  let s = `<line x1="${mx}" y1="${my - 24}" x2="540" y2="812" stroke="${C.muted}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="540" cy="690" r="122" fill="${C.bg}" stroke="${C.line}" stroke-width="14"/>
    ${wire(500, 645, 26, PWR)}${wire(585, 735, 17, SIG, pulse)}${wire(585, 645, 20, C.muted)}${wire(495, 735, 12, C.muted)}${wire(530, 760, 12, C.muted)}`;
  s += lbl("power", 395, 655, 34, PWR, 1, "end", 800) + lbl("signal", 395, 745, 34, SIG, sigK, "end", 800) + lbl("(CC wire)", 395, 780, 24, C.muted, sigK, "end", 700);
  s += `<line x1="405" y1="643" x2="470" y2="645" stroke="${PWR}" stroke-width="4"/><line x1="405" y1="735" x2="563" y2="735" stroke="${SIG}" stroke-width="4" opacity="${clamp(sigK)}"/>`;
  return `<g opacity="${clamp(o)}">${s}</g>`;
}
// big USB-C plug for the cable beat (horizontal, pointing right)
function bigPlug(chipK, t) {
  const glow = chipK * (0.7 + 0.3 * Math.sin(t * 8));
  return `<rect x="120" y="806" width="460" height="30" rx="15" fill="${C.line}"/>
    <path d="M 120 812 H 570" stroke="${PWR}" stroke-width="6" opacity="0.5"/><path d="M 120 830 H 570" stroke="${SIG}" stroke-width="5" opacity="${0.4 + 0.6 * chipK}"/>
    <rect x="560" y="740" width="250" height="162" rx="44" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="806" y="776" width="128" height="90" rx="30" fill="${C.muted}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="830" y="806" width="80" height="30" rx="12" fill="${C.bg}"/>
    ${chipK > 0 ? `<rect x="612" y="772" width="98" height="98" rx="16" fill="${SIG}" opacity="${0.35 * glow}"/>` : ""}
    <rect x="628" y="788" width="66" height="66" rx="10" fill="${C.bg}" stroke="${chipK > 0 ? SIG : C.muted}" stroke-width="5"/>
    ${[0, 1, 2].map(i => `<line x1="${640 + i * 21}" y1="778" x2="${640 + i * 21}" y2="788" stroke="${C.muted}" stroke-width="5"/><line x1="${640 + i * 21}" y1="854" x2="${640 + i * 21}" y2="864" stroke="${C.muted}" stroke-width="5"/>`).join("")}`;
}
function bookmark(k) {
  return `<path d="M -70 -100 H 70 V 100 L 0 50 L -70 100 Z" fill="${PWR}" stroke="${PWR}" stroke-width="10" stroke-linejoin="round" transform="scale(${k})"/>`;
}

const HOOKTOP = (s = 84) => headline(`How does fast charging know ${hi("how much power")} to send?`, s);

function stage(t, { pwr = 0, sig = 0, plug = 0, level = 0.3, batCol = C.muted, brickLit = 0, dim = 1 } = {}) {
  return `<g opacity="${dim}">${cable({ pwr, sig, plug })}${at(brick({ lit: brickLit }), ...BRICK)}${at(phoneDev(level, batCol), ...PHONE)}</g>`;
}

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), wa = T.start("watts"),
    cb = T.start("cable"), np = T.start("nopd"), ct = T.start("cta");
  const lvl = 0.22 + 0.004 * t; // battery creeps up through the whole Reel

  // ---------------- Hook: the plug clicks in ----------------
  if (t < tw) {
    const k = ease.back(prog(t, 0, 0.45));
    const plug = lerp(90, 0, k);
    let svg = stage(t, { plug, level: lvl, sig: 0.3 });
    const flash = prog(t, 0.42, 1.2);
    if (flash > 0 && flash < 1) svg += at(rings(t, 0.8, C.ink, 20, 120, 2), PHONE[0], CAB.p3[1], { o: 1 - flash });
    const q = appear(t, 0.5, 0.4);
    svg += at(`<circle r="54" fill="${PWR}"/>` + lbl("? W", 0, 15, 42, C.bg, 1, "middle", 800), 545, 840, { s: q, r: 6 * Math.sin(t * 5) });
    return { top: HOOKTOP(), svg, glow: PWR };
  }

  // ---------------- Twist: they talk first ----------------
  if (t < s1) {
    const tk = T.word("twist", "talk"), pf = T.word("twist", "power");
    let svg = stage(t, { level: lvl, sig: 1 });
    const b1 = appear(t, tk - 0.35, 0.35), b2 = appear(t, tk - 0.05, 0.35);
    svg += bubble(110, 650, 190, 100, [190, 790], SIG, dots(t, 205, 700, SIG), b1 > 0 ? 1 : 0, b1);
    svg += bubble(785, 560, 190, 100, [865, 730], SIG, dots(t + 0.5, 880, 610, SIG), b2 > 0 ? 1 : 0, b2);
    svg += packets(t, tk - 0.2, t + 1, 1, 3);
    const pw = appear(t, pf - 0.2, 0.3, ease.out);
    svg += lbl("power: waiting", 545, 1088, 30, C.muted, pw, "middle", 700);
    return { top: headline(`Charger and phone ${hi("talk first", SIG)}`, 84), svg, glow: SIG };
  }

  // ---------------- Step 1: 5 V default ----------------
  if (t < s2) {
    const fv = T.word("s1", "five"), sf = T.word("s1", "safe"), pl = T.word("s1", "plug");
    const on = ease.out(prog(t, pl - 0.1, pl + 0.4));
    let svg = stage(t, { pwr: 0.45 * on, level: lvl, batCol: on > 0.5 ? C.blue : C.muted, brickLit: on * 0.5 });
    svg += gauge(5 * ease.out(prog(t, pl - 0.1, pl + 0.5)), appear(t, pl - 0.2, 0.3, ease.out), 545, 905, 5);
    if (t > fv - 0.1) svg += at(rings(t, 0.9, C.blue, 70, 130, 2), 545, 905, { o: 1 - prog(t, fv + 0.6, fv + 1.2) });
    const sk = appear(t, sf - 0.1, 0.35);
    svg += at(`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${C.bg2}" stroke="${C.blue}" stroke-width="4"/>` +
      at(okBadge(clamp(sk), 20), -110, 0) + lbl("safe default", 20, 11, 32, C.ink, 1, "middle", 800), 545, 735, { s: sk, o: sk > 0 ? 1 : 0 });
    return { top: pill("STEP 1", C.blue) + headline(`Plug in: just ${hi("5 V")}`, 84), topO: appear(t, s1, 0.3, ease.out), svg, glow: C.blue };
  }

  // ---------------- Step 2: the charger sends its menu over the CC wire ----------------
  if (t < s3) {
    const sg = T.word("s2", "signal"), sd = T.word("s2", "sends"), mn = T.word("s2", "menu");
    const pops = ["five", "nine", "fifteen", "twenty"].map(w => appear(t, T.word("s2", w) - 0.1, 0.35));
    const ins = appear(t, T.word("s2", "over") - 0.2, 0.35, ease.out) * (1 - prog(t, sd - 0.2, sd + 0.2));
    const sigK = ease.out(prog(t, sg - 0.1, sg + 0.3));
    let svg = stage(t, { pwr: 0.45, sig: Math.max(0.3, sigK), level: lvl, batCol: C.blue, brickLit: 0.5, dim: 1 - 0.55 * ins });
    svg += gauge(5, 1 - ins);
    if (ins > 0.01) svg += inset(t, sigK, ins);
    svg += packets(t, sd - 0.1, T.end("s2") + 0.2, 1, 3);
    const mb = appear(t, mn - 0.35, 0.4);
    if (mb > 0) svg += bubble(70, 585, 450, 180, [200, 798], SIG, menu(t, pops), 1, mb);
    return { top: pill("STEP 2", C.blue) + headline(`The charger sends ${hi("its menu", SIG)}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: SIG };
  }

  // ---------------- Step 3: the phone picks, the charger says OK, the voltage steps up ----------------
  if (t < wa) {
    const nn = T.word("s3", "nine"), ok = T.word("s3", "ok"), vo = T.word("s3", "voltage"), up = T.word("s3", "up");
    const pick = t >= nn - 0.1 ? 1 : -1;
    const okK = ease.out(prog(t, ok - 0.1, ok + 0.3));
    const vK = ease.back(prog(t, vo, up + 0.15));
    const hot = clamp(vK);
    let svg = stage(t, { pwr: lerp(0.45, 1, hot), sig: 1, level: lvl, batCol: hot > 0.5 ? PWR : C.blue, brickLit: lerp(0.5, 1, hot) });
    svg += gauge(lerp(5, 9, vK));
    svg += packets(t, T.word("s3", "picks") - 0.1, nn + 0.6, -1, 3) + packets(t, ok - 0.15, ok + 0.7, 1, 3);
    svg += bubble(70, 585, 450, 180, [200, 798], okK > 0.5 ? SIG : C.line, menu(t, [1, 1, 1, 1], pick, okK), 1, 1);
    const pb = appear(t, nn - 0.25, 0.35);
    if (pb > 0) svg += bubble(600, 585, 400, 110, [880, 730], PWR, lbl("9 V, please", 800, 653, 44, C.ink, 1, "middle", 800), 1, pb);
    if (hot > 0.3) svg += at(rings(t, 0.9, PWR, 30, 110, 2), PHONE[0], PHONE[1], { o: clamp(hot) * 0.6 });
    return { top: pill("STEP 3", C.blue) + headline(`The phone ${hi("picks one")}`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: PWR };
  }

  // ---------------- Watts: 9 V x 3 A = 27 W vs 5 V x 3 A = 15 W ----------------
  if (t < cb) {
    const tw7 = T.word("watts", "twenty-seven"), fv = T.word("watts", "five"), fi = T.word("watts", "fifteen");
    const r1 = appear(t, wa - 0.05, 0.4), r2 = appear(t, fv - 0.15, 0.4);
    const b1 = ease.out(prog(t, tw7 - 0.2, tw7 + 0.5)), b2 = ease.out(prog(t, fi - 0.2, fi + 0.5));
    const row = (y, v, w, k, bk, col, o) => {
      if (o <= 0) return "";
      let s = lbl(`${v} V × 3 A`, 100, y, 66, C.ink, 1, "start", 800);
      s += lbl(`= ${w} W`, 980, y, 66, col, bk > 0.05 ? 1 : 0, "end", 800);
      s += `<rect x="100" y="${y + 36}" width="880" height="44" rx="22" fill="${C.line}"/>
        <rect x="100" y="${y + 36}" width="${Math.max(44, 880 * (w / 27) * bk)}" height="44" rx="22" fill="${col}"/>`;
      return `<g opacity="${clamp(o)}" transform="translate(0 ${lerp(40, 0, clamp(o))})">${s}</g>`;
    };
    let svg = row(690, 9, 27, 1, b1, PWR, r1) + row(920, 5, 15, 1, b2, C.blue, r2);
    return { top: headline(`Volts × amps = ${hi("watts")}`, 84), svg, glow: PWR };
  }

  // ---------------- Cable: the charger asks the cable's chip first ----------------
  if (t < np) {
    const bf = T.word("cable", "before"), as = T.word("cable", "asks"), hd = T.word("cable", "handle");
    let svg = at(brick({ lit: 1 }), 150, 821, { s: 0.62 });
    svg = `<rect x="0" y="0" width="0" height="0"/>` + bigPlug(ease.out(prog(t, as + 0.2, as + 0.6)), t) + svg;
    const q = appear(t, bf - 0.2, 0.35);
    if (q > 0) svg += bubble(70, 560, 360, 110, [150, 745], C.line, lbl("Over 3 A?", 250, 630, 46, C.ink, 1, "middle", 800), 1, q);
    // packet runs along the cable to the chip
    if (t > as - 0.1 && t < as + 0.7) {
      const k = prog(t, as - 0.1, as + 0.5);
      svg += `<circle cx="${lerp(200, 660, k)}" cy="830" r="20" fill="${SIG}" opacity="0.3"/><circle cx="${lerp(200, 660, k)}" cy="830" r="10" fill="${SIG}"/>`;
    }
    const ch = appear(t, as + 0.2, 0.35, ease.out);
    svg += lbl("chip in the plug", 661, 960, 32, SIG, ch, "middle", 800);
    const an = appear(t, hd - 0.1, 0.35);
    if (an > 0) svg += bubble(540, 560, 400, 110, [661, 735], SIG, lbl("Rated 5 A", 740, 630, 46, C.ink, 1, "middle", 800) + at(okBadge(1, 22), 905, 615), 1, an);
    return { top: headline(`The cable ${hi("has a say", SIG)}`, 84), svg, glow: SIG };
  }

  // ---------------- No handshake: stays at 5 V ----------------
  if (t < ct) {
    const hs = T.word("nopd", "handshake"), sl = T.word("nopd", "slower");
    let svg = stage(t, { pwr: 0.45, sig: 0, level: 0.3 + 0.01 * (t - np), batCol: C.blue, brickLit: 0.5 });
    svg += gauge(5);
    const b = appear(t, hs - 0.25, 0.35);
    if (b > 0) svg += bubble(110, 640, 190, 100, [190, 790], C.red, `<g opacity="0.4">${dots(0, 205, 690, C.muted)}</g>` + at(noBadge(24), 285, 650), 1, b);
    const s = appear(t, sl - 0.2, 0.35, ease.out);
    svg += lbl("safe, but slower", 545, 1092, 34, C.muted, s, "middle", 800);
    return { top: headline(`No handshake? ${hi("Stays at 5 V")}`, 84), svg, glow: C.blue };
  }

  // ---------------- CTA: save ----------------
  const sv = T.word("cta", "save");
  const bk = appear(t, sv - 0.1, 0.4);
  let svg = stage(t, { pwr: 1, sig: 1, level: lvl, batCol: PWR, brickLit: 1, dim: 0.35 });
  svg += at(bookmark(1), 545, 780, { s: bk });
  return { top: headline(`Save this for your ${hi("next charger")}`, 84), svg, glow: PWR };
}

function COVER(T) {
  let svg = stage(0, { pwr: 1, sig: 1, level: 0.6, batCol: PWR, brickLit: 1 });
  svg += gauge(9);
  svg += bubble(70, 585, 450, 180, [200, 798], SIG, menu(0, [1, 1, 1, 1], 1, 0), 1, 1);
  svg += bubble(600, 585, 400, 110, [880, 730], PWR, lbl("9 V, please", 800, 653, 44, C.ink, 1, "middle", 800), 1, 1);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #20", C.accent) + headline(`How does fast charging know ${hi("how much power")} to send?`, 80),
    svg: g(svg, { y: 90 }), glow: PWR,
  };
}
