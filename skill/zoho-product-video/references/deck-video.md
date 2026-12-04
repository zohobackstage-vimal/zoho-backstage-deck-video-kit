# Deck-built video: slide deck + recorded voiceover (cursor method)

Use this instead of the feature-video rail method when the source is a PDF deck and the presenter's recording. The working project is
`../../template/` of the deck video kit; the how-to and commands are in `../../PLAYBOOK.md`. Rules below are the style guide's section 13
(newest wins over anything older in this skill).

## Rules

For a narrated video made from a finished PDF deck and the presenter's recording (the sales deck video: 31 slides, two voice takes, 9:47). Everything below was decided with the owner in review; the working project and commands are in the deck video kit (`PLAYBOOK.md`, `template/`).

### 1 Look [Rule]
- The video takes the **deck's own design** (cream page, brand strip, heavy black headlines), not the feature videos' indigo stage. Intro: light, Backstage logo + rule + a two-line headline. Outro: the shared logo clip (`public/brand/logo-outro.mp4`) after a dip to white; never redraw it.
- Slides cross-fade over 30 frames with a slow 3 % push; chapters end on a short dip to the page colour. Nothing flashy.
- Never change the deck's meaning or numbers. List typos, overlapping text and conflicting figures for the owner; a figure is repainted (`DeckFix.tsx`, original kept) only on the owner's decision ("100,000+" for the old "70k+" on every page).

### 2 Timeline from the voice [Rule]
- The voiceover is the clock. Whisper word times (`scripts/vo-words-json.py`) feed `makeCue(words, delay).find(phrase, from)`; a phrase that is missing, or spoken on a later page, fails the bundle. Never nudge by hand: change the phrase and the cue re-times.
- Pages are listed in the order the narrator reaches them, which is not always the deck order (page 9 was spoken before page 8). A page starts 15 frames before its first words. Several recordings become parts; the next part starts 24 frames after the previous ends. Silent slides hold 360 frames.

### 3 Highlights: a cursor, not a spotlight [Rule]
- Lists and bullets stay **grey until their word is spoken**, then light up. No ticks are added; the deck has its own icons.
- Every highlight is a **click**: a small ripple (30 px ring, faint fill, about 0.5 s), cursor size 1.5.
- The cursor **waits on an item until its sentence ends**, then moves once (about 28 frames) and clicks on the next item's word. It never drifts early.
- `c.bullet(phrase, page, match, n)`: `n` is the number of rows dimmed. Use 1 for one row per point, or the next row is dimmed twice and the click lands on it.

### 4 Where the click lands [Rule]
- **Never on readable text.** Bullet: just right of the last line of text. Heading: just right of it (`endOf(page, match)`). Button or banner: its lower right. Number cards: just right of the number line. Customer-proof pages: just under the customer or event logo.
- Click points are **measured**, never placed by eye: from `lines.json` boxes, or the button/logo box, through `endOf()` or a tip coordinate computed from it.
- Match the thing named, not a lookalike: use the normalised full line (`20082018` for "2008 → 2018"). `lineRect` prefers an exact normalised line match.
- **Audit all clicks on all pages before every render**: `npx remotion bundle src/index.ts`, then `python3 scripts/click-frames.py <pages>` (a still 8 frames after each click in `out/aud/`), then half-scale contact sheets and look at every one. The sales deck needed two rounds to reach 81 right clicks.

### 5 Order, colour and spacing of points [Rule]
- Points follow the order of the script. Reorder the slide's text if needed (`scripts/reorder-points.py`: text only; red, green, blue, yellow icons keep their order from the top; originals in `public/deck-orig`).
- Lists are equally spaced: respace to one pitch (`SPACE` in the same script) and align odd rows.
- Audit order with `node scripts/timeline.mjs` (each page's `its` list).

### 6 Review loop [Rule]
- Plan, then frames, then approval, then render. On timestamped feedback fix exactly those points, find the **cause** (say it in the reply, e.g. "n=2 covered two rows"), re-render only the affected chapters, re-stitch, send the file with the change list and where each change shows.
- Commit after each approved round. Log new decisions in §12 as dated [Rule]s.

### 7 Open questions to raise with the owner [Rec]
- Contradicting figures (6000+ against 12,000+ events), overlapping text on a slide, an old number repeated on several pages, panels narrated in the opposite order to the layout (left/right), a silent outro. Report them; never silently fix.

### 8 Rendering and delivery [Rule]
- Render chapter by chapter to ProRes (`scripts/render-section.sh Ch1 …`, about 5 min per chapter at 1080p60), log to `out/render.log`, stitch (`scripts/stitch.sh`). Always re-bundle before `remotion still/render build …`.
- The delivered mp4 is H.264 High, level 4.2, `yuv420p`, bt709 tags, `avc1`, crf 18, `-maxrate 25M`, faststart, AAC; about 250 MB for 10 minutes. Ask before dropping to 30 fps.
- An idle render (no CPU) is killed and resumed; do not wait on it.


## Placing pointers: the procedure (do these in order)

1. `swift scripts/pdf-prepare.swift deck.pdf` writes `src/deck/lines.json`: every text line's box (x, y, w, h) in 1920x1080 slide pixels.
2. For each cue pick the target from those boxes, never from the picture by eye:
   - bullet: `c.bullet(phrase, page, "line text", 1)` (clicks just right of the last text line; `n` = rows dimmed, 1 for one row per point);
   - heading: `c.spot(phrase, rect, tail, endOf(page, "heading text"))`;
   - button, banner, number card, logo: `c.spot(phrase, rect, tail, [x, y])` with `[x, y]` computed from its box (lower right of a button; just under a logo).
3. Use a unique or full-line snippet (`20082018` for "2008 → 2018"); a short snippet can match a lookalike (a photo label, a heading elsewhere).
4. `npx remotion bundle src/index.ts`, then `python3 scripts/click-frames.py 1 2 ... N` (about 14 pages per batch).
5. Build half-scale 3x3 contact sheets with Pillow and look at **every** click on **every** page: on the named thing, beside text, never on it.
6. Fix, re-bundle, re-check those pages, then render (`scripts/render-section.sh ChN ...`) and `scripts/stitch.sh`.

Mistakes that already happened: a hand-typed tip left "Made in India." 440 px away from its text; "2018" matched a photo label; `n = 2` dimmed
two rows and clicked the second; a stale `build/` bundle showed none of the changes.
