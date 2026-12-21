# 036 · Is your phone listening to you for ads?

**Type:** evergreen, backlog idea #39. Produced in the Mon 2026-12-21 batch for Sun 27 Dec.
**Rules:** B (B1 your phone's own status bar and settings; B2 the shared belief that phones listen for ads; B3 a usable rule: no dot, no app on the mic, and how to switch the mic off per app; B5 / D9 a shared worry people argue about).
**Structure arm:** steps (experiment 10).
**CTA:** follow ("Follow for one of these every day.", 1.3 s), follow arm of experiment 11 / D8. The caption's CTA line is the same sentence.
**Length:** 39.1 s (narration 38.4 s, about 200 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + partial twist ("You don't have to guess. Your phone tells you."): it says *that* the phone shows it, not *how* (V5, lesson from 024).
**Payoff:** "No dot? Then no app is listening." plus what Meta says it does and doesn't use for ads.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Is your phone listening to you for ads? | A figure says "…new running shoes…"; orange sound rings run to a phone that shows a generic shoe ad tile ("AD") on "ads"; an orange "?" |
| twist | You don't have to guess. Your phone tells you. | One phone; a magnifier with "?" moves to the top-right corner of its screen and, on "tells", an orange dot lights up there |
| s1 (STEP 1) | Step one: look at the top of your screen. On iPhone, an orange dot means an app is using the mic. On Android, it's a green indicator. No dot? Then no app is listening. | Two phones ("iPhone", "Android"); a dashed box marks the top strip on "top"; on "orange" an orange dot and a lens with a mic ("orange = mic"); on "green" a green dot and a lens with mic + camera ("green = mic or camera"); on "No" both dots go out; on "Then" a pill "no dot = no app on the mic" with a check |
| s2 (STEP 2) | Step two: swipe down. On Android, tap it to see which app. On iPhone, Control Center says when an app recently used it. | Two smaller phones; hands swipe down and a panel slides down on both screens; a tap ripple on the Android dot; a green card "Voice Notes · is using the microphone" on "which"; an orange card "Control Center · an app recently used the microphone" on "Control"; both labelled "(example)" |
| s3 (STEP 3) | Step three: switch the mic off for apps that don't need it. On iPhone, that's in Settings, Privacy and Security, Microphone. | A list of three example apps with toggles ("(example apps)"): Flashlight switches off on "switch", Game on "don't", Voice Notes stays on; "on iPhone:" then chips "Settings › Privacy & Security › Microphone" on each word |
| meta | And Meta says it doesn't use your microphone for ads. For ads, it uses what you do in its apps, and what businesses share with it. | A big mic badge, struck through on "doesn't" ("not used for ads"); it shrinks upward; a card "in its apps" (heart, tap) on "do" and a card "businesses share" (shopping bag) on "businesses" feed orange lines into a generic ad tile ("ads") |
| cta | Follow for one of these every day. | An orange "+ Follow" button that presses; seven small day tiles with a dot each, "one every day" |

Cover: "HOW IT ACTUALLY WORKS #36" pill (orange), the question as headline, a phone with the orange dot glowing and a magnifier showing the dot and a mic.

## Facts and sources

All fetched and read 2026-12-21 (curl + text extraction).

1. **On iPhone, an orange dot means an app is using the mic.** Apple, iPhone User Guide, "Control access to hardware features on iPhone", https://support.apple.com/guide/iphone/control-access-to-hardware-features-iph168c4bbd5/ios: "An orange indicator appears whenever an app uses the microphone without the camera." (Review 2026-12-21: the Apple Support page 102512 cited first served an unrelated Apple Card page on re-check, so it was dropped. Step one now says "On Android twelve and up", because Android's indicator exists from Android 12 on: "Some of these steps work only on Android 12 and up.")
2. **On Android, it's a green indicator.** Android Help, "Check if your Android camera or microphone is on or off", https://support.google.com/android/answer/13532937?hl=en: "When apps use your camera or mic, a green indicator will show at the top right corner of your screen." and "Important : Some of these steps work only on Android 12 and up."
3. **No dot? Then no app is listening.** iPhone User Guide, "Control access to hardware features on iPhone", https://support.apple.com/guide/iphone/control-access-to-hardware-features-iph168c4bbd5/ios: "Whenever an app uses the camera (including when the camera and microphone are used together), a green indicator appears. An orange indicator appears whenever an app uses the microphone without the camera." AOSP, "Privacy indicators", https://source.android.com/docs/core/permissions/privacy-indicators: "Status bar icons show each time an app has ongoing user-sensitive microphone, camera, or location access." The line says "no **app**", as both sources speak of apps.
4. **Swipe down. On Android, tap it to see which app.** Android Help (same page): "Swipe down and tap on the indicator." "Tap once to check which app or service is using your camera or microphone." Tip on the page: "Swiping down may not work on all devices." AOSP: "Users can tap these icons and see which apps are accessing the microphone, camera, location, or a combination of these items."
5. **On iPhone, Control Center says when an app recently used it.** iPhone User Guide (same page): "Also, a message appears at the top of Control Center to inform you when an app has recently used either."
6. **Switch the mic off for apps that don't need it. On iPhone, that's in Settings, Privacy and Security, Microphone.** iPhone User Guide (same page): "Go to Settings > Privacy & Security." "Tap a hardware feature, such as Camera, Bluetooth, Local Network, or Microphone." "The list shows the apps that requested access. You can turn access on or off for any app on the list." Android (caption/YouTube only): "Tap again to manage permissions."
7. **Meta says it doesn't use your microphone for ads.** Facebook for Business, "Good Questions, Real Answers: How Does Facebook Use Machine Learning to Deliver Ads?" (June 11, 2020), https://www.facebook.com/business/news/good-questions-real-answers-how-does-facebook-use-machine-learning-to-deliver-ads: "Facebook does not use the content of people's text messages or phones' microphone to inform ads or to change what they see in News Feed." Current position, Meta Newsroom, "Improving Your Recommendations on Our Apps With AI at Meta" (October 1, 2025), https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/: "We don't use your microphone unless you've given us permission and are actively using a feature that requires the microphone." Attributed in voice and on screen ("Meta says").
8. **For ads, it uses what you do in its apps, and what businesses share with it.** Facebook for Business (same post): "Audiences are created based on categories like age and gender, as well as actions people take on our apps such as liking a Facebook Page or clicking on an ad." and "Examples of behaviors off Facebook that the models consider include things a person does outside of Facebook that businesses share with us via our Business Tools, like visiting a website, purchasing a product or installing an app."

## Not claimed

- No claim that no app ever listens, and no accusation of any company. The Reel only says what the indicator shows (an app using the mic), and what Meta says, attributed.
- Nothing about voice assistants' wake-word listening or other system features: the sources speak of apps, so the voice says "no app".
- The Android settings path is not spoken (it differs by maker and version); the caption and YouTube text give Android's documented route (tap the indicator again to manage permissions) and "Android 12 and up".
- "For ads, it uses…" names two inputs from Meta's own explanation; it doesn't claim these are the only ones (age and gender are also listed by Meta).
- Phones, panels, cards, toggles and icons are our own drawings in the channel palette, not Apple's, Google's or Meta's design. App names ("Voice Notes", "Flashlight", "Game") and the panel texts are made-up examples labelled "(example)" / "(example apps)". No logos; brand names appear as plain text only.

## Lessons

- Whisper heard "No dot" as "No die" and "Its ads" as "It sads": "No dot? Then no app is listening." and "For ads, it uses…" are heard cleanly.
- A step-3 menu path read as universal ("in Settings, Privacy and Security…") is iPhone-only: say "On iPhone" (L6, hidden absolutes).
- Two phones plus zoom lenses don't fit under a headline at full size: phones at 0.8 scale, lenses at y ≈ 560, callout cards instead of tiny on-screen text.
