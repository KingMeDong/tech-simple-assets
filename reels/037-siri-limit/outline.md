# 037 · Why does your new Siri have a daily limit?

**Type:** timely-evergreen (iOS 27.3, released 14 Dec 2026, adds daily limits for Siri AI; slot Mon 28 Dec 2026; backlog #38). **Rules = B** (B1 "your" Siri, your phone; B2 belief check: "Siri is unlimited / the limit is about everything" → only server-powered requests are metered, everyday requests keep working; B3 usable payoff: what still works at the limit and when it resets; B5 everyday annoyance: "Siri says I hit my limit"). **Structure arm = facts** (a chain of facts, no step labels; pills WHERE IT RUNS / THE LIMIT / AT THE LIMIT / RESET). **CTA arm (experiment 11, D8) = topic CTA** (question).
**Length:** 37.5 s (narration 36.9 s, 116 words, about 189 wpm including pauses, `LENGTH_SCALE` 1.05).
**Hook:** topic question; partial twist at 2.3 s ("Because the hard questions don't stay on your phone."), which says where the limit comes from but not what it means for you (what still works, when it resets).
**CTA:** question ("Have you hit yours yet?", 0.9 s plus the end card).

## Beats

| Segment | Time | Voice | Visual |
|---|---|---|---|
| hook | 0.1–2.0 | Why does your new Siri have a daily limit? | A generic phone with listening bars (not Siri's design); a "TODAY" meter fills on "daily", its red limit line flashes on "limit" |
| twist | 2.3–4.8 | Because the hard questions don't stay on your phone. | A "hard question?" bubble pops on "hard" and floats off the phone on "stay" (dotted trail); a small "timer" bubble stays by the phone |
| f1 | 5.2–13.0 | Some of its AI runs right on your iPhone. Complex requests go to Apple's servers, where bigger, more powerful models do the work. | Phone with a check and an "ON YOUR PHONE" tag on "iPhone"; a "complex" bubble travels to a generic server rack ("Apple's servers"); a stack of model layers grows on "bigger … powerful" ("bigger models") |
| f2 | 13.4–22.7 | That server power is what's limited. Apple says the limit keeps it reliable for everyone. Every device gets its own, and photo tools like Clean Up have a separate one. | A "SERVER TIME · daily" meter over the rack; six phones connect to the same servers on "reliable"; then three cards with their own meters: "this phone", "another device", "photo tools" (+ "SEPARATE" tag) |
| f3 | 23.1–30.6 | Hit the limit, and you get a notice. Everyday requests still work, like setting a three-minute timer. Only the more complex ones pause. | The TODAY meter fills to "full"; a generic "Daily limit reached" card slides in on "notice"; Apple's example "Set a timer for 3 minutes" gets a green check on "work" and a 3:00 timer; Apple's complex example "Text Mark the address, and when to leave…" gets an amber pause icon on "pause" |
| f4 | 31.0–35.6 | And it usually resets around midnight in your time zone. What you don't use doesn't carry over. | A clock sweeps to 12 ("around midnight", "your time zone"); the TODAY meter empties ("reset"); "YESTERDAY'S LEFTOVER" bar, its leftover piece fades with a red ✕ ("doesn't carry over") |
| cta | 36.0–37.5 | Have you hit yours yet? | Phone with an almost full meter and a "?" |

Cover: pill "HOW IT ACTUALLY WORKS #37" (blue), headline "Why does Siri have a daily limit?", a tilted phone with a dotted line to a server rack with a model stack, and an almost full "TODAY · limit" meter.

## Facts and sources

Primary sources, read on 2026-12-21 (curl + text extraction, quotes checked verbatim):
- Apple Support 127901, "Learn about iCloud+ with Apple Intelligence and Siri AI", https://support.apple.com/en-us/127901 (published December 14, 2026)
- Apple Newsroom, "Apple expands Siri AI to be even more helpful with 27.3 software updates" (December 2026), https://www.apple.com/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/
- Apple Newsroom, "Introducing Apple Intelligence…" (June 2024), https://www.apple.com/newsroom/2024/06/introducing-apple-intelligence-for-iphone-ipad-and-mac/

1. **Some of its AI runs on your iPhone; complex requests go to bigger models on Apple's servers** (twist, f1). 27.3 newsroom: "To protect the privacy of users, Apple Intelligence and Siri AI use on-device processing and Private Cloud Compute." 2024 newsroom: "many of the models that power it run entirely on device. To run more complex requests that require more processing power, Private Cloud Compute extends the privacy and security of Apple devices into the cloud" and "draw on larger, server-based models for more complex requests."
2. **That server power is what's limited** (f2). 127901: "Some Apple Intelligence and Siri AI features rely on powerful server-side models and have daily usage limits to ensure a high-quality, reliable experience for everyone." 27.3 newsroom: "Certain Apple Intelligence features that rely on server-side models are subject to daily usage limits, including but not limited to Siri AI, intelligent photo editing tools, Image Playground, and AFM 3 Cloud models in Shortcuts."
3. **Reliable for everyone** (f2). Same 127901 sentence ("to ensure a high-quality, reliable experience for everyone"), attributed to Apple ("Apple says").
4. **Every device gets its own; photo tools like Clean Up have a separate one** (f2). 127901: "Each device has its own daily usage limit per feature category." Categories listed include "Siri AI" and "Images: Intelligent Photo Editing Tools including Clean Up, Extend, and Spatial Reframing, and Image Playground".
5. **At the limit you get a notice; everyday requests still work, like a three-minute timer** (f3). 127901: "Siri AI includes a generous daily usage limit. If you reach it, you will be notified, and you can still make everyday Siri requests like "Set a timer for 3 minutes" …"
6. **Only the more complex ones pause** (f3). 127901: "If you reach your limit, advanced requests are paused until your limit resets or you upgrade to an eligible iCloud+ plan. Advanced requests are more complex, like "Text Mark the address for Annika's party, and tell him what time we need to leave from home to make it on time" …" (the on-screen bubble shortens Apple's own example).
7. **It usually resets around midnight in your time zone; what you don't use doesn't carry over** (f4). 127901: "All feature categories reset daily at the same time, and limits do not roll over to subsequent days. Your limit resets around midnight in your current time zone except:" (travel abroad, a shared iCloud+ plan, or not signed in). "Usually" covers those exceptions.
8. **Caption/YouTube only:** "Apple offers higher limits with some iCloud+ plans, not in every country." 127901: "To increase your limits, you can upgrade your iCloud+ plan." and "Increased access … with iCloud+ is subject to availability and is not currently available in China, Brazil, the EU, UK, or South Korea." Stated as a neutral fact so the Reel doesn't imply there is no other way; no plan names, sizes, prices or advice.

## Not claimed

- No buying advice, no "upgrade", no plan names, multiples (2X–20X) or prices, in voice or on screen (hard rule: no money advice). The iCloud+ option appears once, neutrally, in the caption and YouTube text.
- No claim about which exact requests run on the phone or on the servers, how big the limit is, or that every Siri request counts. The Reel says only what Apple says: server-powered features have daily limits; everyday requests like a timer still work at the limit; advanced (more complex) requests pause.
- "Simple" is not Apple's word; the voice says "Some of its AI runs right on your iPhone" (Apple: on-device processing; many models run entirely on device) and "Complex requests go to Apple's servers" (Apple: larger, server-based models for more complex requests).
- No claim about the exceptions in detail (travel, Family Sharing, not signed in); the voice says "usually", the YouTube text names the exceptions.
- Nothing about Siri AI availability by country or language in the voice; nothing about Private Cloud Compute's privacy design beyond the name in the YouTube text.
- No Apple logo, no Siri orb or Siri interface, no real notification design; the phone, server rack and "Daily limit reached" card are generic drawings. The request texts are Apple's own examples (Mark and Annika are Apple's fictional names; only "Mark" appears on screen).

## Voice QA

- Unheard words: only "three-minute" (heard as "three minute": hyphen spelling, a false alarm as in L3). "Siri", "iPhone" and "Apple's" heard every time; "Clean Up" heard as "clean up" (same words).
- First take at 33.9 s was under the 35 s default; added the Clean Up fact (true and useful) rather than slowing the voice.
- No `T.word` warnings. "every" first matched "everyone", so the device cards are keyed to "device".

## Rules, arms, timely

- Rules = B (B1–B3, B5 everyday annoyance), Structure = facts, CTA arm = topic (question), topic timely-evergreen (iOS 27.3 of 14 Dec).
- Partial twist (lesson from 024): "the hard questions don't stay on your phone" explains where the limit comes from, not what still works or when it resets; those come as the payoff.
- Visible change every 2–4 s; the usable rules (what still works, reset at midnight, no roll-over) come last.
