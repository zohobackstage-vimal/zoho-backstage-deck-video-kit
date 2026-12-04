---
name: zoho-product-video
description: Build a Zoho product launch / feature motion-graphics video in the approved V2 style (Zoho Backstage Expo Management), in code with Remotion, from a voiceover plus the module's UI screens (screenshots, URLs, or an HTML prototype). Also covers narrated slide-deck videos (references/deck-video.md: cursor clicks, pointer placement). Use when asked to make, animate, storyboard or render a product module video, a feature section, or a launch video in "our style" / "the Expo style" / "V2 style".
---

# Zoho product video (V2 style)

You make product videos the way the approved Zoho Backstage Expo Management video (V2) was made: real product UI rebuilt as vector React components in Remotion, locked in a fixed box on the left 70% of the frame, a text rail on the right that ticks as the narrator speaks, every beat timed to the voiceover's words, and calm, uniform motion.

Read these before writing anything:

- `references/style-guide.md` — the content and visual rules: script, rail copy, layout, motion, callouts, a fully worked example. Treat **[Rule]** as mandatory, **[Avoid]** as forbidden, **[Rec]** as the default.
- `references/remotion-build.md` — how it is built: frame layout, timing system, shared components, rebuilding UI, render and checks, known pitfalls.
- `references/backstage-ui.md` — measured tokens for Backstage admin screens (fonts, colours, type scale, component metrics).
- `references/best-practices.md` — the shareable motion playbook (2026-11-24): pacing in frames, easing, zoom rules, title cards, callouts, music, the working loop, and the AI and Ticketing videos' lessons. Where it is newer than the style guide, it wins.
- `references/deck-video.md` — for a video built from a **PDF deck + recorded voiceover** (not a product-UI rebuild): the deck look, the word-synced cursor and click, **how to place pointers correctly** (measured from `lines.json`, beside text, audited on every page), point order and spacing, delivery encode. Use the kit's `template/` project for that, not `starter/`.
- `starter/` — a working Remotion project with every shared V2 component and one complete example section. Copy it; don't rebuild the components.

## Inputs to collect (ask for what's missing; never guess a screen)

1. **Voiceover**, one mp3 per section (ElevenLabs, US English), and the **script text** for it.
2. **Screens** for every step the script names: full-width screenshots, URLs you may browse (read-only: never submit, approve or change anything on a live product), or the module's **HTML prototype** (best: read computed styles directly).
3. **Demo world**: the fictional event/company/people/numbers, or permission to propose one consistent with the guide (western names, `.example` emails, 555 numbers).
4. Any **brand assets**: logo SVGs, fonts (Zoho Puvi 4.0 and 4.5 are in `starter/public/fonts/`).

## Process (one section at a time)

1. **Set up:** copy `starter/` to a new project folder, `npm install`, run the example once (`npx remotion studio` or a still) to confirm fonts and rendering work.
2. **Phrases and words:** `python3 scripts/vo-phrases.py public/vo/<id>.mp3 src/sections/<id>/vo.json`, then `scripts/vo-words.sh public/vo/<id>.mp3` (whisper.cpp, offline) for the transcript with word times. Map each phrase to its script words **using the transcript**, not phrase lengths: silence detection can miss a sentence break (it put every Capacity channel tag one word early). Time anything that lands on one word from the transcript.
3. **Storyboard → approval.** A table: line → screen → on-screen action (in the fixed box) → rail point it ticks → proof (card or tag). Rail: H1 in sentence case + 3–4 points (noun phrases, "&", no full stop). Show it to the user before building.
4. **Screens:** rebuild each needed screen as a component in the source's pixel space with `<Abs>` (§6 of the build guide), state passed as props. Exact layout, labels and colours of the real product; demo data from one data file.
5. **Timing:** build the cursor with `cursorPath([{x, y, arrive}])` (one waypoint per click) and call `checkCursorPace` under it; it throws when a move is too fast or two clicks are under 0.7 s apart. Two to four clicks a sentence; prefill what the voiceover doesn't name. `src/sections/<id>/timing.ts` copied from the example: `VO_DELAY`, `PAUSES` (≈30 frames after every sentence, more where a screen must be read), beats as `at(phrase, offset)` / `end(phrase, offset)`, the `ORDER` guard. Title card holds through the bumper sentence; the product arrives just before the next sentence; each rail point ticks on the first word of its line; clicks land on the word that names the action.
6. **Compose** the section from the example: `useFontsReady()`, voiceover segments, `Background` + `TitleBackground`, title card (`Pop` art + `TitleText`; the art is a real-UI mockup built with `TitleFrame`), `ProductBox`/`PhoneBox` (no camera moves), `Cursor` inside the box, `Rail`, `SectionOutro`. No callout card at the section end: the product shows the result. `DownloadChip` on every Export, `Email` for every automatic email. Register it in `src/sections.ts` and `sections.json`.
7. **Styleframes → approval.** Render 8–12 stills at the key beats into one contact sheet; fix overflow, overlaps, misplaced cursor, cut-off edges, fallback fonts. Show the sheet.
8. **Render:** `scripts/render-section.sh <Id>`; check the file (spec, transition frames, seam, pauses) and deliver the review mp4 with a short summary: what's on screen per line, choices made, what you checked and what you didn't.
9. **Approve & join:** on approval copy to `out/approved/`, mark it in `sections.json`, commit and tag `<id>-approved-vN`; `scripts/stitch.sh` joins all sections into the final mp4.

## Model use (token efficiency)

The starter ships a `CLAUDE.md` and two project agents in `.claude/agents/`; copy them with the starter so every
session on any device or account follows them:
- **Main session (Opus):** storyboards, building sections, reviewing frames and renders, browsing the product.
- **`renderer` agent (Sonnet):** section renders, re-renders, file checks (spec, seam, pauses), stitching.
- **`checker` agent (Haiku):** frame grabs, still renders, contact sheets.
- One section per session; half-scale contact sheets by default; batch feedback into one re-render.

## Non-negotiables (the short list)

- **Registration video lessons (2026-11-24, details in `references/style-guide.md` §12):** smooth idle motion (sub-pixel transforms, no rounded floats), pressed cursor only on a click or visible drag, simplified click flows with about 1 s between clicks, widgets shown on a realistic third-party site, drag-and-drop frames that hold palette, drop target and properties panel, title cards built as Ticketing-style admin mockups, benefit-led add-on copy, no end-of-section callout cards, line-level VO replacement by splicing and re-anchoring.
- 1920 × 1080, 60 fps; one narrator; sections of ~14–23 s; whole video ~2:30–3:00.
- Product in a **fixed box**, camera **locked** during sections; phones always whole; everything changes in place.
- **Zoom only inside the fixed box** (2026-11-16): the box or phone never moves or scales; the UI inside it may ease in on the area in use (1.25–1.5×), hold, and ease back out, like the AI console scene. Keep it rare (3 s or more between zoom-ins), keep the view's edges in blank space, and keep a phone's status bar fixed.
- **Copy in the V2 Expo voice:** short capability names on the rail, 2–3 word outcomes on tags and cards, short specific pains on title cards.
- **Screens true to the UI:** no invented overlays inside the app; show AI "thinking" beside the phone or box.
- Real product UI, rebuilt as vector components, in the real workflow order. No screenshots as images, no invented screens or states. A step with no screen becomes a `TintCard`/`Tag` callout in the video's style.
- The rail: H1 + 3–4 points, grey until spoken, tick on the first word of the line, enters only after the product has settled.
- Same lavender gradient stage everywhere; indigo title cards with UPPERCASE Puvi 4.5 titles; V2 upright tags (not tilted uppercase pills).
- Zoho Puvi 4.5 for all video text; the product UI keeps its own fonts.
- One fictional demo world; numbers agree across screens; one unique portrait per person, credited.
- Calm motion: ~0.5 s eased entrances, no hard bounces or spins, no drift on UI. Every section ends on the product showing the result (no callout card) and a ~1.7 s hold, then the seam fade.
- **Cursor pace** (2026-11-24): a move of d px takes ≥ 14 + d/28 frames; clicks ≥ 0.7 s apart; two to four clicks a sentence; a visited control is clicked, a named one only lights. `checkCursorPace` must pass.
- **Saves show their result**: a saved code, rule or ticket lands as a row before the scene moves on. Every Export shows a `DownloadChip`; menus and drawers fit the box.
- **Emails** use the one `Email` template (inbox line, event-logo header, headline, short body, one detail block, one pill button).
- **Admin UI**: the top bar's Backstage mark is bold; rebuild live screens in full (Embeddable Widget with its preview); leave out status pills that add nothing ("No Republish Required").
- Title cards hold **at least 2 s**, with **one** `AddOn` callout (0.6 scale) that arrives with the illustration and overlaps its bottom edge, never the title; the corner product logo turns white over the indigo. Nothing sits frozen during a voiceover pause.
- **Title-card art is a slice of the real product UI** (2026-11-24): `TitleFrame` gives the navy top bar with the bold mark, page title and primary button, table head and rows at 740 × 480; fill it with the section's own screen and demo data, one main table or panel plus at most one supporting element. Never generic dashboard art.
- **Rail points** are 34 px in every section; a long point wraps onto two lines instead of shrinking the list.
- Callouts state the **benefit** ("Written in seconds"), not a raw metric; for new on-screen copy, offer 3–5 options first.
- A repeated flow joins at its midpoint; product waits (scans, processing) take 1–2 s.
- No sub-pixel motion on text: round drifts to whole pixels.
- Music from the first frame, mixed only in the stitch (0.16 under the voiceover, 0.38 for the logo outro).
- Third-party logos only from official brand kits, cleared for use; check where a link leads before downloading, and ask first (name, source, size).
- Hook pains are marked in **red** (alert pills, red dashed unsold booths, red "?"); demo numbers are **realistic** and identical on every screen.
- The close: captions **below** the cards ("— 01 —" + gradient verb line); the call line is spoken only; the feature cloud is centred.
- Change the smallest thing on revisions; re-render only the affected section; warn before a shared change touches an approved section.
