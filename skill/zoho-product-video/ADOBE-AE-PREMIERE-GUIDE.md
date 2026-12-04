# Zoho product video, V2 style: After Effects & Premiere Pro build guide

**Version 1.0 · 2026-11-11 · Translated from the approved Zoho Backstage Expo Management video (V2)**

This file tells a designer, or Claude working in Adobe After Effects / Premiere Pro through a connector or MCP, how to build a product video that matches V2. Every value here is taken from the approved video's source. Content rules (script, copy) are summarized in §2; the full content guide is `references/style-guide.md` in the same kit.

> **Updated 2026-11-12 (style guide v3.0):** where this file differs, follow `references/style-guide.md` §12. In short: title cards hold at least 2 s with **one** add-on that arrives with the illustration; confirmation tags are upright white cards (not tilted pills); rail headings are sentence case on one line; hook pains carry red flags; numbers are realistic and consistent; nothing freezes during a voiceover pause; the close puts numbered captions **below** the cards and shows no call line; the closing chip cloud is centred.

**If you are Claude driving Adobe apps through MCP:** follow §11 step by step. Create comps, layers, keyframes and markers exactly with the numbers given. Ask the designer for any missing input (voiceover, screens, demo data) instead of guessing. Show a still of each section's key frames before rendering.

**Labels:** **[Rule]** = approved, mandatory · **[Rec]** = default, can change · **[Avoid]** = rejected in review.

---

## 1. Project and composition settings [Rule]

| Setting | Value |
|---|---|
| Resolution | 1920 × 1080, square pixels |
| Frame rate | **60 fps** (all timings in this guide are 60 fps frames) |
| Colour | 8-bit sRGB; no LUTs or grades |
| Section length | 14 to 23 s each; whole video about 2:30 to 3:00 |
| Audio | One narrator (ElevenLabs, US English), −16 LUFS integrated for web; optional music bed at about −24 dB under speech |
| Delivery | H.264 MP4, 1920 × 1080, 60 fps, VBR 2-pass, target ~16 Mbps (≈ CRF 16 quality), AAC 320 kbps |
| Section masters | ProRes 422 HQ, one per section |

**Structure [Rule]:** one After Effects comp per section (`02_FloorDesign`, `03_BoothSales`…), each rendered to ProRes, then assembled in Premiere in playing order: Intro → feature sections → Close → Zoho logo outro. A change to one section re-renders only that comp.

---

## 2. The content in one page

- **Arc:** Hook (3 pains in one sentence) → Promise (product + modules "into one system") → one section per module in the customer's real workflow order → Close (three payoffs mirroring the three pains, then "Run your <X> on <Product>.") → logo.
- **Section:** a bumper sentence (the *why*) over the title card, then 3 to 6 short workflow sentences, each with its own on-screen action. The last step starts with "And".
- **Voice:** calm, warm, about 150 to 160 wpm. No hype words, no exclamation marks.
- **Rail copy:** an H1 (the section name in sentence case) plus 3 to 4 points. Points are noun phrases of 2 to 5 words with "&" and no full stop: "Custom & DXF floor plans", "Instant space approval".
- **Demo world:** one fictional set of data across the whole video. Western names (US audience), `.example` email domains, 555 phone numbers, PST times. Numbers agree on every screen, and each person has exactly one photo.

---

## 3. Layout: the fixed box [Rule], the most important rule

The camera **never moves** during a section: no pans or push-ins on the frame, and the box or phone layer never scales (rule 2026-11-16). The product sits in a fixed box, and everything changes **in place** inside it. The one allowed zoom is inside the box: scale the screen precomp's content (inside a precomp sized to the box, so the box edge masks it) to 125–150% on the area in use, about 0.75 s easy ease, hold, then back to 100%. Keep it rare, at least 3 s between zoom-ins, and keep the edges of the zoomed view in blank space.

| Element | Position (frame px, origin top-left) | Size |
|---|---|---|
| Browser product window | centred at **x 702, y 540** (the left 70%) | **1240 px wide**; height follows the screen's aspect (a 2000 × 1094 screen → 1240 × 678) |
| Window corners / shadow | radius 26 px at source scale (≈ 16 px at 1240 wide); shadow: 0 25 56 rgba(30,24,110,0.28) + 0 5 15 rgba(30,24,110,0.16) | |
| Phone product | centred at **x 720, y 540**, always **whole** (never cropped) | 960 px tall, dark bezel #14142B, outer radius 64 px, 14 px bezel |
| Text rail (browser sections) | left edge **x 1392**, vertically centred | 480 px wide |
| Text rail (phone sections) | left edge **x 1060** (beside the phone, one group) | 480 px wide |
| Safe margin | 56 px from every edge for text | |
| Callouts (proof cards, tags) | dock beside or over the box's lower right corner | |

**After Effects setup:** build each product screen in its own precomp at the screenshot's native size (e.g. 2000 × 1094). Put it in the section comp scaled to 62% (1240/2000) with its anchor at the centre and position 702, 540. Its only animation is the rise-in (§5.3). **[Avoid]** Animating the precomp's position or scale to "zoom in on" details, and screen-recording a moving cursor-driven pan.

---

## 4. Visual language [Rule]

### 4.1 Colours

| Role | Hex |
|---|---|
| Light stage gradient (every section, intro included) | linear, 160°: #F1F0FD 0% → #CFCBF8 45% → #8D85F0 85% → #4B43D6 120% |
| Stage glows | radial #4B43D6 at ~67% alpha, 1300 px, centred ~x 1750 y 1170 (bottom right); radial white ~93% alpha, 1200 × 1000 px, top left. Both drift very slowly (±30–40 px over 9–10 s) |
| Title card stage | linear 135°: #5D59CC 0% → #4743B8 45% → #2C2A86 100%, plus a soft glow radial rgba(150,145,255,0.55), 1200 × 1000 px at top left |
| Title text | #F8DDFB |
| Headline / rail H1 / card ink | #16153F |
| Accent (rail ticks, highlights) | #3B35E0 |
| Upcoming rail text | #16153F at 38% opacity; ring rgba(106,107,138,0.45) |
| Card hairline | #E4E2F3 |
| Alert (intro pain marks only) | #D9534F |

### 4.2 Typography

| Use | Font | Size / weight |
|---|---|---|
| All video text (titles, rail, callouts) | **Zoho Puvi 4.5** | see below |
| Section title (title card) | Zoho Puvi 4.5 ExtraBold, UPPERCASE, two lines | 132 px, line height 1.02, tracking +10; shrink so the longest line ends ≥ 80 px from the right edge |
| Title "echo" behind it | Same words, 1.7× size, no fill, 2 px stroke white at 22% | |
| Rail H1 | Zoho Puvi 4.5 Bold, sentence case, **one line** | 66 px, tracking −15; shrink rather than wrap |
| Rail points | Zoho Puvi 4.5 Medium (current point: SemiBold) | 34 px, line height 1.22, 34 px gap between points, 52 px below the H1 |
| Proof card label / figure | Puvi 4.5 SemiBold / Black | 28 / 64 px at full size (cards are usually scaled 0.7–0.86) |
| Product UI | **the product's own fonts**: Backstage admin = Zoho Puvi (4.0); event website = Inter with Plus Jakarta Sans headings; mobile app as recorded | measured from the source |

**Font files:** in the kit, under `starter/public/fonts/` (Zoho Puvi 4.0 woff2, `puvi45/` Zoho Puvi 4.5). Install the desktop OTF/TTF versions from Zoho's font package for Adobe apps. These fonts are for internal Zoho use only. **[Avoid]** Substitute or system fonts; a missing font is a bug.

### 4.3 Product UI [Rule]

- Rebuild every screen from the **real product** as layered vector artwork (Illustrator, or AE shape and text layers) at the screenshot's pixel size. Match its layout, labels, colours and type exactly. **[Avoid]** Placing a flat screenshot as the screen: it blurs when scaled and can't change state.
- Work from **real screens**: full-width screenshots, the live product (measure it), or the HTML prototype (its CSS gives exact sizes and colours). For Backstage admin screens, use the token table in `references/backstage-ui.md`.
- Never invent panels, toasts or states. A step with no product screen (for example, a payment) becomes a **callout** (§6.3), never a fake screen.
- Swap the screenshot's sample data for the video's demo world, and use stock portraits (Unsplash License, credited) for people.

---

## 5. Motion [Rule]

### 5.1 Easing: copy these into the graph editor

All keyframes use **Easy Ease-style speed curves**, never linear. The Remotion curves translate to AE keyframe influence as follows (set by right-click → Keyframe Velocity):

| Name | Use | Cubic-bezier | AE: outgoing key (first) | AE: incoming key (second) |
|---|---|---|---|---|
| **Out** | most entrances, rises, slides in | 0.16, 1, 0.3, 1 | speed 0, influence **16%** | speed 0, influence **70%** |
| **In-out** | cross-fades, scrolls, in-place changes | 0.65, 0, 0.35, 1 | speed 0, influence **65%** | speed 0, influence **65%** |
| **In** | exits (faster than entrances) | 0.55, 0, 1, 0.45 | speed 0, influence **55%** | speed 0, influence **0.1%** |
| **Spring-in** | entrances with a slight overshoot | spring, damping 14, stiffness 120, ≈ 30 frames | overshoot ~3–5% at ~60% of the move, settle by frame 30 | use the expression in §5.4 |

### 5.2 Durations (60 fps)

| Motion | Frames |
|---|---|
| Entrance (fade + rise + scale) | **30** (spring-in) |
| Exit | **24**, ease-in |
| Product rising into its box | **40**: opacity 0 → 100% in the first ~27 frames, Y +60 → 0, scale 95 → 100% |
| Screen-to-screen cross-fade | 20–22, in-out; outgoing scale 100 → 97.5%, incoming 102.5 → 100% |
| Panel cross-fade inside the box | 14–16 |
| Click press on a button | **8**: scale 100 → 96 → 100% |
| Count-up of a number | **60**, ease-out |
| Section seam fade (end of every section) | **24** to the title-card background |
| Title-card stage → light stage | 36, in-out |

### 5.3 Feel

- **Entrances:** fade in, plus a 30 to 50 px rise and 95 → 100% scale.
- **Emphasis:** a gentle pulse (100 → 104 → 100% over 16 frames with a soft glow), a soft highlight on a row, or a ~14 px lift on the active tile.
- **[Avoid]** Hard bounces, spins, whip pans, motion blur on UI, and any micro-drift or subpixel motion on UI screens (it makes text shimmer). Only title-card art and background glows drift.
- **[Avoid]** Camera moves inside a section. The single camera move in the whole video is the final push through the logo card in the Close.

### 5.4 Handy expressions (After Effects)

Spring-in overshoot (apply to Scale or Position of a layer with two keyframes, 30 frames apart):

```js
// damped overshoot after the last keyframe — matches the Remotion spring (damping 14, stiffness 120)
var n = 0; if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }
if (n > 0 && n == numKeys) {
  var t = time - key(n).time, v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  var amp = 0.05, freq = 2.2, decay = 7.5;
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else value;
```

Rail point state from a marker (apply to the point's Opacity; the marker sits on the layer at the frame the narrator starts that line):

```js
var m = thisLayer.marker; var on = (m.numKeys > 0) ? m.key(1).time : 1e6;
var a = linear(time, on, on + 16 * thisComp.frameDuration, 0, 1);   // 16-frame tick
38 + 62 * ease(a, 0, 1);
```

---

## 6. The building blocks: make each one a precomp / MOGRT

Build these once as Essential Graphics templates (MOGRTs) with the editable properties listed, so every section reuses identical pieces.

### 6.1 Title card (bumper)

- **Background:** the title-card stage (§4.1), full frame.
- **Right:** the UPPERCASE two-line title, left edge at **x 1060**, vertically centred. Each line rises 60 px and fades in with a spring over 34 frames; line 1 starts 10 frames after the card, line 2 six frames after line 1. Exit: 24 frames, ease-in, rising 40 px.
- **Behind:** the outlined echo, 1.7× size, centred near x 1260, y 530, drifting ±8 px horizontally over ~8 s. It fades in over 60 frames.
- **Left:** the picture, 2 to 4 real-looking objects from the section's story placed on the left half: a booth card, a payment card, a badge, a tag. Each pops in with a spring 8 to 14 frames apart, tilted ±0–7°, drifting ±4 px, and leaves with the title. **[Avoid]** Generic icons, emoji, blobs or glossy neon.
- **Holds through the whole bumper sentence.** It starts leaving on the last word.
- **MOGRT properties:** Title line 1, Title line 2, title size.

### 6.2 Text rail

- **Layout:** the H1, then the points, as in §3 and §4.2.
- **Marker:** a 30 px circle with a 3 px stroke.
  - Upcoming: stroke rgba(106,107,138,0.45), fill white at 35%.
  - Spoken: fills #3B35E0, scales 60 → 100% over 16 frames, and a white check draws in (trim path 0 → 100%) over the same 16 frames.
- **Current point:** SemiBold, nudged 4 px right, with a soft ring halo of 8 px at #3B35E0 14%. It goes back to Medium when the next point starts; done points stay ticked at full colour.
- **Timing:** the rail slides in from +30 px over 30 frames (ease-out) **only after the product has settled**, about 50 frames after the title starts leaving. It fades out with the section's seam (20 frames).
- **Phone variant:** the same rail at x 1060. Intro pains variant: the marker fills #D9534F with an "!" instead of a check.
- **MOGRT properties:** H1, points 1–4.

### 6.3 Proof callouts

- **Tint card (a result number):** a soft tinted pill-card with a 52 px radius at full size and padding 30 / 54 / 30 / 36 px. Inside: an 86 px dark disc with a white line mark, a 28 px SemiBold label and a 64 px Black figure.
  - Green tone: background #DDEFE0, ink and disc #1E4D2B.
  - Lavender tone: #E6E3FF background, ink #231D73, disc #2B2390.
  - Amber tone: #FBEBCB background, ink and disc #6B4306.
  - Examples: "Kitewave Commerce paid you" / "$18,000.00"; "Synced to Zoho CRM" / "21 verified leads" (the figure counts up over 60 frames). Use it scaled 0.7 to 0.86, with a lifted shadow (0 30 70 rgba(30,40,90,0.30)) when it floats over the window.
- **Status tag (V2):** an upright white card with an 18 px radius, a 1 px #E4E2F3 border and shadow 0 16 36 rgba(30,24,110,0.16). Inside: a 52 px tile tinted #ECEBFF with a #4B3FD8 line icon, and a sentence-case label at 30 px SemiBold #16153F. Examples: "Collateral live", "Staff added", "Lead scanned", "No chasing", "Re-booked for 2028".
  - **[Avoid]** The V1 tilted dark uppercase pill sticker.
- **Mood surface (title-card art):** a white card with an 18 to 24 px radius, a 1 px #E4E2F3 border and shadow 0 10 28 rgba(40,34,120,0.10) + 0 1 2 rgba(40,34,120,0.06). Small labels are uppercase at 15 px SemiBold, tracking +140, #8A89A8.

### 6.4 Cursor

- **Shape:** the standard arrow, white with a dark outline, about 1.6× system size at frame scale.
- **Movement:** it moves on a **gentle arc**, never a straight line. Use a curved motion path with an easy-ease and a ~4% overshoot as it settles. Each move takes 24 to 40 frames.
- **Clicks:** an 8-frame press (the cursor shrinks to ~85%) plus a soft ripple ring that expands and fades over 20 frames. The pressed button scales 100 → 96 → 100%.
- **Placement:** the cursor lives *inside* the product precomp, so it stays in the box. On mobile, use tap ripples instead of a cursor.
- **Timing:** **land each click on the word that names the action.**

### 6.5 Section seam

The last **24 frames** of every section fade to the title-card stage (§4.1). The glow must sit exactly where it is on the next title card's first frame, so the cut is invisible. Hold about **1.7 s** of quiet before the seam starts.

---

## 7. Timing to the voiceover [Rule]

1. **One voiceover file per section.** Import it into the section comp.
2. **Mark the phrases.** Add a comp marker at the **start** and **end** of every phrase; name each marker with the phrase text. In Premiere, Speech to Text gives exact word times you can copy; or use waveform pauses. Claude can generate the list for you from the mp3 (`scripts/vo-phrases.py` in the kit outputs start and end times in seconds).
3. **Add held beats.** Razor the voiceover in the silence after each sentence and slide the rest later by **30 frames (0.5 s)**. Add more where a screen needs reading time: up to 90 frames for a details panel, 140 for an approval drawer. Never time-stretch the voice.
4. **Place every beat relative to its phrase marker:**

| Beat | Lands at |
|---|---|
| Title card in | frame 6 |
| Voice starts | ~frame 50 (the card lands first) |
| Title card out | end of the bumper sentence (+4 frames) |
| Product rises into its box | ~30 frames before the next sentence starts |
| Rail slides in | once the product has settled |
| A rail point ticks | on the **first word** of the line it stands for |
| A click | on the word that names the action ("**Approve**", "**scan**") |
| A screen/state change | just before its sentence, never seconds early |
| Proof card / tag | on the outcome word ("**paid**", "**synced**", "**locks**") |
| Section end | last word + ~100 frames (the hold includes the 24-frame seam fade) |

**[Avoid]**
- Long empty pauses after title cards.
- A product screen arriving long before its sentence.
- Text appearing before the voiceover reaches it.
- Captions that repeat the voiceover word for word.

---

## 8. Section anatomy on the timeline (one section, top layer first)

```
V8  Seam fade (title stage, last 24 f)
V7  Proof callout (tint card / tag)            ← on the outcome word
V6  Text rail (MOGRT)                          ← points keyed to phrase markers
V5  Product precomp in its fixed box           ← rises in, then only in-place changes inside
       └ inside: screen states, drawers, cross-fades, cursor
V4  Title card picture (2–4 popped objects)    ← 0 → end of bumper sentence
V3  Title text + echo (MOGRT)
V2  Title stage (indigo)                       ← fades to light over 36 f at title out
V1  Light stage gradient + glows               ← whole section
A1  Voiceover, razored into sentences with 0.5 s holds
A2  (optional) music bed, ducked under speech
```

---

## 9. Intro and close formats

- **Intro (≈18 s):** on the light stage, a large heading on the left ("Expo operations / get messy / fast."). On the right, a tidy board of cards slips in **one by one on the words that name them**: a floor plan card filling up, an overdue invoice card, a sponsor card with empty metrics. On "messy fast" the board gets buried under an email thread, red count badges and sticky notes. On the promise sentence the board clears, the heading becomes "Streamlining the workflow", and four labelled module tiles rise. Each tile lights on its spoken name and stays lit. On "into one system" they merge into the product logo card, with "All in **one system.**" ("one system." in #3B35E0).
- **Close (≈19 s):** three payoff columns, each built on its phrase with a visual proof ("92% booked"; the paid card plus a "No chasing" tag; the sponsor card plus a "Re-booked for 2028" tag). Then the call line "Run your <X> on <Product>." over a cloud of feature chips at three depths. The product logo card lands on the product name, the camera pushes through it into white, and the Zoho logo animation plays, starting and ending on white.

---

## 10. Quality checklist before export

- [ ] 1920 × 1080, 60 fps; fonts are Zoho Puvi 4.5 (video text) and the product's own fonts (UI). No substitutes.
- [ ] The product stays in its fixed box with no camera moves; phones are whole; nothing is cropped by the frame edge.
- [ ] Each screen matches the real product (layout, labels, colours), with demo data from one consistent world.
- [ ] Title holds through its sentence; the product arrives just before the next sentence; there are 0.5 s holds at sentence ends.
- [ ] Rail: H1 on one line, 3–4 points, grey until spoken, each ticks on the first word of its line, and it enters only after the product has settled.
- [ ] Every click and state change lands on its word; the section ends on a proof moment, then ~1.7 s of hold and the 24-frame seam fade.
- [ ] Callouts use the tint card / tag style; no generic template graphics, emoji or icon-only tiles.
- [ ] Cross-fades never show two differently sized UIs on top of each other: morph the shared element, or fade out before fading in.
- [ ] Numbers, names and photos agree across all sections; each person has exactly one photo.
- [ ] Audio at −16 LUFS; no clicks at the razor cuts (2-frame audio crossfades).

---

## 11. Step-by-step for Claude via Adobe MCP / connectors

1. **Collect the inputs:** the section's voiceover mp3, its script, the screens (screenshots, prototype HTML or live URLs) and the demo data. Confirm the section list and order with the designer.
2. **Storyboard:** for each section, write a table of line → on-screen action in the fixed box → rail point → proof callout. Get approval before building.
3. **In After Effects:** create the project and a 1920 × 1080, 60 fps comp per section, named `NN_SectionName`. Import the voiceover. Add phrase markers (§7).
4. **Build the screens:** create one precomp per product screen at the source pixel size, built from shape and text layers to the measured values. Add its states (drawer open, row added) as layers toggled or cross-faded on markers. Put the cursor inside it.
5. **Assemble the section** (§8):
   - Add the stage layers and the title card MOGRT, timed to the bumper sentence.
   - Place the product precomp at 702, 540 at 62% (browser) or the phone at 720, 540.
   - Add the rail MOGRT with point markers, then the proof callout, then the seam fade.
   - Apply the easing values from §5.1 to every keyframe.
6. **Check with stills:** render a still at each key beat (title, product in, each click, proof, last frame) and show them to the designer. Fix overflow, overlaps, cursor misses and cut edges first.
7. **Render** each section to ProRes 422 HQ.
8. **In Premiere Pro:** create a 1920 × 1080, 60 fps sequence, place the section renders in order with no transitions between them (the seam fade is built into each section), add the music bed if any, normalize to −16 LUFS, and export H.264 (§1).
9. **On a revision:** change only the affected section comp, re-render it, and replace it in the Premiere sequence.

*Keep this file in sync with `references/style-guide.md`. When a new decision is approved on a future video, add it to both as a [Rule] with the date.*
