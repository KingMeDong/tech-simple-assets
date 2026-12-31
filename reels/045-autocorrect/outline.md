# 045 · Why does autocorrect change words you typed right?

**Type:** evergreen (slot Tue 5 Jan 2027), backlog idea #27. It replaces the planned "restart your phone every week" Reel, whose only primary source (the NSA sheet on media.defense.gov and nsa.gov) answered 403 to automated reads and was not bypassed. **Rules = B** (B1 *your* words on *your* keyboard; B2 checks the belief that autocorrect "knows" what you meant; B3 usable fix: Text Replacement with a blank shortcut on iPhone, Add to dictionary in Gboard; B5 / D9 an everyday annoyance). **Structure arm = facts** (a chain of facts, no step labels; pills say THE ANSWER / YOUR TOUCH / ITS BET / GOOGLE SAYS / YOUR FIX).
**CTA (experiment 11, D8 topic arm):** open question, "Which word does yours keep changing?" (1.7 s, after the payoff). The caption's CTA line is the same sentence.
**First Reel under D10 (full-frame hook, V14) and D11 (answer first, V15).**
**Length:** 34.3 s (narration 33.6 s, about 181 wpm including pauses, `LENGTH_SCALE` 1.05).
**Hook:** topic question as the first words and the on-screen title (104 px, 4 lines); partial twist at 2.7 s ("It's not reading your mind. It's betting.") says it's a bet without saying on what.
**D11, answer first:** the answer is spoken from 4.9 s; "where your finger landed" ends at 7.0 s and "which word usually comes next" at 9.1 s; "And you can stop it" ends at 10.4 s. The how-to follows at 22.8 s.
**D10, full frame:** frame 0 already shows a big phone (800 px wide, from y 810 to the bottom edge) with a light chat screen, "Wanna get" in the text field, a pressed key and the keyboard; by 0.35 s "pho" is typed, at 0.75 s it flips to "phone" in red with a red underline and a red flash around the field, "I typed that right!" pops at 0.9 s. Content covers **47.6% of the pixels at 1 s** (old Reels: 5–7%), and the lower 40% of the frame is the phone's keyboard, not empty background. Headlines are 112 px in the later scenes (old default 78). Text and key labels stay inside x 65–1015, y 270–1250; only pictures (blank keycaps, the phone body) extend below y 1250.

## Beats

| Segment | Time | Voice | Visual |
|---|---|---|---|
| hook | 0.1–2.4 | Why does autocorrect change words you typed right? | Big light-screen phone, field "Wanna get pho" typed (keys light up), chips "pho · phone · photo"; at 0.75 s "pho" becomes red "phone", underlined, field flashes red; tag "I typed that right!" |
| twist | 2.7–4.3 | It's not reading your mind. It's betting. | Same phone; under each chip a bar fills (no numbers), the "phone" bar longest; tag "its bet"; headline "Not mind reading. A bet." |
| ans (THE ANSWER) | 4.6–10.7 | Google says its keyboard guesses from where your finger landed, and which word usually comes next. And you can stop it. | "Google says, for its keyboard" under the headline. Left: big keys "o" and "p", a fingertip lands between them with orange rings, tag "where your finger landed"; right: card "get" → arrow → red card "phone", label "what usually comes next"; on "stop" the left tag becomes green "and you can stop it". A big blank keyboard fills the lower third and keeps lighting up |
| f1 (YOUR TOUCH) | 11.1–15.2 | It maps each fuzzy touch to the nearby keys, because fat fingers miss. | Big keycaps i, o, p, k, l; a soft orange touch blob lands between o, p and l; on "nearby" the keys glow by closeness (o green, p/l orange, i/k faint); tag "fat fingers miss" |
| f2 (ITS BET) | 15.6–19.3 | Then it picks the likeliest word, and that's not always the one you meant. | Three ranked cards with bars: "phone" (longest, red, tag "likeliest"), "photo", "pho"; on "meant" the "pho" card gets a blue outline and tag "you meant"; "(illustration)" under the cards |
| f3 (GOOGLE SAYS) | 19.6–22.4 | Google even used undone autocorrects to train it. | A light field shows red "phone", an undo arrow, label "undone", the word turns back into blue "pho"; a dashed green line runs to a chip with a brain, "a lesson for the model" |
| pay (YOUR FIX) | 22.8–31.5 | On iPhone, add your word in Text Replacement, and leave the shortcut blank. With Google's keyboard, tap the underlined word, then Add to dictionary. | Card "iPhone": "Settings › General › Keyboard › Text Replacement", "Phrase: your word · Shortcut: (blank)". Card "Google's keyboard (Gboard)": "Tap the word underlined in red" (a red underline draws), "→ Add to dictionary" |
| cta | 31.9–33.6 (+0.6 end card) | Which word does yours keep changing? | Big phone again with field "your word → ???" and an orange comment bubble with "?" |

Cover: pill "HOW IT ACTUALLY WORKS #45" (orange), headline "Why does autocorrect change the right word?" (100 px), big phone with "Wanna get phone" (red, underlined, red flash), chips, tag "I typed that right!".

## Facts and sources

Pages read on 2026-12-31 with curl and a text extraction; every quote copied exactly and re-checked with `grep -F`; each URL re-fetched and its page title checked.

1. **Google says its keyboard guesses from where your finger landed** (ans) and **maps each fuzzy touch to the nearby keys** (f1). Google Research blog, "The Machine Intelligence Behind Gboard" (May 24, 2017), https://research.google/blog/the-machine-intelligence-behind-gboard/ : "First, we created robust spatial models that map fuzzy sequences of raw touch points to keys on the keyboard, just like acoustic models map sequences of sound bites to phonetic units." and "Up to recently, Gboard used a Gaussian model to quantify the probability of tapping neighboring keys and a rule-based model to represent cognitive and motor errors."
2. **Because fat fingers miss** (f1). Same post: "Mobile keyboard input is subject to errors that are generally attributed to "fat finger typing" (or tracing spatially similar words in glide typing, as illustrated below) along with cognitive and motor errors".
3. **… and which word usually comes next** (ans); **then it picks the likeliest word** (f2). Same post: "Second, we built a powerful core decoding engine based on finite state transducers (FST) to determine the likeliest word sequence given an input touch sequence." and "A lexicon tells us what words occur in a language and a probabilistic grammar tells us what words are likely to follow other words."
4. **That's not always the one you meant** (f2). Follows from "the likeliest word sequence" not being the intended one in every case; the same post reports "about 15% reduction in bad autocorrects", so bad autocorrects exist. Kept as "not always".
5. **Google even used undone autocorrects to train it** (f3). Same post: "So the team exploited user-interaction signals, e.g. reverted auto-corrections and suggestion picks as negative and positive semi-supervised learning signals, to form rich training and test sets."
6. **On iPhone, add your word in Text Replacement, and leave the shortcut blank** (pay; menu path on screen). Apple iPhone User Guide, "Set up shorthand for frequently used text on iPhone", https://support.apple.com/guide/iphone/use-shorthand-for-frequently-used-text-iph6d01d862/ios : "Don't want to replace a word or phrase you use? Go to the Settings app on your iPhone. Tap General, tap Keyboard, then tap Text Replacement. Tap , then enter your word or phrase in the Phrase field, but leave the Shortcut field blank."
7. **With Google's keyboard, tap the underlined word, then Add to dictionary** (pay; on screen "Tap the word underlined in red → Add to dictionary"). Gboard Help, "Get word suggestions & fix mistakes", https://support.google.com/gboard/answer/7068415?hl=en : "Tap the word underlined in red. Tap Add to dictionary."
8. **The red underline in the hook** (picture only). Apple Support, "How to use Auto-Correction and predictive text on your iPhone, iPad, or iPod touch", https://support.apple.com/en-us/104995 : "In iOS 17 and later, Auto-Correction temporarily underlines words that it corrects." The phone itself is generic.
9. **YouTube text only:** Reset Keyboard Dictionary path and effect (same iPhone guide: "Tap General, then tap Transfer or Reset iPhone. Tap Reset, then tap Reset Keyboard Dictionary. … All custom words and shortcuts are deleted, and the keyboard dictionary returns to its default state."), and Gboard: "To undo any corrections that may have been made automatically, tap Backspace."

**Attribution:** every mechanism (touch model, next-word model, training on undone corrections) is Google's description of Gboard and is said as "Google says its keyboard…"; nothing claims iPhone works the same way. Apple is used only for its documented fix and the underline.

## QA

- Voice: first take, every script word heard (no unheard words). "Gboard" is not spoken ("Google's keyboard"), because Piper/Whisper often mangle brand words.
- No `T.word` warnings; `check.py` 16/16 PASS; video 3.4 MB; caption 85 words.
- Stills review fixes: the phone's text field and chips moved up so the burned-in captions (y 1105–1245) sit on plain screen, not on the chips; the typed sentence is one SVG text with a tspan (exact spacing between "get" and "pho"); labels in the answer scene moved off the headline; the f2 tags sit inside the rows; the f3 dashed line no longer shows a stray dash before it starts.
- First 3 s (`build/first3s.png`): frame 0 big phone + typing; 0.5 s "pho" typed, key lit; 1.5 s red "phone" + "I typed that right!"; 3 s "Not mind reading. A bet."
- Checklist item 24: about your keyboard; checks the belief that autocorrect knows what you meant; usable fix with exact menu names on both platforms.
- Visuals: our own drawings only; no logos, no copied iOS or Android keyboard (blank keycaps; the chips and field are generic). The bars in the twist and f2 have no numbers; f2 is marked "(illustration)".
- Absolutes (L6): "guesses", "usually", "not always", "Google says"; no claim that iPhone uses Google's method, no accuracy figures in the voice.
