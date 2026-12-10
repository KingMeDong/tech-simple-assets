// Reel 026 — Is your smart speaker always listening?
// Idea: a generic smart speaker (no brand design) with a tiny "on-device check" gate in front of it.
// Everyday sound bubbles bounce off the gate and dissolve (not sent, not saved). Only the wake phrase
// opens the gate: the top lights flash and a stream goes up to a cloud ("Google's servers"). A sound-alike
// from a TV opens it too. Payoff: the mic switch turns orange (can't listen) and a generic "My Activity"
// card deletes rows and switches on auto-delete. Facts arm: no step labels.
// Everything follows Google's Nest Help pages (7072285 privacy, 7072889 touch controls).

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const PURPLE = "#9B7BFF";
const ORANGE = C.accent;

// ---------- icons ----------
// generic cylinder speaker, centred; mode: "idle" (dim white), "flash" (pulsing white), "off" (orange)
function speaker(t, mode = "idle", k = 1) {
  let s = `<rect x="-118" y="-118" width="236" height="250" rx="58" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    const x = -78 + c * 31 + (r % 2) * 15;
    if (x > 85) continue;
    s += `<circle cx="${x}" cy="${-52 + r * 34}" r="5.5" fill="${C.line}"/>`;
  }
  s += `<ellipse cx="0" cy="-118" rx="118" ry="32" fill="${C.screen}" stroke="${C.ink}" stroke-width="8"/>`;
  for (let i = 0; i < 4; i++) {
    const x = -45 + i * 30;
    let col = C.ink, op = 0.28;
    if (mode === "flash") { op = lerp(0.28, 1, k * (0.55 + 0.45 * Math.sin(t * 13 - i * 1.4))); }
    if (mode === "off") { col = ORANGE; op = lerp(0.28, 1, k); }
    if (mode !== "idle" && k > 0.05) s += `<circle cx="${x}" cy="-118" r="20" fill="${col}" opacity="${op * 0.35}"/>`;
    s += `<circle cx="${x}" cy="-118" r="9" fill="${col}" opacity="${op}"/>`;
  }
  return s;
}
// the on-device check: a small chip with an ear-shaped wave mark; state: 0 neutral, 1 open (green), -1 rejected
function gate(state = 0, label = true, o = 1) {
  const col = state > 0 ? C.green : state < 0 ? C.red : C.muted;
  let s = `<rect x="-86" y="-60" width="172" height="120" rx="22" fill="${C.bg2}" stroke="${col}" stroke-width="7"/>`;
  for (let i = 0; i < 7; i++) {
    const h = [16, 34, 52, 64, 46, 30, 18][i];
    s += `<rect x="${-57 + i * 17}" y="${-h / 2 - 6}" width="9" height="${h}" rx="4.5" fill="${col}"/>`;
  }
  if (label) s += lbl("check", 0, 46, 24, col, 1, "middle", 800);
  return g(s, { o });
}
function bubble(text, w, color = C.ink, o = 1, s = 1) {
  return g(`<rect x="${-w / 2}" y="-36" width="${w}" height="72" rx="36" fill="${C.bg2}" stroke="${color}" stroke-width="5"/>
    <path d="M ${w / 2 - 54} 32 L ${w / 2 - 20} 58 L ${w / 2 - 22} 30 Z" fill="${C.bg2}" stroke="${color}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="${w / 2 - 58}" y="22" width="42" height="12" fill="${C.bg2}"/>` +
    lbl(text, 0, 11, 31, color, 1, "middle", 800), { o, s });
}
function cloud(color = C.muted, o = 1) {
  return g(`<path d="M -96 40 Q -132 40 -132 8 Q -132 -26 -96 -28 Q -88 -70 -40 -70 Q -4 -96 34 -66 Q 82 -84 100 -36 Q 136 -30 134 6 Q 132 40 96 40 Z" fill="${C.bg2}" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>`, { o });
}
function tvSet(color = C.ink) {
  return `<rect x="-110" y="-74" width="220" height="140" rx="16" fill="${C.screen}" stroke="${color}" stroke-width="8"/>
    <line x1="-40" y1="82" x2="40" y2="82" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <line x1="0" y1="66" x2="0" y2="82" stroke="${color}" stroke-width="8"/>`;
}
function micSwitch(k, color) { // k 0 on (white), 1 off (orange); centred, 200 x 90
  const c = k > 0.5 ? ORANGE : C.ink;
  return `<rect x="-100" y="-45" width="200" height="90" rx="45" fill="${k > 0.5 ? "rgba(255,122,69,0.25)" : C.bg2}" stroke="${c}" stroke-width="7"/>
    <circle cx="${lerp(-55, 55, ease.inOut(clamp(k)))}" cy="0" r="32" fill="${c}"/>`;
}
function trash(color = C.muted) {
  return `<path d="M -22 -18 H 22 L 18 28 H -18 Z" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>
    <line x1="-28" y1="-18" x2="28" y2="-18" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -9 -18 V -27 H 9 V -18" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>`;
}
function clockIcon(color = C.green, t = 0) {
  return `<circle r="26" fill="none" stroke="${color}" stroke-width="6"/>
    <line x1="0" y1="0" x2="${Math.sin(t * 3) * 16}" y2="${-Math.cos(t * 3) * 16}" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="10" y2="6" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
}
// waveform strip: bars scroll left; returns svg for x0..x1 at y
function waveStrip(t, x0, x1, y, o = 1, speed = 90) {
  let s = "";
  const step = 18;
  const off = (t * speed) % step;
  for (let x = x0 - off; x < x1; x += step) {
    if (x < x0) continue;
    const i = Math.floor((x + t * speed) / step);
    const h = 18 + 46 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6));
    s += `<rect x="${x}" y="${y - h / 2}" width="9" height="${h}" rx="4.5" fill="${C.blue}" opacity="${o * 0.85}"/>`;
  }
  return s;
}
// dots going up from (x, y0) to (x, y1)
function upStream(t, x, y0, y1, o = 1, color = C.green) {
  let s = `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${color}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round" opacity="${o * 0.7}"/>`;
  for (let i = 0; i < 3; i++) {
    const k = ((t / 0.9) + i / 3) % 1;
    s += `<circle cx="${x}" cy="${lerp(y0, y1, k)}" r="11" fill="${color}" opacity="${o * (k < 0.9 ? 1 : (1 - k) * 10)}"/>`;
  }
  return s;
}

// layout used from the twist to the false-wake beat
const SPK = { x: 800, y: 930 }, GATE = { x: 520, y: 930 }, CLOUD = { x: 800, y: 600 };
function deviceBox(o = 1) {
  return `<rect x="400" y="740" width="560" height="350" rx="36" fill="none" stroke="${C.green}" stroke-width="5" stroke-dasharray="14 12" opacity="${clamp(o)}"/>` +
    lbl("ON THE DEVICE", 520, 1066, 26, C.green, o, "middle", 800);
}
function cloudBlock(t, sendK, blocked, o = 1, lit = 0) {
  let s = at(cloud(lit > 0.5 ? C.green : C.muted), CLOUD.x, CLOUD.y - 6, { o, s: 1.12 });
  s += lbl("Google's", CLOUD.x, CLOUD.y - 8, 25, lit > 0.5 ? C.ink : C.muted, o, "middle", 800);
  s += lbl("servers", CLOUD.x, CLOUD.y + 22, 25, lit > 0.5 ? C.ink : C.muted, o, "middle", 800);
  return s;
}

const HOOK_TOP = () => headline(`Is your smart speaker ${hi("always listening?")}`, 92);

function SCENE(t, T) {
  // ---------------- Hook: sounds drift into a speaker ----------------
  if (t < T.start("twist")) {
    const k = ease.out(clamp(0.35 + t * 0.7));
    const words = [["what's for dinner?", 330, -1], ["la la la", 210, 1], ["ha ha", 170, -1], ["call mom", 220, 1]];
    let svg = at(speaker(t, "idle"), 540, 880, { s: lerp(1.1, 1.3, k) });
    words.forEach(([w, bw, side], i) => {
      const ph = ((t * 0.55) + i / words.length) % 1;
      const x = side < 0 ? lerp(150, 262, ph) : lerp(930, 822, ph), y = 640 + i * 95 + Math.sin(t * 2 + i) * 12;
      svg += at(bubble(w, bw, C.muted, 1 - ph * 0.85, 0.75), x, y);
    });
    const q = appear(t, T.word("hook", "listening") - 0.1, 0.35);
    svg += lbl("?", 770, 730, 150, C.accent, q, "middle", 800);
    return { top: HOOK_TOP(), svg, glow: C.blue };
  }

  // ---------------- Twist: yes, but only for its wake phrase, on the device ----------------
  if (t < T.start("snip")) {
    const a = T.start("twist");
    const inA = ease.out(prog(t, a, a + 0.45));
    const slide = ease.inOut(prog(t, a, a + 0.6));
    let svg = at(speaker(t, "idle"), lerp(540, SPK.x, slide), lerp(880, SPK.y, slide), { s: lerp(1.3, 1, slide) });
    const gA = appear(t, T.word("twist", "only") - 0.05, 0.4);
    svg += at(gate(0), GATE.x, GATE.y, { s: gA, o: gA });
    const wp = appear(t, T.word("twist", "wake") - 0.05, 0.35, ease.out);
    svg += at(bubble("wake phrase?", 270, C.accent, wp, 0.9), GATE.x - 40, GATE.y - 150);
    const dv = ease.out(prog(t, T.word("twist", "device") - 0.2, T.word("twist", "device") + 0.3));
    svg += deviceBox(dv);
    const top = t < T.word("twist", "right") - 0.15 ? headline(`${hi("Yes.", C.green)} But only for ${hi("one phrase")}`, 88)
      : headline(`…checked ${hi("right on the device", C.green)}`, 88);
    return { top, topO: inA, svg, glow: C.green };
  }

  // ---------------- Snip: short snippets, a few seconds at a time, for "Hey Google" ----------------
  if (t < T.start("drop")) {
    const a = T.start("snip");
    const inA = ease.out(prog(t, a, a + 0.4));
    const sh = T.word("snip", "short"), few = T.word("snip", "few"), hey = T.word("snip", "Hey");
    let svg = deviceBox(1) + at(speaker(t, "idle"), SPK.x, SPK.y) + at(gate(0), GATE.x, GATE.y);
    // the sound strip above, scrolling into the check
    svg += g(waveStrip(t, 110, 970, 620), { o: inA });
    // a window that grabs one snippet after another
    const wk = ease.out(prog(t, sh - 0.2, sh + 0.3));
    const pulse = ((t - sh) / 1.6) % 1;
    const wx = 380;
    svg += g(`<rect x="${wx}" y="570" width="240" height="100" rx="18" fill="rgba(61,155,255,0.12)" stroke="${C.ink}" stroke-width="6"/>`, { o: wk });
    // snippet drops from the window into the check, again and again
    if (t > sh) {
      const dy = ease.inOut(clamp(pulse * 1.4));
      svg += g(`<rect x="${-55}" y="-22" width="110" height="44" rx="12" fill="${C.blue}" opacity="0.85"/>`, { x: wx + 120, y: lerp(620, GATE.y - 40, dy), o: (1 - clamp((pulse - 0.6) * 3)) * wk, s: lerp(1, 0.6, dy) });
    }
    const fk = appear(t, few - 0.1, 0.35, ease.out);
    svg += lbl("a few seconds", wx + 120, 545, 30, C.ink, fk, "middle", 800);
    const hk = appear(t, hey - 0.15, 0.35);
    svg += at(bubble("Hey Google?", 250, C.accent, hk, 0.9), GATE.x - 30, GATE.y - 150);
    const top = t < few - 0.2 ? headline(`Short ${hi("snippets")} of sound…`, 90)
      : headline(`…a few seconds at a time, for ${hi("one phrase")}`, 84);
    return { top, topO: inA, svg, glow: C.blue };
  }

  // ---------------- Drop: no wake phrase -> not sent, not saved ----------------
  if (t < T.start("wake")) {
    const a = T.start("drop");
    const inA = ease.out(prog(t, a, a + 0.4));
    const sent = T.word("drop", "sent"), saved = T.word("drop", "saved");
    let svg = deviceBox(1) + at(speaker(t, "idle"), SPK.x, SPK.y);
    // everyday bubbles hit the check and dissolve
    const items = [["what's for dinner?", 320], ["la la la", 200], ["ha ha", 160]];
    let rej = false;
    items.forEach(([w, bw], i) => {
      const t0 = a + 0.15 + i * 1.05, k = prog(t, t0, t0 + 0.8), d = prog(t, t0 + 0.8, t0 + 1.2);
      if (t < t0) return;
      if (k >= 1 && d < 1) rej = true;
      svg += at(bubble(w, bw, C.muted, 1 - d, lerp(0.9, 0.5, d)), lerp(150, GATE.x - 40, ease.out(k)), lerp(760 + i * 40, GATE.y - 20, ease.out(k)) - d * 40);
    });
    svg += at(gate(rej ? -1 : 0), GATE.x, GATE.y);
    // cloud with a blocked arrow
    svg += cloudBlock(t, 0, true, inA);
    svg += `<line x1="${SPK.x}" y1="${SPK.y - 150}" x2="${SPK.x}" y2="${CLOUD.y + 48}" stroke="${C.line}" stroke-width="7" stroke-dasharray="4 16" stroke-linecap="round" opacity="${inA}"/>`;
    const sk = appear(t, sent - 0.1, 0.35);
    svg += at(badge(cross(C.bg), C.red, 34), SPK.x, (SPK.y - 150 + CLOUD.y + 48) / 2, { s: sk, o: sk });
    svg += lbl("sent: none", 250, 610, 34, C.red, appear(t, sent, 0.3, ease.out), "middle", 800);
    svg += lbl("saved: none", 250, 665, 34, C.red, appear(t, saved - 0.05, 0.3, ease.out), "middle", 800);
    return { top: headline(`No wake phrase? ${hi("Not sent. Not saved.", C.red)}`, 84), topO: inA, svg, glow: C.red };
  }

  // ---------------- Wake: say it -> lights flash -> request goes to the servers ----------------
  if (t < T.start("false")) {
    const a = T.start("wake");
    const inA = ease.out(prog(t, a, a + 0.3));
    const fl = T.word("wake", "flash"), rq = T.word("wake", "request"), gs = T.word("wake", "Google's");
    const kIn = ease.out(prog(t, a, a + 0.6));
    const open = t > a + 0.6;
    let svg = deviceBox(1);
    svg += at(bubble("Hey Google", 240, C.green, 1 - prog(t, a + 0.6, a + 1.0), 0.95), lerp(170, GATE.x - 40, kIn), lerp(760, GATE.y - 20, kIn));
    svg += at(gate(open ? 1 : 0), GATE.x, GATE.y);
    if (open) svg += at(badge(check(C.bg, prog(t, a + 0.6, a + 1.0)), C.green, 30), GATE.x + 70, GATE.y - 60);
    const flK = ease.out(prog(t, fl - 0.25, fl + 0.15));
    svg += at(speaker(t, flK > 0 ? "flash" : "idle", flK), SPK.x, SPK.y);
    const rk = ease.out(prog(t, rq - 0.2, rq + 0.3));
    svg += cloudBlock(t, rk, false, 1, prog(t, gs - 0.1, gs + 0.1));
    if (rk > 0) svg += upStream(t, SPK.x, SPK.y - 150, CLOUD.y + 48, rk);
    const top = t < rq - 0.3 ? headline(`Say it, and the ${hi("lights flash", C.green)}`, 90)
      : headline(`${hi("Only then", C.green)} does your request leave`, 86);
    return { top, topO: inA, svg, glow: C.green };
  }

  // ---------------- False: a sound-alike can wake it too ----------------
  if (t < T.start("pay")) {
    const a = T.start("false");
    const inA = ease.out(prog(t, a, a + 0.4));
    const sd = T.word("false", "sounds"), wk = T.word("false", "wake");
    let svg = deviceBox(1);
    svg += at(tvSet(C.ink), 200, 640, { o: inA, s: 0.9 });
    svg += g(waveStrip(t, 130, 270, 640, 1, 140), { o: inA * 0.9 });
    const bk = ease.out(prog(t, sd - 0.4, wk - 0.1));
    svg += at(bubble("Hey Goo…?", 220, C.accent, bk > 0 ? 1 - prog(t, wk + 0.2, wk + 0.6) : 0, 0.9), lerp(240, GATE.x - 150, bk), lerp(780, GATE.y - 120, bk));
    svg += lbl("sounds like it", 200, 770, 28, C.accent, appear(t, sd - 0.1, 0.3, ease.out), "middle", 800);
    const op = t > wk - 0.05;
    svg += at(gate(op ? 1 : 0), GATE.x, GATE.y);
    const fk = ease.out(prog(t, wk, wk + 0.3));
    svg += at(speaker(t, op ? "flash" : "idle", fk), SPK.x, SPK.y);
    svg += cloudBlock(t, fk, false, 1, fk);
    if (fk > 0) svg += upStream(t, SPK.x, SPK.y - 150, CLOUD.y + 48, fk, C.accent);
    return { top: headline(`Even a ${hi("sound-alike")} can wake it`, 90), topO: inA, svg, glow: C.accent };
  }

  // ---------------- Payoff: mic switch orange = can't listen; delete in My Activity ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const inA = ease.out(prog(t, a, a + 0.4));
    const flip = T.word("pay", "Flip"), org = T.word("pay", "orange"), cant = T.word("pay", "can't");
    const act = T.word("pay", "Activity"), del = T.word("pay", "delete"), auto = T.word("pay", "automatically");
    const swK = ease.inOut(prog(t, flip, flip + 0.5));
    const offK = ease.out(prog(t, org - 0.2, org + 0.2));
    const toCard = ease.inOut(prog(t, act - 0.5, act + 0.2));
    let svg = "";
    // left/centre: speaker + switch, shrinking to the left when the card comes in
    const sx = lerp(400, 230, toCard), sy = lerp(860, 800, toCard), ss = lerp(1.2, 0.8, toCard);
    svg += at(speaker(t, offK > 0.05 ? "off" : "idle", offK), sx, sy, { s: ss });
    svg += at(micSwitch(swK, C.ink), lerp(780, 230, toCard), lerp(860, 1010, toCard), { s: lerp(1.2, 0.75, toCard) });
    svg += lbl("mic", lerp(780, 230, toCard), lerp(960, 1075, toCard), lerp(32, 24, toCard), C.muted, 1 - toCard * 0.3, "middle", 800);
    const ck = appear(t, cant - 0.1, 0.3, ease.out);
    svg += lbl("orange = can't listen", lerp(540, 230, toCard), lerp(1060, 585, toCard), lerp(40, 26, toCard), ORANGE, ck, "middle", 800);
    // My Activity card (generic)
    const cA = appear(t, act - 0.2, 0.4, ease.out);
    if (cA > 0) {
      let card = `<rect x="-250" y="-230" width="500" height="460" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
        lbl("My Activity", -210, -168, 38, C.ink, 1, "start", 800);
      const rows = ["Assistant · today", "Assistant · yesterday", "Assistant · Monday"];
      rows.forEach((r, i) => {
        const y = -100 + i * 78, ki = clamp(prog(t, del + i * 0.25, del + 0.4 + i * 0.25));
        card += g(`<rect x="-210" y="${y - 30}" width="420" height="58" rx="14" fill="${C.bg}"/>` + lbl(r, -186, y + 9, 27, C.ink, 1, "start", 700) +
          at(trash(ki > 0 ? C.red : C.muted), 170, y), { o: 1 - ki * 0.85, x: -ki * 40 });
      });
      const auK = appear(t, auto - 0.4, 0.35, ease.out);
      card += g(`<rect x="-210" y="140" width="420" height="64" rx="32" fill="rgba(47,208,138,0.14)" stroke="${C.green}" stroke-width="5"/>` +
        at(clockIcon(C.green, t), -164, 172, { s: 0.8 }) + lbl("Auto-delete: on", 24, 183, 30, C.green, 1, "middle", 800), { o: auK });
      svg += at(card, 690, 800, { o: cA, s: lerp(0.9, 1, cA) });
    }
    const top = t < act - 0.4 ? headline(`Mic switch ${hi("orange")} = it can't listen`, 86)
      : headline(`Delete it in ${hi("My Activity", C.green)}`, 90);
    return { top, topO: inA, svg, glow: t < act - 0.4 ? ORANGE : C.green };
  }

  // ---------------- CTA ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  const bob = Math.sin((t - a) * 4) * 10;
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Is yours ${hi("muted")} right now?`, 96),
    topO: k,
    svg: at(speaker(t, "off", 1), 540, 880, { s: 1.25, o: k }) + at(micSwitch(1, C.ink), 540, 1100, { o: k * 0.9, s: 0.8 }) +
      lbl("?", 800, 640 + bob, 150, ORANGE, k, "middle", 800),
    glow: ORANGE,
  };
}

function COVER(T) {
  let grp = deviceBox(1) + at(speaker(2.1, "flash", 1), SPK.x, SPK.y) + at(gate(1), GATE.x, GATE.y);
  grp += at(bubble("Hey Google", 240, C.green, 1, 0.9), GATE.x - 70, GATE.y - 150);
  grp += at(bubble("what's for dinner?", 320, C.muted, 0.85, 0.8), 260, 1150);
  grp += at(badge(cross(C.bg), C.red, 26), 400, 1120);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #26", PURPLE) + HOOK_TOP(),
    svg: g(grp, { y: 70 }),
    glow: C.green,
  };
}
