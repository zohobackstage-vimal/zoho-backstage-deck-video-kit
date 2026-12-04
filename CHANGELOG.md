# Kit changelog (newest first)

## v3.3 (2026-12-04): everything from the sales deck video, in the template itself
- `template/CLAUDE.md` is now the deck-video rule file (Claude Code loads it automatically). Before, it was the old feature-video file, so a new session
  never saw the deck rules unless it chose to read the guides.
- `template/scripts/click-frames.py` now also builds the contact sheets (`out/aud/sheet*.png`) for the click audit.
- `UPDATE-PROMPT.md`: a prompt to bring an existing project in line with this version.

## v3.2 (2026-12-04): pointer audit, delivery
- Style guide 3.2, section 13 (deck-built videos) and dated entries in section 12; skill `references/deck-video.md`.
- Click placement: measured from `lines.json`, beside text and never on it, full-line snippets (`20082018`), `c.bullet(..., n = 1)`, audit every click on every page.
  Fixes found by the audit: page 1 "Made in India." / "Made for the world." (hand-typed tips were 440 px off), page 9 "2008 -> 2018" (matched a photo label).
- `scripts/stitch.sh`: player-compatible H.264 (High 4.2, bt709 tags, crf 18, maxrate 25M); the first stitch (level 5.0, untagged) would not play.
- Stalled batches: kill and resume.

## v3.1 (2026-11-27): review 4
- `c.bullet` n = 1 (n = 2 double-dimmed the next row and clicked it); dim shadow `0 0 16px 8px`; equal list spacing (`SPACE` in `reorder-points.py`);
  cursor beside text (never on it), cursor size 1.5; proof pages click under the logo; `lineRect` exact-line preference (MCP matched a heading); `endOf()` helper.

## v3.0 (2026-11-26): cursor method
- Cursor and click replace spotlights; grey until spoken, no ticks, small ripple, cursor waits for the sentence to end (`leave = max(prev + 6, click - 28)`).
- Points reordered to the script (`reorder-points.py`; originals in `public/deck-orig`); icon colours stay red, green, blue, yellow from the top.
- `pdf-prepare.swift`, `click-frames.py`, `timeline.mjs` (each page's items).

## v2 (2026-11-25): first full build
- Deck's own look, word-synced cues from whisper, chapters + stitch, shared logo outro, "100,000+" repaint decision.
