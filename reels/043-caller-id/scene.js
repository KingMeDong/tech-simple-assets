// Reel 043 — Can you trust the number on your screen when someone calls? (evergreen, B rules, facts arm, follow CTA)
// Idea: the number on an incoming call is only a label. On internet-based phone networks it works like
// the "from" line of an email (the sender fills it in); faking it is called spoofing and can dress a
// call up as your bank; Verizon says scammers do it just to get you to answer; in the US Verizon signs
// its mobile calls so the number can be checked. Payoff: hang up, find the number on the company's own
// website, call back yourself.
// Sources: IETF RFC 7340 (STIR problem statement) and Verizon "How to Block Spam Calls & Robocalls",
// quoted in script.json and outline.md. All phones, labels, masks, banks and seals are our own drawings
// in the channel palette: no logos, no copied iOS or Android call screens; every number shown is a
// fictional 555 number.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;

const YEL = "#FFC94D", PURP = "#A98BFF";
const SCAM = C.red, OK = C.green;
const NUM = "(555) 555-0142";

// ---------- icons ----------
// an incoming-call phone: big phone() with a generic call card (no OS UI copied)
function callPhone(t, { label = NUM, sub = "incoming call", ring = true, labelK = 1, tilt = 0, peel = 0, mask = 0, maskColor = SCAM, verified = 0 } = {}) {
  let content = "";
  content += lbl(sub, 0, -110, 22, C.muted, 1, "middle", 700);
  // the number sits on a paper label that can tilt and peel off
  if (labelK > 0) {
    const lab = `<rect x="-86" y="-34" width="172" height="58" rx="10" fill="${YEL}"/>` +
      `<path d="M 66 -34 L 86 -34 L 86 -14 Z" fill="#E0A92E"/>` +
      lbl(label, 0, 4, 21, C.bg, 1, "middle", 800);
    content += g(lab, { y: -50 - peel * 160, r: tilt + peel * 24, o: labelK * (1 - peel * 0.9) });
  }
  // under the label: a mask (revealed when the label peels)
  if (mask > 0) content += g(maskIcon(maskColor), { y: -50, s: 0.8 * mask });
  if (verified > 0) content += g(badge(check(C.bg, verified), OK, 26), { x: 70, y: -92, s: verified });
  // generic answer / decline buttons
  content += `<circle cx="-46" cy="110" r="26" fill="${SCAM}"/><circle cx="46" cy="110" r="26" fill="${OK}"/>`;
  let s = phone({ content });
  if (ring) s = g(rings(t, 1.1, C.accent, 110, 250, 3), { o: 0.6 }) + s;
  return s;
}
function maskIcon(color = SCAM) { // an eye mask, centred, ~180 wide
  return `<path d="M -90 -18 Q -60 -40 0 -22 Q 60 -40 90 -18 Q 96 22 56 30 Q 22 34 0 12 Q -22 34 -56 30 Q -96 22 -90 -18 Z" fill="${color}"/>
    <ellipse cx="-42" cy="-2" rx="20" ry="11" fill="${C.bg}"/><ellipse cx="42" cy="-2" rx="20" ry="11" fill="${C.bg}"/>`;
}
function bank(color = C.ink) { // a generic bank building, base at 0,0, ~200 high
  return `<path d="M -110 -130 L 0 -200 L 110 -130 Z" fill="${color}"/>
    <rect x="-100" y="-126" width="200" height="16" rx="4" fill="${color}"/>
    ${[-72, -24, 24, 72].map(x => `<rect x="${x - 12}" y="-104" width="24" height="88" rx="6" fill="${color}"/>`).join("")}
    <rect x="-116" y="-14" width="232" height="18" rx="4" fill="${color}"/>`;
}
function card(w, h, color = C.bg2, stroke = C.line) {
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${color}" stroke="${stroke}" stroke-width="6"/>`;
}
function envelope(color = C.ink) { // ~90 wide
  return `<rect x="-45" y="-30" width="90" height="60" rx="10" fill="none" stroke="${color}" stroke-width="8"/>
    <path d="M -45 -26 L 0 8 L 45 -26" fill="none" stroke="${color}" stroke-width="8" stroke-linejoin="round"/>`;
}
function handset(color = C.ink, s = 1) { // a classic handset, ~90 wide
  return g(`<path d="M -44 -20 Q -48 -36 -30 -38 L -18 -38 Q -8 -38 -8 -26 L -10 -14 Q -12 -6 -22 -4 Q -16 14 0 24 Q 8 16 16 18 L 28 22 Q 40 26 38 38 L 36 46 Q 32 58 16 54 Q -42 38 -44 -20 Z" fill="${color}"/>`, { s });
}
function seal(t, k, color = OK) { // a shield with a check: "signed"
  return g(`<path d="M 0 -70 L 58 -46 L 58 6 Q 58 52 0 76 Q -58 52 -58 6 L -58 -46 Z" fill="${color}"/>` + g(check(C.bg, k), { y: 2, s: 1.3 }), {});
}
function globeIcon(color = C.muted) {
  return `<circle r="46" fill="none" stroke="${color}" stroke-width="8"/>
    <ellipse rx="20" ry="46" fill="none" stroke="${color}" stroke-width="6"/>
    <line x1="-46" y1="0" x2="46" y2="0" stroke="${color}" stroke-width="6"/>`;
}
function browser(w = 260, h = 170) {
  return card(w, h, C.bg2, C.blue) +
    `<line x1="${-w / 2}" y1="${-h / 2 + 40}" x2="${w / 2}" y2="${-h / 2 + 40}" stroke="${C.blue}" stroke-width="5"/>` +
    [0, 1, 2].map(i => `<circle cx="${-w / 2 + 26 + i * 22}" cy="${-h / 2 + 20}" r="7" fill="${C.blue}"/>`).join("") +
    `<rect x="${-w / 2 + 26}" y="${-h / 2 + 64}" width="${w * 0.55}" height="16" rx="8" fill="${C.line}"/>` +
    `<rect x="${-w / 2 + 26}" y="${-h / 2 + 94}" width="${w - 52}" height="34" rx="12" fill="${C.screen}" stroke="${C.blue}" stroke-width="4"/>` +
    lbl("Contact: (555) 555-0199", 0, -h / 2 + 118, 17, C.ink, 1, "middle", 800);
}
function tag(text, color, x, y, o = 1, size = 28, dark = true) {
  if (o <= 0) return "";
  const w = text.length * size * 0.58 + 40;
  return at(`<rect x="${-w / 2}" y="${-size * 0.95}" width="${w}" height="${size * 1.9}" rx="${size * 0.95}" fill="${color}"/>` +
    lbl(text, 0, size * 0.36, size, dark ? C.bg : C.ink, 1, "middle", 800), x, y, { s: o });
}
// typing effect: first n characters of a string
const typed = (s, k) => s.slice(0, Math.round(s.length * clamp(k)));
const says = (who, o) => `<div style="opacity:${clamp(o)};font-weight:700;font-size:32px;color:${C.muted};margin-top:12px">${who}</div>`;

function SCENE(t, T) {
  const tw = T.start("twist"), f1 = T.start("f1"), f2 = T.start("f2"), f3 = T.start("f3"),
    f4 = T.start("f4"), py = T.start("pay"), ct = T.start("cta");

  // ---------------- Hook: a phone rings with a number on screen ----------------
  if (t < tw) {
    const tr = T.word("hook", "trust"), sc = T.word("hook", "screen");
    let svg = at(callPhone(t), 540, 840, { s: 1.25 * appear(t, 0, 0.4) });
    svg += at(lbl("?", 0, 0, 130, C.accent, 1, "middle", 800), 820, 680, { s: appear(t, tr, 0.3) });
    svg += tag("the number", YEL, 830, 840, appear(t, sc - 0.1, 0.3), 30);
    return { top: headline(`Can you trust the ${hi("number on your screen")}?`, 86), svg, glow: C.accent };
  }

  // ---------------- Twist: the number is just a label ----------------
  if (t < f1) {
    const la = T.word("twist", "label");
    const tilt = -8 * ease.out(prog(t, la - 0.1, la + 0.4));
    let svg = at(callPhone(t, { ring: false, tilt }), 540, 840, { s: 1.25 });
    svg += tag("just a label", YEL, 830, 840, appear(t, la - 0.05, 0.3), 32);
    return { top: headline(`Not always: it's ${hi("just a label", YEL)}`, 86), svg, glow: YEL };
  }

  // ---------------- f1 (LIKE EMAIL): on internet-based networks, the sender fills in the number ----------------
  if (t < f2) {
    const it = T.word("f1", "internet"), fr = T.word("f1", "from"), em = T.word("f1", "email"), se = T.word("f1", "sender"), fi = T.word("f1", "fills");
    let svg = "";
    // top strip: phone network now runs on internet technology
    const nk = appear(t, f1, 0.35);
    svg += at(handset(C.ink, 1.1), 330, 640, { s: nk });
    svg += `<path d="M 400 640 H 680" stroke="${C.muted}" stroke-width="7" stroke-dasharray="14 12" opacity="${nk}"/>`;
    svg += at(globeIcon(C.blue), 750, 640, { s: appear(t, it - 0.1, 0.35) });
    svg += lbl("internet technology", 750, 730, 26, C.blue, appear(t, it, 0.3, ease.out), "middle", 800);
    // two cards: an email's From line and a call's number line
    const ek = appear(t, fr - 0.2, 0.35), ck = appear(t, em, 0.35);
    svg += at(card(380, 220) + g(envelope(C.ink), { x: -120, y: -50, s: 0.8 }) + lbl("email", -40, -38, 30, C.ink, 1, "start", 800) +
      lbl("From:", -160, 40, 28, C.muted, 1, "start", 800) +
      `<rect x="-70" y="14" width="210" height="40" rx="10" fill="${C.screen}"/>` +
      lbl(typed("anyone@example.com", prog(t, se, fi + 0.6)), -60, 43, 22, YEL, 1, "start", 800), 300, 920, { s: ek });
    svg += at(card(380, 220) + g(handset(C.ink, 0.7), { x: -120, y: -50 }) + lbl("call", -40, -38, 30, C.ink, 1, "start", 800) +
      lbl("From:", -160, 40, 28, C.muted, 1, "start", 800) +
      `<rect x="-70" y="14" width="210" height="40" rx="10" fill="${C.screen}"/>` +
      lbl(typed(NUM, prog(t, se, fi + 0.6)), -60, 43, 22, YEL, 1, "start", 800), 780, 920, { s: ck });
    // a cursor that types into both
    if (t > se - 0.1) svg += tag("the sender types it", YEL, 540, 1075, appear(t, fi - 0.1, 0.3), 30);
    return { top: pill("LIKE EMAIL", C.blue) + headline(`The caller ${hi("fills in", YEL)} the number`, 84), topO: appear(t, f1, 0.3, ease.out), svg, glow: C.blue };
  }

  // ---------------- f2 (SPOOFING): the label peels off to show a mask; it can pose as a bank ----------------
  if (t < f3) {
    const sp = T.word("f2", "spoofing"), en = T.word("f2", "engineers"), co = T.word("f2", "common"), cr = T.word("f2", "criminals"), ba = T.word("f2", "banks");
    const peel = ease.inOut(prog(t, sp - 0.2, sp + 0.6));
    let svg = "";
    const left = ease.inOut(prog(t, cr - 0.3, cr + 0.3));
    svg += at(callPhone(t, { ring: false, peel, mask: peel, label: NUM }), lerp(540, 300, left), 860, { s: lerp(1.2, 1.0, left) });
    svg += tag("spoofing", SCAM, lerp(540, 300, left), lerp(1085, 625, left), appear(t, sp + 0.2, 0.3), 32, false);
    // "common": a row of small masks
    const ck = appear(t, co - 0.15, 0.35);
    if (ck > 0 && left < 0.5) [[150, 720], [250, 820], [150, 920], [930, 720], [830, 640], [930, 920]].forEach(([mx, my], i) => { svg += at(maskIcon(SCAM), mx, my, { s: 0.45 * appear(t, co - 0.15 + i * 0.06, 0.3), o: 1 - left * 2 }); });
    svg += lbl("internet standards engineers", 540, 560, 26, C.muted, appear(t, en - 0.1, 0.3, ease.out) * (1 - left), "middle", 800);
    // "pose as banks": a generic bank wearing the mask
    const bk = appear(t, ba - 0.25, 0.35);
    if (bk > 0) {
      svg += at(bank(C.ink), 760, 980, { s: 1.1 * bk });
      svg += at(maskIcon(SCAM), 760, 860, { s: 0.9 * appear(t, ba + 0.1, 0.35) });
      svg += lbl("bank (example)", 760, 1040, 28, C.muted, bk, "middle", 800);
    }
    return { top: pill("SPOOFING", SCAM) + headline(`Faking it is ${hi("spoofing", SCAM)}`, 86), topO: appear(t, f2, 0.3, ease.out), svg, glow: SCAM };
  }

  // ---------------- f3 (WHY): just to get you to answer ----------------
  if (t < f4) {
    const vz = T.word("f3", "Verizon"), an = T.word("f3", "answer");
    let svg = at(callPhone(t, { ring: true }), 540, 840, { s: 1.25 });
    // the green answer button pulses and a finger hovers over it
    const pk = appear(t, an - 0.3, 0.3);
    if (pk > 0) svg += at(`<circle r="${42 + Math.sin(t * 10) * 6}" fill="none" stroke="${OK}" stroke-width="8"/>`, 540 + 46 * 1.25, 840 + 110 * 1.25, { s: pk });
    svg += tag("answer?", OK, 840, 980, appear(t, an - 0.05, 0.3), 32);
    return { top: pill("WHY", C.accent) + headline(`Just to get you to ${hi("answer")}`, 86) + says("Verizon says", appear(t, vz - 0.1, 0.3, ease.out)), topO: appear(t, f3, 0.3, ease.out), svg, glow: C.accent };
  }

  // ---------------- f4 (IN THE US): Verizon signs its mobile calls so the number can be checked ----------------
  if (t < py) {
    const si = T.word("f4", "signs"), st = T.word("f4", "standard"), ve = T.word("f4", "verify"), sh = T.word("f4", "shown");
    let svg = "";
    // call path: a sender's handset -> network -> your phone
    const pk = appear(t, f4, 0.35, ease.out);
    svg += at(handset(C.ink, 1.3), 170, 880, { o: pk });
    svg += `<path d="M 250 880 H 620" stroke="${C.line}" stroke-width="10" stroke-linecap="round" opacity="${pk}"/>`;
    // the call packet travels, gets stamped with a seal on "signs"
    const mv = prog(t, f4 + 0.3, sh);
    const x = lerp(260, 600, mv);
    svg += at(`<rect x="-60" y="-34" width="120" height="68" rx="16" fill="${YEL}"/>` + lbl("555-0142", 0, 8, 20, C.bg, 1, "middle", 800), x, 880);
    const sk = appear(t, si - 0.1, 0.35);
    if (sk > 0) svg += at(seal(t, prog(t, si, si + 0.4)), x + 46, 820, { s: 0.7 * sk });
    svg += tag("STIR/SHAKEN", OK, 420, 1010, appear(t, st - 0.1, 0.3), 28);
    // your phone shows a check next to the number on "verify"
    svg += at(callPhone(t, { ring: false, verified: prog(t, ve, ve + 0.4) }), 820, 860, { s: 1.0 });
    svg += tag("checked", OK, 820, 625, appear(t, ve + 0.2, 0.3), 30);
    return {
      top: pill("IN THE US", OK) + headline(`Signed calls ${hi("can be checked", OK)}`, 86) + says("Verizon says", appear(t, si - 0.2, 0.3, ease.out)),
      topO: appear(t, f4, 0.3, ease.out), svg, glow: OK,
    };
  }

  // ---------------- pay (YOUR RULE): hang up, find the number on its own website, call back ----------------
  if (t < ct) {
    const bu = T.word("pay", "business"), ha = T.word("pay", "hang"), we = T.word("pay", "website"), cb = T.word("pay", "back");
    let svg = "";
    // 1) the incoming "business" call is declined
    const hk = appear(t, py, 0.35);
    const dec = prog(t, ha, ha + 0.4);
    svg += at(callPhone(t, { ring: dec < 0.5, sub: "a business?" }), 220, 830, { s: 0.85 * hk, o: 1 - dec * 0.55 });
    if (dec > 0) svg += at(`<circle r="${40}" fill="${SCAM}"/>` + g(handset(C.bg, 0.55), { r: 135 }), 220, 1060, { s: appear(t, ha, 0.3) });
    // 2) the company's own website with its contact number
    svg += at(browser(300, 190), 560, 860, { s: appear(t, we - 0.3, 0.35) });
    svg += lbl("its own website", 560, 1000, 28, C.blue, appear(t, we, 0.3, ease.out), "middle", 800);
    // 3) you call back
    const ck = appear(t, cb - 0.25, 0.35);
    if (ck > 0) svg += at(`<circle r="70" fill="${OK}"/>` + g(handset(C.bg, 0.85), {}) +
      `<path d="M 60 -78 A 60 60 0 0 1 92 -20" fill="none" stroke="${OK}" stroke-width="9" stroke-linecap="round"/><path d="M 78 -24 L 94 -14 L 102 -34" fill="none" stroke="${OK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`, 880, 860, { s: ck });
    svg += lbl("you call back", 880, 1000, 28, OK, appear(t, cb, 0.3, ease.out), "middle", 800);
    // arrows between the three
    svg += `<path d="M 330 860 H 390" stroke="${C.muted}" stroke-width="7" stroke-linecap="round" opacity="${appear(t, we - 0.3, 0.3, ease.out)}"/>`;
    svg += `<path d="M 730 860 H 790" stroke="${C.muted}" stroke-width="7" stroke-linecap="round" opacity="${ck}"/>`;
    return { top: pill("YOUR RULE", OK) + headline(`Hang up. ${hi("Call back yourself.", OK)}`, 86), topO: appear(t, py, 0.3, ease.out), svg, glow: OK };
  }

  // ---------------- CTA: follow ----------------
  const fo = T.word("cta", "Follow"), ev = T.word("cta", "every");
  let svg = "";
  const bk = appear(t, fo - 0.1, 0.4);
  const press = t > fo + 0.5 && t < fo + 0.75 ? 0.92 : 1;
  const done = t > fo + 0.7;
  svg += at(`<rect x="-210" y="-62" width="420" height="124" rx="62" fill="${done ? C.bg2 : C.accent}" stroke="${C.accent}" stroke-width="6"/>` +
    lbl(done ? "Following" : "+ Follow", 0, 18, 50, done ? C.accent : C.bg, 1, "middle", 800), 540, 700, { s: bk * press });
  for (let i = 0; i < 7; i++) {
    const k = appear(t, ev - 0.2 + i * 0.07, 0.25);
    if (k <= 0) continue;
    svg += at(`<rect x="-44" y="-44" width="88" height="88" rx="20" fill="${C.bg2}" stroke="${C.line}" stroke-width="5"/>` +
      g(handset(i % 2 ? C.accent : C.blue, 0.5), {}), 213 + i * 109, 900, { s: k });
  }
  svg += lbl("one a day", 540, 1010, 32, C.muted, appear(t, ev, 0.3, ease.out));
  return { top: headline(`Follow for ${hi("one of these")} every day`, 86), svg, glow: C.accent };
}

function COVER(T) {
  let svg = "";
  svg += at(callPhone(0.4, { ring: true, peel: 0.45, mask: 0.6 }), 540, 950, { s: 1.5 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #43", C.accent) + headline(`Can you trust the ${hi("number on your screen")}?`, 86),
    svg, glow: SCAM,
  };
}
