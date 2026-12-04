#!/bin/bash
# Word-level transcript of a voiceover file, offline, with whisper.cpp (rule 2026-11-24: map phrases and time
# word-synced beats from a transcript, not from silence gaps alone).
#   scripts/vo-words.sh public/vo/<id>.mp3            → sentences with times, then one word per line with times
# Needs: brew install whisper-cpp, and the English base model at ~/whisper-models/ggml-base.en.bin
#   (https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin, ~148 MB; ask before downloading).
# Word times are good to ~0.1–0.2 s; the sentence breaks are reliable. Check the beats in the rendered file.
set -e
IN="$1"
MODEL="${WHISPER_MODEL:-$HOME/whisper-models/ggml-base.en.bin}"
[ -f "$IN" ] || { echo "usage: $0 <audio file>"; exit 1; }
[ -f "$MODEL" ] || { echo "model not found: $MODEL"; exit 1; }
TMP="$(mktemp -d)"
npx remotion ffmpeg -v error -y -i "$IN" -ac 1 -ar 16000 -c:a pcm_s16le "$TMP/in.wav"
echo "== sentences"
whisper-cli -m "$MODEL" -f "$TMP/in.wav" -np 2>/dev/null | sed 's/^\[\(.*\)\] */\1  /'
echo "== words"
whisper-cli -m "$MODEL" -f "$TMP/in.wav" -ml 1 -sow -np 2>/dev/null | sed 's/^\[\(.*\)\] */\1  /' | grep -v ' $'
rm -r "$TMP"
