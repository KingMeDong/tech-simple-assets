// Reel 017 — When does a song count as a play? (Spotify Wrapped, topical)
// Idea: a play counter that refuses to move. Pressing play does nothing; only a run past 0:30
// ticks it up, a skip at 0:29 doesn't (Spotify Newsroom 2025 methodology + 2026 Wrapped Explained).
// Then: every play counts once (3 min = 10 min), top songs = most plays, the Wrapped year is
// Jan 1 – Nov 15, minutes are real listening time (2x podcast), white noise counts for minutes
// but not for taste. All songs, artists, art and play counts on screen are generic or made up.
// No logos, no brand colours: our own navy/orange/blue palette only.

const PURPLE = "#8B6CFF";
const at = (inner, x, y, o = {}) => g(inner, { x, y, ...o });
const lbl = (str, x, y, size, color = C.muted, o = 1, anchor = "middle", w = 700) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" opacity="${clamp(o)}" class="svgt" style="font-size:${size}px;font-weight:${w}" fill="${color}">${str}</text>`;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const okBadge = (k, r = 30) => badge(check(C.bg, k), C.blue, r);
const noBadge = (r = 30) => badge(g(cross(C.bg), { s: 0.8 }), C.red, r);

// ---------- icons ----------
const ART = { A: [C.accent, C.red], B: [C.blue, PURPLE], C: [PURPLE, C.accent], D: [C.red, PURPLE], E: [C.blue, C.accent] };
function art(key, size = 220) { // generic cover art, centred
  const [c1, c2] = ART[key], h = size / 2, id = `art${key}${size}`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect x="${-h}" y="${-h}" width="${size}" height="${size}" rx="${size * 0.13}" fill="url(#${id})"/>
    <circle r="${size * 0.34}" fill="none" stroke="${C.ink}" stroke-width="${size * 0.02}" opacity="0.25"/>
    <circle r="${size * 0.22}" fill="none" stroke="${C.ink}" stroke-width="${size * 0.02}" opacity="0.25"/>
    ${g(note(C.ink), { s: size / 220 })}`;
}
function note(color = C.ink) { // ~90 high
  return `<ellipse cx="-14" cy="28" rx="20" ry="15" transform="rotate(-20 -14 28)" fill="${color}"/>
    <line x1="4" y1="26" x2="4" y2="-44" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 4 -44 C 18 -34 34 -30 30 -10" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
}
const playIcon = (c = C.bg) => `<path d="M -14 -22 L 22 0 L -14 22 Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`;
const pauseIcon = (c = C.bg) => `<rect x="-18" y="-22" width="12" height="44" rx="4" fill="${c}"/><rect x="6" y="-22" width="12" height="44" rx="4" fill="${c}"/>`;
const nextIcon = (c = C.ink) => `<path d="M -22 -22 L 12 0 L -22 22 Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><rect x="14" y="-24" width="10" height="48" rx="4" fill="${c}"/>`;
const prevIcon = (c = C.ink) => `<g transform="scale(-1 1)">${nextIcon(c)}</g>`;
function mic(color = C.ink) { // ~130 high
  return `<rect x="-24" y="-62" width="48" height="80" rx="24" fill="${color}"/>
    <path d="M -40 -8 A 40 40 0 0 0 40 -8" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <line x1="0" y1="32" x2="0" y2="56" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
    <line x1="-24" y1="58" x2="24" y2="58" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`;
}
function arc(r, k, color, sw) { // clockwise arc from 12 o'clock, k 0..1
  if (k <= 0.001) return "";
  if (k >= 0.999) return `<circle r="${r}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
  const a = (-90 + 360 * k) * Math.PI / 180;
  return `<path d="M 0 ${-r} A ${r} ${r} 0 ${k > 0.5 ? 1 : 0} 1 ${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
}
function noiseWave(t, w = 300, amp = 38, color = C.muted) { // jittery white-noise line, centred
  let d = "";
  for (let i = 0; i <= 60; i++) {
    const x = -w / 2 + (w * i) / 60;
    const n = Math.sin(i * 12.9898 + Math.floor(t * 12) * 78.233) * 43758.5453;
    const y = (n - Math.floor(n) - 0.5) * 2 * amp;
    d += `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>`;
}
function jar(label, color, fill = 0) { // open-top jar, centred on its middle, 220 x 200
  const fh = 170 * clamp(fill);
  return `<clipPath id="jc${label}"><path d="M -100 -100 V 70 Q -100 100 -70 100 H 70 Q 100 100 100 70 V -100 Z"/></clipPath>
    <rect x="-100" y="${100 - fh}" width="200" height="${fh}" fill="${color}" opacity="0.55" clip-path="url(#jc${label})"/>
    <path d="M -100 -100 V 70 Q -100 100 -70 100 H 70 Q 100 100 100 70 V -100" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
    ${lbl(label, 0, 150, 34, C.ink, 1, "middle", 800)}`;
}

// play counter badge
function counter(n, pop = 0, shake = 0, fill = C.accent) {
  const s = 1 + 0.25 * Math.sin(Math.PI * clamp(pop));
  const dx = Math.sin(shake * Math.PI * 6) * 10 * (1 - shake) * (shake > 0 ? 1 : 0);
  return g(`<circle r="70" fill="${fill}"/>` + lbl(String(n), 0, 14, 64, C.bg, 1, "middle", 800) +
    lbl("PLAYS", 0, 46, 20, C.bg, 1, "middle", 800), { x: dx, s });
}

// big song card (hook, twist, cta): frame 740 x 500 centred at 540, 810
function songCard(t, { key = "A", name = "Song A", pos = 0, dur = 204, playing = true, press = 0, o = 1, x = 0 } = {}) {
  const X0 = 220, X1 = 860, by = 905;
  const k = clamp(pos / dur);
  const px = lerp(X0, X1, k);
  const bs = 1 - 0.18 * Math.sin(Math.PI * clamp(press));
  let s = `<rect x="170" y="560" width="740" height="500" rx="36" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>`;
  s += at(art(key, 220), 330, 720);
  s += lbl(name, 480, 690, 50, C.ink, 1, "start", 800);
  s += `<rect x="480" y="720" width="250" height="22" rx="11" fill="${C.muted}" opacity="0.6"/>
    <rect x="480" y="760" width="170" height="22" rx="11" fill="${C.muted}" opacity="0.35"/>`;
  s += `<rect x="${X0}" y="${by - 7}" width="${X1 - X0}" height="14" rx="7" fill="${C.line}"/>
    <rect x="${X0}" y="${by - 7}" width="${Math.max(14, px - X0)}" height="14" rx="7" fill="${C.accent}"/>
    <circle cx="${px.toFixed(1)}" cy="${by}" r="17" fill="${C.ink}"/>`;
  s += lbl(mmss(pos), X0, by + 52, 30, C.muted, 1, "start", 700) + lbl(mmss(dur), X1, by + 52, 30, C.muted, 1, "end", 700);
  s += at(prevIcon(C.ink), 400, 1005, { s: 0.9 }) + at(nextIcon(C.ink), 680, 1005, { s: 0.9 });
  s += at(`<circle r="44" fill="${C.ink}"/>` + (playing ? pauseIcon(C.bg) : playIcon(C.bg)), 540, 1005, { s: bs });
  return g(s, { x, o });
}

// zoomed timeline 0:00–0:40 with the 0:30 marker (s1, cover)
const ZX0 = 120, ZX1 = 960, ZY = 880, ZMAX = 40;
const zx = s => lerp(ZX0, ZX1, clamp(s / ZMAX));
function zoomBar(t, pos, glow = 0, color = C.accent, o = 1) {
  const px = zx(pos), mx = zx(30);
  let s = `<rect x="${ZX0}" y="${ZY - 12}" width="${ZX1 - ZX0}" height="24" rx="12" fill="${C.line}"/>
    <rect x="${ZX0}" y="${ZY - 12}" width="${Math.max(24, px - ZX0).toFixed(1)}" height="24" rx="12" fill="${color}"/>`;
  // 0:30 marker
  s += `<circle cx="${mx}" cy="${ZY}" r="${30 + 14 * glow}" fill="${C.blue}" opacity="${0.18 + 0.3 * glow}"/>
    <line x1="${mx}" y1="${ZY - 46}" x2="${mx}" y2="${ZY + 46}" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/>`;
  s += lbl("0:30", mx, ZY + 92, 38, C.blue, 1, "middle", 800) + lbl("0:00", ZX0, ZY + 92, 32, C.muted, 1, "start", 700);
  // playhead + time bubble
  s += `<circle cx="${px.toFixed(1)}" cy="${ZY}" r="22" fill="${C.ink}"/>`;
  s += at(`<rect x="-62" y="-30" width="124" height="60" rx="18" fill="${C.ink}"/><path d="M -12 28 L 0 42 L 12 28 Z" fill="${C.ink}"/>` +
    lbl(mmss(pos), 0, 13, 36, C.bg, 1, "middle", 800), px, ZY - 86);
  return g(s, { o });
}
function miniSong(key, name, o = 1) { // small card row at the top of s1
  return g(at(art(key, 120), 190, 640) + lbl(name, 280, 632, 44, C.ink, 1, "start", 800) +
    `<rect x="280" y="656" width="200" height="18" rx="9" fill="${C.muted}" opacity="0.5"/>`, { o });
}

function SCENE(t, T) {
  // ---------------- Hook: a song plays; the counter asks "?" ----------------
  if (t < T.start("twist")) {
    const pos = 12 + t * 4;
    let svg = songCard(t, { pos, playing: true });
    const q = 0.5 + 0.5 * Math.sin(t * 6);
    svg += at(`<circle r="70" fill="${C.accent}"/>` + lbl("?", 0, 24, 72, C.bg, 1, "middle", 800), 880, 580, { s: 1 + 0.06 * q });
    return { top: headline(`When does a song count as a ${hi("play?", C.accent)}`, 86), svg, glow: C.accent };
  }

  // ---------------- Twist: not when you press play ----------------
  if (t < T.start("s1")) {
    const a = T.start("twist");
    const press = T.word("twist", "press");
    const pk = prog(t, press - 0.05, press + 0.3);
    const playing = t > press + 0.1;
    const pos = playing ? (t - press - 0.1) * 3 : 0;
    let svg = songCard(t, { key: "A", pos, playing, press: pk });
    // tap ring on the play button
    const ring = prog(t, press, press + 0.5);
    if (ring > 0 && ring < 1) svg += `<circle cx="540" cy="1005" r="${lerp(44, 110, ring)}" fill="none" stroke="${C.ink}" stroke-width="6" opacity="${1 - ring}"/>`;
    const nA = appear(t, press + 0.1, 0.3, ease.out);
    svg += at(counter(0, 0, prog(t, press + 0.2, press + 0.9)), 880, 580);
    svg += at(`<rect x="-92" y="-28" width="184" height="56" rx="28" fill="${C.bg}" stroke="${C.red}" stroke-width="4"/>` +
      lbl("not yet", 0, 12, 32, C.red, 1, "middle", 800), 880, 690, { o: nA, s: lerp(0.8, 1, nA) });
    return { top: headline(`Not when you ${hi("press play", C.red)}`, 86), topO: ease.out(prog(t, a, a + 0.25)), svg, glow: C.red };
  }

  // ---------------- Step 1: more than 0:30 counts, a skip at 0:29 doesn't ----------------
  if (t < T.start("s2")) {
    const a = T.start("s1");
    const th = T.word("s1", "thirty"), skip = T.word("s1", "skip"), tn = T.word("s1", "twenty-nine"), nev = T.word("s1", "never");
    const inA = ease.out(prog(t, a, a + 0.35));
    const runB = t >= skip - 0.35;
    let svg = "", n = 0, pop = 0, shake = 0, cIn = inA, cFill = C.accent;
    if (!runB) {
      // run A: playhead passes 0:30 around "thirty"; the counter ticks at 0:31 (rule: MORE than 30 s)
      const t0 = a + 0.1, t1 = th + 0.5;
      const pos = lerp(0, 33, prog(t, t0, t1));
      const cross = t0 + (31 / 33) * (t1 - t0);
      const passed = pos >= 31;
      n = passed ? 1 : 0;
      pop = prog(t, cross, cross + 0.35);
      svg += miniSong("A", "Song A", inA);
      svg += zoomBar(t, pos, passed ? 1 : 0.4 + 0.4 * Math.sin(t * 6), C.accent, inA);
      const okA = appear(t, cross, 0.3);
      svg += at(okBadge(prog(t, cross, cross + 0.3), 34), 300, 1040, { o: okA, s: okA });
      svg += lbl("more than 0:30 = 1 play", 350, 1052, 36, C.blue, okA, "start", 800);
    } else {
      // run B: next song, skipped at 0:29
      const bIn = ease.out(prog(t, skip - 0.35, skip));
      const pos = lerp(0, 29, ease.out(prog(t, skip - 0.2, tn + 0.35)));
      // Song B has its own counter: it starts at 0 and stays 0 through the skip
      n = 0;
      cIn = bIn;
      const sk = appear(t, tn + 0.35, 0.3);
      shake = prog(t, nev, nev + 0.8);
      if (t >= nev && t < nev + 0.6) cFill = C.red;
      svg += miniSong("B", "Song B", bIn);
      svg += zoomBar(t, pos, 0.5, PURPLE, 1);
      // skip button pops beside the playhead
      svg += at(`<circle r="46" fill="${C.ink}"/>` + nextIcon(C.bg), zx(29) - 190, ZY - 90, { s: sk, o: sk });
      const no = appear(t, nev - 0.2, 0.3);
      svg += at(noBadge(34), 300, 1040, { o: no, s: no });
      svg += lbl("skipped at 0:29 = no play", 350, 1052, 36, C.red, no, "start", 800);
    }
    svg += at(counter(n, pop, shake, cFill), 880, 640, { o: cIn, s: lerp(0.6, 1, cIn) });
    const top = runB
      ? pill("RULE 1", C.blue) + headline(`Skip at 0:29? ${hi("Doesn't count", C.red)}`, 76)
      : pill("RULE 1", C.blue) + headline(`It has to play<br>${hi("more than 30&nbsp;s", C.blue)}`, 76);
    return { top, topO: inA, svg, glow: runB ? C.red : C.blue };
  }

  // ---------------- Step 2: every play counts once; top songs = most plays ----------------
  if (t < T.start("s3")) {
    const a = T.start("s2");
    const three = T.word("s2", "three-minute"), ten = T.word("s2", "ten-minute"), once = T.word("s2", "once");
    const your = T.word("s2", "your"), most = T.word("s2", "most");
    const inA = ease.out(prog(t, a, a + 0.35));
    if (t < your - 0.3) {
      let svg = "";
      const rows = [{ y: 720, w: 168, len: "3:00", at: three, name: "3-minute song", key: "A" }, { y: 940, w: 560, len: "10:00", at: ten, name: "10-minute song", key: "B" }];
      rows.forEach((r, i) => {
        const ra = appear(t, a + 0.15 + i * 0.15, 0.35, ease.out);
        const fk = ease.inOut(prog(t, r.at - 0.1, r.at + 0.7));
        svg += at(art(r.key, 90), 165, r.y - 70, { o: ra });
        svg += lbl(r.name, 230, r.y - 58, 38, C.ink, ra, "start", 800);
        svg += `<g opacity="${ra}"><rect x="120" y="${r.y - 14}" width="${r.w}" height="28" rx="14" fill="${C.line}"/>
          <rect x="120" y="${r.y - 14}" width="${Math.max(28, r.w * fk).toFixed(1)}" height="28" rx="14" fill="${i ? PURPLE : C.accent}"/></g>`;
        svg += lbl(r.len, 120 + r.w + 18, r.y + 12, 34, C.muted, ra * (fk > 0.95 ? 1 : 0.5), "start", 800);
        const ck = appear(t, once - 0.35 + i * 0.12, 0.35);
        svg += at(`<rect x="-92" y="-40" width="184" height="80" rx="40" fill="${C.accent}"/>` + lbl("+1 play", 0, 12, 36, C.bg, 1, "middle", 800), 900, r.y, { s: ck, o: ck });
      });
      const eq = appear(t, once + 0.15, 0.3, ease.out);
      svg += lbl("=", 900, 852, 64, C.ink, eq, "middle", 800);
      return { top: pill("RULE 2", C.accent) + headline(`Every play ${hi("counts the same", C.accent)}`, 76), topO: inA, svg, glow: C.accent };
    }
    // ranked top songs (example values)
    const b = your - 0.3;
    const list = [["C", "Song C", 212], ["A", "Song A", 187], ["E", "Song E", 140], ["B", "Song B", 96], ["D", "Song D", 58]];
    let svg = "";
    const hiK = ease.out(prog(t, most - 0.2, most + 0.3));
    list.forEach(([key, name, n], i) => {
      const y = 600 + i * 95;
      const ra = ease.out(prog(t, b + 0.1 + i * 0.12, b + 0.5 + i * 0.12));
      let row = "";
      if (i === 0) row += `<rect x="90" y="${y - 42}" width="900" height="84" rx="24" fill="${C.accent}" opacity="${0.22 * hiK}" stroke="${C.accent}" stroke-width="${4 * hiK}"/>`;
      row += lbl(String(i + 1), 130, y + 14, 42, i === 0 ? C.accent : C.muted, 1, "middle", 800);
      row += at(art(key, 64), 205, y);
      row += lbl(name, 255, y + 13, 38, C.ink, 1, "start", 800);
      const bw = 330 * n / 212;
      row += `<rect x="470" y="${y - 12}" width="${(bw * ra).toFixed(1)}" height="24" rx="12" fill="${i === 0 ? C.accent : C.blue}" opacity="${i === 0 ? 1 : 0.7}"/>`;
      row += lbl(`${n} plays`, 970, y + 13, 34, C.ink, 1, "end", 800);
      svg += g(row, { x: lerp(120, 0, ra), o: ra });
    });
    svg += lbl("example values", 540, 1095, 26, C.muted, appear(t, b + 0.6, 0.3, ease.out) * 0.9, "middle", 600);
    return { top: pill("RULE 2", C.accent) + headline(`Top songs = ${hi("most plays", C.accent)}`, 76), topO: ease.out(prog(t, b, b + 0.3)), svg, glow: C.accent };
  }

  // ---------------- Step 3: the Wrapped year is Jan 1 – Nov 15 ----------------
  if (t < T.start("s4")) {
    const a = T.start("s3");
    const ends = T.word("s3", "ends"), jan = T.word("s3", "january"), nov = T.word("s3", "november"), fif = T.word("s3", "fifteenth");
    const inA = ease.out(prog(t, a, a + 0.35));
    const M = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const BW = 130, BH = 120, GAP = 18, X0 = 105, Y0 = 640;
    const cutK = ease.out(prog(t, ends - 0.1, ends + 0.4));
    const fillK = ease.inOut(prog(t, jan - 0.1, fif + 0.2)); // 0..1 over Jan 1 .. Nov 15 (10.5 months)
    const cutX = X0 + 4 * (BW + GAP) + BW / 2; // middle of NOV block
    let svg = "";
    M.forEach((m, i) => {
      const r = Math.floor(i / 6), c = i % 6;
      const x = X0 + c * (BW + GAP), y = Y0 + r * (BH + 40);
      const ba = appear(t, a + 0.03 * i, 0.3, ease.out);
      const fm = clamp(fillK * 10.5 - i); // 0..1 fill of this month
      const after = i === 11 ? 1 : i === 10 ? 0.5 : 0; // part after the cut
      let b = `<rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="18" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>`;
      if (fm > 0) b += `<rect x="${x}" y="${y}" width="${(BW * Math.min(fm, i === 10 ? 0.5 : 1)).toFixed(1)}" height="${BH}" rx="18" fill="${C.accent}" opacity="0.85"/>`;
      if (after > 0 && cutK > 0) {
        const ax = i === 10 ? x + BW / 2 : x;
        b += `<rect x="${ax}" y="${y}" width="${BW * after}" height="${BH}" rx="${i === 10 ? 4 : 18}" fill="${C.bg}" opacity="${0.75 * cutK}"/>`;
        for (let h = 0; h < 6; h++) {
          const sx = ax + h * 24, ex = Math.min(ax + BW * after - 4, sx + 46);
          if (ex > sx + 4) b += `<line x1="${sx}" y1="${y + BH - 4}" x2="${ex}" y2="${Math.max(y + 4, y + BH - 4 - (ex - sx) * 2.4)}" stroke="${C.muted}" stroke-width="3" opacity="${0.35 * cutK}"/>`;
        }
      }
      b += lbl(m, x + BW / 2, y + BH / 2 + 12, 34, fm > 0.5 ? C.bg : (after === 1 && cutK > 0.5 ? C.muted : C.ink), 1, "middle", 800);
      svg += g(b, { o: ba });
    });
    // the cut line through NOV
    const ry = Y0 + BH + 40;
    svg += `<line x1="${cutX}" y1="${ry - 28}" x2="${cutX}" y2="${lerp(ry - 28, ry + BH + 28, cutK).toFixed(1)}" stroke="${C.red}" stroke-width="8" stroke-dasharray="16 10" stroke-linecap="round" opacity="${cutK > 0 ? 1 : 0}"/>`;
    const nA = appear(t, fif - 0.15, 0.3, ease.out);
    svg += lbl("NOV 15", cutX, ry + BH + 72, 38, C.red, nA, "middle", 800);
    svg += lbl("not counted", X0 + 5 * (BW + GAP) + BW, ry + BH + 120, 32, C.muted, cutK, "end", 800);
    const jA = appear(t, jan - 0.15, 0.3, ease.out);
    svg += lbl("JAN 1", X0, Y0 - 24, 36, C.accent, jA, "start", 800);
    const top = t > jan - 0.2
      ? pill("RULE 3", C.red) + headline(`Wrapped counts<br>${hi("Jan&nbsp;1&nbsp;–&nbsp;Nov&nbsp;15", C.accent)}`, 76)
      : pill("RULE 3", C.red) + headline(`Your year ${hi("ends early", C.red)}`, 76);
    return { top, topO: inA, svg, glow: t > jan ? C.accent : C.red };
  }

  // ---------------- Step 4: minutes = real listening time ----------------
  if (t < T.start("s5")) {
    const a = T.start("s4");
    const real = T.word("s4", "real"), hour = T.word("s4", "hour-long"), dbl = T.word("s4", "double"), adds = T.word("s4", "adds"), thirty = T.word("s4", "thirty");
    const inA = ease.out(prog(t, a, a + 0.35));
    const C1 = { x: 290, y: 800 }, C2 = { x: 770, y: 800 };
    let svg = "";
    // podcast chip
    const pA = appear(t, hour - 0.25, 0.35);
    svg += at(`<rect x="-150" y="-140" width="300" height="280" rx="34" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` +
      at(mic(C.ink), 0, -30, { s: 0.9 }) + lbl("60-min podcast", 0, 100, 32, C.ink, 1, "middle", 800), C1.x, C1.y, { s: lerp(0.85, 1, pA), o: pA });
    const dA = appear(t, dbl - 0.1, 0.35);
    svg += at(`<circle r="50" fill="${C.accent}"/>` + lbl("2×", 0, 16, 46, C.bg, 1, "middle", 800), C1.x + 130, C1.y - 130, { s: dA, o: dA });
    // flow arrow
    const fk = ease.out(prog(t, adds - 0.2, adds + 0.3));
    svg += `<line x1="460" y1="800" x2="${lerp(460, 590, fk).toFixed(1)}" y2="800" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 12" stroke-dashoffset="${(-t * 50).toFixed(1)}" opacity="${fk}"/>`;
    svg += `<path d="M 580 782 L 604 800 L 580 818" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${fk}"/>`;
    // minutes clock: ticks during "real time", then fills to 30 of 60 min
    const cA = appear(t, a + 0.1, 0.35);
    const ck = 0.5 * ease.inOut(prog(t, adds, thirty + 0.3));
    const hand = (-90 + (t - a) * 140) * Math.PI / 180;
    let clock = `<circle r="150" fill="${C.bg2}"/><circle r="150" fill="none" stroke="${C.line}" stroke-width="26"/>` + arc(150, ck, C.accent, 26);
    for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; clock += `<line x1="${(118 * Math.cos(q)).toFixed(1)}" y1="${(118 * Math.sin(q)).toFixed(1)}" x2="${(106 * Math.cos(q)).toFixed(1)}" y2="${(106 * Math.sin(q)).toFixed(1)}" stroke="${C.muted}" stroke-width="5"/>`; }
    const tA = appear(t, thirty - 0.1, 0.3);
    if (tA < 0.5) clock += `<line x1="0" y1="0" x2="${(80 * Math.cos(hand)).toFixed(1)}" y2="${(80 * Math.sin(hand)).toFixed(1)}" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="${C.ink}"/>`;
    clock += g(lbl("+30", 0, 6, 76, C.accent, 1, "middle", 800) + lbl("minutes", 0, 50, 30, C.ink, 1, "middle", 800), { s: tA, o: tA });
    svg += at(clock, C2.x, C2.y, { s: lerp(0.85, 1, cA), o: cA });
    svg += lbl("real listening time", C2.x, 1010, 32, C.muted, appear(t, real - 0.1, 0.3, ease.out), "middle", 800);
    return { top: headline(`Minutes = ${hi("real listening time", C.accent)}`, 82), topO: inA, svg, glow: C.accent };
  }

  // ---------------- Step 5: white noise → minutes yes, taste no ----------------
  if (t < T.start("cta")) {
    const a = T.start("s5");
    const mins = T.word("s5", "minutes"), left = T.word("s5", "left");
    const inA = ease.out(prog(t, a, a + 0.35));
    const SRC = { x: 540, y: 620 }, J1 = { x: 300, y: 900 }, J2 = { x: 780, y: 900 };
    let svg = "";
    svg += at(`<rect x="-190" y="-62" width="380" height="124" rx="30" fill="${C.bg2}" stroke="${C.line}" stroke-width="4"/>` + noiseWave(t, 300, 36, C.ink), SRC.x, SRC.y, { o: inA });
    svg += lbl("white noise", SRC.x, SRC.y + 104, 32, C.muted, inA, "middle", 800);
    // blob 1 → minutes jar
    const k1 = ease.inOut(prog(t, mins - 0.6, mins + 0.1));
    const in1 = t > mins + 0.1;
    svg += at(jar("MINUTES", C.blue, in1 ? lerp(0.3, 0.55, ease.out(prog(t, mins + 0.1, mins + 0.5))) : 0.3), J1.x, J1.y);
    if (k1 > 0 && !in1) {
      const bx = lerp(SRC.x - 200, J1.x, k1), by = lerp(SRC.y, J1.y - 60, k1) - Math.sin(Math.PI * k1) * 80;
      svg += at(`<circle r="34" fill="${C.ink}" opacity="0.9"/>` + noiseWave(t, 44, 10, C.bg), bx, by);
    }
    const ok = appear(t, mins + 0.1, 0.3);
    svg += at(okBadge(prog(t, mins + 0.1, mins + 0.4), 36), J1.x + 110, J1.y - 110, { s: ok, o: ok });
    // blob 2 → bounces off the taste jar
    svg += at(jar("TASTE", PURPLE, 0.3), J2.x, J2.y);
    const k2 = prog(t, left - 0.6, left + 0.5);
    if (k2 > 0 && k2 < 1) {
      let bx, by;
      if (k2 < 0.55) { const q = ease.inOut(k2 / 0.55); bx = lerp(SRC.x + 200, J2.x, q); by = lerp(SRC.y, J2.y - 120, q) - Math.sin(Math.PI * q) * 70; }
      else { const q = ease.out((k2 - 0.55) / 0.45); bx = lerp(J2.x, J2.x + 170, q); by = J2.y - 120 - Math.sin(Math.PI * q) * 90 + q * 40; }
      svg += at(`<circle r="34" fill="${C.ink}" opacity="${k2 < 0.55 ? 0.9 : 0.9 * (1 - (k2 - 0.55) / 0.45)}"/>` + noiseWave(t, 44, 10, C.bg), bx, by);
    }
    const no = appear(t, left - 0.05, 0.3);
    svg += `<line x1="${J2.x - 110}" y1="${J2.y - 104}" x2="${J2.x + 110}" y2="${J2.y - 104}" stroke="${C.red}" stroke-width="10" stroke-linecap="round" opacity="${no}"/>`;
    svg += at(noBadge(36), J2.x + 110, J2.y - 110, { s: no, o: no });
    const top = t > left - 0.2
      ? headline(`…but ${hi("not", C.red)} to your taste`, 84)
      : headline(`White noise ${hi("adds minutes", C.blue)}`, 84);
    return { top, topO: inA, svg, glow: t > left ? C.red : C.blue };
  }

  // ---------------- CTA: the friend who skips every song at 0:20 ----------------
  const a = T.start("cta");
  const k = ease.out(prog(t, a, a + 0.35));
  const per = 1.25, ph = ((t - a) % per) / per, idx = Math.floor((t - a) / per);
  const keys = ["C", "E", "D", "A", "B"], names = ["Song C", "Song E", "Song D", "Song A", "Song B"];
  const pos = lerp(0, 20, clamp(ph / 0.7));
  const out = ease.inOut(prog(ph, 0.78, 1));
  let svg = songCard(t, { key: keys[idx % 5], name: names[idx % 5], pos, playing: true, x: -out * 900, o: 1 - out * 0.6 });
  if (ph > 0.7) {
    const sk = prog(ph, 0.7, 0.85);
    svg += at(`<circle r="${44 + 20 * Math.sin(Math.PI * sk)}" fill="${C.accent}" opacity="0.5"/>`, 680, 1005);
  }
  svg += at(counter(0, 0, 0), 880, 580, { o: k });
  return {
    noCaptions: t > T.narrationEnd,
    top: headline(`Send this to the friend who skips at ${hi("0:20", C.accent)}`, 80),
    topO: k, svg, glow: C.accent,
  };
}

function COVER(T) {
  let svg = miniSong("A", "Song A");
  svg += zoomBar(0, 29, 1, C.accent);
  svg += at(`<circle r="70" fill="${C.accent}"/>` + lbl("?", 0, 24, 72, C.bg, 1, "middle", 800), 880, 640);
  svg += lbl("1 play… or 0?", 540, 1075, 56, C.ink, 1, "middle", 800);
  svg = g(svg, { y: 70 });
  return {
    noCaptions: true,
    top: pill("HOW IT ACTUALLY WORKS #17", C.accent) + headline(`When does a song count as a ${hi("play?", C.accent)}`, 92),
    svg, glow: C.accent,
  };
}
