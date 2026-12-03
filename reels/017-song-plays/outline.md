# 017 · When does a song count as a play?

**Type:** topical fast lane (Spotify Wrapped 2026 launched on Wed 2 Dec 2026).
**Length:** 37.2 s (narration 36.6 s, about 194 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("Not when you press play.").
**CTA:** send ("Send this to the friend who skips every song after twenty seconds.").

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | When does a song count as a play? | Generic song card, playhead moving, orange "?" counter badge pulsing |
| twist | Not when you press play. | Play button is tapped (press ring), counter shows 0, "not yet" chip |
| s1 (RULE 1) | For your Spotify Wrapped, a track has to run for more than thirty seconds. Skip it at twenty-nine, and that play never happened. | Zoomed 0:00–0:40 timeline with a glowing 0:30 marker. Song A runs past it; the counter ticks to 1 at 0:31. Song B stops at 0:29, skip button, red ✗ "skipped at 0:29 = no play", counter stays 1 and shakes |
| s2 (RULE 2) | Every play counts the same. A three-minute song and a ten-minute song each count once, and your top songs are simply the ones you played most often. | 3:00 bar and 10:00 bar fill; each gets "+1 play" with "=" between. Then a ranked top-5 list (Song A–E, made-up counts, "example values") with #1 highlighted on "most" |
| s3 (RULE 3) | And your year ends early. Wrapped only counts from January first to November fifteenth. | JAN–DEC grid; a red dashed cut through the middle of NOV on "ends"; the rest of NOV and DEC hatched "not counted"; orange fill sweeps from "JAN 1" to the cut, "NOV 15" label |
| s4 | Minutes listened is real time. An hour-long podcast at double speed adds just thirty minutes. | Ticking clock "real listening time"; "60-min podcast" chip with mic, "2×" badge, arrow into the clock ring, which fills to half: "+30 minutes" |
| s5 | White noise adds to your minutes too, but it's left out of your taste. | Noise wave; a noise blob drops into the MINUTES jar (✓), a second one bounces off the TASTE jar (red line, ✗) |
| cta | Send this to the friend who skips every song after twenty seconds. | Song cards loop: each plays to 0:20 and gets skipped; counter stays 0 |

Cover: "HOW IT ACTUALLY WORKS #17" pill, "When does a song count as a play?", the 0:29 playhead right before the 0:30 marker, "?" badge, "1 play… or 0?".

## Facts and sources

1. A play counts for Wrapped once a track has been played for **more than 30 seconds**; one stream is one listen whether the song is 3 or 10 minutes long. Spotify Newsroom, 2025-12-05, [Wrapped methodology](https://newsroom.spotify.com/2025-12-05/wrapped-methodology-explained/). The 2026 post repeats the "more than 30 seconds" rule for the Wrapped threshold ("streamed at least 30 unique tracks for more than 30 seconds each"). Spotify for Artists counts a stream at "at least 30 seconds" ([help](https://support.spotify.com/us/artists/article/how-we-count-streams/)), so the Reel never states a rule at exactly 0:30: the counter ticks at 0:31 and the skip happens at 0:29, true under both wordings.
2. Top songs are ranked "by how many times you streamed each track". Spotify Newsroom, 2026-12-02, [2026 Wrapped Explained](https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/).
3. Wrapped "is based on your listening from January 1 through November 15, 2026". Same source.
4. Minutes listened "reflects your actual listening time, not the length of the content. So if you listened to a podcast at 2x speed, only the time you spent listening counts." Same source. A 60-minute episode at 2x takes 30 minutes to listen to.
5. "Background sounds like white noise count toward your total listening time, too, but we leave them out of stories about your taste." Same source.
6. Launch: 2026 Wrapped is out for Free and Premium users "in nearly all markets where Spotify is available". Spotify Newsroom, 2026-12-02, [launch post](https://newsroom.spotify.com/2026-12-02/2026-wrapped-user-experience/).

Not claimed: anything about other services (Apple Music Replay, YouTube Music), how Spotify pays artists, or the artist weighting (true, but cut for length).

## Brand handling

Spotify is named in the voice (and so in the burned-in captions) and in the caption, because the rules are Spotify's own and stating them generically would be false. No logo, no Spotify green, no imitation of the Wrapped design, no real songs, artists or album art. All songs are "Song A–E" with generic gradient art; the player card is a generic layout in our own palette. Play counts on the top-5 list are labelled "example values".

## Lessons

- With a "more than N seconds" rule, don't let the on-screen timer show N when the counter ticks: `mm:ss` floors 30.4 s to "0:30". The counter now ticks at 0:31.
- Numbered "RULE 1–3" pills give a rules-based topic the same build-up as STEP pills; with a pill plus a two-line headline the visual must start at y ≈ 560 or lower.
- Hatching drawn with per-line maths needs a guard against negative widths (half-month block); otherwise lines run outside the block.
