"""Times every word of every voice clip in an episode, using the known script text.
Usage: .venv-whisperx/bin/python tools/align.py episodes/<episode>
Writes <episode>/timings.json and prints any clip whose spoken words don't match the script."""
import json, os, re, sys, difflib
os.environ.setdefault("HF_HUB_DISABLE_XET", "1"); os.environ.setdefault("PYANNOTE_METRICS_ENABLED", "0")
import whisperx
ep = sys.argv[1]
script = json.load(open(f"{ep}/script.json"))
align_model, meta = whisperx.load_align_model(language_code="en", device="cpu", model_name="facebook/wav2vec2-base-960h")
asr = whisperx.load_model("small", "cpu", compute_type="int8", language="en")
norm = lambda s: re.sub(r"[^a-z ]", "", s.lower().replace("-", " ")).split()
out = []
for l in script:
    f = f"{ep}/voice/{l['n']:02d}-{l['who'].lower()}.mp3"
    audio = whisperx.load_audio(f); dur = len(audio) / 16000
    heard = " ".join(s["text"] for s in asr.transcribe(audio, batch_size=4)["segments"])
    ratio = difflib.SequenceMatcher(None, norm(l["text"]), norm(heard)).ratio()
    res = whisperx.align([{"text": l["text"], "start": 0.0, "end": dur}], align_model, meta, audio, "cpu")
    words = [{"w": w["word"], "s": round(w.get("start", -1), 3), "e": round(w.get("end", -1), 3)} for w in res["word_segments"]]
    out.append({"n": l["n"], "who": l["who"], "file": os.path.basename(f), "dur": round(dur, 3), "match": round(ratio, 2), "heard": heard.strip(), "words": words})
    flag = "  <-- CHECK" if ratio < 0.8 else ""
    print(f"{l['n']:>2} {l['who']:<7} {dur:5.2f}s match {ratio:.2f}{flag}")
json.dump(out, open(f"{ep}/timings.json", "w"), indent=1)
