# 044 · Why does your Wi-Fi get slow in other rooms?

**Type:** evergreen, backlog idea #45. Produced in the Mon 2026-12-28 batch for Mon 4 Jan 2027.
**Rules:** B (B1 your own Wi-Fi in your own rooms; B2 the belief that slow Wi-Fi in the far room means slow internet; B3 usable rules: router in the middle, up high, in the open, not in a corner or under a desk, a mesh point halfway; B5 / D9 a shared everyday annoyance).
**Structure arm:** steps (experiment 10).
**CTA:** follow ("Follow for one of these every day."), the follow arm of experiment 11 / D8. The caption's CTA line is the same sentence.
**Length:** 38.4 s (narration 37.8 s, `LENGTH_SCALE` 1.05).
**Hook:** topic question + partial twist ("It's often not your internet. It's the radio trip to that room."): it says where the problem usually is, not what to do (V5, lesson from 024).
**Not repeated:** Reel 004 (microwaves interfering in the kitchen). This Reel is about distance, walls and the two bands.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Why does your Wi-Fi get slow in other rooms? | A top-down floor plan of three rooms; a router with green rings in the left room; on "slow" a phone in the far room with a weak orange Wi-Fi fan and a spinner; an orange "?" |
| twist | It's often not your internet. It's the radio trip to that room. | On "internet" a green line from a globe ("internet") into the router, with a check; on "radio" an orange dashed path grows from the router through both walls to the phone, circles where it crosses each wall; "the radio trip" |
| s1 (STEP 1) | Step one: distance and walls. The farther you are from the router, the weaker the signal. Walls, doors and heavy furniture get in the way too. | Rings from the router fade with distance and dim past each wall; on "farther" the phone walks from the router to the far room and its fan drops from green (3) to yellow (2) to orange (1); on "Walls" both walls light orange ("walls"), on "doors" the doors ("doors"), on "heavy" a sofa appears in the middle room ("heavy furniture") |
| s2 (STEP 2) | Step two: two bands. Two point four gigahertz reaches farther and gets through walls better. Five gigahertz is faster, but has a shorter range. Far away, your phone may switch to the slower one. | Two lanes through two wall gates: an orange runner "2.4 GHz" jogs through both walls to the end ("reaches farther, through walls"); a blue runner "5 GHz" sprints but stops after the second wall ("faster, shorter range"); on "away" a phone at the end shows "5 GHz", which flips to "2.4 GHz" on "switch"; "slower" |
| s3 (STEP 3) | Step three: move the router. Middle of your home, up high, out in the open. Not in a corner or under a desk. Adding a mesh point? Put it halfway to the weak room, not in it. | The router starts in the bottom-left corner under a dashed desk; on "Middle" it slides to the middle room ("middle") and its rings reach every room; on "high" it rises onto a shelf ("up high"); "in the open"; on "corner" a red cross on the old spot ("not in a corner", "not under a desk"); on "Adding" a "mesh point" tag; a dashed ghost point in the far room is crossed out on "not"; the real point lands halfway with its own rings ("halfway") |
| cta | Follow for one of these every day. | An orange "+ Follow" button is pressed and turns into "Following"; seven small day tiles with Wi-Fi fans; "one a day" |

Cover: "HOW IT ACTUALLY WORKS #44" pill (orange), the question as headline, the floor plan with the router and its rings in the left room, the phone in the far room with a weak orange fan and a spinner, an orange "?".

## Facts and sources

All fetched and read 2026-12-28 (curl + text extraction); each quote re-checked with `grep -F`; each URL served the page named (its page title).

1. **"The farther you are from the router, the weaker the signal."** Google Home and Nest Help, "What is a mesh network?", https://support.google.com/googlenest/answer/7182746?hl=en: "In a traditional Wi-Fi network, your phone or laptop is connected to a single router, and all communication passes through that single router. The farther you are from the router, the weaker the signal. Items such as walls, furniture, and other obstructions can impact the distribution of wireless signals throughout your home."
2. **"Walls, doors and heavy furniture get in the way too."** Google, "Where to place your Wifi devices", https://support.google.com/googlehome/answer/7183150?hl=en: "Repositioning points to avoid obstructions like walls, doors, and aquariums can improve performance." Google, "How many Nest Wifi Pro, Nest Wifi, or Google Wifi routers or points do I need?", https://support.google.com/googlenest/answer/7182840?hl=en: "Barriers like heavy furniture and walls made of thick concrete or brick can affect Wi-Fi performance." Microsoft Support, "Wi-Fi and your home layout", https://support.microsoft.com/en-us/windows/experience/connectivity-networking/wi-fi-and-your-home-layout: "The fewer the walls and other obstacles the better."
3. **"2.4 GHz reaches farther and gets through walls better. 5 GHz is faster, but has a shorter range."** Microsoft, same page, band table: "2.4GHz Longer range Better at going through obstacles (for example, walls) … Slower throughput" and "5 GHz Faster throughput … Shorter range compared to 2.4 GHz networks Doesn't go through walls and other obstacles as well as 2.4 GHz networks". Google, "How Nest Wifi, Nest Wifi Pro, and Google Wifi 2.4, 5 GHz, and 6 GHz bands work", https://support.google.com/googlenest/answer/6293481?hl=en: "The signal of the 2.4 GHz band can travel a greater distance than those of the 5 or 6 GHz bands."
4. **"Far away, your phone may switch to the slower one."** Google, bands page: "Most dual band devices that support both 2.4 GHz and 5 GHz … will attempt to automatically pick a band based on different factors like client compatibility, security, signal strength, and distance from a mesh Wi-Fi point." and "try to move farther away from your router and point until your phone moves to the 2.4 GHz band." Hence "may": the device decides.
5. **"Middle of your home, up high, out in the open. Not in a corner or under a desk."** Microsoft: "Move the access point towards the middle of your home or room if you can, and higher if possible. Placing it in a corner or under a desk can reduce your Wi-Fi signal strength." Google, placement page: "If possible, place your router off the ground and in plain view, like on a shelf or TV stand. If you can, try to choose a central location in your home that's at eye level." and "Choose an open area and avoid placing it near other objects that might physically block your signal."
6. **"Adding a mesh point? Put it halfway to the weak room, not in it."** Google, how-many page: "As an example, if the far end of your house has weak Wi-Fi, don't put a Wifi point in that exact spot. Instead, put it halfway in that direction. Try to place it in an elevated position, like on a shelf."

**Softened or cut:**
- "It's often not your internet" (not "never"): the sources explain why the Wi-Fi signal fades, not that the internet line is never the cause.
- "may switch": the device picks its band.
- No numbers for range or speed, no dBm, no aquariums or metal cabinets (kept to walls, doors, furniture), no channel or channel-width settings, no Wi-Fi 6E / 6 GHz, no brands or products to buy; "mesh point" is said only as a placement rule.
- The phone's fan levels, the runners and the rings are illustrations, not measurements.

## Checklist item 24

The topic is about the viewer's own Wi-Fi in their own rooms (B1). The hook tests the belief that a slow far room means slow internet (B2); the claim in the twist is softened to "often" and answered in steps one and two. The answer ends in rules the viewer can apply today: where to put the router and where a mesh point goes (B3). A shared everyday annoyance (B5 / D9).

## Lessons

- `T.word` finds the first match only, and the script repeats "two", "walls" and "not": the scene uses a small `wordN()` helper for the 2nd/3rd occurrence, and "away" instead of "Far" (which also matches "farther").
- Whisper writes "two point four gigahertz" as "2.4 GHz": a number/unit false alarm (L3); no cues are keyed to those words.
- Keep everything inside the safe zone: the first draft put the internet globe at x 60 and the step-2 phone at x 990; both moved inside.
