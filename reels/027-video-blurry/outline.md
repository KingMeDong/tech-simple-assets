# 027 · Why does your video start blurry, then get sharp?

**Type:** evergreen, backlog idea #25. Produced in the Thu 2026-12-10 batch in place of #34
(Christmas lights and Wi-Fi): Ofcom's pages sit behind a bot check and its archived copy was blocked
by the network policy, so the fairy-lights claim could not be read in a primary source. #34 stays in
the backlog.
**Rules:** B (B1 "your" video; B2 the belief that a blurry start means a broken video or bad
internet; B3 a usable rule: the blurry start is the player starting safe and climbing).
**Structure arm:** steps (experiment 10).
**Length:** 44.7 s (narration 44.1 s, about 172 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("Many video apps don't load just one video. They have several copies, and keep switching between them.").
**CTA:** save ("Save this for your next blurry start.").

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Why does your video start blurry, then get sharp? | A phone plays a made-up sunset video, heavily blurred with a loading ring; an orange "blurry" tag on "blurry"; on "sharp" the picture sharpens and a green "sharp" tag pops in |
| twist | Many video apps don't load just one video. They have several copies, and keep switching between them. | On "one" a red cross over the single video; on "several" five copies fan out (blur from soft to sharp, labelled with Apple's example resolutions); on "switching" an orange frame jumps between copies |
| s1 (STEP 1) | Step one: the same video is stored in different qualities. Apple's example list has nine copies, from tiny to full HD. | The ladder builds bottom-up: nine rungs, each a small thumbnail (blur falls as quality rises), a bar for the bit rate, the resolution and the bit rate (145 kbit/s to 7.8 Mbit/s); "Apple's example: 9 copies" chip; "tiny" circles the bottom rung, "full HD" the top rung |
| s2 (STEP 2) | Step two: every copy is cut into short pieces. Apple recommends about six seconds each. | Nine strips (rows labelled tiny / 960×540 / full HD) get cut by dashed lines into six pieces each, all lined up in columns; on "six" a bracket "≈ 6 s" over the first piece |
| s3 (STEP 3) | Step three: for each next piece, the player picks the copy your connection can handle. Apple even suggests a middle copy as the default, not the sharpest. | A playhead walks the columns; picked pieces light up and climb (960×540 → … → full HD, the top ones green) while a "your connection" bar fills; on "default" an orange "default" pill under the first (960×540) pick, on "sharpest" a "not the sharpest" pill |
| why | The goal: keep playing without stopping, at the best quality your connection allows. | Two cards: "no stopping" (loading ring struck through, check), and "connection" vs "quality" bars, quality rising to match (check) |
| pay | So that blurry start isn't a broken video. It's the player playing it safe, then climbing up. | Phone with a soft picture and a "broken?" tag that disappears on "It's"; a staircase draws from "start safe" up to "sharp" while the picture sharpens |
| cta | Save this for your next blurry start. | Sharp phone and an orange bookmark |

Cover: "HOW IT ACTUALLY WORKS #27" pill (purple), the question as headline, a phone split down the middle (left half blurred, right half sharp) and a green staircase from "blurry" up to "sharp".

## Facts and sources

1. **Several copies of the same video (twist, s1):** RFC 8216 §2: "A Master Playlist provides a set of Variant Streams, each of which describes a different version of the same content. A Variant Stream includes a Media Playlist that specifies media encoded at a particular bit rate, in a particular format, and at a particular resolution for media containing video." [rfc-editor.org/rfc/rfc8216](https://www.rfc-editor.org/rfc/rfc8216)
2. **"Many video apps":** RFC 8216 §1: "Since the Internet-Draft was first posted in 2009, HTTP Live Streaming has been implemented and deployed by a wide array of content producers, tools vendors, distributors, and device manufacturers."
3. **Keep switching (twist, s3):** RFC 8216 §2: "Clients should switch between different Variant Streams to adapt to network conditions." Apple, [HTTP Live Streaming](https://developer.apple.com/streaming/): "HLS is designed for reliability and dynamically adapts to network conditions by optimizing playback for the available speed of wired and wireless connections."
4. **Nine copies, tiny to full HD (s1):** Apple, [HLS authoring specification for Apple devices](https://developer.apple.com/documentation/http-live-streaming/hls-authoring-specification-for-apple-devices), item 1.25: "There are many possible choices of bit rates for variants. The following tables provide one possible set of bit rate variants." The 16:9 H.264 table has nine rows: 416×234 (145 kbit/s), 640×360 (365), 768×432 (730), 768×432 (1100), 960×540 (2000), 1280×720 (3000), 1280×720 (4500), 1920×1080 (6000), 1920×1080 (7800). The voice says "Apple's example list", not that every app uses it.
5. **Short pieces, about six seconds (s2):** RFC 8216 §3: "A Media Playlist contains a series of Media Segments that make up the overall presentation." Apple spec 7.5: "Target durations SHOULD be 6 seconds."; 7.6: "Segment durations SHOULD be nominally 6 seconds". The voice says "Apple recommends about six seconds each".
6. **Pieces lined up so the player can switch (s2 visual):** RFC 8216 §6.2.4: "The server MUST meet the following constraints when producing Variant Streams in order to allow clients to switch between them seamlessly: Each Variant Stream MUST present the same content. Matching content in Variant Streams MUST have matching timestamps."
7. **Middle copy as the default, not the sharpest (s3):** Apple spec 1.32: "The default video variants SHOULD be the 2000 kbit/s (average bit rate) variant. (Defaults are the first variant listed in the Multivariant Playlist within a group of variants having compatible audio)." In the example table, 2000 kbit/s is the fifth of nine rows (960×540), below the 1280×720 and 1920×1080 rows.
8. **The goal (why):** RFC 8216 §1: "It allows a receiver to adapt the bit rate of the media to the current network conditions in order to maintain uninterrupted playback at the best possible quality."
9. **Payoff ("playing it safe, then climbing up"):** follows from 3, 7 and 8; it is the Reel's summary, not a quoted claim.

## Not claimed

- No claim about any named app, service or player algorithm, and no claim that every app uses HLS (the twist says "many video apps"; other standards such as MPEG-DASH exist but are not described).
- No claim that the player always starts with the default copy, how fast it climbs, or how it measures the connection; the grid's picks and the "your connection" bar are an illustrative run with no units.
- No claim that a lasting blur is always the connection (app settings could also cap quality), so the Reel does not say so.
- The sunset video is made up; blur levels are a visual stand-in for lower resolution and bit rate.

## Lessons

- Ofcom's site answers automated requests with a bot check; don't build a topic on a source you can't read. Check source access before scripting.
- With nine rows the labels must stay large: label only three anchor rows (tiny, 960×540, full HD) in the grid and keep every text at 24 px or more.
- `toFixed(2)` turned 145 kbit/s into "0.14 Mbit/s"; show values under 1,000 as kbit/s exactly as the source table gives them.
