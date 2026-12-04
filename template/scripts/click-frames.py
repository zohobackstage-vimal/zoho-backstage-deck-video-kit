#!/usr/bin/env python3
"""Review stills at every click (8 frames after it lands), one folder of PNGs: out/aud/pNN_k.png, for the given pages.
   npx remotion bundle src/index.ts && python3 scripts/click-frames.py 5 7 9 ..."""
import json, subprocess, sys, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
d = json.loads(subprocess.check_output(["node", "scripts/timeline.mjs"]))
CH = {c["id"]: c for c in d["chapters"]}
bounds = [("Ch1", 1, 5), ("Ch2", 6, 12), ("Ch3", 13, 17), ("Ch4", 18, 23), ("Ch5", 24, 31)]
only = set(int(a) for a in sys.argv[1:])
os.makedirs("out/aud", exist_ok=True)
for p in d["pages"]:
    if only and p["page"] not in only: continue
    cid = next(c for c, a, b in bounds if a <= p["page"] <= b)
    ts = sorted(i.get("from", i.get("at")) for i in p["its"] if i["k"] in ("ell", "spot", "dim"))
    for k, t in enumerate(ts):
        f = t + 8 - CH[cid]["start"]
        subprocess.run(["npx", "remotion", "still", "build", cid, f"out/aud/p{p['page']:02d}_{k}.png", f"--frame={f}", "--gl=angle", "--log=error"], check=True)
    print(p["page"], len(ts))
