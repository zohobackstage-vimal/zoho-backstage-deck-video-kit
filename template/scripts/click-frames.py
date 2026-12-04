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

# Contact sheets (half scale, 3x3, labelled pNN_k) so every click on every page can be checked by eye in a few images:
# out/aud/sheet0.png, sheet1.png, ... Look at ALL of them; a click must sit on or beside the thing being named, never on text.
try:
    from PIL import Image, ImageDraw
    import glob
    fs = sorted(f for f in glob.glob("out/aud/p[0-9][0-9]_[0-9].png") if not only or int(os.path.basename(f)[1:3]) in only)
    W, H = 640, 360
    for n in range(0, len(fs), 9):
        sh = Image.new("RGB", (W * 3, H * 3), "white"); d = ImageDraw.Draw(sh)
        for i, f in enumerate(fs[n:n + 9]):
            sh.paste(Image.open(f).convert("RGB").resize((W, H)), ((i % 3) * W, (i // 3) * H))
            d.text(((i % 3) * W + 6, (i // 3) * H + 4), os.path.basename(f)[:-4], fill="red")
        sh.save(f"out/aud/sheet{n // 9}.png")
    print("sheets:", (len(fs) + 8) // 9, "-> out/aud/sheet*.png")
except ImportError:
    print("pip3 install Pillow to get contact sheets")
