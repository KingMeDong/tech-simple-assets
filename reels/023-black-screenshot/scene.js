// Reel 023 — Why does your screenshot of a movie come out black?
// Idea: a phone plays a (made-up) film. The app's window is flagged SECURE, so a screenshot copy
// of the screen comes out black, an app's screen recording / screen share shows it blank, and
// protected video adds a second lock (protected memory). Rules = B, structure arm = steps.
// Sources (Android Developers): WindowManager.LayoutParams.FLAG_SECURE, Display (secure surfaces,
// protected buffers), MediaProjection, DisplayManager (non-secure virtual displays blank secure windows).
// Accuracy notes for the visuals: FLAG_SECURE applies to the whole app window, so the film fills
// the app window and the screenshot shows that whole window black; no status bar or other UI is
// shown as "captured". No real app, logo or streaming UI: the film is a generic landscape.

const PURPLE = "#8B6CFF";
const BLACK = "#000000";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

// ---------- the film (generic landscape), centred, w x h ----------
function film(t, w, h, id = "f") {
  const x0 = -w / 2, y0 = -h / 2;
  const cloud = ((t * 22) % (w + 160)) - 80;
  const sunY = y0 + h * 0.32 + Math.sin(t * 0.8) * 4;
  return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="18"/></clipPath>
    <g clip-path="url(#${id})">
      <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#2B4F8C"/>
      <rect x="${x0}" y="${y0 + h * 0.45}" width="${w}" height="${h * 0.55}" fill="#24447A"/>
      <circle cx="${x0 + w * 0.68}" cy="${sunY}" r="${w * 0.13}" fill="${C.accent}"/>
      <path d="M ${x0} ${y0 + h * 0.72} L ${x0 + w * 0.28} ${y0 + h * 0.46} L ${x0 + w * 0.5} ${y0 + h * 0.64} L ${x0 + w * 0.74} ${y0 + h * 0.4} L ${x0 + w} ${y0 + h * 0.66} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} Z" fill="#1A2F57"/>
      <path d="M ${x0} ${y0 + h * 0.86} L ${x0 + w * 0.36} ${y0 + h * 0.7} L ${x0 + w * 0.62} ${y0 + h * 0.82} L ${x0 + w} ${y0 + h * 0.72} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} Z" fill="#13213D"/>
      <g transform="translate(${x0 + cloud} ${y0 + h * 0.2})" opacity="0.9">
        <ellipse cx="0" cy="0" rx="${w * 0.13}" ry="${w * 0.05}" fill="${C.ink}"/>
        <ellipse cx="${w * 0.08}" cy="${-w * 0.03}" rx="${w * 0.09}" ry="${w * 0.05}" fill="${C.ink}"/>
      </g>
      <rect x="${x0 + w * 0.1}" y="${y0 + h * 0.93}" width="${w * 0.8}" height="${Math.max(4, h * 0.012)}" rx="3" fill="${C.ink}" opacity="0.35"/>
      <rect x="${x0 + w * 0.1}" y="${y0 + h * 0.93}" width="${w * 0.8 * ((t * 0.02) % 1)}" height="${Math.max(4, h * 0.012)}" rx="3" fill="${C.accent}"/>
    </g>`;
}

// phone whose app window shows either the film or a blank (black) window
const SCR_W = 172, SCR_H = 372; // inner screen of lib phone()
function filmPhone(t, { blank = 0, glow = null, id = "p" } = {}) {
  let content = film(t, SCR_W, SCR_H, id);
  if (blank > 0) content += `<rect x="${-SCR_W / 2}" y="${-SCR_H / 2}" width="${SCR_W}" height="${SCR_H}" rx="18" fill="${BLACK}" opacity="${clamp(blank)}"/>`;
  return phone({ glow, content });
}

// screenshot copy: a rounded card the size of the screen, black inside (the app window is left out)
function shotCard(t, { k = 1, label = "screenshot" } = {}) {
  const w = SCR_W + 24, h = SCR_H + 24;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${C.ink}"/>
    <rect x="${-SCR_W / 2}" y="${-SCR_H / 2}" width="${SCR_W}" height="${SCR_H}" rx="18" fill="${BLACK}"/>
    ${lbl(label, 0, h / 2 + 52, 30, C.ink, k)}`;
}

function flash(k) { // white camera flash over a phone screen (k: 0..1..0)
  return `<rect x="${-SCR_W / 2}" y="${-SCR_H / 2}" width="${SCR_W}" height="${SCR_H}" rx="18" fill="#FFFFFF" opacity="${clamp(k)}"/>`;
}

function shield(color = C.blue, inner = "") { // ~120 high, centred
  return `<path d="M 0 -60 L 50 -40 L 50 4 C 50 34 26 52 0 62 C -26 52 -50 34 -50 4 L -50 -40 Z" fill="${color}"/>${inner}`;
}
function secureTag(k = 1) { // shield + SECURE label
  return g(at(shield(C.blue, at(lock(1, C.bg, 0.5), 0, -4)), 0, 0) +
    `<rect x="62" y="-28" width="196" height="56" rx="28" fill="${C.blue}"/>` + lbl("SECURE", 160, 12, 32, C.bg, 1, "middle", 800), { s: lerp(0.6, 1, k), o: k });
}
function appIcon(color = C.accent) { // generic app tile with a play triangle, ~120
  return `<rect x="-60" y="-60" width="120" height="120" rx="30" fill="${color}"/>
    <path d="M -16 -26 L 30 0 L -16 26 Z" fill="${C.bg}"/>`;
}
function recDot(t, o = 1) {
  const p = 0.65 + 0.35 * Math.sin(t * 6);
  return g(`<rect x="-92" y="-30" width="184" height="60" rx="30" fill="${C.bg2}" stroke="${C.red}" stroke-width="4"/>
    <circle cx="-56" cy="0" r="14" fill="${C.red}" opacity="${p}"/>` + lbl("REC", 14, 12, 32, C.ink, 1, "middle", 800), { o });
}
function chip(label, color = C.muted) { // processor chip, ~150 wide
  let s = `<rect x="-75" y="-60" width="150" height="120" rx="20" fill="${C.bg2}" stroke="${color}" stroke-width="7"/>`;
  for (let i = -2; i <= 2; i++) {
    s += `<line x1="${i * 24}" y1="-60" x2="${i * 24}" y2="-80" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<line x1="${i * 24}" y1="60" x2="${i * 24}" y2="80" stroke="${color}" stroke-width="7" stroke-linecap="round"/>`;
  }
  return s + lbl(label, 0, 12, 30, C.ink, 1, "middle", 800);
}
function memBox(k, t) { // protected memory block with a lock, ~300 wide
  let s = `<rect x="-150" y="-95" width="300" height="190" rx="26" fill="${C.bg2}" stroke="${PURPLE}" stroke-width="7"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const on = ((c + r * 2 + Math.floor(t * 3)) % 4) === 0;
    s += `<rect x="${-118 + c * 50}" y="${-62 + r * 42}" width="36" height="28" rx="6" fill="${on ? PURPLE : C.line}" opacity="${on ? 0.9 : 0.8}"/>`;
  }
  s += at(lock(k, PURPLE, 0.9), 150, -95);
  return s;
}

function SCENE(t, T) {
  const P = { x: 540, y: 820, s: 1.25 }; // main phone position

  // ---------------- Hook: film plays, screenshot flash, black copy slides out ----------------
  if (t < T.start("twist")) {
    const tShot = T.word("hook", "movie");
    const fl = t < tShot ? 0 : 1 - prog(t, tShot, tShot + 0.45);
    const out = appear(t, T.word("hook", "black") - 0.25, 0.5, ease.out);
    let svg = at(filmPhone(t, { id: "h" }) + flash(fl), lerp(P.x, 380, out), P.y, { s: P.s });
    if (out > 0) svg += at(shotCard(t, { k: out }), lerp(380, 760, out), lerp(860, 800, out), { s: lerp(0.6, 0.95, out), o: out });
    return { top: headline(`Why does your screenshot of a movie ${hi("come out black?", C.accent)}`, 84), svg, glow: C.blue };
  }

  // ---------------- Twist: not broken; on Android the app does it on purpose ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist"), tA = T.word("twist", "android");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const ok = appear(t, T.word("twist", "broken"), 0.4);
    const app = appear(t, tA, 0.45);
    let svg = at(filmPhone(t, { id: "t" }), 380, P.y, { s: P.s });
    svg += at(shotCard(t, { k: 1 }), 760, 800, { s: 0.95, o: 1 - app });
    svg += at(badge(check(C.bg, ok), C.green, 46), 480, 600, { s: lerp(0.5, 1, ok), o: ok });
    if (app > 0) {
      svg += at(appIcon(), 790, 690, { s: lerp(0.5, 1, app), o: app });
      const pr = appear(t, T.word("twist", "purpose"), 0.4, ease.out);
      svg += at(`<rect x="-170" y="-40" width="340" height="80" rx="40" fill="${C.bg2}" stroke="${C.accent}" stroke-width="5"/>` +
        lbl("on purpose", 0, 13, 36, C.accent), 790, 840, { s: lerp(0.6, 1, pr), o: pr });
      svg += `<path d="M 700 760 Q 600 790 ${lerp(700, 530, pr)} ${lerp(760, 800, pr)}" fill="none" stroke="${C.accent}" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round" opacity="${pr}"/>`;
    }
    const swap = t >= tA - 0.1;
    const top = swap
      ? pill("ANDROID", C.green) + headline(`The app does it ${hi("on purpose", C.accent)}`, 80)
      : headline(`Your phone ${hi("isn't broken", C.green)}`, 84);
    return { top, topO: swap ? appear(t, tA - 0.1, 0.25, ease.out) : inA, svg, glow: C.green };
  }

  // ---------------- STEP 1: the app window is flagged SECURE ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const lift = appear(t, T.word("s1", "window"), 0.6, ease.out); // the app window lifts out as a layer
    const sec = appear(t, T.word("s1", "secure"), 0.45);
    const code = appear(t, T.word("s1", "line"), 0.45);
    // phone body with the window layer lifted up-right
    let svg = at(phone({ content: "" }), 380, 860, { s: 1.15 });
    const lx = lerp(380, 600, lift), ly = lerp(860, 790, lift);
    svg += at(`<rect x="${-SCR_W / 2 - 6}" y="${-SCR_H / 2 - 6}" width="${SCR_W + 12}" height="${SCR_H + 12}" rx="22" fill="none" stroke="${sec > 0.5 ? C.blue : C.ink}" stroke-width="5" stroke-dasharray="${sec > 0.5 ? "0" : "12 8"}"/>` + film(t, SCR_W, SCR_H, "s1"), lx, ly, { s: 1.15 });
    svg += lbl("app window", lx + 125, ly + 10, 32, C.muted, lift * (1 - sec), "start");
    svg += at(secureTag(sec), lx + 160, ly - 110, { s: 0.8 });
    if (code > 0) svg += at(`<rect x="-250" y="-38" width="500" height="76" rx="18" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      `<text x="-222" y="12" class="svgt" style="font-family:monospace;font-size:30px;font-weight:700" fill="${C.ink}">window → <tspan fill="${C.blue}">FLAG_SECURE</tspan></text>`, 720, 1050, { s: lerp(0.7, 0.9, code), o: code });
    return { top: pill("STEP 1", C.blue) + headline(`The app marks its window ${hi("secure", C.blue)}`, 78), topO: inA, svg, glow: C.blue };
  }

  // ---------------- STEP 2: screenshot keeps the secure window out ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const tShot = T.word("s2", "screenshot");
    const fl = t < tShot ? 0 : 1 - prog(t, tShot, tShot + 0.4);
    const out = appear(t, tShot + 0.15, 0.55, ease.out);
    const keep = appear(t, T.word("s2", "keeps"), 0.4);
    let svg = at(filmPhone(t, { id: "s2" }) + flash(fl), 330, 860, { s: 1.1 });
    svg += at(secureTag(1), 300, 600, { s: 0.7 });
    if (out > 0) {
      // the copy: the secure window is left out -> black
      svg += at(shotCard(t, { k: out }), lerp(330, 760, out), 860, { s: lerp(0.7, 1.05, out), o: out });
      svg += at(badge(cross(C.bg), C.red, 34), 860, 630, { s: lerp(0.5, 1, keep), o: keep });
      svg += `<path d="M 470 860 L ${lerp(470, 600, out)} 860" stroke="${C.muted}" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 10" opacity="${out}"/>`;
    }
    return { top: pill("STEP 2", C.accent) + headline(`Screenshots ${hi("leave it out", C.accent)}`, 80), topO: inA, svg, glow: C.accent };
  }

  // ---------------- STEP 3: an app's screen recording / screen share shows it blank ----------------
  if (t < T.start("why")) {
    const a = T.start("s3");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const rec = appear(t, T.word("s3", "record"), 0.4);
    const share = appear(t, T.word("s3", "share"), 0.5, ease.out);
    const blank = appear(t, T.word("s3", "blank"), 0.4);
    let svg = at(filmPhone(t, { id: "s3" }), 300, 880, { s: 1.0 });
    svg += at(recDot(t, rec), 300, 620);
    if (share > 0) {
      // laptop showing the shared screen: the app window arrives blank
      const lap = `<rect x="-210" y="-140" width="420" height="270" rx="18" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>
        <rect x="-256" y="130" width="512" height="22" rx="11" fill="${C.ink}"/>
        <rect x="-62" y="-122" width="124" height="236" rx="12" fill="${BLACK}" stroke="${C.line}" stroke-width="3"/>`;
      svg += at(lap, 760, 880, { s: lerp(0.7, 1, share), o: share });
      svg += lbl("screen share", 760, 1080, 32, C.ink, share);
      svg += lbl("blank", 760, 890, 34, C.muted, blank);
      svg += `<path d="M 410 880 Q 480 820 ${lerp(410, 540, share)} ${lerp(880, 870, share)}" fill="none" stroke="${C.muted}" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round" opacity="${share}"/>`;
    }
    return { top: pill("STEP 3", PURPLE) + headline(`Recordings and screen shares ${hi("stay blank", PURPLE)}`, 76), topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Why: protected video, second lock ----------------
  if (t < T.start("pay")) {
    const a = T.start("why");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const dec = appear(t, T.word("why", "decoder"), 0.45);
    const mem = appear(t, T.word("why", "keeps"), 0.45);
    const memLock = appear(t, T.word("why", "memory"), 0.5, ease.out);
    const lockK = appear(t, T.word("why", "lock"), 0.5, ease.out);
    const top1 = 1 - appear(t, T.word("why", "decoder") - 0.2, 0.4, ease.out); // film card + lock move up and shrink
    let svg = at(`<g>${film(t, 300, 190, "wf")}</g>` + at(lock(lockK, PURPLE, 1.2), 150, -95), 540, lerp(640, 850, top1), { s: lerp(0.55, 1, top1), o: appear(t, a, 0.3, ease.out) * lerp(0.0, 1, Math.max(top1, 1 - dec)) });
    svg += at(chip("decoder", C.muted), 300, 900, { s: lerp(0.6, 1, dec), o: dec });
    // film frames flowing from the decoder into protected memory
    for (let i = 0; i < 4; i++) {
      const k = ((t * 0.7) + i / 4) % 1;
      if (dec > 0.5 && mem > 0.2) svg += at(`<rect x="-26" y="-18" width="52" height="36" rx="6" fill="#2B4F8C" stroke="${C.ink}" stroke-width="3"/><circle cx="10" cy="-4" r="7" fill="${C.accent}"/>`, lerp(390, 650, k), 900, { o: Math.min(1, (1 - k) * 3, k * 6) * mem });
    }
    svg += at(memBox(memLock, t), 760, 900, { s: lerp(0.6, 1, mem), o: mem });
    svg += lbl("protected memory", 760, 1040, 32, PURPLE, mem);
    return { top: headline(`Protected video: ${hi("a second lock", PURPLE)}`, 82), topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Payoff: not failing, protecting ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const inA = appear(t, a - 0.05, 0.3, ease.out);
    const prot = appear(t, T.word("pay", "protecting"), 0.45);
    let svg = at(shotCard(t, { k: 1 }), 330, 830, { s: 1.0 });
    svg += at(badge(cross(C.bg), C.red, 40), 330, 830, { o: 1 - prot, s: 1 });
    svg += at(filmPhone(t, { id: "py" }), 760, 830, { s: 1.0, o: prot });
    svg += at(shield(C.blue, at(check(C.bg, prot), 0, 0)), 760, 830, { s: lerp(0.6, 1, prot), o: prot });
    const top = t >= T.word("pay", "it's") - 0.1
      ? headline(`It's the app ${hi("protecting the picture", C.blue)}`, 82)
      : headline(`Not your phone ${hi("failing", C.red)}`, 84);
    return { top, topO: inA, svg, glow: prot > 0.5 ? C.blue : C.red };
  }

  // ---------------- CTA ----------------
  const a = T.start("cta");
  const inA = appear(t, a - 0.05, 0.3, ease.out);
  const wob = Math.sin(t * 18) * 4 * (1 - prog(t, a + 1.2, a + 1.6));
  let svg = at(filmPhone(t, { id: "c", blank: 1 }), 540, 840, { s: 1.15, r: wob });
  svg += at(`<rect x="-120" y="-40" width="240" height="80" rx="40" fill="${C.bg2}" stroke="${C.red}" stroke-width="5"/>` + lbl("broken?", 0, 13, 36, C.red), 760, 600, { o: inA });
  return {
    top: headline(`Send this to the friend who thinks their phone ${hi("is broken", C.accent)}`, 76),
    topO: inA, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = at(filmPhone(12, { id: "cv" }), 320, 930, { s: 1.15 });
  svg += `<path d="M 460 930 L 620 930" stroke="${C.muted}" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 10"/>`;
  svg += at(shield(C.blue, at(lock(1, C.bg, 0.5), 0, -4)), 540, 930, { s: 0.55 });
  svg += at(shotCard(12, { k: 1 }), 770, 930, { s: 1.1 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #23", C.blue) + headline(`Why does your screenshot of a movie ${hi("come out black?", C.accent)}`, 82),
    svg, glow: C.blue,
  };
}
