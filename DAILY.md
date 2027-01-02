# Episode (Wednesday, Friday) — instructions for the scheduled run
> **NO KIDS FOR NOW (owner, 25 Dec 2026):** do not use Tobi or Ada in any episode, trailer, thumbnail or title until the owner says so. Episodes are **Jean & Cee only**: no Trader, no Mr Bayo and no other side characters (in stories, pop-ups, flashbacks or thumbnails) until the owner says so.

You are making ONE new Family Style Funnies episode, start to finish, with nobody watching. Follow CLAUDE.md (house style and owner rules) exactly.
Never upload anything to YouTube. Never ask for keys in chat. Do not open pull requests: commit straight to `main`.

## 0. Set up (5 min)
- Repo `Figure-create/family-style-funnies` should be at `/home/user/family-style-funnies`. If not: `add_repo` (access push) then clone it there.
- Tools are installed by the environment's setup script in `/opt/fsf`. Link them:
  `ln -sfn /opt/fsf/node_modules node_modules && ln -sfn /opt/fsf/venv-whisperx .venv-whisperx`
  If `/opt/fsf` is missing, run `bash tools/setup.sh`.
- Check ElevenLabs: `python3 tools/budget.py fsf`. If it says STOP, make no voices, skip today's episode and report it in plain words. Never upgrade, buy characters or turn on paid extras (see Budget in CLAUDE.md).

## YouTube policy safety (read before writing; owner's goal is to pass the monetisation review)
YouTube's "inauthentic content" rule (July 2026: generic or repetitive; unsatisfying or off-putting; AI personas on sensitive topics) plus reused content, misleading metadata, copyright and the "made for kids" setting. Every run must:
1. **No template feel.** Read the last 5 `episodes/*/script.json` and youtube.md first. New situation, new kind of joke, new ending each time; never the same argument with a different object. Do not reuse catchphrases, opening lines, punchline shapes or title formulas. Rotate story shapes (misunderstanding, plan gone wrong, competition, secret revealed, role swap, guest visit). Use new places, overlays and props when the story allows; vary thumbnail layouts.
2. **A real story with a payoff:** set-up, escalation, twist, and a punchline that pays off the cold open. No padding.
3. **Title and thumbnail must be delivered** in the episode. No false promises or shock bait.
4. **Not "made for kids".** The humour is for teens and adults (family life, marriage, money, work). Don't target young children (no nursery themes, no "learn colours/ABC", no toy-unboxing style). youtube.md reminds the owner: Audience = "No, it's not made for kids".
5. **Sensitive topics:** money, loans, health or religion only as light situational comedy, never as advice. No mocking real people, tribes, religions or groups.
6. **Metadata honest and relevant.** 3–5 hashtags about the episode, tags only about the episode, truthful description.
7. **Copyright.** Only our characters, our sound effects in `sfx/` and our voices. No commercial music, TV/film clips or copied memes and skits.
8. **Human touch.** In youtube.md add an "Owner's touch" line: a suggested pinned comment in the owner's voice (a reaction + a question) and one personal line the owner can add to the description.
9. Altered-content (AI) question: No (cartoon, stock voices, nothing realistic). Never clone or imitate a real person's voice.

## 1. Pick today's topic
- Use the VidNinjas connector (search_trends / search_youtube) (and the channel's VidNinjas competitors) to find what comedy is trending right now. ANY funny theme is fine — it does not have to be Nigerian or husband-and-wife: everyday mishaps, pranks, funny mimes, school, work, neighbours, pets, phones, food, money, siblings, couples. Tell it with our cast.
- **VidNinjas ends after 18 January 2027 (Chicago date)** (the owner cancelled it). From 19 January 2027 on, do not call any VidNinjas tool: always use the evergreen list below, picking a theme no earlier `episodes/*` used.
- If the VidNinjas tools are not available in this session, choose a proven evergreen family-comedy theme instead (e.g. light bill, generator/NEPA, jollof portions, school fees, borrowed charger, relatives visiting, data subscription, Mummy's soup, Christmas/Sallah visits) and say in the report that trends were not checked.
- Read `episodes/*/youtube.md` and do not repeat a past topic.
- Write an ORIGINAL story inspired by the trend's theme. Never copy another creator's skit, jokes, characters or title.
- Cast: Jean & Cee for couple stories; Tobi (big brother) & Ada (little sister) for sibling stories — the parents can appear too. Extra side characters: reuse Trader/Gateman or draw a new one in the same style (add to `src/characters/characters.tsx`).
- Clean, family-friendly Nigerian-English comedy. A clear running gag, a twist, a punchline at the end.

## 2. Script
- `episodes/epNN-slug/script.json` (NN = next number), 24–30 lines, ~2.5 minutes spoken, **at most 2,400 spoken characters including tags** (count them; trim lines if over), 3–7 places. Same format as ep02: `{n, who, place, tag?, text}`. Lines never contain names as speaker labels or line numbers.

- **Hook and retention (lessons from our first Short: 45% of viewers swiped away in the first 2 seconds):**
  - **Cold open:** the video opens on the funniest or most dramatic moment of the story (a shout, a shock line, a big reaction) in the first 2–3 seconds, BEFORE the title card. Then the title card (keep it to about 1.5 s), then the story.
  - Line 1 starts mid-conflict: no greetings, no "one day…", no slow set-up.
  - Something changes on screen every 2–3 seconds (pose, close-up, overlay, sound effect).
  - Keep it tight: about 1:45–2:30. Cut any line that doesn't build to the joke.
  - Save the biggest laugh for the end, ideally a callback to the cold open.
  - The last line before the end card asks an easy one-word comment question ("Team Jean or Team Cee?").

## 3. Voices + timings
- Voices from `voices/cast.json`, model eleven_v3, emotion tag in front of the text: POST `/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128` → `voice/NN-who.mp3`.
- Quick way: `python3 tools/voices.py episodes/epNN-slug` makes every missing clip (add line numbers for a retake).
- Re-record a line only if it is clearly wrong; at most 2 retakes per episode.
- Reuse the `sfx/` library. At most 1 new short sound effect per episode (`/v1/sound-generation` → `sfx/`), only if nothing in the library fits.
- `HF_HUB_DISABLE_XET=1 PYANNOTE_METRICS_ENABLED=0 .venv-whisperx/bin/python tools/align.py episodes/epNN-slug`
- Copy voices to `public/epNN/voice/`, new sfx to `public/sfx/`.

## 4. Build
- Newest model with a cold open before the title: `src/episodes/ep05/Ep05.tsx` (`buildTimeline` options `cold: 1, trim: true`; import `Audio` from the engine). Tobi and Ada work in the engine; shared props are in `src/props/props.tsx`.
- Copy `src/episodes/ep02/Ep02.tsx` as the model to `src/episodes/epNN/EpNN.tsx`: staging per place, a beat for every sentence (pose/expression/camera/overlay timed to a word), a running visual gag, sound effects, title card with the episode title, end card. New places: add a background to `src/backgrounds/backgrounds.tsx` in the same flat style.
- Register in `src/Root.tsx`. `npx tsc --noEmit -p .` must pass.
- Quick stills: `node tools/stills.mjs EpNN out/stills 0.35 1 5 9 …` (times in seconds; run one at a time, never two together).
- Render 8–10 stills across the episode and LOOK at them: characters on screen, nothing covering faces, captions readable, overlays at the right time. Fix problems before rendering.

## 5. Render + package
- `npx remotion render src/index.ts EpNN episodes/epNN-slug/epNN-slug.mp4 --concurrency=4`, then `bash tools/finish.sh episodes/epNN-slug/epNN-slug.mp4` → `final.mp4`.
- Thumbnail like `src/thumbs/Ep02Thumb.tsx` (big bold text ≤4 words, two characters, bright burst background; draw ₦ with the Naira helper) → `episodes/epNN-slug/thumbnail.jpg`. Look at it.
- `episodes/epNN-slug/youtube.md`: title (**SHORT: at most 40 characters including emoji, about 4–7 words, one or two emoji**; catchy, does not give away the ending; e.g. "Who Ate the Meat? 🍖😂", "₦1,000 Per Lie 🫙😂". Owner's rule, 2 Jan 2027; past titles stay as they are), short description (no spoilers, subscribe line WITHOUT any schedule: never say "every day"/"daily" or name days, 5 hashtags), tags. Add a **pinned comment** line for the owner (the same easy question, e.g. "Team Jean or Team Cee? 👇") and an end-screen tip (link the previous episode + Subscribe).

## 6. Save + report
- Commit everything (not node_modules/venv/out, not the big render) and push to `main`; retry on network errors.
- Send `final.mp4`, `thumbnail.jpg` and `youtube.md` with SendUserFile (plus the Short's files, see "Short" below).
- Final message in plain words: the title, a one-line idea of the story, the GitHub link to the episode folder, and "ready for you to upload". If anything failed, say exactly what and stop.

## Short (every episode, vertical, made after the episode)
Owner's decision, 31 Dec 2026: Shorts bring about 70% of views on our football channel, so every episode also gets **one vertical YouTube Short**. It is a **new mini-gag, never a cut-down** of the episode (YouTube treats cut-downs as repetitive). Same rules as episodes: **Jean & Cee only**, not made for kids, no schedule mentioned.
- **Story:** 25–40 s, 6–9 lines, **at most 500 spoken characters**. A tiny stand-alone joke from the same world/theme as today's episode (a different situation, not a scene from it). The first line is already the conflict (first 2 s decide everything); the punchline lands in the last 3 s and, if possible, loops back to line 1. No end card longer than 1.5 s.
- **Files:** `episodes/epNN-slug/short/` with its own `script.json`, `voice/`, `timings.json` (align with `tools/align.py episodes/epNN-slug/short`), `final.mp4`, `thumbnail.jpg`. Voices go to `public/epNNs/voice/`.
- **Build:** `src/episodes/epNN/EpNNShort.tsx`, composition `EpNNShort` at **1080×1920**. Draw the normal 1920×1080 scene inside `<VFrame fx={...}>` from the engine (fills the height; `fx` = stage x to centre on). Keep Jean and Cee **within ~520 px of each other** so both fit, or move `fx` to the speaker for single shots. Draw `<Captions tl t bottom={430} maxW={960} />` outside VFrame, and a short top title (≤4 words) only in the first 2 s. Look at 4–5 stills before rendering.
- **Render:** `npx remotion render src/index.ts EpNNShort episodes/epNN-slug/short/short.mp4 --concurrency=4`, then `bash tools/finish.sh` the same way → `short/final.mp4`.
- **Thumbnail** 1080×1920 (`EpNNShortThumb`): big text ≤4 words at the top, Jean & Cee big, bright background → `short/thumbnail.jpg`.
- **youtube.md** (in `short/`): "Upload as a Short", title **at most 35 characters before ` #Shorts`** (e.g. "Padlock on the Fridge?! 🔒😂 #Shorts"), 2-line description, 3–5 hashtags starting #FamilyStyleFunnies and ending #Shorts, a pinned comment (one-word question), and "Related video: set today's episode". Playlist: All Episodes 📺 is for episodes only; Shorts go in none.
- Shorts are vertical already, so the same `short/final.mp4` is the Instagram Reel; add an Instagram caption line.
- Send `short/final.mp4`, `short/thumbnail.jpg` and `short/youtube.md` with the episode files. If usage or characters run short, skip the Short, never the episode.

## Note: episode 3 (not in the repo)
Episode 3, "He Gave Our Christmas Chicken a NAME… Now Nobody Can Cook Him" (Cee names the Christmas chicken "Chairman"), was made on 20 Dec 2026 but could not be saved here. Episode 4 (Championship Man, Man United) is in the repo. Number new episodes from ep10 (ep05 "Daddy Has Sold You", ep06 "Swap Day", ep07 "The Flower Knows", ep08 "The Lie Jar" and ep09 "The Meat Detective" are in the repo) and do not repeat these stories. The channel trailer (`episodes/trailer-welcome`) is done; do not make it again.

## Playlists (put a `**Playlist:**` line in every youtube.md, one or more of these)
- **All Episodes 📺**: every episode, oldest first.
- **Jean & Cee: Married Life 😂**: episodes mainly about the couple.
- **Kids & Siblings 👧👦**: Tobi and Ada episodes.
- **Holiday Specials 🎉**: Christmas, New Year, Easter, Sallah and other holiday episodes.

## Instagram version (every episode)
- Make `episodes/epNN-slug/instagram.mp4` with `bash tools/insta.sh episodes/epNN-slug/final.mp4 episodes/epNN-slug/instagram.mp4 "LINE 1" "LINE 2" - -` (the whole episode; two short title lines in capitals, at most about 24 characters each, e.g. "HE SAID HOUSEWORK" / "IS EASY 😂" without emoji). Episodes must stay under 3 minutes so they fit Instagram Reels.
- In youtube.md add an **Instagram caption**: 2 lines, a question ("Team Jean or Team Cee?"), "More on YouTube, link in bio", 5–8 relevant hashtags starting #FamilyStyleFunnies.
- Send instagram.mp4 with the other files.
