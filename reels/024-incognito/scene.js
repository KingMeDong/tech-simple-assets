// Reel 024 — Does incognito mode hide what you browse?
// Idea: two zones. "Your device": an incognito window (eye-mask icon) whose history and
// cookies are wiped when every incognito window closes, while downloads and bookmarks stay.
// "The network": the same request still travels past your school/work network, your internet
// provider and the website, and each one lights up an eye ("may still see"). Facts arm: no step
// labels. Everything follows Google's Chrome Help page "Browse in Incognito mode".

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const PURPLE = "#9B7BFF";

// ---------- icons ----------
function mask(color = C.ink, holes = C.bg2) { // eye mask, ~170 x 80, centred
  return `<path d="M -84 -14 C -82 -42 -42 -46 -14 -31 Q 0 -25 14 -31 C 42 -46 82 -42 84 -14 C 86 18 60 36 30 34 C 14 33 6 24 0 13 C -6 24 -14 33 -30 34 C -60 36 -86 18 -84 -14 Z" fill="${color}"/>
    <ellipse cx="-38" cy="-4" rx="21" ry="13" fill="${holes}"/><ellipse cx="38" cy="-4" rx="21" ry="13" fill="${holes}"/>
    <path d="M -84 -14 Q -104 -22 -116 -8 M 84 -14 Q 104 -22 116 -8" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
}
function eye(color = C.accent, k = 1, s = 1) { // open k 0..1
  const kk = clamp(k);
  return g(`<path d="M -48 0 Q 0 ${-36 * kk - 2} 48 0 Q 0 ${36 * kk + 2} -48 0 Z" fill="${C.bg}" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>
    <circle r="${15 * kk}" fill="${color}"/><circle cx="5" cy="-5" r="${4 * kk}" fill="${C.ink}"/>`, { s });
}
function fileIcon(color = C.ink) {
  return `<path d="M -34 -46 H 14 L 34 -26 V 46 H -34 Z" fill="${C.bg2}" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 14 -46 V -26 H 34" fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>
    <line x1="0" y1="-14" x2="0" y2="22" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <polyline points="-13,9 0,23 13,9" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function ribbon(color = C.accent, fill = C.accent) {
  return `<path d="M -26 -40 H 26 V 42 L 0 22 L -26 42 Z" fill="${fill}" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>`;
}
function cookie(color = "#D9A066") {
  return `<circle r="30" fill="${color}"/><circle cx="-10" cy="-8" r="5" fill="${C.bg}"/><circle cx="9" cy="6" r="5" fill="${C.bg}"/><circle cx="-4" cy="14" r="4" fill="${C.bg}"/><circle cx="12" cy="-12" r="4" fill="${C.bg}"/>`;
}
function provider(color = C.muted) { // building with an antenna
  return `<rect x="-44" y="-50" width="88" height="104" rx="8" fill="none" stroke="${color}" stroke-width="7"/>
    <line x1="0" y1="-50" x2="0" y2="-84" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="0" cy="-90" r="8" fill="${color}"/>
    <rect x="-26" y="-30" width="18" height="16" rx="3" fill="${color}"/><rect x="8" y="-30" width="18" height="16" rx="3" fill="${color}"/>
    <rect x="-26" y="-2" width="18" height="16" rx="3" fill="${color}"/><rect x="8" y="-2" width="18" height="16" rx="3" fill="${color}"/>
    <rect x="-10" y="28" width="20" height="26" rx="3" fill="${color}"/>`;
}
// a generic browser window (not any real browser's UI), centred, w x h
function win(w, h, { masked = true, lines = 4, scroll = 0, stroke = C.ink } = {}) {
  let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${C.bg2}" stroke="${stroke}" stroke-width="7"/>
    <line x1="${-w / 2}" y1="${-h / 2 + 68}" x2="${w / 2}" y2="${-h / 2 + 68}" stroke="${C.line}" stroke-width="5"/>
    <rect x="${-w / 2 + 116}" y="${-h / 2 + 18}" width="${w - 146}" height="32" rx="16" fill="${C.bg}"/>`;
  s += masked ? at(mask(C.ink, C.bg2), -w / 2 + 62, -h / 2 + 36, { s: 0.42 })
    : `<circle cx="${-w / 2 + 62}" cy="${-h / 2 + 35}" r="14" fill="none" stroke="${C.muted}" stroke-width="5"/>`;
  for (let i = 0; i < lines; i++) {
    const y = -h / 2 + 104 + i * 46 - (scroll % 46);
    if (y > h / 2 - 30 || y < -h / 2 + 84) continue;
    s += `<rect x="${-w / 2 + 34}" y="${y}" width="${(w - 68) * [1, 0.8, 0.92, 0.6, 0.85][i % 5]}" height="20" rx="10" fill="${C.line}"/>`;
  }
  return s;
}
// the history card: rows strike through (k) and fade (f)
function history(k, f) {
  let s = `<rect x="-170" y="-150" width="340" height="300" rx="24" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
    lbl("History", 0, -102, 36, C.ink, 1, "middle", 800);
  ["site A", "site B", "site C"].forEach((n, i) => {
    const y = -46 + i * 62, ki = clamp(k * 3 - i);
    s += g(`<circle cx="-112" cy="${y - 11}" r="14" fill="none" stroke="${C.muted}" stroke-width="4"/>
      <polyline points="-112,${y - 19} -112,${y - 11} -106,${y - 7}" fill="none" stroke="${C.muted}" stroke-width="4" stroke-linecap="round"/>` +
      lbl(n, -80, y, 34, C.ink, 1, "start", 700) +
      (ki > 0 ? `<line x1="-130" y1="${y - 11}" x2="${lerp(-130, 120, ki)}" y2="${y - 11}" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>` : ""),
    { o: 1 - clamp(f * 3 - i) * 0.85 });
  });
  return s;
}
// one node of the network path with its label and an eye that opens at time e
function node(t, icon, x, y, label1, label2, e, base = 1) {
  const k = ease.back(prog(t, e - 0.1, e + 0.3));
  const lit = t >= e - 0.1;
  return at(icon, x, y, { o: base }) +
    lbl(label1, x, y + 104, 29, lit ? C.ink : C.muted, base, "middle", 800) +
    (label2 ? lbl(label2, x, y + 140, 29, lit ? C.ink : C.muted, base, "middle", 800) : "") +
    (k > 0.02 ? at(eye(C.accent, k, 0.85), x, y - 128) + lbl("may see", x, y - 178, 27, C.accent, k, "middle", 800) : "");
}
// device on the left: laptop with the mask on its screen
function maskedLaptop(s = 1) {
  return g(laptop(C.ink) + at(mask(C.ink, C.bg2), 0, -6, { s: 0.6 }), { s });
}
// a packet travelling along the path from x0 to x1
function packets(t, x0, x1, y, o = 1) {
  let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.line}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" opacity="${o}"/>`;
  for (let i = 0; i < 2; i++) {
    const k = ((t / 1.7) + i / 2) % 1;
    s += `<circle cx="${lerp(x0, x1, k)}" cy="${y}" r="11" fill="${C.blue}" opacity="${o * (k < 0.92 ? 1 : (1 - k) / 0.08)}"/>`;
  }
  return s;
}
function zoneCard(x, y, w, h, title, color, o = 1) {
  return g(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${C.bg2}" stroke="${color}" stroke-width="5"/>` +
    lbl(title, x + w / 2, y + 58, 32, color, 1, "middle", 800), { o });
}

const HOOK_TOP = () => headline(`Does incognito mode ${hi("hide")} what you <span style="white-space:nowrap">browse?</span>`, 88);

function SCENE(t, T) {
  // ---------------- Hook: a masked browser window scrolls; is it hidden? ----------------
  if (t < T.start("twist")) {
    const k = clamp(0.35 + t * 0.6);                       // already moving at frame 0
    const q = appear(t, T.word("hook", "hide") - 0.15, 0.35);
    const svg = at(win(640, 380, { lines: 5, scroll: t * 60 }), 540, 820, { s: lerp(0.86, 1, ease.out(k)), r: lerp(-3, 0, ease.out(k)) }) +
      at(mask(C.ink, C.bg), 540, 1058, { s: lerp(0.6, 1.05, ease.out(k)) }) +
      lbl("?", 900, 650, 150, C.accent, q, "middle", 800);
    return { top: HOOK_TOP(), svg, glow: PURPLE };
  }

  // ---------------- Twist: device mostly yes, network no ----------------
  if (t < T.start("device")) {
    const a = T.start("twist");
    const inA = ease.out(prog(t, a, a + 0.4));
    const yes = T.word("twist", "mostly"), no = T.word("twist", "no");
    const netA = ease.out(prog(t, T.word("twist", "network") - 0.25, T.word("twist", "network") + 0.15));
    let svg = zoneCard(80, 560, 430, 500, "YOUR DEVICE", C.green, inA) + zoneCard(570, 560, 430, 500, "THE NETWORK", C.accent, Math.max(netA, inA * 0.35));
    svg += at(maskedLaptop(1.15), 295, 790, { o: inA });
    const yk = appear(t, yes - 0.1, 0.35);
    svg += at(badge(check(C.bg, prog(t, yes, yes + 0.35)), C.green, 50), 295, 935, { s: yk, o: yk });
    svg += lbl("mostly yes", 295, 1030, 34, C.green, yk, "middle", 800);
    svg += g(packets(t, 620, 950, 840, 1), { o: netA });
    svg += at(router(C.muted), 655, 760, { s: 0.68, o: netA }) + at(provider(C.muted), 785, 775, { s: 0.7, o: netA }) + at(globe(C.muted), 915, 775, { s: 0.68, o: netA });
    const nk = appear(t, no - 0.1, 0.35);
    svg += at(badge(cross(C.bg), C.red, 50), 785, 935, { s: nk, o: nk });
    svg += lbl("no", 785, 1030, 34, C.red, nk, "middle", 800);
    const top = headline(`Device: ${hi("mostly", C.green)}. Network: ${hi("no", C.red)}.`, 84);
    return { top, topO: inA, svg, glow: PURPLE };
  }

  // ---------------- Device: close every incognito window -> no history, no cookies kept ----------------
  if (t < T.start("stay")) {
    const a = T.start("device");
    const inA = ease.out(prog(t, a, a + 0.4));
    const close = T.word("device", "close"), rec = T.word("device", "record"), ck = T.word("device", "cookies");
    const shut = ease.inOut(prog(t, T.word("device", "window") - 0.3, T.word("device", "window") + 0.45));
    // two incognito windows close one after the other
    let svg = "";
    for (let i = 0; i < 2; i++) {
      const wd = T.word("device", "window");
      const si = ease.inOut(prog(t, wd - 0.3 + i * 0.3, wd + 0.1 + i * 0.3));
      svg += at(win(330, 230, { lines: 3, scroll: t * 40 }), 270 + i * 50, 700 + i * 70, { s: 1 - si, o: (1 - si) * inA, r: si * 12 });
    }
    svg += lbl(shut > 0.95 ? "all incognito windows closed" : "incognito windows", 300, 1000, 30, shut > 0.95 ? C.green : C.muted, inA, "middle", 800);
    if (shut > 0.95) svg += at(badge(check(C.bg, prog(t, T.word("device", "window") + 0.3, T.word("device", "window") + 0.7)), C.green, 40), 300, 870);
    // history card and cookie chip get removed
    const strike = prog(t, rec - 0.1, rec + 0.9), fade = prog(t, rec + 0.7, rec + 1.6);
    svg += at(history(strike, fade), 790, 760, { o: inA });
    const ckA = appear(t, ck - 0.4, 0.3, ease.out), ckGone = ease.inOut(prog(t, ck + 0.2, ck + 1.0));
    svg += g(`<rect x="620" y="960" width="340" height="86" rx="43" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      at(cookie(), 670, 1003, { s: 1 - ckGone * 0.6, r: ckGone * 90 }) + lbl("cookies, site data", 820, 1015, 28, C.ink, 1, "middle", 700) +
      (ckGone > 0.1 ? `<line x1="640" y1="1003" x2="${lerp(640, 940, ckGone)}" y2="1003" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>` : ""),
      { o: ckA * (1 - ckGone * 0.6) });
    const top = t < rec - 0.2 ? headline(`Close ${hi("every")} incognito window…`, 84)
      : headline(`…no history, no cookies ${hi("kept", C.green)}`, 84);
    return { top, topO: inA, svg, glow: C.green };
  }

  // ---------------- Stay: downloads and bookmarks stay ----------------
  if (t < T.start("network")) {
    const a = T.start("stay");
    const inA = ease.out(prog(t, a, a + 0.4));
    const fl = T.word("stay", "Files"), bm = T.word("stay", "bookmarks"), nb = T.word("stay", "normal");
    // left: the file drops into "your device" and stays
    const fA = appear(t, fl - 0.2, 0.35, ease.out), drop = ease.inOut(prog(t, fl, fl + 0.7));
    let svg = at(win(380, 260, { lines: 3, scroll: (a + 1) * 40 }), 290, 700, { o: inA * 0.9 });
    svg += at(fileIcon(C.ink), 290, lerp(700, 940, drop), { s: 1.1, o: fA });
    svg += g(`<rect x="130" y="1000" width="320" height="64" rx="32" fill="${C.bg2}" stroke="${C.accent}" stroke-width="5"/>` + lbl("downloads: stay", 290, 1043, 30, C.accent, 1, "middle", 800), { o: appear(t, fl + 0.5, 0.3, ease.out) });
    // right: the bookmark jumps from the incognito window to a normal one
    const bA = appear(t, bm - 0.2, 0.35, ease.out), jump = ease.inOut(prog(t, nb - 0.3, nb + 0.4));
    svg += at(win(380, 260, { masked: false, lines: 3 }), 790, 760, { o: appear(t, bm, 0.35, ease.out) });
    svg += lbl("normal browsing", 790, 925, 28, C.muted, appear(t, bm, 0.35, ease.out), "middle", 700);
    svg += at(ribbon(C.accent, C.accent), lerp(330, 790, jump), lerp(700, 790, jump) - Math.sin(jump * Math.PI) * 120, { s: 1.1, o: bA });
    svg += g(`<rect x="630" y="1000" width="320" height="64" rx="32" fill="${C.bg2}" stroke="${C.accent}" stroke-width="5"/>` + lbl("bookmarks: stay", 790, 1043, 30, C.accent, 1, "middle", 800), { o: appear(t, nb + 0.2, 0.3, ease.out) });
    return { top: headline(`But some things ${hi("stay")}`, 92), topO: inA, svg, glow: C.accent };
  }

  // ---------------- Network: not invisible; websites, school/work network and provider may see ----------------
  if (t < T.start("pay")) {
    const a = T.start("network");
    const inA = ease.out(prog(t, a, a + 0.4));
    const y = 840;
    const eW = T.word("network", "websites"), eS = T.word("network", "school"), eE = T.word("network", "employer"), eP = T.word("network", "provider");
    let svg = g(packets(t, 150, 920, y), { o: inA });
    svg += at(maskedLaptop(0.8), 150, y, { o: inA });
    svg += lbl("you", 150, y + 104, 29, C.ink, inA, "middle", 800);
    svg += node(t, router(C.ink), 390, y + 10, "school or", "work network", Math.min(eS, eE), inA);
    svg += node(t, provider(C.ink), 650, y, "internet", "provider", eP, inA);
    svg += node(t, globe(C.ink), 900, y, "websites", "you visit", eW, inA);
    const inv = T.word("network", "invisible");
    const top = t < eW - 0.3 ? headline(`It doesn't make you ${hi("invisible")}`, 88)
      : headline(`They ${hi("may still see")} what you do`, 88);
    // "Google says" source line
    svg += lbl("Source: Google's Chrome Help page", 540, 1070, 26, C.muted, appear(t, T.word("network", "Google") - 0.1, 0.3, ease.out), "middle", 600);
    return { top, topO: inA, svg: svg + (t < eW - 0.3 ? at(mask(C.ink, C.bg), 540, 640, { s: lerp(0.8, 1.1, ease.out(prog(t, inv - 0.2, inv + 0.4))), o: 1 - ease.out(prog(t, eW - 0.6, eW - 0.3)) }) : ""), glow: C.accent };
  }

  // ---------------- Payoff: cleans up on your device; doesn't hide you on the network ----------------
  if (t < T.start("cta")) {
    const a = T.start("pay");
    const lA = ease.out(prog(t, a, a + 0.4)), rT = T.word("pay", "It"), rA = appear(t, rT - 0.15, 0.35, ease.out);
    let svg = zoneCard(80, 600, 430, 440, "ON YOUR DEVICE", C.green, lA) + zoneCard(570, 600, 430, 440, "ON THE NETWORK", C.accent, rA);
    svg += at(maskedLaptop(1.0), 295, 800, { o: lA });
    svg += at(badge(check(C.bg, prog(t, T.word("pay", "cleans"), T.word("pay", "cleans") + 0.4)), C.green, 44), 295, 935, { s: lA });
    svg += lbl("cleans up", 295, 1010, 34, C.green, lA, "middle", 800);
    svg += at(eye(C.accent, rA, 1.5), 785, 800, { o: rA });
    svg += lbl("doesn't hide you", 785, 1010, 34, C.accent, rA, "middle", 800);
    return { top: headline(`Private ${hi("here", C.green)}, not ${hi("out there")}`, 88), svg, glow: PURPLE };
  }

  // ---------------- CTA: save ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  const bob = Math.sin((t - a) * 4) * 10;
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`${hi("Save")} this for your next <span style="white-space:nowrap">incognito tab</span>`, 88),
    topO: k,
    svg: at(win(520, 340, { lines: 4, scroll: t * 40 }), 540, 820, { o: k }) + at(ribbon(C.accent, C.accent), 760, 640 + bob, { s: 1.6, o: k }),
    glow: PURPLE,
  };
}

function COVER(T) {
  let svg = at(win(450, 300, { lines: 4 }), 300, 880) + at(mask(C.ink, C.bg), 300, 1100, { s: 1.0 });
  svg += packets(1.2, 560, 970, 1040, 1);
  svg += at(router(C.ink), 610, 1040, { s: 0.6 }) + at(provider(C.ink), 765, 1040, { s: 0.66 }) + at(globe(C.ink), 920, 1040, { s: 0.62 });
  svg += at(eye(C.accent, 1, 0.75), 610, 920) + at(eye(C.accent, 1, 0.75), 765, 920) + at(eye(C.accent, 1, 0.75), 920, 920);
  svg += lbl("may still see", 765, 855, 32, C.accent, 1, "middle", 800);
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #24", PURPLE) + HOOK_TOP(),
    svg,
    glow: PURPLE,
  };
}
