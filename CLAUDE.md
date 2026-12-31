# Family Style Funnies — house rules
> **NO KIDS FOR NOW (owner, 25 Dec 2026):** do not use Tobi or Ada in any episode, trailer, thumbnail or title until the owner says so. Episodes are **Jean & Cee only**: no Trader, no Mr Bayo and no other side characters (in stories, pop-ups, flashbacks or thumbnails) until the owner says so.

Faceless 2D cartoon comedy channel. Every episode must look and sound the same.

## Owner rules (always follow)
- Never ask the owner to type API keys or passwords in chat. Name the connector or the secure credential form instead.
- Never publish or upload anything to YouTube. The owner uploads.
- Ask before big or irreversible steps.
- Explain in plain words; the owner is new to YouTube. Fixes come in plain English with timestamps (mm:ss).

## Budget (owner's rule: never pay more)
- Stay on the current plans: Claude as is, ElevenLabs Creator (121,000 characters a month, shared by both channels), VidNinjas until 18 Jan 2027 (cancelled; not renewed). Never upgrade, buy extra characters, or turn on paid extras.
- Run `python3 tools/budget.py fsf` before making voices; on STOP, skip the episode and report.
- Caps: Family Style Funnies episode (Wed/Fri) ≤ 2,400 characters plus ≤ 500 for its vertical Short (2,900 a run; budget.py `fsf` checks 2,900); The Numbers Pundit (Plan A): Monday long video ≤ 10,000, Thursday ≤ 5,000, Sunday/Wednesday 3 vertical Shorts ≤ 2,000 a run. Unused characters expire at the monthly reset (the 19th), so budget.py also reports spare characters. budget.py keeps characters back by priority (Mon/Thu football, then the cartoon; the short football videos are dropped first). The owner's main focus is The Numbers Pundit. At most 2 retakes and 1 new sound effect per episode.

- **Every episode also gets one vertical Short** (a new mini-gag, Jean & Cee only, never a cut-down). Steps in DAILY.md "Short".
- **YouTube policy safety:** follow the section in DAILY.md on every episode (no template feel, real payoff, not made for kids, honest hashtags, human touch).

## Look
- Flat 2D cartoon, NOT anime. Thick dark outlines (`K = #1E1A1A`, 3–6px), flat colours, no gradients, soft drop shadows only on UI cards.
- 1920×1080, 30 fps, MP4 (h264). Fonts: Fredoka 600/700 (titles, labels), Nunito 800 (captions). Fonts are local in `public/fonts`.
- Characters are drawn in code: `src/characters/characters.tsx`. Never redraw them differently; add poses there.

| Character | Who | Look | Voice (ElevenLabs, model eleven_v3) |
|---|---|---|---|
| Jean | wife | straight black bob with bangs, sleepy eyes, lilac sweater `#B9A3D8`, dark leggings, skin `#F0C9A4` | Rho – Stories & Podcast `Obry8zWnqii5oX5Qsllx` |
| Cee | husband | messy spiky dark-brown hair, big round eyes, green hoodie `#4C9A3C` with white strings, jeans `#3F6FB0`, white sneakers, skin `#E2A46C` | Obinna `ideEOMYLgcyF9rr94ycz` |
| Trader | market woman | orange gele, green wrapper with yellow stripes, apron | Mama Adunni `QZLbid8N3SmCTwflu4O4` |
| Gateman | Mr Bayo | navy cap, khaki shirt, moustache | Opsy `fBizZjYTVceAcGl7nSqR` |
| Tobi | big brother (~15) | low-cut fade, orange jersey #7 `#F08A24`, grey shorts, red sneakers, skin `#B97A4E` | Chinedu – Warm Nigerian Ad `FwuHn0Eo7p0DRprtUd4I` |
| Ada | little sister (~10) | two afro puffs with pink bobbles, lashes, pink dress `#F27BA6` with white collar, yellow sandals, skin `#A86A40` | Ashley Ajayi – Gentle Young Female `iaWnHkEuR3TZB2Ylu2WG` |

Voices live in `voices/cast.json`. Name colours in captions: Jean `#9B85BD`, Cee `#3F8A33`, Trader `#E8762D`, Gateman `#2C3E6B`.

## Episode format
- 2–3 s cold open (funniest moment) → ~1.5 s title card ("Family Style Funnies" + episode title) → scenes → 5 s end card with subscribe line + jingle.
- Yellow place label top-left at each new place. Word-by-word captions at the bottom (spoken word dark, rest grey).
- Camera: wide at each new place, gentle push-in on the speaker, close-ups on punchlines.
- New visual per sentence: pose/expression change, overlay (price tag, bubble, phone card), or camera move, timed to the word.
- Sound: voice at 1.0, effects ~0.6, ambience 0.15–0.25. Effects library in `sfx/`.
- Voice-over never reads names or line numbers. Emotion tags like `[sad]` go in `tag` and are not spoken.

## Workflow (per episode, in `episodes/epNN-slug/`)
1. `script.json`: `[{n, who, place, tag?, text}]`.
2. Voices: ElevenLabs TTS per line → `voice/NN-who.mp3` (key comes from the environment's network secret for api.elevenlabs.io; never in files).
3. Word timings: `.venv-whisperx/bin/python tools/align.py episodes/epNN-slug` → `timings.json` (aligns against the known script text).
4. Copy voices to `public/epNN/voice/`. Write `src/episodes/epNN/EpNN.tsx` (staging + beats + effects) using `src/engine/engine.tsx`; register in `src/Root.tsx`.
5. Check stills: `npx remotion still src/index.ts EpNN out/x.jpg --frame=N --scale=0.5`.
6. Render: `npx remotion render src/index.ts EpNN episodes/epNN-slug/epNN-slug.mp4 --concurrency=4`.

## Environment notes
- Remotion uses the preinstalled Chrome (`remotion.config.ts`); remotion.media and Google Fonts are unreachable from the browser.
- WhisperX: env `HF_HUB_DISABLE_XET=1`, align model `facebook/wav2vec2-base-960h`; NLTK punkt_tab installed manually in `/root/nltk_data`.
- The cloud container is temporary: the venv and node_modules must be reinstalled in a new session unless a setup script or repo is saved.

## Starting a new session (restore)
1. Use the "Family Style" cloud environment (it has this repo, the ElevenLabs key and the setup script): its setup script installs Remotion and WhisperX into `/opt/fsf`.
2. Upload `family-style-funnies-backup.zip` and unzip it into `/home/user/family-style-funnies`.
3. Link the tools: `ln -s /opt/fsf/node_modules node_modules && ln -s /opt/fsf/venv-whisperx .venv-whisperx`
   (no setup script? run `bash tools/setup.sh` instead).
4. ElevenLabs key: saved as a network secret on the environment (header `xi-api-key`); if missing, ask via the secure credential form, never in chat.

## Scheduled episodes
- Two ~2.5 min episodes a week, Wednesday and Friday: scheduled run at 8:30 pm US Central (America/Chicago). Steps in DAILY.md. Never mention the posting schedule in videos or descriptions.
- Cast: Jean & Cee mostly; Tobi & Ada for sibling-themed trends.
- Topic: a trending comedy theme (VidNinjas until 18 Jan 2027, then an evergreen theme), turned into an ORIGINAL script (never copy another creator's skit).
- Deliver video + thumbnail + title + description + tags; the owner uploads to YouTube themselves.
