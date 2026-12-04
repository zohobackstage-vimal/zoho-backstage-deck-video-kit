# Deck video playbook

How the Zoho Backstage sales deck video was made (31-slide PDF + two voiceover takes → 9:47 video), written so the next
deck video can repeat it. Project layout is `template/`. The full rule set is §13 of `guides/Motion-Graphics-Style-Guide.md`; this file is the how-to.

## 1. Pipeline at a glance

1. **Slides**: `swift scripts/pdf-prepare.swift deck.pdf` writes `public/deck/s01.png…` (1920×1080) and
   `src/deck/lines.json` (every text line's box, in slide pixels).
2. **Voice**: `scripts/vo-words-json.py voice.mp3 words.json` runs whisper-cli and writes word times
   (`{"words":[{"w","s","e"}…]}`). Needs `~/whisper-models/ggml-base.en.bin`.
3. **Plan** (`src/deck/plan.ts`): one list `CFG` of `{page, open: "<first words of the page>", cues}` in the order the narrator reaches
   the slides (not always the deck order; check). `makeCue(words, delay).find(phrase, from)` returns start/end frame of a spoken phrase
   (normalised: lowercase letters/digits only, so "tax-enabled" matches `taxenabled`). A page starts 15 frames before its first words.
   A phrase not found, or spoken on a later page, **throws at bundle time**: that is the safety net against a wrong take or script.
4. **Cues** inside a page: `c.spot(phrase, rect)` (highlight a block), `c.bullet(phrase, page, "line text", n)` (grey a line until spoken),
   `c.video(src, rect, from)` (a screen recording/gif plays in place), `c.w(phrase)`. Rects come from `lineRect(page, "text")`.
5. **Chapters** (`CHAPTERS` in plan.ts + `sections.json` + `src/sections.ts`): one composition each, 2–4 minutes. Render each to ProRes
   `.mov`, then stitch (re-encode only): `scripts/render-section.sh Ch1 Ch2 …` and `scripts/stitch.sh`.
   `scripts/timeline.mjs` writes `docs/slide-timing.md` (the slide → timestamp table to show for approval); `scripts/frames.py` grabs one review frame per page.
6. **Intro** `src/sections/intro/IntroLayer.tsx` (title card in the deck's own look), **outro** `src/deck/Outro.tsx` (dip to white then the shared
   `public/brand/logo-outro.mp4`; never redraw it).

## 2. The look (decided with the user)

- Deck-built videos take the **deck's own design** (cream background, brand strip, heavy black headlines), not the feature videos' indigo stage.
  The intro was option C: light, Backstage logo + rule + a two-line headline ("Built from / actual experience.").
- Slides cross-fade over 30 frames with a slow 3 % push. Nothing flashy; everything eases. Chapters end on a short dip to the page colour.
- **Highlights use a cursor, not a spotlight** (the dimming spotlight was rejected twice):
  - Lists/bullets: the line stays **grey until its word is spoken**, then lights. No ticks added (the deck has its own icons).
  - Every highlight is a **click**: a small subtle ripple (30 px ring, faint fill, ~0.5 s). Bigger ripples looked like too much.
  - The cursor **waits on an item until its sentence ends**, then makes one quick move (~28 frames) and clicks on the next item's word.
    Moving early (drifting during the sentence) was the first review comment. Rule is `leave = max(prevClick + 6, thisClick − 28)`.
  - Blocks/numbers: the tip goes to the lower right of the area so it never covers text; bullets: just under the line's text.
  - Code: `src/deck/DeckCursor.tsx`, `PageCursor` in `Chapter.tsx`, `cursorPath` in `src/components/Cursor.tsx`.
- On-screen text never contradicts or runs ahead of the voice. Don't change the deck's meaning or figures; list typos and conflicts for the owner.

- **Points read in the order the narrator says them.** If the slide lists points in a different order from the script, reorder the
  slide (text only; the red, green, blue, yellow leaf icons keep their order from the top): `scripts/reorder-points.py` (edit `PAGES`;
  originals kept in `public/deck-orig`, `lines.json` follows). Audit order with `node scripts/timeline.mjs` (each page's `its` list).
- **Every click must land on the thing being named, and never on readable text.** List line: just right of its last line of text.
  Heading: `endOf(page, "heading text")` (just right of it). Button/banner: its lower right (`tip` argument of
  `c.spot(phrase, rect, tail, tip)`). Customer-proof pages: just under the customer/event logo. Cursor size 1.5.
- **Click points are measured, never placed by eye**: derive them from `src/deck/lines.json` boxes (or the button/logo box). A hand-typed
  tip put "Made in India." 440 px from its text. Match the thing named, not a lookalike: a "2018" snippet matched a photo label;
  use the normalised full line (`20082018`). `lineRect` prefers an exact normalised line match.
- `c.bullet(phrase, page, match, n)`: `n` = rows dimmed. Use 1 per one-line point, or the next row is double-dimmed and the click lands on it.
- **Audit every click on every page before every render** (not only changed pages): bundle, `python3 scripts/click-frames.py 1 2 … 31`
  (a still 8 frames after each click in `out/aud/`; run ~14 pages per batch), build half-scale 3×3 contact sheets with Pillow, look at all of them.
- **Equal spacing and alignment**: respace list rows to one pitch with `SPACE` in `scripts/reorder-points.py`; align odd rows.

## 3. Commands

```bash
npm install
swift scripts/pdf-prepare.swift input/deck.pdf          # slides + lines.json
python3 scripts/vo-words-json.py input/voice.mp3 src/deck/voice.words.json
npx remotion studio                                     # preview
npx remotion still build Ch1 out/x.png --frame=900 --gl=angle      # a frame (after: npx remotion bundle src/index.ts)
scripts/render-section.sh Ch1 Ch2                       # ProRes masters -> out/sections/, review mp4 -> out/review/
scripts/stitch.sh                                       # out/<final>.mp4 (H.264 + AAC)
```
Always **re-bundle** (`npx remotion bundle src/index.ts`, output goes to `build/`) after code changes before `remotion still/render build …`;
a render from an old bundle shows none of your changes (this cost one review round).

## 4. Timing and syncing rules

- The voiceover is the clock. Never nudge by hand; change the phrase and the cue re-times itself. If a line is re-recorded, re-run whisper on that file.
- If the first take has a lead-in (intro card before the first word), push the audio part by the same delay the cues carry (`REAL_DELAY = 50`), otherwise visuals are ~0.8 s late.
- Several recordings: each becomes a part (`parts.push({file, at, end})`); the next part starts `24` frames after the previous ends.
- Check order against the script: the narrator may take slides in a different order than the deck (page 9 was spoken before page 8).
- Silent slides get a 360-frame hold; the outro is silent unless you add music/voice.

## 5. Problems we hit (and the fixes)

| Problem | Fix |
|---|---|
| Remotion's bundled ffmpeg is minimal (no `fps`, `overlay`, `select` filters); no ffprobe on PATH | Use `-ss` seeks and `-r 30`; run Remotion's own binary from `node_modules/@remotion/compositor-darwin-arm64` with `DYLD_LIBRARY_PATH` set to that folder. |
| GIF transparency decodes **black** in mp4 | Key it back with an SVG `feColorMatrix` (`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  30 30 30 0 -0.5`) over a white backing rect (see `Media` in `Chapter.tsx`). |
| A CSS-colour cover over a page image shows as a faint box (PNG colour profile) | Cover with a stretched sliver of the page's own blank pixels instead (`Cover` in `DeckFix.tsx`, the cover in `IntroLayer.tsx`). |
| Fixing a figure on a PDF page (e.g. 70k+ → 100,000+) | Repaint only the text with `DeckFix.tsx` (original page kept in `public/deck-orig`), re-export the still, copy over `public/deck/sNN.png`. Do this only when the owner decides the figure. |
| `OffthreadVideo` has no `loop` | Use `<Video muted loop>` for in-slide recordings. |
| macOS `sed -i` needs a suffix argument | Use `sed -i ''` or edit with Python. |
| Background render died with its shell | Run the command directly with `run_in_background`; no nested `&`. |
| A full render sat idle for 30 min (no CPU) | Kill it (`pkill -f "remotion render"`), re-run only the unfinished chapters. Log to `out/render.log` so progress is visible. |
| Stills batch (`click-frames.py`) hangs idle at some page | `pkill -f click-frames; pkill -f "remotion still"; pkill -f chrome-headless-shell`, then resume from the first unfinished page. |
| `say` AIFF wasn't readable by ffmpeg | Placeholder voice: `say -v Rishi -r 165 --data-format=LEI16@44100 -o x.wav "text"`. Only needed if part of the voice is missing. |

Render speed (M-series Mac, 1080p60): about 4–7 minutes per 100–120 s chapter, ~25–30 min for a 10-minute video including stitch.
If a video gets long, ask before dropping to 30 fps.

## 5b. Delivery format (player compatibility)

`scripts/stitch.sh` encodes: `-c:v libx264 -profile:v high -level 4.2 -crf 18 -maxrate 25M -bufsize 50M -pix_fmt yuv420p
-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -tag:v avc1 -movflags +faststart`, AAC 320k. The first
stitch (crf 16, level 5.0, untagged colour, 322 MB) was reported as "not playing"; this one (249 MB for 9:47) is the delivery default.
Re-render only changed chapters (`scripts/render-section.sh Ch1 Ch2`), then re-stitch. Offer a 30 fps copy only if a player still struggles.

## 6. Adapting to a new deck

1. Copy `template/`, delete the old `public/deck*`, `public/media`, `public/vo`, `src/deck/lines.json` and `part2.words.json`.
2. Run `pdf-prepare.swift` on the new PDF; list each slide with a one-line description; flag dense or tiny-text slides.
3. Transcribe the voice; write `CFG` in `plan.ts` (openers, then cues); set `CHAPTERS`, `sections.json`, `src/sections.ts`, `Root.tsx` compositions.
4. Replace the intro text/colours (`IntroLayer.tsx`, `DECK`), keep the shared outro.
5. Run `node scripts/timeline.mjs` (or `scripts/frames.py`) and show the **slide → timestamp table** and intro frames for approval **before** any render.
6. Extract any gifs from the deck HTML and screen recordings into `public/media` and place them with `c.video`.
7. After approval render chapter by chapter, stitch, send the file with a list of changes and timestamps; commit after each approved step.

## 7. Open questions the sales deck left (check yours for similar)

- Contradicting figures between slides (6000+ vs 12,000+ events), overlapping text on a slide, an old number repeated across pages. Report, never silently fix.
- The outro logo clip has no audio; add music/voice only if the owner asks.
