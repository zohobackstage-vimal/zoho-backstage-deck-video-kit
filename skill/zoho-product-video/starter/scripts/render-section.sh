#!/usr/bin/env bash
# Render one or more sections to their own master files, without touching the others.
#   scripts/render-section.sh FloorDesign          # one section
#   scripts/render-section.sh FloorDesign BoothSales
#   scripts/render-section.sh --all
# Writes out/sections/<file>.mov (ProRes 422 HQ + PCM audio, the lossless-enough master used for stitching)
# and out/review/<file>.mp4 (H.264, for sharing with the team).
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ $# -eq 0 ]]; then
  echo "Usage: $0 <SectionId>... | --all" >&2
  exit 1
fi

if [[ "$1" == "--all" ]]; then
  IDS=$(node -e 'console.log(require("./sections.json").sections.map(s=>s.id).join(" "))')
else
  IDS="$*"
fi

mkdir -p out/sections out/review
echo "Bundling…"
npx remotion bundle --out-dir build >/dev/null

for ID in $IDS; do
  FILE=$(node -e 'const s=require("./sections.json").sections.find(s=>s.id===process.argv[1]); if(!s){process.exit(2)} console.log(s.file)' "$ID") || {
    echo "Unknown section: $ID (see sections.json)" >&2
    exit 1
  }
  echo "Rendering $ID → out/sections/$FILE.mov"
  npx remotion render build "$ID" "out/sections/$FILE.mov" --codec prores --prores-profile hq --gl=angle --log=error
  echo "Review copy → out/review/$FILE.mp4"
  npx remotion ffmpeg -y -v error -i "out/sections/$FILE.mov" -c:v libx264 -crf 16 -pix_fmt yuv420p -preset slow -c:a aac -b:a 256k -movflags +faststart "out/review/$FILE.mp4"
done
echo "Done."
