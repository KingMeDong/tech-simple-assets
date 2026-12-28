# 043 · Can you trust the number on your screen when someone calls?

**Type:** evergreen (slot Sun 3 Jan 2027), backlog idea #44. **Rules = B** (B1 the number on *your* screen; B2 checks a belief almost everyone holds: the number shown is who's calling; B3 usable rule: hang up and call back using the number on the company's own website; B5 / D9 a shared worry, scam calls). **Structure arm = facts** (a chain of facts, no step labels; pills say LIKE EMAIL / SPOOFING / WHY / IN THE US / YOUR RULE).
**CTA (experiment 11, D8):** follow, "Follow for one of these every day." (1.7 s, after the payoff). The caption's CTA line is the same sentence.
**Length:** 42.1 s (narration 41.5 s, about 193 wpm including pauses, `LENGTH_SCALE` 1.05).
**Hook:** topic question as the first words and the on-screen title; partial twist at 3.1 s ("Not always. That number is just a label."). It says the number is only a label without saying who writes it or how to protect yourself.

## Beats

| Segment | Time | Voice | Visual |
|---|---|---|---|
| hook | 0.1–2.8 | Can you trust the number on your screen when someone calls? | A generic phone rings (orange rings); its screen shows "incoming call" and a fictional number (555) 555-0142 on a yellow label; "?" on "trust"; tag "the number" |
| twist | 3.1–5.4 | Not always. That number is just a label. | The number's label tilts like a sticker on "label"; tag "just a label" |
| f1 (LIKE EMAIL) | 5.8–13.4 | Many phone networks now run on internet technology. There, the caller's number works like the from line on an email. The sender fills it in. | A handset links to a globe ("internet technology"); two cards, an email and a call, each with a "From:" field; on "sender fills" both fields are typed in ("anyone@any.site", the 555 number); tag "the sender types it" |
| f2 (SPOOFING) | 13.8–21.1 | Faking it is called spoofing. The engineers who write the internet's standards say it has become common, and criminals can use it to pose as banks. | The number label peels off the phone and reveals a red eye mask, tag "spoofing"; label "internet standards engineers"; on "common" small masks appear around the phone; on "banks" the phone moves left and a generic bank building ("bank (example)") puts on the mask |
| f3 (WHY) | 21.5–25.3 | Verizon says scammers often spoof numbers just to get you to answer. | The phone rings again; the green answer button pulses on "answer", tag "answer?"; "Verizon says" under the headline |
| f4 (IN THE US) | 25.7–33.5 | In the US, Verizon now signs its mobile calls with an industry standard, which it says helps verify the call really comes from the number shown. | A caller's handset sends a yellow number packet along a line; on "signs" a green shield with a check stamps onto it; tag "STIR/SHAKEN" on "standard"; on "verify" your phone shows a green check, tag "checked"; "Verizon says" |
| pay (YOUR RULE) | 33.9–39.4 | So if a business calls, hang up, find its number on its own website, and call back yourself. | Left: the incoming call ("a business?") is declined (red handset); middle: a generic browser card with "Contact: (555) 555-0199", label "its own website"; right: a green call-back button with a return arrow, "you call back" |
| cta | 39.8–41.5 (+0.6 end card) | Follow for one of these every day. | A generic "+ Follow" button is pressed and turns into "Following"; seven day tiles with small handset icons fill in, "one a day" |

Cover: pill "HOW IT ACTUALLY WORKS #43" (orange), headline "Can you trust the number on your screen?", a ringing phone whose number label is half peeled off over a red mask.

## Facts and sources

Pages read on 2026-12-28 with curl and a text extraction; quotes copied exactly and re-checked with `grep -F`. Page titles checked.

1. **Many phone networks now run on internet technology** (f1). IETF RFC 7340, "Secure Telephone Identity Problem Statement and Requirements" (Informational, September 2014), https://www.rfc-editor.org/rfc/rfc7340.txt , abstract: "Over the past decade, Voice over IP (VoIP) systems based on SIP have replaced many traditional telephony deployments. Interworking VoIP systems with the traditional telephone network has reduced the overall level of calling party number and Caller ID assurances by granting attackers new and inexpensive tools to impersonate or obscure calling party numbers..."
2. **There, the caller's number works like the from line on an email; the sender fills it in** (f1). Same RFC, section 5: "From the inception of SIP, the From header field value has held an arbitrary user-supplied identity, much like the From header field value of an SMTP email message." ("arbitrary user-supplied" → "the sender fills it in"; "There" limits it to those internet-based systems.)
3. **Faking it is called spoofing; the engineers who write the internet's standards say it has become common** (f2). Same RFC, section 1: "For telephony, Caller ID spoofing has become common, with a small subset of entities either ignoring abuse of their services or willingly serving to enable fraud and other illegal behavior." (The IETF writes the internet's standards; RFC 7340 is an IETF document.)
4. **Criminals can use it to pose as banks** (f2). Same RFC, section 2: "Criminals may also use number spoofing to impersonate banks or bank customers to gain access to information or financial accounts."
5. **Verizon says scammers often spoof numbers just to get you to answer** (f3). Verizon, "How to Block Spam Calls & Robocalls", https://www.verizon.com/about/account-security/robocalls : "Scammers often spoof phone numbers to trick you into answering or responding." Attributed in the voice.
6. **In the US, Verizon signs its mobile calls with an industry standard that helps verify the call comes from the number shown** (f4). Same Verizon page: "We are signing mobile calls using the industry's STIR/SHAKEN standard, which helps verify that a call is in fact from the number displayed on the Caller ID and not spoofed." The page speaks of "the U S. consumer". The standard's name is only on screen ("STIR/SHAKEN"), because the voice said it as one unclear word in the first take.
7. **If a business calls: hang up, find its number on its own website, call back yourself** (pay). Same Verizon page: "If a business is calling you, you can hand up, find their contact number on their website, and call them back to check if the call is legitimate." ("hand up" is the page's typo for "hang up".)

**Not used (not bypassed):** the FCC "Caller ID Spoofing" guide and FCC call-authentication pages answered "Access Denied" (403); FTC consumer pages answered 404 for every URL, including the home page; CRTC and Ofcom served security-check pages; ACMA reset the connection. So the Reel rests on the IETF standards document and Verizon's own page, both attributed.

## QA

- Voice: the first take said "STIR SHAKEN" and Whisper heard "Stershaken"; the name moved to the screen only and f4 says "an industry standard". The final take: every word heard (no unheard words).
- No `T.word` warnings; `check.py` 16/16 PASS; video 3.5 MB; caption 89 words.
- Stills review: all tags and icons kept above the caption box (y ≤ ~1100); the masks around the phone moved to the sides so they don't cover it.
- Checklist item 24: about the number on "your" screen; the hook checks a common belief (the number = the caller); the answer gives a rule the viewer can use (hang up, call back on the company's own website number).
- Visuals: every phone, label, mask, bank, seal and browser card is our own drawing; no logos, no carrier branding, no copied iOS or Android call screen (the answer/decline buttons are plain circles). All numbers are fictional 555 numbers; "bank (example)" is generic.
- Absolutes checked (L6): "Not always", "can use it", "often", "helps verify", "which it says". No claim about how many calls are spoofed, no claim that every US carrier signs calls (only Verizon, attributed), no money advice beyond the call-back rule.
