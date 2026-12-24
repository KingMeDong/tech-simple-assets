# 039 · Why does your iPhone want another update already?

**Type:** evergreen-topical (Apple's iOS 27.3.1 security update of 21 Dec 2026), backlog idea #41. Produced in the Thu 2026-12-24 batch for Tue 29 Dec.
**Rules:** B (B1 the update prompt on your own iPhone; B2 the belief that a small "x.x.1" update is optional or about features; B3 a usable rule: Settings > General > Software Update, then Automatic Updates > Automatically Install; B5 / D9 a shared annoyance and worry: the prompt you keep postponing).
**Structure arm:** steps (experiment 10).
**CTA:** topic, send ("Send this to someone who always taps later."), the topic-CTA arm of experiment 11 / D8. The caption's CTA line is the same sentence.
**Length:** 39.8 s (narration 39.2 s, 106 words, `LENGTH_SCALE` 1.05).
**Hook:** topic question + partial twist ("This one isn't about new features."): it says what the update is *not*; what it *is* comes in step one (V5, lesson from 024).
**Payoff:** how to install it and how to let the iPhone install the next one by itself (overnight, while charging, on Wi-Fi).

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Why does your iPhone want another update already? | A phone with a generic gear tile ("Software Update"); a red "1" badge pops on "update"; on "already" version chips "27.3 ✓" and "27.3.1" (orange) and an orange "?" |
| twist | This one isn't about new features. | A card "NEW FEATURES" with sparkles is struck through in red on "features"; a dashed empty box with "?" stays (what's inside comes next) |
| s1 (STEP 1) | Step one: look inside. Apple's note says iOS twenty-seven point three point one provides security fixes. Three of them. | An update box "iOS 27.3.1" opens on "inside"; "Apple's note: security fixes" on "Apple's"; on "security" three green cards fly out: "network traffic", "backups", "websites", each "fixed", numbered 1–3 on "Three" |
| s2 (STEP 2) | Step two: why it matters. Apple says one of them may have been used in an extremely sophisticated attack against specific, targeted people, on older versions of iOS. And Apple doesn't discuss a flaw until the fix is out. | The "backups" card (2) in orange; a crosshair on "attack" with "extremely sophisticated attack"; a single figure in a crosshair, "specific, targeted people", on "specific"; chip "older iOS (before 27.3)" on "older"; then a speech bubble "…" with a lock, "Apple doesn't discuss a flaw / until the fix is out"; on "fix" the bubble turns green with a shield: "fix is out" |
| s3 (STEP 3) | Step three: install it. Settings, General, Software Update. Then tap Automatic Updates and turn on Automatically Install. Your iPhone updates overnight while it charges on Wi-Fi. | The gear tile with its badge waits, then chips build word by word: "Settings › General › Software Update"; a row "Automatic Updates ›"; a row "Automatically Install" whose toggle switches on; three icons "overnight" (moon), "charging" (bolt), "Wi-Fi" |
| cta | Send this to someone who always taps later. | An orange paper plane flies on "Send"; a generic prompt card "Update available (example)" with "Later" and "Install"; a hand taps "Later" three times on "taps" |

Cover: "HOW IT ACTUALLY WORKS #39" pill (orange), the question as headline, a phone with the gear tile and a red "1" badge, a green shield with a check and an orange "27.3.1" chip.

## Facts and sources

All fetched and read 2026-12-24 (curl + text extraction); each URL was checked to serve the page named (its page title).

1. **"This one isn't about new features" / "provides security fixes".** Apple Support, "About iOS 27 Updates", https://support.apple.com/en-us/149076: "iOS 27.3.1 This update provides security fixes for your iPhone." (The 27.3 entry above it lists Siri AI enhancements; 27.3.1 lists only this sentence.)
2. **"Three of them" and the card labels.** Apple Support, "About the security content of iOS 27.3.1 and iPadOS 27.3.1", https://support.apple.com/en-us/150281: "Released December 21, 2026"; three entries: boringssl ("Impact: An attacker in a privileged network position may be able to intercept network traffic" → "network traffic"), MobileBackup ("Impact: Processing a maliciously crafted SQLite database may lead to arbitrary code execution." → "backups"), WebKit ("Impact: A website may be able to determine a user's IP address with Private Relay turned on" → "websites"). "Available for: iPhone 11 and later, …" (caption/YouTube only).
3. **"May have been used in an extremely sophisticated attack against specific, targeted people, on older versions of iOS."** Same page, MobileBackup: "Apple is aware of a report that this issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27.3."
4. **"Apple doesn't discuss a flaw until the fix is out."** Same page: "For our customers' protection, Apple doesn't disclose, discuss, or confirm security issues until an investigation has occurred and patches or releases are available." Apple security releases, https://support.apple.com/en-us/100100, says the same ("…patches or releases are generally available") and lists "iOS 27.3.1 and iPadOS 27.3.1 … 21 Dec 2026".
5. **"Settings, General, Software Update."** Apple Support, "Update your iPhone or iPad", https://support.apple.com/en-us/118575: "Open Settings. Tap General. Tap Software Update. … If an update is available, tap Download and Install, then follow the onscreen instructions."
6. **"Tap Automatic Updates and turn on Automatically Install. Your iPhone updates overnight while it charges on Wi-Fi."** Same page: "Tap Automatic Updates. Turn on one of the following: Automatically Install: When an update is available, iPhone downloads and installs the update overnight while charging and connected to Wi-Fi. You're notified before iPhone installs an update."

## What was softened or left out

- Never alarmist: the attack is described only in Apple's words ("may have been", "specific, targeted people", "older versions of iOS"); no claim about who did it, how many people, or that anyone watching was affected. The visual shows one figure, not a crowd.
- No claim that 27.3.1 contains *only* security fixes; the twist says it "isn't about new features", and step one quotes Apple's note ("provides security fixes").
- No Android claims (the hook is about the iPhone).
- No CVE numbers, researcher names or technical terms (SQLite, boringssl) on screen; the card labels are plain-language summaries of Apple's "Impact" lines.
- Background Security Improvements are mentioned on Apple's security releases page but left out: no consumer how-to was needed for the payoff.
- The prompt card in the CTA is a generic example in our palette ("Update available (example)", "Later", "Install"), not a copy of an iOS screen.

## QA

- `tts.py`: unheard words only "twenty-seven", "point", "point" (Whisper wrote "27 .3 .1": number false alarm, L3). Captions show the spoken words ("iOS twenty-seven point three point one"); the box on screen shows "iOS 27.3.1".
- `render.py`: no `T.word` warnings. `check.py`: 16/16 PASS (video 3.2 MB, caption 88 words).
- Checklist item 24: about the viewer's own iPhone and its update prompt (B1); checks the belief that a small update is optional or about features (B2); a usable rule: where to install and how to switch on automatic installs (B3); hook claim true and answered in the video (E5).
- Stills review fixes: a stray badge dot showed before its chip appeared (fixed), the twist's diagonal slash ran into the headline (now a strike-through), the hand covered the "Later" label (moved), and the openings of steps 2 and 3 were empty for about 1.5 s (the card and the gear tile now appear at the step start).

## Lessons

- Apple's support page IDs can serve unrelated pages (036 review); check each cited URL's page title, not just HTTP 200.
