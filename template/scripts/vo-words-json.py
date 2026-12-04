#!/usr/bin/env python3
"""Whisper word timings -> words.json (the clock for every word-synced cue).
   python3 scripts/vo-words-json.py public/vo/part1-real.mp3 src/sections/ch1/words.json
Needs whisper-cli and ~/whisper-models/ggml-base.en.bin; uses Remotion's ffmpeg for the 16 kHz wav."""
import json, subprocess, sys, tempfile, os
src, out = sys.argv[1], sys.argv[2]
model = os.environ.get("WHISPER_MODEL", os.path.expanduser("~/whisper-models/ggml-base.en.bin"))
tmp = tempfile.mkdtemp()
wav = os.path.join(tmp, "in.wav")
subprocess.run(["npx", "remotion", "ffmpeg", "-v", "error", "-y", "-i", src, "-ac", "1", "-ar", "16000", wav], check=True)
subprocess.run(["whisper-cli", "-m", model, "-f", wav, "-ml", "1", "-sow", "-oj", "-of", os.path.join(tmp, "w")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
d = json.load(open(os.path.join(tmp, "w.json")))
words = [{"w": t["text"].strip(), "s": t["offsets"]["from"] / 1000, "e": t["offsets"]["to"] / 1000} for t in d["transcription"] if t["text"].strip()]
json.dump({"file": os.path.basename(src), "words": words}, open(out, "w"), indent=1)
print(len(words), "words; ends", words[-1]["e"])
