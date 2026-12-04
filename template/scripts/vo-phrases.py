#!/usr/bin/env python3
"""Find the phrases in a voiceover by detecting the pauses between them.

Usage:
  python3 scripts/vo-phrases.py public/vo/floor-design.mp3 src/scenes/floor/vo.json

Writes {"file", "duration", "phrases": [{"start", "end"}]} in seconds. A section's timing.ts anchors
each beat to a phrase, so a re-recorded take re-times the section on its own. If the number of
phrases changes (the script wording changed), the section's beat-to-phrase mapping needs a review.
"""
import argparse
import json
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.dirname(HERE)


def decode(path: str, rate: int) -> np.ndarray:
    """Decode any audio file to mono float samples with Remotion's bundled ffmpeg."""
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "vo.wav")
        subprocess.run(
            ["npx", "remotion", "ffmpeg", "-y", "-v", "error", "-i", path, "-ac", "1", "-ar", str(rate), "-c:a", "pcm_s16le", wav],
            check=True,
            cwd=PROJECT,
        )
        with wave.open(wav) as w:
            data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    return data.astype(np.float32) / 32768.0


def phrases(samples: np.ndarray, rate: int, threshold_db: float, min_silence: float, min_phrase: float):
    win = int(rate * 0.01)  # 10 ms windows
    n = len(samples) // win
    rms = np.sqrt(np.mean(samples[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms)
    loud = db > threshold_db

    spans = []
    start = None
    quiet = 0
    for i, on in enumerate(loud):
        if on:
            if start is None:
                start = i
            quiet = 0
        elif start is not None:
            quiet += 1
            if quiet * 0.01 >= min_silence:
                spans.append([start, i - quiet + 1])
                start, quiet = None, 0
    if start is not None:
        spans.append([start, n - quiet])

    out = [{"start": round(a * 0.01, 2), "end": round(b * 0.01, 2)} for a, b in spans if (b - a) * 0.01 >= min_phrase]
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("audio")
    ap.add_argument("out")
    ap.add_argument("--threshold-db", type=float, default=-40.0, help="level below which audio counts as a pause")
    ap.add_argument("--min-silence", type=float, default=0.15, help="shortest pause (s) that splits two phrases")
    ap.add_argument("--min-phrase", type=float, default=0.2, help="ignore blips shorter than this (s)")
    args = ap.parse_args()

    rate = 16000
    samples = decode(args.audio, rate)
    found = phrases(samples, rate, args.threshold_db, args.min_silence, args.min_phrase)
    result = {"file": os.path.basename(args.audio), "duration": round(len(samples) / rate, 3), "phrases": found}

    old = None
    if os.path.exists(args.out):
        with open(args.out) as f:
            old = json.load(f)
    with open(args.out, "w") as f:
        json.dump(result, f, indent=2)
        f.write("\n")

    print(f"{args.audio}: {result['duration']} s, {len(found)} phrases")
    for i, p in enumerate(found):
        print(f"  {i}: {p['start']:6.2f} – {p['end']:6.2f}")
    if old and len(old.get("phrases", [])) != len(found):
        print(f"\nPhrase count changed ({len(old['phrases'])} -> {len(found)}): review the beat-to-phrase mapping in timing.ts.", file=sys.stderr)


if __name__ == "__main__":
    main()
