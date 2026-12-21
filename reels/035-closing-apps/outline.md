# 035 · Does closing your apps save battery?

**Type:** evergreen (slot Sat 26 Dec 2026), backlog idea #28. **Rules = B** (B1 your apps, your battery; B2 checks a habit almost everyone has: swiping apps away to save battery; B3 usable rule: close an app only when it's frozen, and where to see what really drains the battery; B5 / D9 a shared everyday habit people argue about, not a curiosity about a mechanism). **Structure arm = facts** (a chain of facts, no step labels; pills say APPLE SAYS / IN THE BACKGROUND / ON ANDROID / YOUR RULE).
**CTA (experiment 11, D8):** follow, "Follow for one of these every day." (1.7 s, after the payoff). The caption's CTA line is the same sentence.
**Length:** 36.6 s (narration 36.0 s, 107 words, about 179 wpm including pauses, `LENGTH_SCALE` 1.05).
**Hook:** topic question as the first words and the on-screen title; partial twist at 2.1 s ("The apps you swipe away are usually idle, using no power."). It says something surprising about the switcher but not the verdict or the rule, so the next questions stay open (then what does use power? what should I do?).

## Beats

| Segment | Time | Voice | Visual |
|---|---|---|---|
| hook | 0.1–1.8 | Does closing your apps save battery? | A generic app switcher: three made-up app cards (coloured shapes, no real apps); on "closing" the first card is swiped up and away (thumb trail); a battery with "?" pops on "battery" |
| twist | 2.1–5.3 | The apps you swipe away are usually idle, using no power. | Another card is swiped up and comes back; on "idle" all cards dim and get "z z", tag "idle"; on "no" a struck-through grey bolt appears on each card |
| f1 (APPLE SAYS) | 5.7–11.9 | Apple says recently used apps only use power while they're open, or while they do certain background tasks. | Left card full colour with a glowing yellow bolt, tag "open"; middle card with a spinning progress ring and bolt, tag "background task"; right card dim, struck bolt, "z z", tag "idle" |
| f2 (IN THE BACKGROUND) | 12.3–21.3 | Those are things like directions, music, syncing photos, or fetching mail. And Apple's own guide says quitting apps you're not using doesn't make your battery last longer. | Four tiles pop on their words: directions (turn arrow), music (note), syncing photos (photo with circling arrows), mail (envelope); on "Apple's" they move up and a quote card appears: "quitting apps you're not using doesn't prolong battery life." — Apple, iPhone User Guide (Apple's exact words) |
| f3 (ON ANDROID) | 21.7–27.3 | Android has its own limits too. Apps you haven't used lately get their background network use put on hold. | A generic phone (green glow) with a clock; three rows: "used today" (green Wi-Fi), two "not used lately" whose Wi-Fi icons turn into green pause badges on "hold"; label "background network use" |
| pay (YOUR RULE) | 27.7–29.9 | So close an app only when it's frozen. | A card covered in ice with a spinner and cracks, tag "not responding"; it is swiped up, green check; the cards left and right stay ("leave them") |
| check | 30.3–33.9 | To see what really drains your battery, open Settings, then Battery. | Headline "See what really drains it" with the paths "iPhone: Settings › Battery, then scroll down" and "Pixel: Settings › Battery › Battery usage"; a generic battery list (video app 31%, maps 18%, music 9%, photos 6%) labelled "example" |
| cta | 34.3–36.0 (+0.6 end card) | Follow for one of these every day. | A generic "+ Follow" button is pressed and turns into "Following"; seven small day tiles fill in, "one a day" |

Cover: pill "HOW IT ACTUALLY WORKS #35" (yellow), headline "Does closing your apps save battery?", a faded card swiped up, two idle cards with struck bolts and "z z", the battery with "?".

## Facts and sources

All pages read on 2026-12-21 with curl and a text extraction; quotes copied exactly.

1. **The apps you swipe away are usually idle, using no power; they only use power while open or doing certain background tasks** (twist, f1). Apple Support, "Close an app on your iPhone or iPod touch", https://support.apple.com/en-us/109359 (published October 15, 2026): "If your iPhone seems to run slowly or its battery-life drains too quickly, closing all of your apps does not impact your device's overall performance. Recently used apps only use resources and power when they're active or when they're performing specific background tasks or services." "Usually" because some of those apps may be doing such a background task.
2. **Background tasks are things like directions, music, syncing photos or fetching mail** (f2). Apple, iPhone User Guide, "Understand your iPhone battery usage and health", https://support.apple.com/guide/iphone/understand-iphone-battery-usage-health-iphd453d043a/ios : "Background activities include directions, playing music, syncing photos, fetching mail, and more."
3. **Apple's own guide says quitting apps you're not using doesn't make your battery last longer** (f2, quote card). Apple, iPhone User Guide, "Quit and reopen an app on iPhone", https://support.apple.com/guide/iphone/quit-and-reopen-an-app-iph83bfec492/ios : "Note: iPhone automatically manages how apps run in the background, so quitting apps you're not using doesn't prolong battery life."
4. **Android: apps you haven't used lately get their background network use put on hold** (f3). Android Developers, "Optimize for Doze and App Standby", https://developer.android.com/training/monitoring-device-state/doze-standby : "Android has two power-saving features that extend battery life for users by managing how apps behave when a device isn't connected to a power source: Doze and App Standby." and "App Standby defers background network activity for apps with no recent user activity." "Put on hold" is our plain word for "defers". Android 6.0 and later ("Doze and App Standby manage the behavior of all apps running on Android 6.0 or higher").
5. **Close an app only when it's frozen** (pay). Apple Support 109359: "If an app won't respond or seems frozen, you can close it, then open it again." and "You should close an app only if it's unresponsive." This is Apple's advice for iPhone; the voice states it as the rule without claiming Android says the same.
6. **Where to see what really drains the battery** (check). iPhone User Guide, battery usage page: "The App and System Activity section helps you understand what's using your battery by listing the percentage of battery used by each app and system task." and "View today: Tap Battery, then scroll down." Pixel Phone Help, "Get the most life from your Pixel phone battery", https://support.google.com/pixelphone/answer/6090612 : "Open your phone's Settings app. Tap Battery Battery usage. To get battery usage by app, tap View by apps." Other Android makers may name the menu differently, so only the Pixel path is shown.

Read but not claimed: Android's process lifecycle page says the system "regularly kills the cached apps as needed" (https://developer.android.com/guide/components/activities/process-lifecycle). No primary source we found says relaunching a closed app costs more energy, so the Reel doesn't say it.

## QA

- Voice: take 1 of three; Whisper heard every word except "they're" (written "they are", a contraction, so a spelling false alarm). Other takes misheard "idle" ("at all") or "syncing" ("sinking"). Earlier wording changes: "aren't using any power" → "are usually idle, using no power" ("aren't" was heard as "at"); "brakes" → "limits" (heard as "breaks"); "apps you used recently" → "recently used apps" (Apple's wording, "used" was heard as "use"); the payoff was split into two segments because "frozen. To see…" ran together.
- No `T.word` warnings; `check.py` 16/16 PASS; video 2.9 MB.
- Checklist item 24: "your" apps and battery; the hook checks a habit; the answer gives a rule (close only frozen apps) and where to look (Settings › Battery).
- Visuals: every card, icon and the settings list are our own drawings; no logos, no real app icons or names, no copy of iOS or Android screens. The battery list numbers are made up and labelled "example". The quote card uses Apple's exact words and names the source.

## Lessons

- Apple's own support pages settle this belief directly; Google's consumer help doesn't say it, so the Android beat sticks to what the developer docs state (App Standby) and doesn't claim a verdict for Android.
