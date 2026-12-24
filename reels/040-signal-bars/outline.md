# 040 · Do more signal bars mean faster internet?

**Type:** evergreen (slot Wed 30 Dec 2026), backlog idea #30. **Rules = B** (B1 your bars, your slow internet; B2 checks a belief almost everyone holds: more bars = faster; B3 usable rule: full bars but slow can just mean a busy cell, and speed comes back when demand drops or at a quieter cell; B5 / D9 a shared everyday annoyance, full bars but nothing loads). **Structure arm = facts** (a chain of facts, no step labels; pills say WHAT BARS SHOW / NO STANDARD / BUSY CELL / ON SOME PLANS / YOUR RULE).
**CTA (experiment 11, D8):** follow, "Follow for one of these every day." (1.8 s, after the payoff). The caption's CTA line is the same sentence.
**Length:** 41.2 s (narration 40.6 s, 127 words, about 188 wpm including pauses, `LENGTH_SCALE` 1.05).
**Hook:** topic question as the first words and the on-screen title; partial twist at 2.6 s ("Not always. The bars only measure one thing."). It says the bars measure just one thing without saying what, so "what do they measure, and what else matters?" stays open.

## Beats

| Segment | Time | Voice | Visual |
|---|---|---|---|
| hook | 0.1–2.3 | Do more signal bars mean faster internet? | A big four-bar icon fills up bar by bar; on "faster" a speed gauge appears beside it, needle wobbling near the slow end, with an orange "?" |
| twist | 2.6–5.4 | Not always. The bars only measure one thing. | The bars alone; a ruler draws under them on "only"; an orange "1" badge pops on "one" |
| f1 (WHAT BARS SHOW) | 5.8–10.3 | How strong your signal is from the nearby cell site. Not how busy that site is. | A generic cell site (lattice mast, "cell site") and a phone whose bars fill as green dots travel between them, tag "signal strength ✓"; on "busy" a small crowd appears above the mast with the tag "how busy ✗" |
| f2 (NO STANDARD) | 10.7–17.8 | And there's no standard for them. Each phone maker sets its own levels, so two phones side by side can show different bars. | Phone A with big bars; on "levels" two rulers ("maker A", "maker B") with tick marks in different places; on "side" phone B joins, tag "same spot"; on "different" A climbs to four bars and B drops to two (yellow) |
| f3 (BUSY CELL) | 18.2–26.0 | Speed also depends on how busy that cell is. T-Mobile says full bars can still mean slow speeds in a stadium or at rush hour. | One cell site; on "busy" fifteen small phones crowd around it, each with full bars and a loading spinner; the speed gauge drains from green to red; tags "full bars", "slow", "stadium", "rush hour" on their words; "T-Mobile says" under the headline |
| f4 (ON SOME PLANS) | 26.4–31.5 | And on some plans, Verizon says it may put your data behind other traffic while a cell is busy. | A lane from the cell site (right) to a phone (left): blue packets of other traffic flow through while an orange "your data" packet waits at the back; arrow "other traffic first"; tags "on some plans" and "while the cell is busy"; "Verizon says" under the headline |
| pay (YOUR RULE) | 31.9–38.4 | So full bars but slow? The cell may just be busy. Speed comes back when demand drops, or at a quieter cell. | Headline "Full bars but slow? Maybe a busy cell"; your phone with full bars and a spinner; a crowd around the cell site, tag "busy?"; on "demand drops" the crowd leaves, the gauge climbs to green, the phone gets a green check; on "quieter" a second, green cell site appears, tag "quieter cell" |
| cta | 38.8–40.6 (+0.6 end card) | Follow for one of these every day. | A generic "+ Follow" button is pressed and turns into "Following"; seven day tiles with little bar icons fill in, "one a day" |

Cover: pill "HOW IT ACTUALLY WORKS #40" (green), headline "Do more signal bars mean faster internet?", full green bars beside a speed gauge stuck near the slow end under a loading spinner.

## Facts and sources

All pages read on 2026-12-24 with curl and a text extraction; quotes copied exactly and re-checked with `grep -F`.

1. **The bars measure one thing: the strength of your signal from the nearby cell site** (twist, f1). Apple, iPhone User Guide, "Learn the meaning of iPhone status icons", https://support.apple.com/guide/iphone/learn-the-meaning-of-iphone-status-icons-iphef7bb57dc/ios : "Cell signal. The number of bars (or dots on iPhone Duo) indicates the signal strength of your cellular service." T-Mobile, "What do the Bars on My Phone Mean? Cell Bars Explained" (updated November 11, 2026), https://www.t-mobile.com/dialed-in/wireless/what-do-cell-phone-bars-mean : "Signal bars are a rough visual estimate of your phone's connection to a nearby cell site (a tower or small cell) - not a precise measure of speed or call quality." and "Signal bars reflect the strength of the radio signal your phone receives from the serving cell site." The voice says "cell site", the source's own term (a tower or small cell).
2. **Not how busy that site is** (f1). Same T-Mobile page: "Bars show signal strength - not how busy the network is or how much capacity is available."
3. **No standard; each phone maker sets its own levels; two phones side by side can show different bars** (f2). Same T-Mobile page: "There is no industry standard for how bars map to signal strength. Each device manufacturer defines its own thresholds, which is why bar displays can vary between phones - even on the same network." and "two people standing side by side may see different bar counts - even though both devices are accurately reflecting their own measurements." "Levels" is our plain word for "thresholds".
4. **Speed also depends on how busy that cell is; full bars can still mean slow speeds in a stadium or at rush hour** (f3). Same T-Mobile page: "Performance depends on both the frequency band and how much demand is placed on that cell site." and "You can have full bars but slow speeds in crowded areas like stadiums or during rush hour." FAQ: "Do more bars mean faster speeds? No. Speed depends on network capacity, not just signal strength." Attributed in the voice ("T-Mobile says").
5. **On some plans, Verizon may put your data behind other traffic while a cell is busy** (f4). Verizon, "Network Management Information", https://www.verizon.com/about/our-company/feed/network-management : "On certain plans, we may prioritize your 5G and 4G LTE data behind other traffic. If the cell site you are connected to begins experiencing high demand during the duration of your session, your 5G and 4G LTE data speeds may be slower than the other traffic's." Attributed in the voice ("Verizon says"). Background, not claimed: T-Mobile Support, "Internet and data issues", https://www.t-mobile.com/support/devices/device-troubleshooting/internet-and-data-issues : "If you used 50 GB of data this bill cycle, you're subject to lower network prioritization during times of local congestion."
6. **Full bars but slow? The cell may just be busy. Speed comes back when demand drops, or at a quieter cell** (pay). T-Mobile FAQ: "Why do I have full bars but slow internet? Network congestion, device performance, or server limits can reduce speeds even with strong signal." ("may": congestion is one of several causes.) Verizon page: "Once the demand on the site lessens, or if you connect to a different site not experiencing high demand, your speed will return to normal."

## QA

- Voice: first take; Whisper heard every word except "there's" (written "there is", a contraction, so a spelling false alarm). "T-Mobile" and "Verizon" heard correctly.
- No `T.word` warnings; `check.py` 16/16 PASS; video 3.4 MB.
- Checklist item 24: "your" bars and internet; the hook checks a common belief; the answer gives a rule (full bars only means a strong signal; when it's slow, a busy cell may be the reason and speed returns when demand drops or at a quieter cell).
- Visuals: every phone, bar icon, cell site, gauge and packet is our own drawing in the channel palette; no logos, no carrier branding, no copy of iOS or Android status bars. The crowd, packets and gauge values are illustrations, not measurements. Carriers are only named in the voice and in small "says" lines as attribution.
- Absolutes checked (L6): "Not always" (not "no"), "can show", "may put", "may just be busy".

## Lessons

- A carrier's own explainer settled the belief directly; Apple's guide confirms what the bars mean but says nothing about speed, so the speed claims are attributed to T-Mobile and Verizon in the voice.
