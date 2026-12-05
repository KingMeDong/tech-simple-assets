# 021 · How does Spotify guess your listening age?

**Type:** topical fast lane, follow-up to 017 (Spotify Wrapped 2026 launched on Wed 2 Dec 2026; Listening Age is one of its stories).
**Length:** 39.5 s (narration 38.9 s, about 204 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("It doesn't just look at how old your songs are. It compares you with people your age.").
**CTA:** send ("Send this to the friend whose listening age makes no sense.").

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | How does Spotify guess your listening age? | A release-year axis (1970 → 2026) draws in from t = 0, notes drop onto random years, a purple "LISTENING AGE ?" badge pops in |
| twist | It doesn't just look at how old your songs are. It compares you with people your age. | Generic song chips (Song A–D, each with a release year) and "how old?"; on "compares" they give way to an orange "you" figure vs a blue group "people your age" |
| s1 (STEP 1) | Step one: it takes the songs you played most this year and checks when each one was released. | Six chips (Song A–F with years) appear on "songs", then drop onto the axis at their release years and turn into dots; on "released" your orange histogram grows along the axis, "you" legend |
| s2 (STEP 2) | Step two: it compares that with what other people your age play. | Same axis: a muted blue "people your age" histogram grows behind yours (they lean newer, you have a block around 2003–2007) |
| s3 (STEP 3) | Step three: it finds the five-year span of music you played more than they did, and uses that span to estimate your listening age. | A dashed "5 years" window appears on "finds" and slides from the 2020s leftwards; on "more" it locks on the block where your bars rise above theirs, turns solid orange, the rest dims, label "your span (example)". On "estimate" a dashed connector runs into the "LISTENING AGE ?" badge (no number) |
| why | The idea behind it: we often feel especially connected to the music from our late teens. It's known as the reminiscence bump. | A life line "born → today" draws in, a small figure walks along it; notes pop up on "connected"; on "late" a glowing "late teens" bracket appears and the notes cluster into it; on "reminiscence" a purple bump curve draws over the bracket and a "reminiscence bump" pill pops in |
| elig | To get one, your account needs a birth date, and you need at least five songs from the same five-year span. | Two cards slide in with check badges: "Birth date on your account" (calendar icon) and "5+ songs from one 5-year span" (five rising mini bars) |
| cta | Send this to the friend whose listening age makes no sense. | Back to the axis: your bars jump around chaotically, the "?" badge wobbles |

Cover: "HOW IT ACTUALLY WORKS #21" pill (purple), "How does Spotify guess your listening age?", the axis with both histograms, the locked "your span (example)" window and the dashed connector into the "LISTENING AGE ?" badge.

## Facts and sources

1. Method: "We look at the release dates of the songs you played most, then compare your listening with that of other people your age to find the five-year span you listened to more than they did. We use that span to estimate your Listening Age." Spotify Newsroom, 2026-12-02, [2026 Wrapped Explained](https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/). Steps 1–3 follow this sentence one to one.
2. The twist ("It doesn't just look at how old your songs are. It compares you with people your age") is the same sentence, plus the 2025 description: "This story compares your musical tastes to others' in your age group, looking at the release years of the tracks you listen to most." Spotify Newsroom, 2025-12-03, [2025 Wrapped user experience](https://newsroom.spotify.com/2025-12-03/2025-wrapped-user-experience/).
3. "this year": "Your Wrapped is based on your listening from January 1 through November 15, 2026." 2026 Wrapped Explained.
4. Why: "Listening Age is based on the idea that we often feel especially connected to music from our late teens, known as the 'reminiscence bump.'" Same source. The voice says "It's known as the reminiscence bump", not "Spotify calls it", because the term isn't Spotify's.
5. Eligibility: "your account needs a reported date of birth between 1926 and 2010, and you need to have streamed at least five different tracks released within a five-year span." Same source. The voice simplifies to "a birth date" and "at least five songs from the same five-year span" and doesn't claim this is why the method works.

Not claimed: any formula from the span to an age (Spotify doesn't publish one), so no frame shows a computed age; the badge only ever shows "?". No claims about the psychology of the reminiscence bump beyond Spotify's sentence; the bump curve has no axis or values. Histogram heights, songs and the 2003–2007 span are made-up example data, and the span is labelled "(example)".

## Brand handling

Spotify is named in the voice (and so in the burned-in captions), the headline and the caption, because the method is Spotify's own. No logo, no Spotify green (the palette is navy, orange, blue and purple; `C.green` isn't used), no imitation of the Wrapped story design, no real songs, artists or album art. Songs are "Song A–F"; the look is our own axis/histogram style, distinct from 017's player card.

## Lessons

- When two labels swap in the same spot (window "5 years" → "your span"), fade the first out before the second fades in, or they overprint for a few frames.
- A bar chart that grows across a segment border must take its progress from the same word time in both segments; otherwise it jumps to full height at the cut.
- Song chips with a name plus a full year need about 270 px; at 190 px the year overprints the name.
- With "this year" in the voice, keep the Jan 1 – Nov 15 window in the sources so the simplification is traceable.
