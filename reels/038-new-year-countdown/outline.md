# 038 · Your phone or your TV: which New Year's countdown is right?

**Type:** timely (New Year's Eve, slot Thu 31 Dec; D7), backlog idea #40. Produced in the Mon 2026-12-21 batch.
**Rules:** B (B1 "your" phone and "your" TV at midnight; B2 checks the belief that the countdown on TV is the official one; B3 usable rule: turn on automatic time and count down with your phone; B4 New Year's Eve; B5 a shared everyday debate: which countdown do we follow?).
**Structure arm:** steps (experiment 10).
**CTA arm:** follow (experiment 11 / D8): last spoken line "Follow for one of these every day." (1.7 s); the caption's CTA line is the same sentence.
**Length:** 36.3 s (narration 35.7 s, about 192 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + partial twist ("Usually, it's the small screen in your hand."): it says *which* screen, not *why* (lesson from 024).
**Payoff:** "So when your phone hits midnight, the stream can still be counting down." Then the usable rule in step 3.

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Your phone or your TV, which New Year's countdown is right? | A generic TV with a "LIVE" tag counts 8-7-6-5-4 while a phone beside it counts 5-4-3-2-1 (three numbers ahead); "your TV" / "your phone" labels; an orange "≠" on "countdown" and a "?" badge on "right" |
| twist | Usually, it's the small screen in your hand. | The TV dims, the phone grows and glows green, "usually" under it and a green check on "hand" |
| s1 (STEP 1) | Step one: with automatic time on, your phone asks a time server online what time it is, and corrects for how long the answer took to travel. | Phone with an "automatic time" toggle that switches on on "automatic"; a "time server" (rack with a clock) appears; a "what time is it?" pill flies phone → server on "asks"; on "corrects" a gold "23:59:50" answer flies back with a dashed trail; "+ travel time" on "long"; a green check on "travel" |
| s2 (STEP 2) | Step two: a live stream arrives in pieces, a few seconds each. One common streaming standard tells your player to start at least three pieces from the end. | A camera ("live") sends film-strip pieces along a line to a small TV; "a few seconds each" on "few"; on "standard" the stream's list of six numbered pieces, "newest" under piece 6; on "three" an orange bracket over pieces 4–6, "3 pieces from the end"; on "start" piece 4 turns gold with a pointer "starts here or earlier" |
| lag | So when your phone hits midnight, the stream can still be counting down. | TV and phone again; on "midnight" the phone shows a gold "00:00" with fireworks bursts while the TV still counts 3-2-1; "still counting" tag over the TV on "still" |
| s3 (STEP 3) | Step three: count down with your phone, and make sure automatic time is on, in your date and time settings. | A big phone with a generic "Date & Time" row and an "automatic time" toggle that switches on on "automatic"; fireworks from "count"; "turn it on"; on "settings" two cards: "iPhone · Set Time Automatically" and "Android · Automatic date & time" |
| cta | Follow for one of these every day. | A blue "Follow" pill pops on "Follow" with two small bursts; five "?" cards "day 1…day 5" on "every" |

Cover: "HOW IT ACTUALLY WORKS #38" pill (orange), the question as headline, TV showing 8 and phone showing 5 with "≠" and "?", three small firework bursts at the bottom.

## Facts and sources

All fetched and read 2026-12-21 (curl + text extraction).

1. **With automatic time on (s1, s3; caption).** Apple Support 101619, https://support.apple.com/en-us/101619: "Open Settings. Tap General, tap Date & Time, then turn on Set Time Automatically. This automatically sets your date and time based on your time zone." Android Help, https://support.google.com/android/answer/2841106: "To automatically update the time: Tap Change date and time . Turn Automatic date and time on." AOSP Time overview: "Users can enable automatic time detection in System > Date and Time in the AOSP Settings app."
2. **Your phone asks a time server online (s1).** Apple Support 101555, https://support.apple.com/en-us/101555: "time.apple.com 123 UDP iOS, iPadOS, tvOS, macOS, and visionOS Used by devices to set their date and time". Apple Support 103229, https://support.apple.com/en-us/103229: "123 UDP Network Time Protocol (NTP) … Date & Time preferences, network time server synchronization". AOSP, https://source.android.com/docs/core/connect/time: "Network : Uses Network Time Protocol (NTP) time servers. Telephony : Uses Network Identity and Time Zone (NITZ) telephony signals." Android can also take the time from the mobile network; asking a time server is one of the two default sources, so the twist says "usually".
3. **…and corrects for how long the answer took to travel (s1).** NIST Internet Time Service, https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its: "NTP allows the client (requester) to estimate (and compensate for) the travel time of the signal from server to client."
4. **A live stream arrives in pieces (s2).** RFC 8216, https://www.rfc-editor.org/rfc/rfc8216, §3: "A Media Playlist contains a series of Media Segments that make up the overall presentation."
5. **A few seconds each (s2).** Apple, HLS authoring specification for Apple devices, https://developer.apple.com/documentation/http-live-streaming/hls-authoring-specification-for-apple-devices: "7.5. Target durations SHOULD be 6 seconds." and "7.6. Segment durations SHOULD be nominally 6 seconds".
6. **One common streaming standard (s2).** RFC 8216 §1: "HTTP Live Streaming has been implemented and deployed by a wide array of content producers, tools vendors, distributors, and device manufacturers."
7. **…tells your player to start at least three pieces from the end (s2).** RFC 8216 §6.3.3: "If the EXT-X-ENDLIST tag is not present and the client intends to play the media normally, the client SHOULD NOT choose a segment that starts less than three target durations from the end of the Playlist file." §4.3.3.1: "The EXT-X-TARGETDURATION tag specifies the maximum Media Segment duration." A live playlist has no EXT-X-ENDLIST tag yet. "Pieces" = target durations, the maximum piece length.
8. **So the stream can still be counting down when your phone hits midnight (lag).** Follows from 2–7: the phone sets its clock from a time server and corrects the travel time; a player of such a live stream starts at least three pieces behind the end of the list. Said with "can", not as a fixed number of seconds.

## Not claimed

- No delay in seconds for any broadcaster, app or TV, and no claim about antenna, cable or satellite TV: the voice says "a live stream", and the hook's "TV" is answered with "usually".
- No accuracy number for phone clocks (NIST's numbers are for its own servers and protocols, not for phones), no "atomic clock" claim for phones.
- No claim that all streams use HLS, or that no stream is faster (low-latency variants exist): "one common streaming standard", "can".
- The countdown gap in the hook (three numbers) and "23:59:50" are illustrations, not measurements.
- The TV, phone, settings rows, server, camera and "Follow" pill are our own generic drawings; no logos, no copied app or platform UI, no real broadcast. "LIVE" is a generic label.

## Checklist item 24

B1 your phone and your TV, on a night everyone counts down; B2 checks the belief that the TV countdown is the real one; B3 a rule to use tonight (automatic time on, count down with your phone), with a concrete number in the standard (three pieces from the end). The hook's claim ("usually the small screen") is true per the sources and answered in the video.

## Lessons

- The RFC rule is "not less than three target durations from the end", so the latest allowed start is the piece that begins three pieces before the end (piece 4 of 6), not one three pieces behind the newest. The first draft said "three pieces behind the newest one"; changed to "three pieces from the end" and the pointer moved from piece 3 to piece 4.
- Labels in a row of small items collide easily ("your TV" vs. the bracket label): stack the source/TV row above the list and fade the list label when the bracket appears.
