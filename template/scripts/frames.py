#!/usr/bin/env python3
"""Still frames for review: one frame per page (at `frac` of the page, default 0.65) from its chapter, into out/frames/pNN.png.
   python3 scripts/frames.py [frac] [page ...]"""
import json, subprocess, sys, os
frac = float(sys.argv[1]) if len(sys.argv) > 1 else 0.65
only = set(int(a) for a in sys.argv[2:])
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
d = json.loads(subprocess.check_output(["node", "scripts/timeline.mjs"]))
CH = {c["id"]: c for c in d["chapters"]}
bounds = [("Ch1", 1, 5), ("Ch2", 6, 12), ("Ch3", 13, 17), ("Ch4", 18, 23), ("Ch5", 24, 31)]
os.makedirs("out/frames", exist_ok=True)
for p in d["pages"]:
    if only and p["page"] not in only: continue
    cid = next(c for c, a, b in bounds if a <= p["page"] <= b)
    g = int(p["start"] + (p["end"] - p["start"]) * frac)
    f = g - CH[cid]["start"]
    subprocess.run(["npx", "remotion", "still", "build", cid, f"out/frames/p{p['page']:02d}.png", f"--frame={f}", "--gl=angle", "--log=error"], check=True)
    print(p["page"], cid, f)
