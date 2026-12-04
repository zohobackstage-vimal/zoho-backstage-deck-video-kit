#!/usr/bin/env python3
"""Reorder the bullet points on deck pages so they read in the order the narrator says them. The coloured leaf icons keep their
colour order (red, green, blue, yellow) from the top; only the text moves. Originals are kept in public/deck-orig/.
   python3 scripts/reorder-points.py
Edit PAGES: for each page the text x, the right edge, the rows (top, height) in slide px, and `order` = which original row
goes in each slot, top to bottom. Then update src/deck/lines.json to match (this script does it) and re-bundle."""
import json, os, shutil
from PIL import Image
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
if not os.path.exists("src/deck/lines.orig.json"): shutil.copy("src/deck/lines.json", "src/deck/lines.orig.json")
LINES = json.load(open("src/deck/lines.orig.json"))  # always start from the PDF's own line boxes (re-runnable)
# rows: (first line top, bottom of last line); order: original row index for each new slot; tops: new tops (default = same slots)
PAGES = {
  14: dict(tx=152, ix=(70, 148), right=560, rows=[(382, 419), (474, 511), (559, 596), (647, 684)], order=[0, 2, 1, 3]),
  17: dict(tx=152, ix=(70, 148), right=470, rows=[(382, 419), (474, 511), (559, 596), (647, 684)], order=[0, 1, 3, 2]),
  21: dict(tx=152, ix=(70, 148), right=540, rows=[(382, 419), (474, 511), (559, 596), (629, 666)], order=[2, 0, 1, 3]),
  3: dict(tx=248, ix=(186, 246), right=960, rows=[(469, 506), (585, 622), (698, 780), (854, 936)], order=[0, 2, 3, 1],
          tops=[469, 585, 743, 901], blank_y=545),
}
M = 16
IMG = {}
for pg, c in PAGES.items():
    src = f"public/deck-orig/s{pg:02d}.png"
    if not os.path.exists(src):
        os.makedirs("public/deck-orig", exist_ok=True); shutil.copy(f"public/deck/s{pg:02d}.png", src)
    im = Image.open(src).convert("RGB"); out = im.copy()
    rows, order = c["rows"], c["order"]
    tops = c.get("tops") or [r[0] for r in rows]
    tx, (i0, i1), right = c["tx"], c["ix"], c["right"]
    if "blank_y" in c:  # tops move: wipe the block with a sliver of the page's own blank pixels
        y0, y1 = rows[1][0] - M - 4, rows[-1][1] + M + 4
        sliver = im.crop((i0, c["blank_y"], right, c["blank_y"] + 1)).resize((right - i0, y1 - y0))
        out.paste(sliver, (i0, y0))
    for slot, k in enumerate(order):
        a, b = rows[k]
        h = b - a
        text = im.crop((tx, a - M, right, b + M))
        out.paste(text, (tx, tops[slot] - M))
        a2, b2 = rows[slot]
        icon = im.crop((i0, a2 - 20, i1, a2 + 60))
        out.paste(icon, (i0, tops[slot] - 20))
    IMG[pg] = out
    # keep lines.json in step: the moved lines get their new tops
    ls = LINES[str(pg)]
    for slot, k in enumerate(order):
        a, b = rows[k]
        shift = tops[slot] - a
        for l in ls:
            if l["x"] >= tx - 4 and a - 6 <= l["y"] <= b and not l.get("_m"):
                l["y"] += shift; l["_m"] = 1
    for l in ls: l.pop("_m", None)
    print("page", pg, "reordered", order)
# page 7: the cards read "750+ events" then "25 member team", but the narrator says the team first. Swap the two cards' text
# (the card shapes and the red/green/blue/yellow icons stay put).
im = Image.open("public/deck-orig/s07.png") if os.path.exists("public/deck-orig/s07.png") else None
if im is None:
    os.makedirs("public/deck-orig", exist_ok=True); shutil.copy("public/deck/s07.png", "public/deck-orig/s07.png"); im = Image.open("public/deck-orig/s07.png")
im = im.convert("RGB"); out = im.copy()
A, B, X0, X1, D = (274, 384), (479, 589), 1100, 1770, 205
out.paste(im.crop((X0, B[0], X1, B[1])), (X0, A[0])); out.paste(im.crop((X0, A[0], X1, A[1])), (X0, B[0]))
IMG[7] = out
for l in LINES["7"]:
    if l["x"] >= X0 and A[0] <= l["y"] <= A[1] - 10: l["y"] += D
    elif l["x"] >= X0 and B[0] <= l["y"] <= B[1] - 10: l["y"] -= D
print("page 7 swapped")
json.dump(LINES, open("src/deck/lines.json", "w"), indent=1)

# ---- equal spacing: the deck's own lists drift by a few px (pitch 92 / 85 / 88). First and last rows stay, the rest are spread evenly.
# rows = (top, bottom) of each block after the reorder above; tops = where each block goes; dx = a row nudged sideways to line up.
SPACE = {
  13: dict(tx=152, ix=(70, 148), right=620, rows=[(382, 419), (506, 588), (639, 676), (727, 764)], tops=[382, 482, 627, 727]),
  14: dict(tx=152, ix=(70, 148), right=580, rows=[(382, 419), (474, 511), (559, 596), (647, 684)], tops=[382, 470, 559, 647]),
  15: dict(tx=152, ix=(70, 148), right=580, rows=[(382, 419), (474, 511), (559, 596), (647, 684)], tops=[382, 470, 559, 647]),
  16: dict(tx=152, ix=(70, 148), right=520, rows=[(532, 569), (623, 660), (705, 742)], tops=[532, 618, 705]),
  17: dict(tx=152, ix=(70, 148), right=470, rows=[(382, 419), (474, 511), (559, 596), (647, 684)], tops=[382, 470, 559, 647]),
  18: dict(tx=152, ix=(70, 148), right=620, rows=[(446, 483), (538, 575), (623, 660), (719, 756)], tops=[446, 537, 628, 719], dx=[0, 0, 0, -5]),
  19: dict(tx=152, ix=(70, 148), right=580, rows=[(382, 419), (474, 511), (559, 596), (647, 684)], tops=[382, 470, 559, 647]),
  20: dict(tx=152, ix=(70, 148), right=580, rows=[(382, 419), (474, 511), (559, 596), (649, 686)], tops=[382, 470, 559, 647]),
  21: dict(tx=152, ix=(70, 148), right=580, rows=[(382, 419), (474, 511), (559, 596), (629, 666)], tops=[382, 470, 559, 647], dx=[0, 0, 0, 3]),
}
for pg, c in SPACE.items():
    base = f"public/deck-orig/s{pg:02d}.png"
    if not os.path.exists(base):
        os.makedirs("public/deck-orig", exist_ok=True); shutil.copy(f"public/deck/s{pg:02d}.png", base)
    im = IMG.get(pg) or Image.open(base).convert("RGB"); out = im.copy()
    rows, tops, tx, (i0, i1), right = c["rows"], c["tops"], c["tx"], c["ix"], c["right"]
    dx = c.get("dx") or [0] * len(rows)
    moving = [k for k in range(len(rows)) if tops[k] != rows[k][0] or dx[k]]
    for k in moving:  # wipe the old place with a sliver of the page's own blank pixels
        a, b = rows[k]; gy = (b + (rows[k + 1][0] if k + 1 < len(rows) else b + 60)) // 2
        sl = im.crop((i0 - 10, gy, right, gy + 1)).resize((right - i0 + 10, b - a + 2 * M))
        out.paste(sl, (i0 - 10, a - M))
    for k in moving:
        a, b = rows[k]
        out.paste(im.crop((i0 - 10, a - M, right, b + M)), (i0 - 10 + dx[k], tops[k] - M))
    IMG[pg] = out
    ls = LINES[str(pg)]
    seen = set()
    for k in moving:
        a, b = rows[k]; d = tops[k] - a
        for j, l in enumerate(ls):
            if j not in seen and l["x"] >= tx - 10 and a - 6 <= l["y"] <= b:
                l["y"] += d; l["x"] += dx[k]; seen.add(j)
    print("page", pg, "spaced", tops)
for pg, im in IMG.items():
    im.save(f"public/deck/s{pg:02d}.png")
json.dump(LINES, open("src/deck/lines.json", "w"), indent=1)
