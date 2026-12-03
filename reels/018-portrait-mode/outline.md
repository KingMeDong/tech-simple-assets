# 018 · How does portrait mode blur the background?

**Type:** evergreen (share slot).
**Length:** 43.5 s (narration 42.3 s, about 186 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("The blur isn't from the lens. It's computed.").
**Ending:** seamless loop, no spoken CTA: the video ends 1.2 s after the payoff, with an end card that brings back the title and un-blurs the photo into the first frame. The caption carries a send CTA, as with Reel 015.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | How does portrait mode blur the background? | Illustrated generic photo (person silhouette, trees, city lights at dusk). Tap-to-focus brackets snap onto the face at t = 0 while the background melts into blur and the lights grow into bokeh discs |
| twist | The blur isn't from the lens. It's computed. | Lens icon gets a red ✗; a scan line with a pixel grid re-computes the blur; chip icon "f(x)" gets ✓ "software" |
| s1 | A phone's lens opening is tiny, so almost everything in the shot comes out sharp. | Big camera lens vs. tiny phone lens on a plate; then the photo snaps fully sharp with three ✓ "sharp" tags (person, tree, buildings) |
| s2 (STEP 1) | Step one: measure depth. Two cameras see the scene from slightly different spots, and closer things shift more between the two views. Some phones even split every pixel in half to do it with one lens. | Camera 1 / camera 2 plate; the photo flips between two views: the person jumps, the far city barely moves ("near: big shift", "far: tiny shift"). Then a panel: pixels split into blue/orange halves "every pixel → 2 halves = 2 views", plus "one lens" |
| s3 | The result is a depth map. White is near, black is far. | Scan wipe turns the photo into a grayscale depth map; legend "near → far"; tags "white = near", "black = far" |
| s4 (STEP 2) | Step two: a neural network trained to find people cuts out the person. | Depth map fades into a black/white person mask; a pulsing network icon "trained to find people"; a green outline traces the person; tag "person" |
| s5 (STEP 3) | Step three: everything else gets blurred, more the farther it is from the subject. | The photo peels into three stacked layers: far city (most blur), trees (some blur), subject (sharp); then they collapse back into the finished portrait |
| pay | That's why stray hairs can get blurred too. The depth map has far fewer pixels than the photo, so fine strands are hard to keep sharp. | Photo shrinks left; a magnifier on the stray hair: coarse depth-pixel blocks ("1 block = 1 depth pixel") over thin strands; strands outside the "near" blocks smudge; tag "strand < 1 block" |
| end card | (silent, 1.2 s) | Photo grows back to full size, magnifier shrinks away, title returns, the blur melts away into the first frame (seamless loop) |

Cover: "HOW IT ACTUALLY WORKS #18" pill, "How does portrait mode blur the background?", the photo split down the middle: depth map on the left, finished portrait on the right.

## Facts and sources

1. Phone cameras have a small aperture, so "everything more or less in focus"; portrait mode replaces pixels with a computed blur ("synthetic defocus"). Google Research, 2017, [Portrait mode on the Pixel 2](https://research.google/blog/portrait-mode-on-the-pixel-2-and-pixel-2-xl-smartphones/).
2. "The most common method is to place two cameras close to one another"; closer objects "shift by a greater distance between the two images". Google 2017 (above); Apple Developer, [Capturing photos with depth](https://developer.apple.com/documentation/avfoundation/capturing-photos-with-depth).
3. One lens, split pixels: dual-pixel / PDAF is "equivalent to splitting every pixel on the image sensor chip into two smaller side-by-side pixels"; the two viewpoints are "less than 1mm apart" but enough "to compute stereo and produce a depth map". Google 2017; Google Research, 2018, [Learning to Predict Depth on the Pixel 3](https://research.google/blog/learning-to-predict-depth-on-the-pixel-3-phones/) ("PDAF pixels work by capturing two slightly different views of a scene").
4. Depth map: "instead of each pixel providing a color, it indicates distance from the camera" (Apple); in Google's picture "Lighter means closer to the camera" (Google 2017). Our grayscale uses the same convention.
5. Person segmentation by a neural network: Google 2017 ("we apply machine learning", CNN "trained on almost a million pictures of people"); Apple's portrait effects matte comes from "a proprietary Apple neural network trained to detect people" ([AVPortraitEffectsMatte](https://developer.apple.com/documentation/avfoundation/avportraiteffectsmatte)).
6. Background "blurred in proportion to how far they are from the in-focus plane, where these distances are taken from the depth map" (Google 2017); "a depth-dependent blur, which is closer to what a professional camera does" (Google 2018).
7. Hair: depth maps "are low-resolution compared to the full-resolution RGB image ... Fine detail, such as hair, is challenging to preserve faithfully at the resolution of these depth maps" (Apple, AVPortraitEffectsMatte; e.g. rear dual camera: photo 4032 × 3024, depth map 768 × 576). Google 2017 also computes "a low-resolution depth map" and interpolates it.

Not claimed: any brand's current pipeline in detail, that every phone works the same way (the script says "Two cameras" and "Some phones"), the higher-resolution matte Apple added later to fix hair (true, cut for length), or Google's other failure cases (blank walls, plaid shirts; true, cut for length).

## Visual rules

Generic illustration only: no real photo, no real person, no phone UI, no logos. Own palette; depth map in neutral grays.

## Lessons

- A 3-line title at 86 px collides with a frame that starts at y 560; the hook title is two lines at 76 px with a forced break.
- A magnifier must not cover the detail it magnifies: the photo shrinks and slides left during the payoff so the stray hair stays visible.
- Piper kept mangling "Bright is near" ("Bright" unheard in 4 of 6 takes) and "hair can look smudged" ("hair comb looks much", "Herakim looks much"). Reworded to "White is near, black is far" and "stray hairs can get blurred too"; the new wording was clean in 3 of 3 takes.
- A closing line after the payoff ("No big lens. Just a depth map, and some math.") ran 3.5 s, over checklist item 11's 2 s; it was cut, and the silent end card does the loop.
