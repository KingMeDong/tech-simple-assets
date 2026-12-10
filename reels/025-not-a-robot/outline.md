# 025 · Does the "I'm not a robot" box just check your click?

**Type:** evergreen (share). **Rules:** B (playbook B1–B3: about the viewer's own clicks, checks a belief, usable rule and number). **Structure arm:** steps (experiment 10). **CTA:** send.
**Length:** about 43 s (narration about 42 s, about 205 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("No. The click is only part of it.").

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Does the I'm not a robot box just check your click? | A generic checkbox card ("I'm not a robot", no logo, not the real widget design); a pointer glides in and ticks it on "click"; an orange "?" pops in on "just" |
| twist | No. The click is only part of it. Google says its check looks at everything you do with the box: before, during and after. | A long bar with a small orange slice "the click" (on "part"); on "Google" it turns into three pills before · during · after that light up on each word; label "Google, on its reCAPTCHA check" |
| s1 (STEP 1) | Step one: what you do before you even click already counts. | An unticked box; a dotted pointer trail wanders in from the lower left toward the box, label "before the click"; a blue "counts" pill on "counts" |
| s2 (STEP 2) | Step two: you tick the box. Most of the time, you're through. | Tick → short spinner → green check; on "through" a green gate opens with an arrow, "most of the time" |
| s3 (STEP 3) | Step three: only when it can't tell if you're a human or a bot, you get the picture puzzle, to collect more clues. | A bot ↔ human meter with the needle wobbling at "not sure"; on "picture" a generic 3×3 puzzle ("Select all ★", stars, circles, squares) slides in and the stars get picked; on "clues" green dots flow from the puzzle into the shrunken meter, "more clues" |
| why | Why not a typing test? Back in twenty fourteen, Google said AI could already read even the hardest warped text ninety-nine point eight percent of the time. | A warped-text card ("kR7wQ", wobbling); "Google, 2014" tag; an "AI" chip reads it; "99.8%" pops in (no count-up, so every frame shows the true figure) |
| score | Another version has no box at all. Each check just gets a score from zero to one. Close to zero looks like a bot. | The box is struck through ("no box"); a 0.0–1.0 score bar (red → green) with a moving marker; labels "very likely a bot" / "very likely good"; on "close" the marker settles at 0.1 |
| cta | Send this to the friend who always gets the picture puzzle. | The puzzle again, stars picked one by one |

Cover: "HOW IT ACTUALLY WORKS #25" pill (blue), the question as headline, the ticked generic box with pointer, and the score bar at 0.9.

## Facts and sources

1. Before, during, after: "an Advanced Risk Analysis backend for reCAPTCHA that actively considers a user's entire engagement with the CAPTCHA—before, during, and after—to determine whether that user is a human." Google Online Security Blog, 2014-12-03, [Are you a robot? Introducing "No CAPTCHA reCAPTCHA"](https://security.googleblog.com/2014/12/are-you-robot-introducing-no-captcha.html). Voice: "Google says its check looks at everything you do with the box: before, during and after." Step one ("what you do before you even click already counts") restates the "before" part.
2. Tick, usually through: "Now, humans can just check the box and in most cases, they're through the challenge." Same blog. Current docs: "The 'I'm not a robot' Checkbox requires the user to click a checkbox indicating the user is not a robot. This will either pass the user immediately (with No CAPTCHA) or challenge them to validate whether or not they are human." Google for Developers, [Choosing the type of reCAPTCHA](https://developers.google.com/recaptcha/docs/versions).
3. Puzzle only when unsure, to get more clues: "In cases when the risk analysis engine can't confidently predict whether a user is a human or an abusive agent, it will prompt a CAPTCHA to elicit more cues". Picture puzzle: "you're asked to select all of the images that correspond with the clue." Same blog.
4. Why not a typing test: "our research recently showed that today's Artificial Intelligence technology can solve even the most difficult variant of distorted text at 99.8% accuracy. Thus distorted text, on its own, is no longer a dependable test." Same blog (2014). Voice says "Back in twenty fourteen, Google said", so the figure is dated.
5. No box, a score from 0 to 1: "reCAPTCHA v3 allows you to verify if an interaction is legitimate without any user interaction. It is a pure JavaScript API returning a score" (Choosing the type of reCAPTCHA); "reCAPTCHA v3 returns a score for each request without user friction"; "reCAPTCHA v3 returns a score (1.0 is very likely a good interaction, 0.0 is very likely a bot)." Google for Developers, [reCAPTCHA v3](https://developers.google.com/recaptcha/docs/v3). Google Cloud also states "a risk score from 0.0 to 1.0" ([reCAPTCHA overview](https://cloud.google.com/recaptcha/docs/overview)).

## Not claimed

- Which signals the check uses (no mouse-movement, timing or cookie claims; Google doesn't list them). The pointer trail only illustrates "what you do before you click".
- That v3 is the "newest" version (Google also sells Fraud Defense with other key types); the voice says "another version".
- How sites act on the score (thresholds), or anything about data collection or privacy.
- That everyone sees the same puzzle; the grid uses generic shapes, not photos, and is not a copy of the real widget.
- "Human" on the score bar: the docs say "very likely a good interaction", so the label is "very likely good".

## Brand handling

Google is named in the voice, because the method and the 99.8% figure are Google's own statements. reCAPTCHA is named only in the caption and the small source label. No Google or reCAPTCHA logo, colours or widget design; the checkbox is our own generic card.

## Lessons

- A count-up number shows false values on paused frames (it read "45.9%" mid-way); pop the final figure in instead (playbook L8).
- Piper sometimes slurs "its check" into "it's checked"; a re-take fixed it without rewording.
