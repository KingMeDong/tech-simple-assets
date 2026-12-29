# Hook strangers, earn sends, stay original

As of late 2026, Instagram's own statements narrow Reels reach to a short list. Adam Mosseri named **watch time, likes per reach and sends per reach** as the top three signals in January 2025, and said **sends weigh slightly more with non-followers**. For a new account, non-followers are close to the whole audience. His September 2026 series added **engagement rate, originality, recency and "breaking content"** on top: Instagram deliberately tests small creators' posts on people who don't follow them. Distribution works like a ladder. Every eligible Reel goes to a small test audience first and widens if it performs, whatever the follower count. So @tech.simple.explained grows by doing four things: (1) never failing recommendation eligibility (original, no watermark, not "mostly text", 3 minutes or less, no engagement bait); (2) winning the first three seconds, with the sound off; (3) holding watch time through a 35–60 s explainer with a visual change every few seconds; and (4) ending on a payoff people want to send to a friend. Our format of own scripts, code-generated diagrams and new voiceover counts as "original" under Instagram's 2026 definition. Meta's help centre lists "a reel narrated with a realistic AI-generated voiceover" as content that may need a label, and no official source says the label cuts reach, so the AI voice should be disclosed. Captions, hashtags and posting hour matter less. Hashtags are capped at five and "don't work" for reach, and timing studies disagree with each other, so 18:00 German time (12:00 ET / 17:00 UK) is a starting point to test, not a rule. Most numbers about craft, such as skip-rate targets, cut frequency and hook types, come from vendor data or opinion. Treat them as hypotheses to test against our own analytics, which have no per-second retention curve and no follows per Reel. Every rule below carries an evidence tag and a confidence level. The playbook ends with a pre-publish checklist and the experiments that will replace borrowed benchmarks with our own.

| Tag | Meaning |
|---|---|
| **OFF** | Instagram/Meta said it: help, creator or developer pages, newsroom, an SEC filing, or Adam Mosseri. **OFF (press)** = an official statement we could read only through reputable press or trackers. |
| **DATA** | A large-sample study with a stated method: vendor datasets (Buffer, Socialinsider, Metricool, Sprout, Hootsuite, OpusClip, Emplifi) or academic studies. Correlational unless stated. |
| **OPN** | Practitioner opinion, a vendor claim with no method, a single-account anecdote, or an unverified figure. |
| **SETUP** | Our own channel and connector facts (owner decisions, Windsor connector documentation). |
| **→ inf.** | Our inference from the tagged evidence, not a direct statement. |

Confidence: **H** = adopt without testing · **M** = default, verify in analytics · **L** = hypothesis, test before relying on it.

## Watch time, likes and sends per reach decide distribution

Instagram has been unusually explicit about Reels. Its 2023 ranking explainer listed the most important predictions as whether a viewer will **reshare, watch to the end, like, or open the audio page**. It also noted that most of what people see in Reels comes from accounts they don't follow ([Instagram](https://about.instagram.com/blog/announcements/instagram-ranking-explained)). In January 2025 Mosseri boiled this down to "**watch time, likes and sends**". He told creators to watch average watch time, likes per reach and sends per reach, and added that likes count slightly more with followers and **sends slightly more with non-followers** ([Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/)). In 2026 he named engagement rate as the core measure ("of all the people who saw the post, how many of them actually engaged"). He also listed **originality, recency and "breaking content"** as values that sit on top of engagement; breaking content means deliberately testing small creators' public posts on non-followers ([Social Media Today, May 2026](https://www.socialmediatoday.com/news/instagram-engagement-rates-provide-insight-into-reach/821170/); [Parasocial Magazine](https://www.parasocialmagazine.com/news/mosseri-names-four-instagram-ranking-principles-for-creators/)). These statements add to each other rather than conflict, so the January 2025 trio is still the right set of KPIs. What Instagram has *not* said matters just as much. No primary source supports "sends weigh 3–5× likes", fixed watch-time thresholds, or a 2026 update that made skip rate a ranking signal ([Keywords Everywhere tracker](https://keywordseverywhere.com/news/instagram-algorithm-updates/)). Meta describes skip rate only as showing "how engaging the beginning of a Reel is" ([Meta for Developers](https://developers.facebook.com/blog/post/2025/12/03/instragram-api-updates/)). That makes it the hook diagnostic for watch time, not a target in its own right.

| Outcome | Best evidence on what drives it | Our main lever |
|---|---|---|
| Views / reach | Eligibility, then per-reach performance in small test audiences, regardless of follower count (OFF). Views count replays (OFF). 30–59 s and 90–179 s Reels beat <30 s on reach (DATA) | Rules E1–E8, V4, V7 |
| Watch time | Named signal (OFF). Skip rate shows whether the opening works (OFF metric). Pacing (OPN) | V1–V7 |
| Likes | Named signal, weighs more with followers (OFF) | Clear, satisfying payoff |
| Sends / shares | Named signal, weighs more with non-followers (OFF) | A payoff worth sending, plus a targeted send CTA (S1, C4) |
| Saves | Part of the viewer-activity signals Instagram uses to personalise Reels (OFF, 2023). Carousels get 9× the saves of single images (DATA) | Useful payoff, a save CTA, an optional carousel recap |
| Comments | Questions +36.7% comments, comment CTAs +202.8% (DATA, correlational) | An open-question CTA |
| Follows | 3–5 posts/week gives about 2× the follower growth of 1–2/week (DATA). Series and profile clarity (OPN). Views and follows are only loosely linked (anecdote) | Cadence, series, profile, a grid that reads as a series |

Sources for the table: [Instagram Creators](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through), [Social Media Today on Views](https://socialmediatoday.com/news/instagram-updates-metrics-to-focus-creators-on-views/723645/), [Buffer length study](https://buffer.com/resources/instagram-reels-length/), [Metricool 2026](https://metricool.com/press-release-instagram-study-2026/), [Buffer frequency study](https://buffer.com/resources/how-often-to-post-on-instagram/), [Lilach Bullock](https://www.lilachbullock.com/?p=99009).

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| S1 | Build every Reel around one payoff worth sending: a fact or answer a viewer would DM to a specific person. Track shares ÷ reach as the proxy for sends per reach. | OFF | H | [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained), [SMT 2025](https://www.socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/), [SMT 2024](https://www.socialmediatoday.com/news/instagram-chief-post-share-rates-key-driver-reach/716540/) |
| S2 | Maximise total watch time, not completion % alone. Make the Reel as long as the explanation needs, with no padding. | OFF + DATA → inf. | H | [SMT 2025](https://www.socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/), [Buffer](https://buffer.com/resources/instagram-reels-length/) |
| S3 | Judge Reels by per-reach ratios and engagement rate, not raw views. | OFF (press) | H | [SMT May 2026](https://www.socialmediatoday.com/news/instagram-engagement-rates-provide-insight-into-reach/821170/), [Parasocial](https://www.parasocialmagazine.com/news/mosseri-names-four-instagram-ranking-principles-for-creators/) |
| S4 | Use skip rate to diagnose the hook; don't treat it as a ranking target. | OFF | H | [Meta for Developers](https://developers.facebook.com/blog/post/2025/12/03/instragram-api-updates/) |
| S5 | Ignore "secret weight" claims (3–5× sends, watch-time thresholds, "skip-rate update"). | OFF (absence) + OPN | M | [Keywords Everywhere](https://keywordseverywhere.com/news/instagram-algorithm-updates/) |
| S6 | Post consistently. Recency is weighted heavily, and frequent posting is not penalised. | OFF (press) | M | [Parasocial](https://www.parasocialmagazine.com/news/mosseri-names-four-instagram-ranking-principles-for-creators/) |

## Recommendation eligibility is the gate a new account cannot fail

A new account's reach comes almost entirely from recommendations, so losing eligibility means losing distribution. Instagram defines eligible content as "original, does not violate our community guidelines, has no visible watermarks" and meeting its Recommendation Guidelines. The ineligible categories include **clickbait or engagement bait, misinformation, certain health and finance content, political content, and "low-quality publishing"** ([Instagram Creators](https://creators.instagram.com/recommendations-and-originality)). Instagram also makes Reels less visible when they are **low-resolution, watermarked, muted, bordered, "mostly text", or already posted on Instagram**. Repeated violations can make every post from an account ineligible "for a period of time", and Account Status is where to check and appeal ([Instagram](https://about.instagram.com/blog/announcements/instagram-ranking-explained)). The April 2026 rule defines original content as work "you wholly created or [that] reflects your unique perspective". It counts **new voiceover, unique on-image text and creative graphics that add information** as original. It excludes re-uploads whose only change is a border, a watermark, subtitles or a caption credit. Ineligible accounts recover once a "significant percentage" of their posts in a rolling 30-day window are original ([Instagram Creators, 2026](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram)). Our format clears this bar by design. The real risks are narrower: a borrowed screenshot or product clip, a watermark from an export tool, a Reel that amounts to animated text slides, and sameness across episodes. Instagram has no rule against a consistent series template. Two signals still point the same way, though. Mosseri asks whether you can "make something that only you could create" ([explainx.ai](https://explainx.ai/blog/adam-mosseri-ai-negativity-going-to-get-worse-instagram-slop-labels-ranking-what-he-said-2026)). YouTube demonetised "generic, repetitive or template-based" content in July 2026, explicitly including "tutorials that reproduce content already common on the platform" ([TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)). Each episode therefore needs its own angle and its own visual idea. Our own logo is fine; logos from other apps are not ([Social Media Today](https://www.socialmediatoday.com/news/instagram-clarifies-including-your-own-logo-on-a-reel-is-ok/730852/)).

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| E1 | Use only our own scripts, graphics and voice. No third-party clips, screenshots or product footage. Draw our own simplified device and UI icons. | OFF | H | [Creators 2024](https://creators.instagram.com/recommendations-and-originality), [Creators 2026](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram) |
| E2 | No tool watermarks, ever. A small logo of our own is allowed. | OFF | H | [Creators 2024](https://creators.instagram.com/recommendations-and-originality), [SMT own logo](https://www.socialmediatoday.com/news/instagram-clarifies-including-your-own-logo-on-a-reel-is-ok/730852/) |
| E3 | Never "mostly text": a moving diagram carries the explanation for most of the runtime, and text supports it. | OFF → inf. | H | [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained) |
| E4 | Full-bleed 9:16, rendered natively at 1080×1920. No borders, letterboxing or upscaled assets. Never silent. | OFF | H | [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained), [Meta for Creators](https://creators.facebook.com/reels-best-practices-tips-tricks) |
| E5 | The video delivers what the hook promises. No "comment YES", no "tag 5 friends", no misleading titles. | OFF | H | [Creators 2024](https://creators.instagram.com/recommendations-and-originality), [SMT Jun 2024](https://www.socialmediatoday.com/news/instagram-clarifies-advice-single-word-ctas-longer-reels/718151/) |
| E6 | Check every factual claim against a primary source. Avoid health-effect topics (phone radiation, 5G) and money/crypto advice unless rigorously sourced. | OFF → inf. | M | [Creators 2024](https://creators.instagram.com/recommendations-and-originality) |
| E7 | Every episode gets a distinct angle and visual idea. Never re-upload a file that has already been posted on Instagram. | OFF + YouTube policy → inf. | M | [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained), [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/) |
| E8 | Check Account Status weekly for recommendation eligibility and any originality or watermark flags. | OFF | H | [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained) |

## The muted first three seconds and a 35–60 second arc make the video

### Open with motion in frame one, explain in three steps, stop at the payoff

Instagram's own guidance says to be "engaging from the first second" and to hook in the first three seconds. It also says Reels should "make sense to people who don't know the creator" ([Instagram Creators](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through); [Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-reels-creation-tips-in-new-guide/)). There is **no official skip-rate benchmark**. The bands people quote (under 20% strong, 20–30% healthy, over 40% a problem) come from a vendor page that discloses no method ([Retensis](https://retensis.com/blog/instagram-reels-skip-rate-benchmarks-2026)). The largest hook dataset is OpusClip's 3.19 million "viral" clips from early 2026. In it, **question/direct-address/intrigue openers (29.9%) and shock/surprise openers (19.4%)** are the most common, while purely visual hooks appear in only **0.04%** of 13.5M clips ([OpusClip](https://www.opus.pro/research/how-to-make-viral-video)). These figures show how often each hook appears, not how well each performs. Still, they map neatly onto explainer hooks, and a visual-first opener is cheap for us to make and would stand out. On YouTube Shorts, the same vendor found expertise hooks averaged **about 5.9× the views** of sensational story hooks ([OpusClip](https://www.opus.pro/research/how-to-go-viral-youtube-shorts)).

The length evidence from 2026 lines up. Buffer compared 2.7M Reels against each account's own baseline. It found **<15 s at −1.5% reach, 30–59 s at +2.7%, 90–179 s at +7.4%, and a −49.3% cliff past 180 s**, and it quotes an in-app alert saying Reels over 3 minutes are not recommended to new audiences ([Buffer](https://buffer.com/resources/instagram-reels-length/)). Socialinsider's 9.8M brand Reels peak at **45–60 s** in both views (10,374) and engagement (0.35%) ([Socialinsider](https://www.socialinsider.io/social-media-benchmarks/social-media-video-statistics)). Short clips win on completion percentage, but longer ones win on total watch time, which is the named signal. No study links cut frequency to retention. Practitioners settle on **a visual change every 2–5 s** ([OpusClip blog](https://www.opus.pro/blog/ideal-youtube-shorts-length-format-retention); [Socialync](https://www.socialync.io/blog/short-form-video-structure-guide-2026)). Replays count as views ([Social Media Today](https://socialmediatoday.com/news/instagram-updates-metrics-to-focus-creators-on-views/723645/)), so a seamless loop is extra upside at almost no cost.

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| V1 | At t = 0, show motion and the hook as on-screen text, and start the voice right away. No logo sting, no black frame, no "Have you ever wondered…" or "In this video…". | OFF + OPN | H | [Creators](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through), [Socialync](https://www.socialync.io/blog/short-form-video-structure-guide-2026), [CapCut](https://www.capcut.com/create/short-form-video-hooks-first-3-second-patterns) |
| V2 | The hook is either the question in viewers' words ("How does AirDrop work without internet?"), a surprising fact, or an expert framing. The payoff is promised by about 3 s. | DATA (usage) + OPN | M | [OpusClip](https://www.opus.pro/research/how-to-make-viral-video), [OpusClip Shorts](https://www.opus.pro/research/how-to-go-viral-youtube-shorts) |
| V3 | Test a visual-first opener (the object transforms before the first word) against text-led openers. | DATA → inf. | L | [OpusClip](https://www.opus.pro/research/how-to-make-viral-video) |
| V4 | Default length 35–60 s. Go to 60–90 s when the topic needs it, and 90–150 s only as a test once retention is healthy. Never 180 s or more. | DATA + OFF | H | [Buffer](https://buffer.com/resources/instagram-reels-length/), [Socialinsider](https://www.socialinsider.io/social-media-benchmarks/social-media-video-statistics), [Creators Jan 2025](https://creators.instagram.com/blog/the-latest-with-instagram?) |
| V5 | Structure: hook 0–2 s → stakes 2–6 s → either three numbered steps that build to the most surprising one, or a chain of 3–4 surprising facts without step labels (experiment 10, since 2026-12-05) → a one-sentence payoff → a loop or a CTA of 2 s or less. Give part of the answer early and save the surprising "why" for the end. | OPN | M | [Socialync](https://www.socialync.io/blog/short-form-video-structure-guide-2026), [OpusClip blog](https://www.opus.pro/blog/ideal-youtube-shorts-length-format-retention) |
| V6 | A meaningful visual change every 2–4 s (a new element, a zoom, a highlight, a counter). No static frame longer than about 5 s, and no more than about 8 s of speech without a visual change. | OPN | M | [OpusClip blog](https://www.opus.pro/blog/ideal-youtube-shorts-length-format-retention), [Socialync](https://www.socialync.io/blog/short-form-video-structure-guide-2026) |
| V7 | End on a seamless loop (the last frame runs into the first), or cut within 2 s of the payoff. | OFF (replays) + OPN | M | [SMT Views](https://socialmediatoday.com/news/instagram-updates-metrics-to-focus-creators-on-views/723645/), [Socialync](https://www.socialync.io/blog/short-form-video-structure-guide-2026) |
| V8 | Every Reel stands alone for a stranger: no "as I said last time", and every term is defined the first time it appears. | OFF | H | [Creators](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through) |
| V9 | Keep the "expert explainer" voice: serious, precise and thought-provoking, which is the most common tone in viral clips. Put humour in the visuals, not in the voice delivery. | DATA | M | [OpusClip](https://www.opus.pro/research/how-to-make-viral-video), [Radio Ink](https://radioink.com/2026/07/07/radio-listeners-cant-detect-ai-voice-but-dont-trust-it-either/) |

### Burned-in captions, safe zones and a crop-proof cover carry the muted viewer

The sound-off figures people usually quote are old. In 2019, 69% of US adults said they watch video muted in public, and 80% said captions make them more likely to finish a video (Verizon/Publicis, self-reported) ([Forbes](https://www.forbes.com/sites/tjmccue/2019/07/31/verizon-media-says-69-percent-of-consumers-watching-video-with-sound-off/)). Skip rate is decided in three seconds, though, so the hook has to work muted regardless. Instagram's guide recommends captions for accessibility even when text overlays are present ([Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-reels-creation-tips-in-new-guide/)). Alt text cannot be set on Reels through Meta's API ([Meta](https://developers.facebook.com/docs/instagram-platform/content-publishing/)) or through Windsor, so burned-in captions are our only accessibility layer. Safe-zone figures are third-party derivations of Meta's spec: about **14% top, 35% bottom and 6% at each side** on 1080×1920, with one source putting the bottom at 40% ([Lilach Bullock](https://www.lilachbullock.com/instagram-reels-safe-zone/); [AdNabu](https://blog.adnabu.com/meta-ads/meta-safe-zones/)). Since January 2025 the profile grid has cropped covers to **3:4**, and the feed can show Reels at 4:5 ([Buffer](https://buffer.com/resources/instagram-grid/); [Planoly](https://planoly.com/blog/guide-to-instagrams-new-vertical-grid); [Hootsuite](https://blog.hootsuite.com/instagram-reels/)). The API cannot adjust the grid crop.

Meta's API spec sets the technical limits: MP4/MOV with the moov atom first, H.264 or HEVC, closed GOP, 4:2:0, 23–60 fps, ≤25 Mbps, AAC ≤48 kHz/128 kbps, and **3 s–15 min, ≤300 MB**. `cover_url` takes a public sRGB JPEG of up to 8 MB and overrides `thumb_offset` ([Meta IG User Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)). Windsor allows 1 GB, but Meta's 300 MB is the real ceiling, and our GitHub hosting limit of 100 MB is tighter still. Our target of under 50 MB still leaves about 6 Mbps for a 60 s Reel, which is plenty for flat motion graphics.

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| V10 | Use two text layers: a headline layer (the hook question, then "Step 1/3"…) and burned-in, word- or phrase-level captions of 100% of the narration, in high contrast. | OFF (press) + DATA (80% of viral clips carry captions) | H | [SMT guide](https://www.socialmediatoday.com/news/instagram-shares-reels-creation-tips-in-new-guide/), [OpusClip](https://www.opus.pro/research/how-to-make-viral-video) |
| V11 | Keep all text and focal visuals within x 65–1015 px and y 270–1250 px (y ≤ 1150 px for the conservative bottom margin). Keep the lower-right button column clear. | OPN (derived from Meta) | M | [Lilach Bullock](https://www.lilachbullock.com/instagram-reels-safe-zone/), [AdNabu](https://blog.adnabu.com/meta-ads/meta-safe-zones/) |
| V12 | The cover is a designed title card: a 3–5-word question containing the topic keyword, plus one bold icon, in the series template. Keep the title inside the central ~1010×1350 px so it survives the 3:4 grid and 4:5 feed crops. Always send `cover_url`. | OFF (API) + OPN | M | [Meta media ref](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media), [Buffer grid](https://buffer.com/resources/instagram-grid/), [Planoly](https://planoly.com/blog/guide-to-instagrams-new-vertical-grid) |
| V13 | Encode as MP4, H.264, yuv420p, 1080×1920, 30 fps, closed GOP, faststart, AAC 48 kHz 128 kbps. **Since 2026-11-22: CRF 25 with a 3 Mbps cap** (about 5 MB per 50 s, SSIM 0.998 vs. CRF 19). Every file stays under 20 MB, and all files on `main` stay under 45 MB, because jsDelivr refuses GitHub refs over 50 MB (`check.py` enforces both). | OFF + SETUP | H | [Meta media ref](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media) |
| V14 | **Full-frame hook (D10).** Frame 0 shows the viewer's own situation big and moving (their screen, their alert, their gadget), filling at least half of the 1080×1920 frame; headline about 1.5× the old size; strong colour contrast. Text stays inside the safe zone (y 270–1250), but pictures may fill the frame below it. No frame 0 that is only a title on an empty background. | OWN DATA (deep dive 2026-12-29) | L–M |
| V15 | **Answer first (D11).** The usable number or rule is spoken by second 8–10; the explanation follows for those who stay. The partial twist (V5) still comes in the first 3 s. | OWN DATA (average viewer leaves at ~10 s) | L–M |

## Disclose the AI voice: the label has no known reach cost

Meta requires creators to use its disclosure tool when they post organic content with "photorealistic video or **realistic-sounding audio** that was digitally created or altered", and says it "may apply penalties" if they don't ([Meta SEC filing](https://www.sec.gov/Archives/edgar/data/1326801/000132680124000034/meta-20240418.htm)). The help centre's own example is "**a reel narrated with a realistic AI-generated voiceover**" ([Meta Help Centre](https://www.meta.com/help/artificial-intelligence/1783222608822690/), read via search snippets). Our code-generated graphics are not photorealistic, so they don't trigger the rule. The Piper en_US-ryan-high voice plausibly does: it is a neural voice built to sound natural, and whether it counts as "realistic" is Meta's call, not ours. Disclosure costs little. Labelled content stays up. Meta's feed demotion applies to content fact-checkers rate False or Altered. **No official source says an "AI info" label reduces Reels reach** ([Meta newsroom](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/)), and third-party guides agree that "the label is not a ranking penalty; unoriginal work is" ([Virallized](https://www.virallized.com/instagram-ai-label)). The only AI-related reach limit Instagram has announced, from 31 August 2026, targets profiles that **feature an AI-generated person** and don't carry the "AI-generated profile" label. It explicitly excludes creators who only use AI tools ([Instagram Creators](https://creators.instagram.com/blog/ai-generated-profile-label/)). Our local pipeline (Piper, code rendering, muxing) should not write the C2PA/IPTC markers Meta uses to label content automatically. Any label will most likely come from our own disclosure (→ inf.).

The audience evidence favours honest, high-quality TTS. In a blind 2026 test with 1,326 radio listeners, an AI voice matched a human one on appeal (**61% vs 60%**), and 55% of listeners took it for human. The only significant gap was humour: 26% found the AI spot funny against 33% for the human one. After the reveal, **20% of the AI group felt worse** about the ad and 25% felt better ([Radio Ink](https://radioink.com/2026/07/07/radio-listeners-cant-detect-ai-voice-but-dont-trust-it-either/)). Controlled studies from 2025–2026 find no significant learning difference between human and synthetic voices ([Springer 2026](https://link.springer.com/article/10.1007/s10639-026-14085-y); [Springer 2025](https://link.springer.com/article/10.1007/s10639-025-13654-x)). An AI-generated *instructor's face*, however, lowered motivation. An eye-tracking study found that "cute" or formal TTS hurt learning ([Journal of Experimental Education](https://www.tandfonline.com/doi/full/10.1080/00220973.2024.2446169)), and a vendor test found that voice quality mattered more than whether the voice was human or AI ([TechSmith](https://www.techsmith.com/blog/ai-voices-avatars-in-training-videos/)). Adobe's vendor survey is the warning sign: 58% would trust a brand less if its ads used AI voices, and short-form video was among the least accepted uses ([Adobe](https://www.adobe.com/express/learn/blog/ai-audio-consumer-trust)). **Our recommendation is to disclose every time, plainly and without apology, and to make accuracy the trust signal.** Windsor's `create_video_post` has no AI-label field, so the caption and bio carry the disclosure, and we add Meta's in-app label afterwards wherever the app allows it. Music follows the same logic as originality. With Instagram Login, Meta's Audio API is unavailable ([Meta Audio API](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api)), so any music is royalty-free and mixed into the file. Our voice track publishes as original audio, and no controlled study shows that background music helps voiced explainers.

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| A1 | Disclose the AI voice on every Reel. Caption line: "Voice: AI text-to-speech. Script written and fact-checked by a human." Bio line: "AI narration, human-written scripts." | OFF | H | [SEC](https://www.sec.gov/Archives/edgar/data/1326801/000132680124000034/meta-20240418.htm), [Meta Help](https://www.meta.com/help/artificial-intelligence/1783222608822690/) |
| A2 | **Verified 2026-11-22:** Meta's in-app "AI info" label can be added in the app to Reels published through the API. The owner adds it after every publish (Claude's daily status message reminds them). | OFF + SETUP | H | [Meta newsroom](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/) |
| A3 | Don't add the "AI-generated profile" label. Never add a synthetic human avatar, give the voice a human persona name, or clone a real person's voice. | OFF + DATA | H | [AI-profile label](https://creators.instagram.com/blog/ai-generated-profile-label/), [Springer 2026](https://link.springer.com/article/10.1007/s10639-026-14085-y) |
| A4 | Use one consistent voice (Piper en_US-ryan-high). Listen to every render, and re-render lines with wrong stress or mispronounced terms, using respellings such as "N F C" or "gigahertz". | DATA | M | [JEE](https://www.tandfonline.com/doi/full/10.1080/00220973.2024.2446169), [ICCE 2025](https://library.apsce.net/index.php/ICCE/article/view/6068), [TechSmith](https://www.techsmith.com/blog/ai-voices-avatars-in-training-videos/) |
| A5 | **Updated 2026-11-23 (owner decision after a listening test):** use Piper's natural pace (`length_scale` 1.05, about 180 wpm incl. pauses). Slowing Piper down stretches every sound and sounds unnatural. Keep scripts short instead of slowing the voice; brief pauses at step changes stay. (Was: 150–170 wpm, never above about 180.) | DATA (old, second-language listeners) + OPN + owner test | M | [Griffiths](https://www.researchgate.net/publication/229734412_Speech_Rate_and_NNS_Comprehension_A_Preliminary_Study_in_Time-Benefit_Analysis), [Teleprompter](https://www.teleprompter.com/blog/words-per-minute-speaking) |
| A6 | Put jokes in the visuals. The voice explains. | DATA | M | [Radio Ink](https://radioink.com/2026/07/07/radio-listeners-cant-detect-ai-voice-but-dont-trust-it-either/) |
| A7 | Music is optional. If used, it must be royalty-free with a licence that covers commercial social use, mixed into the MP4, and kept clearly under the voice. No Reel is ever silent. | OFF + SETUP | H | [Audio API](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api), [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained) |

## Captions are search snippets and hashtags are only labels

Instagram's search explainer says the typed query "is by far the most important signal". Queries are matched against usernames, profile names, bios, captions, hashtags and places, and Instagram tells creators to put keywords in the caption, not the comments ([Instagram](https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works/)). Since 10 July 2025, Google can index public posts from professional accounts owned by users aged 18+ by default ([PPC Land](https://ppc.land/instagram-content-becomes-searchable-on-google-starting-july-10/); [Metricool](https://metricool.com/instagram-indexing-on-google/)), so the first sentence of a caption also serves as a web search snippet. Socialinsider's analysis of 28.6M posts finds Reels engagement at 0.25% for **30–90-word captions**, against 0.20% for shorter or longer ones ([Socialinsider](https://www.socialinsider.io/blog/social-media-caption-length-best-practices/)). Hashtags are capped at **five** ([Social Media Today](https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/)). Mosseri says they "don't work" for reach and serve only as labels. Metricool's 24.4M-post study found that posts with any hashtag got 31.7% fewer views ([Metricool](https://metricool.com/press-release-instagram-study-2026/)). That finding is correlational, but it gives no reason to add more. The Graph API reference still says 30 hashtags, and how the cap is enforced on API captions is undocumented ([Meta](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)), which is one more reason to stay at three. For CTAs, Instagram judges intent: engagement bait is when "the end goal is to simply maximize the quantity of engagements". Open questions and genuine conversation are fine ([Social Media Today](https://www.socialmediatoday.com/news/instagram-clarifies-advice-single-word-ctas-longer-reels/718151/)). No study measures "send this to…" lines, so each CTA should fit its topic rather than being boilerplate. Caption template:

```
How does AirDrop send files without the internet?
AirDrop uses Bluetooth to find nearby Apple devices, then opens a direct
Wi-Fi link between them, so no router or mobile data is needed.
Send this to the friend who still emails photos to themselves.
Voice: AI text-to-speech. Script written and fact-checked by a human.
#techexplained #airdrop #iphonetips
```

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| C1 | The first caption sentence is the exact question in searchers' words, containing the main keyword. | OFF | H | [IG Search](https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works/), [PPC Land](https://ppc.land/instagram-content-becomes-searchable-on-google-starting-july-10/) |
| C2 | 30–90 words in this order: question → 2–3 plain sentences using 2–3 keyword variants → one CTA → AI disclosure → hashtags. | DATA | M | [Socialinsider](https://www.socialinsider.io/blog/social-media-caption-length-best-practices/) |
| C3 | Three specific hashtags (hard maximum five): one format tag plus one or two topic tags. No #fyp, #viral or #explore, and no hashtags in comments. | OFF + DATA | H (≤5) / M (3) | [SMT](https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/), [Metricool](https://metricool.com/press-release-instagram-study-2026/) |
| C4 | One CTA per Reel, tied to the topic: a targeted send, a utility save, or an open question. Rotate the types; never "comment YES" During experiment 11, "Follow for one of these every day." is the fourth type, used in pairs. | OFF + DATA → inf. | M | [SMT Jun 2024](https://www.socialmediatoday.com/news/instagram-clarifies-advice-single-word-ctas-longer-reels/718151/), [Metricool](https://metricool.com/press-release-instagram-study-2026/) |
| C5 | Any on-screen or spoken CTA lasts 2 s or less, comes after the payoff, and never appears in the first 3 s. | OPN | M | [Socialync](https://www.socialync.io/blog/short-form-video-structure-guide-2026) |
| C6 | Profile: public Creator account. Name field with keywords (e.g. "Tech Simple Explained · How tech works"). Bio states the promise in search words and includes the AI-narration note. Searchability stays on. | OFF | H | [IG Search](https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works/), [PPC Land](https://ppc.land/instagram-content-becomes-searchable-on-google-starting-july-10/) |
| C7 | Keep the topic signal consistent (everyday consumer tech), so that viewers' editable "Your Algorithm" topics and the ranking can place us. | OFF (feature) → inf. | L | [Keywords Everywhere](https://keywordseverywhere.com/news/instagram-algorithm-updates/) |
| C8 | Minor name clash: a YouTube channel called "Techolixa \| Tech Explained Simply" exists (no stats found). Don't use "Tech Explained Simply" verbatim as our display name, and keep a distinct visual identity. | OPN | L | [Channel mirror](https://invidious.tiekoetter.com/channel/UCXKRUbtiyIwzaSetb-Ns1Xg/playlists) |

## Every day at 18:00 German time, weekends included (was: every two days)

**Update 2026-11-22:** the owner moved the cadence to one Reel a day (7 per week, Buffer's 6–9 bucket: more reach per post and faster follower growth, as long as quality holds; see T1). The original reasoning for every two days follows. One Reel every two days averages 3.5 per week. That sits inside the 3–5 posts per week that Buffer's within-account study calls the "sweet spot": follower growth there was **more than double** the 1–2-post bucket, reach per post was about 12% higher, and weeks with no posts dragged growth down ([Buffer](https://buffer.com/resources/how-often-to-post-on-instagram/)). Mosseri says ranking keeps feeds from being flooded, so posting often is not penalised, and recency is weighted heavily ([Parasocial Magazine](https://www.parasocialmagazine.com/news/mosseri-names-four-instagram-ranking-principles-for-creators/)). The catch is the calendar. A 48-hour rhythm walks through the week (Tue, Thu, Sat, Mon, Wed, Fri, Sun…), so **3 of every 7 Reels land on Friday to Sunday**. Buffer and Sprout rank those days weakest ([Buffer](https://buffer.com/resources/when-is-the-best-time-to-post-on-instagram/); [Sprout Social](https://sproutsocial.com/insights/best-times-to-post-on-instagram/)). The fix is to keep the rhythm and change only the clock and the content. Hootsuite's data from 118 countries shows weekend peaks around Saturday 11:00 and 17:00 and Sunday 12:00–15:00 local time ([Hootsuite](https://blog.hootsuite.com/best-time-to-post-on-instagram/)), and our 18:00 German slot lands at 12:00 US Eastern. Most views also arrive within three days ([Metricool](https://metricool.com/press-release-instagram-study-2026/)), so a Saturday Reel still collects Monday traffic. Because topics are produced in advance, we can send the most shareable topics to Tuesday–Thursday slots and evergreen search topics to weekend slots. The studies disagree on hours: Later even puts the best Reels time at midnight local, using 2024 data ([Later](https://later.com/blog/best-time-to-post-on-instagram/)). All of them measure per-follower engagement on established accounts, which matters less for a zero-follower account fed by recommendations. Once we have followers, the in-app "Most active times" replaces these defaults.

| Slot | German time (CET/CEST) | US Eastern | US Pacific | UK | Basis | Use |
|---|---|---|---|---|---|---|
| **A (default)** | 18:00 | 12:00 | 09:00 | 17:00 | Buffer's Wed 12:00 top slot; Sprout's Tue–Thu midday windows; Hootsuite's Sun 12–15 | Every posting day, weekends included |
| B (test) | 15:00 | 09:00 | 06:00 | 14:00 | Buffer's Thu 09:00 top slot | Weekday A/B against A |
| C (test) | 00:30 (next day in Germany) | 18:30 | 15:30 | 23:30 | Buffer: "Reels do well in the evening" (formats pooled) | Weekday A/B; keep gaps between 42 and 54 h |
| W (test) | 21:00 Sat/Sun | 15:00 | 12:00 | 20:00 | Buffer's weekend 20–22 h local (UK); Hootsuite's Sun 12–15 (US) | Weekend-only test against A |

Germany and the UK change clocks on the same dates, so UK time is always German time minus 1 h. US Eastern is German time minus 6 h, except in the gaps between US and EU daylight-saving changes (**14–27 March 2027** and **31 October–6 November 2027**), when 18:00 German time is 13:00 ET and 10:00 PT. These slots don't serve Australia (04:00 AEDT) or India (22:30 IST). Add a test slot only if Insights shows a meaningful audience there.

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| T1 | **Updated 2026-11-22 (owner decision): one Reel every 24 hours.** Never skip a slot and never double-post to catch up. Keep at least 3 approved Reels in the queue (target 5–7). Buffer: 6–9 posts/week gave ~+18% reach per post and ~3.7× follower growth vs 1–2/week, "only if quality holds". | DATA + SETUP | H | [Buffer frequency](https://buffer.com/resources/how-often-to-post-on-instagram/) |
| T2 | Publish at 18:00 German time on every posting day, weekends included. | DATA → inf. | M | [Buffer](https://buffer.com/resources/when-is-the-best-time-to-post-on-instagram/), [Sprout](https://sproutsocial.com/insights/best-times-to-post-on-instagram/), [Hootsuite](https://blog.hootsuite.com/best-time-to-post-on-instagram/) |
| T3 | Weekends: keep the slot. Route evergreen search topics to Fri–Sun and the most shareable topics to Tue–Thu, and log the weekday of every Reel. | DATA → inf. | L | [Sprout](https://sproutsocial.com/insights/best-times-to-post-on-instagram/), [Metricool](https://metricool.com/press-release-instagram-study-2026/) |
| T4 | After about 20 Reels, compare slots. Once followers exist, switch to the in-app "Most active times". | DATA | M | [Sprout](https://sproutsocial.com/insights/best-times-to-post-on-instagram/), [Buffer](https://buffer.com/resources/when-is-the-best-time-to-post-on-instagram/) |
| T5 | Recheck audience-time conversions at every daylight-saving change in the US and the EU. | Calculation | H | — |

## Strangers come first; series, trials and collabs compound later

Instagram says each eligible Reel is first shown to "a small audience of people we think will enjoy it" and is widened "based on its engagement, not just the creator's follower count". It also says "creators of all sizes have an equal chance of breaking through" ([Instagram Creators](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through); [Instagram Creators, Jan 2025](https://creators.instagram.com/blog/the-latest-with-instagram?)). An equal chance is not an equal outcome: Metricool found **only 21% of accounts under 10,000 followers grew in 2026** ([Metricool](https://metricool.com/press-release-instagram-study-2026/)). Reports that new accounts stall near 200 views per Reel are anecdotal ([Creator Lane](https://creatorlanehq.com/blog/instagram-algorithm-2026-mosseri-vs-measured)). Our niche shows both how high a faceless channel can go and where there is room. Zack D. Films is faceless and animated, has **11.2M Instagram followers (+207K in 30 days) and posts about 34 times a week** ([CreatorDB](https://creatordb.app/creatorstats/zackdfilms/)). Kurzgesagt posts 3 times a week, mostly cut from long-form, and added 2K followers on 1.6M ([CreatorDB](https://creatordb.app/creatorstats/kurzgesagt/)). The how-it-works channels closest to our topics, such as Branch Education with 2.76M YouTube subscribers, show no sizable Instagram presence in the trackers ([CreatorDB](https://creatordb.app/creatorstats/brancheducation/)). That suggests room on Instagram for short-native, everyday-tech explainers. The top titles in the niche follow a few patterns: curiosity gaps ("How A Kid Redesigned The American Flag", 13.7M views), counterintuitive "Why…" claims, and "The uncomfortable truth about…". For us these become ideas like "Why your Wi-Fi is slower in the kitchen", which are still untested.

Trial Reels show a Reel to non-followers first and report results after about 24 h. They can be shared with followers automatically based on views in the first 72 h ([Instagram Creators](https://creators.instagram.com/blog/instagram-trial-reels)). Windsor exposes `trial_params`: `MANUAL` means graduating the trial in the app, and `SS_PERFORMANCE` means automatic graduation ([Meta](https://developers.facebook.com/docs/instagram-platform/content-publishing/)). **Eligibility is contested.** Mosseri's July 2025 expansion, as reported by Social Media Today and BetaNews, opened Trial Reels to **public accounts with at least 1,000 followers** ([Social Media Today](https://socialmediatoday.com/news/instagram-expands-access-trial-reels/752895/); [BetaNews](https://betanews.com/2025/07/14/instagram-opens-up-trial-reels-feature-to-more-creators/)). Several 2026 guides cite the Help Center as requiring **200 followers for professional accounts** ([Flowgent](https://flowgent.ai/blog/instagram-trial-reels); [Superprofile](https://superprofile.bio/guides/instagram-trial-reels)). Neither research pass could load the Help Center, and no source documents how the API responds for an ineligible account. At launch the conclusion is the same under either threshold: we can't use Trial Reels, and we don't need them yet, because a zero-follower account's normal Reels already go almost entirely to non-followers. They become useful once we have a follower base whose engagement signal is worth protecting. Mosseri says trials "are not going to hurt your account" ([Kontentino](https://www.kontentino.com/blog/does-scheduling-instagram-posts-hurt-reach/)).

Collabs are the strongest lever for borrowing another account's audience. In Emplifi's H1 2026 brand data, collab posts outperformed standard posts, and Reels benefited most ([Emplifi](https://emplifi.io/resources/instagram-collaborations-boost-organic-engagement/)). Windsor, however, exposes collaborators only for image and carousel posts. Views and follows are only loosely linked: one practitioner reports a Reel with 280,000 views that added almost no followers and one with 4,000 views that added 300 ([Lilach Bullock](https://www.lilachbullock.com/?p=99009)). Advice on running a series is opinion ([Social Media Examiner](https://www.socialmediaexaminer.com/?p=275800)), but a named series with a fixed cover template makes the profile grid read as a promise. Stories won't drive discovery at zero followers, and Mosseri says re-sharing posts to Stories doesn't meaningfully change reach ([Social Media Today](https://www.socialmediatoday.com/news/instagram-chief-debunks-popular-engagement-hack/816781/)).

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| G1 | Expect slow early numbers. Judge the first 20–30 Reels on ratios and trends, not views. | DATA + OPN | M | [Metricool](https://metricool.com/press-release-instagram-study-2026/), [Creator Lane](https://creatorlanehq.com/blog/instagram-algorithm-2026-mosseri-vs-measured) |
| G2 | Run a named series (e.g. "How it actually works #N") with a fixed cover template and opening line. Each episode is self-contained, with no "Part 2" splits. | OPN | L | [Social Media Examiner](https://www.socialmediaexaminer.com/?p=275800), [Lilach Bullock](https://www.lilachbullock.com/?p=99009) |
| G3 | Pick topics from devices people touch daily, framed with curiosity or stakes ("Why…", "What actually happens when…", "What's inside…"). Use a privacy angle only when it is factual. | DATA (benchmark titles) → inf. | L | [CreatorDB Zack D.](https://creatordb.app/creatorstats/zackdfilms/), [CreatorDB Kurzgesagt](https://creatordb.app/creatorstats/kurzgesagt/) |
| G4 | Trial Reels: send no `trial_params` before 200 followers. At 200, try one trial publish and log the result; if it is refused, retry at 1,000. Once it works, trial hook variants of a Reel that hasn't been published yet, graduate only one version (prefer `SS_PERFORMANCE`), and never publish the same file twice. | OFF + OPN (conflict) → inf. | M | [Creators trials](https://creators.instagram.com/blog/instagram-trial-reels), [SMT](https://socialmediatoday.com/news/instagram-expands-access-trial-reels/752895/), [Flowgent](https://flowgent.ai/blog/instagram-trial-reels) |
| G5 | Collabs: let the partner publish and invite us, publish that single Reel natively in the app, or run carousel collabs through Windsor. Approach 1–2 peer explainer accounts once we have about 10 Reels. | DATA + SETUP | M | [Emplifi](https://emplifi.io/resources/instagram-collaborations-boost-organic-engagement/), [Kontentino](https://www.kontentino.com/blog/does-scheduling-instagram-posts-hurt-reach/) |
| G6 | Reply in substance to early comments, and turn good questions into future topics. | OFF (endorsed) | M | [SMT Jun 2024](https://www.socialmediatoday.com/news/instagram-clarifies-advice-single-word-ctas-longer-reels/718151/) |
| G7 | Cross-post only the clean master file. **YouTube Shorts is live since 2026-11-23** (same file, same 18:00 slot; since 2026-12-04 Echo uploads and schedules each Short in YouTube Studio; Claude does no YouTube work). TikTok isn't automated yet (Windsor has no TikTok publish action). No other platform's watermark ever goes into an upload. | OFF | H | [Tubefilter](https://tubefilter.com/2021/02/10/instagram-reels-with-tiktok-watermark-less-discoverable/), [Creators 2024](https://creators.instagram.com/recommendations-and-originality) |
| G8 | Stories stay low priority until followers exist. After that, use them for topic polls and new-Reel reshares, not for discovery. | OFF (press) | M | [SMT](https://www.socialmediatoday.com/news/instagram-chief-debunks-popular-engagement-hack/816781/) |
| G9 | Turn on Instagram's content protection (copy detection, opened November 2026) once eligible, because our animations are easy to rip. | OFF (via tracker) | L | [Keywords Everywhere](https://keywordseverywhere.com/news/instagram-algorithm-updates/) |

## Windsor's free plan removes music, collab Reels and undo

Publishing through the API does not cost reach. Mosseri said in August 2026: "There's no difference in terms of your reach. You can schedule a Reel, or you can post it yourself" ([Kontentino](https://www.kontentino.com/blog/does-scheduling-instagram-posts-hurt-reach/)). The costs are missing features, and with Windsor's free plan and Instagram Login they shape the workflow more than any ranking factor does.

| Constraint | Consequence | What we do | Evidence |
|---|---|---|---|
| No deleting posts via the API | A published mistake stays live until someone deletes it manually in the app | Quality gate before every publish: checklist, primary-source facts, automated checks and Claude's own review; the owner gets a preview and can veto (#19) | SETUP |
| Instagram Login means no Meta Audio API | No licensed library or trending tracks | Royalty-free music mixed into the MP4, or voice only | SETUP + OFF ([Audio API](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api)) |
| No collaborators on video posts (images and carousels only) | Collab Reels can't come from our pipeline | Collab invite started by the partner, a native in-app publish, or carousel collabs | SETUP |
| No alt text for Reels (Meta's API doesn't support it either) | No screen-reader description | Burned-in captions of 100% of the narration, plus a descriptive caption | SETUP + OFF ([Meta](https://developers.facebook.com/docs/instagram-platform/content-publishing/)) |
| No AI-label field | "AI info" can't be set at upload | Disclose in caption and bio; add the label in the app afterwards if possible (A1, A2) | SETUP → inf. |
| `cover_url` (JPEG) overrides `thumb_offset` | We fully control the cover | Always send a designed cover | OFF ([Meta media ref](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)) |
| `share_to_feed` | Reels only, or Feed + Reels | Always `true`; "neither setting guarantees placement in the Reels tab" | OFF |
| `trial_params` `MANUAL` / `SS_PERFORMANCE` | Trials are possible once we're eligible; `MANUAL` needs the app | See G4 | SETUP + OFF |
| Size: Windsor 1 GB, Meta 300 MB and 3 s–15 min, GitHub 100 MB, jsDelivr 50 MB per repo ref | jsDelivr's limit is the one that binds | CRF 25 (≈5 MB per Reel), repo under 45 MB, videos deleted from `main` after publishing (V13) | SETUP + OFF |
| How the API enforces the hashtag cap is undocumented | A caption with more than 5 hashtags might fail or be truncated | Five at most, target three (C3) | OFF |

## Our analytics cover the named signals but not follows or retention curves

The Insights API gives us what we need for the three named signals: reach, views, average and total watch time, likes, comments, saves, shares and reposts per Reel, plus skip rate since December 2025 ([Meta for Developers](https://developers.facebook.com/blog/post/2025/12/03/instragram-api-updates/)). At account level we get follower counts and non-follower reach. Two things are missing. The first is the per-second retention curve, which Instagram presents as the way to find "the moments in your Reel that keep or lose your viewers' interest" ([Social Media Today](https://www.socialmediatoday.com/news/instagram-adds-retention-insights-reels/758464/)); it is only available in the app. The second is follows per Reel. Since there are no official benchmarks, the baseline is our own rolling median of the last 10–20 Reels ([Retensis](https://retensis.com/blog/instagram-reels-skip-rate-benchmarks-2026)). The cadence helps with attribution: with one Reel every 48 hours, the follower change between two publishes mostly reflects the newest Reel, mixed with the three-day tail of the previous one.

| KPI | Formula (API fields) | Read at | Provisional bar |
|---|---|---|---|
| Sends proxy | shares ÷ reach | 72 h and 7 d | Beat our median; this is the main KPI |
| Like rate | likes ÷ reach | 72 h | Our median |
| Watch time | avg watch time (s); avg watch time ÷ duration | 72 h | Rising trend |
| Hook | skip rate | 72 h | <30% provisional (OPN); act when >40% |
| Engagement rate | (likes + comments + saves + shares) ÷ reach | 72 h | Our median |
| Save rate | saves ÷ reach | 7 d | Our median |
| Replay proxy | views ÷ reach | 7 d | Compare Reels that loop with Reels that end on a CTA |
| Follow proxy | Δ followers from this publish to the next ÷ reach in that window | 48 h | Our median |
| Stranger share | account non-follower reach ÷ total reach | Weekly | Expect it near 100% early |

| ID | Rule | Evidence | Conf. | Sources |
|---|---|---|---|---|
| M1 | Pull metrics at 72 h and 7 d for every Reel, and log them next to its variables: hook type, length, slot, weekday, CTA type, topic, music yes/no. | DATA (3-day window) + SETUP | H | [Metricool](https://metricool.com/press-release-instagram-study-2026/) |
| M2 | Benchmark against our own rolling median, not vendor bands. | OPN | M | [Retensis](https://retensis.com/blog/instagram-reels-skip-rate-benchmarks-2026) |
| M3 | If skip rate is high, fix the first frame and first line. If skip rate is fine but watch % is low, fix the middle using the in-app retention curve. | OFF + OPN | M | [SMT retention](https://www.socialmediatoday.com/news/instagram-adds-retention-insights-reels/758464/) |
| M4 | Every week, screenshot the in-app retention curves of the best and worst Reel, note the second where the steepest drop happens, and check Account Status. | OFF | H | [SMT retention](https://www.socialmediatoday.com/news/instagram-adds-retention-insights-reels/758464/), [Ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained) |
| M5 | Change one variable per experiment, with at least 6 Reels per arm, and alternate the arms so trends over time don't skew the result. | Method | M | — |

## Conclusion

Instagram has removed most of the mystery from Reels ranking. For this channel, the hard part is not decoding the algorithm. It is turning out a stream of genuinely different, accurate, shareable explainers from a code pipeline that could easily repeat itself. That pipeline is our biggest asset and our biggest risk. It makes originality automatic and hook variants almost free, which suits a system that tests every Reel on strangers. It also drifts easily towards animated text slides and sameness from one episode to the next, the two patterns Instagram's rules and YouTube's 2026 policy single out. The AI voice is a disclosure question, not a reach question: the evidence suggests that quality, accuracy and honesty decide trust, and that the label itself costs nothing measurable.

Two implications change how we work. First, timing, hashtags and Trial Reels are minor while the account is small. The time that tuning them would take is better spent on the first three seconds and on a payoff worth sending. Second, the API misses follows per Reel and retention curves, so part of this playbook can't be automated. A weekly in-app review is the only way to see where viewers leave. With n = 1 account and high early variance, the alternating, one-variable experiments below are what will turn this borrowed evidence into our own.

## Pre-publish checklist

Every Reel must pass all items. Rule IDs point to the evidence above.

1. Script, graphics and voice are entirely ours, with no third-party clips, screenshots, product footage or copied UI artwork (E1).
2. Every factual claim has been checked against a primary source, and no health-effect or money claims go unsourced (E6).
3. The angle and visual idea are distinct from every earlier Reel, and this file has never been posted to Instagram (E7).
4. The hook promise is delivered in the video, and there is no engagement bait anywhere: video, caption or CTA (E5, C4).
5. Export is full-bleed 9:16 at native 1080×1920, with no borders and no tool watermark; our own logo is optional (E2, E4).
6. A moving diagram carries the explanation for most of the runtime, so the Reel is not "mostly text" (E3).
7. At t = 0 there is motion plus hook text, the voice starts immediately, and there is no intro sting or filler opener (V1).
8. With the sound off, the first 3 s still state the question or claim, and the payoff is promised by about 3 s (V1, V2).
9. Duration is 35–60 s, or up to 90 s if justified, and never 180 s or more (V4).
10. There is a meaningful visual change every 2–4 s, no static frame longer than about 5 s, and either three numbered steps that build up or a chain of 3–4 surprising facts, as the Reel's experiment arm says (V5, V6).
11. The payoff is a single sentence worth sending, and the Reel ends within 2 s of it with a loop or a micro-CTA of 2 s or less (S1, V7, C5).
12. A stranger understands the Reel without context: no callbacks, and every term is defined on first use (V8).
13. Burned-in captions cover 100% of the narration, are in sync and in high contrast, and sit on a separate layer from the headline text (V10).
14. All text and focal visuals sit inside x 65–1015 px and y 270–1250 px, with the lower-right button column clear (V11).
15. The voice is Piper en_US-ryan-high at its natural pace (`length_scale` 1.05, about 180 wpm). The whole render has been listened to, with every term pronounced correctly and no voice-delivered jokes (A4–A6).
16. Audio is present, and any music is royalty-free, licensed for commercial social use, mixed into the file and kept under the voice (A7).
17. The file is MP4 H.264 with yuv420p, 30 fps, closed GOP, faststart, AAC 48 kHz 128 kbps and ≤25 Mbps. It is under 20 MB, all files on `main` stay under 45 MB, and it plays from its public hosting URL (V13).
18. The cover JPEG is 1080×1920, sRGB and ≤8 MB, uses the series template, and has a 3–5-word keyword title inside the central ~1010×1350 px. Its public `cover_url` is set (V12).
19. Claude has reviewed the final render (frame sheets, transcript check) and sent the owner a preview; since 2026-11-23 the owner may watch it on a phone but no approval is required. Remember that it can't be deleted via the API (Windsor constraints).
20. The caption is 30–90 words: it opens with the question in search words, then 2–3 keyword sentences, one topic-specific CTA, the AI-voice line and three specific hashtags (five at most) (C1–C4, A1).
21. Publish parameters: `share_to_feed=true`, `cover_url` set, no `trial_params` until eligibility is confirmed, and `user_tags` only for real, relevant accounts (G4).
22. The slot is 18:00 German time (or the assigned test slot), 24 h after the previous Reel, the Reel is marked `ready` (or `approved`) in `docs/schedule.md` and not vetoed by the owner, and the slot has been checked against any daylight-saving gap (T1–T5).
23. The publishing log has the Reel's variables (hook type, length, slot, weekday, CTA type, topic, music), and the current follower count has been noted for the follow proxy (M1).
24. The topic passes the "your" test, the hook checks something viewers believe or do, and the answer gives a concrete number or rule they can use; the hook's claim is true and delivered, never bait (B1–B3, E5).


## Production lessons (Reels 001–010)

What two days of production taught us. Each point is now part of the pipeline,
the checklist or the scheduled tasks.

| ID | Lesson | Where it's enforced |
|---|---|---|
| L1 | Slowing Piper down (`length_scale` > 1.05) makes the voice drawn-out. Reel 002 (slowed) had a 78% skip rate vs. 46% for Reel 001 (natural); n = 2, so a hint only. Keep the natural pace and shorten the script instead. | `tts.py` default, CLAUDE.md §4 |
| L2 | Piper is not deterministic: the same line can be heard correctly in one take and wrong in the next ("sudoku" → "pseudo-coo", "saves" → "says"). Re-take before rewording; reword only if a word fails repeatedly, and test the new wording 3×. | Voice QA step |
| L3 | Whisper writes numbers as digits ("30", "2.4") and US spellings, so those "unheard" words are false alarms. Everything else must be heard. | Voice QA step |
| L4 | `T.word()` used to miss words with apostrophes and silently fall back to the segment start (Reel 002's ✗ came 0.5 s early). Fixed; `render.py` now warns on every miss. | `lib.js`, `render.py` |
| L5 | Anything the video claims on screen must be true in the frame itself: every "scans ✓" QR frame was decoded with two scanners. A torn code on a dark background scans only up to ~15–18% torn area, not the 20% that worked on white. | Topic-specific QA (`qa_scan.py`) |
| L6 | Absolute wording is often wrong: "It's your microwave" → "Often…", "no tracker in the box" → "Usually…", "phone and server never talk" → "the authenticator app never talks…", "set by the standard" → "recommended by the standard". Check every sentence for hidden absolutes. | Fact check |
| L7 | When the voice gets faster, fixed-time animations get too short to read (006's match lasted 0.8 s). Key animations to word times, and check the frame sheet after every re-voice. | Stills review |
| L8 | Overlays such as scan lines must stay thin and translucent, or paused frames stop being true (a QR code that no longer scans). | Stills review |
| L9 | `create_video_post` can time out while Instagram is still processing; the Reel appeared 2 minutes later. Never retry blindly. | CLAUDE.md §4, publish task |
| L10 | Windsor's YouTube upload was rate-limited three times; Zapier worked on a test, then returned 429 on its first real upload (003). A manual test upload is the quickest way to tell a channel problem from a tool problem, and scheduling in YouTube Studio avoids both. | CLAUDE.md §4 |
| L11 | The scheduled-task "dry run" text isn't delivered when a task fires into its own session, so the normal prompt runs. Only test the publish task on a day with no `ready` Reel. | Operations |
| L12 | jsDelivr refuses repos over 50 MB, so a daily queue of ~10 MB videos broke the hosting. CRF 25 halved the size; `main` holds at most ~8 unpublished videos. | V13, `check.py` |

## What our first breakouts taught us (Reels 013, 017, 021; 2026-12-05)

Every Reel before 017 stopped at or below the first test audience of about
100 strangers (most at 102–118; 002, 009, 010 and 008 at 14–61). 017 (Spotify Wrapped play counting) and 013 (dark mode) went past it
to about 1,000–1,300 within the first hours, and 021 (Listening Age) had 276
after 2.4 h. Almost all of our reach comes from non-followers (we have 2
followers), and the extra reach arrived within hours, then stopped (017: 1,260
at 24 h, 1,267 at two days). So the first viewers decide.

| Reel | Reach | Avg watch | Share of video watched | Skipped in first 3 s | Likes ÷ reach |
|---|---|---|---|---|---|
| 017 song plays | 1,267 | 18.4 s | 50% | 30% | 2.7% |
| 013 dark mode | 1,058 | 17.8 s | 43% | 46% | 2.9% |
| 021 listening age (at 2.4 h) | 276 | 17.2 s | 44% | 25% | 1.4% |
| 11 earlier Reels (median) | 105 | 6.5 s | 16% | 51% | 0% |

**What the three share and the earlier Reels lack:**
- They are about the viewer: their own Wrapped, the dark-mode switch on their
  own phone. The earlier Reels explain how a machine works (barcodes, login
  codes, noise cancelling), which is interesting but not about the viewer.
- The question tests something viewers believe or do ("Does dark mode really
  save battery?", "When does a song count as a play? Not when you press
  play."), and the answer is a rule or number they can apply (30 seconds;
  3–9% indoors vs about 40% at full brightness).
- Two of the three rode a moment everyone was talking about (Spotify Wrapped
  week, `#spotifywrapped`).
- 017 and 013 have no "Step one, two, three"; they run as a chain of
  surprising facts. 021 uses steps and still held viewers, so this is the
  weakest signal and is tested in experiment 10.

**What did not differ:** slot (010 and 008 also went live at 18:01 and
flopped), length (37–42 s), look, voice, cover template, CTA type and number
of hashtags. Why 009, 010 and 008 fell below the usual first test is unclear
from our data (002 had the slowed voice, L1).

**Update 2026-12-07:** 014 (Ctrl+Z, an older mechanism Reel with steps) went
live the day after the third breakout and stayed at the first test level (107
reach, 20% watched, 57% skipped at 15 h). So the account was not simply
"warmed up": each Reel is judged on its own first viewers. n = 1, a hint.

**Update 2026-12-14:** 024 (incognito, a B Reel) stayed at 98 reach with 66%
skipped at 15 h. Its twist answered the whole question in the first 3 s, so
there was nothing left to wait for. The breakouts gave only part of the answer
first and raised the next question ("Not when you press play"). Keep the twist
a partial answer (V5); n = 1, a hint.

**Update 2026-12-17 (D7):** Holding viewers is not enough on its own. 018
and 025 kept viewers as well as 023 (30–35% watched, 34% skipped) but drew
no likes and stayed near 110. The Reels that went far were timely (017, 021,
028) or an everyday debate (013) and drew likes. So B4 comes first: every
slot with a timely or seasonal hook gets one; evergreen B topics fill the
rest.

**Update 2026-12-21 (report, D4 closed as keep; D8, D9):** Six B Reels
against the six older Reels shown between them: median reach 138 vs. 103,
32% vs. 18% of the video watched, 40% vs. 56% skipped, 0.96% vs. 0% likes per
reach. The rules lift every Reel, so they stay the standard. The big jumps
still come from timely topics (D7) and from evergreen topics that draw likes:
023 (black screenshots, 275 reach) and 026 (is your speaker listening, 160)
were a shared annoyance and a shared worry, while the curiosity topics 022,
024 and 025 stayed at 99–117. Hence B5 (D9). Followers stayed at 2 through
about 7,000 reach, so a follow reason inside the Reels is now tested
(experiment 11, D8).

**Update 2026-12-29 (deep dive, D10, D11):** Our first-pool Reels are
average by vendor benchmarks (49% skipped vs. about 60–65%; 9.6 s watched
vs. about 8.5 s), and average stays at ~100. Breakouts and flops share one
template, and at 1 s only 5–7% of the frame carries content. So from 31 Dec:
frame 0 shows the viewer's own situation big and moving, and the answer is
spoken by second 8–10 (rules V14 and V15). Details:
`analytics/reports/2026-12-29-deep-dive.md`.

**Rules since 2026-12-05.** Only n = 3, so these are working rules: review
them in every two-weekly report.

| ID | Rule | Evidence | Conf. |
|---|---|---|---|
| B1 | **The "your" test.** Every topic is about something the viewer does, owns or sees right now (a setting on their phone, a result they just got, a daily habit), and the hook can be phrased with "you" or "your". A mechanism-only topic ("How does X work?") waits until it has such an angle. | OWN DATA (n = 3) | L–M |
| B2 | **Check a belief.** Prefer hooks that test something people assume or do ("Does X really…?", "When does X count?", "Is your X really…?") over a neutral "How does X work?". The twist in the first 3 s says the assumption is wrong or incomplete, and only primary sources may settle it. | OWN DATA (n = 3) | L–M |
| B3 | **A usable payoff.** The answer contains a concrete number or rule the viewer can check or use today, often on their own phone, and the Reel ends on a takeaway worth sending. | OWN DATA (n = 3) | L–M |
| B4 | **Topical first.** Moments everyone is talking about this week (annual features like Wrapped, launches, seasonal habits) keep priority through the fast lane (CLAUDE.md 6a). | OWN DATA (2 of 3) | M |
| B5 | **Evergreen = a shared worry or annoyance.** When no timely hook fits, pick something viewers worry about or are annoyed by and argue about (Is my phone listening? Why is my screenshot black? Does closing apps help?), not a curiosity about how a machine works. | OWN DATA (2 vs. 3, D9) | L |

Unchanged: the topic question as the first words and the on-screen title,
length, look, voice and the hard rules. B2 never turns into bait: the claim
in the hook must be true and answered in the video (E5).

## Open questions and experiments

1. **AI label mechanics:** can the in-app AI label be added to a Reel published through the API, and does it show prominently? Check on Reel #1. Then compare disclosure in the caption only with caption plus a 1 s on-screen "AI voice" end tag, measuring skip rate, watch time and comment sentiment.
2. **Hook type:** question vs surprising fact vs visual-first opener, measured by skip rate and average watch time, with at least 6 Reels per arm in alternating order.
3. **Length:** 35–45 s vs 55–70 s vs 90–120 s on comparable topics, measured by reach, total watch time and shares ÷ reach.
4. **Slot:** A (18:00) vs B (15:00) vs C (00:30) German time on weekdays, and A vs W (21:00) on weekends, measured by 72-h reach.
5. **Ending and CTA:** seamless loop vs send CTA vs save CTA vs open question, measured by views ÷ reach, shares ÷ reach, saves ÷ reach and comments ÷ reach.
6. **Music:** voice only vs a quiet royalty-free bed, measured by watch time and skip rate.
7. **Hashtags:** 0 vs 3, testing Metricool's correlational negative result on our own account.
8. **Trial Reels threshold:** at 200 followers, attempt one trial publish via Windsor and record the response; repeat at 1,000 if it is refused.
9. **Follow attribution:** does the 48-hour follower change track shares ÷ reach or views better? If neither does, follows depend on the profile and series more than on single Reels.
10. **Structure (since 2026-12-05):** three numbered steps (V5) vs a chain of 3–4 surprising facts without step labels (as in 013 and 017), on topics that pass B1–B3. Arms alternate in slot order, at least 6 Reels per arm, measured by average watch time, share of the video watched, skip rate and reach. The arm is logged in the publishing log's hook column (e.g. "question + twist · facts").
11. **Follow reason (since 2026-12-21, D8):** the one spoken CTA alternates in pairs in slot order: two new Reels end on "Follow for one of these every day.", the next two on a topic CTA (send, save or question). Pairs keep the follow arm from always meeting the same structure arm (experiment 10 alternates one by one). Measured by the follower change between the daily snapshots per 1,000 reach, plus shares and likes per reach; at least 6 Reels per arm. The caption's CTA line repeats the spoken one. A plain follow reason is not engagement bait (E5 lists "comment YES" and "tag 5 friends"); never promise anything the channel doesn't do.
