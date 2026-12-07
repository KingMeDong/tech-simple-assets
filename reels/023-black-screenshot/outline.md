# 023 · Why does your screenshot of a movie come out black?

**Type:** evergreen (share). **Rules:** B (first batch under playbook B1–B4). **Structure arm (experiment 10):** steps.
**Length:** 36.0 s (narration 35.4 s, about 189 wpm at `LENGTH_SCALE` 1.05; 111 words).
**Hook:** topic question + twist ("Your phone isn't broken. On Android, the app does it on purpose.").
**CTA:** send ("Send this to the friend who thinks their phone is broken.").
**B-rule check (checklist 24):** B1 "your screenshot", something viewers do; B2 checks the belief that a black screenshot means the phone is broken; B3 usable rule: a black screenshot (and a blank screen recording or screen share from another app) means the app protects that window, not a fault. The hook's claim is answered in the video.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Why does your screenshot of a movie come out black? | A phone plays a made-up film (landscape, moving cloud, progress bar). On "screenshot" a white camera flash; the phone moves left and a screenshot card slides out: the whole app window is black |
| twist | Your phone isn't broken. On Android, the app does it on purpose. | Green check on the phone ("isn't broken"); on "Android" the headline swaps to an ANDROID pill + "The app does it on purpose"; a generic app tile appears with an "on purpose" bubble and a dashed line to the phone |
| s1 (STEP 1) | Step one: the app marks the window that shows the film as secure. It takes one line of code. | The app window lifts out of the phone as a layer ("app window"); on "secure" a blue shield + SECURE tag pins to it and its outline turns solid blue; on "line" a code chip "window → FLAG_SECURE" |
| s2 (STEP 2) | Step two: you take a screenshot. Android keeps secure windows out of it. | Phone with the SECURE tag; flash on "screenshot"; the copy slides out to the right and is black; on "keeps" a red cross badge on the copy |
| s3 (STEP 3) | Step three: record or share your screen with an app, and that window stays blank there too. | A pulsing REC pill above the phone on "record"; on "share" a laptop ("screen share") appears with the phone's screen in it as a black rectangle; "blank" label on "blank" |
| why | Protected video can have a second lock: the decoder keeps the picture in protected memory. | A purple padlock closes; a "decoder" chip; film frames flow from it into a "protected memory" block with a lock |
| pay | So that black screenshot isn't your phone failing. It's the app protecting the picture. | The black screenshot card with a red cross ("Not your phone failing"); on "protecting" the playing phone appears with a blue shield and check ("It's the app protecting the picture") |
| cta | Send this to the friend who thinks their phone is broken. | The phone (black screen) wobbles with a red "broken?" bubble |

Cover: "HOW IT ACTUALLY WORKS #23" pill (blue), the headline question, the playing phone with the SECURE tag, a dashed arrow, and the black screenshot card.

## Facts and sources

All from Android Developers (developer.android.com), fetched 2026-12-07.

1. Twist and step 1, "the app marks the window … as secure": [WindowManager.LayoutParams](https://developer.android.com/reference/android/view/WindowManager.LayoutParams): "FLAG_SECURE: Window flag: treat the content of the window as secure, preventing it from appearing in screenshots or from being viewed on non-secure displays." [Display](https://developer.android.com/reference/android/view/Display): "An application creates a window with a secure surface by specifying the WindowManager.LayoutParams.FLAG_SECURE window flag." It is the app's choice ("on purpose"): the flag is set by the application.
2. "It takes one line of code": [Screenshot detection](https://developer.android.com/about/versions/14/features/screenshot-detection): "If you don't want the contents of an app's activity to appear in screenshots, or on non-secure displays, set the FLAG_SECURE display flag", with the one-line sample `activity.getWindow().setFlags(LayoutParams.FLAG_SECURE, LayoutParams.FLAG_SECURE)`.
3. Step 2, "Android keeps secure windows out of it": FLAG_SECURE "preventing it from appearing in screenshots" (LayoutParams); "Secure surfaces are used to prevent content rendered into those surfaces by applications from appearing in screenshots" (Display).
4. Step 3, "record or share your screen with an app, and that window stays blank there too": apps capture the screen through [MediaProjection](https://developer.android.com/reference/android/media/projection/MediaProjection) ("A token granting applications the ability to capture screen contents"; createVirtualDisplay "Creates a VirtualDisplay to capture the contents of the screen"). [DisplayManager](https://developer.android.com/reference/android/hardware/display/DisplayManager), VIRTUAL_DISPLAY_FLAG_SECURE: a secure virtual display "requires the CAPTURE_SECURE_VIDEO_OUTPUT permission. This permission is reserved for use by system components and is not available to third-party applications. Non-secure virtual displays: … The content of secure windows will be blanked if shown on this display." Hence "with an app": the claim is limited to apps' captures.
5. Why, "Protected video can have a second lock: the decoder keeps the picture in protected memory": Display: "Protected buffers are used by secure video decoders for a similar purpose."; FLAG_SUPPORTS_PROTECTED_BUFFERS: "Secure (DRM) video decoders may allocate protected graphics buffers to request that a hardware-protected path be provided between the video decoder and the external display sink." "can" and "protected memory" (= protected graphics buffers) keep it as strong as the source.
6. Payoff, "isn't your phone failing … the app protecting the picture": follows from 1–4 (the window is kept out because the app set the flag). The hook's premise (screenshots of films can come out black) is the viewer's own experience; the Reel only explains the Android mechanism behind it.

## Not claimed

- Nothing about iPhone/iOS: Apple's support pages were not reachable (HTTP 429) and the FairPlay page says nothing about screenshots, so the twist says "On Android". The hook stays general because it is the viewer's question.
- Not that every screenshot of a film is black, nor what each phone shows exactly: Android's docs only say the window is kept out of screenshots ("blank region" / "blanked" for displays and virtual displays). Some phones may block the screenshot instead; the Reel does not say which.
- Not that the system's own screen recorder behaves the same: the blanking claim is limited to apps (third-party apps cannot create secure virtual displays).
- No claim that any named app uses FLAG_SECURE or DRM; no streaming app is named or shown. The film is a generic landscape.
- No claim about casting to TVs.
- The visual of the screenshot shows the whole app window black (FLAG_SECURE is per window), not a black film rectangle inside other captured UI.

## Lessons

- Piper kept saying "flag" as "flack", "asked" as "asks" and "blanked" as "blank" over five takes. Rewording ("It takes one line of code", "does it on purpose", "stays blank") gave a clean first take.
- FLAG_SECURE works per window, so the honest picture is the whole app window going black in the copy, not a black video rectangle inside an otherwise captured screen.
- A camera flash at t ≈ 0.5 s turned the first frames into a white phone; flash on the second keyword ("movie") so the film is seen playing first.
- With a two-line headline, keep tags, labels and REC pills below y ≈ 560, or they sit on the headline.
