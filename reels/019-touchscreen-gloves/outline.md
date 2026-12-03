# 019 · Why doesn't your touchscreen work with gloves on?

**Type:** evergreen (share, winter angle). Planned for Thu 2026-12-10.
**Length:** 43.5 s (narration 42.9 s, 136 words, about 191 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question in seasonal search words, then a twist ("Your screen isn't waiting for a push…").
**CTA:** open question ("Do your gloves work on your phone?"), continuing the rotation send → loop → question → save.

Why this hook and not backlog #11's "How does a touchscreen know it's your finger?":
"with gloves on" is what people actually type in winter, and the glove problem is the
payoff, so the title promises exactly what the Reel delivers.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Why doesn't your touchscreen work with gloves on? | Generic phone with generic app tiles; a knitted glove finger taps twice; red ring and ✗, nothing opens |
| twist | Your screen isn't waiting for a push. It's waiting for your finger to steal a little electricity. | Side cross-section: glass, orange transmit electrodes, blue receive electrode. A red "PUSH" arrow is crossed out; field lines bend toward a bare fingertip and blue charge dots flow into it |
| s1 (STEP 1) | Step one: under the glass sits a grid of see-through electrodes. One layer runs across, one runs down. | A glass pane flies past the camera; a faint diamond-pattern grid appears; blue rows draw in on "across", orange columns on "down" |
| s2 (STEP 2) | Step two: a chip sends tiny pulses through one layer and listens on the other, crossing by crossing. | Pulses run down one orange column ("pulse"), a blue row lights up with listening waves ("listen"), then a white ring scans crossing by crossing; the CHANGE meter appears near zero |
| s3 (STEP 3) | Step three: your finger conducts, so near a crossing it pulls some of that signal away. The chip spots the change, and that row and column tell it where you touched. | A bare finger lands on a crossing; blue dots get pulled into it; the finger turns to a ghost, a heat blob blooms, the meter jumps over the threshold (✓); dashed "row 3" and "column 5" call-outs; "TOUCH" chip |
| pay | Most gloves don't conduct. They keep your finger just far enough away that the change is too small to count. | Side view again: a thick knitted glove, the finger inside (cut-away). Charge dots fade before they reach the finger; red "too far" gap marker between skin and glass; meter rises only a little, stays under the threshold, "too small" ✗ |
| fix | Many touchscreen gloves have conductive fibers in the fingertips, so they can do the stealing for you. | Silver fibers appear in the glove's fingertip ("conductive fibers" label); dots now reach the tip; meter jumps over the threshold ✓ |
| cta | Do your gloves work on your phone? | Back to the phone: glove finger taps, orange "?" badge |

Cover: "HOW IT ACTUALLY WORKS #19", "Why doesn't your touchscreen work with gloves on?", the
glove finger on the electrode grid, meter under the threshold with a ✗.

## Facts and sources

1. **Grid of see-through electrodes, one layer across and one down.** Microchip TB3064
   ([PDF](https://ww1.microchip.com/downloads/en/DeviceDoc/93064A.pdf)): "Two layers, each
   having a multitude of conductive electrodes arranged parallel to each other", "The layers
   are oriented with their electrodes orthogonal to each other"; electrodes "are often made of
   Indium Tin Oxide (ITO) for its transparent and conductive properties". The diamond pattern
   on screen follows the note's "series of diamonds interconnected with narrow 'neck' sections".
2. **Pulse one layer, listen on the other, crossing by crossing.** TB3064: "the electrodes on
   one sensor layer serving as receivers and the electrodes on the opposing sensor layer
   serving as transmitters"; "A transmitter electrode on the sensor's top layer is driven with
   voltage pulses"; "Repeat steps 2-5 until each top layer electrode has served as a
   transmitter for a given receiver electrode."
3. **The finger steals some of the signal; the chip spots the change; row and column give the
   position.** TB3064: "A finger touch near the node (intersection) of the receiver and
   transmitter electrodes provides a capacitively coupled ground path, which shunts away some
   of the transmitter pulse injected current"; "the finger touch steals some of the pulse
   injected current"; "Compare the measured node change from baseline against a defined touch
   threshold value"; measurements "correlate touched X and Y axis electrodes into (X,Y)
   coordinate pairs". The CHANGE meter and its threshold line show exactly this comparison.
4. **No push needed.** The detection above is electrical ("near the node"), not mechanical. The
   Reel says the screen "isn't waiting for a push"; it doesn't claim that no phone has a force
   sensor.
5. **Most gloves don't conduct, so the touch isn't detected.** Franz Mensch FAQ
   ([link](https://www.franz-mensch.de/en/faq/touchscreen-gloves)): "most gloves are made of
   non-conductive, insulating materials, which means that the touch is not detected."
6. **"Just far enough away that the change is too small to count."** Capacitance depends on
   the "Distance between the plates", and touch capacitance on "Front panel thickness"
   (TB3064); the change is compared against "a defined touch threshold value" (TB3064). A glove
   adds distance between finger and electrodes, so the change shrinks below the threshold.
7. **Conductive fibers in the fingertips.** Franz Mensch: touchscreen gloves "have conductive
   carbon fibers incorporated into the fingertips"; Ejendals/TEGERA
   ([link](https://ejendals.com/blog/how-tegeras-touchscreen-gloves-work)): "knitting with
   conductive fibers in the glove's fingers", and the glove "needs to have conductive material
   that mimics the skin's own conductivity". Other gloves use a conductive dip or coating
   (Ejendals), hence "Many touchscreen gloves".

Not claimed: scan rates, how thick a glove a "glove mode" can handle, anything about resistive
screens, or that all phones use exactly this two-layer construction (TB3064 calls it "one of
the sensor constructions").

## Lessons

- A rotated capsule doesn't rest on its local tip point: the lowest point of a tip of radius r
  tilted by 35° sits 0.18 r lower. `placeSide()` places fingers by their lowest point so a glove
  never sinks into the glass.
- Clip paths for patterns must match the shape exactly (`knit(…, y0)`), or stitches show
  outside the outline at the far end.
- "Touchscreen gloves have conductive fibers" was a hidden absolute (some use coatings); the
  voice now says "Many touchscreen gloves" (L6). Whisper heard "conductive" as "conducted" in
  one take; the third re-take was clean (L2).
- Keep the meter's ✓/✗ badge beside the meter, not under it, so the lower-right button column
  stays clear.
