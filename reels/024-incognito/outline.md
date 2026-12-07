# 024 · Does incognito mode hide what you browse?

**Type:** evergreen (share), backlog idea #29.
**Rules:** B (first batch under playbook B1–B4). **Structure arm:** facts (chain of facts, no step labels; experiment 10).
**Length:** 37.6 s (narration 37.0 s, about 190 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + twist ("On your device, mostly yes. On the network, no.", starts at 2.4 s).
**CTA:** save ("Save this for your next incognito tab.", about 2 s).

**B-rule check (checklist 24):**
- B1 "your" test: about the viewer's own browser and their own network (school, employer, provider).
- B2 belief check: many people assume incognito hides them; Google's own help page says it "doesn't make you invisible".
- B3 usable payoff: a rule the viewer can apply today ("cleans up after you on your device; doesn't hide you on the network") plus the surprise that downloads and bookmarks stay.
- B4: evergreen, not topical.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Does incognito mode hide what you browse? | A generic browser window (our own design, not any real browser's UI) with an eye-mask icon scrolls from frame 0; a big eye mask sits under it; an orange "?" pops on "hide" |
| twist | On your device, mostly yes. On the network, no. | Two cards: "YOUR DEVICE" (laptop wearing the mask; green check + "mostly yes") and "THE NETWORK" (router → provider building → globe with travelling packets; red cross + "no") |
| device | In Chrome, once you close every incognito window, it keeps no record of the sites you visited, and no cookies or site data from them. | Two stacked incognito windows close one after the other on "window" → green check "all incognito windows closed"; a "History" card (site A–C) gets struck through on "record" and fades; a "cookies, site data" chip with a cookie spins away and is struck through on "cookies" |
| stay | But some things stay. Files you downloaded stay on your device, and bookmarks you saved show up in normal browsing too. | A file with a download arrow drops out of the incognito window into an orange "downloads: stay" pill; a bookmark ribbon jumps from the incognito window into a normal window (no mask) → "bookmarks: stay" |
| network | And it doesn't make you invisible. Google says the websites you visit, and whoever runs your network, like your school, your employer or your internet provider, may still see what you do. | The mask floats above a path: "you" (masked laptop) → "school or work network" (router) → "internet provider" (building) → "websites you visit" (globe), packets travel along it. On "websites", "school"/"employer" and "provider" an orange eye opens above each node with "may see". Small line "Source: Google's Chrome Help page" |
| pay | So incognito cleans up after you on your device. It doesn't hide you on the network. | Headline "Private here, not out there"; card "ON YOUR DEVICE" (masked laptop, check, "cleans up"), then card "ON THE NETWORK" (big orange eye, "doesn't hide you") |
| cta | Save this for your next incognito tab. | A masked window with an orange bookmark ribbon bobbing on it |

Cover: purple "HOW IT ACTUALLY WORKS #24" pill, the hook question ("hide" in orange), the masked browser window on the left, and on the right router, provider building and globe with three open orange eyes and "may still see".

## Facts and sources

All from Google Chrome Help, "Browse in Incognito mode", https://support.google.com/chrome/answer/95464 (Computer and Android versions, identical text, fetched 2026-12-07).

1. "once you close every incognito window": "When you open an Incognito window, Chrome starts a separate browsing session. Your Incognito session ends when you close all Incognito windows."
2. "it keeps no record of the sites you visited, and no cookies or site data from them": "After your Incognito session ends, Chrome doesn't retain site data or a record of the sites you visited" and "During your Incognito session, Chrome temporarily keeps some information, like cookies and site data, to help websites work and support navigation. This information is removed when the Incognito session ends."
3. "some things stay. Files you downloaded stay on your device, and bookmarks you saved show up in normal browsing too": "Chrome retains bookmarks that you save and files that you download when you exit Incognito: Bookmarks you add and reading list items you save will be available in your regular browsing sessions. Files that you download will remain on your device until you delete them." ("some things", not "two things", because reading list items stay too.)
4. "it doesn't make you invisible … the websites you visit, and whoever runs your network, like your school, your employer or your internet provider, may still see what you do": "While Incognito can help keep your browsing private on your device, it doesn't make you invisible. Websites you visit, including Google sites, and organizations that manage your network, like your school, employer, or internet service provider, may be able to observe your activity in Incognito."
5. "On your device, mostly yes" and the payoff "cleans up after you on your device": "When you're browsing in Incognito, Chrome limits the information that's saved to your device." and "Incognito can help keep your browsing private on your device" ("mostly", because downloads and bookmarks stay).

## Not claimed

- Nothing about other browsers' private modes (Safari, Firefox, Edge). The Reel names Chrome once and keeps every claim to Google's page. Mozilla's "Common myths about private browsing" page could not be fetched (a bot challenge), and Apple's Safari page was not found under the tried URL, so neither is used.
- No claim that anyone *does* watch, only that they "may still see" (Google: "may be able to observe").
- Nothing about VPNs, sign-in, keyloggers, third-party cookie blocking or what Google itself collects (the page's sentence about Google services is left out to keep it simple, not contradicted).
- "site A–C" and the cookie chip are generic examples; no real sites, logos or browser UI.

## Lessons

- The pair "Does incognito" is fragile in Piper: two of four takes came out as "The Zincognito mode hides". Re-taking (L2) gave a clean take; no rewording needed.
- A closing animation must sit on the word that names the thing (here "window"), not on the earlier verb ("close"), or the windows are gone before the viewer hears what closed.
- A flat eye (open factor 0) still draws a line; tiny float values from `ease.back(0)` count as "open", so gate on a small threshold.
