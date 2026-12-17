# 032 · Can anyone read your messages on the way?

**Type:** evergreen, backlog idea #13. Produced in the Thu 2026-12-17 batch.
**Rules:** B (B1 "your" messages on your phone; B2 the belief that the company in the middle can read your chats; B3 a usable rule: in personal WhatsApp chats you can check the lock yourself by comparing the 60-digit number or scanning the QR code on both phones).
**Structure arm:** steps (experiment 10).
**Length:** 37.1 s (narration 36.5 s, about 188 wpm at `LENGTH_SCALE` 1.05).
**Hook:** topic question + partial twist ("In some chats, not even the company that delivers them."): it says *that* the company can't read some chats, not *which* chats or *how*, following the 2026-12-14 lesson from 024.
**Payoff (D7, like/send-worthy):** you can check the lock yourself, and if the numbers match, "no one is in the middle. Not even WhatsApp."
**CTA:** send ("Send this to your group chat.", 1.4 s).

## Beats

| Segment | Voice | Visual |
|---|---|---|
| hook | Can anyone read your messages on the way? | Two phones ("you", "friend") on a dashed path; a blue "See you at 8?" bubble leaves your phone; three peeking eyes with "?" pop up along the way on "anyone"; an orange "on the way" line draws under the path on "way" |
| twist | In some chats, not even the company that delivers them. | A server pops up in the middle with an eye above it; a red slash strikes the eye on "not"; "the company" label on "company"; the bubble carries on past it toward your friend |
| s1 (STEP 1) | Step one: a personal WhatsApp message gets locked on your phone, before it leaves. Only you and your friend hold the key. | Your phone with the bubble ("personal chat"); on "locked" the text scrambles letter by letter, the bubble turns dark and an orange lock closes ("locked"); "before it leaves" with a dashed trail; on "Only" an orange key on your phone, on "friend" a small friend phone with the same key; both keys glow, "only 2 keys" |
| s2 (STEP 2) | Step two: it travels through WhatsApp's servers as scrambled data. The company says not even WhatsApp can read it. | The locked block travels from your phone along the path to under the server ("servers"), a beam up to the server; on "scrambled" the server's display shows only flickering scramble ("what it sees"); on "company" an eye labelled "company", struck through on "not"; on "read" a red "can't read it" tag, and the block moves on toward your friend |
| s3 (STEP 3) | Step three: only your friend's phone can unlock it. And every single message gets a brand-new key. | Your friend's phone with a green key; on "unlock" the lock opens and the scramble turns back into a green "See you at 8?" ("unlocked"); on "every" four message chips pop in, each with a key of a different colour; on "brand-new" "new key, every message" |
| surprise | The surprise: you can check the lock yourself. Compare a 60-digit number, or scan a QR code, on both phones. If they match, no one is in the middle. Not even WhatsApp. | A big orange lock with "?"; on "check" two phones; on "Compare" 60 digits type in on both screens with an "=" between them ("60 digits (example)"); rows highlight one by one; on "scan" your screen switches to a QR-style grid and your friend's to a viewfinder with a scan line ("or a QR code"); on "match" green check badges, the grid appears in the viewfinder, green "=" and "match"; on "no one" a dashed figure in the middle is crossed out ("no one in the middle"); on "Not even" an orange "not even WhatsApp" pill |
| cta | Send this to your group chat. | A paper plane on "Send"; three locked chat bubbles stack up on "group" |

Cover: "HOW IT ACTUALLY WORKS #32" pill (orange), the question as headline, the two phones on the path, the server showing only scramble above the locked block, and the company's eye struck through.

## Facts and sources

All fetched 2026-12-17.

1. **"In some chats, not even the company that delivers them."** WhatsApp Blog, "End-to-end encryption", https://blog.whatsapp.com/end-to-end-encryption: "when you send a message, the only person who can read it is the person or group chat that you send that message to. No one can see inside that message. Not cybercriminals. Not hackers. Not oppressive regimes. Not even us." "Some chats" because WhatsApp excludes some chats (fact 7); the voice names no other app.
2. **A personal WhatsApp message gets locked on your phone, before it leaves.** WhatsApp, "WhatsApp Encryption Overview" (white paper, Version 10, updated October 30, 2026), https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf: "WhatsApp defines end-to-end encryption as communications that remain encrypted from a device controlled by the sender to one controlled by the recipient, where no third parties, not even WhatsApp or our parent company Meta, can access the content in between." WhatsApp Privacy page, https://www.whatsapp.com/privacy: "Personal messages, calls, photos and videos are secured with a lock with end-to-end encryption on WhatsApp".
3. **Only you and your friend hold the key.** WhatsApp Privacy page: "only the recipient and you have the special key needed to unlock and read them." White paper: "The WhatsApp server has no access to the client's private keys".
4. **It travels through WhatsApp's servers as scrambled data.** White paper: "Communication between WhatsApp clients and WhatsApp chat servers is layered within a separate encrypted channel"; group messages: "The sender transmits the single ciphertext message to the server, which does server-side fan-out to all group participants." "Scrambled data" is our plain word for ciphertext.
5. **The company says not even WhatsApp can read it.** WhatsApp Privacy page: "your personal messages, photos, calls and more stay between you and the people you choose, meaning not even WhatsApp can see them." White paper: "This end-to-end encryption protocol is designed to prevent third parties and WhatsApp from having plaintext access to messages or calls." The voice attributes it ("The company says").
6. **Every single message gets a brand-new key.** White paper: "The Message Key changes for each message transmitted, and is ephemeral, such that the Message Key used to encrypt a message cannot be reconstructed from the session state after a message has been transmitted or received."
7. **Scope: personal chats; some business chats are an exception (caption, YouTube text).** White paper: "WhatsApp does not consider communications with Meta services, or communications with businesses using Cloud API, to be end-to-end encrypted." and "when a business user uses the WhatsApp Business Platform Cloud API (as indicated via a system message), Meta will have access to their private keys."
8. **You can check the lock yourself: compare a 60-digit number, or scan a QR code, on both phones. If they match, no one is in the middle. Not even WhatsApp.** White paper, "Verifying Keys": "WhatsApp users additionally have the option to verify the keys of their devices and the devices of the users with which they are communicating in end-to-end encrypted chats, so that they are able to confirm that an unauthorized third party (or WhatsApp) has not initiated a man-in-the-middle attack. Verification can be done by scanning the QR code or by comparing the 60-digit number between two primary devices." and "When either device scans the other's QR code, the keys and the Cloud API companion flag are compared to ensure that what is in the QR code matches the Identity Key and the Cloud API companion flag as retrieved from the server."

## Not claimed

- Nothing about SMS, RCS, iMessage, Signal or "every app": the twist says "some chats", and every step names WhatsApp. Signal's support page returned a bot check and Apple's page was not used; neither is quoted.
- No claim about where the 60-digit number or QR code is found in the app (the menu path is not in the sources), and no claim about its exact on-screen layout: the 6 × 10 digits and the QR-style grid are made-up illustrations labelled "(example)" and are not scannable.
- No claim that messages are safe on an unlocked phone, in backups, or once they're on the other phone; no claim about metadata.
- No claim about forward secrecy beyond "a brand-new key for every message".
- No hacking or fear framing; the peeking eyes stand for the viewer's question, not for a threat.
- Phones, bubbles, server, keys and the chat bubbles in the CTA are our own drawings in the channel palette, not WhatsApp's design. No logos; the brand name appears as plain text only.

## Lessons

- Whisper writes "brand-new" as "brand new", so it shows up as unheard: a false alarm, like digits.
- `T.word(seg, "no")` would also match "not"/"number" if they came first: check the order of words in the segment before using a short prefix (here "no" comes before "Not").
- Labels between two phones need two short lines ("no one / in the middle"); one 32 px line was wider than the gap.
