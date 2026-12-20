#!/usr/bin/env python3
"""ElevenLabs budget gate shared by both channels (same Creator plan, 121,000 characters a month).

Usage:
  python3 tools/budget.py fsf    [chars]  # Family Style Funnies daily episode (cap 2400)
  python3 tools/budget.py pundit [chars]  # The Numbers Pundit Monday/Thursday video (cap 3000)
  python3 tools/budget.py trend  [chars]  # The Numbers Pundit Wednesday trending video (cap 1500)

Exit 0 = OK to voice; exit 1 = STOP (skip the episode and report; never upgrade or buy more).
Priority when characters run short: Monday/Thursday football first, then the daily cartoon,
and the Wednesday trending video is dropped first.
  - fsf keeps back characters for every Monday/Thursday/Wednesday football video before the reset.
  - pundit keeps back nothing.
  - trend keeps back every future cartoon and Monday/Thursday video before the reset.
"""
import datetime as dt
import json
import subprocess
import sys

CAPS = {"fsf": 2400, "pundit": 3000, "trend": 1500}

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
        reserve += CAPS["pundit"] if wd in (0, 3) else CAPS["trend"] if wd == 2 else 0
    elif who == "trend":
        reserve += CAPS["fsf"] + (CAPS["pundit"] if wd in (0, 3) else 0)
    day += dt.timedelta(days=1)

print(f"ElevenLabs: {used:,} of {limit:,} used, {left:,} left, resets {reset:%d %b %Y}.")
print(f"This {who} episode: up to {need:,}; kept back for later episodes: {reserve:,}.")
if left < need + reserve:
    print("STOP: not enough voice characters left this month. Do not upgrade or buy more; skip this episode and report.")
    sys.exit(1)
print("OK to voice.")
