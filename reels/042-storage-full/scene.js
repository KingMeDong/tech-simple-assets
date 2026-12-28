// Reel 042 — Why is your phone storage full again?
// Idea: after the holidays the storage bar is red again. Before deleting anything, the phone's own storage screen
// shows what really fills it (step 1). Photos can stay, just smaller: with iCloud Photos, Optimize Storage keeps
// space-saving versions on the phone and the originals in iCloud; with a Google Photos backup the copies on the
// phone can go (step 2). Apps don't have to be deleted: offloading on iPhone frees the app's storage but keeps its
// documents and data; Android can archive rarely used apps and keeps the data (step 3).
// Rules = B (B1, B2, B3, B5/D9 everyday annoyance), structure arm = steps, CTA = topic (save), the topic-CTA arm of
// experiment 11. Sources: Apple Support 108429 (How to check the storage on your iPhone and iPad), 108782 (Set up and
// use iCloud Photos); Android Help 7431795 (Free up storage on your Android device).
// Accuracy notes for the visuals: phones, bars, tiles, toggle, cloud, folder and icons are our own drawings in the
// channel palette, not Apple's or Google's design. No logos. Category names are generic; the storage numbers are
// illustrations and labelled "(example)".

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);

const ORANGE = C.accent, GREEN = C.green, BLUE = C.blue, RED = C.red, PURPLE = "#A78BFA";

// ---------- drawings ----------
function chip(text, k, color = C.bg2, ink = C.ink, size = 34, w = null) {
  if (k <= 0) return "";
  const ww = w || Math.max(120, text.length * size * 0.56 + 48);
  return g(`<rect x="${-ww / 2}" y="-32" width="${ww}" height="64" rx="32" fill="${color}" stroke="${C.line}" stroke-width="4"/>` + lbl(text, 0, size * 0.36, size, ink), { s: k });
}
// a horizontal storage bar, centred; parts: [[fraction, color], ...]; fill 0..1 grows all parts
function storageBar(w, parts, fill = 1, h = 34) {
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.line}"/>`;
  let x = -w / 2;
  parts.forEach(([f, col]) => {
    const pw = w * f * fill;
    if (pw > 1) s += `<rect x="${x}" y="${-h / 2}" width="${pw}" height="${h}" fill="${col}"/>`;
    x += pw;
  });
  return `<clipPath id="sbclip${w}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}"/></clipPath><g clip-path="url(#sbclip${w})">${s}</g>`;
}
function miniPhoto(col = ORANGE, s = 1) { // tiny photo tile, ~60 wide
  return g(`<rect x="-30" y="-24" width="60" height="48" rx="9" fill="${col}"/>
    <path d="M-22 17 L-7 -2 L4 10 L10 4 L22 17 Z" fill="${C.ink}"/><circle cx="11" cy="-9" r="5" fill="${C.ink}"/>`, { s });
}
function appIcon(col = BLUE, k = 1, ghost = 0) { // 110 rounded tile with a generic glyph; ghost 0..1 turns it into a dashed outline
  const solid = 1 - ghost;
  return g(`<rect x="-55" y="-55" width="110" height="110" rx="28" fill="${col}" opacity="${solid}"/>
    <rect x="-55" y="-55" width="110" height="110" rx="28" fill="none" stroke="${C.muted}" stroke-width="5" stroke-dasharray="12 10" opacity="${ghost}"/>
    <circle r="22" fill="${C.ink}" opacity="${0.9 * solid + 0.4 * ghost}"/><circle r="10" fill="${col}" opacity="${solid}"/>`, { s: k });
}
function folder(col = GREEN) { // ~130 wide
  return `<path d="M -64 -40 H -18 L -6 -28 H 64 Q 70 -28 70 -22 V 44 Q 70 50 64 50 H -64 Q -70 50 -70 44 V -34 Q -70 -40 -64 -40 Z" fill="${col}"/>
    <rect x="-46" y="-6" width="92" height="10" rx="5" fill="${C.bg}" opacity="0.5"/><rect x="-46" y="14" width="64" height="10" rx="5" fill="${C.bg}" opacity="0.5"/>`;
}
function cloud(col = C.ink, fill = C.bg2) { // ~300 wide
  return `<path d="M -120 60 Q -170 60 -170 15 Q -170 -30 -120 -30 Q -110 -90 -45 -90 Q 10 -90 30 -50 Q 50 -70 85 -65 Q 135 -55 135 -10 Q 175 -5 175 30 Q 175 60 135 60 Z" fill="${fill}" stroke="${col}" stroke-width="7" stroke-linejoin="round"/>`;
}
function archiveBox(col = C.muted) { // ~120 wide
  return `<rect x="-60" y="-50" width="120" height="30" rx="8" fill="${col}"/>
    <rect x="-52" y="-20" width="104" height="72" rx="8" fill="none" stroke="${col}" stroke-width="7"/>
    <rect x="-18" y="-6" width="36" height="12" rx="6" fill="${col}"/>`;
}
function trash(col = C.muted) {
  return `<rect x="-34" y="-44" width="68" height="10" rx="5" fill="${col}"/><rect x="-12" y="-54" width="24" height="12" rx="4" fill="${col}"/>
    <path d="M -28 -28 H 28 L 22 44 Q 21 50 15 50 H -15 Q -21 50 -22 44 Z" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round"/>`;
}
function bookmark(col = ORANGE) { return `<path d="M -38 -60 H 38 V 62 L 0 34 L -38 62 Z" fill="${col}"/>`; }
function toggle(on, k = 1) { // ~96 x 52
  const x = lerp(-22, 22, on), col = on > 0.5 ? GREEN : C.line;
  return g(`<rect x="-48" y="-26" width="96" height="52" rx="26" fill="${col}"/><circle cx="${x}" cy="0" r="21" fill="${C.ink}"/>`, { s: k });
}
function row(text, k, right = "", w = 620) { // a settings-like row (our own drawing)
  if (k <= 0) return "";
  return g(`<rect x="${-w / 2}" y="-44" width="${w}" height="88" rx="22" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
    lbl(text, -w / 2 + 34, 12, 34, C.ink, 1, "start") + right, { s: k });
}
const FULL = [[0.46, ORANGE], [0.24, BLUE], [0.14, GREEN], [0.12, C.muted]]; // illustration: 96% used
function phoneWithBar(fill, barCol = null, extra = "") {
  const parts = barCol ? [[0.96 * fill, barCol]] : FULL;
  return phone({ glow: fill > 0.9 ? RED : null, content: g(storageBar(150, parts, barCol ? 1 : fill, 22), { y: 150 }) + extra });
}

function SCENE(t, T) {
  const tw = T.start("twist"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), ct = T.start("cta");

  // ---------------- Hook: holiday photos pour in, the bar turns red ----------------
  if (t < tw) {
    const fu = T.word("hook", "full"), ag = T.word("hook", "again");
    const fill = lerp(0.55, 1, ease.inOut(prog(t, 0.1, fu + 0.2)));
    let svg = at(phoneWithBar(fill, fill > 0.9 ? RED : ORANGE), 380, 830, { s: 1.1 * appear(t, 0, 0.35) });
    // photos rain into the phone
    for (let i = 0; i < 7; i++) {
      const t0 = 0.05 + i * 0.2, r = prog(t, t0, t0 + 0.7);
      if (r <= 0 || r >= 1) continue;
      const x = 380 + (i % 2 ? 1 : -1) * (30 + 30 * (i % 3));
      svg += at(miniPhoto([ORANGE, BLUE, GREEN, PURPLE][i % 4], 1.3), x, lerp(540, 800, ease.inOut(r)), { o: 1 - r * 0.6, r: (i % 2 ? 8 : -8) });
    }
    svg += at(chip("storage almost full", appear(t, ag - 0.1, 0.35), RED, C.ink, 32, 380), 760, 760);
    return { top: headline(`Why is your phone storage ${hi("full", RED)} again?`, 84), svg, glow: fill > 0.9 ? RED : ORANGE };
  }

  // ---------------- Twist: the phone already knows (a magnifier over the coloured bar) ----------------
  if (t < s1) {
    const kn = T.word("twist", "knows"), fi = T.word("twist", "filling");
    let svg = "";
    const pk = appear(t, tw, 0.35);
    svg += at(phoneWithBar(1), 330, 860, { s: 1.12 * pk });
    // the big bar beside it: segments appear as "?"
    const bk = appear(t, kn - 0.2, 0.4);
    svg += at(storageBar(420, FULL, ease.out(prog(t, kn - 0.2, kn + 0.5)), 44), 760, 760, { s: bk });
    const qs = [[ORANGE, -150], [BLUE, -10], [GREEN, 85], [C.muted, 150]];
    qs.forEach(([col, dx], i) => svg += lbl("?", 760 + dx, 850, 54, col, appear(t, fi - 0.1 + i * 0.08, 0.3, ease.out)));
    // magnifier
    const mk = appear(t, kn, 0.4);
    if (mk > 0) svg += at(`<circle r="70" fill="none" stroke="${C.ink}" stroke-width="12"/><path d="M 50 50 L 110 110" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/>`, 700 + 40 * Math.sin(t * 2), 760, { s: mk });
    return { top: headline(`Your phone already ${hi("knows")}`, 88), svg, glow: C.blue };
  }

  // ---------------- Step 1: look before you delete: the storage screen ----------------
  if (t < s2) {
    const de = T.word("s1", "delete"), ip = T.word("s1", "iPhone"), se = T.word("s1", "Settings"), ge = T.word("s1", "General"),
      an = T.word("s1", "Android"), th = T.word("s1", "then"), yo = T.word("s1", "You'll"), re = T.word("s1", "really");
    let svg = "";
    const listOn = prog(t, yo - 0.3, yo + 0.1); // the list appears under the paths
    const shift = 0;
    // a hand hovering over a delete key, held back
    const dk = appear(t, s1 + 0.2, 0.35) * (1 - prog(t, yo - 0.4, yo));
    if (dk > 0) {
      svg += at(trash(RED), 540, 860, { s: 1.8 * dk });
      svg += lbl("not yet", 540, 1010, 44, RED, prog(t, de - 0.1, de + 0.2) * dk);
    }
    // iPhone path
    const y1 = 585 + shift;
    svg += lbl("iPhone", 110, y1 - 52, 30, C.muted, appear(t, ip - 0.1, 0.3, ease.out), "start", 700);
    svg += at(chip("Settings", appear(t, se - 0.1, 0.35), C.bg2, C.ink, 30, 170), 195, y1);
    svg += lbl("›", 300, y1 + 12, 40, C.muted, appear(t, ge - 0.2, 0.3, ease.out));
    svg += at(chip("General", appear(t, ge - 0.1, 0.35), C.bg2, C.ink, 30, 160), 395, y1);
    svg += lbl("›", 495, y1 + 12, 40, C.muted, appear(t, ge + 0.3, 0.3, ease.out));
    svg += at(chip("iPhone Storage", appear(t, ge + 0.4, 0.35), ORANGE, C.bg, 30, 270), 650, y1);
    // Android path
    const y2 = 705 + shift;
    svg += lbl("Android", 110, y2 - 52, 30, C.muted, appear(t, an - 0.1, 0.3, ease.out), "start", 700);
    svg += at(chip("Settings", appear(t, an + 0.5, 0.35), C.bg2, C.ink, 30, 170), 195, y2);
    svg += lbl("›", 300, y2 + 12, 40, C.muted, appear(t, th - 0.1, 0.3, ease.out));
    svg += at(chip("Storage", appear(t, th, 0.35), GREEN, C.bg, 30, 170), 395, y2);
    // the list
    if (listOn > 0) {
      const lk = appear(t, yo - 0.1, 0.4);
      let card = `<rect x="-380" y="-165" width="760" height="330" rx="34" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>`;
      card += g(storageBar(680, FULL, ease.out(prog(t, yo, yo + 0.8)), 36), { y: -112 });
      const items = [["Photos & videos", "46%", ORANGE], ["Apps", "24%", BLUE], ["Messages", "14%", GREEN], ["System & other", "12%", C.muted]];
      items.forEach(([name, pct, col], i) => {
        const ik = appear(t, yo + 0.25 + i * 0.18, 0.3, ease.out);
        const y = -50 + i * 50;
        card += `<rect x="-340" y="${y - 14}" width="28" height="28" rx="7" fill="${col}" opacity="${ik}"/>`;
        card += lbl(name, -296, y + 11, 30, C.ink, ik, "start");
        card += lbl(pct, 340, y + 11, 30, col, ik, "end");
      });
      card += lbl("(example)", 340, 148, 22, C.muted, lk, "end", 700);
      svg += at(card, 540, 940, { s: lk });
      // highlight the biggest row on "really"
      const hk = appear(t, re - 0.1, 0.35, ease.out);
      if (hk > 0) svg += `<rect x="${540 - 365}" y="${940 - 50 - 28}" width="730" height="56" rx="18" fill="none" stroke="${ORANGE}" stroke-width="5" opacity="${hk}"/>`;
    }
    return { top: pill("STEP 1", ORANGE) + headline(`Look ${hi("before")} you delete`, 74), topO: appear(t, s1, 0.3, ease.out), svg, glow: listOn > 0.5 ? ORANGE : C.blue };
  }

  // ---------------- Step 2: keep your photos, just smaller ----------------
  if (t < s3) {
    const sm = T.word("s2", "smaller"), ic = T.word("s2", "iCloud"), tu = T.word("s2", "turn"), op = T.word("s2", "Optimize"),
      sp = T.word("s2", "space-saving"), or = T.word("s2", "originals"), ba = T.word("s2", "Backed"), go = T.word("s2", "Google"),
      dl = T.word("s2", "delete"), co = T.word("s2", "copies");
    let svg = "";
    const part2 = prog(t, ba - 0.3, ba + 0.1); // Google Photos half
    const k1 = 1 - part2;
    const cols = [ORANGE, BLUE, GREEN, PURPLE, ORANGE, BLUE];
    if (k1 > 0) {
      // the toggle row
      const on = ease.inOut(prog(t, op + 0.1, op + 0.5));
      svg += at(row("Optimize Storage", appear(t, tu - 0.1, 0.35), g(toggle(on), { x: 240 })), 540, 590, { o: k1 });
      svg += lbl("iCloud Photos", 540, 525, 28, C.muted, appear(t, ic - 0.1, 0.3, ease.out) * k1, "middle", 700);
      // photos in the phone shrink on "space-saving"
      const shr = ease.inOut(prog(t, sp - 0.1, sp + 0.6));
      let content = "";
      for (let i = 0; i < 6; i++) {
        const cx = -45 + (i % 2) * 90, cy = -110 + Math.floor(i / 2) * 95;
        content += g(miniPhoto(cols[i], lerp(1.3, 0.75, shr)), { x: cx, y: cy });
      }
      content += g(storageBar(150, [[lerp(0.96, 0.6, shr), lerp(0, 1, shr) > 0.5 ? GREEN : RED]], 1, 22), { y: 165 });
      svg += at(phone({ glow: shr > 0.5 ? GREEN : null, content }), 300, 880, { s: 1.0 * appear(t, s2 + 0.1, 0.35), o: k1 });
      svg += lbl("space-saving versions", 300, 1104, 28, C.ink, appear(t, sp, 0.35, ease.out) * k1, "middle", 700);
      // cloud with the full-size originals
      const ck = appear(t, ic - 0.05, 0.4);
      svg += at(cloud(C.ink), 790, 820, { s: 1.05 * ck, o: k1 });
      const ok = prog(t, or - 0.4, or + 0.3);
      for (let i = 0; i < 3; i++) {
        const fly = ease.out(prog(t, or - 0.4 + i * 0.12, or + 0.2 + i * 0.12));
        if (fly <= 0) continue;
        svg += at(miniPhoto(cols[i], 1.35), lerp(320, 715 + i * 75, fly), lerp(880, 820, fly), { o: k1 });
      }
      svg += lbl("originals", 790, 950, 34, C.ink, ok * k1);
    }
    if (part2 > 0) {
      const pk = appear(t, ba - 0.1, 0.4);
      // phone copies on the left, the backup cloud on the right with a check
      const gone = ease.inOut(prog(t, dl - 0.1, co + 0.4));
      let content = "";
      for (let i = 0; i < 6; i++) {
        const cx = -45 + (i % 2) * 90, cy = -110 + Math.floor(i / 2) * 95;
        content += g(miniPhoto(cols[i], 1.3), { x: cx, y: cy, o: 1 - gone });
      }
      content += g(storageBar(150, [[lerp(0.96, 0.45, gone), gone > 0.5 ? GREEN : RED]], 1, 22), { y: 165 });
      svg += at(phone({ glow: gone > 0.5 ? GREEN : null, content }), 300, 860, { s: 1.05 * pk });
      svg += at(cloud(GREEN), 790, 760, { s: pk });
      svg += at(okBadge(appear(t, go, 0.4), 34), 790, 755, { s: pk });
      svg += lbl("backed up", 790, 870, 34, GREEN, appear(t, go - 0.1, 0.35, ease.out));
      // trash on "delete the copies"
      const tk = appear(t, dl - 0.1, 0.35);
      if (tk > 0) svg += at(trash(C.muted), 790, 965, { s: 0.9 * tk });
      svg += lbl("delete the copies", 790, 1058, 30, C.ink, appear(t, co - 0.2, 0.35, ease.out), "middle", 700);
      svg += lbl("on your phone", 790, 1094, 30, C.ink, appear(t, co - 0.1, 0.35, ease.out), "middle", 700);
    }
    return { top: pill("STEP 2", ORANGE) + headline(`Photos, ${hi("just smaller")}`, 84), topO: appear(t, s2, 0.3, ease.out), svg, glow: GREEN };
  }

  // ---------------- Step 3: offload, don't delete ----------------
  if (t < ct) {
    const ol = T.word("s3", "Offloading"), fr = T.word("s3", "frees"), dc = T.word("s3", "documents"), an = T.word("s3", "Android"),
      ar = T.word("s3", "archive"), ra = T.word("s3", "rarely"), ke = T.word("s3", "your"), da = T.word("s3", "too");
    let svg = "";
    // iPhone side (left)
    const ik = appear(t, s3 + 0.2, 0.35);
    const ghost = ease.inOut(prog(t, fr - 0.1, fr + 0.5));
    svg += lbl("iPhone: Offload", 300, 560, 34, C.ink, appear(t, ol - 0.1, 0.35, ease.out));
    svg += at(appIcon(BLUE, 1, ghost), 300, 700, { s: 1.2 * ik });
    svg += lbl("app removed", 300, 820, 28, C.muted, ghost, "middle", 700);
    const fk = appear(t, dc - 0.2, 0.4);
    svg += at(folder(GREEN), 300, 960, { s: fk });
    if (fk > 0) svg += at(okBadge(appear(t, dc + 0.1, 0.35), 26), 370, 920);
    svg += lbl("documents &amp; data kept", 300, 1070, 28, GREEN, appear(t, dc, 0.35, ease.out), "middle", 700);
    // Android side (right)
    const ak = appear(t, an - 0.1, 0.35);
    const arch = ease.inOut(prog(t, ar - 0.1, ar + 0.5));
    svg += lbl("Android: Archive", 780, 560, 34, C.ink, ak);
    svg += at(appIcon(PURPLE, 1, arch * 0.85), 780, 700, { s: 1.2 * ak });
    svg += at(archiveBox(C.muted), 780, 700, { s: 0.7 * arch, o: arch });
    svg += lbl("rarely used", 780, 820, 28, C.muted, appear(t, ra, 0.35, ease.out), "middle", 700);
    const dk = appear(t, ke - 0.1, 0.4);
    svg += at(folder(GREEN), 780, 960, { s: dk });
    if (dk > 0) svg += at(okBadge(appear(t, da, 0.35), 26), 850, 920);
    svg += lbl("your data kept", 780, 1070, 28, GREEN, appear(t, da, 0.35, ease.out), "middle", 700);
    // divider
    svg += `<path d="M 540 620 V 1080" stroke="${C.line}" stroke-width="4" stroke-dasharray="10 12" opacity="${ak}"/>`;
    return { top: pill("STEP 3", ORANGE) + headline(`${hi("Offload")}, don't delete`, 80), topO: appear(t, s3, 0.3, ease.out), svg, glow: GREEN };
  }

  // ---------------- CTA: save this for the next "Storage Almost Full" alert ----------------
  const sv = T.word("cta", "Save"), ne = T.word("cta", "next"), al = T.word("cta", "alert");
  let svg = "";
  const pk = appear(t, ct, 0.35);
  const drop = ease.inOut(prog(t, ne, al + 0.3));
  svg += at(phoneWithBar(lerp(1, 0.57, drop), drop > 0.5 ? GREEN : RED), 400, 860, { s: 1.05 * pk });
  const bk = appear(t, sv, 0.4);
  svg += at(bookmark(ORANGE), 780, 760 + 8 * Math.sin(t * 3), { s: 1.2 * bk });
  svg += at(chip("storage almost full", appear(t, ne - 0.1, 0.35), drop > 0.5 ? C.bg2 : RED, drop > 0.5 ? C.muted : C.ink, 30, 360), 780, 950);
  return { top: headline(`Save this for your next ${hi("Storage Almost Full", RED)} alert`, 80), svg, glow: ORANGE };
}

function COVER(T) {
  let svg = at(phoneWithBar(1, RED), 380, 860, { s: 1.25 });
  for (let i = 0; i < 5; i++) svg += at(miniPhoto([ORANGE, BLUE, GREEN, PURPLE, ORANGE][i], 1.6), 720 + (i % 2) * 90, 620 + i * 85, { r: (i % 2 ? 9 : -9) });
  svg += at(chip("storage almost full", 1, RED, C.ink, 32, 380), 540, 1180);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #42", ORANGE) + headline(`Why is your phone storage ${hi("full", RED)} again?`, 84),
    svg: g(svg, { y: 20 }), glow: RED,
  };
}
