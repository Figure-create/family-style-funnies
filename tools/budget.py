#!/usr/bin/env python3
"""ElevenLabs budget gate shared by both channels (same Creator plan, 121,000 characters a month).

Weekly plan (about 20,800 characters a week):
  The Numbers Pundit: Monday long round-up (cap 10,000), Thursday preview (cap 3,000),
                      short videos on Sunday and Wednesday (cap 1,500 each).
  Family Style Funnies: Wednesday and Friday (cap 2,400 each).

Usage:
  python3 tools/budget.py long   [chars]  # Numbers Pundit Monday long video (cap 10000)
  python3 tools/budget.py pundit [chars]  # Numbers Pundit Thursday preview (cap 3000)
  python3 tools/budget.py short  [chars]  # Numbers Pundit short video, Sunday/Wednesday (cap 1500; "trend" = same)
  python3 tools/budget.py fsf    [chars]  # Family Style Funnies episode, Wednesday/Friday (cap 2400)

Exit 0 = OK to voice; exit 1 = STOP (skip the episode and report; never upgrade or buy more).
Priority when characters run short: Monday and Thursday football first, then the cartoon;
the short football videos are dropped first.
  - long and pundit keep back nothing.
  - fsf keeps back every future Monday and Thursday football video before the reset.
  - short keeps back every future Monday/Thursday football video and cartoon before the reset.
"""
import datetime as dt
import json
import subprocess
import sys

CAPS = {"fsf": 2400, "long": 10000, "pundit": 3000, "short": 1500, "trend": 1500}
FSF_DAYS = (2, 4)  # Wed, Fri
MAIN = {0: CAPS["long"], 3: CAPS["pundit"]}  # Mon long video, Thu preview

who = sys.argv[1] if len(sys.argv) > 1 else "fsf"
need = int(sys.argv[2]) if len(sys.argv) > 2 else CAPS[who]
if need > CAPS[who]:
    print(f"STOP: this episode needs {need} characters, over the {CAPS[who]} cap. Shorten the script.")
    sys.exit(1)

raw = subprocess.run(["curl", "-s", "https://api.elevenlabs.io/v1/user/subscription"],
                     capture_output=True, text=True).stdout
d = json.loads(raw)
used, limit = d["character_count"], d["character_limit"]
left = limit - used
reset = dt.datetime.fromtimestamp(d["next_character_count_reset_unix"], dt.timezone.utc)
today = dt.datetime.now(dt.timezone.utc)

reserve = 0
day = today.date() + dt.timedelta(days=1)
while day < reset.date():
    wd = day.weekday()  # Mon=0 ... Sun=6
    if who == "fsf":
        reserve += MAIN.get(wd, 0)
    elif who in ("short", "trend"):
        reserve += (CAPS["fsf"] if wd in FSF_DAYS else 0) + MAIN.get(wd, 0)
    day += dt.timedelta(days=1)

print(f"ElevenLabs: {used:,} of {limit:,} used, {left:,} left, resets {reset:%d %b %Y}.")
print(f"This {who} episode: up to {need:,}; kept back for later episodes: {reserve:,}.")
if left < need + reserve:
    print("STOP: not enough voice characters left this month. Do not upgrade or buy more; skip this episode and report.")
    sys.exit(1)
print("OK to voice.")
