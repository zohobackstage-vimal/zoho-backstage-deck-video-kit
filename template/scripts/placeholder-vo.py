#!/usr/bin/env python3
"""Placeholder voiceover with the macOS voice (free, offline). One mp3 per deck page in public/vo/ph/, plus a
word-timed words.json per chunk. Replace with the real takes later: drop the real mp3 in public/vo and re-run
scripts/vo-words-json.py on it; every cue re-times from the words.
   python3 scripts/placeholder-vo.py"""
import json, subprocess, os, sys
root = os.path.join(os.path.dirname(__file__), "..")
d = json.load(open(os.path.join(root, "docs/voiceover-placeholder.json")))
out = os.path.join(root, "public/vo/ph")
os.makedirs(out, exist_ok=True)
for c in d["chunks"]:
    aiff = os.path.join(out, c["id"] + ".wav"); mp3 = os.path.join(out, c["id"] + ".mp3")
    if not os.path.exists(mp3):
        subprocess.run(["say", "-v", "Rishi", "-r", "165", "--data-format=LEI16@44100", "-o", aiff, c["text"]], check=True)
        subprocess.run(["npx", "remotion", "ffmpeg", "-v", "error", "-y", "-i", aiff, "-ar", "44100", "-ac", "1", "-b:a", "128k", mp3], check=True, cwd=root)
        os.remove(aiff)
    wj = os.path.join(root, "src/deck/ph", c["id"] + ".words.json")
    if not os.path.exists(wj):
        subprocess.run([sys.executable, os.path.join(root, "scripts/vo-words-json.py"), mp3, wj], check=True, cwd=root, stdout=subprocess.DEVNULL)
    print(c["id"], "ok")

ids = sorted(f[: -len(".words.json")] for f in os.listdir(os.path.join(root, "src/deck/ph")) if f.endswith(".words.json"))
src = "// generated from src/deck/ph/*.words.json by scripts/placeholder-vo.py\n" + "".join(f'import w_{i} from "./ph/{i}.words.json";\n' for i in ids)
src += "export const PH_WORDS: Record<string, { w: string; s: number; e: number }[]> = {\n" + "".join(f"  {i}: w_{i}.words,\n" for i in ids) + "};\n"
open(os.path.join(root, "src/deck/phWords.ts"), "w").write(src)
