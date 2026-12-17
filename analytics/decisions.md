# Decision log

Every production or content decision we take from the data, with the effect
we expect and how we will check it. Each batch starts by reviewing the open
decisions here (CLAUDE.md 6a: analyse first, then produce), and only then
adds new ones. Aggregated numbers only.

**How to use it:**
- A new decision gets a row: what changes, why, the expected effect as a
  metric with a direction, the Reels it applies to, the comparison group
  (ideally Reels published in the same period without the change) and when
  to check.
- At every batch, each open decision gets a dated result line with numbers
  and a verdict: **keep**, **adjust**, **reverse**, or **open** (too few
  Reels yet; 6 per group before a verdict, CLAUDE.md 7).
- The `Rules` and `Structure` columns in `publishing-log.md` mark which Reels
  were made under which decision, so `report.py` can compare the groups.

## Open

| ID | Date | Decision | Why | Expected effect (metric) | Applies to | Compared with | Check |
|---|---|---|---|---|---|---|---|
| D4 | 2026-12-05 | Topic rules B1–B4 (playbook): "your" test, check a belief, usable number or rule, topical first | 013, 017 and 021 (about the viewer, belief check, usable numbers) reached 1,058–1,267 with about 45–55% of the video watched; the 11 Reels before them had a median of 105 and 16% | New-rule Reels (`Rules` = B) beat the older Reels shown in the same weeks on 72 h reach and share of the video watched; first goal: median 72 h reach above 105 and watch share above 16% | Reels produced from the batch of Mon 2026-12-07 on | Older ready Reels published in between (015, 016, 012, 018, 019, 020; `Rules` = pre-B), alternating | First look at every batch from Thu 2026-12-10; verdict once each group has 6 Reels (report of Mon 2026-12-21 or the batch after) |
| D5 | 2026-12-05 | Experiment 10: chain of 3–4 surprising facts vs. three numbered steps | 017 and 013 had no step labels; 021 had steps and also broke out, so the signal is weak | Difference in share of the video watched and skip rate between the arms; no direction assumed | B Reels, alternating arms in slot order | The other arm | Verdict at 6 Reels per arm (late December) |
| D6 | 2026-12-07 | Profile before Reels for follows: the owner uploads the profile picture and pins 017, 021 and 013 to the top of the grid; no follow CTA in the Reels yet | About 3,600 non-followers saw the three breakouts and no one followed (2 → 2); a CTA change inside the Reels would blur D4 | At least 1 new follower per 1,000 non-follower reach (was 0 per 3,600), from `followers.csv` vs. account reach | All Reels from the day the profile is updated | The two weeks before (0 follows) | Report of Mon 2026-12-21; if still 0, test a follow reason inside the Reels as its own experiment after D4 |
| D7 | 2026-12-17 | Every slot that has a timely or seasonal hook gets one (B4 first): Christmas Eve, Christmas Day, New Year's Eve; evergreen B topics fill the rest | Reach above the first test pool so far came from timely topics (017, 021, 028: 859–1,277) or an everyday debate (013); evergreen B Reels hold viewers well (018 and 025: 30–35% watched, 34% skipped) but stay near 110 with almost no likes | Timely Reels reach at least 3× the evergreen median at 72 h; evergreen B stays above pre-B on watch share | Reels from the batch of 2026-12-17 on | Evergreen B Reels of the same weeks | Report of Mon 2026-12-21 (first look), verdict in the report of Mon 2027-01-04 |

## Closed

| ID | Date | Decision | Expected effect | Result | Verdict |
|---|---|---|---|---|---|
| D1 | 2026-11-24 | Piper at its natural pace (`LENGTH_SCALE` 1.05) instead of the slowed 1.38 | Lower skip rate than 002 (slowed: 73% skipped in the first 3 s) | 72 h skip rate of the natural-pace Reels 003–008: median 51% (n = 9) vs. 73% for 002 (n = 1). Topic and hook differ too, so it is a strong hint, not proof | **keep** |
| D3 | 2026-12-03 | Topical fast lane for Spotify Wrapped (017, then 021) | Higher reach than evergreen Reels | 017: 1,267 at 72 h (median before: 105); 021: 1,232 at 24 h | **keep** (now rule B4) |

## Result lines

- **2026-12-06:** D4 and D5 opened; no Reels under them yet.
- **2026-12-07 (report):** D4 open: no B Reel published yet (first: 022 on Tue 8 Dec). Hint in favour: 014 (older mechanism Reel, steps), published right after three breakouts, stayed at 107 reach and 20% watched at 15 h, so the account was not simply "warmed up". D5 open: no B Reels yet. D6 opened (profile before Reels for follows). Daily posting kept (review in CLAUDE.md §11).
- **2026-12-10 (batch check):** D4 open, first B Reel only. Same week, 15–89 h old: 022 (B, facts) 117 reach, 32% of the video watched, 41% skipped, 0 likes; the three older Reels 014, 015, 016 (pre-B, steps) 102–109 reach, 13–20% watched, 56–60% skipped. Retention moves the expected way, reach does not yet: 022 stayed in the first test pool. The three breakouts had 43–55% watched and about 2.7% likes, so 32% may not be enough to be widened. n = 1, no change. D5 open: 022 (facts) out, 023 (steps) goes live today. D6 open: followers still 2; whether the profile picture and the pinned Reels are in place is not confirmed (asked the owner).
- **2026-12-14 (batch check):** D4 open (B 4 Reels, pre-B 4 Reels in the same week; verdict at 6 each, report of 2026-12-21). Latest numbers, B: 022 117 reach / 32% watched / 41% skipped (72 h), 023 274 / 31% / 39% (72 h), 028 (topical) 859 / 43% / 39% (~65 h), 024 98 / 20% / 66% (15 h). Pre-B: 014 109 / 20% / 56%, 015 104 / 13% / 60%, 016 102 / 20% / 57%, 012 100 / 16% / 48% (40 h). Medians: B 196 reach, 31% watched, 40% skipped; pre-B 103, 18%, 57%. Direction as expected, but 024 shows the rules are no guarantee: its twist answered the whole question in the first 3 s ("On your device, mostly yes. On the network, no."), and two thirds swiped away. The breakouts gave only part of the answer first (017 "Not when you press play", 013 "On some screens, it barely makes a difference", 028 "Not at all…"), as playbook V5 already asks; this batch's briefs stress it. D5 open: facts 022, 024 (+ topical 028) vs steps 023. D6 open: followers still 2 after about 1,200 non-follower reach this week; profile picture and pinned Reels not confirmed by the owner.
- **2026-12-17 (batch check):** D4 open, verdict in the report of 2026-12-21 (6 B Reels with 72 h data by then, counting topical 028). New 72 h / latest numbers: 024 (B) 99 reach, 22% watched, 67% skipped; 012 (pre-B) 100, 16%, 48%; 018 (pre-B) 108, 30%, 34% (63 h); 025 (B) 116, 35%, 34% (39 h); 019 (pre-B) 94, 11%, 55% (15 h). Watching longer is no longer enough to be widened: 018 and 025 held viewers as well as 023 but got no likes and stayed in the first pool. The Reels that went far were timely (017, 021, 028) or an everyday debate (013) and drew likes (about 2.7% of reach for 017, 013, 021). Without the timely ones, B evergreen is only slightly ahead on reach (median about 116 vs. 104). New decision D7 (timely first). D5 open. D6 open: followers still 2.
