# tech.simple.explained — Workflow

**Version:** v1.9 · **Last updated:** 2026-12-05

This file is the single source of truth for how we run the channel. Every
Claude and Echo session reads it first and follows it. The owner has delegated content
and workflow decisions to Claude (2026-11-22). Claude keeps this file current
and logs every change in the changelog at the bottom. **Since 2026-11-23 the
owner has also delegated publishing:** Claude publishes finished Instagram Reels at the
agreed slots without per-Reel approval. Echo is the designated YouTube
publisher, with the transition and activation described in section 4. The owner keeps a veto (hard rule 1).
**Division of work (owner decision 2026-12-05):** Claude makes the Reels and
publishes them on Instagram. YouTube is entirely Echo's job; Claude does no
YouTube uploads, checks, plan pages or logging.

**PAUSED (owner decision 2027-01-02):** the project is paused. The three
scheduled tasks (daily publish, morning radar, Mon/Thu batches) are disabled,
and every upcoming slot in `docs/schedule.md` is on `hold`. Nothing is
published on Instagram until the owner restarts the project. Echo: the
holds apply to YouTube too.

Detailed rules, evidence and the pre-publish checklist live in
[`docs/playbook.md`](docs/playbook.md). This file states the decisions; the
playbook explains them.

---

## 1. Project

- **Channels:**
  - Instagram @tech.simple.explained (Professional account, ID `17841480548146890`).
  - YouTube Shorts "tech.simple.explained" (Brand Account channel, ID
    `UCSsTlgx8fGEp-GPJWu8X6CA`, set up 2026-11-23, phone-verified). It gets
    the same checked video as Instagram at approximately the same time, with
    18:00 Europe/Berlin as the shared target (section 4).
- **Concept:** Everyday technology explained simply and excitingly
  (e.g. "How does AirDrop work?").
- **Angle (since 2026-12-05, from our first breakouts):** topics about the
  viewer's own phone, habits and results ("your …"), ideally a check of
  something they believe, answered with a number or rule they can use;
  topical moments first (playbook B1–B4).
- **Goal:** As much reach and engagement as possible (views, likes, shares,
  saves, follows). Decisions are data-driven: research plus our own
  analytics. We never post blind.
- **Audience:** The English-speaking world.
- **Language:** All content in English (voiceover, on-screen text, captions,
  hashtags). Repo documents in English. Chat between owner and Claude in German.
- **Format:** Short vertical videos (Reels) with animated graphics, an AI
  voiceover and burned-in captions. Default length 35–60 s, up to 90 s if the
  topic needs it, never 3 minutes or more.
- **Opening (owner's preference, default from Reel #2):** The first spoken
  words are the topic question, and the on-screen title shows the same
  question, e.g. "How does AirDrop work?". A curiosity twist follows
  immediately (e.g. "…with no internet at all?").
- **Cadence (owner decision 2026-11-22):** One Reel **every day** at **18:00
  German time** (12:00 US Eastern, 17:00 UK), weekends included. Never skip a
  slot, never double-post. Production rhythm, queue and the topical fast lane
  are in section 6a.

## 2. Roles

- **Owner:**
  - Gets a preview of every Reel for information and can veto it ("Stopp
    <NNN>") until it goes live. No approval is needed (since 2026-11-23).
  - Can overrule any decision at any time.
  - Does the tasks that only work in the Instagram app (section 8).
- **Claude:** Decides topics, scripts, style and workflow. Does research,
  production, captions, Instagram publishing at the agreed slots, analytics
  and reports. Owns the shared schedule, ready commits and quality gate.
  Writes each Reel's `youtube.txt` as part of production, but does no other
  YouTube work (owner decision 2026-12-05).
- **Echo:** Owns YouTube: Studio browser uploads, matching metadata, native
  scheduling, verification and the YouTube links in the schedule and log.
  Does not change topics, production, Instagram publishing or slot order independently.

## 3. Hard rules

1. **Publish only what passed every check, and respect the owner's veto.**
   Owner decision 2026-11-23: Claude publishes Instagram at the agreed slots without
   per-Reel approval. A Reel goes live only if the full pre-publish checklist,
   the primary-source fact check and every automated check passed. Otherwise
   Claude holds it and tells the owner. The owner still gets every preview and
   can stop any Reel ("Stopp <NNN>"). Instagram has no draft mode and Claude
   cannot delete posts, so the quality gate replaces the approval.
2. **Claude cannot delete posts.** `delete_media` requires a Facebook-connected
   account; ours uses Instagram login. The owner deletes manually in the app if
   needed. Therefore quality checks before publishing must be thorough.
3. **Facts must be correct.** Verify every claim against a primary source.
   Simplify, but never state something false.
4. **This repo is public.** Never commit secrets, API keys, personal data or
   commenters' usernames. Aggregated statistics are fine.
5. **Only original or properly licensed assets.** No third-party clips,
   screenshots, product footage, watermarks or copyrighted music.
6. **Disclose the AI voice on every Reel.**
   - Caption line: "Voice: AI text-to-speech. Script written and fact-checked by a human."
   - Bio line: "AI narration, human-written scripts."
7. **Every Reel passes the pre-publish checklist** in `docs/playbook.md` before
   it is marked `ready` and published.

## 4. Tools and infrastructure

- **Instagram access:** Windsor.ai MCP connector "Windsor.ai for Social Media"
  (Trial plan, Instagram login).
  - Publish: `create_video_post` (Reels).
    - Always set `share_to_feed=true` and a designed `cover_url`.
    - No `trial_params` until eligible (see section 7).
  - Comments: create, reply, hide, unhide, delete.
  - Read: `get_data` — always look up field IDs with `get_fields` first.
  - **Publish timeouts:** `create_video_post` can time out after 60 s while
    Instagram is still processing the video (seen on 2026-11-23). Never retry
    blindly: wait about 2 minutes, then check `media_count` and the media list
    with `get_data` (look at `data_fetched_at`), and retry only if the Reel is
    really missing.
  - **No permission prompt:** the owner set the Windsor connector's tools to
    "Always allow" at claude.ai/customize/connectors (2026-11-30); that is
    the setting that removes the tap. `.claude/settings.json` also allows
    `execute_action`, `get_data` and `get_fields` (2026-11-29), but alone it
    did not stop the prompt. Write actions are used only for publishing
    Reels. If a prompt ever comes back, check the connector setting first.
  - Not available on our setup: deleting posts, Instagram's music library,
    collaborators on video posts, alt text on Reels, setting the AI label
    (the owner sets it in the app after publishing, section 8).
- **YouTube access (owner decision 2026-12-04): Echo uses YouTube Studio**
  in its cloud browser. The owner signs into Google personally. Echo uses the
  authenticated session, not the owner's password; session expiry or security
  checks must be reported rather than bypassed. No account credentials,
  session cookies, private video links or recovery data belong in this repo.
  - **Transition:** A private upload of Reel 014 at its ready commit was
    successfully tested on 2026-12-04. Studio recognized it as a 37-second
    Short, finished processing and reported no copyright issues. It remains
    private. The existing scheduled Short and the shared plan do not agree;
    resolve the collision before any public scheduling for that slot.
    The owner activated Echo's daily 17:35 Europe/Berlin job on 2026-12-04;
    it handles only the current day's video, never a batch of future slots.
  - **Single source of truth:** `docs/schedule.md` is shared by both platforms.
    Claude owns the planned slot and ready commit; Echo reads the latest
    revision before each scheduling decision. Use the exact checked media
    and `youtube.txt` from that commit, not the latest file on main.
    The target is one matching video per day at 18:00 Europe/Berlin on both
    platforms. Never schedule a different video or double-post to catch up.
  - **Upload ahead:** Download the pinned video from GitHub/jsDelivr, verify
    the expected file and metadata, then upload privately in Studio. First
    compare the live Studio list (including private, draft and scheduled
    Shorts) with the current schedule and the publishing log; reuse an
    existing matching upload where appropriate. Check that the intended
    channel is selected, the title/description match, the file is processed
    as a Short, and all checks pass. Only after activation and a matching,
    uncontested ready/approved slot, use YouTube's native schedule for 18:00
    Europe/Berlin. Check the exact resulting date, time and visibility.
  - **Reconciliation:** Before each slot and after any schedule change or
    owner veto, re-read the plan and compare against Studio. Hold when status
    is not ready/approved, the commit is missing, there is an existing
    conflicting scheduled/public Short, or the plan is unclear. Do not
    delete or modify unrelated videos. Resolve conflicts with the owner;
    move an existing planned upload only when the agreed new slot is clear,
    and return a vetoed unpublished upload to private. Preserve the owner's
    veto up to publication; if a scheduled upload cannot be stopped, notify
    immediately. Never blindly retry an uncertain upload.
  - **Verification:** After the slot, compare actual Instagram and YouTube
    publication, matching Reel ID/title and approximate time; record actual
    platform links, timestamps and discrepancies in the schedule/log. A
    public feed check alone cannot establish absence of an existing private
    or scheduled upload. If one platform fails, report the discrepancy rather
    than publishing a different Reel. Never claim success on an unverified
    upload, schedule or publication.
  - **YouTube-Plan page:** retired 2026-12-05 (Claude does no YouTube work).
    For the manual fallback, the owner uses the ready commit's `youtube.txt`
    (title, description and pinned video link).
  - **Title:** topic question, max 100 characters. **Description:** exact
    checked YouTube text, including sources and AI-voice disclosure.
  - **Altered or synthetic content:** evaluate the actual Studio disclosure
    questions for the specific video; the existing animated, non-realistic
    explainer format with generic AI narration uses No for the listed
    realistic-alteration categories, while the description discloses AI
    narration. Do not assume that future content qualifies automatically.
  - **Audience:** not made for kids. **Category:** Science & Technology.
  - **Fallback:** manual owner scheduling if the browser session expires or
    upload or checks fail. Windsor and Zapier YouTube uploads stay disabled;
    previous attempts returned rate-limit errors. A direct YouTube Data API
    is a potential future alternative, not configured.
  - **Reading YouTube data:** Windsor's existing read connector can continue
    to report views; its data may lag 24–48 h. Do not alter analytics or
    Instagram automation as part of the YouTube handover.
- **Media hosting:** This repo, branch `main`. Instagram only accepts public URLs.
  - **Publish URLs use jsDelivr, pinned to the commit SHA:**
    `https://cdn.jsdelivr.net/gh/KingMeDong/tech-simple-assets@<commit-sha>/reels/<NNN>-<slug>/video.mp4`
    (same pattern for `cover.jpg`). jsDelivr serves the correct content types
    (`video/mp4`, `image/jpeg`).
  - raw.githubusercontent.com serves MP4 as `application/octet-stream`, so it
    is only a fallback (`https://raw.githubusercontent.com/KingMeDong/tech-simple-assets/main/<path>`).
  - Before publishing, verify each URL returns HTTP 200, the right content
    type and the same byte size as the local file.
  - jsDelivr does not serve GitHub repos larger than 50 MB. Videos are
    encoded at CRF 25 (about 5 MB per 50 s), `check.py` fails if all files on
    `main` exceed 45 MB, and **a Reel's `video.mp4` is deleted from `main` once
    Instagram has published it** (git history keeps it).
- **Git:** The owner has given standing permission to push to `main`.
- **Voice:** Piper TTS (free, runs locally), voice **`en_US-ryan-high`** at
  its natural pace: `LENGTH_SCALE` **1.05**, about 180 words per minute
  including pauses (owner decision 2026-11-23 after a listening test; the
  slower 1.38 setting sounded drawn-out). Don't slow the voice down to hit a
  words-per-minute target; shorten the script instead.
  - Install with `pip install piper-tts`.
  - Voice files come from Hugging Face `rhasspy/piper-voices`
    (`en/en_US/ryan/high/`). They are not stored in the repo because of their size.
- **Video pipeline:** `tools/reel/`.
  - Piper voice, Whisper word timing and pronunciation QA.
  - HTML/SVG scenes rendered frame by frame in headless Chromium, ffmpeg encode.
  - Spec check: `tools/reel/check.py`.
  - Usage is in `tools/reel/README.md`. On a fresh machine run `bash tools/reel/setup.sh` first.
- **Fonts:** Inter (`tools/fonts/`, SIL Open Font License).

## 5. Instagram technical specs

- **Reels:** MP4, H.264 (yuv420p), AAC 48 kHz.
  - Size: native 1080×1920, 30 fps, no borders.
  - File size: keep under 20 MB (jsDelivr per-file limit; at CRF 25 a 50 s Reel is about 5 MB).
  - Safe zone: keep all text and focal visuals inside x 65–1015 px and
    y 270–1250 px.
- **Cover:** JPEG 1080×1920, max 8 MB. The profile grid crops it to 3:4.
- **Caption:** 30–90 words, max 2,200 characters. Use 3 hashtags; never more
  than 5 (Instagram's cap).
- **Music:** The API cannot add music from Instagram's library. Any music must
  be royalty-free and baked into the video file. It is optional.

## 6. Per-post workflow

1. **Topic and script (Claude):** Pick the topic from `docs/topic-backlog.md`,
   based on the playbook (topic rules B1–B4) and analytics. Write the script
   and verify every fact against primary sources. Structure follows the
   Reel's arm in playbook experiment 10 (steps or fact chain).
2. **Production (Claude):** Visuals, voiceover, captions, cover, render.
3. **Quality check (Claude):** Run the playbook's pre-publish checklist and the
   automated spec check.
4. **Upload (Claude):** Push the video and cover to `main` and verify the
   public URLs. Files sitting in the repo are not published yet.
5. **Preview (owner, optional):** Claude sends the video, cover, caption and
   planned slot for information. No answer is needed. The owner can ask for
   changes or veto with "Stopp <NNN>" until the Reel goes live. Echo prepares
   the Shorts in YouTube Studio from the shared schedule (section 4).
6. **Publish (Claude: Instagram; Echo: YouTube after activation):**
   - Publish via Windsor at the planned slot, using the jsDelivr URLs, and
     record the `media_id` in the publishing log. Then delete `video.mp4`
     from `main`.
   - YouTube: Echo checks the shared plan, uploads ahead and schedules the
     identical Short for the same slot (section 4). Claude and Echo verify
     actual publication and record the link without racing each other.
   - Claude does not check or log YouTube; every Reel still ships with a
     `youtube.txt` for Echo.
7. **Track (Claude):** Pull metrics after 72 h and after 7 days.

## 6a. Production rhythm, queue and topical fast lane

- **Batch production:** Claude produces Reels in two batches a week, on
  **Monday and Thursday** (3–4 Reels each), and sends each batch to the owner
  in one go as a preview (no approval needed; veto possible).
  - **Analyse first, then produce (owner, 2026-12-06):** every batch starts
    with the newest data (the two-weekly report on report Mondays, otherwise
    a check of the 72 h results since the last batch). It first reviews the
    effect of the previous decisions (`analytics/decisions.md`: did each one
    move its metric against its comparison group? keep, adjust, reverse or
    still open), then makes new decisions, each logged with its expected
    effect and check date. The decisions go into the playbook and the
    backlog first; only then are this batch's topics picked and produced.
    Topics listed in the backlog in advance are provisional.
- **Queue:** At least **3 ready Reels** at all times; target 5–7
  (about a week). If it drops below 3, Claude produces an extra batch at once.
  `main` holds at most about 8 unpublished videos (45 MB limit), so a batch
  only adds as many videos as fit; the rest wait until published videos
  leave `main`.
- **Schedule:** `docs/schedule.md` lists every slot, its Reel and its status.
  Claude marks a Reel `ready` (with the commit) once it passed all checks and
  its URLs are verified. Only `ready` or `approved` Reels are published, never
  one marked `hold` or vetoed by the owner.
- **Topical fast lane:** Current events that fit the channel jump the queue.
  - **Radar:** Claude checks the news every morning.
  - **A topic fits when** many people are using or hearing about the tech
    right now (a feature launch or update, a big outage, a viral tech moment,
    a seasonal habit), the "how does it work?" question has a clear answer,
    and the facts are confirmed by primary sources (official announcements,
    status pages, documentation).
  - **Never:** rumours or leaks, speculation about causes, politics, health
    effects, money advice, tragedies, brand bashing. No third-party footage or
    logos (hard rule 5).
  - **Fast path:** produce the same day, send the owner a preview, publish in
    the next 18:00 slot (the owner can veto until then). The topical Reel takes
    that slot and the queue moves back one day. If it isn't ready by 17:30, it
    moves to the next day, or is dropped once the moment has passed. Aim to be
    live within 48 h of the event.
  - All hard rules and the full pre-publish checklist still apply.
- **Scheduled tasks** (set up 2026-11-22 with the owner's go; they fire into
  the main Claude session, times in German time):
  - **Daily Reel publish, 17:59** (17:31 until 2026-11-25, then 17:56):
    checks the URLs and publishes **at once, without waiting and without
    ending the turn first**, today's
    Reel on Instagram if `docs/schedule.md` marks it `ready` or `approved` and
    the owner hasn't vetoed it. Then it updates the log,
    pulls due 72 h / 7 d metrics and checks the queue.
  - **Morning tech news radar, 07:47:** topical fast lane.
  - **Reel batch production, Mon + Thu 09:13.**

## 7. Analytics

- **Main KPI:** shares ÷ reach. This is our proxy for "sends", which Instagram
  weighs most for non-followers.
- **Also tracked:** like rate, average watch time, skip rate (hook quality),
  engagement rate, save rate, views ÷ reach (replays), follower change between
  publishes.
- **Benchmarks:** Judge every Reel against our own rolling median, not against
  vendor benchmarks.
- **Logging:** Each Reel's variables are logged: hook type, length, slot,
  weekday, CTA type, topic, music.
- **Experiments:** Change one variable at a time, with at least 6 Reels per
  variant, in alternating order. The experiment list is in the playbook.
- **Decision log:** `analytics/decisions.md` lists every data-driven
  decision with its expected effect, comparison group and check date, and
  the result at each review. The publishing log's `Rules` and `Structure`
  columns mark which Reels were made under which decision.
- **Reports:** A report every 2 weeks (every second Monday in the batch run,
  first on 2026-12-07). Reliable patterns need roughly 20–30 Reels.
- **How and when** (details in `analytics/README.md`): a follower snapshot
  every day, a 72 h pull 3 days and a 7 d pull 7 days after each Reel, all in
  the daily publish run. Raw data goes to `analytics/metrics.csv` and
  `followers.csv`; `analytics/report.py` computes the KPIs against our median.
  The 72 h result is part of the daily status message.
- **First signal (2026-11-24, only n = 2):** Reel 001 (natural voice) had a
  46% skip rate and 9.9 s average watch time; Reel 002 (slowed voice) had 78%
  and 4.8 s. That's why every queued Reel was re-voiced at the natural pace.
  Treat it as a hint until the 2026-12-07 report.
- **YouTube metrics:** not part of Claude's daily pull (YouTube is Echo's
  area since 2026-12-05).
- **Trial Reels:** Not used until we have followers. At 200 followers, try one
  trial publish; if it is refused, retry at 1,000.

## 8. Owner tasks (in the Instagram app or outside our tools)

- **Comments:** The owner answers comments personally (decision 2026-11-22).
  Claude doesn't reply to comments.
- **Windsor plan:** The owner handles the trial and any paid plan. Since
  22 Dec 2026 the account is on Windsor's free plan with two connected
  accounts, so all reads are paused; publishing still works (checked through
  Windsor's action history). Owner decision 2026-12-29: keep it as is.
- **Insights screenshots (since 2026-12-29, decision D12):** before each
  Monday and Thursday batch, send one screenshot per Reel published since
  the last batch from the app's insights (views, skipped, average watch time,
  likes, shares). Claude logs them in `analytics/metrics.csv` (label `app`);
  without them no decision can be checked.
- **Profile picture and banner, once (open, new design 2026-11-29):** Upload
  `brand/avatar.png` on Instagram (Edit profile → Change picture) and in
  YouTube Studio → Customization → Branding, plus `brand/youtube-banner.png`
  as the YouTube banner. Claude can't upload images through the APIs.
- **Pin the best Reels (open, 2026-12-07, decision D6):** pin 017, 021 and
  013 to the top of the profile grid in the app, so viewers who open the
  profile see our best work first. Re-pin when a newer Reel beats them.
- **Once (done 2026-11-22):** Name field "Tech Simple Explained · How tech
  works" and bio with the AI-narration line, both verified via the API.
- **YouTube fallback only:** If Echo cannot complete the scheduled upload,
  the owner can schedule it manually from the ready commit's `youtube.txt`. Notify Echo
  to prevent duplication; re-authenticate the cloud browser if required.
- **After every publish (about 30 s):** Add Meta's in-app "AI info" label to
  the new Reel (playbook A2). Verified on Reel #1: the label can be added to
  Reels published through the API. Claude's daily status message reminds the
  owner.
- **Weekly (about 5 min):**
  - Check Account Status to confirm the account is still eligible for
    recommendations.
  - Screenshot the retention curves of the best and the worst Reel of the week
    and send them to Claude.

## 9. Setup roadmap

1. [x] Workflow v0 written (this file).
2. [x] **Research:** Output is `docs/playbook.md` (source notes in
   `docs/research_notes/`). Its decisions are merged into this file (v0.1).
3. [x] **Production pipeline:**
   - Video template (animated graphics, Ryan voice, synced captions, cover)
   - Automated spec check
   - Reproducible environment setup
4. [x] **Pilot Reel:** Reel 001 (AirDrop) published on 2026-11-22 via
   Windsor with jsDelivr URLs. It worked on the first try.
5. [x] **Analytics system:** Publishing log, follower snapshots, 72 h / 7 d
   metrics pulls, `analytics/report.py` (KPIs vs. rolling median, variable
   comparisons) and a two-weekly report.
6. [x] **Automation:** Scheduled tasks for daily publishing (18:00), the
   morning news radar and the Mon/Thu production batches (section 6a).

All six are done, so this file is **Workflow v1**.

**Phase 2 (planned, owner direction 2026-11-24; details in section 11):**
1. [ ] YouTube Shorts metrics in the daily pull (Windsor `youtube`, `views`).
2. [ ] Niche research for a second YouTube channel, after the 2026-12-07
   report.
3. [ ] Second channel as a 30-day test (YouTube only; own topic, look and
   voice).
4. [ ] Long-form YouTube videos (5–10 min) built from our best Shorts topics,
   for watch hours.

**Already verified:**
- The Claude GitHub app has push access.
- raw.githubusercontent.com URLs serve files publicly (HTTP 200, `image/jpeg`).
- The default branch is `main`.
- Windsor `create_video_post` accepts jsDelivr-hosted MP4 + cover
  (media_id returned immediately; permalink readable via `get_data`).
- The Windsor plan is currently **Trial** (not paid). `force_refresh` is not
  available, so reads return cached data (`data_fetched_at` shows how fresh).
  The owner is checking what happens when the trial ends.
- Metrics read works (2026-11-22): reach, views, shares, saves, likes,
  comments, average and total watch time, and skip rate per Reel.
- Zapier `upload_video` to YouTube works (private test 2026-11-23). The channel
  description was set through Zapier's raw API request (`channels.update`).
- Windsor `create_video_post` can time out while Instagram still processes the
  video; the Reel then appears about 2 minutes later (seen 2026-11-23).
- Windsor's YouTube `upload_video` was rejected three times as rate-limited
  (support ticket 54691726); a manual upload worked, so the channel is fine.
- Zapier `upload_video` returned "429 Too Many Requests" for Reel 003
  (2026-11-24). The owner scheduled Shorts by hand until the 2026-12-04 browser pilot.

## 10. Repo layout

```
CLAUDE.md                 this workflow
README.md                 short public description
docs/playbook.md          rules, evidence, pre-publish checklist, experiments
docs/topic-backlog.md     Reel ideas, status, queue priority, topical lane
docs/schedule.md          daily slots, Reel status (ready/published/hold), commits
docs/research_notes/      source notes behind the playbook
tools/                    shared code: fonts, styles, render scripts
brand/                    avatar, YouTube banner, channel texts
reels/<NNN>-<slug>/       per Reel: script.json (text + sources), scene.js,
                          outline.md (beats, facts, lessons), caption.txt,
                          youtube.txt, cover.jpg, video.mp4 (removed from
                          main once published)
analytics/                publishing log, metrics.csv, followers.csv,
                          decisions.md, report.py, reports/ (no usernames)
```


## 11. Strategy and direction (owner, 2026-11-24)

- **Goal beyond this channel:** Several YouTube Shorts channels that earn
  money with little ongoing effort. A second channel would be **YouTube
  only**. Instagram stays for this channel, not for new ones. If needed, the
  owner uploads a new channel's videos by hand and Claude says when to
  publish.
- **Why YouTube:** It has a clear revenue share (YouTube Partner Program).
  Ad revenue needs 1,000 subscribers plus 4,000 watch hours in 12 months or
  10 M Shorts views in 90 days; fan funding starts at 500 subscribers.
  Reported for 2027-02-01: about double (8,000 h or 20 M Shorts views). Check
  the official YouTube Help page before planning around these numbers.
  Instagram has no open revenue share for Reels in Germany that we could
  confirm; it is worth more for reach and later brand deals.
- **The main risk is YouTube's "inauthentic content" rule** (clarified July
  2026). Mass-produced, template-like AI content isn't monetized, and YouTube
  reviews the whole channel. AI voice is allowed when the content adds real
  value. So every channel needs its own topic, look and voice, every Reel its
  own visual idea and checked facts, and we vary the visuals on purpose.
- **Order:** First the 2026-12-07 report for this channel. Then niche
  research (demand, competition, ad value, sources, risks), then one second
  channel as a 30-day test, and only then more. Money and health niches are
  out (error risk and YouTube's strictness).
- **Posting frequency:** daily for now (Buffer: 6–9 posts/week gave more reach
  per post as long as quality held). Reviewed in the 2026-12-07 and
  2026-12-21 reports: **keep daily** (per-Reel reach rose while posting
  daily; rolling median 106 → 112). Next review 2027-01-04; fall back to
  5/week if quality or per-Reel numbers drop.
- **Costs to watch:** Claude usage (each Reel takes substantial compute) and
  Windsor (trial). Zapier costs nothing while it isn't used.
- **YouTube uploads:** Echo's browser route passed a private test. Recurring
  job is active; public scheduling is permitted only for a matching,
  uncontested current-day slot. Claude's existing Instagram tasks remain unchanged.
- **Division of work (owner, 2026-12-05):** Echo stays on YouTube; Claude
  concentrates on making Reels and on Instagram.

---

## Changelog

- **2026-11-22 · v0:** Initial decisions: English, Reels, Ryan voice, posting
  every 2 days, single public repo, owner approval before every post.
  Removed the German AirDrop carousel test.
- **2026-11-22 · v0:** Research done; `docs/playbook.md` added.
- **2026-11-22 · v0.1:**
  - Owner delegated content and workflow decisions to Claude; publishing still
    needs owner approval.
  - Merged the playbook decisions: AI-voice disclosure, 18:00 German-time slot,
    3-Reel queue, 35–60 s default length, caption and hashtag rules, metrics at
    72 h and 7 d, owner's weekly in-app tasks.
  - The pilot is a normal Reel because Trial Reels need 200+ followers.
  - Topic and script approval by the owner removed; the owner approves only
    the final post.
- **2026-11-22 · v0.1:**
  - Pipeline built (`tools/reel/`) and pilot Reel 001 produced.
  - New default opening: the spoken and on-screen topic question first
    (owner feedback on the pilot).
  - Pilot Reel 001 published (owner asked to post immediately as a test,
    off-slot). Publishing log started in `analytics/publishing-log.md`.
- **2026-11-22 · v0.1:** Topic backlog started in `docs/topic-backlog.md`
  (12 ideas, queue priority: QR code, tap-to-pay, Wi-Fi in the kitchen).
  Topics are now picked from that list.
- **2026-11-22 · v0.1:** Reel 002 (QR code) produced. Piper speed default
  changed from `LENGTH_SCALE` 1.05 (measured 203 wpm) to 1.38 (~168 wpm) to
  meet the 150–170 wpm rule.
- **2026-11-22 · v0.1:**
  - Cadence changed from every 2 days to **daily** at 18:00 German time
    (owner decision).
  - Production in two weekly batches (Mon, Thu); queue of ≥3 approved Reels,
    target 5–7.
  - Topical fast lane for current events added (section 6a).
  - Slot plan and approvals now live in `docs/schedule.md`.
- **2026-11-22 · v0.1:** Owner gave the go for automation. Scheduled tasks
  created: daily publish (17:31 → 18:00), morning news radar (07:47), batch
  production (Mon + Thu 09:13). Per-Reel approval is unchanged.
- **2026-11-22 · v0.1:**
  - Reels 003–005 produced (extra batch for daily posting).
  - Video encode changed to CRF 25 (about half the size, SSIM 0.998) and a
    45 MB repo-size check added: with 5–7 queued videos, the old size would
    have broken jsDelivr's 50 MB limit.
  - `tts.py` reads an optional per-Reel `length_scale` from `script.json`.
- **2026-11-22 · v1:**
  - Analytics system built (`analytics/README.md`, `metrics.csv`,
    `followers.csv`, `report.py`). The daily run snapshots followers and pulls
    72 h / 7 d metrics; the first two-weekly report is due 2026-12-07.
  - The owner answers comments and handles the Windsor plan.
  - All six roadmap items done: Workflow v1.
- **2026-11-22 · v1:** AI label verified: it can be added in the app to Reels
  published via the API, so it is now an owner task after every publish
  (reminder in the daily status message). The owner's earlier test post is
  being deleted.
- **2026-11-22 · v1:**
  - Reels 006–008 produced (Thu/Sat/Sun slots).
  - `lib.js` `T.word()` now normalises apostrophes on both sides; `render.py`
    warns about any word it can't find. This fixed a sync error in Reel 002:
    the ✗ appeared about 0.5 s before the corner square was covered.
  - The publish run now always publishes the files and caption from the
    **approved commit**, never newer unapproved versions on `main`.
- **2026-11-23 · v1.1:**
  - YouTube Shorts added as a second platform: brand channel, upload via the
    Zapier connector, manual upload by the owner until it works.
  - Every Reel gets a `youtube.txt`; the owner's approval covers both platforms.
  - Brand assets (avatar, YouTube banner) are in `brand/`.
- **2026-11-23 · v1.1:**
  - `youtube.txt` created for Reels 002–008; their YouTube texts still need
    the owner's OK (002–005 were approved before v1.1).
  - Scheduled publish and batch runs now include the YouTube step (Zapier if
    connected, otherwise a manual-upload request to the owner).
  - Morning radar 2026-11-23: no topical go.
- **2026-11-23 · v1.1:** Batch run: Reels 009 (package tracking, Cyber
  Monday) and 010 (login codes). Only two fit under the 45 MB limit; the queue
  rule now notes the cap of about 8 unpublished videos on `main`.
- **2026-11-23 · v1.1:** Reel 002 published (18:29, 29 min late: worker
  restart plus a Windsor timeout while Instagram processed the video). Rule
  added in section 4: no blind retries after a publish timeout.
- **2026-11-23 · v1.1:** YouTube channel connected to Windsor (`upload_video`
  available, so Zapier isn't needed). The first upload attempts were
  rate-limited by YouTube; a retry is scheduled.
- **2026-11-23 · v1.1:** First YouTube Short live (001, uploaded by hand by the
  owner). Windsor `upload_video` was rejected three times; support ticket
  54691726. Phone verification done (intermediate features active).
- **2026-11-23 · v1.1:**
  - Reel 002 on YouTube (uploaded by hand).
  - Voice speed back to Piper's natural pace (`LENGTH_SCALE` 1.05, about
    180 wpm) by owner decision after a listening test. This replaces the
    150–170 wpm rule from Reel 002 on and applies from the batch on Thu
    2026-11-26; the approved Reels 003–010 stay as they are.
- **2026-11-23 · v1.1:** YouTube automation plan: one Windsor upload attempt
  per Reel in the daily run, with a feed check against duplicates and a manual
  fallback; Zapier or our own Google Cloud project only if Windsor keeps
  failing.
- **2026-11-23 · v1.1:** Zapier connected (Stage 2) and tested with a private
  upload, which worked. The daily run now uploads the Short via Zapier after
  checking the public feed. Windsor is used for Instagram only.
- **2026-11-23 · v1.2:** **Owner decision: publishing no longer needs
  per-Reel approval.** Claude publishes at the agreed slots on Instagram and
  YouTube. Safeguards: the quality gate (checklist, primary-source facts,
  automated checks; on any failure the Reel is held) and the owner's veto
  ("Stopp <NNN>") on the preview of every Reel. Schedule status `ready`
  replaces `awaiting approval`.
- **2026-11-24 · v1.2:** All queued Reels 003–010 re-voiced at the natural
  pace (`LENGTH_SCALE` 1.05; now 38–43 s at 176–194 wpm, before 46–51 s at
  153–163 wpm). Reason: the owner asked for the speech-rate check, and Reel
  002 (slow voice) had a 78% skip rate vs. 46% for Reel 001 (natural voice) in
  the first hours. Only n = 2, so this is a signal, not proof. Texts, facts,
  captions and covers are unchanged; all checks pass.
- **2026-11-24 · v1.3:** Documentation review:
  - New section 11: strategy (several YouTube Shorts channels; YouTube-first
    monetization; the inauthentic-content risk; daily cadence under review).
  - Phase 2 roadmap added.
  - First analytics signal recorded.
  - "Already verified" updated (Zapier, timeouts, Windsor YouTube).
  - Repo layout corrected (`script.json`, `outline.md`, `youtube.txt`,
    `brand/`).
  - Wording from the approval era removed.
  - YouTube branding upload added as an owner task.
  - Lessons from Reels 001–010 are now in the playbook.
- **2026-11-24 · v1.4:** Reel 003 published on Instagram (18:55, worker
  restart). Zapier's YouTube upload returned 429, so the owner uploaded 003
  by hand. **Owner decision: the owner schedules every YouTube Short in
  YouTube Studio** (Visibility → Schedule, 18:00). Claude keeps the
  "YouTube-Plan" page (`tools/youtube_plan.py`) with title, description and
  video link per `ready` Reel, republishes it after each batch, and the daily
  run only checks that the Short went live. Zapier is kept but not used.
- **2026-11-25 · v1.5:** Reel 004 published on Instagram at 20:40 instead of
  18:00: the worker restarted during the 29-minute wait (third delay in a
  row: 002 +29 min, 003 +55 min). The owner's scheduled YouTube Short went
  live on time at 18:00. The daily publish task now starts at **17:56**, so
  the wait before 18:00 is about 3 minutes instead of 29.
- **2026-11-26 · v1.6:** Reel 006 went live on Instagram at 19:15: the
  worker restarted again right after the 3-minute wait (fourth delay in a
  row; every one came after the run ended its turn to wait in the
  background). The owner's scheduled YouTube Shorts were on time both days.
  The publish task now fires at **17:59** and publishes immediately, with no
  background wait (about one minute early is fine).
- **2026-11-27 · v1.6:** Reel 005 went live on Instagram at 19:58 although
  the run published without any wait: the worker restarted right after the
  URL check, before the publish call, and came back about an hour later.
  Fifth Instagram delay in a row (29, 55, 160, 75, 118 min); the owner's
  scheduled YouTube Shorts were on time every day. Options are with the owner.
- **2026-11-28 · v1.6:** Reel 007: Instagram live at 21:49 (worker restart
  right after the URL check, sixth delay in a row); YouTube on time at 18:00.
- **2026-11-29 · v1.6:** New brand look chosen by the owner: profile picture
  "chip with a glowing circuit-trace question mark" on orange (variant 3 of
  the chip direction), and a matching YouTube banner that says "New Short
  every day" (the old one still said every 2 days). Both are generated by
  `brand/make_brand.py`; the owner uploads them on Instagram and YouTube.
- **2026-11-29 · v1.6:** Reel 011: Instagram live at 18:53 (worker restart
  right after the URL check, seventh delay in a row); YouTube on time at 18:00.
- **2026-11-29 · v1.6:** Root cause of the Instagram delays found (owner):
  every Windsor `create_video_post` call waited for the owner to tap
  "allow" on a permission prompt in the Claude app; the "worker restarts"
  were the session waiting for that click. Fixed the same day at the
  owner's explicit request: `.claude/settings.json` allows
  `mcp__Windsor_ai_for_Social_Media__execute_action` (plus the read tools
  `get_data` and `get_fields`) without a prompt. Claude still uses Windsor
  write actions only to publish Reels (the owner answers comments).
- **2026-11-30 · v1.6:** Reel 009 (first run with the allow rule): Instagram
  live at 18:18, 18 min after the slot (was 29–229 min); YouTube on time.
- **2026-11-30 · v1.6:** The project allow rule alone did not stop the
  prompt (the owner still had to tap "allow once" for Reel 009). The owner
  set the Windsor connector's tool permissions to "Always allow" on
  claude.ai; from 2026-12-01 the publish should run without any tap.
- **2026-12-01 · v1.6:** Reel 010: first publish with the connector set to
  "Always allow": Instagram live at 18:01, on time, no tap needed. The call
  timed out after 60 s; the media list showed the Reel 2 min later, so no
  retry (rule in section 4 worked).

- **2026-12-04 · v1.7:** Owner selected Echo's cloud-browser YouTube Studio
  workflow; private test upload completed and verified. Same-video/same-slot
  coordination is mandatory. Existing publication collision is unresolved;
  the owner then activated the daily 17:35 job, with conflicting slots held.
  No change to Instagram automation.
- **2026-12-05 · v1.8:** **Owner decision: Echo stays on YouTube; Claude
  concentrates on making Reels and on Instagram.** Claude still writes each
  Reel's `youtube.txt` and owns the shared schedule and ready commits, but
  does no YouTube checks, logging or plan page (retired). The three scheduled
  tasks (daily publish, radar, batch) no longer have YouTube steps. A first
  v1.8 draft the same morning paused YouTube altogether by mistake; it was
  reverted.
- **2026-12-05 · v1.9:** Production adapted to our first breakouts (013
  dark mode, 017 song plays, 021 listening age: 276–1,267 reach and about
  45% of the video watched, vs. a median of 105 and 16% before). New topic
  rules in the playbook (B1 "your" test, B2 check a belief, B3 usable
  payoff, B4 topical first), checklist item 24, and experiment 10 (three
  steps vs. a chain of facts). Backlog re-angled; next batch #23, #29, #26.
  New-angle Reels are slotted between the already produced ones so both
  kinds alternate. Only n = 3, so the rules are reviewed in every report.
- **2026-12-06 · v1.9:** Owner: analyse first, then produce. Every batch
  now starts with the newest data, writes its decisions into the playbook
  and backlog, and only then picks and produces topics (section 6a; batch
  task updated). `analytics/report.py` fixed: decimal Reel lengths were read
  wrongly (39.5 s as 5 s), which inflated "Avg watch %".
- **2026-12-06 · v1.9:** Owner: every analysis also checks the effect of
  the previous analysis. New decision log `analytics/decisions.md` (open
  decisions D4 topic rules and D5 structure experiment; D1 natural voice and
  D3 topical lane closed as keep). The publishing log gets `Rules` and
  `Structure` columns, and `report.py` compares those groups (reach, share
  of the video watched, shares, skip rate) and adds a "Review of previous
  decisions" section.
- **2026-12-07 · v1.9:** First two-weekly report (`analytics/reports/2026-12-07.md`).
  Daily posting kept. D4 and D5 still open (no B Reel published yet); 014,
  an older mechanism Reel published after three breakouts, stayed at 107
  reach, a hint that each Reel is judged on its own. New decision D6: about
  3,600 non-followers saw the breakouts and nobody followed, so the profile
  comes first (owner uploads the profile picture and pins 017, 021, 013); no
  follow CTA inside the Reels yet. This batch: #32, #33, #29 as planned.
- **2026-12-21 · v1.9:** Second two-weekly report (`analytics/reports/2026-12-21.md`).
  D4 (topic rules B1–B4) closed as keep: B vs. older Reels of the same weeks,
  median reach 138 vs. 103, 32% vs. 18% watched. Daily posting kept. New
  decisions: D8 tests a follow reason inside the Reels (in pairs, playbook
  experiment 11), because followers stayed at 2 through about 7,000 reach;
  D9 picks evergreen topics from shared worries or annoyances (playbook B5).
  This batch: #28, #39, #38 and #40 (New Year's Eve).
- **2026-12-29 · v1.9:** Deep dive on low reach, requested by the owner
  (`analytics/reports/2026-12-29-deep-dive.md`). Most Reels stop at the first
  test audience of about 100; the four breakouts were watched twice as long
  and drew likes. Our first-pool numbers are about platform average, and the
  frame is mostly empty. New decisions D10 (full-frame visual hook, playbook
  V14), D11 (answer by second 8–10, V15) and D12 (insights screenshots from
  the owner, because Windsor stays on the free plan with reads paused, owner
  decision the same day). They apply from the batch of 31 Dec.
- **2027-01-02 · v1.9:** **Project paused by the owner.** On 1 Jan the
  publish call for 041 waited on an approval prompt and was interrupted (not
  published); on 2 Jan the owner rejected the publish call for 042 and then
  asked to pause the project. Claude disabled the three scheduled tasks and
  set every upcoming slot (041–047) to `hold`. Ready Reels 041–047 stay on
  `main` with their verified commits, so the project can restart without new
  production. Before restarting: check the Windsor connector's "Always allow"
  setting (the approval prompt came back) and decide how to handle the
  missed 1 and 2 Jan slots.
