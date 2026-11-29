"""Brand assets: profile picture and YouTube banner.

Profile picture (owner's choice 2026-11-29, "variant 3"): a microchip on an
orange background, with a question mark drawn as a glowing circuit trace.
One square file works for Instagram and YouTube (both crop it to a circle).

Usage: python3 brand/make_brand.py
  -> brand/avatar.png (1080x1080), brand/youtube-banner.png (2560x1440)
"""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FONTS = (ROOT / "tools/fonts").as_uri()
CSS = f"""
@font-face {{ font-family: Inter; font-weight: 800; src: url("{FONTS}/Inter-ExtraBold.otf"); }}
@font-face {{ font-family: Inter; font-weight: 600; src: url("{FONTS}/Inter-SemiBold.otf"); }}
body {{ margin: 0; background: transparent; }}
"""
NAVY, CREAM, ORANGE, MUTED = "#0B1426", "#F7F3EA", "#FF7A45", "#8D98B3"

DEFS = """<defs>
 <radialGradient id="bg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stop-color="#FF9A66"/><stop offset="0.55" stop-color="#FF7A45"/><stop offset="1" stop-color="#E35A26"/></radialGradient>
 <radialGradient id="bannerglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF7A45" stop-opacity="0.38"/><stop offset="1" stop-color="#FF7A45" stop-opacity="0"/></radialGradient>
 <linearGradient id="chip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E3156"/><stop offset="1" stop-color="#0A1222"/></linearGradient>
 <linearGradient id="pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22365E"/><stop offset="1" stop-color="#0D1830"/></linearGradient>
 <linearGradient id="pinh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22365E"/><stop offset="1" stop-color="#0D1830"/></linearGradient>
 <filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
 <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>"""


def traces(color, opacity):
    """PCB traces running out from six pins on each side, ending in pads (1080 design space)."""
    segs, pads = [], []
    for v, d in ((330, -60), (540, 0), (750, 60)):
        far = 90 if not d else 140 - abs(d)
        segs += [f"M {v} 170 L {v} 140 L {v + d} {far}", f"M {v} 910 L {v} 940 L {v + d} {1080 - far}",
                 f"M 170 {v} L 140 {v} L {far} {v + d}", f"M 910 {v} L 940 {v} L {1080 - far} {v + d}"]
        pads += [(v + d, far), (v + d, 1080 - far), (far, v + d), (1080 - far, v + d)]
    p = "".join(f'<path d="{s}"/>' for s in segs) + "".join(f'<circle cx="{x}" cy="{y}" r="15"/>' for x, y in pads)
    return (f'<g stroke="{color}" stroke-opacity="{opacity}" stroke-width="12" fill="none" '
            f'stroke-linecap="round" stroke-linejoin="round">{p}</g>')


def chip():
    pins = []
    for i in range(5):
        o = 330 + i * 105
        pins += [f'<rect x="{o-21}" y="165" width="42" height="90" rx="12" fill="url(#pin)"/>',
                 f'<rect x="{o-21}" y="825" width="42" height="90" rx="12" fill="url(#pin)"/>',
                 f'<rect x="165" y="{o-21}" width="90" height="42" rx="12" fill="url(#pinh)"/>',
                 f'<rect x="825" y="{o-21}" width="90" height="42" rx="12" fill="url(#pinh)"/>']
    q = "M -180 -100 L -180 -190 L -90 -280 L 90 -280 L 180 -190 L 180 -90 L 90 0 L 0 0 L 0 120"
    return f"""<ellipse cx="540" cy="575" rx="330" ry="330" fill="#5A1E05" opacity="0.35" filter="url(#sh)"/>
{''.join(pins)}
<rect x="230" y="230" width="620" height="620" rx="88" fill="url(#chip)"/>
<rect x="236" y="236" width="608" height="608" rx="82" fill="none" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="4"/>
<rect x="282" y="282" width="516" height="516" rx="54" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="4"/>
<circle cx="322" cy="322" r="20" fill="{ORANGE}"/>
<g transform="translate(540 538) scale(0.6)" filter="url(#glow)">
  <path d="{q}" fill="none" stroke="{ORANGE}" stroke-width="96" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="-180" cy="-80" r="64" fill="{ORANGE}"/><circle cx="-180" cy="-80" r="25" fill="#101C36"/>
  <circle cx="0" cy="285" r="72" fill="{ORANGE}"/><circle cx="0" cy="285" r="28" fill="#101C36"/>
</g>"""


AVATAR = (f'<svg id="art" width="1080" height="1080" viewBox="0 0 1080 1080">{DEFS}'
          f'<rect width="1080" height="1080" fill="url(#bg)"/>{traces("#B8481B", 0.75)}{chip()}</svg>')

# YouTube banner 2560x1440: everything important inside the 1546x423 safe area
# (x 507-2053, y 508-931), which is what phones show.
BANNER = f"""<svg id="art" width="2560" height="1440" viewBox="0 0 2560 1440">{DEFS}
  <rect width="2560" height="1440" fill="{NAVY}"/>
  <circle cx="700" cy="720" r="520" fill="url(#bannerglow)"/>
  <g transform="translate(470 490) scale(0.4259)">{traces("#3D9BFF", 0.35)}{chip()}</g>
  <text x="980" y="680" font-family="Inter" font-weight="800" font-size="104" fill="{CREAM}">Everyday tech,</text>
  <text x="980" y="800" font-family="Inter" font-weight="800" font-size="104" fill="{ORANGE}">simply explained.</text>
  <text x="984" y="878" font-family="Inter" font-weight="600" font-size="42" fill="{MUTED}">New Short every day · @tech.simple.explained</text>
</svg>"""


def main():
    out = ROOT / "brand"
    exe = os.environ.get("CHROMIUM_PATH", "/opt/pw-browsers/chromium")
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=exe if Path(exe).exists() else None, args=["--no-sandbox"])
        for name, svg, (w, h) in (("avatar.png", AVATAR, (1080, 1080)),
                                  ("youtube-banner.png", BANNER, (2560, 1440))):
            page = b.new_page(viewport={"width": w, "height": h})
            page.set_content(f"<!doctype html><html><head><style>{CSS}</style></head><body>{svg}</body></html>")
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(200)
            page.locator("#art").screenshot(path=str(out / name))
        b.close()
    print("written:", out / "avatar.png", out / "youtube-banner.png")


if __name__ == "__main__":
    main()
