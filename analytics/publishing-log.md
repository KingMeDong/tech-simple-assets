# Publishing log

One row per published Reel. Variables are logged for experiments (workflow section 7).
Metrics live in `analytics/metrics.md` (72 h and 7 d pulls).

| # | Reel | Published (German time) | Media ID | Link | Length | Weekday / slot | Hook type | CTA type | Topic | Music | Followers at publish | Rules | Structure |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 001-airdrop | 2026-11-22 19:09 | 18417265588087409 | https://www.instagram.com/reel/DgDaiiVjWiE/ | 42 s | Sun / 19:09 (test, off-slot) | statement + question | send | AirDrop / phone features | none | 0 (new account) | pre-B | steps |
| 2 | 002-qr-code | 2026-11-23 18:29 | 18133230598833143 | https://www.instagram.com/reel/DgF6up5AqZy/ | 48 s | Mon / 18:00 slot (live 18:29: worker restart + Windsor timeout, see note) | question + twist | loop (video) + question (caption) | QR codes / everyday tech | none | 2 | pre-B | steps |
| 3 | 003-tap-to-pay | 2026-11-24 18:55 | 18419843842084295 | https://www.instagram.com/reel/DgIijNImQZO/ | 42.5 s | Tue / 18:00 slot (live 18:55: worker restart after the wait) | question + twist | send | contactless payments / NFC | none | 2 | pre-B | steps |
| 4 | 004-wifi-kitchen | 2026-11-25 20:40 | 18431091115157765 | https://www.instagram.com/reel/DgLTT_sTOuw/ | 41.4 s | Wed / 18:00 slot (live 20:40: worker restart during the wait) | question + twist | save | Wi-Fi / microwave interference | none | 2 | pre-B | steps |
| 5 | 006-song-recognition | 2026-11-26 19:15 | 18124508642084429 | https://www.instagram.com/reel/DgNucHehPgn/ | 38.5 s | Thu / 18:00 slot (live 19:15: worker restart right after the 3-min wait) | question + twist | send | song recognition / audio fingerprints | none | 2 | pre-B | steps |
| 6 | 005-face-id | 2026-11-27 19:58 | 18131108464859257 | https://www.instagram.com/reel/DgQYEehtbFt/ | 42.0 s | Fri / 18:00 slot (live 19:58: worker restarted right after the URL check, before the publish call) | question + twist | question | Face ID / infrared depth sensing | none | 2 | pre-B | steps |
| 7 | 007-cold-battery | 2026-11-28 21:49 | 18050868683684341 | https://www.instagram.com/reel/DgTJqSrBXv9/ | 39.6 s | Sat / 18:00 slot (live 21:49: worker restarted right after the URL check) | question + twist | save | phone battery in the cold | none | 2 | pre-B | steps |
| 8 | 011-flight-tracking | 2026-11-29 18:53 | 18118261706597369 | https://www.instagram.com/reel/DgVaTbsOfqW/ | 36.9 s | Sun / 18:00 slot (live 18:53: worker restart right after the URL check) | question + twist | save | flight tracking / ADS-B (Thanksgiving return travel) | none | 2 | pre-B | steps |
| 9 | 009-package-tracking | 2026-11-30 18:18 | 18004659261042231 | https://www.instagram.com/reel/DgX7BUPz48f/ | 40.8 s | Mon / 18:00 slot (Cyber Monday; live 18:18, first run with the allow rule) | question + twist | question | package tracking / barcode scans | none | 2 | pre-B | steps |
| 10 | 010-login-codes | 2026-12-01 18:01 | 17969576144978950 | https://www.instagram.com/reel/Dgad8F3Bzr6/ | 42.5 s | Tue / 18:00 slot (on time; publish call timed out after 60 s, Reel appeared at 18:01, no retry) | question + twist | send | login codes / TOTP | none | 2 | pre-B | steps |
| 11 | 008-noise-cancelling | 2026-12-02 18:01 | 18104961119073648 | https://www.instagram.com/reel/DgdCumXFq1I/ | 42.1 s | Wed / 18:00 slot (on time; call timed out after 60 s, Reel appeared at 18:01, no retry) | question + twist | loop (video) + send (caption) | noise cancelling / anti-noise | none | 2 | pre-B | steps |
| 12 | 017-song-plays | 2026-12-03 18:01 | 18101444558412461 | https://www.instagram.com/reel/DgfneBASFAi/ | 37.2 s | Thu / 18:00 slot (on time; call returned at once, no timeout) | question + twist | send | Spotify Wrapped play counting (topical fast lane) | none | 2 | pre-B | facts |
| 13 | 013-dark-mode | 2026-12-04 18:01 | 17987915726898915 | https://www.instagram.com/reel/DgiMNA4gl6w/ | 41.1 s | Fri / 18:00 slot (on time; call timed out after 60 s, media list showed the Reel at 18:00:57, no retry) | question + twist | question | dark mode / OLED vs LCD | none | 2 | pre-B | facts |
| 14 | 021-listening-age | 2026-12-05 18:00 | 18188853787452389 | https://www.instagram.com/reel/Dgkw-UnKgvC/ | 39.5 s | Sat / 18:00 slot (on time; call returned at once, no timeout) | question + twist | send | Spotify Wrapped Listening Age (topical fast lane, follow-up to 017) | none | 2 | pre-B | steps |
| 15 | 014-undo | 2026-12-06 18:00 | 17944460562402884 | https://www.instagram.com/reel/DgnVxjpIKGE/ | 36.5 s | Sun / 18:00 slot (on time; call returned at once, no timeout) | question + twist | send | Ctrl+Z / undo stack (owner's idea) | none | 2 | pre-B | steps |
| 16 | 015-wireless-charging | 2026-12-07 18:00 | 18117126659201133 | https://www.instagram.com/reel/Dgp6j0AhcLs/ | 44.0 s | Mon / 18:00 slot (on time; call timed out after 60 s, media list showed the Reel at 18:00:42, no retry) | question + twist | send | wireless charging / induction coils | none | 2 | pre-B | steps |
| 17 | 022-tv-remote | 2026-12-08 18:00 | 18108429845019427 | https://www.instagram.com/reel/DgsfZ-NhhFk/ | 36.8 s | Tue / 18:00 slot (on time; call timed out after 60 s, media list showed the Reel at 18:00:42 on the third check, no retry) | question + twist | question | TV remote infrared on a phone camera (first B Reel) | none | 2 | B | facts |
| 18 | 016-indoor-location | 2026-12-09 18:00 | 17921140392262356 | https://www.instagram.com/reel/DgvENMiNoPh/ | 42.3 s | Wed / 18:00 slot (on time; call timed out after 60 s, media_count 17 → 18 and the media list showed the Reel at 18:00:56, no retry) | question + twist | save | indoor location / GPS, Wi-Fi and cell positioning | none | 2 | pre-B | steps |
| 19 | 023-black-screenshot | 2026-12-10 18:00 | 18021132998978597 | https://www.instagram.com/reel/Dgxo8mhtx37/ | 36.0 s | Thu / 18:00 slot (on time; call returned at once, no timeout) | question + twist | send | black screenshots / Android FLAG_SECURE | none | 2 | B | steps |
| 20 | 028-year-in-search | 2026-12-11 18:01 | 17970629943238751 | https://www.instagram.com/reel/Dg0N1B9NX3T/ | 37.5 s | Fri / 18:00 slot (call timed out after 60 s; Reel went live at 18:01:27 and showed in the media list at 18:02:52, no retry) | question + twist | send | Google Year in Search 2026 method (topical fast lane) | none | 2 | B | facts |

**Note 2026-11-23:** The publish call for 002 timed out after 60 s while Instagram was still processing the video. A fresh `get_data` 2 minutes later showed the Reel live (17:29:38 UTC), so no retry was made. Published version: approved commit 833a45a.

## YouTube Shorts

| Reel | Published (German time) | Video ID | Link | Uploaded by | Note |
|---|---|---|---|---|---|
| 001-airdrop | 2026-11-23 22:30 | XS9UBGAi0AE | https://www.youtube.com/shorts/XS9UBGAi0AE | owner, by hand | Title "How does AirDrop work with no Internet" (owner adjusted it after upload); Windsor `upload_video` was rate-limited 3 times (support ref 54691726) |
| 002-qr-code | 2026-11-23 22:39 | TqQAoaGj_9o | https://www.youtube.com/shorts/TqQAoaGj_9o | owner, by hand | Title from youtube.txt |
| 003-tap-to-pay | 2026-11-24 19:54 | ozwbZ8jS9Tw | https://www.youtube.com/shorts/ozwbZ8jS9Tw | owner, by hand | Zapier `upload_video` returned 429 Too Many Requests (18:56); no retry |
| 004-wifi-kitchen | 2026-11-25 18:00 | jHvOvqq6DBU | https://www.youtube.com/shorts/jHvOvqq6DBU | owner, scheduled | First scheduled Short, live on time; Instagram followed at 20:40 (worker restart) |
| 006-song-recognition | 2026-11-26 18:00 | sQO_0xV1_KM | https://www.youtube.com/shorts/sQO_0xV1_KM | owner, scheduled | Live on time; Instagram followed at 19:15 (worker restart) |
| 005-face-id | 2026-11-27 18:00 | FcJxdHTYgX8 | https://www.youtube.com/shorts/FcJxdHTYgX8 | owner, scheduled | Live on time; Instagram followed at 19:58 (worker restart) |
| 007-cold-battery | 2026-11-28 18:00 | QkpHe9ixTRM | https://www.youtube.com/shorts/QkpHe9ixTRM | owner, scheduled | Live on time; Instagram followed at 21:49 (worker restart) |
| 011-flight-tracking | 2026-11-29 18:00 | fedikT97hWk | https://www.youtube.com/shorts/fedikT97hWk | owner, scheduled | Live on time; Instagram followed at 18:53 (worker restart) |
| 009-package-tracking | 2026-11-30 18:00 | sFs6Wxvsso0 | https://www.youtube.com/shorts/sFs6Wxvsso0 | owner, scheduled | Live on time; Instagram 18:18 |
| 010-login-codes | 2026-12-02 18:00 | anU5H7epdw8 | https://www.youtube.com/shorts/anU5H7epdw8 | owner, scheduled | Went live one day after its Instagram slot (scheduled for 2 Dec instead of 1 Dec) |
| 008-noise-cancelling | 2026-12-03 18:00 | Js_zOwdWr9k | https://www.youtube.com/shorts/Js_zOwdWr9k | owner, scheduled | Went live one day after its Instagram slot (2 Dec); the owner's schedule is still shifted by one day. 017 (Spotify Wrapped) was not live on YouTube at 18:02 |
| 012-bluetooth-trackers | 2026-12-04 18:00 | Fgat2n6Obbg | https://www.youtube.com/shorts/Fgat2n6Obbg | owner, scheduled | Live on 4 Dec (the owner's YouTube schedule runs one day behind; Instagram has 012 on Tue 8 Dec). 013 not live on YouTube at 18:02; 017 still not on YouTube |
