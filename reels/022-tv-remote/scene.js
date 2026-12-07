// Reel 022 — Why can your phone camera see your TV remote's light?
// Idea: the remote "shouts" in a colour we can't see. A remote points at a phone: to the eye the
// tip stays dark, on the phone's viewfinder a dot flashes. Then three facts as one chain:
// (1) each press is a code of short flashes, each flash blinking tens of thousands of times a second
// (Vishay: 30–56 kHz carrier, e.g. 38 kHz for the NEC code); (2) on a wavelength ruler the remote sits
// at ~940 nm (NASA), the eye stops at ~700 nm (NASA); (3) some phone cameras still pick up 940 nm (NASA),
// so the invisible flashes show up on screen. Payoff: try it now; flashing = the remote is sending.
// The flashing dot is drawn neutral white: we make no claim about the colour a camera shows.

const IR = "#B07CFF";       // our colour for "infrared" in diagrams (not a claim about what a camera shows)
const GOLD = "#F5C451";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const num = (str, x, y, size, color = C.ink, o = 1, anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" style="font-family:Inter;font-weight:800;font-size:${size}px;font-variant-numeric:tabular-nums" fill="${color}">${str}</text>`;

// ---------- the flashing pattern (a stylised button-press code, repeated while held) ----------
const CODE = [0.16, 0.08, 0.10, 0.08, 0.10, 0.12, 0.16, 0.08, 0.10, 0.16]; // alternating on/off durations (s), stylised
const CODE_LEN = CODE.reduce((a, b) => a + b, 0) + 0.2;
function flashOn(t, t0 = 0) {
  if (t < t0) return 0;
  let x = (t - t0) % CODE_LEN, on = 1;
  for (const d of CODE) { if (x < d) return on; x -= d; on = 1 - on; }
  return 0;
}

// ---------- objects ----------
function remote(s = 1, press = 0) { // centred at 0,0, tip (IR window) at the top (y = -176)
  let b = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
    b += `<circle cx="${-34 + c * 34}" cy="${46 + r * 34}" r="11" fill="${C.line}"/>`;
  const pk = 1 - 0.12 * press;
  return g(`<rect x="-62" y="-170" width="124" height="340" rx="46" fill="#18223D" stroke="${C.ink}" stroke-width="8"/>
    <rect x="-30" y="-184" width="60" height="22" rx="10" fill="#2A1636" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="0" cy="-122" r="19" fill="${C.red}"/>
    <circle cx="0" cy="-48" r="44" fill="${C.line}"/><circle cx="0" cy="-48" r="17" fill="#18223D"/>
    ${g(`<circle r="26" fill="${C.accent}" opacity="${0.4 + 0.6 * press}"/>`, { x: 0, y: -48, s: pk })}
    ${b}`, { s });
}
function eye(color = C.ink) {
  return `<path d="M -70 0 Q 0 -54 70 0 Q 0 54 -70 0 Z" fill="${C.bg2}" stroke="${color}" stroke-width="8" stroke-linejoin="round"/>
    <circle r="23" fill="${C.blue}"/><circle r="10" fill="${C.bg}"/>`;
}
function camIcon(color = C.ink) {
  return `<rect x="-62" y="-36" width="124" height="82" rx="18" fill="${C.bg2}" stroke="${color}" stroke-width="8"/>
    <rect x="-24" y="-52" width="48" height="20" rx="6" fill="${color}"/>
    <circle cx="0" cy="5" r="25" fill="none" stroke="${color}" stroke-width="8"/>`;
}
function dot(o = 1, r = 16) { // the light the camera shows (neutral white)
  if (o <= 0) return "";
  return `<circle r="${r * 3}" fill="#FFFFFF" opacity="${0.16 * o}"/><circle r="${r * 1.8}" fill="#FFFFFF" opacity="${0.3 * o}"/><circle r="${r}" fill="#FFFFFF" opacity="${o}"/>`;
}
// phone whose screen is a camera viewfinder looking at the end of a remote
function viewfinder(flash, { s = 1, glow = null, remoteO = 1, flipK = 0 } = {}) {
  const corner = (x, y, sx, sy) => `<path d="M ${x} ${y + 22 * sy} V ${y} H ${x + 22 * sx}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  const content = `<rect x="-86" y="-186" width="172" height="372" rx="28" fill="#0E1322"/>
    ${corner(-66, -150, 1, 1)}${corner(66, -150, -1, 1)}${corner(-66, 150, 1, -1)}${corner(66, 150, -1, -1)}
    ${g(`<rect x="-36" y="-60" width="72" height="150" rx="26" fill="#18223D" stroke="${C.muted}" stroke-width="5"/>
      <rect x="-18" y="-70" width="36" height="14" rx="6" fill="#2A1636"/>`, { o: remoteO })}
    ${at(dot(flash * remoteO, 11), 0, -63)}
    <circle cx="66" cy="-166" r="7" fill="${C.red}" opacity="${0.6 + 0.4 * Math.sin(flipK * 6)}"/>`;
  return g(phone({ glow, content }), { s });
}

// ---------- the wavelength ruler ----------
const NM0 = 380, NM1 = 1000, RX0 = 150, RX1 = 930, BY = 830;
const nx = nm => RX0 + (nm - NM0) / (NM1 - NM0) * (RX1 - RX0);
const RAINBOW = [[380, "#7B4DFF"], [450, "#3D7BFF"], [495, "#2FB8D0"], [530, "#2FD08A"], [580, "#F5C451"], [620, "#FF7A45"], [700, "#FF3B3B"]];
function ruler(k = 1, { eyeK = 0, camK = 0, remK = 0, dimIR = 1 } = {}) {
  const grad = RAINBOW.map(([nm, c]) => `<stop offset="${((nm - NM0) / (700 - NM0)).toFixed(3)}" stop-color="${c}"/>`).join("");
  const w = (RX1 - RX0) * clamp(k);
  let s = `<defs><linearGradient id="rb" x1="0" x2="1">${grad}</linearGradient>
    <linearGradient id="irg" x1="0" x2="1"><stop offset="0" stop-color="#5A1A22"/><stop offset="1" stop-color="#140A18"/></linearGradient>
    <clipPath id="rk"><rect x="${RX0 - 4}" y="${BY - 40}" width="${w + 8}" height="120"/></clipPath></defs>`;
  s += `<g clip-path="url(#rk)">
    <rect x="${RX0}" y="${BY}" width="${nx(700) - RX0}" height="56" rx="0" fill="url(#rb)"/>
    <rect x="${nx(700)}" y="${BY}" width="${RX1 - nx(700)}" height="56" fill="url(#irg)" opacity="${dimIR}"/>
    <rect x="${RX0}" y="${BY}" width="${RX1 - RX0}" height="56" fill="none" stroke="${C.ink}" stroke-width="5" rx="6"/>
    ${lbl("visible", (RX0 + nx(700)) / 2, BY + 38, 28, C.bg, 1, "middle", 800)}
    ${lbl("infrared", (nx(700) + RX1) / 2, BY + 38, 28, IR, 1, "middle", 800)}
  </g>`;
  s += lbl("wavelength (nanometers)", 540, BY + 104, 28, C.muted, prog(k, 0.6, 1), "middle", 700);
  // eye range 380–700 (NASA)
  if (eyeK > 0) {
    const x1 = lerp(RX0, nx(700), ease.out(clamp(eyeK)));
    s += `<path d="M ${RX0} ${BY - 18} V ${BY - 40} H ${x1} V ${BY - 18}" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += at(eye(C.blue), (RX0 + x1) / 2, BY - 108, { s: 0.62 * clamp(eyeK * 2), o: clamp(eyeK * 2) });
    s += lbl("700", nx(700), BY - 56, 34, C.blue, prog(eyeK, 0.7, 1), "middle", 800);
  }
  // some phone cameras: still respond at 940 (NASA); the bracket ends just past 940, no claimed limit
  if (camK > 0) {
    const x1 = lerp(RX0, nx(965), ease.out(clamp(camK)));
    s += `<path d="M ${RX0} ${BY + 74 + 66} V ${BY + 96 + 66} H ${x1} V ${BY + 74 + 66}" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += at(camIcon(C.accent), RX0 + 50, BY + 202, { s: 0.55 * clamp(camK * 2), o: clamp(camK * 2) });
    s += lbl("some phone cameras", RX0 + 110, BY + 216, 32, C.accent, prog(camK, 0.5, 1), "start", 800);
  }
  // the remote at ~940 nm (NASA, Vishay)
  if (remK > 0) {
    const x = nx(940), drop = ease.out(clamp(remK));
    s += `<line x1="${x}" y1="${BY - 150}" x2="${x}" y2="${lerp(BY - 150, BY - 6, drop)}" stroke="${IR}" stroke-width="7" stroke-dasharray="10 9" stroke-linecap="round"/>`;
    s += `<circle cx="${x}" cy="${BY + 28}" r="${10 * drop}" fill="${C.ink}"/>`;
    s += at(remote(0.32), x, BY - 220, { o: drop, r: 180 });
    s += lbl("940", x - 22, BY - 84, 34, IR, drop, "end", 800);
  }
  return s;
}

// ---------- the button-press code on a time line ----------
function codeLine(k, x0 = 120, x1 = 960, y = 760) {
  // bursts: on/off blocks across the line; k = draw-in progress
  let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/>`;
  const pattern = [3, 1, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 2]; // units: on, off, on, off...
  const total = pattern.reduce((a, b) => a + b, 0), u = (x1 - x0) / total;
  let x = x0, on = true;
  for (const p of pattern) {
    const xe = x + p * u;
    if (on && x < lerp(x0, x1, k)) s += `<rect x="${x}" y="${y - 70}" width="${Math.min(xe, lerp(x0, x1, k)) - x}" height="70" rx="4" fill="${IR}"/>`;
    x = xe; on = !on;
  }
  return s;
}
function zoomWave(k, t, cx = 700, cy = 960, r = 150) { // magnified burst: dense blinking square wave
  if (k <= 0) return "";
  const id = "zw";
  let wave = "", x = cx - r - 20, on = 1;
  const step = 12, y0 = cy + 40, y1 = cy - 40;
  let d = `M ${x} ${y0}`;
  while (x < cx + r + 20) { d += ` V ${on ? y1 : y0} H ${x + step}`; x += step; on = 1 - on; }
  const shift = (t * 60) % (step * 2);
  wave = `<path d="${d}" transform="translate(${-shift} 0)" fill="none" stroke="${IR}" stroke-width="6" stroke-linejoin="round"/>`;
  return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r - 8}"/></clipPath></defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.bg2}" stroke="${C.ink}" stroke-width="8" opacity="${k}"/>
    <g clip-path="url(#${id})" opacity="${k}">${wave}</g>
    <line x1="${cx + r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 1.05}" y2="${cy + r * 1.05}" stroke="${C.ink}" stroke-width="16" stroke-linecap="round" opacity="${k}"/>`;
}

// ---------- scenes ----------
function SCENE(t, T) {
  // Hook: remote points at a phone; eye side dark, viewfinder shows a flashing dot
  if (t < T.start("twist")) {
    const k = ease.out(prog(t, 0, 0.7));
    const fl = flashOn(t, 0.25);
    let svg = at(remote(1, fl), lerp(150, 290, k), 850, { r: 90, s: 0.95, o: k });
    svg += at(viewfinder(fl, { glow: C.accent }), lerp(940, 790, k), 850, { s: 1.05, o: k });
    return { top: headline(`Why can your phone camera see your ${hi("TV remote's light?", C.accent)}`, 80), svg, glow: IR };
  }

  // Twist: your eyes see nothing at the tip, the camera does
  if (t < T.start("code")) {
    const a = T.start("twist"), eyes = T.word("twist", "eyes");
    const inA = ease.out(prog(t, a, a + 0.3));
    const fl = flashOn(t, 0.6);
    let svg = at(remote(1, fl), 300, 800, { r: 90, s: 0.95 });
    // invisible rays: dashed arcs from the tip, labelled "invisible"
    for (let i = 0; i < 3; i++) {
      const kk = ((t * 1.4) + i / 3) % 1;
      svg += `<path d="M ${490 + kk * 160} ${800 - 70 - kk * 50} Q ${520 + kk * 180} 800 ${490 + kk * 160} ${800 + 70 + kk * 50}" fill="none" stroke="${C.muted}" stroke-width="5" stroke-dasharray="6 12" opacity="${(1 - kk) * 0.8 * inA}"/>`;
    }
    svg += lbl("invisible", 560, 960, 34, C.muted, inA, "middle", 800);
    svg += at(viewfinder(fl), 830, 800, { s: 1.05 });
    const e = appear(t, eyes - 0.2, 0.35);
    svg += at(eye(), 300, 560, { s: 0.9 * e, o: e });
    svg += at(cross(C.red), 380, 600, { s: 0.8 * e, o: e });
    svg += at(check(C.green, ease.out(prog(t, eyes, eyes + 0.4))), 940, 560, { s: 1, o: e });
    return { top: headline(`A light ${hi("your eyes can't see", C.accent)}`, 84), topO: inA, svg, glow: IR };
  }

  // Fact 1: a press = a code of flashes; each flash blinks tens of thousands of times a second
  if (t < T.start("nm")) {
    const a = T.start("code"), sends = T.word("code", "sends"), inside = T.word("code", "Inside"), tens = T.word("code", "tens");
    const inA = ease.out(prog(t, a, a + 0.3));
    const fl = flashOn(t, a);
    let svg = at(remote(0.62, t > T.word("code", "press") && t < T.word("code", "press") + 0.4 ? 1 : 0), 160, 725, { r: 90 });
    svg += lbl("one button press", 960, 665, 34, C.ink, appear(t, sends, 0.3, ease.out), "end", 800);
    svg += codeLine(ease.inOut(prog(t, sends - 0.1, sends + 1.6)), 300, 960, 760);
    svg += at(dot(fl * inA, 9), 269, 725);
    const z = appear(t, inside - 0.15, 0.4, ease.out);
    if (z > 0) {
      // highlight the first burst and connect it to the magnifier
      svg += `<rect x="296" y="686" width="${(960 - 300) / 22 * 3 + 8}" height="78" rx="6" fill="none" stroke="${C.ink}" stroke-width="5" opacity="${z}"/>`;
      svg += `<line x1="${300 + (960 - 300) / 22 * 1.5}" y1="768" x2="600" y2="880" stroke="${C.ink}" stroke-width="4" stroke-dasharray="8 8" opacity="${z * 0.8}"/>`;
      svg += zoomWave(z, t, 720, 950, 125);
    }
    const c = ease.out(prog(t, tens - 0.1, tens + 1.0));
    if (c > 0) {
      svg += num(`${Math.round(38000 * c).toLocaleString("en-US")}`, 300, 960, 74, C.ink, c, "middle");
      svg += lbl("blinks per second", 300, 1010, 32, IR, c, "middle", 800);
      svg += lbl("(e.g. one common code)", 300, 1050, 26, C.muted, c, "middle", 700);
    }
    const top = t < inside - 0.2
      ? headline(`Each press = ${hi("a code of flashes", IR)}`, 84)
      : headline(`Each flash blinks ${hi("tens of thousands", IR)} of times a second`, 76);
    return { top, topO: inA, svg, glow: IR };
  }

  // Fact 2: the remote sits at ~940 nm
  if (t < T.start("eye")) {
    const a = T.start("nm"), nine = T.word("nm", "nine");
    const inA = ease.out(prog(t, a, a + 0.3));
    const svg = ruler(ease.out(prog(t, a, a + 1.0)), { remK: prog(t, nine - 0.3, nine + 0.4) });
    return { top: headline(`A typical remote: ${hi("about 940 nm", IR)}`, 84), topO: inA, svg, glow: IR };
  }

  // Fact 3: your eyes stop at about 700 nm
  if (t < T.start("cam")) {
    const a = T.start("eye"), sev = T.word("eye", "seven");
    const inA = ease.out(prog(t, a, a + 0.3));
    let svg = ruler(1, { remK: 1, eyeK: prog(t, a + 0.1, sev + 0.2) });
    const miss = appear(t, sev + 0.1, 0.35);
    svg += at(cross(C.red), nx(940) + 70, BY - 90, { s: 0.9 * miss, o: miss });
    return { top: headline(`Your eyes: ${hi("only up to ~700 nm", C.blue)}`, 84), topO: inA, svg, glow: C.blue };
  }

  // Fact 4: some phone cameras still pick up 940 → on screen the flashes become visible
  if (t < T.start("try")) {
    const a = T.start("cam"), nine = T.word("cam", "nine"), scr = T.word("cam", "screen"), inv = T.word("cam", "invisible");
    const inA = ease.out(prog(t, a, a + 0.3));
    const sw = ease.inOut(prog(t, scr - 0.1, scr + 0.5));
    let svg = "";
    if (sw < 1) {
      let r = ruler(1, { remK: 1, eyeK: 1, camK: prog(t, a + 0.1, nine + 0.3) });
      const hit = appear(t, nine + 0.2, 0.35);
      r += at(check(C.green, ease.out(prog(t, nine + 0.2, nine + 0.6))), nx(940) + 70, BY - 90, { s: 1.0, o: hit });
      svg += g(r, { o: 1 - sw });
    }
    if (sw > 0) {
      const fl = flashOn(t, scr);
      svg += at(remote(0.8, fl), 250, 800, { r: 90, o: sw });
      svg += at(viewfinder(fl, { glow: C.accent }), 800, 780, { s: 1.05, o: sw });
      const vis = appear(t, inv - 0.1, 0.35, ease.out);
      svg += lbl("invisible", 470, 690, 32, C.muted, vis, "middle", 800);
      svg += `<line x1="400" y1="720" x2="${lerp(400, 640, vis)}" y2="720" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="${vis}"/>`;
      svg += `<path d="M ${lerp(400, 640, vis) - 16} 706 L ${lerp(400, 640, vis)} 720 L ${lerp(400, 640, vis) - 16} 734" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="${vis}"/>`;
      svg += lbl("visible on screen", 800, 1056, 34, C.ink, appear(t, T.word("cam", "light") - 0.1, 0.3, ease.out), "middle", 800);
    }
    const top = t < scr - 0.1
      ? headline(`Some phone cameras ${hi("still see 940 nm", C.accent)}`, 82)
      : headline(`Invisible flashes → ${hi("a light on screen", C.accent)}`, 80);
    return { top, topO: inA, svg, glow: sw > 0.5 ? C.accent : IR };
  }

  // Try it: point at your camera, press; flashing = sending; nothing there? try another camera
  if (t < T.start("cta")) {
    const a = T.start("try"), press = T.word("try", "press"), fla = T.word("try", "flashes"),
      noth = T.word("try", "Nothing"), another = T.word("try", "another");
    const inA = ease.out(prog(t, a, a + 0.3));
    const held = t >= press && t < noth - 0.1;
    const fl = held ? flashOn(t, press) : 0;
    const flip = ease.inOut(prog(t, another - 0.1, another + 0.5));
    let svg = at(remote(0.85, held ? 1 : 0), lerp(180, 260, ease.out(prog(t, a, a + 0.6))), 820, { r: 90 });
    svg += at(viewfinder(fl, { glow: held ? C.accent : null, flipK: flip }), 700, 820, { s: 1.0 });
    const ok = appear(t, T.word("try", "sending") - 0.15, 0.35);
    if (t < noth - 0.1) {
      svg += at(badge(check(C.bg, ease.out(prog(t, T.word("try", "sending"), T.word("try", "sending") + 0.4))), C.green, 44), 930, 640, { o: ok, s: ok });
      svg += lbl("sending", 930, 728, 34, C.green, ok, "middle", 800);
    } else {
      // swap to another camera: a turning arrow next to the phone
      const f = appear(t, noth - 0.05, 0.35, ease.out);
      svg += g(`<path d="M 0 -70 A 70 70 0 1 1 -70 0" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/>
        <path d="M -92 -18 L -70 6 L -48 -18" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + at(camIcon(C.accent), 0, 0, { s: 0.42 }), { x: 935, y: 650, r: flip * 180, o: f });
      svg += lbl("another", 935, 768, 30, C.accent, f, "middle", 800) + lbl("camera", 935, 804, 30, C.accent, f, "middle", 800);
    }
    let top;
    if (t < fla - 0.2) top = headline(`Try it: ${hi("point it at your camera", C.accent)}`, 80);
    else if (t < noth - 0.1) top = headline(`Flashing = ${hi("your remote is sending", C.green)}`, 80);
    else top = headline(`Nothing there? ${hi("Try another camera", C.accent)}`, 80);
    return { top, topO: inA, svg, glow: held ? C.accent : IR };
  }

  // CTA
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  const fl = flashOn(t, a);
  let svg = at(remote(0.85, fl), 260, 820, { r: 90 });
  svg += at(viewfinder(fl, { glow: C.accent }), 700, 820, { s: 1.0 });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Did ${hi("your camera", C.accent)} see it?`, 88),
    topO: k, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = at(remote(0.9, 1), 270, 860, { r: 90 });
  for (let i = 0; i < 3; i++) {
    const kk = i / 3 + 0.15;
    svg += `<path d="M ${450 + kk * 150} ${860 - 60 - kk * 50} Q ${480 + kk * 170} 860 ${450 + kk * 150} ${860 + 60 + kk * 50}" fill="none" stroke="${C.muted}" stroke-width="5" stroke-dasharray="6 12" opacity="${(1 - kk) * 0.9}"/>`;
  }
  svg += at(viewfinder(1, { glow: C.accent }), 810, 850, { s: 0.92 });
  svg += g(ruler(1, { eyeK: 1 }), { y: 290 });
  svg += `<line x1="${nx(940)}" y1="1080" x2="${nx(940)}" y2="1114" stroke="${IR}" stroke-width="7" stroke-dasharray="10 9"/>` + lbl("remote ~940", nx(940), 1070, 30, IR, 1, "middle", 800);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #22", IR) + headline(`Why can your phone camera see your ${hi("TV remote's light?", C.accent)}`, 86),
    svg, glow: IR,
  };
}
