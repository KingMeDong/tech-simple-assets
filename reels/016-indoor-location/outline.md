# Reel 016 · Indoor location — outline and production notes

**Status:** produced (2026-11-30), awaiting Claude's review · **Backlog:** #09 ·
**Length:** 42.3 s (narration 41.7 s, 172 wpm, natural pace `LENGTH_SCALE` 1.05,
no override) · **Slot fit:** share topic · **Planned slot:** Mon 2026-12-07,
18:00 German time · **Ending:** spoken + on-screen save CTA "Save this for the
next time your map spins." (2.4 s spoken + 0.6 s end card). **Caption CTA:** save.

Final narration is in `script.json`; visuals in `scene.js`; caption in
`caption.txt`; YouTube text in `youtube.txt` (video link still has the
`COMMIT_SHA` placeholder).

## Angle

The phone is a pure listener. GPS satellites don't track anyone; they broadcast
one way, like lighthouses (GPS.gov's own image). The phone times the signals
and needs at least four to get its position and the time (FAA). Indoors, walls
and roofs block the satellites, so the phone falls back to nearby Wi-Fi networks
and cell towers whose locations are already mapped (Apple; Google adds motion
sensors). Reel 011 told GPS from the plane's side; this one stays on the phone:
timing, the roof that blocks it, and the indoor fallback.

## Beat sheet (as produced)

| Beat | Voiceover | Visual |
|---|---|---|
| Hook | "How does your phone know where you are, indoors?" | Title = the question ("…indoors?" in blue). Satellites drift above a building cross-section; a blue location dot walks along the floor from frame 0; an orange "?" pops on "indoors". |
| Twist | "GPS satellites don't even know you exist. They broadcast one way, like lighthouses. Your phone only listens." | Three satellites send dashed one-way signals down to a phone ("one way"); a lighthouse with a sweeping beam appears on "lighthouses"; on "listens" the headline switches to "Your phone only listens" and an upward arrow is struck out ("sends nothing back"). |
| Step 1 | "…each satellite sends where it is, and the exact time it sent the signal." | One satellite, a message card travels down the signal line: "my position: x, y, z" / "sent 12:00:00.000" (example values). |
| Step 2 | "…your phone checks how late each signal arrives, and turns that delay into a distance." | Stopwatch sweeps; "sent 12:00:00.000", "arrived 12:00:00.070", chip "delay 0.070 s"; a green ruler line grows from the satellite to the phone on "distance" (example values). |
| Step 3 | "With at least four satellites, it works out where you are, and even what time it is." | Four satellites; a distance circle grows from each and all meet at one point; the blue dot lands there with a ✓; "4" badge; "+ the time" chip on "time". |
| Indoors | "But walls and roofs can block the satellites." | A building slides in; the signals stop at the roof (red ✗s, roof turns red); the dot turns grey, "searching…". |
| Plan B | "So your phone switches to what's around you: nearby Wi-Fi networks and cell towers, whose locations are already mapped." | Floor plan: three Wi-Fi routers light up with rings, a cell tower outside; on "mapped" each router gets a location pin ("locations already mapped"), dashed lines link them to the dot, which turns blue again. |
| Payoff | "Some phones also mix in motion sensors." | The dot walks a footstep path through the building; gyroscope and accelerometer icons appear on "motion". |
| CTA | "Save this for the next time your map spins." | Bookmark + a phone map whose heading cone spins. |

## Facts and evidence

| Claim | Evidence | Status |
|---|---|---|
| GPS satellites don't track you; they broadcast one way, like lighthouses | GPS.gov FAQ (https://www.gps.gov/faq): "the GPS satellites themselves do not track anything on the ground. They are simply beacons, like lighthouses, broadcasting one-way reference signals." | **primary** |
| Your phone only listens (to GPS) | GPS.gov (https://www.gps.gov/gps): satellites "transmit one-way signals"; the receiver "receives the signals … and uses the transmitted information to calculate the user's three-dimensional position and time" | **primary** (said about GPS reception only; the phone's other radios are not part of the claim) |
| Each satellite sends where it is and when it sent the signal | GPS.gov: signals "give the current GPS satellite position and time"; FAA How It Works: "time information is placed in the codes broadcast … so that a receiver can continuously determine the time the signal was broadcast" | **primary** |
| The phone turns the delay into a distance | FAA: "The receiver uses the time difference between the time of signal reception and the broadcast time to compute the distance, or range" | **primary** |
| At least four satellites → position and time | FAA: "signals from at least four satellites, to determine their location and time"; "the receiver uses four satellites to compute latitude, longitude, altitude, and time" | **primary** |
| Walls and roofs can block the satellites | Apple Support 102515: "Walls, vehicle roofs, tall buildings, mountains, and other obstructions can block line of sight to GPS satellites"; GPS.gov GPS Accuracy: "Satellite signal blockage due to buildings…", "Indoor or underground use" | **primary** |
| Then the phone switches to nearby Wi-Fi networks and cell towers | Apple: "your device uses Wi-Fi or cellular networks to determine your position until the GPS satellites are visible again"; Google Android Help 3467281: Location Accuracy uses "Wi-Fi access points, cellular network towers, and GPS … particularly in areas where GPS may be unavailable or obscured, such as indoors" | **primary** (both platforms) |
| Whose locations are already mapped | Apple: devices send "geo-tagged locations of nearby Wi-Fi hotspots and cell towers" to build a "crowd-sourced database of Wi-Fi hotspot and cell tower locations" | **primary** (Apple states it explicitly; Google's service uses the same signals) |
| Some phones also mix in motion sensors | Google: "device sensor data, such as accelerometer and gyroscope" | **primary** (Android with Google Play services, hence "some phones") |
| On-screen times 12:00:00.000 / .070, "x, y, z" | Illustration only | labelled "example values" |

**Softened or left out:**
- No accuracy figures in the voice. GPS.gov's "about 4.9 m under open sky" is true but would need the indoor contrast, which has no primary number.
- No claim that phones use other satellite systems besides GPS (true for many phones, but not needed and not sourced here).
- No claim that the phone must connect to the Wi-Fi network, or how exactly the database lookup works.
- No satellite count, orbit height or distance in kilometres on screen (the GPS.gov pages that gave them have moved).
- The accuracy circle around the indoor dot is not drawn larger, to avoid an unsourced accuracy claim.

## Voice QA

- Take 1: "lighthouses" heard as "like houses" (after "like"). Take 2 (kept): no unheard words.
- `render.py` reported no `T.word` misses.

## Lessons

- GPS.gov moved its pages (old `/systems/gps/...` paths return 404); current pages are `/gps`, `/faq`, `/gps-accuracy`.
- A long diagonal "distance" ruler needs the text block placed above its path; check the frame at the end of the segment, when everything is on screen.

## Reproduce

```bash
python3 tools/reel/tts.py reels/016-indoor-location
python3 tools/reel/render.py reels/016-indoor-location
python3 tools/reel/check.py reels/016-indoor-location
```
