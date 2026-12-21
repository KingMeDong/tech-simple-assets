// Reel 036 — Is your phone listening to you for ads?
// Idea: the status bar is a detector you can read yourself. A magnifier finds the dot in the top corner;
// iPhone lights an orange dot for the mic, Android a green indicator; no dot, no app on the mic. Swipe down to
// see more (Android: which app; iPhone: Control Center says an app recently used it), then switch the mic off
// for apps that don't need it (Settings > Privacy & Security > Microphone). Payoff: what Meta says it does
// and doesn't use for ads. Rules = B (B1, B2, B3, B5), structure arm = steps, CTA = follow (experiment 11).
// Sources: Apple Support 102512 and iPhone User Guide "Control access to hardware features on iPhone";
// Android Help 13532937 and AOSP "Privacy indicators"; Meta Newsroom 2025-10-01; Facebook for Business 2020-06-11.
// Accuracy notes for the visuals: phones, panels, cards, toggles and icons are our own drawings in the channel
// palette, not Apple's, Google's or Meta's design. App names ("Voice Notes", "Flashlight", "Game") and the panel
// texts are made-up examples labelled "(example)". No logos; brand names appear as plain text only.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);

const ORANGE = C.accent, GREEN = C.green;
const DOT = { x: 62, y: -165 }; // status-bar dot position inside lib phone() (200 x 400, centred)

// ---------- drawings ----------
function mic(color = C.ink, sw = 9) { // ~70 high, centred
  return `<rect x="-17" y="-38" width="34" height="52" rx="17" fill="${color}"/>
    <path d="M -30 -2 Q -30 28 0 28 Q 30 28 30 -2" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>
    <path d="M 0 28 V 44 M -18 44 H 18" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
}
function cam(color = C.ink) { // ~80 wide, centred
  return `<rect x="-40" y="-24" width="56" height="48" rx="10" fill="${color}"/><path d="M 20 -6 L 42 -20 V 20 L 20 6 Z" fill="${color}"/>`;
}
function dotAt(color, k, t, pulse = true) { // status-bar dot inside a phone at DOT
  if (k <= 0) return "";
  const r = 9 * k;
  const p = pulse ? `<circle cx="${DOT.x}" cy="${DOT.y}" r="${r + 7 + 4 * Math.sin(t * 7)}" fill="${color}" opacity="0.28"/>` : "";
  return p + `<circle cx="${DOT.x}" cy="${DOT.y}" r="${r}" fill="${color}"/>`;
}
// status-bar strip (time + bars) inside a phone
function statusBar(o = 1) {
  return `<g opacity="${clamp(o)}"><rect x="-66" y="-170" width="26" height="9" rx="4" fill="${C.muted}"/>
    <rect x="18" y="-168" width="6" height="7" rx="1" fill="${C.muted}"/><rect x="27" y="-171" width="6" height="10" rx="1" fill="${C.muted}"/><rect x="36" y="-174" width="6" height="13" rx="1" fill="${C.muted}"/></g>`;
}
// magnifier lens showing a zoomed status corner: dot colour (or empty), icon underneath
function lens(color, k, t, icon = "", r = 120) {
  if (k <= 0) return "";
  let s = `<circle r="${r}" fill="${C.screen}" stroke="${C.ink}" stroke-width="10"/>`;
  s += `<path d="M ${r * 0.7} ${r * 0.7} L ${r * 1.15} ${r * 1.15}" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/>`;
  s += `<rect x="${-r * 0.75}" y="${-r * 0.42}" width="${r * 0.62}" height="${r * 0.2}" rx="${r * 0.1}" fill="${C.muted}" opacity="0.7"/>`;
  if (color) s += `<circle cx="${r * 0.32}" cy="${-r * 0.32}" r="${r * 0.2 + 3 * Math.sin(t * 7)}" fill="${color}" opacity="0.3"/><circle cx="${r * 0.32}" cy="${-r * 0.32}" r="${r * 0.15}" fill="${color}"/>`;
  else s += `<circle cx="${r * 0.32}" cy="${-r * 0.32}" r="${r * 0.15}" fill="none" stroke="${C.muted}" stroke-width="5" stroke-dasharray="7 6"/>`;
  if (icon) s += g(icon, { y: r * 0.3, s: 0.9 });
  return g(s, { s: k });
}
// a pulled-down panel on a phone screen (k: 0 hidden, 1 fully down) with optional card text lines
function panel(k, lines = [], cardK = 0, accent = C.blue) {
  if (k <= 0) return "";
  const h = 330 * k;
  let s = `<clipPath id="scr"><rect x="-86" y="-186" width="172" height="372" rx="28"/></clipPath>
    <g clip-path="url(#scr)"><rect x="-86" y="-186" width="172" height="${h}" fill="${C.bg}" opacity="0.96"/>
    <rect x="-30" y="${-186 + h - 16}" width="60" height="7" rx="3" fill="${C.muted}"/></g>`;
  if (cardK > 0 && lines.length) {
    let c = `<rect x="-78" y="-150" width="156" height="${42 + lines.length * 30}" rx="16" fill="${C.bg2}" stroke="${accent}" stroke-width="4"/>`;
    c += g(mic(accent, 6), { x: -52, y: -116, s: 0.42 });
    lines.forEach((ln, i) => { c += lbl(ln, i === 0 ? -30 : 0, -108 + i * 30, i === 0 ? 20 : 17, i === 0 ? C.ink : C.muted, 1, i === 0 ? "start" : "middle", i === 0 ? 800 : 700); });
    s += g(c, { o: cardK });
  }
  return s;
}
function hand(color = C.ink) { // pointing finger, tip at 0,0
  return `<path d="M -10 0 Q -14 -4 -14 -10 V -60 Q -14 -72 -2 -72 Q 10 -72 10 -60 V -26 Q 22 -34 30 -22 Q 42 -30 48 -16 Q 62 -20 62 0 V 26 Q 62 58 30 62 H 8 Q -14 62 -24 40 L -44 6 Q -50 -6 -38 -10 Q -28 -12 -20 -2 Z"
    fill="${C.bg2}" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>`;
}
function toggle(on, k = 1) { // ~96 x 52, centred; on: 0..1
  const x = lerp(-22, 22, on), col = on > 0.5 ? GREEN : C.line;
  return g(`<rect x="-48" y="-26" width="96" height="52" rx="26" fill="${col}"/><circle cx="${x}" cy="0" r="21" fill="${C.ink}"/>`, { s: k });
}
function appIcon(kind, color) { // 64 rounded square with a simple glyph
  let gl = "";
  if (kind === "notes") gl = g(mic(C.bg, 7), { s: 0.55 });
  if (kind === "light") gl = `<path d="M -12 -20 H 12 L 8 0 V 20 H -8 V 0 Z" fill="${C.bg}"/>`;
  if (kind === "game") gl = `<rect x="-22" y="-10" width="44" height="22" rx="11" fill="${C.bg}"/><circle cx="-10" cy="1" r="4" fill="${color}"/><circle cx="10" cy="1" r="4" fill="${color}"/>`;
  return `<rect x="-32" y="-32" width="64" height="64" rx="16" fill="${color}"/>${gl}`;
}
function person(color = C.muted) { // generic figure, ~150 high
  return `<circle cx="0" cy="-50" r="34" fill="${color}"/><path d="M -62 72 Q -62 0 0 0 Q 62 0 62 72 Z" fill="${color}"/>`;
}
function adCard(k, w = 150) { // a generic ad tile for a shoe, centred
  if (k <= 0) return "";
  return g(`<rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="16" fill="${C.ink}"/>
    <path d="M -46 18 Q -46 -4 -26 -6 L 2 -10 Q 14 -20 22 -8 L 42 4 Q 52 10 50 20 Z" fill="${ORANGE}"/>
    <rect x="-46" y="22" width="96" height="8" rx="4" fill="${C.bg}" opacity="0.5"/>
    <rect x="${w / 2 - 46}" y="-52" width="38" height="22" rx="6" fill="${C.bg}"/>${lbl("AD", w / 2 - 27, -35, 16, C.ink, 1, "middle", 800)}`, { s: k });
}
function heart(color = C.red) { return `<path d="M 0 22 C -36 -2 -30 -30 -12 -30 Q -2 -30 0 -18 Q 2 -30 12 -30 C 30 -30 36 -2 0 22 Z" fill="${color}"/>`; }
function bag(color = C.blue) { return `<rect x="-30" y="-20" width="60" height="50" rx="8" fill="${color}"/><path d="M -14 -20 V -30 Q -14 -42 0 -42 Q 14 -42 14 -30 V -20" fill="none" stroke="${color}" stroke-width="7"/>`; }

const PH_L = 300, PH_R = 780, PH_Y = 790;

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), me = T.start("meta"), ct = T.start("cta");

  // ---------------- Hook: you talk about shoes, then a shoe ad appears on your phone ----------------
  if (t < tw) {
    const li = T.word("hook", "listening"), ad = T.word("hook", "ads");
    let svg = at(person(C.muted), 270, 860, { s: appear(t, 0, 0.35) });
    const bk = appear(t, 0.15, 0.35);
    svg += at(`<rect x="-150" y="-50" width="300" height="100" rx="34" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>
      <path d="M -90 50 L -110 84 L -60 50 Z" fill="${C.bg2}"/>` + lbl("…new running shoes…", 0, 12, 30, C.ink), 330, 640, { s: bk });
    const lk = appear(t, li - 0.1, 0.35, ease.out);
    let content = statusBar() + adCard(appear(t, ad - 0.05, 0.35), 150);
    svg += at(phone({ glow: lk > 0 ? ORANGE : null, content }), 760, 830, { s: 0.95 * appear(t, 0.05, 0.35) });
    if (lk > 0) svg += at(rings(t, 1.1, ORANGE, 30, 110, 3), 560, 760, { o: 0.6 * lk }) + lbl("?", 900, 600, 110, ORANGE, lk);
    return { top: headline(`Is your phone listening to you ${hi("for ads?")}`, 84), svg, glow: ORANGE };
  }

  // ---------------- Twist: a magnifier goes to the top corner of the screen ----------------
  if (t < s1) {
    const gu = T.word("twist", "guess"), te = T.word("twist", "tells");
    let svg = at(phone({ content: statusBar() }), 540, 860, { s: 1.15 });
    const mk = appear(t, tw - 0.05, 0.45);
    const mv = ease.inOut(prog(t, gu - 0.2, te));
    const lx = lerp(330, 680, mv), ly = lerp(560, 560, mv);
    const lit = appear(t, te - 0.05, 0.35, ease.out);
    svg += at(lens(lit > 0 ? ORANGE : null, mk, t), lx, ly);
    if (lit > 0) svg += at(dotAt(ORANGE, lit, t), 540, 860, { s: 1.15 }) + `<path d="M ${lx + 20} ${ly + 90} L 610 ${860 - 190}" stroke="${ORANGE}" stroke-width="5" stroke-dasharray="10 10" opacity="${0.8 * lit}"/>`;
    svg += lbl("?", lx - 40, ly + 10, 90, C.muted, mk * (1 - lit));
    return { top: headline(`Your phone ${hi("tells you")}`, 88), svg, glow: lit > 0 ? ORANGE : C.blue };
  }

  // ---------------- Step 1: the dot (iPhone orange = mic; Android green); no dot, no app listening ----------------
  if (t < s2) {
    const tp = T.word("s1", "top"), ip = T.word("s1", "iPhone"), or = T.word("s1", "orange"), mc = T.word("s1", "mic"),
      an = T.word("s1", "Android"), gr = T.word("s1", "green"), no = T.word("s1", "No"), th = T.word("s1", "Then");
    const off = prog(t, no - 0.1, no + 0.3); // dots go out on "No dot"
    const oK = appear(t, or - 0.05, 0.35) * (1 - off), gK = appear(t, gr - 0.05, 0.35) * (1 - off);
    let svg = "";
    const tk = appear(t, tp - 0.1, 0.4, ease.out);
    const S1 = 0.8, Y1 = 850;
    [PH_L, PH_R].forEach((x, i) => {
      const content = statusBar() + (i === 0 ? dotAt(ORANGE, oK, t) : dotAt(GREEN, gK, t)) +
        (tk > 0 ? `<rect x="-80" y="-182" width="160" height="34" rx="14" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="8 7" opacity="${tk * (1 - off * 0.6)}"/>` : "");
      svg += at(phone({ content, glow: i === 0 ? (oK > 0.5 ? ORANGE : null) : (gK > 0.5 ? GREEN : null) }), x, Y1, { s: S1 });
    });
    svg += lbl("iPhone", PH_L, 1050, 36, C.ink, appear(t, ip - 0.1, 0.3, ease.out));
    svg += lbl("Android", PH_R, 1050, 36, C.ink, appear(t, an - 0.1, 0.3, ease.out));
    // zoom lenses over each phone's top corner
    const lo = appear(t, or, 0.4) * (1 - off), lg = appear(t, gr, 0.4) * (1 - off);
    svg += at(lens(ORANGE, lo, t, mic(C.ink), 80), PH_L + 90, 560);
    svg += at(lens(GREEN, lg, t, g(mic(C.ink), { x: -26, s: 0.8 }) + g(cam(C.ink), { x: 32, s: 0.7 }), 80), PH_R + 90, 560);
    svg += lbl("orange = mic", PH_L, 1092, 30, ORANGE, appear(t, mc - 0.1, 0.3, ease.out) * (1 - off * 0.5));
    svg += lbl("green = mic or camera", PH_R, 1092, 30, GREEN, appear(t, gr + 0.15, 0.3, ease.out) * (1 - off * 0.5));
    // no dot, no app listening
    const nk = appear(t, th - 0.1, 0.4);
    if (nk > 0) svg += at(`<rect x="-300" y="-46" width="600" height="92" rx="46" fill="${C.bg2}" stroke="${C.ink}" stroke-width="5"/>` +
      lbl("no dot = no app on the mic", 30, 13, 38, C.ink) + g(okBadge(prog(t, th, th + 0.4), 26), { x: -250 }), 540, 560, { s: nk });
    return { top: pill("STEP 1", ORANGE) + headline(`Watch the ${hi("dot")}`, 84), topO: appear(t, s1, 0.3, ease.out), svg, glow: off > 0.5 ? C.blue : ORANGE };
  }

  // ---------------- Step 2: swipe down; Android shows which app; iPhone's Control Center says an app recently used it ----------------
  if (t < s3) {
    const sw = T.word("s2", "swipe"), an = T.word("s2", "Android"), tp = T.word("s2", "tap"), wh = T.word("s2", "which"),
      ip = T.word("s2", "iPhone"), cc = T.word("s2", "Control"), rc = T.word("s2", "recently");
    const pd = ease.inOut(prog(t, sw - 0.05, sw + 0.6));
    const aCard = appear(t, wh - 0.15, 0.35, ease.out), iCard = appear(t, cc - 0.1, 0.35, ease.out);
    let svg = "";
    const S2 = 0.72, Y2 = 880;
    const iContent = statusBar() + dotAt(ORANGE, 1, t, false) + panel(pd);
    const aContent = statusBar() + dotAt(GREEN, 1, t, false) + panel(pd);
    svg += at(phone({ content: iContent, glow: iCard > 0.5 ? ORANGE : null }), PH_L, Y2, { s: S2 });
    svg += at(phone({ content: aContent, glow: aCard > 0.5 ? GREEN : null }), PH_R, Y2, { s: S2 });
    svg += lbl("iPhone", PH_L, 1060, 34, C.ink) + lbl("Android", PH_R, 1060, 34, C.ink);
    // swipe hands
    const hk = prog(t, sw - 0.2, sw + 0.7);
    if (hk > 0 && hk < 1) [PH_L, PH_R].forEach(x => { svg += at(hand(), x + 20, lerp(760, 900, ease.inOut(hk)), { s: 0.8, o: Math.sin(Math.PI * hk) }); });
    // Android: tap the indicator
    const tk = prog(t, tp - 0.1, tp + 0.5);
    if (tk > 0 && tk < 1) svg += at(rings(t, 0.6, GREEN, 8, 44, 2), PH_R + DOT.x * S2, Y2 + DOT.y * S2, { o: 1 - tk }) +
      at(hand(), PH_R + DOT.x * S2 + 10, Y2 + DOT.y * S2 + 8, { s: 0.6, o: Math.sin(Math.PI * tk) });
    // callout cards above the phones (made-up examples)
    const card = (x, col, title, l2, l3, k) => k <= 0 ? "" : at(`<rect x="-215" y="-95" width="430" height="190" rx="28" fill="${C.bg2}" stroke="${col}" stroke-width="6"/>` +
      g(badge(g(mic(C.bg, 8), { s: 0.62 }), col, 34), { x: -158, y: -40 }) + lbl(title, -108, -28, 34, C.ink, 1, "start") +
      lbl(l2, 0, 30, 30, C.muted) + lbl(l3, 0, 70, 30, C.muted), x, 580, { s: k });
    svg += card(PH_L, ORANGE, "Control Center", "an app recently", "used the microphone", iCard);
    svg += card(PH_R, GREEN, "Voice Notes", "is using", "the microphone", aCard);
    [[PH_L, iCard, ORANGE], [PH_R, aCard, GREEN]].forEach(([x, k, col]) => {
      if (k > 0) svg += `<line x1="${x}" y1="680" x2="${x}" y2="${Y2 - 160}" stroke="${col}" stroke-width="5" stroke-dasharray="8 8" opacity="${k}"/>`;
    });
    svg += lbl("(example)", 540, 700, 26, C.muted, Math.max(aCard, iCard));
    return { top: pill("STEP 2", ORANGE) + headline(`Swipe ${hi("down")}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: aCard > 0 ? GREEN : C.blue };
  }

  // ---------------- Step 3: switch the mic off for apps that don't need it; iPhone: Settings > Privacy & Security > Microphone ----------------
  if (t < me) {
    const sw = T.word("s3", "switch"), dn = T.word("s3", "don't"), ip = T.word("s3", "iPhone"),
      se = T.word("s3", "Settings"), pr = T.word("s3", "Privacy"), mi = T.word("s3", "Microphone");
    let svg = "";
    // the list of apps with microphone access (made-up examples)
    const lk = appear(t, s3 + 0.1, 0.4);
    let list = `<rect x="-360" y="-200" width="720" height="400" rx="34" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>`;
    const rows = [["Voice Notes", "notes", C.blue, 1, "needs it"], ["Flashlight", "light", "#8B6CFF", 1 - ease.inOut(prog(t, sw + 0.1, sw + 0.45)), "off"], ["Game", "game", C.red, 1 - ease.inOut(prog(t, dn - 0.1, dn + 0.25)), "off"]];
    rows.forEach(([name, kind, col, on, tag], i) => {
      const y = -120 + i * 120;
      list += g(appIcon(kind, col), { x: -290, y }) + lbl(name, -230, y + 12, 36, C.ink, 1, "start");
      list += g(toggle(on), { x: 270, y });
      if (i > 0 && on < 0.5) list += lbl(tag, 170, y + 11, 28, C.muted, 1, "end");
      if (i < 2) list += `<line x1="-320" y1="${y + 60}" x2="320" y2="${y + 60}" stroke="${C.line}" stroke-width="3"/>`;
    });
    svg += at(list, 540, 840, { s: lk }) + lbl("(example apps)", 540, 1080, 26, C.muted, lk);
    // the iPhone path
    svg += lbl("on iPhone:", 90, 520, 30, C.muted, appear(t, ip - 0.1, 0.3, ease.out), "start");
    const chips = [["Settings", se, 200], ["Privacy & Security", pr, 520], ["Microphone", mi, 860]];
    chips.forEach(([txt, w, x], i) => {
      const k = appear(t, w - 0.1, 0.35);
      if (k <= 0) return;
      const wd = txt.length * 17 + 50;
      svg += at(`<rect x="${-wd / 2}" y="-36" width="${wd}" height="72" rx="36" fill="${i === 2 ? ORANGE : C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
        lbl(txt, 0, 11, 30, i === 2 ? C.bg : C.ink), x, 580, { s: k });
      if (i > 0) svg += lbl("›", x - wd / 2 - 22, 592, 44, C.muted, k);
    });
    return { top: pill("STEP 3", ORANGE) + headline(`Switch it ${hi("off")}`, 84), topO: appear(t, s3, 0.3, ease.out), svg, glow: ORANGE };
  }

  // ---------------- Meta: says it doesn't use your microphone for ads; uses what you do in its apps + what businesses share ----------------
  if (t < ct) {
    const ms = T.word("meta", "Meta"), dn = T.word("meta", "doesn't"), us = T.word("meta", "uses"), dd = T.word("meta", "do"),
      bu = T.word("meta", "businesses"), sh = T.word("meta", "share");
    let svg = "";
    const top1 = 1 - ease.inOut(prog(t, us - 0.4, us)); // the mic part slides up and shrinks once the flow starts
    const mk = appear(t, ms - 0.1, 0.4);
    svg += at(badge(mic(C.ink), C.bg2, 90) + `<circle r="90" fill="none" stroke="${C.line}" stroke-width="5"/>` +
      (t > dn - 0.05 ? g(slash(78, prog(t, dn - 0.05, dn + 0.3)), {}) : ""), 540, lerp(560, 760, top1), { s: mk * lerp(0.62, 1.15, top1) });
    svg += lbl("not used for ads", 540, lerp(652, 930, top1), lerp(30, 40, top1), C.ink, appear(t, dn + 0.1, 0.35, ease.out));
    // flow into an ad
    const fk = appear(t, us - 0.1, 0.4);
    if (fk > 0) {
      const ak = appear(t, dd - 0.1, 0.35), bk = appear(t, bu - 0.1, 0.35);
      svg += at(`<rect x="-150" y="-80" width="300" height="160" rx="26" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
        g(heart(), { x: -60, y: -12 }) + g(`<circle r="12" fill="${C.ink}"/><circle r="30" fill="none" stroke="${C.ink}" stroke-width="5"/>`, { x: 50, y: -12 }) +
        lbl("in its apps", 0, 58, 30, C.ink), 260, 780, { s: ak });
      svg += at(`<rect x="-150" y="-80" width="300" height="160" rx="26" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
        g(bag(C.blue), { y: -8 }) + lbl("businesses share", 0, 58, 30, C.ink), 260, 990, { s: bk });
      const ck = appear(t, us + 0.1, 0.4);
      svg += at(adCard(1, 200), 810, 880, { s: 1.15 * ck });
      svg += lbl("ads", 810, 1010, 36, ORANGE, ck);
      [[780, ak, dd], [990, bk, sh]].forEach(([y, k, w]) => {
        const p = prog(t, w, w + 0.6);
        if (k > 0) svg += `<path d="M 420 ${y} C 560 ${y} 560 880 680 880" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-dasharray="${p * 420} 1000" opacity="${k}"/>`;
      });
    }
    return { top: headline(`Meta says: ${hi("not your mic")}`, 84), svg, glow: fk > 0 ? C.blue : ORANGE };
  }

  // ---------------- CTA: follow for one of these every day ----------------
  const fo = T.word("cta", "Follow"), ev = T.word("cta", "every");
  let svg = "";
  const fk = appear(t, fo - 0.1, 0.4);
  const press = Math.max(0, Math.sin(Math.PI * prog(t, fo + 0.4, fo + 0.8)));
  svg += at(`<rect x="-180" y="-56" width="360" height="112" rx="56" fill="${ORANGE}"/>` + lbl("+ Follow", 0, 16, 48, C.bg), 540, 620, { s: fk * (1 - 0.08 * press) });
  for (let i = 0; i < 7; i++) {
    const k = appear(t, ev - 0.2 + i * 0.07, 0.3);
    if (k <= 0) continue;
    const x = 540 + (i - 3) * 118;
    svg += at(`<rect x="-48" y="-60" width="96" height="120" rx="18" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      g(dotAt(i === 6 ? ORANGE : GREEN, 1, t, false), { x: -DOT.x, y: -DOT.y - 20 }) + `<rect x="-26" y="12" width="52" height="8" rx="4" fill="${C.muted}"/>`, x, 870, { s: k });
  }
  svg += lbl("one every day", 540, 1000, 36, C.ink, appear(t, ev, 0.35, ease.out));
  return { top: headline(`Follow for ${hi("one of these every day")}`, 84), svg, glow: ORANGE };
}

function COVER(T) {
  const t = 9.0;
  let svg = at(phone({ glow: ORANGE, content: statusBar() + dotAt(ORANGE, 1, t) }), 420, 860, { s: 1.15 });
  svg += at(lens(ORANGE, 1, t, mic(C.ink), 130), 760, 640);
  svg += `<path d="M 640 700 L ${420 + DOT.x * 1.15 + 14} ${860 + DOT.y * 1.15 + 8}" stroke="${ORANGE}" stroke-width="6" stroke-dasharray="10 10"/>`;
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #36", ORANGE) + headline(`Is your phone listening to you ${hi("for ads?")}`, 82),
    svg: g(svg, { y: 40 }), glow: ORANGE,
  };
}
