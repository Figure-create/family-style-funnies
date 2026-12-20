# Plan: "Jean Lent Her Husband Two Hundred Thousand Naira And Complained About It Every Day"

## The cast (same in every episode)
| Character | Look (from the "I'm Not Hungry" video) | ElevenLabs voice |
|---|---|---|
| Jean (wife) | Straight black bob with bangs, sleepy eyes, lilac sweater, dark leggings, fluffy slippers | Rho |
| Cee (husband) | Messy dark-brown spiky hair, big round eyes, green hoodie with white strings, jeans, white sneakers | Obinna |
| Trader (market woman) | Head tie (gele), bright wrapper, apron with money pouch | Mama Adunni |
| Gateman / Mister Bayo | Older man, cap, khaki uniform, moustache | Opsy |

Style: flat 2D cartoon with thick black outlines, warm colours, simple shapes. Not anime.
Video: 1920×1080, 30 frames a second, about 2 min 30 s.

## How it gets built
1. **Voices:** one MP3 per script line, from ElevenLabs. Names and line numbers are never read out.
2. **Timing:** WhisperX gives the exact time of every word in every clip.
3. **Visuals:** each sentence gets its own shot. Mouths move only while a word is being spoken, and key words trigger the gag on screen (see below).
4. **Sound effects:** made with ElevenLabs sound effects, timed to the word they belong to.
5. **Render:** Remotion makes the MP4. You watch it and send fixes like "at 0:42, make Cee look more annoyed."

## The running gag
Every time someone says "two hundred thousand naira", a counter pops up in the corner: **"₦200,000 mentioned: 1… 2… 3…"** with a cash-register *ka-ching*. It ends in a big pile-up when Cee pays her back.

## Scenes, shot by shot
| Lines | Place | What we see | Sound effects |
|---|---|---|---|
| 1–3 | At home, living room | Jean on the sofa with her phone. On line 1, a phone screen pops up: "Credit alert: ₦200,000". Cee hugs her on line 2. On line 3, Jean points at him: "Remember it." | Bank alert ding, soft room tone |
| 4–9 | The market | Busy stalls, colourful handbags. Close-up of the handbag with a "₦20,000" price tag. Cee deadpans on line 5. The Trader leans in on line 7 and puts a hand on her chest in sympathy on line 9. | Market crowd, cash register on "two hundred thousand" |
| 10–12 | Shoe shop | A wall of shoes. On line 11, a cut-away shows Jean's closet at home bursting with 40 shoes. | Shop bell, closet doors bursting open |
| 13–18 | Outside the church | Shiny new car, church building behind. "Jean, this is the church" gets a holy light glow. The Gateman salutes, then joins the complaint. Cee's jaw drops on line 18. | Church bells, organ sting, gate creak |
| 19–20 | Walking away from church | Cee pleads. Jean turns away and talks to her handbag ("my money"). | Footsteps, small comic "hmph" sting |
| 21–25 | Electronics shop | A sad, wobbly ceiling fan. On line 22, Cee snaps ("Enough!"), the screen shakes and zooms. He taps the phone and "Transfer successful ₦200,000" flies across. Jean looks lost on line 25. | Fan whirr, record scratch on "Enough!", phone taps, big whoosh and ding |
| 26–27 | On the road (driving) | Car window view, a fancy car passes. Cee looks up and prays on line 27. | Traffic, car horn, heavenly "aaah" |
| 28–29 | On the road, ending | Jean delivers her moral with sparkles. Cee's last line, then the end card: "Family Style Funnies" with a subscribe reminder. | Gentle sting, end jingle |

## Files
- `CLAUDE.md` — the house style rules, so every episode looks and sounds the same
- `voices/cast.json` — which ElevenLabs voice plays which character
- `episodes/ep02-naira-loan/` — script, voice clips, word timings, and the finished MP4
- `src/characters/` — Jean, Cee, Trader and Gateman as reusable drawn characters

## Before the build, I'll ask you about
- Making a matching 60-second vertical Short (optional)
- Background music (optional, quiet)
