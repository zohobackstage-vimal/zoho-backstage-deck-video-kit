# Narrated deck video: working rules for Claude (read before doing anything)

This project turns a PDF deck plus a recorded voiceover into a video (cursor-and-click method). It was built and corrected over many
review rounds on the Zoho Backstage sales deck video. Everything below is already decided: follow it, do not re-derive it.
Full text: `../guides/Motion-Graphics-Style-Guide.md` section 13 (and section 12, the dated log), `../PLAYBOOK.md`,
`../skill/zoho-product-video/references/deck-video.md` (pointer placement procedure). If this file and a guide disagree, the newer dated rule wins.

## Workflow
- Plan, then frames, then approval, then render. Never render before frames are approved, never render the full video without the final voice and the logo outro.
- Ask before downloading any file (name, source, size). Never change the deck's meaning or numbers; list typos, overlapping text and conflicting figures for the owner.
- Always `npx remotion bundle src/index.ts` before `remotion still/render build ...` (a stale bundle shows none of your changes).
- On timestamped feedback: find the cause and say it, fix exactly those points, re-render only the affected chapters, re-stitch, send the file with the change list.
- Commit after each approved step; log new decisions in the style guide section 12 as dated [Rule]s.

## Look and timing
- The deck's own design (cream page, brand strip, heavy black headlines). Cross-fade slides over 30 frames with a slow 3 % push; chapters end on a short dip.
- The voiceover is the clock: whisper word times feed `makeCue(...).find(phrase)`; never nudge by hand. A missing phrase must fail the bundle.
- List pages in the order the narrator reaches them, which may differ from the deck order.

## Highlights = cursor + click (no spotlights, no added ticks)
- Lists stay grey until their word is spoken. Small subtle click ripple. Cursor size 1.5.
- The cursor waits on an item until its sentence ends, then moves once (about 28 frames) and clicks on the next item's word.
- `c.bullet(phrase, page, match, n)`: `n` = rows dimmed. Use `n = 1` for one row per point (n = 2 dims the next row twice and clicks it).

## Where a click lands (the rule that kept being broken)
- Never on readable text. Bullet: just right of its last text line. Heading: `endOf(page, "heading text")`. Button/banner: its lower right.
  Number card: just right of the number line. Customer-proof pages: just under the customer or event logo.
- Click points are MEASURED from `src/deck/lines.json` (or the button/logo box), never placed by eye, never guessed coordinates.
- Match the thing named, not a lookalike: use a unique or full-line snippet (normalised: letters and digits only, so "2008 -> 2018" is `20082018`).
  A short snippet like "2018" can match a photo label; `lineRect` prefers an exact normalised line match.
- AUDIT EVERY CLICK ON EVERY PAGE before every render (not just the changed pages): bundle, then `python3 scripts/click-frames.py` for all pages
  (about 14 pages per batch if a batch stalls), then LOOK at every `out/aud/sheet*.png`. Fix, re-bundle, re-check, then render.

## Points: order, colour, spacing
- Points follow the order of the script. If the slide lists them differently, reorder the slide's text only with `scripts/reorder-points.py`
  (originals stay in `public/deck-orig`). The red, green, blue, yellow icons keep their order from the top.
- Equal spacing: respace list rows to one pitch (`SPACE` in the same script) and align odd rows. Audit order with `node scripts/timeline.mjs`.

## Render and deliver
- Chapter by chapter to ProRes (`scripts/render-section.sh Ch1 ...`, about 5 min each at 1080p60), logged to `out/render.log`; then `scripts/stitch.sh`.
- The stitch is player-compatible H.264 (High 4.2, yuv420p, bt709 tags, crf 18, maxrate 25M, faststart). Do not change it back to level 5.0/untagged.
- An idle render (no CPU) is killed (`pkill -f "remotion render"`, `pkill -f chrome-headless-shell`) and resumed, not waited on. Ask before dropping to 30 fps.
