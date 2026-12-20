#!/usr/bin/env python3
"""ElevenLabs budget gate shared by both channels (same Creator plan, 121,000 characters a month).

Usage:
  python3 tools/budget.py fsf  [chars_needed]   # Family Style Funnies daily episode (default 2400)
  python3 tools/budget.py pundit [chars_needed] # The Numbers Pundit video (default 3000)

Prints the balance and exits 0 if it is OK to voice, 1 if not (then stop and report: never upgrade or buy more).
A Family Style Funnies run must also leave 3,000 characters for every Monday/Thursday
Numbers Pundit video still to come before the monthly reset.
"""
import datetime as dt
import json
import subprocess
import sys

CAPS = {"fsf": 2400, "pundit": 3000}
PUNDIT_RESERVE = 3000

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
if who == "fsf":
    day = today.date() + dt.timedelta(days=1)
    while day < reset.date():
        if day.weekday() in (0, 3):  # Monday, Thursday
            reserve += PUNDIT_RESERVE
        day += dt.timedelta(days=1)

print(f"ElevenLabs: {used:,} of {limit:,} used, {left:,} left, resets {reset:%d %b %Y}.")
print(f"This {who} episode: up to {need:,}; kept back for Numbers Pundit videos: {reserve:,}.")
if left < need + reserve:
    print("STOP: not enough voice characters left this month. Do not upgrade or buy more; skip this episode and report.")
    sys.exit(1)
print("OK to voice.")
