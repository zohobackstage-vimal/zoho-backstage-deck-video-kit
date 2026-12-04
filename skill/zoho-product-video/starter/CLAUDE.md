# <Product module> video — working rules for Claude

Read first: `../Motion-Graphics-Style-Guide.md` (style), `docs/storyboard-v2.md` (approved plan), `docs/ui-notes.md`
(live UI facts), `../zoho-product-video/references/remotion-build.md` (build method).

## Model use (token efficiency) — follow without being asked
- **Main session (Opus):** storyboards, building or changing sections, reviewing style frames and renders,
  copy decisions, browsing the live product.
- **Delegate to the `renderer` agent (Sonnet):** every section render, re-render after a fix, file checks (spec,
  seam, pauses) and stitching. Pass it the section ids; it reports back in a few lines.
- **Delegate to the `checker` agent (Haiku):** frame grabs, still renders at given frames, contact sheets.
- If those agents are unavailable on this account, do the steps directly but keep outputs short.
- One section per session: when a section is approved and rendered, suggest starting a fresh session for the
  next one. The repo (storyboard, ui-notes, sections.json, git log) holds all the state a new session needs.
- Prefer half-scale contact sheets; full-size stills only for fine detail. Batch feedback into one re-render.

## Workflow (the user's standing rules)
- Plan → style frames → approval → render. Never render before the frames are approved; never render the full
  video without the final VO and the logo outro.
- Live product pages: browse only. Never submit, save or change anything unless the user explicitly asks.
- Ask before downloading any file (name, source, size).
- Fictional data only (.example emails, 555 numbers); all numbers come from `src/data.ts`.
- On timestamped feedback: fix exactly those points, show frames, re-render that section, re-stitch.
- Approved new decisions go into the style guide as a dated [Rule].
- Commit after each approved step (git user Arokia Vimal).

## Checks before showing frames (rules 2026-11-24)
- `checkCursorPace` under every cursor passes (it throws at bundle time); two to four clicks a sentence.
- Phrase mapping written from `scripts/vo-words.sh` (whisper.cpp), not from phrase lengths.
- Title cards built with `TitleFrame` from the section's real screen; one add-on; uncrowded.
- No callout card at a section's end; saves show their new row; every Export shows a `DownloadChip`;
  emails use `Email`; menus and drawers fit the box; rail points stay 34 px (long ones wrap).

## Status
`sections.json` lists each section and its status.

