// Reel 038 — Your phone or your TV: which New Year's countdown is right?
// Idea: a TV and a phone count down side by side, a few numbers apart. Step 1: the phone asks a time server
// and corrects for the travel time. Step 2: a live stream arrives in pieces, and the player starts at least
// three pieces behind the newest one. So the phone hits midnight (fireworks) while the stream is still counting.
// Step 3: count down with your phone, with automatic time on. CTA (experiment 11): follow.
// Sources: Apple Support 101555 and 101619, Android Help (Clock) and AOSP "Time overview", NIST Internet
// Time Service, RFC 8216 (HLS) §6.3.3 and §6.2.1, Apple HLS authoring spec item 7.5. Rules = B, arm = steps.
// Accuracy notes for the visuals: the TV, phone, settings rows, server and clock are our own generic drawings
// (no logos, no real broadcast, no copied app UI). The countdown gap is illustrative: no claim about any
// broadcaster's or app's actual delay. The "LIVE" tag is a generic label.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);

const GOLD = "#FFC857", PURPLE = "#8B6CFF", PHONEC = C.green, TVC = C.blue;

function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// ---------- drawings ----------
// generic TV centred at 0,0: screen 440 x 260, a small stand; content drawn in screen coords (0,0 = centre)
function tv({ content = "", glow = null, dim = 0 } = {}) {
  const w = 460, h = 280;
  return `${glow ? `<rect x="${-w / 2 - 18}" y="${-h / 2 - 18}" width="${w + 36}" height="${h + 36}" rx="30" fill="${glow}" opacity="0.16"/>` : ""}
    <path d="M -70 ${h / 2 + 6} L -96 ${h / 2 + 52} M 70 ${h / 2 + 6} L 96 ${h / 2 + 52}" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="20" fill="${C.bg2}" stroke="${C.ink}" stroke-width="9"/>
    <rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="10" fill="${C.screen}"/>
    ${content}
    ${dim > 0 ? `<rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="10" fill="${C.bg}" opacity="${0.55 * clamp(dim)}"/>` : ""}`;
}
function liveTag() {
  return `<rect x="-200" y="-116" width="98" height="38" rx="10" fill="${C.red}"/><circle cx="-182" cy="-97" r="7" fill="${C.ink}"/>` +
    lbl("LIVE", -142, -86, 24, C.ink, 1, "middle", 800);
}
function bigNum(str, color = C.ink, size = 150, y = 52) { return lbl(str, 0, y, size, color, 1, "middle", 800); }

// firework burst at 0,0 that starts at t0 (k grows over 0.9 s, then fades)
function burst(t, t0, color = GOLD, r = 120, n = 12) {
  if (t < t0) return "";
  const k = (t - t0) / 1.1;
  if (k > 1) return "";
  const e = ease.out(k), o = 1 - k * k;
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.2;
    const r0 = r * e * 0.45, r1 = r * e;
    s += `<line x1="${Math.cos(a) * r0}" y1="${Math.sin(a) * r0}" x2="${Math.cos(a) * r1}" y2="${Math.sin(a) * r1}" stroke="${color}" stroke-width="7" stroke-linecap="round" opacity="${o}"/>`;
    s += `<circle cx="${Math.cos(a) * r1}" cy="${Math.sin(a) * r1}" r="6" fill="${color}" opacity="${o}"/>`;
  }
  return s;
}
// repeated bursts from t0 on
function show(t, t0, spots) {
  let s = "";
  spots.forEach(([x, y, c, r, d], i) => {
    for (let j = 0; j < 4; j++) s += at(burst(t, t0 + d + j * 1.25, c, r), x, y);
  });
  return s;
}
// analog clock face, ~radius 62
function clockFace(t, color = C.ink, spin = 0) {
  const a1 = -Math.PI / 2 + spin, a2 = -Math.PI / 2 + spin * 12;
  return `<circle r="62" fill="${C.bg2}" stroke="${color}" stroke-width="8"/>
    ${[0, 1, 2, 3].map(i => { const a = i * Math.PI / 2; return `<line x1="${Math.cos(a) * 46}" y1="${Math.sin(a) * 46}" x2="${Math.cos(a) * 54}" y2="${Math.sin(a) * 54}" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`; }).join("")}
    <line x1="0" y1="0" x2="${Math.cos(a1) * 30}" y2="${Math.sin(a1) * 30}" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="${Math.cos(a2) * 44}" y2="${Math.sin(a2) * 44}" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <circle r="7" fill="${color}"/>`;
}
// time server: a small rack with a clock above
function timeServer(t, labelO = 1) {
  let s = `<rect x="-95" y="-40" width="190" height="150" rx="18" fill="${C.bg2}" stroke="${C.ink}" stroke-width="7"/>`;
  for (let i = 0; i < 3; i++) {
    const y = -26 + i * 42;
    s += `<rect x="-78" y="${y}" width="156" height="30" rx="8" fill="${C.screen}"/><circle cx="56" cy="${y + 15}" r="6" fill="${C.green}"/>`;
  }
  s += at(clockFace(t, C.ink, t * 0.4), 0, -120, { s: 0.85 });
  s += lbl("time server", 0, 160, 32, C.muted, labelO);
  return s;
}
// a toggle switch, centred, k: 0 off, 1 on
function toggle(k) {
  const col = k > 0.5 ? C.green : C.line;
  return `<rect x="-46" y="-26" width="92" height="52" rx="26" fill="${col}"/><circle cx="${lerp(-20, 20, k)}" cy="0" r="21" fill="${C.ink}"/>`;
}
// a stream piece (segment), centred, 92 x 70
function piece(color = PURPLE, label = "", o = 1) {
  return `<g opacity="${clamp(o)}"><rect x="-46" y="-35" width="92" height="70" rx="12" fill="${color}"/>
    ${[-30, -10, 10, 30].map(x => `<rect x="${x - 5}" y="-29" width="10" height="9" rx="2" fill="${C.bg}" opacity="0.45"/><rect x="${x - 5}" y="20" width="10" height="9" rx="2" fill="${C.bg}" opacity="0.45"/>`).join("")}
    ${label ? lbl(label, 0, 11, 30, C.bg, 1, "middle", 800) : ""}</g>`;
}
function camIcon(color = C.ink) {
  return `<rect x="-52" y="-34" width="80" height="68" rx="12" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>
    <path d="M 30 -16 L 58 -32 L 58 32 L 30 16 Z" fill="${C.bg2}" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="-12" cy="0" r="14" fill="${C.red}"/>`;
}

// phone / TV countdown numbers for hook and cover: phone ahead of the TV by 3
function hookNums(t) {
  const step = Math.min(4, Math.floor(t / 0.8));
  return { ph: String(5 - step), tv: String(8 - step) };
}

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), lg = T.start("lag"), s3 = T.start("s3"), ct = T.start("cta");

  // ---------------- Hook: TV and phone count down, a few numbers apart ----------------
  if (t < tw) {
    const tvW = T.word("hook", "TV"), cd = T.word("hook", "countdown"), rt = T.word("hook", "right");
    const n = hookNums(t);
    let svg = at(tv({ content: liveTag() + bigNum(n.tv, C.ink) }), 330, 790, { s: 0.92 * appear(t, 0, 0.35) });
    svg += at(phone({ glow: null, content: bigNum(n.ph, C.ink, 120, 42) }), 830, 800, { s: 0.78 * appear(t, 0.1, 0.35) });
    svg += lbl("your TV", 330, 990, 32, C.muted, appear(t, tvW - 0.1, 0.3, ease.out));
    svg += lbl("your phone", 830, 1000, 32, C.muted, appear(t, 0.2, 0.3, ease.out));
    const q = appear(t, rt - 0.2, 0.35);
    if (q > 0) svg += at(`<circle r="54" fill="${C.accent}"/>` + lbl("?", 0, 26, 76, C.bg, 1, "middle", 800), 620, 640, { s: q });
    const ck = appear(t, cd - 0.1, 0.3, ease.out);
    if (ck > 0) svg += lbl("≠", 640, 830, 96, C.accent, ck);
    return { top: headline(`Your phone or your TV: which countdown is ${hi("right?")}`, 82), svg, glow: GOLD };
  }

  // ---------------- Twist: usually the small screen in your hand ----------------
  if (t < s1) {
    const sm = T.word("twist", "small"), hd = T.word("twist", "hand");
    const k = ease.inOut(prog(t, tw, sm));
    let svg = at(tv({ content: liveTag() + bigNum("4", C.ink), dim: k }), 330, 790, { s: 0.92 });
    svg += lbl("your TV", 330, 990, 32, C.muted, 1 - 0.5 * k);
    const pk = lerp(0.78, 0.92, ease.out(prog(t, sm - 0.1, sm + 0.3)));
    svg += at(phone({ glow: PHONEC, content: bigNum("1", C.ink, 120, 42) }), 830, 800, { s: pk });
    const hk = appear(t, hd - 0.15, 0.35);
    if (hk > 0) svg += at(okBadge(prog(t, hd - 0.1, hd + 0.3), 34), 940, 610, { s: hk });
    svg += lbl("usually", 830, 1020, 36, PHONEC, appear(t, tw + 0.05, 0.3, ease.out));
    return { top: headline(`Usually, ${hi("the small screen", PHONEC)} in your hand`, 82), svg, glow: PHONEC };
  }

  // ---------------- Step 1: the phone asks a time server and corrects for the travel time ----------------
  if (t < s2) {
    const au = T.word("s1", "automatic"), as = T.word("s1", "asks"), sv = T.word("s1", "server"), wh = T.word("s1", "what"),
      co = T.word("s1", "corrects"), lo = T.word("s1", "long"), tr = T.word("s1", "travel");
    let svg = at(phone({ glow: PHONEC }), 230, 820, { s: 0.85 });
    svg += lbl("your phone", 230, 1030, 32, C.muted);
    // automatic time toggle on the phone screen
    const tk = appear(t, au - 0.1, 0.3, ease.out);
    if (tk > 0) svg += at(lbl("automatic", 0, -70, 28, C.ink) + lbl("time", 0, -38, 28, C.ink) + at(toggle(ease.out(prog(t, au + 0.1, au + 0.4))), 0, 20), 230, 820, { s: tk });
    const sk = appear(t, s1 + 0.4, 0.4);
    svg += at(timeServer(t, sk), 830, 820, { s: 0.95 * sk });
    // request: a small packet flies phone → server
    const q = prog(t, as - 0.05, sv + 0.5);
    if (q > 0 && t < co) {
      const x = lerp(360, 600, ease.inOut(q));
      svg += at(`<rect x="-118" y="-34" width="236" height="68" rx="34" fill="${C.bg2}" stroke="${PHONEC}" stroke-width="5"/>` + lbl("what time is it?", 0, 10, 28, C.ink), x, 700, { s: appear(t, as - 0.05, 0.3) });
    }
    // answer flies back, with its travel time measured
    const a = prog(t, co - 0.35, co + 0.6);
    if (a > 0) {
      const x = lerp(720, 430, ease.inOut(a));
      svg += at(`<rect x="-100" y="-34" width="200" height="68" rx="34" fill="${GOLD}"/>` + lbl("23:59:50", 0, 11, 32, C.bg), x, 940, { s: appear(t, co - 0.35, 0.3) });
      svg += `<path d="M 720 ${1000} H ${lerp(720, 430, ease.inOut(a))}" stroke="${GOLD}" stroke-width="5" stroke-dasharray="10 10" opacity="0.7"/>`;
    }
    const lk = appear(t, lo - 0.1, 0.35, ease.out);
    if (lk > 0) svg += at(`<rect x="-170" y="-34" width="340" height="68" rx="34" fill="${C.bg2}" stroke="${GOLD}" stroke-width="5"/>` + lbl("+ travel time", 0, 11, 32, GOLD), 530, 1060 - 0, { s: lk * 0.95 });
    const ok = appear(t, tr - 0.05, 0.35);
    if (ok > 0) svg += at(okBadge(prog(t, tr, tr + 0.4), 34), 320, 620, { s: ok });
    return { top: pill("STEP 1", PHONEC) + headline(`Your phone ${hi("asks a time server", PHONEC)}`, 82), topO: appear(t, s1, 0.3, ease.out), svg, glow: PHONEC };
  }

  // ---------------- Step 2: the stream comes in pieces; the player starts 3 pieces behind the newest ----------------
  if (t < lg) {
    const lv = T.word("s2", "live"), pc = T.word("s2", "pieces"), fw = T.word("s2", "few"), st = T.word("s2", "standard"),
      sa = T.word("s2", "start"), th = T.word("s2", "three"), nw = T.word("s2", "end");
    let svg = "";
    // source camera on the left, TV on the right
    svg += at(camIcon(), 140, 610, { s: appear(t, lv - 0.2, 0.35) }) + lbl("live", 140, 685, 30, C.red, appear(t, lv - 0.1, 0.3, ease.out));
    svg += at(tv({ content: liveTag() }), 840, 600, { s: 0.5 * appear(t, s2, 0.35) }) + lbl("your TV", 840, 730, 30, C.muted, appear(t, s2 + 0.1, 0.3, ease.out));
    // pieces flow from camera to TV along a line
    svg += `<line x1="220" y1="610" x2="700" y2="610" stroke="${C.line}" stroke-width="6" stroke-dasharray="14 12"/>`;
    const flow = prog(t, pc - 0.4, st);
    for (let i = 0; i < 4; i++) {
      const u = ((t - (pc - 0.4)) * 0.55 + i / 4) % 1;
      if (flow > 0 && t < st + 0.4) svg += at(piece(PURPLE, "", (1 - prog(t, st, st + 0.4))), lerp(260, 660, u), 610, { s: 0.7 });
    }
    svg += lbl("a few seconds each", 440, 560, 30, PURPLE, appear(t, fw - 0.1, 0.3, ease.out) * (1 - prog(t, st, st + 0.3)));
    // the playlist: 6 pieces in a row, newest at the right
    const pk = appear(t, st - 0.2, 0.4);
    if (pk > 0) {
      const xs = [160, 312, 464, 616, 768, 920];
      svg += lbl("the stream's list of pieces", 540, 822, 30, C.muted, pk * (1 - prog(t, th - 0.3, th - 0.1)));
      xs.forEach((x, i) => {
        const hl = i === 3 && t > sa - 0.1;
        svg += at(piece(hl ? GOLD : PURPLE, String(i + 1)), x, 900, { s: 1.4 * appear(t, st - 0.2 + i * 0.06, 0.3) });
      });
      const nk = appear(t, st + 0.3, 0.3, ease.out);
      svg += lbl("newest", 920, 1010, 30, C.ink, nk);
      // braces over the last three pieces (1, 2, 3 from the end)
      const bk = appear(t, th - 0.15, 0.35, ease.out);
      if (bk > 0) {
        svg += `<path d="M 548 845 V 830 H 988 V 845" fill="none" stroke="${C.accent}" stroke-width="6" opacity="${bk}"/>`;
        svg += lbl("3 pieces from the end", 768, 812, 32, C.accent, bk);
      }
      // play-head: start here, before those three
      const sk = appear(t, sa - 0.1, 0.35);
      if (sk > 0) svg += at(`<path d="M 0 -26 L 22 0 L 0 26 Z" fill="${GOLD}"/>`, 616, 1000, { s: sk, r: -90 }) + lbl("starts here or earlier", 600, 1050, 30, GOLD, sk);
    }
    return { top: pill("STEP 2", PURPLE) + headline(`Your stream ${hi("arrives in pieces", PURPLE)}`, 82), topO: appear(t, s2, 0.3, ease.out), svg, glow: PURPLE };
  }

  // ---------------- Lag: the phone hits midnight while the stream still counts ----------------
  if (t < s3) {
    const mn = T.word("lag", "midnight"), sl = T.word("lag", "still");
    const tvNum = String(Math.max(1, 3 - Math.floor(Math.max(0, t - mn) / 1.0)));
    let svg = at(tv({ content: liveTag() + bigNum(tvNum, C.ink) }), 330, 800, { s: 0.92 });
    svg += lbl("your TV", 330, 1000, 32, C.muted);
    const hit = t > mn - 0.05;
    svg += at(phone({ glow: hit ? GOLD : PHONEC, content: hit ? lbl("00:00", 0, 20, 56, GOLD, 1, "middle", 800) : bigNum("1", C.ink, 120, 42) }), 830, 800, { s: 0.8 });
    svg += lbl("your phone", 830, 1000, 32, C.muted);
    if (hit) svg += show(t, mn - 0.05, [[830, 560, GOLD, 90, 0], [960, 660, C.accent, 70, 0.35], [700, 620, PURPLE, 70, 0.7]]);
    const sk = appear(t, sl - 0.1, 0.35, ease.out);
    if (sk > 0) svg += at(`<rect x="-150" y="-32" width="300" height="64" rx="32" fill="${C.bg2}" stroke="${TVC}" stroke-width="5"/>` + lbl("still counting", 0, 11, 32, TVC), 330, 600, { s: sk });
    return { top: headline(`Your phone hits ${hi("midnight", GOLD)} first`, 84), svg, glow: GOLD };
  }

  // ---------------- Step 3: count down with your phone; automatic time on ----------------
  if (t < ct) {
    const cn = T.word("s3", "count"), au = T.word("s3", "automatic"), dt = T.word("s3", "date"), se = T.word("s3", "settings");
    const on = ease.out(prog(t, au + 0.1, au + 0.45));
    const scr = `<rect x="-80" y="-120" width="160" height="56" rx="12" fill="${C.bg2}"/>` + lbl("Date &amp; Time", 0, -82, 24, C.ink, appear(t, dt - 0.1, 0.3, ease.out)) +
      `<rect x="-80" y="-48" width="160" height="96" rx="12" fill="${C.bg2}"/>` + lbl("automatic", 0, -18, 24, C.ink) + lbl("time", 0, 8, 24, C.ink) + at(toggle(on), 0, 72, { s: 0.8 });
    let svg = at(phone({ glow: PHONEC, content: scr }), 540, 800, { s: 1.05 * appear(t, s3, 0.4) });
    if (t > cn) svg += show(t, cn, [[200, 620, GOLD, 70, 0], [880, 610, C.accent, 70, 0.4], [210, 1030, PURPLE, 60, 0.8], [870, 1030, GOLD, 60, 1.2]]);
    const lk = appear(t, au - 0.1, 0.35, ease.out);
    if (lk > 0) svg += lbl("turn it on", 540, 560, 34, PHONEC, lk);
    const sk = appear(t, se - 0.35, 0.35);
    const card = (title, l1, l2) => `<rect x="-150" y="-92" width="300" height="184" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      lbl(title, 0, -38, 32, PHONEC) + lbl(l1, 0, 12, 28, C.ink, 1, "middle", 700) + lbl(l2, 0, 52, 28, C.ink, 1, "middle", 700);
    if (sk > 0) svg += at(card("iPhone", "Set Time", "Automatically"), 225, 830, { s: sk }) + at(card("Android", "Automatic", "date &amp; time"), 855, 830, { s: sk });
    return { top: pill("STEP 3", PHONEC) + headline(`Count down ${hi("with your phone", PHONEC)}`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: PHONEC };
  }

  // ---------------- CTA: follow for one of these every day ----------------
  const fo = T.word("cta", "follow"), ev = T.word("cta", "every");
  let svg = "";
  const cards = ["?", "?", "?", "?", "?"];
  cards.forEach((c, i) => {
    const k = appear(t, ev - 0.4 + i * 0.08, 0.3);
    if (k > 0) svg += at(`<rect x="-70" y="-90" width="140" height="180" rx="18" fill="${i === 2 ? C.accent : C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      lbl(c, 0, 30, 90, i === 2 ? C.bg : C.ink, 1, "middle", 800) + lbl("day " + (i + 1), 0, 72, 22, i === 2 ? C.bg : C.muted, 1, "middle", 700), 180 + i * 180, 880, { s: k });
  });
  const pk = appear(t, fo - 0.1, 0.4);
  svg += at(`<rect x="-150" y="-46" width="300" height="92" rx="46" fill="${C.blue}"/>` + lbl("Follow", 0, 15, 44, C.ink), 540, 640, { s: pk });
  svg += show(t, fo + 0.2, [[260, 640, GOLD, 70, 0], [820, 640, C.accent, 70, 0.3]]);
  return { top: headline(`Follow for one of these ${hi("every day")}`, 84), svg, glow: C.accent };
}

function COVER(T) {
  let svg = at(tv({ content: liveTag() + bigNum("8", C.ink) }), 330, 790, { s: 0.92 });
  svg += at(phone({ glow: PHONEC, content: bigNum("5", C.ink, 120, 42) }), 830, 800, { s: 0.78 });
  svg += lbl("your TV", 330, 990, 32, C.muted) + lbl("your phone", 830, 1000, 32, C.muted);
  svg += at(`<circle r="54" fill="${C.accent}"/>` + lbl("?", 0, 26, 76, C.bg, 1, "middle", 800), 620, 640);
  svg += lbl("≠", 640, 830, 96, C.accent);
  svg += at(burst(0.5, 0, GOLD, 80), 930, 1100) + at(burst(0.45, 0, PURPLE, 60), 150, 1100) + at(burst(0.4, 0, C.accent, 50), 560, 1110);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #38", C.accent) + headline(`Your phone or your TV: which countdown is ${hi("right?")}`, 80),
    svg: g(svg, { y: 40 }), glow: GOLD,
  };
}
