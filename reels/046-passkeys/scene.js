// Reel 046 — Why does your phone want a passkey instead of a password?
// Idea: the viewer's own moment, big: a sign-in screen, a password being typed, and a "Use a passkey?" sheet sliding
// up. Answer first (D11): the website never learns your secret; a password is a secret you share with every site, a
// passkey isn't, and it won't work on a fake site. Then three steps around one visual idea, a key that splits in two:
// the phone makes a key pair (step 1), the public half goes to the website and isn't a secret, the private half stays
// in your password manager where the website never sees it (step 2), and you sign in by unlocking your phone, so only
// on a phone that's yours alone (step 3).
// Rules = B (B1, B2, B3, B5/D9 shared worry), structure arm = steps, CTA = topic (save), the topic-CTA arm of
// experiment 11. D10 full-frame hook (V14): a coloured stage fills the lower half of every frame and the phone is
// big from frame 0; text stays inside the safe zone. D11 answer first (V15): the answer is spoken at 3.4–9.5 s.
// Sources: Apple Support 102195 (About the security of passkeys), iPhone User Guide "Use passkeys to sign in to
// websites and apps on iPhone", Google Account Help 13548313, Android Help 14124480, Google for Developers "Passkeys".
// Accuracy notes for the visuals: the sign-in screen, the sheet, the keys, the website card and all icons are our own
// drawings in the channel palette, not Apple's, Google's or any website's design. No logos. "you@example.com" uses a
// reserved example domain.

const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.ink, o = 1, anchor = "middle", w = 800) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const okBadge = (k, r = 30, col = C.green) => badge(g(check(C.bg, k), { s: r / 34 }), col, r);

const ORANGE = C.accent, GREEN = C.green, BLUE = C.blue, RED = C.red, PURPLE = "#A78BFA", LIGHT = "#EEF2F8", DARK = "#16233F";

// ---------- the coloured stage (D10: no empty lower half) ----------
function stage(c1, c2, y = 820, k = 1) {
  const yy = lerp(1920, y, ease.out(clamp(k)));
  return `<defs><linearGradient id="stg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect x="0" y="${yy}" width="1080" height="${1920 - yy + 80}" rx="70" fill="url(#stg)"/>
    <circle cx="540" cy="${yy + 520}" r="420" fill="none" stroke="${C.ink}" stroke-width="3" opacity="0.10"/>
    <circle cx="540" cy="${yy + 520}" r="300" fill="none" stroke="${C.ink}" stroke-width="3" opacity="0.10"/>`;
}

// ---------- drawings ----------
function key(col = ORANGE, outline = false) { // horizontal key, ~240 wide, centred
  const f = outline ? "none" : col, s = outline ? `stroke="${col}" stroke-width="10"` : "";
  return `<circle cx="-70" cy="0" r="50" fill="${f}" ${s}/>
    <circle cx="-70" cy="0" r="18" fill="${outline ? "none" : C.bg}" ${outline ? `stroke="${col}" stroke-width="8"` : ""}/>
    <rect x="-24" y="-14" width="146" height="28" rx="8" fill="${f}" ${s}/>
    <rect x="82" y="10" width="20" height="34" rx="5" fill="${f}" ${s}/>
    <rect x="50" y="10" width="18" height="26" rx="5" fill="${f}" ${s}/>`;
}
// a key that splits into a top (public, blue) and bottom (private, orange) half; sp 0..1
function splitKey(sp, id) {
  const dy = 70 * ease.inOut(clamp(sp));
  const col = (c) => sp > 0.05 ? c : ORANGE;
  return `<defs><clipPath id="kt${id}"><rect x="-140" y="-80" width="300" height="80"/></clipPath>
    <clipPath id="kb${id}"><rect x="-140" y="0" width="300" height="80"/></clipPath></defs>
    <g transform="translate(0 ${-dy})" clip-path="url(#kt${id})">${key(col(BLUE))}</g>
    <g transform="translate(0 ${dy})" clip-path="url(#kb${id})">${key(ORANGE)}</g>`;
}
function website(label = "website", col = C.ink, fake = false) { // a browser window card, ~300 x 220
  const stroke = fake ? RED : C.line;
  return `<rect x="-150" y="-110" width="300" height="220" rx="26" fill="${DARK}" stroke="${stroke}" stroke-width="6" ${fake ? 'stroke-dasharray="16 10"' : ""}/>
    <rect x="-150" y="-110" width="300" height="46" rx="22" fill="${C.bg2}"/>
    <circle cx="-122" cy="-87" r="7" fill="${RED}"/><circle cx="-100" cy="-87" r="7" fill="${ORANGE}"/><circle cx="-78" cy="-87" r="7" fill="${GREEN}"/>
    <rect x="-110" y="-30" width="220" height="16" rx="8" fill="${C.line}"/><rect x="-110" y="0" width="160" height="16" rx="8" fill="${C.line}"/>
    ${lbl(label, 0, 78, 32, col)}`;
}
function face(col = C.ink) { // face scan corners + face
  return `<path d="M -60 -30 V -60 H -30 M 30 -60 H 60 V -30 M 60 30 V 60 H 30 M -30 60 H -60 V 30" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-16" cy="-12" r="6" fill="${col}"/><circle cx="16" cy="-12" r="6" fill="${col}"/>
    <path d="M -18 20 Q 0 34 18 20" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
}
function fingerprint(col = C.ink) {
  let s = "";
  [16, 30, 44, 58].forEach((r, i) => s += `<path d="M ${-r} ${10} A ${r} ${r + 6} 0 0 1 ${r} ${10} ${i % 2 ? `V ${20 + r * 0.4}` : ""}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`);
  return s + `<path d="M 0 0 V 50" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
}
function keypad(col = C.ink) {
  let s = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<circle cx="${-40 + c * 40}" cy="${-40 + r * 40}" r="13" fill="${col}"/>`;
  return s + `<circle cx="0" cy="80" r="13" fill="${col}"/>`;
}
function person(col = C.ink, s = 1) {
  return g(`<circle cx="0" cy="-34" r="22" fill="${col}"/><path d="M -38 30 Q -38 -6 0 -6 Q 38 -6 38 30 Z" fill="${col}"/>`, { s });
}
function eyeOff(col = C.muted) {
  return `<path d="M -50 0 Q 0 -44 50 0 Q 0 44 -50 0 Z" fill="none" stroke="${col}" stroke-width="8"/><circle r="14" fill="${col}"/>
    <path d="M -46 -40 L 46 40" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`;
}
function vault(col = ORANGE) { // the password manager: a safe
  return `<rect x="-80" y="-70" width="160" height="140" rx="22" fill="${DARK}" stroke="${col}" stroke-width="8"/>
    <circle r="34" fill="none" stroke="${col}" stroke-width="7"/><path d="M 0 -34 V -18 M 0 18 V 34 M -34 0 H -18 M 18 0 H 34" stroke="${col}" stroke-width="6"/>`;
}
function bookmark(col = ORANGE) { return `<path d="M -38 -60 H 38 V 62 L 0 34 L -38 62 Z" fill="${col}"/>`; }

// the sign-in screen inside a phone (phone coordinates: screen x -86..86, y -186..186)
function signIn(t, dots, focusPw = 0) {
  let s = "";
  s += `<text x="-66" y="-130" class="svgt" style="font-size:24px;font-weight:800" fill="${DARK}">Sign in</text>`;
  s += `<rect x="-68" y="-104" width="136" height="36" rx="10" fill="#FFFFFF" stroke="#C9D2E3" stroke-width="3"/>`;
  s += `<text x="-58" y="-80" class="svgt" style="font-size:13px;font-weight:600" fill="#5B6782">you@example.com</text>`;
  s += `<rect x="-68" y="-56" width="136" height="36" rx="10" fill="#FFFFFF" stroke="${focusPw > 0.5 ? ORANGE : "#C9D2E3"}" stroke-width="${focusPw > 0.5 ? 4 : 3}"/>`;
  for (let i = 0; i < dots; i++) s += `<circle cx="${-54 + i * 14}" cy="-38" r="5" fill="${DARK}"/>`;
  if (Math.floor(t * 2.5) % 2 === 0) s += `<rect x="${-58 + dots * 14}" y="-48" width="3" height="20" fill="${ORANGE}"/>`;
  s += `<rect x="-68" y="-6" width="136" height="34" rx="17" fill="${C.line}" opacity="0.35"/>`;
  s += `<rect x="-68" y="44" width="136" height="12" rx="6" fill="#C9D2E3"/><rect x="-68" y="68" width="96" height="12" rx="6" fill="#C9D2E3"/>`;
  return s;
}
// the passkey prompt, big and outside the phone so it stays readable (our own design)
function promptCard(k) {
  if (k <= 0) return "";
  return g(`<rect x="-230" y="-120" width="460" height="240" rx="34" fill="#FFFFFF"/>
    ${g(key(ORANGE), { x: -150, y: -52, s: 0.42 })}
    <text x="-92" y="-38" class="svgt" style="font-size:42px;font-weight:800" fill="${DARK}">Use a passkey?</text>
    <rect x="-190" y="18" width="380" height="76" rx="38" fill="${BLUE}"/>
    <text x="0" y="70" text-anchor="middle" class="svgt" style="font-size:38px;font-weight:800" fill="#FFFFFF">Continue</text>`, { s: ease.back(clamp(k)) });
}
function tag(text, k, col = DARK, ink = C.ink, size = 36) { // a readable label chip
  if (k <= 0) return "";
  const w = Math.max(140, text.length * size * 0.56 + 52);
  return g(`<rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="${col}"/>` + lbl(text, 0, size * 0.36, size, ink), { s: clamp(k) });
}
const half = (col, top, id) => `<defs><clipPath id="${id}"><rect x="-140" y="${top ? -80 : 0}" width="300" height="80"/></clipPath></defs><g clip-path="url(#${id})">${key(col)}</g>`;

function SCENE(t, T) {
  const tw = T.start("twist"), py = T.start("pay"), s1 = T.start("s1"), s2 = T.start("s2"), s3 = T.start("s3"), ct = T.start("cta");

  // ---------------- Hook: your sign-in screen, a password being typed, a passkey prompt popping up ----------------
  if (t < tw) {
    const pk = T.word("hook", "passkey"), pw = T.word("hook", "password");
    const dots = Math.min(8, Math.floor(t / 0.16) + 1);
    let svg = stage(BLUE, PURPLE, 820, 1);
    svg += at(phone({ screen: LIGHT, content: signIn(t, dots, prog(t, pw - 0.1, pw + 0.1)) }), 330, 1300, { s: 2.2 });
    svg += at(promptCard(prog(t, pk - 0.15, pk + 0.3)), 740, 960, { r: -3 });
    return { top: headline(`Why does your phone want a ${hi("passkey")} instead of a password?`, 100), svg, glow: BLUE };
  }

  // ---------------- Twist: the website never learns your secret ----------------
  if (t < py) {
    const ne = T.word("twist", "never"), se = T.word("twist", "secret");
    let svg = stage(PURPLE, BLUE, 820, 1);
    svg += at(phone({ screen: LIGHT, content: g(lock(1, DARK, 0.8), { y: -100 }) + g(key(ORANGE), { y: 30, s: 0.6 }) }), 290, 1380, { s: 2.0 * appear(t, tw, 0.35) });
    svg += at(website("website", C.ink), 790, 880, { s: 1.2 * appear(t, tw + 0.1, 0.35) });
    const pth = prog(t, ne - 0.3, ne + 0.3);
    if (pth > 0) svg += `<path d="M 330 960 Q 470 760 640 820" fill="none" stroke="${C.ink}" stroke-width="8" stroke-dasharray="16 12" opacity="${pth}"/>`;
    svg += at(badge(cross(C.ink), RED, 50), 470, 830, { s: appear(t, ne, 0.35) });
    svg += at(tag("your secret", appear(t, se - 0.15, 0.35), ORANGE, C.bg, 36), 290, 1060);
    return { top: headline(`The website ${hi("never")} learns your ${hi("secret", ORANGE)}`, 108), svg, glow: PURPLE };
  }

  // ---------------- Answer: a password is shared with every site; a passkey isn't, and won't work on a fake site ----------------
  if (t < s1) {
    const ev = T.word("pay", "every"), is = T.word("pay", "isn't"), wo = T.word("pay", "won't"), fa = T.word("pay", "fake");
    const partB = prog(t, wo - 0.25, wo + 0.05);
    let svg = stage(ORANGE, RED, 860, 1);
    // big phone at the bottom with the password / passkey
    svg += at(phone({ screen: LIGHT, content: signIn(t, 8, 0) }), 540, 1560, { s: 2.0 });
    if (partB < 1) {
      const kA = 1 - partB;
      const sites = [[230, 900], [540, 870], [850, 900]];
      sites.forEach(([x, y], i) => {
        const sk = appear(t, py + 0.15 + i * 0.2, 0.35);
        svg += at(website(`site ${i + 1}`, C.ink), x, y, { s: 0.78 * sk, o: kA });
        const ck = appear(t, ev - 0.25 + i * 0.12, 0.3) * (1 - ease.inOut(prog(t, is - 0.1, is + 0.35)));
        if (ck > 0) svg += at(`<rect x="-80" y="-30" width="160" height="60" rx="16" fill="${C.bg}"/><text x="0" y="18" text-anchor="middle" class="svgt" style="font-size:46px;font-weight:800" fill="${ORANGE}">****</text>`, x, y - 150, { s: ck, o: kA });
        const bk = appear(t, is + 0.15 + i * 0.1, 0.35);
        if (bk > 0) svg += at(half(BLUE, true, `pa${i}`), x + 10, y - 115, { s: 0.85 * bk, o: kA });
      });
      svg += at(tag("not a secret", appear(t, is + 0.3, 0.35), BLUE, C.ink, 34), 540, 1050, { o: kA });
    }
    if (partB > 0) {
      svg += at(website("fake site", RED, true), 540, 840, { s: 1.4 * partB });
      const bounce = ease.out(prog(t, wo, fa + 0.3));
      svg += at(half(BLUE, true, "pb"), lerp(180, 300, bounce), lerp(1040, 960, bounce) - 60 * Math.sin(bounce * Math.PI), { s: 0.8 * partB });
      svg += at(badge(cross(C.ink), RED, 56), 760, 720, { s: appear(t, fa - 0.05, 0.35) });
    }
    const head = partB > 0.5 ? `It ${hi("won't work", RED)} on a fake site` : prog(t, is - 0.2, is) >= 1 ? `A passkey ${hi("isn't", BLUE)}` : `A password is ${hi("shared", ORANGE)} with every site`;
    return { top: headline(head, 104), svg, glow: ORANGE };
  }

  // ---------------- Step 1: a key pair; the public half goes to the website ----------------
  if (t < s2) {
    const pa = T.word("s1", "pair"), pu = T.word("s1", "public"), we = T.word("s1", "website"), se = T.word("s1", "secret");
    let svg = stage(BLUE, "#1E3A8A", 860, 1);
    svg += at(phone({ screen: LIGHT, content: lbl("your account", 0, -30, 22, DARK, 1, "middle", 800) }), 280, 1440, { s: 1.9 * appear(t, s1 + 0.05, 0.35) });
    const sp = prog(t, pa - 0.1, pa + 0.5);
    const mv = ease.inOut(prog(t, pu - 0.1, we + 0.2));
    const kk = appear(t, s1 + 0.25, 0.4);
    if (kk > 0) {
      const dy = 70 * ease.inOut(sp);
      svg += at(half(sp > 0.05 ? BLUE : ORANGE, true, "k1t"), lerp(520, 800, mv), lerp(780 - dy, 820, mv), { s: lerp(1.25, 0.9, mv) * kk });
      svg += at(half(ORANGE, false, "k1b"), lerp(520, 280, mv), lerp(780 + dy, 930, mv), { s: lerp(1.25, 0.9, mv) * kk });
    }
    svg += at(website("website", C.ink), 800, 990, { s: 0.95 * appear(t, pu - 0.2, 0.35) });
    svg += at(tag("public key", appear(t, pu, 0.35), BLUE, C.ink, 34), 800, 690);
    svg += at(tag("private key", appear(t, pu + 0.3, 0.35), ORANGE, C.bg, 34), 280, 1060);
    svg += at(tag("not a secret", appear(t, se - 0.1, 0.35), C.ink, C.bg, 36), 560, 1010);
    return { top: pill("STEP 1", BLUE) + headline(`Your phone makes a ${hi("key pair", BLUE)}`, 104), topO: appear(t, s1, 0.3, ease.out), svg, glow: BLUE };
  }

  // ---------------- Step 2: the private key stays in your password manager; the website never sees it ----------------
  if (t < s3) {
    const pm = T.word("s2", "password"), ne = T.word("s2", "never"), se = T.word("s2", "sees");
    let svg = stage(ORANGE, "#B4471F", 860, 1);
    const into = ease.inOut(prog(t, s2 + 0.2, pm + 0.3));
    svg += at(phone({ screen: LIGHT, content: g(vault(ORANGE), { y: -90, s: 0.9 }) }), 300, 1400, { s: 1.95 * appear(t, s2, 0.35) });
    svg += at(half(ORANGE, false, "k2"), lerp(560, 300, into), lerp(760, 1180, into), { s: lerp(1.1, 0.5, into), o: 1 - prog(t, pm + 0.2, pm + 0.5) });
    svg += at(tag("password manager", appear(t, pm - 0.1, 0.35), DARK, C.ink, 34), 300, 1020);
    svg += at(website("website", C.ink), 800, 900, { s: 1.05 * appear(t, ne - 0.35, 0.35) });
    svg += at(eyeOff(C.ink), 800, 720, { s: 1.3 * appear(t, ne, 0.35) });
    svg += at(tag("never sees it", appear(t, se - 0.1, 0.35), RED, C.ink, 34), 800, 1060);
    return { top: pill("STEP 2", ORANGE) + headline(`The ${hi("private key", ORANGE)} stays with you`, 104), topO: appear(t, s2, 0.3, ease.out), svg, glow: ORANGE };
  }

  // ---------------- Step 3: sign in by unlocking your phone; only on a phone that's yours alone ----------------
  if (t < ct) {
    const fc = T.word("s3", "face"), fi = T.word("s3", "fingerprint"), sc = T.word("s3", "screen"), on = T.word("s3", "only"), al = T.word("s3", "alone");
    const part2 = prog(t, on - 0.3, on + 0.05);
    let svg = stage(GREEN, "#0F7A52", 860, 1);
    if (part2 < 1) {
      const k1 = 1 - part2;
      const signed = appear(t, sc + 0.45, 0.4);
      const content = signed > 0 ? g(okBadge(signed, 54), { y: -80 }) + lbl("signed in", 0, 10, 26, DARK, signed) : lbl("unlock", 0, -60, 28, DARK);
      svg += at(phone({ screen: LIGHT, glow: signed > 0.5 ? GREEN : null, content }), 540, 1470, { s: 2.0 * appear(t, s3, 0.35), o: k1 });
      [[face, fc, 230, "face"], [fingerprint, fi, 540, "fingerprint"], [keypad, sc, 850, "screen lock"]].forEach(([fn, w, x, name]) => {
        const ik = appear(t, w - 0.1, 0.35);
        if (ik > 0) svg += at(`<circle r="92" fill="${DARK}"/>` + fn(C.ink), x, 760, { s: ik, o: k1 });
        svg += at(tag(name, appear(t, w, 0.3), DARK, C.ink, 32), x, 900, { o: k1 });
      });
    }
    if (part2 > 0) {
      const pk = appear(t, on - 0.2, 0.35);
      svg += at(person(C.ink, 1.5), 290, 720, { s: pk });
      svg += at(phone({ screen: LIGHT, content: g(key(ORANGE), { y: -40, s: 0.55 }) }), 290, 1350, { s: 1.6 * pk });
      svg += at(okBadge(appear(t, al - 0.25, 0.35), 44), 400, 840);
      svg += at(tag("yours alone", appear(t, al - 0.15, 0.35), GREEN, C.bg, 34), 290, 960);
      const sk = appear(t, on + 0.2, 0.35);
      [-80, 0, 80].forEach((dx, i) => svg += at(person(C.ink, 1.05), 790 + dx, 720 - (i === 1 ? 24 : 0), { s: sk }));
      svg += at(phone({ screen: LIGHT }), 790, 1350, { s: 1.6 * sk });
      svg += at(badge(cross(C.ink), RED, 44), 900, 840, { s: appear(t, al - 0.15, 0.35) });
      svg += at(tag("shared", appear(t, al - 0.05, 0.35), RED, C.ink, 34), 790, 960);
    }
    const head = part2 < 1 ? `Just ${hi("unlock", GREEN)} your phone` : `Only on a phone that's ${hi("yours", GREEN)}`;
    return { top: pill("STEP 3", GREEN) + headline(head, 104), topO: appear(t, s3, 0.3, ease.out), svg, glow: GREEN };
  }

  // ---------------- CTA: save this for the next time your phone asks ----------------
  const sv = T.word("cta", "Save"), as = T.word("cta", "asks");
  let svg = stage(BLUE, PURPLE, 820, 1);
  svg += at(phone({ screen: LIGHT, content: signIn(t, 8, 0) }), 330, 1300, { s: 2.2 * appear(t, ct, 0.35) });
  svg += at(promptCard(prog(t, as - 0.5, as)), 740, 960, { r: -3 });
  svg += at(bookmark(ORANGE), 930, 760 + 8 * Math.sin(t * 3), { s: 1.0 * appear(t, sv, 0.4) });
  return { top: headline(`Save this for the next time your phone ${hi("asks")}`, 100), svg, glow: ORANGE };
}

function COVER(T) {
  let svg = stage(BLUE, PURPLE, 800, 1);
  svg += at(phone({ screen: LIGHT, content: signIn(0.1, 8, 1) }), 330, 1290, { s: 2.2 });
  svg += at(promptCard(1), 740, 960, { r: -3 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #46", ORANGE) + headline(`Why does your phone want a ${hi("passkey")} instead of a password?`, 96),
    svg, glow: BLUE,
  };
}
