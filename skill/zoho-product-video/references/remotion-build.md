# Building a V2 product video in Remotion

**Version 3.0 · 2026-11-12.** This is the build half of the style guide: how the Zoho Backstage Expo Management video (V2) is made, written so a new video can be built the same way from a voiceover plus product screens. `style-guide.md` says *what* goes on screen; this file says *how*. The `starter/` folder is a working project that renders one complete V2 section; copy it and replace the example.

---

## 1. Stack

| Piece | Version / value |
|---|---|
| Remotion (`remotion`, `@remotion/cli`, `@remotion/google-fonts`) | 4.0.540 (pin the exact version) |
| React / React DOM | 18.3.1 |
| TypeScript | 5.6 |
| Output | 1920 × 1080, 60 fps, H.264 `yuv420p`, CRF 16, AAC audio |
| Section masters (for joining) | ProRes 422 HQ `.mov` |
| Python 3 + numpy + Pillow | voiceover phrase detection, contact sheets |
| ffmpeg | the one bundled with Remotion: `npx remotion ffmpeg` / `npx remotion ffprobe` (it lacks some filters such as `fps`, `tile` and `volumedetect`; use Python for those jobs) |

Render with `--gl=angle` on macOS.

---

## 2. Project layout (starter/)

```
sections.json                  playing order, output file names, approval status, optional music bed
scripts/vo-phrases.py          voiceover → vo.json (phrase start/end times)
scripts/render-section.sh      render one or more sections (ProRes master + H.264 review copy)
scripts/stitch.sh              join section masters into the final mp4 (no re-render)
public/fonts/                  Zoho Puvi 4.0 (product UI) and puvi45/ (Zoho Puvi 4.5, video text)
public/vo/<section>.mp3        one ElevenLabs file per section
public/people/<name>.jpg       one portrait per fictional person (never reused for someone else)
src/theme.ts                   palette, fonts, easing, FPS
src/motion.ts                  enter / exit / prog / press / pulse / drift / lerp
src/components/                shared V2 pieces (see §5)
src/sections/<id>/timing.ts    the section's beat sheet, anchored to its vo.json
src/sections/<id>/vo.json      phrases detected from the voiceover
src/sections/<id>/*.tsx        the section's screens and its composer
src/sections.ts                id → component + duration
src/Root.tsx                   one composition per section + Master
```

Keep each section's data, screens and timing in its own folder. Shared files (`theme.ts`, `components/`, `sections.json`, portraits) change only deliberately, because they reach every approved section.

---

## 3. The frame (fixed box, locked camera)

Everything is positioned in **frame pixels** (1920 × 1080). Title cards use **stage coordinates** (origin at the centre) through `<Stage>`.

| Element | Placement |
|---|---|
| Browser UI | Authored at **2000 × 1094** (the screenshot's pixel space), shown **1240 px wide**, centred at **x 702, y 540**: the left 70%. `<ProductBox>` does this. |
| Phone UI | Shown **whole**, 960 px tall, centred at **x 720**. `<PhoneBox w h>` (screen authored in the recording's CSS px, e.g. 390 × 844). |
| Text rail | `<Rail>` at **x 1392**, 480 wide, vertically centred (browser sections); **x 1060** beside a phone. |
| Callouts | Dock beside the box; use `toFrame(x, y)` to convert a screen point to frame px. |

**The frame camera does not move during a section, and the box never scales.** No `<Camera>` moves and no `scale()` on the `ProductBox` or `PhoneBox` itself. The UI *inside* the box may zoom (rule 2026-11-16): use `src/components/UiCamera.tsx`, where `uiCamera(vw, vh, moves, name)` takes shots `{ Z, cx, cy }` (UI px at the viewport centre, clamped so the UI always fills the viewport) or `"wide"`, and wrap the screens plus their taps or cursor in `<UiCamFrame>`. It throws on zooms over 1.5×, on a new zoom-in less than 180 frames after the last move, and on a hold shorter than 90 frames. Add a timing guard so the camera is back out before any tap outside the zoomed view. On a phone, pin a status bar outside the camera while zoomed. The console scene's `Cam` is the original example. Everything else changes *inside* the box: drawers slide, tabs cross-fade, booths flip. (The only frame-camera move in the whole video is the final push through the logo card in the close.)

No micro-drift on UI: sub-pixel motion makes text and 1 px lines shimmer. Set `textRendering: "geometricPrecision"` and `WebkitFontSmoothing: "antialiased"` on the section root.

---

## 4. Timing: the voiceover drives everything

### 4.1 One voiceover file per section → phrases

```bash
python3 scripts/vo-phrases.py public/vo/<section>.mp3 src/sections/<section>/vo.json
```

It decodes the audio, finds pauses (below −40 dB for ≥ 0.15 s) and writes `{ duration, phrases: [{start, end}] }` in seconds. Print it and **write the phrase text as a comment at the top of `timing.ts`**, so every beat can be checked against the words. If a phrase splits where it shouldn't (or two merge), adjust `--min-silence` / `--threshold-db`, or split by hand.

**Then check the mapping against the words (rule 2026-11-24).** Silence alone can put a sentence break in the wrong place: in the Ticketing Capacity section a 0.13 s gap read as the break after "classes" and the real 0.6 s break read as a pause inside the next line, so every channel tag landed one word early. Run

```bash
scripts/vo-words.sh public/vo/<section>.mp3   # whisper.cpp, offline: sentences, then one word per line with times
```

and write the phrase comments in `timing.ts` from the transcript. Its sentence breaks are reliable; its word times are good to about 0.1–0.2 s, so anchor beats to the phrase starts from `vo.json` and use the transcript to say which phrase holds which words (and roughly where a word sits inside a phrase). Setup once per machine: `brew install whisper-cpp` and the English base model in `~/whisper-models/` (ask before downloading, ~148 MB). macOS speech recognition can't be used from a script (TCC kills it).

### 4.2 Beats are "phrase + offset", never raw frames

```ts
const at  = (p: number, o = 0) => VO_DELAY + Math.round(vo.phrases[p].start * FPS) + shift(p) + o;
const end = (p: number, o = 0) => VO_DELAY + Math.round(vo.phrases[p].end   * FPS) + shift(p) + o;

export const T = {
  duration: end(LAST, 100),     // last word + the section-end hold (incl. the 24-frame seam fade)
  titleIn: 6,
  titleOut: Math.max(end(0, 4), TITLE_HOLD), // holds through the bumper sentence, and at least 2 s (TITLE_HOLD = 126)
  productIn: at(1, -30),        // the product arrives just before the next sentence
  railIn: at(1, 4),             // the rail comes once the product has settled
  point1: at(1),                // a rail point ticks on the FIRST word of its line
  clickApprove: at(4, 86),      // clicks land on the word that names the action
  ...
};
```

A new take of the same script re-times the whole section by itself. A `PHRASES` check throws if the phrase count changes (the wording changed: review the mapping), and an `ORDER` check throws if a new take would put two beats out of order.

### 4.3 Held beats (pauses)

V2 adds about **0.5 s (30 frames) after every sentence**, more where a screen needs time (a drawer to be read, an approval to land). The voiceover is cut in the silence between phrases and later segments play later:

```ts
export const PAUSES: Record<number, number> = { 0: 30, 1: 30, 2: 90 }; // phrase index → extra frames after it
// VO_SEGMENTS (in timing.ts) turns this into <Audio trimBefore trimAfter> segments placed at their delayed starts.
```

The section plays them with:

```tsx
{VO_SEGMENTS.map((seg) => (
  <Sequence key={seg.from} from={seg.start}>
    <Audio src={staticFile("vo/<section>.mp3")} trimBefore={seg.from || undefined} trimAfter={seg.to} />
  </Sequence>
))}
```

Don't time-stretch the voice; holds are always added silence. `VO_DELAY` (about 50 frames) lets the title card land before the first word.

### 4.4 Section anatomy in frames

1. `0 → titleOut`: `TitleBackground` (indigo) + title art (`Pop`) + **one** `<AddOn>` callout (lavender `TintCard` at 0.6 scale) arriving with the art and placed **just below it, never over the UI or the title** + `TitleText`. Holds through the bumper sentence and at least 126 frames (2.1 s). When the art overlaps the title's outline echo, render `TitleText` first so the art sits on top, and give circles or nodes in the art a solid fill. `<CornerLogo bgToLight={T.bgToLight} />` in every section (white over the indigo, hidden over logo sequences with `hide`).
2. `bgToLight`: the indigo fades to the lavender `Background` over 36 frames.
3. `productIn`: `<ProductBox p={enter(frame, productIn, 40)}>` rises into place.
4. `railIn`: `<Rail>` slides in; `on[i]` = the frame each point's line starts.
5. Workflow: one in-place state change per sentence; the cursor clicks on its word (`press()` on the button).
6. Proof: a `TintCard` (number) or `Tag` (status) docks beside the box. Tags around a phone alternate sides and overlap its edges; right-side tags must stay clear of the rail.

During every held pause something keeps moving: start the next element's entrance at the start of the hold instead of waiting for its word (e.g. a scanned badge drifts in from the moment the camera screen opens, ease in-out, with a small sine sway that stops on lock). A still element at the frame edge for ~1 s reads as "stuck".
7. `duration − 24 → duration`: `<SectionOutro>` fades to the title background **exactly as the next section's frame 0 shows it**, so stitched sections join invisibly.

---

## 5. Shared components (src/components/)

| Component | Use |
|---|---|
| `Fonts.tsx` → `useFontsReady()` | Call first in every section. Blocks frame 0 until Inter, Plus Jakarta Sans, Zoho Puvi 4.0 and 4.5 are loaded. A fallback font is a bug. |
| `theme.ts` | `C` palette (`bgLight #F1F0FD`, `headline #16153F`, `accent #3B35E0`…), `FONT_BRAND = "ZohoPuvi45"` (video text), `FONT_UI = "ZohoPuvi"` (admin UI), `FONT_SITE = "Inter"` / `FONT_HEAD = "Plus Jakarta Sans"` (event website), `ease`, `FPS`. |
| `motion.ts` | `enter(frame, at, dur?)` spring 0→1 (~30 f, slight overshoot) · `exit()` ease-in, faster · `prog(frame, at, dur, easing)` · `press(frame, at)` 1→0.96→1 click · `pulse()` · `drift()` (title cards only) · `lerp()`. |
| `Background` | The lavender → violet stage with slow glows. Same on every screen, intro included. |
| `TitleBackground` / `SectionOutro` / `OUTRO` | Indigo title stage; the 24-frame seam fade. |
| `TitleText` | The section title: UPPERCASE, Puvi 4.5 ExtraBold, `#F8DDFB`, two lines, outline echo behind, rises in and leaves at `outAt`. Auto-sizes to keep 80 px clear of the right edge (add new words' widths to its `W100` table for an exact fit). |
| `TitleArt` → `Pop` | Places one illustration piece on the title card (stage coords): pops in at `at`, drifts slightly, leaves with the title. Build each card's picture from 2–4 Pops of real-looking objects (a booth card, a payment card, a tag). |
| `ProductBox` / `PhoneBox` / `toFrame` | The fixed boxes (§3). |
| `Rail` | H1 + 3–4 points, all at 34 px in every section; a point too long for one line wraps onto two balanced lines (2026-11-24). Upcoming points grey with a ring; on `on[i]` the marker fills, the tick draws, the point goes bold and nudges right; it stays ticked. `mark="alert"` for pain points. |
| `MoodUI` → `TintCard`, `Tag`, `Sticker`, `MoodSurface`, `SmallCaps`, `MoodPill`, `MoodChip` | The callout language. `TintCard({tone, mark, label, figure})` for the proof number. `Sticker` renders the V2 upright `Tag`. `MoodSurface` is the flat white card for title-card art. |
| `Cursor` | Moves on gentle arcs with a hand-like ease and a small overshoot, dips and ripples on `clicks`. Put it **inside** the box (screen coordinates); `size ≈ 2.2` there. |
| `cursorPath`, `checkCursorPace` (Cursor.tsx) | Build moves from one waypoint per click with `cursorPath([{x, y, arrive}])` (each move leaves ~20 frames after the last click and uses all the time it has). Call `checkCursorPace(name, start, CURSOR, CLICKS)` under every cursor: it throws at bundle time when a move of d UI px is shorter than 14 + d/28 frames or two clicks are under 40 frames apart (rule 2026-11-24). Fix by dropping clicks, prefilling, or adding a pause, never by speeding the cursor. |
| `DownloadChip` | The download proof for every Export/Download click: a file chip under the box's right edge, its bar fills, a check lands (rule 2026-11-24). |
| `TitleFrame` → `TitleFrame`, `TitleHead`, `TitleRow`, `TitleText9`, `TitleBar`, `TitlePill`, `useTitleBuild`, `HERO`, `HERO_ADDON_Y` | Title-card art as a framed slice of the real admin UI (rule 2026-11-24): navy top bar with the bold mark, page title, primary button, then one table or panel, authored in admin px and scaled to 740 × 480. Place it with `<Pop x={HERO.x} y={HERO.y}>` and the `AddOn` at `x={HERO.x + 100} y={HERO_ADDON_Y}`. The example section's `TitleMeetings` shows the pattern; the Ticketing video's `src/sections/shared/TitleMockups.tsx` has seven worked cards. |
| `Email` / `EmailRow` | The one email template (rule 2026-11-24): inbox line, branded header with the event logo, headline, short body, detail block, pill button, footer. Pass the demo event's `brand` (name, date line, mark). |
| `Window` → `Abs` | `<Abs x y w h>`: absolute box in screen px, the building block of every rebuilt screen. |
| `Icons` | A line icon set (24 px grid). Never use text glyphs (←, ⋮, ★, ✓) for icons; they can fall back to another font. Add an SVG path instead. |
| `Counter` / `countValue` | Count-ups over ~1 s, ease-out (numbers in proof cards). |
| `UiCamera` → `uiCamera`, `UiCamFrame` | Zoom **inside** the fixed box (§3): max 1.5×, 44-frame moves, ≥90-frame hold, ≥180 frames between zoom-ins; it throws when a rule is broken. Wrap the screens and the cursor in `<UiCamFrame>`. |
| `TitleArt` → `AddOn` | The title card's one callout: `<AddOn at outAt label figure mark x y />`, a lavender `TintCard` at 0.6 scale that arrives with the art. Place it below the art. |
| `CornerLogo` | The product logo at the top right (195 px, right 48, top 44); white while the indigo shows; `hide={[[from, to]]}` around logo sequences. Swap `public/brand/backstage-logo-*.png` for another product. |

---

## 6. Rebuilding the product UI (vector, never screenshots)

Screens are React components built from `<Abs>` boxes in the **source's own pixel space**, so every measurement can be copied straight from the input. State (selected booth, drawer open, row added) comes in as props from the section's timeline.

### 6.1 From screenshots

1. Use full-width screenshots of the real product (2000 px wide is ideal; any width works if you set the screen size to match).
2. Measure each element: x, y, width, height, font size and weight, colours, radius, borders. Rebuild it exactly; don't restyle or "improve" it. **Stick to what the screenshot shows**: no invented panels, toasts or states. If a step has no screen (e.g. payment), show it as a callout in the video's own style (`TintCard`/`Tag`), not a fake product screen.
3. Replace photos with vector shapes or approved stock portraits; replace the screenshot's sample data with the video's demo world.

### 6.2 From an HTML prototype or a live page

Better than screenshots: read the **computed styles**. In a browser with the page open, run a script that lists every text element's `left/top/width/height`, `font-family`, `font-size`, `font-weight` and `color`, and the background colour of the key containers. Copy the product's CSS variables (`--ulx-primary` etc.) into a tokens file. Scale CSS px to screen px with one factor (e.g. `ux = n => n * 2000 / 1512` for a 1512 px wide page). `backstage-ui.md` is the result of doing this for the Backstage admin; reuse its tokens for any Backstage admin screen.

Fonts: the Backstage **admin** uses Zoho Puvi (4.0, `ZohoPuvi`); the **event website** uses Inter with Plus Jakarta Sans headings; the **mobile app** keeps its own. All non-UI video text uses Zoho Puvi 4.5 (`ZohoPuvi45`).

### 6.3 Demo world

Keep all names, numbers and copy in one data file per video and never type demo copy inline. One fictional world for the whole video (event "Zylker Summit 2027", exhibitor "Kitewave Commerce" at P101, US$18,000…). Western names for a US audience, `.example` email domains, 555 phone numbers, PST times. Every number agrees across screens (booked counts are *computed* from the data, not typed). Each person has one portrait used for nobody else; credit stock photos (Unsplash License) in the demo doc.

---

## 7. Render and check

### 7.1 Stills first, then video

```bash
npx remotion bundle --out-dir build
npx remotion still build <SectionId> out/f300.jpg --frame=300 --gl=angle
```

Render 8–12 stills per section at the key beats (title, product in, every click, proof, end) and paste them into one contact sheet (Pillow) for review. Fix everything visible in the stills before rendering video. Look specifically for: text overflowing or wrapping where it shouldn't, the cursor not on its target, overlaps between the rail and the product, anything cut by the frame edge, fallback fonts, and identical faces on different people.

### 7.2 Render a section, join the video

```bash
scripts/render-section.sh <SectionId>     # out/sections/NN-name.mov (ProRes) + out/review/NN-name.mp4 (H.264)
scripts/stitch.sh                         # joins all sections in sections.json order → out/<final>.mp4 (about a minute)
```

A change to one section re-renders only that section, then re-stitches.

**Music** (2026-11-20, the Expo mix) is added only in the stitch, from `sections.json`:

```json
"music": "public/music/bed.wav", "musicVolume": 0.16, "musicTrim": 4.5,
"musicOpen": 0.38, "musicOpenAt": { "section": "Outro", "seconds": 11.667 }
```

The bed starts on the first frame; `musicTrim` skips the track's silent lead-in; it plays at `musicVolume` under the voiceover, rises over 1 s to `musicOpen` from `musicOpenAt` (where the outro's voiceover ends), and fades out over the last 0.5 s. Remotion's ffmpeg has no `afade` or `fps` filter, so the fades are folded into one `volume` expression (and frame rates use `-r`).

**Example zoom** (from the AI video's Design assist section):

```ts
const cam = uiCamera(VW, VH, [
  { at: T.zoomIn, to: { Z: 1.14, cx: DLG_C.x, cy: DLG_C.y } }, // ease in on the dialog in use
  { at: T.zoomOut, to: "wide" },                               // back out before the next screen
], "Design assist");
// <UiCamFrame cam={cam(frame)} w={VW} h={VH}> screens + Cursor </UiCamFrame>
```

### 7.3 Check the file, not just the code

- **Spec:** `npx remotion ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of csv=p=0 file.mp4`.
- **Transitions:** extract frames either side of each screen change with `npx remotion ffmpeg -ss <t> -i file.mp4 -frames:v 1 x.png`; a cross-fade must never show two differently sized UIs on top of each other.
- **Seams:** the last frame of a section and the first of the next should differ by ~0/255 on average.
- **Pauses:** decode to WAV and list silences > 0.25 s with numpy to confirm every held beat landed where intended.
- Say plainly what was checked (stills, frames) and what wasn't (full-speed playback).

---

## 8. Process with the team

1. **Inputs:** the section's voiceover (one mp3), its script lines, and the screens (screenshots, URLs to browse, or the HTML prototype). Ask for anything missing before guessing a screen.
2. **Storyboard first:** a table of line → screen → action → rail point → proof, mapped to the detected phrases. Get it approved.
3. **Styleframes:** a contact sheet of stills. Get them approved.
4. **Render** the section; deliver the review mp4 with a short list of what's in it and any choices made (invented demo data, callouts standing in for missing screens).
5. **Approval:** copy the render to `out/approved/NN-name_vN_DATE.mp4`, set its status in `sections.json`, commit, and tag `<section>-approved-vN`.
6. **Changes later:** change the smallest thing, re-render that section only, re-stitch, and say which approved sections a shared change touches before re-rendering them.

---

## 9. Pitfalls we hit (and the fix)

| Symptom | Cause | Fix |
|---|---|---|
| UI text "vibrates" | Sub-pixel camera push / drift on UI | No camera moves or drift on UI screens; `geometricPrecision` text. |
| A box border disappears on some frames | `borderBottom: undefined` overriding the `border` shorthand | Set all four sides explicitly. |
| Wrong glyph or font in a frame | Text glyphs (←, ⋮, ★, ✓) or a font not yet loaded | SVG icons only; `useFontsReady()` first in every section. |
| Render fails: `inputRange must contain only finite numbers` | `Infinity` used as a "never" frame in `interpolate` | Use a large number (`1e6`). |
| Cross-fade shows a double image | Two differently scaled views fading over each other | Morph the shared element (the plan grows from widget to full page) while the chrome cross-fades, or fade out before fading in. |
| Title or heading runs off the frame | Long words at a fixed size | `TitleText`/`Rail` auto-fit; check long titles in a still. |
| Auto-fit heading still touches the frame edge | Canvas `measureText` and a hidden span both read ~12% narrower than the heading as drawn | `Rail` measures with a hidden span and scales by `WIDE = 1.14`; verify the long headings in a full-size still. |
| Thin highlight / gradient details look missing in a review sheet | Half-scale stills soften them | Check fine details in a full-size still before judging. |
| A lanyard or badge shows over the previous screen during a slide | The element extends past its screen while the screen slides in | `overflow: hidden` on the sliding screen. |
| Font fetch timeout on a render | Network fonts (`Inter`, `Plus Jakarta Sans`) load slowly | Add `--timeout=120000` to `remotion still/render`. |
| The same face on two people | Reused or near-identical stock photo | Unique file per person; compare portraits by eye before use. |
| A shared change silently alters approved sections | Edited `theme`/components/portraits | Add new files instead of overwriting; list the approved sections affected before re-rendering. |
| Title art or small UI text shimmers | A `drift()` or move giving fractional pixels | Round drift to whole pixels (`Math.round`), as `Pop` does. |
| Outline title text shows through title art | A translucent ring or node over the echo | Solid fills on circles; render `TitleText` before the art. |
| A link silently downloads a big file | A logo or asset URL redirects to a zip | Check the headers first (`curl -sIL`), then name the file, source and size and ask before downloading. |
| `Filter not found` in the stitch | Remotion's ffmpeg lacks `afade` / `fps` | Fold fades into a `volume` expression; use `-r` for frame rates. |
| One-frame camera "cut" lands a frame late | A 1-frame move starting on the cut frame | Start it one frame earlier (`at: cut - 1, dur: 1`). |
| Tags or clicks land a word early or late though the beat sheet looks right | Silence-based phrases put a sentence break in the wrong gap | Map phrases with `scripts/vo-words.sh` (whisper.cpp); measure the rendered file (tag appearance vs speech) before sending. |
| "The mouse moves too fast, too many clicks" | Each move's duration was the gap left over between two beats | `cursorPath` (one waypoint per click) + `checkCursorPace`; fix failures by prefilling, dropping clicks or adding a pause. |
| A menu label is cut at the box edge | A menu anchored to a button at the right edge, too narrow for its label | Open menus inward with room for the longest label; check the frame where it is read. |
| One rail looks smaller than the others | Auto-fit shrank every point to fit one long point | Points stay 34 px and wrap (2026-11-24 `Rail`). |
| A shell edit with `$` in a heredoc is refused as an unsafe `rm` | The safety parser can't read the quoting | Make the edit with the file editor instead. |
| `brew install` fails on permissions | `/opt/homebrew` not owned by the user | The user runs `sudo chown -R <user> /opt/homebrew`; never run sudo yourself. |
