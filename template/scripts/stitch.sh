#!/usr/bin/env bash
# Join the rendered sections (out/sections/*.mov, in sections.json order) into the delivered mp4.
# Only re-encodes; nothing is re-rendered. Optional music bed from sections.json ("music": "public/music/x.mp3",
# "musicVolume": 0.16) or as an argument. The mix follows the Expo video (2026-11-20): "musicTrim" s of the track's
# lead-in skipped; "musicVolume" under the voiceover; from "musicOpenAt" (a section and seconds into it, where the
# voiceover ends) it rises over 1 s to "musicOpen" for the logo animation; it fades out over the last 0.5 s.
#   scripts/stitch.sh
#   scripts/stitch.sh public/music/bed.mp3
set -euo pipefail
cd "$(dirname "$0")/.."

FINAL=$(node -e 'console.log(require("./sections.json").final)')
MUSIC=${1:-$(node -e 'console.log(require("./sections.json").music||"")')}
VOL=$(node -e 'console.log(require("./sections.json").musicVolume??0.18)')
FILES=$(node -e 'console.log(require("./sections.json").sections.map(s=>s.file).join(" "))')

LIST=$(mktemp -t stitch).txt
for F in $FILES; do
  if [[ ! -f "out/sections/$F.mov" ]]; then
    echo "Missing out/sections/$F.mov. Render it first: scripts/render-section.sh <id>" >&2
    exit 1
  fi
  echo "file '$PWD/out/sections/$F.mov'" >> "$LIST"
done

OUT="out/$FINAL.mp4"
ENC=(-c:v libx264 -profile:v high -level 4.2 -crf 18 -maxrate 25M -bufsize 50M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -preset slow -tag:v avc1 -c:a aac -b:a 320k -movflags +faststart)
if [[ -n "$MUSIC" ]]; then
  OPEN=$(node -e 'console.log(require("./sections.json").musicOpen??"")')
  TRIM=$(node -e 'console.log(require("./sections.json").musicTrim??0)')
  OPEN_AT=""
  OPEN_SEC=$(node -e 'const o=require("./sections.json").musicOpenAt;console.log(o?o.section+" "+o.seconds:"")')
  if [[ -n "$OPEN" && -n "$OPEN_SEC" ]]; then
    read -r OPEN_ID OPEN_OFF <<< "$OPEN_SEC"
    T0=0
    for ID_FILE in $(node -e 'console.log(require("./sections.json").sections.map(s=>s.id+":"+s.file).join(" "))'); do
      [[ "${ID_FILE%%:*}" == "$OPEN_ID" ]] && break
      D=$(npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 "out/sections/${ID_FILE#*:}.mov")
      T0=$(node -e "console.log($T0+$D)")
    done
    OPEN_AT=$(node -e "console.log(($T0+$OPEN_OFF).toFixed(3))")
  fi
  TOTAL=0
  for F in $FILES; do TOTAL=$(node -e "console.log($TOTAL+$(npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 out/sections/$F.mov))"); done
  # Remotion's ffmpeg has no afade, so the 0.5 s fade-out is folded into the volume expression.
  FADE="min(1,max(0,($TOTAL-t)/0.5))"
  if [[ -n "$OPEN_AT" ]]; then
    GAIN="volume='if(lt(t,$OPEN_AT),$VOL,if(lt(t,$OPEN_AT+1),$VOL+($OPEN-$VOL)*(t-$OPEN_AT),$OPEN))*$FADE':eval=frame"
  else
    GAIN="volume='$VOL*$FADE':eval=frame"
  fi
  echo "Stitching $(echo $FILES | wc -w | tr -d ' ') sections + music ($MUSIC at $VOL${OPEN_AT:+, $OPEN from ${OPEN_AT}s}) → $OUT"
  npx remotion ffmpeg -y -v error -f concat -safe 0 -i "$LIST" -stream_loop -1 -i "$MUSIC" \
    -filter_complex "[1:a]atrim=start=$TRIM,asetpts=PTS-STARTPTS,$GAIN[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]" \
    -map 0:v -map "[a]" "${ENC[@]}" "$OUT"
else
  echo "Stitching $(echo $FILES | wc -w | tr -d ' ') sections → $OUT"
  npx remotion ffmpeg -y -v error -f concat -safe 0 -i "$LIST" -map 0:v -map 0:a "${ENC[@]}" "$OUT"
fi
rm -f "$LIST"
npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT" | xargs printf "Done: %s (%.2f s)\n" "$OUT"
