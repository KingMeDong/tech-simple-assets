# 022 · Why can your phone camera see your TV remote's light?

**Type:** evergreen, share ("try it now"). Backlog idea #32 (owner asked for cooler topics on 2026-12-05).
**Rules:** B (first batch under playbook B1–B4). **Structure arm:** facts (experiment 10: a chain of surprising facts, no "Step one/two/three" labels; first B Reel in slot order).
**Length:** about 36.8 s (narration about 36.2 s, about 190 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("Your remote flashes a light your eyes can't see.").
**CTA:** question ("Did your camera see it?"), a real question the viewer can answer after trying it.

**B-rules check (checklist item 24):**
- B1 "your" test: your phone camera, your TV remote, something you can do right now.
- B2 belief check: you can't see the remote working, but your phone can.
- B3 usable payoff: point the remote at your camera and press a button; if it flashes, the remote is sending. Numbers: about 940 nm vs about 700 nm; tens of thousands of blinks a second.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Why can your phone camera see your TV remote's light? | A generic remote (no brand) points at a phone whose screen is a camera viewfinder; on the viewfinder a white dot flashes at the remote's tip |
| twist | Your remote flashes a light your eyes can't see. | Dashed, fading arcs leave the tip, labelled "invisible"; on "eyes" an eye with a red ✗ above the remote, a green ✓ next to the phone |
| code | Every button press sends a code of short infrared flashes. Inside each flash, the light blinks tens of thousands of times a second. | A time line fills with violet bursts ("one button press"); on "Inside" the first burst is boxed and a magnifier shows a dense blinking wave; on "tens" a counter runs to 38,000 "blinks per second (e.g. one common code)" |
| nm | A typical remote shines at about nine hundred and forty nanometers. | A wavelength ruler draws in: rainbow "visible" part, dark "infrared" part, "wavelength (nanometers)"; a small remote drops a dashed line onto 940 |
| eye | Your eyes only see up to about seven hundred. | A blue eye bracket grows over 380–700 and stops at "700"; a red ✗ next to the 940 line |
| cam | But some phone cameras still pick up nine hundred and forty. On their screen, the invisible flashes turn into a light you can see. | An orange bracket "some phone cameras" grows under the ruler past 940, green ✓ at 940; on "screen" cross-fade to remote → phone: "invisible →", the dot flashes on the viewfinder, "visible on screen" |
| try | So point your remote at your phone camera and press a button. If it flashes, your remote is sending. Nothing there? Try another camera. | Remote aims at the phone; on "press" the button lights and the dot flashes; "sending" ✓ badge; on "Nothing" the dot stops, a turning arrow with a camera icon, "another camera" |
| cta | Did your camera see it? | Remote and viewfinder, dot flashing |

Cover: "HOW IT ACTUALLY WORKS #22" pill (violet), the question as the headline, remote → dashed "invisible" arcs → viewfinder with the white dot, and the ruler with the eye bracket to 700 and "remote ~940".

## Facts and sources

1. Remotes use infrared light: "A remote control uses light waves just beyond the visible spectrum of light—infrared light waves—to change channels on your TV." NASA Science, [Infrared Waves](https://science.nasa.gov/ems/07_infraredwaves).
2. About 940 nm: "A typical television remote control uses infrared energy at a wavelength around 940 nanometers." Same NASA page. A remote-control LED maker gives the same figure: "TSAL6200 is an infrared, 940 nm emitting diode", "Peak wavelength: λp = 940 nm", applications "Infrared remote control units" (Vishay, [TSAL6200 datasheet](https://www.vishay.com/docs/81010/tsal6200.pdf)). The voice says "a typical remote … about 940".
3. Your eyes stop at about 700 nm: "Typically, the human eye can detect wavelengths from 380 to 700 nanometers." NASA Science, [Visible Light](https://science.nasa.gov/ems/09_visiblelight).
4. Some phone cameras see it: "While you cannot 'see' the light emitting from a remote, some digital and cell phone cameras are sensitive to that wavelength of radiation. Try it out!" NASA, Infrared Waves. The voice keeps NASA's "some"; the "Nothing there? Try another camera." line follows from it.
5. A press is a code of short flashes that blink tens of thousands of times a second: remote controls for "home entertainment equipment" use "a reliable and power saving transmission method in which bursts of the carrier frequency are transmitted"; carrier frequencies "between 30 kHz and 56 kHz" (receivers "for the frequencies 30 kHz, 33 kHz, 36 kHz, 38 kHz, 40 kHz, and 56 kHz"); "The NEC code uses bursts at a carrier frequency of 38 kHz"; "Almost all codes have address bits and data bits"; "Usually the data command is repeatedly sent as long as the key is being pressed." Vishay, [Data Formats for IR Remote Control](https://www.vishay.com/docs/80071/dataform.pdf), Rev. 2.3, 26-Jun-2024. "Tens of thousands of times a second" = 30,000–56,000; the on-screen counter shows 38,000 labelled "e.g. one common code" (NEC).
6. "If it flashes, your remote is sending" follows directly from 1, 4 and 5: a flash on the camera screen is the remote's infrared light.

## Not claimed

- No colour for the dot (cameras differ); it is drawn neutral white.
- Not that every remote uses infrared (some use radio or Bluetooth), not that every phone camera shows it, and not that no flash means a broken remote. The voice says "a typical remote", "some phone cameras", and only "if it flashes, your remote is sending".
- No claim about why some cameras show it and others don't (filters were not confirmable from a primary source we could read; Sony's support page on this test refused automated access, so it is not used).
- No silicon or sensor-range figures; no exact upper limit for cameras. The camera bracket on the ruler ends just past 940 with no number.
- The burst pattern on the time line is a stylised example, not a real protocol's timing.

## Brand handling

No brand names, logos or real product UI. The remote and the camera screen are our own generic drawings.

## Lessons

- A ruler that names its axis ("wavelength (nanometers)") lets the voice say "seven hundred" without repeating the unit.
- Sony's support pages blocked automated reads (403), so its camera-test advice was not used, even though it matched; a primary source we cannot read is not a source.
