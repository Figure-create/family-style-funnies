"""Makes the voice clips for a script: python3 tools/voices.py episodes/epNN-slug [line numbers...]
Skips clips that already exist, unless their line numbers are given (a retake). The key is added by the environment."""
import json, os, sys, urllib.request, time
ep = sys.argv[1]; redo = {int(x) for x in sys.argv[2:]}
cast = json.load(open("voices/cast.json")); used = 0
os.makedirs(f"{ep}/voice", exist_ok=True)
for l in json.load(open(f"{ep}/script.json")):
    f = f"{ep}/voice/{l['n']:02d}-{l['who'].lower()}.mp3"
    if (redo and l["n"] not in redo) or (not redo and os.path.exists(f)): continue
    text = (f"[{l['tag']}] " if l.get("tag") else "") + l["text"]; c = cast[l["who"]]
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{c['voice_id']}?output_format=mp3_44100_128",
        json.dumps({"text": text, "model_id": c["model"]}).encode(), {"Content-Type": "application/json", "xi-api-key": "from-environment"})
    data = urllib.request.urlopen(req, timeout=120).read()
    open(f, "wb").write(data); used += len(text); print(f, len(data)); time.sleep(0.3)
print("characters sent:", used)
