# Posting schedule

One Reel a day at **18:00 German time** (`CLAUDE.md` sections 1 and 6a).
Claude keeps this file current.

**Publishing rule (owner decision 2026-11-23, Workflow v1.2):** No per-Reel
approval is needed. A Reel is published on Instagram at its slot if its row
says `ready` (or `approved`) with the commit of the exact files that passed
every check. The files and captions published are always the ones at that
commit. The owner gets every preview and can veto with "Stopp <NNN>"; Claude
then sets the row to `hold`.

**YouTube is paused since 2026-12-05 (owner decision, `CLAUDE.md` v1.8):**
this schedule is Instagram only. The YouTube Shorts that went live up to
4 Dec are listed in `analytics/publishing-log.md`.

**Status values:** `planned` → `in production` → `ready` (or `approved`,
before v1.2) → `published`; or `hold` (failed a check or vetoed).

| Slot (German time) | Reel | Type | Status | Ready/approved (date, commit) |
|---|---|---|---|---|
| Sun 2026-11-22 19:09 | 001-airdrop | evergreen | published | 2026-11-22 (pilot) |
| Mon 2026-11-23 18:00 | 002-qr-code | evergreen | published 18:29 ([Reel](https://www.instagram.com/reel/DgF6up5AqZy/)) | 2026-11-22, 833a45a (published version; the later fix was not approved in time) |
| Tue 2026-11-24 18:00 | 003-tap-to-pay | evergreen (share) | published 18:55 ([Reel](https://www.instagram.com/reel/DgIijNImQZO/)) | 2026-11-24, 81fed83 |
| Wed 2026-11-25 18:00 | 004-wifi-kitchen | evergreen (share) | published 20:40 ([Reel](https://www.instagram.com/reel/DgLTT_sTOuw/); worker restart) | 2026-11-24, faabf1c (re-voiced at natural pace; content approved 2026-11-22) |
| Thu 2026-11-26 18:00 | 006-song-recognition | evergreen (share) | published 19:15 ([Reel](https://www.instagram.com/reel/DgNucHehPgn/); worker restart) | 2026-11-24, faabf1c (re-voiced at natural pace; content approved 2026-11-23) |
| Fri 2026-11-27 18:00 | 005-face-id | evergreen (search, T3: Fri–Sun) | published 19:58 ([Reel](https://www.instagram.com/reel/DgQYEehtbFt/); worker restart) | 2026-11-24, faabf1c (re-voiced at natural pace; content approved 2026-11-22) |
| Sat 2026-11-28 18:00 | 007-cold-battery | evergreen (search, seasonal) | published 21:49 ([Reel](https://www.instagram.com/reel/DgTJqSrBXv9/); worker restart) | 2026-11-24, b897f00 (re-voiced at natural pace; content approved 2026-11-23) |
| Sun 2026-11-29 18:00 | 011-flight-tracking | topical-seasonal (US Thanksgiving return travel) | published 18:53 ([Reel](https://www.instagram.com/reel/DgVaTbsOfqW/); worker restart) | 2026-11-26, e8cd92b |
| Mon 2026-11-30 18:00 | 009-package-tracking | topical-seasonal (Cyber Monday) | published 18:18 ([Reel](https://www.instagram.com/reel/DgX7BUPz48f/)) | 2026-11-24, b897f00 (re-voiced at natural pace; content approved 2026-11-23) |
| Tue 2026-12-01 18:00 | 010-login-codes | evergreen (share) | published 18:01 ([Reel](https://www.instagram.com/reel/Dgad8F3Bzr6/)) | 2026-11-24, b897f00 (re-voiced at natural pace; content approved 2026-11-23) |
| Wed 2026-12-02 18:00 | 008-noise-cancelling | evergreen (search) | published 18:01 ([Reel](https://www.instagram.com/reel/DgdCumXFq1I/)) | 2026-11-24, b897f00 (re-voiced at natural pace; content approved 2026-11-23) |
| Thu 2026-12-03 18:00 | 017-song-plays | topical (Spotify Wrapped 2026, launched 2 Dec; fast lane) | published 18:01 ([Reel](https://www.instagram.com/reel/DgfneBASFAi/)) | 2026-12-03, 99611f0 |
| Fri 2026-12-04 18:00 | 013-dark-mode | evergreen (search) | published 18:01 ([Reel](https://www.instagram.com/reel/DgiMNA4gl6w/)) | 2026-11-26, e8cd92b |
| Sat 2026-12-05 18:00 | 021-listening-age | topical (Spotify Wrapped follow-up to 017; fast lane) | ready | 2026-12-05, a14bef2 |
| Sun 2026-12-06 18:00 | 014-undo | evergreen (share; owner's idea) | ready | 2026-11-30, 8250809 |
| Mon 2026-12-07 18:00 | 015-wireless-charging | evergreen (search) | ready | 2026-11-30, 8250809 |
| Tue 2026-12-08 18:00 | 016-indoor-location | evergreen (share) | ready | 2026-11-30, 8250809 |
| Wed 2026-12-09 18:00 | 012-bluetooth-trackers | evergreen (share) | ready | 2026-11-26, e8cd92b |
| Thu 2026-12-10 18:00 | 018-portrait-mode | evergreen (share; seamless loop ending) | ready | 2026-12-03, d91ead1 |
| Fri 2026-12-11 18:00 | 019-touchscreen-gloves | evergreen-seasonal (share; open-question ending) | ready | 2026-12-03, d91ead1 |
| Sat 2026-12-12 18:00 | 020-fast-charging | evergreen (search; save ending) | ready | 2026-12-03, d91ead1 |

**Production batches:** Mon and Thu (scheduled task 09:13). Extra batch
003–005 produced on 2026-11-22 for the switch to daily posting. Next batch:
006–008 started on 2026-11-22 (owner asked to fill Thu/Sat/Sun now).
Batch Mon 2026-11-23: 009–010 (only 2: main had room for two more videos;
pushed after 002's video leaves main at 18:00). Next batch: Thu 2026-11-26.
Batch Thu 2026-12-03: 018–020 (three fit under the 45 MB limit: 42.4 MB with
017–020 and 012–016 on main), plus topical 017 the same morning. Next batch:
Mon 2026-12-07.
