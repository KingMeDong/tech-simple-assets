// Reel 035 — Does closing your apps save battery? (evergreen, B rules, facts arm, follow CTA)
// Idea: a generic app switcher. The cards you swipe away turn out to be idle (no power bolt);
// only the open app and a few background jobs (directions, music, syncing photos, mail) draw power.
// A quote card shows Apple's own words; on Android, apps not used lately get their background
// network use put on hold. Payoff: close an app only when it's frozen; a generic battery list
// ("example" numbers) shows where to look. CTA: a generic "+ Follow" button (experiment 11).
// Sources: Apple Support 109359, iPhone User Guide (quit an app; battery usage), Android Developers
// (Doze and App Standby), Pixel Phone Help 6090612 — quoted in script.json and outline.md.
// All cards, icons and the settings list are our own drawings in the channel palette: no logos,
// no real app names or icons, no copy of iOS or Android screens. The battery list values are made up
// and labelled "example".

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

const YEL = "#FFC94D", ICE = "#9FD8FF", PURP = "#A98BFF";
const POWER = YEL;              // the colour of "uses power"
const CARD_COLS = [C.blue, C.accent, C.green, PURP, C.red];

// ---------- icons ----------
function bolt(color = POWER, s = 1) { // ~44 x 70, centred
  return g(`<path d="M 6 -36 L -20 6 L -2 6 L -8 36 L 20 -8 L 2 -8 Z" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`, { s });
}
function boltOff(s = 1) { // grey bolt struck through
  return g(bolt(C.line) + `<line x1="-26" y1="-30" x2="26" y2="30" stroke="${C.muted}" stroke-width="7" stroke-linecap="round"/>`, { s });
}
function battery(level, color = C.green, q = 0) { // 170 x 84, centred
  const w = 150, h = 76;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="none" stroke="${C.ink}" stroke-width="8"/>
    <rect x="${w / 2 + 4}" y="-16" width="12" height="32" rx="5" fill="${C.ink}"/>
    <rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${Math.max(8, (w - 20) * clamp(level))}" height="${h - 20}" rx="8" fill="${color}"/>
    ${q > 0 ? lbl("?", 0, 22, 62, C.ink, q, "middle", 800) : ""}`;
}
function zz(o = 1, t = 0) {
  const b = Math.sin(t * 3) * 4;
  return lbl("z", 0, b, 34, C.muted, o, "middle", 800) + lbl("z", 22, -24 + b, 26, C.muted, o * 0.8, "middle", 800);
}
function noteIcon(c) {
  return `<ellipse cx="-14" cy="22" rx="16" ry="12" fill="${c}"/><ellipse cx="26" cy="12" rx="16" ry="12" fill="${c}"/>
    <path d="M -2 22 V -26 L 38 -36 V 12" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>`;
}
function turnIcon(c) { // directions: a turn arrow
  return `<path d="M -22 34 V -4 Q -22 -18 -8 -18 H 22" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 12 -36 L 34 -18 L 12 0 Z" fill="${c}"/>`;
}
function syncPhoto(c, t = 0) { // a photo with two circling arrows
  const r = (t * 120) % 360;
  return g(photo(), { s: 0.42 }) + `<g transform="rotate(${r})"><path d="M -38 -10 A 40 40 0 0 1 30 -26" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
    <path d="M 22 -38 L 38 -24 L 18 -16 Z" fill="${c}"/>
    <path d="M 38 10 A 40 40 0 0 1 -30 26" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -22 38 L -38 24 L -18 16 Z" fill="${c}"/></g>`;
}
function mailIcon(c) {
  return `<rect x="-36" y="-24" width="72" height="50" rx="8" fill="none" stroke="${c}" stroke-width="8"/>
    <path d="M -32 -18 L 0 8 L 32 -18" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/>`;
}
function pauseIcon(c = C.ink) {
  return `<rect x="-20" y="-24" width="13" height="48" rx="5" fill="${c}"/><rect x="7" y="-24" width="13" height="48" rx="5" fill="${c}"/>`;
}
function clockIcon(c = C.muted, t = 0) {
  const a = t * 90 * Math.PI / 180;
  return `<circle r="30" fill="none" stroke="${c}" stroke-width="6"/>
    <line x1="0" y1="0" x2="0" y2="-18" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="${16 * Math.cos(a)}" y2="${16 * Math.sin(a)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
}
function snowflake(c = ICE) {
  let s = "";
  for (let i = 0; i < 3; i++) s += `<line x1="0" y1="-30" x2="0" y2="30" stroke="${c}" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 60})"/>`;
  return s + `<circle r="7" fill="${c}"/>`;
}
function spinner(t, c = C.muted) {
  let s = "";
  for (let i = 0; i < 8; i++) {
    const o = ((i + Math.floor(t * 10)) % 8) / 8;
    s += `<line x1="0" y1="-26" x2="0" y2="-14" stroke="${c}" stroke-width="6" stroke-linecap="round" opacity="${0.2 + 0.8 * o}" transform="rotate(${i * 45})"/>`;
  }
  return s;
}

// a generic app card (centred), w x h; glyph i picks a made-up shape; dim 0..1 greys it out
function card(i, { w = 210, h = 360, dim = 0, label = "", labelO = 1 } = {}) {
  const col = CARD_COLS[i % CARD_COLS.length];
  const shapes = [
    `<circle r="34" fill="${col}"/>`,
    `<rect x="-32" y="-32" width="64" height="64" rx="14" fill="${col}"/>`,
    `<path d="M 0 -38 L 36 28 L -36 28 Z" fill="${col}"/>`,
    `<path d="M 0 -38 L 38 0 L 0 38 L -38 0 Z" fill="${col}"/>`,
    `<circle r="34" fill="none" stroke="${col}" stroke-width="14"/>`,
  ];
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="6"/>
    <rect x="${-w / 2 + 3}" y="${-h / 2 + 3}" width="${w - 6}" height="70" rx="27" fill="${col}" opacity="0.28"/>
    ${g(shapes[i % shapes.length], { y: -h / 2 + 140 })}`;
  for (let k = 0; k < 3; k++) s += `<rect x="${-w / 2 + 28}" y="${-h / 2 + 220 + k * 34}" width="${(w - 56) * (k === 2 ? 0.6 : 1)}" height="16" rx="8" fill="${C.line}"/>`;
  if (dim > 0) s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="${C.bg}" opacity="${0.55 * clamp(dim)}"/>`;
  if (label) s += lbl(label, 0, h / 2 + 48, 30, C.muted, labelO, "middle", 800);
  return s;
}
// a small tag pill drawn in SVG
function tag(text, color, x, y, o = 1, size = 28, dark = true) {
  if (o <= 0) return "";
  const w = text.length * size * 0.58 + 40;
  return at(`<rect x="${-w / 2}" y="${-size * 0.95}" width="${w}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, dark ? C.bg : C.ink, 1, "middle", 800), x, y, { s: o });
}

const CX = [300, 540, 780], CY = 790;

function SCENE(t, T) {
  const tw = T.start("twist"), f1 = T.start("f1"), f2 = T.start("f2"), f3 = T.start("f3"),
    py = T.start("pay"), ck = T.start("check"), ct = T.start("cta");

  // ---------------- Hook: the switcher; one card is swiped away; the battery asks "?" ----------------
  if (t < tw) {
    const cl = T.word("hook", "closing"), ba = T.word("hook", "battery");
    let svg = "";
    const up = ease.inOut(prog(t, cl - 0.05, cl + 0.6));
    CX.forEach((x, i) => {
      const k = appear(t, -0.3 + i * 0.06, 0.35);
      if (i === 0) svg += at(card(i), x, CY - 520 * up, { s: k, o: 1 - up * 0.9, r: -6 * up });
      else svg += at(card(i), x, CY, { s: k });
    });
    // the thumb-swipe trail
    if (up > 0 && up < 1) svg += `<path d="M 300 ${CY + 160} V ${CY + 160 - 300 * up}" stroke="${C.ink}" stroke-width="10" stroke-linecap="round" opacity="${0.5 * (1 - up)}"/>`;
    const bk = appear(t, ba - 0.2, 0.35);
    if (bk > 0) svg += at(battery(0.62, C.green, 1), 860, 1020, { s: 0.8 * bk });
    return { top: headline(`Does closing your apps ${hi("save battery?")}`, 86), svg, glow: C.blue };
  }

  // ---------------- Twist: the cards are idle, no power ----------------
  if (t < f1) {
    const sw = T.word("twist", "swipe"), id = T.word("twist", "idle"), no = T.word("twist", "no");
    let svg = "";
    const dk = prog(t, id - 0.1, id + 0.3);
    CX.forEach((x, i) => {
      // a card being swiped up on "swipe", returning as a ghost: we only show it fading out
      if (i === 1) {
        const up = ease.inOut(prog(t, sw - 0.1, sw + 0.5));
        svg += at(card(i + 1, { dim: dk }), x, CY - 420 * up, { o: 1 - up });
        svg += at(card(i + 1, { dim: dk }), x, CY, { o: up * 0.999 + 0.001, s: lerp(0.9, 1, up) });
      } else svg += at(card(i + 1, { dim: dk }), x, CY);
      const zk = appear(t, id - 0.05 + i * 0.08, 0.3, ease.out);
      if (zk > 0) svg += at(zz(1, t + i), x + 62, CY - 210, { o: zk });
      const nk = appear(t, no - 0.1 + i * 0.1, 0.3);
      if (nk > 0) svg += at(boltOff(1), x, CY + 40, { s: 1.15 * nk });
    });
    svg += tag("idle", C.muted, 540, 1040, appear(t, id - 0.05, 0.3), 32);
    return { top: headline(`Swiped-away apps are usually ${hi("idle", C.muted)}`, 84), svg, glow: C.blue };
  }

  // ---------------- f1 (APPLE SAYS): power only while open or doing a background task ----------------
  if (t < f2) {
    const op = T.word("f1", "open"), bg = T.word("f1", "background");
    let svg = "";
    const ok = appear(t, op - 0.15, 0.35);
    const bk = appear(t, bg - 0.15, 0.35);
    // left: the open app, full colour, glowing bolt
    svg += at(`<rect x="-125" y="-200" width="250" height="400" rx="40" fill="${POWER}" opacity="${0.16 * ok}"/>` + card(0), 290, CY, { s: 1 });
    if (ok > 0) svg += at(bolt(POWER), 290, CY + 40, { s: 1.4 * ok }) + tag("open", POWER, 290, CY + 240, ok, 30);
    // middle: a background task, small bolt and a progress ring
    const ring = (t * 1.2) % 1;
    svg += at(card(3, { dim: 0.5 * (1 - bk) }), 540, CY);
    if (bk > 0) svg += at(`<circle r="46" fill="none" stroke="${C.line}" stroke-width="8"/><circle r="46" fill="none" stroke="${POWER}" stroke-width="8" stroke-dasharray="${289 * ring} 400" transform="rotate(-90)"/>` + bolt(POWER, 0.7), 540, CY + 40, { s: bk }) +
      tag("background task", POWER, 540, CY + 240, bk, 26);
    // right: idle
    svg += at(card(1, { dim: 1 }), 790, CY) + at(boltOff(1), 790, CY + 40) + at(zz(1, t), 852, CY - 210) + tag("idle", C.muted, 790, CY + 240, appear(t, f1, 0.3), 26);
    return { top: pill("APPLE SAYS", POWER) + headline(`Power only when ${hi("open", POWER)} or ${hi("busy", POWER)}`, 80), topO: appear(t, f1, 0.3, ease.out), svg, glow: POWER };
  }

  // ---------------- f2 (IN THE BACKGROUND): the jobs, then Apple's quote ----------------
  if (t < f3) {
    const di = T.word("f2", "directions"), mu = T.word("f2", "music"), sy = T.word("f2", "syncing"), fe = T.word("f2", "fetching"),
      ap = T.word("f2", "Apple"), qu = T.word("f2", "quitting"), lo = T.word("f2", "longer");
    let svg = "";
    const qk = appear(t, ap - 0.15, 0.4);
    const shrink = ease.inOut(prog(t, ap - 0.2, ap + 0.3));
    const jobs = [[di, turnIcon, "directions"], [mu, noteIcon, "music"], [sy, null, "syncing photos"], [fe, mailIcon, "mail"]];
    jobs.forEach(([tw0, icon, name], i) => {
      const k = appear(t, tw0 - 0.15, 0.35);
      if (k <= 0) return;
      const x0 = 200 + i * 227, y0 = lerp(790, 668, shrink);
      const ic = icon ? icon(POWER) : syncPhoto(POWER, t);
      svg += at(`<rect x="-98" y="-98" width="196" height="196" rx="36" fill="${C.bg2}" stroke="${POWER}" stroke-width="5"/>` + g(ic, { y: -18 }) +
        lbl(name, 0, 74, name.length > 10 ? 22 : 26, C.ink, 1, "middle", 800), x0, y0, { s: k * lerp(1, 0.78, shrink) });
    });
    if (qk > 0) {
      const ql = appear(t, qu - 0.1, 0.35, ease.out);
      svg += at(`<rect x="-430" y="-150" width="860" height="300" rx="34" fill="${C.bg2}" stroke="${C.ink}" stroke-width="5"/>` +
        lbl("\u201Cquitting apps you\u2019re not using", 0, -48, 44, C.ink, ql, "middle", 800) +
        lbl("doesn\u2019t prolong battery life.\u201D", 0, 12, 44, C.ink, ql, "middle", 800) +
        lbl("Apple, iPhone User Guide", 0, 96, 30, C.muted, appear(t, ap, 0.3, ease.out), "middle", 700), 540, 935, { s: qk });
    }
    return { top: pill("IN THE BACKGROUND", POWER) + headline(`Only a few jobs keep ${hi("running", POWER)}`, 80), topO: appear(t, f2, 0.3, ease.out), svg, glow: POWER };
  }

  // ---------------- f3 (ON ANDROID): apps not used lately: background network on hold ----------------
  if (t < py) {
    const an = T.word("f3", "Android"), ha = T.word("f3", "haven"), la = T.word("f3", "lately"), bg = T.word("f3", "background"), ho = T.word("f3", "hold");
    let svg = "";
    const pk = appear(t, an - 0.1, 0.4);
    svg += at(phone({ glow: C.green }), 250, 820, { s: 1.05 * pk });
    // three rows of apps on the right; two "not used lately" get a pause badge and a cut network line
    const rows = [[0, "used today", false], [2, "not used lately", true], [4, "not used lately", true]];
    rows.forEach(([ci, name, idle], r) => {
      const k = appear(t, ha - 0.3 + r * 0.12, 0.35);
      if (k <= 0) return;
      const y = 650 + r * 150;
      const hk = idle ? appear(t, ho - 0.15 + (r - 1) * 0.12, 0.3) : 0;
      svg += at(`<rect x="-250" y="-58" width="500" height="116" rx="28" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
        `<rect x="-220" y="-30" width="60" height="60" rx="14" fill="${CARD_COLS[ci]}" opacity="${idle ? 0.55 : 1}"/>` +
        lbl(name, -120, 10, 30, idle ? C.muted : C.ink, 1, "start", 800), 700, y, { s: k });
      // the network line (wifi icon) and the hold badge
      const lk = idle ? appear(t, la - 0.1, 0.3, ease.out) : 0;
      svg += at(wifiIcon(idle && hk > 0 ? C.line : C.green, 7), 900, y - 10, { s: 0.42 * k });
      if (hk > 0) svg += at(`<circle r="34" fill="${C.green}"/>` + pauseIcon(C.bg), 900, y - 4, { s: hk });
    });
    svg += at(clockIcon(C.muted, t), 250, 820, { s: 1.3 * appear(t, la - 0.15, 0.35) * pk });
    const nk = appear(t, bg - 0.1, 0.3, ease.out);
    svg += lbl("background network use", 700, 1050, 30, C.muted, nk);
    return { top: pill("ON ANDROID", C.green) + headline(`Idle apps get ${hi("put on hold", C.green)}`, 82), topO: appear(t, f3, 0.3, ease.out), svg, glow: C.green };
  }

  // ---------------- pay (YOUR RULE): close it only when it's frozen ----------------
  if (t < ck) {
    const cl = T.word("pay", "close"), fr = T.word("pay", "frozen");
    let svg = "";
    const fk = appear(t, fr - 0.2, 0.35);
    const up = ease.inOut(prog(t, fr + 0.35, fr + 1.0));
    // left and right: normal cards that stay ("leave them")
    svg += at(card(1, { dim: 0.6 }), 230, CY + 30, { s: 0.8 }) + at(card(2, { dim: 0.6 }), 850, CY + 30, { s: 0.8 });
    svg += lbl("leave them", 230, CY + 225, 28, C.muted, appear(t, cl, 0.3, ease.out)) + lbl("leave them", 850, CY + 225, 28, C.muted, appear(t, cl, 0.3, ease.out));
    // middle: the frozen app
    let mid = card(0) + at(spinner(t), 0, 40, { s: 1.2 });
    if (fk > 0) mid += `<rect x="-105" y="-180" width="210" height="360" rx="30" fill="${ICE}" opacity="${0.35 * fk}"/>
      <path d="M -60 -120 L -20 -60 L -50 0 M 40 -140 L 10 -70 L 50 -20 M -70 80 L -10 120" fill="none" stroke="${C.ink}" stroke-width="4" opacity="${0.8 * fk}"/>` +
      g(snowflake(ICE), { x: 70, y: -150, s: 1.1 * fk });
    svg += at(mid, 540, CY - 560 * up, { o: 1 - 0.9 * up });
    svg += tag("not responding", ICE, 540, CY + 240, fk * (1 - up), 26);
    if (up > 0) svg += at(`<path d="M 0 60 V -60" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M -34 -30 L 0 -70 L 34 -30" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`, 540, CY + 40, { o: up }) +
      at(badge(check(C.bg, prog(t, fr + 0.8, fr + 1.2)), C.green, 40), 540, CY + 200, { s: appear(t, fr + 0.7, 0.3) });
    return { top: pill("YOUR RULE", ICE) + headline(`Close it only when ${hi("it's frozen", ICE)}`, 82), topO: appear(t, py, 0.3, ease.out), svg, glow: ICE };
  }

  // ---------------- check: where to look ----------------
  if (t < ct) {
    const se = T.word("check", "Settings"), ba = T.word("check", "Battery"), dr = T.word("check", "drains");
    let svg = "";
    const pk = appear(t, ck - 0.05, 0.4);
    svg += at(`<rect x="-330" y="-300" width="660" height="600" rx="40" fill="${C.bg2}" stroke="${C.ink}" stroke-width="6"/>`, 540, 790, { s: pk });
    const hk = appear(t, se - 0.1, 0.3, ease.out);
    svg += lbl(`Settings  \u203A  ${t > ba - 0.1 ? "Battery" : "\u2026"}`, 270, 560, 40, C.ink, hk * pk, "start", 800);
    const rows = [["video app", 0.31, C.blue], ["maps", 0.18, C.green], ["music", 0.09, PURP], ["photos", 0.06, C.accent]];
    rows.forEach(([name, v, col], i) => {
      const k = prog(t, ba + i * 0.15, ba + 0.5 + i * 0.15);
      if (k <= 0) return;
      const y = 650 + i * 110;
      svg += `<rect x="270" y="${y - 30}" width="56" height="56" rx="14" fill="${col}" opacity="${k}"/>` +
        lbl(name, 350, y + 10, 34, C.ink, k, "start", 700) +
        `<rect x="540" y="${y - 12}" width="${160 * v / 0.31 * ease.out(k)}" height="24" rx="12" fill="${col}" opacity="${k}"/>` +
        lbl(`${Math.round(v * 100 * ease.out(k))}%`, 800, y + 10, 32, col, k, "end", 800);
    });
    svg += lbl("example", 800, 1030, 26, C.muted, appear(t, ba + 0.4, 0.3, ease.out), "end");
    return {
      top: headline(`See what ${hi("really")} drains it`, 70) +
        `<div style="opacity:${clamp(appear(t, ba + 0.3, 0.35, ease.out))};font-weight:700;font-size:32px;color:${C.muted};margin-top:14px;line-height:1.35">iPhone: Settings \u203A Battery, then scroll down<br>Pixel: Settings \u203A Battery \u203A Battery usage</div>`,
      svg, glow: C.blue,
    };
  }

  // ---------------- CTA: follow ----------------
  const fo = T.word("cta", "Follow"), ev = T.word("cta", "every");
  let svg = "";
  const bk = appear(t, fo - 0.1, 0.4);
  const press = t > fo + 0.5 && t < fo + 0.75 ? 0.92 : 1;
  const done = t > fo + 0.7;
  svg += at(`<rect x="-210" y="-62" width="420" height="124" rx="62" fill="${done ? C.bg2 : C.accent}" stroke="${done ? C.accent : C.accent}" stroke-width="6"/>` +
    lbl(done ? "Following" : "+ Follow", 0, 18, 50, done ? C.accent : C.bg, 1, "middle", 800), 540, 700, { s: bk * press });
  // a week of days filling in: "every day"
  for (let i = 0; i < 7; i++) {
    const k = appear(t, ev - 0.2 + i * 0.07, 0.25);
    if (k <= 0) continue;
    svg += at(`<rect x="-44" y="-44" width="88" height="88" rx="20" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      `<rect x="-22" y="-22" width="44" height="44" rx="10" fill="${CARD_COLS[i % 5]}"/>`, 213 + i * 109, 900, { s: k });
  }
  svg += lbl("one a day", 540, 1010, 32, C.muted, appear(t, ev, 0.3, ease.out));
  return { top: headline(`Follow for ${hi("one of these")} every day`, 86), svg, glow: C.accent };
}

function COVER(T) {
  let svg = "";
  svg += at(card(0), 300, CY - 40, { o: 0.25, r: -6 });
  svg += `<path d="M 300 ${CY + 160} V ${CY - 40}" stroke="${C.ink}" stroke-width="10" stroke-linecap="round" opacity="0.4"/>`;
  svg += at(card(1, { dim: 1 }), 540, CY) + at(boltOff(1), 540, CY + 40) + at(zz(1, 0.3), 602, CY - 210);
  svg += at(card(2, { dim: 1 }), 780, CY) + at(boltOff(1), 780, CY + 40) + at(zz(1, 1.3), 842, CY - 210);
  svg += at(battery(0.62, C.green, 1), 860, 1060, { s: 0.8 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #35", POWER) + headline(`Does closing your apps ${hi("save battery?")}`, 86),
    svg: g(svg, { y: 40 }), glow: C.blue,
  };
}
