# Zoho Product Motion Videos: Best Practices for Working with Claude

**Version 1.0 · 2026-11-23**

This is the motion playbook from two approved Zoho Backstage videos, the **Expo Management launch (V2)** and the **AI module video**. Share it with Claude (or any AI tool) at the start of a new video project.

**What stays the same across teams:** how things move, how fast, how the zoom works, how text and callouts behave, and how you work with Claude.

**What your team decides for itself:** the script, the intro and outro copy, the product, the demo data and the brand marks.

**How to read the labels:**
- **[Rule]** was approved in a finished video; follow it unless your brief says otherwise.
- **[Rec]** is a sensible default.
- **[Avoid]** is something we tried and removed.

All timings assume **60 fps**: 60 frames = 1 s, 30 frames = 0.5 s.

---

## 0. How to start a project with Claude

Paste this with the file attached:

```
Use the attached "Zoho-Motion-Video-Best-Practices.md" as the motion and workflow standard for
this video. [Rule] is mandatory, [Avoid] is forbidden, [Rec] is the default. Our own script,
intro/outro copy and product details override the guide's examples, not its motion rules.

Product / module: <name>
Voiceover: <one mp3 per section + the script text>
UI references: <live URLs (browse only), screenshots, or a prototype / demo recording>
Demo world: <fictional event, company, people and numbers, or "propose one">
Brand assets: <logos, fonts, music>

Before building anything: give me a storyboard table (line → screen → on-screen action →
text point → proof card) and wait for my approval. Show stills before any new style and
before every render.
```

If the team has the **zoho-product-video** Remotion skill installed (§12), also say: *"Use the zoho-product-video skill."*

---

## 1. Format and frame [Rule]

| Item | Value |
|---|---|
| Canvas | 1920 × 1080, 60 fps, landscape |
| Total length | ~2:20 to 3:00 (Expo 2:45, AI module 2:28) |
| Section length | 14 to 23 s each |
| Narrator | One voice, calm and unhurried (ElevenLabs) |
| Product placement | A **fixed box** on the left ~70% of the frame (browser window centred at x ≈ 702 px, 1240 px wide; a phone shown whole at x ≈ 720 px) |
| Text | A **rail** on the right ~30% (x ≈ 1392 px, 480 px wide; beside a phone, x ≈ 1060 px) |
| Stage | The same lavender-to-violet gradient behind every product screen; deep indigo behind title cards |
| Corner logo | The product logo at the top right (≈195 px wide, 48 px from the right edge, 44 px from the top). It turns white over the indigo title background and hides during the logo intro and outro. |

**[Rule] Camera:** the frame itself never pans or zooms during a section. The only frame-level camera move in a video is the final push through the logo card into white.

---

## 2. Pacing: how fast things happen

### 2.1 The timing system [Rule]

1. **The voiceover drives everything.** Split each section's voiceover into phrases (sentences) with a silence detector. Write every beat as *phrase + offset in frames*, never as a fixed time. When the voiceover changes, the visuals move with it.
2. **The section's first sentence starts 50 frames (≈0.8 s) in**, so the title card is on screen before the voice. The intro starts sooner (20 frames), once the stage has settled.
3. **Hold ~30 frames (0.5 s) after every sentence**, never at commas, so each screen lands. Where a screen needs reading time, hold longer: we used 60, 140 and 150 frames for a scan, a chat answer and a table.
4. **Product waits are compressed:** a scan, an upload or "processing" takes 1 to 2 s on screen, never real time.
5. **Show a full flow once.** A repeat of the same flow (the certificate after the badge) joins at its midpoint.

### 2.2 Beat timing [Rule]

| Beat | When |
|---|---|
| Title card in | Frame 6 of the section |
| Title card holds | Through its whole bumper sentence, and **at least 126 frames (2.1 s)** |
| Indigo → lavender background | Just after the bumper sentence ends (~4 frames), over 36 frames |
| Product box in | ~50 frames before the first workflow sentence; it rises over 40 frames |
| Rail in | Only once the product has settled (~8 frames before the first workflow line) |
| A rail point ticks | On the **first word** of its line, not when the line ends |
| A click or tap | Lands **on the word that names the action** |
| The next screen | Arrives just before its sentence starts, not seconds earlier |
| Proof card | After the last action, on screen for at least 1 s |
| Section end | ~1.7 s of quiet hold, then a 24-frame fade into the next title background |

### 2.3 Nothing freezes [Rule]

During any voiceover pause, something is already moving. For example, the next card drifts in, a list scrolls, or a badge sways into the scanner. **[Avoid]** 2 to 3 s where nothing moves, or a lone static card at the edge of the frame.

### 2.4 Rhythm inside a beat [Rec]

- Stagger items in a list or stack **10 to 16 frames apart** (table rows 10, stacked cards 16, toggles 12).
- Space two linked actions on one line (two chips landing on two spoken names) by the words' real start times, usually 40 frames or more apart.
- Allow a cross-fade between two screens 20 frames.

---

## 3. Animation vocabulary

### 3.1 Easing curves [Rule]

| Name | Cubic-bezier | Use |
|---|---|---|
| `out` | 0.16, 1, 0.3, 1 | Things arriving and settling (rail, cards, links) |
| `in` | 0.55, 0, 1, 0.45 | Things leaving (faster than they arrived) |
| `inOut` | 0.65, 0, 0.35, 1 | State changes, zooms, scrolls, fades between screens |
| Spring entrance | damping 14, stiffness 120, mass 1 | Cards and art "popping" in, with a little overshoot |

### 3.2 Standard motions [Rule]

| Motion | Spec |
|---|---|
| **Entrance** | 30 frames (0.5 s): fade in, rise 30 to 50 px (the product box rises 60 px), scale 0.95 → 1.0 |
| **Exit** | 24 frames, ease-in; for the rail, a 20-frame fade |
| **Rail in** | 30 frames, ease-out, sliding 30 px in from the right |
| **Point tick** | 16 frames: the grey ring fills with the accent colour and the tick draws; the active point is bold, with a soft halo, and nudges 4 px right |
| **Click press** | Over 8 frames, 1 → 0.96 → 1 on the button, with a ripple at the cursor |
| **Pulse (something starts working)** | Over 16 frames, 1 → 1.04 → 1, with a soft glow |
| **Cursor** | Eases in and out and settles with a ~4% overshoot, like a hand. Its path ends 4 frames before the click. |
| **Title-card outline text** | The large ghost outline fades in over 60 frames behind the title |
| **Title art drift** | A slow drift of a few px over ~5 s, **rounded to whole pixels** |
| **Screen change** | A cross-fade over 20 frames, or a panel or drawer sliding in place |
| **Seam between sections** | A 24-frame fade into the indigo title background |

### 3.3 Feel [Rule]

- Calm and uniform. **[Avoid]** Hard bounces, spins, whip pans, glitch effects and confetti.
- **No sub-pixel motion on UI.** A drift or push on screens full of text makes the text shimmer, so round every drift to whole pixels. (On the AI video a fractional drift made a title card's art shimmer; rounding fixed it.)
- **Chat messages appear as bubbles**; they are never typed out in the message bar, and no keyboard comes up.
- **Everything plays in place:** drawers, popovers, tabs and table rows open and cross-fade inside the fixed box rather than cutting away.
- **AI at work** is shown with the product's own AI marks (Zia, or the assistant's logo turning) beside or inside the UI, never as an invented card full of text.

---

## 4. Zoom in and zoom out [Rule]

The zoom lives **inside** the fixed box. **The box or phone never moves or changes size; only the UI inside it eases in.**

| Parameter | Value |
|---|---|
| Zoom level | 1.14× to 1.5× (**max 1.5×**) |
| Move duration | **44 frames** (~0.75 s), `inOut` easing, for both zooming in and zooming out |
| Hold while zoomed | **At least 90 frames (1.5 s)** |
| Gap before the next zoom-in | **At least 180 frames (3 s)** after the previous move |
| How often | Rare: about one zoom in and out per section, on the beat that needs a closer look (a dialog step, a result table) |

**How to aim it:**
- Centre the view on the area in use (a dialog, a table, a form row), and keep the UI filling the box: never show empty space beyond the UI's edge.
- Choose a view whose edges fall in **blank space** (a margin, an empty sidebar area), never cutting through text.
- **Zoom out before** a click outside the zoomed view and before a screen change.
- Keep the cursor and ripples inside the zoomed layer, so they stay locked to the UI.
- On a phone, the status bar stays at its normal size, and you skip the zoom on edge-to-edge screens like a chat thread.

**[Avoid]**
- Zooming the whole frame or the box.
- Zooming on every beat.
- Zooms that crop a phone or window.
- Back-to-back zooms.

---

## 5. Title cards (section bumpers) [Rule]

The finished style, the same in both videos:

- **Background:** deep indigo, with the corner logo in white.
- **Left:** an illustration of the section's idea, built from the product's own UI (a badge with its detected fields, a chat card with an MCP node linked to AI tools, an event plan). It pops in with the spring entrance, drifts in whole pixels, and leaves with the title.
- **Right:** the section name in UPPERCASE, two lines (CONTENT / GENERATOR), Zoho Puvi 4.5 ExtraBold in pale pink-white (`#F8DDFB`), with a large outlined echo of the same words behind it. The title shrinks only if a line would cross the right margin.
- **One add-on callout** (§6), arriving **with** the art, placed just below the art and clear of the title. **[Avoid]** Two or more add-ons on one card.
- **Layering:** when the art overlaps the outline echo, draw the title first and the art on top. Fill any circle or node solid, so the outline text can't show through it.
- **Hold:** through the bumper sentence, and at least 2.1 s.

---

## 6. Callouts and proof cards [Rule]

They must look like part of the product's world (white or soft-tint surfaces, thin `#E4E2F3` borders, soft shadows, 18 to 24 px corners), not like generic AI graphics.

| Type | Look | Copy pattern | Example |
|---|---|---|---|
| **Tint card** (proof, title add-on) | A soft green or lavender card, a dark disc with a white icon, a small label over a big figure | The label names the thing; the figure states the **outcome** | "Setup copy · Written in seconds", "Event invites · 1,200 sent" |
| **Tag** (status) | Upright white card, tinted square icon tile, sentence case | 2 to 5 words, like a product notification | "Setup copy ready", "FAQs answered instantly", "Visitors register faster" |

**Sizing and placement:**
- Title-card add-ons use the tint card at about **0.6 scale**, placed under the art and **never over the product UI or the title**.
- In-section proof cards use about 0.62 scale, docked at the bottom left of the box.
- Callout text should never dominate the frame. If it reads bigger than the rail heading, it's too big.

**Copy:**
- State the benefit, not a raw metric. **[Avoid]** "Event description 99% longer"; **[Rule]** "Written in seconds".
- Use the same number everywhere it appears (1,200 invites, 382 registrations, $95,218).
- Stacked tags (as in an outro panel) appear one by one, 16 frames apart, left-aligned under their anchor card, each a different icon. Keep them in workflow order and tied to the panel's message.

**[Avoid]**
- Gradient blobs, glassy or neon cards, emoji, "Did you know?" boxes.
- Callouts overlapping UI that is still moving.

---

## 7. On-screen text (the rail) [Rule]

- **H1 plus 3 to 4 points, nothing else.** No eyebrows, sub-headers or paragraphs.
- **H1:** sentence case, one line, 66 px bold navy (`#16153F`). It shrinks to fit rather than wrapping.
- **Points:** 34 px, sentence case, 2 to 5 words, ~30 characters or fewer, "&" not "and", no full stop. Each is a capability or benefit name, not a transcript of the voiceover ("Works with any AI tool", "Conversational ticket creation").
- **States:** grey until spoken, ticked on the first word of the line, then held at full colour.
- **Timing:** the rail enters only after the product has settled; text never overlaps moving UI.

---

## 8. Voiceover and visual sync [Rule]

- **Each layer has its own job.** The voiceover tells the action, the UI proves it, and the rail names it. They never say the same sentence three times.
- **Every visual beat lands on the word that names it.** A chip lands on "Claude", a card on "chasing booth payments", a click on "Approve".
- **Replacing a voiceover:**
  1. Re-detect the phrases.
  2. Map each phrase to the script, and check the phrase count matches the beat map. The code guards this.
  3. Re-find the word times for anything pinned to a word (gaps of 0.06 s or more in the waveform give word starts).
  4. Re-render that section only.
  5. Expect every later section to shift by the length difference.

---

## 9. Music [Rule]

- The bed starts at the **very first frame** and runs under the whole video.
- Trim the track's own silent lead-in (ours had ~3.5 s of silence plus a fade-in, so we trimmed 4.5 s).
- Volume is **0.16 under the voiceover**. It rises to **0.38 over 1 s** when the outro's spoken lines end and the logo sequence plays, and fades out over the last 0.5 s.
- Mix the music in the final stitch, not per section, so section re-renders don't touch it.

---

## 10. Data and brand safety [Rule]

- **One fictional demo world**, with identical, realistic numbers on every screen (Zylker Summit 2027; Early Bird $199 / VIP $499; 382 registrations; 1,200 invites).
- Fictional people with western names, `.example` emails and 555 phone numbers. **Never real people's data.** Use one unique portrait per person.
- **Third-party logos** (Claude, ChatGPT, Gemini, Zoho Cliq, and so on): use only the official files from each brand's press or brand kit. Check its usage terms; OpenAI, for example, asks for permission before its logo is used. Get brand or legal sign-off before release.
- **Browsing live product pages:** look only. Never submit, book, approve or change anything.
- **Downloads:** Claude must name the file, source and size and ask first. It must also check where a link really leads before fetching anything (one "logo" link silently downloaded a 26 MB press kit).

---

## 11. Working with Claude: the loop [Rule]

1. **Storyboard first.** A table of line → screen → action in the box → rail point → proof card. Approve it before anything is built.
2. **UI references.** The live product is the **UI reference**; a demo or prototype recording is the **workflow reference** when they differ. Rebuild screens as vector components (never screenshots), and leave out dialogs, tips and info boxes that don't serve the beat.
3. **Stills before any new style and before every render.** Claude renders 6 to 12 key frames into one contact sheet. It fixes overflow, overlaps, a misplaced cursor, cut-off edges and fallback fonts before you see it.
4. **Copy changes: options first.** For any new on-screen text, ask Claude for 3 to 5 alternatives, then pick one.
5. **Feedback with timestamps** ("0:57 make the circle opaque"): Claude fixes exactly those points, shows the frames, and renders only after you approve.
6. **Render per section, then stitch.** Re-render only the changed section; check its frames and length; stitch the full video with music.
7. **Commit after each approved change**, and record each new decision as a dated [Rule] in the team's guide.

---

## 12. The Remotion skill (zoho-product-video)

**What it is:** a packaged Claude skill that builds these videos in code with **Remotion** (React video, v4). It contains:

| Path | What's inside |
|---|---|
| `SKILL.md` | The process and the non-negotiables |
| `references/style-guide.md` | The full content and visual guide (script, rail copy, layout, worked Expo example) |
| `references/remotion-build.md` | Project layout, the voiceover timing system, shared components, render and checks, pitfalls |
| `references/backstage-ui.md` | Measured Backstage admin UI tokens (fonts, colours, type scale) |
| `starter/` | A working Remotion project: every shared component (title card, rail, tint card, tag, cursor, product box, seam fade), one example section, fonts, and the scripts below |

**Install:** copy the `zoho-product-video` folder into `~/.claude/skills/` (for everyone on that machine) or `<project>/.claude/skills/` (for one project). Then ask Claude to *"use the zoho-product-video skill"*. It's distributed as `zoho-product-video-skill.zip`.

**Key commands** (run from the project):

```bash
npx remotion studio
```

```bash
python3 scripts/vo-phrases.py public/vo/<id>.mp3 src/sections/<id>/vo.json --min-silence 0.3
```

```bash
npx remotion still <bundle> <SectionId> out.png --frame=<N> --scale=0.5 --timeout=120000
```

```bash
scripts/render-section.sh <SectionId>
```

```bash
scripts/stitch.sh
```

**Building blocks the AI video added** (included in the skill since 2026-11-23):
- `uiCamera`, the zoom-inside-the-box camera, with its guards (max 1.5×, 44-frame moves, 90-frame hold, 180-frame gap).
- `AddOn`, the title-card callout.
- `CornerLogo`.
- Music mixing in `stitch.sh`, driven by the `music*` fields in `sections.json`.

**Note:** the skill (updated 2026-11-23) includes this file as `references/best-practices.md`. Where it differs from the older style guide, this file is newer.

---

## 13. Lessons from the AI module video (2026-11-16 → 11-23)

| Decision | Why |
|---|---|
| UI zoom allowed again, only inside the fixed box, rare and capped (§4) | Close-ups on dialogs and tables help, but the frame must stay calm |
| Intro headings: few and held long; the problem heading stays until the answer heading arrives | One heading per sentence felt busy |
| Intro task cards show progress (Ready / Written / Ready) as the plan bar fills, instead of disappearing | The viewer sees the work getting done |
| Title cards follow one style (art left, title right, one 0.6-scale callout below the art, white corner logo) | Earlier cards drifted from the approved style |
| Callouts never sit over UI or titles, and are sized down to ~0.6 | They were overlapping and too dominant |
| Art drift rounded to whole pixels | Fractional drift made the art shimmer |
| Solid fills behind nodes on title art | The outline title was showing through a translucent ring |
| A repeated flow joins at its midpoint; waits are 1 to 2 s | Shows the flow once, keeps pace |
| Proof copy states the benefit ("Written in seconds") | A raw metric ("99% longer") didn't say why it matters |
| Rail point "Works with any AI tool" when the voiceover names several tools | Covers the line without listing brands |
| Outro payoff panels get 3 to 4 stacked tags of real results from the video, in workflow order | More context for each payoff |
| Music from frame 1, trimmed lead-in, 0.16 under the voiceover, 0.38 for the logo outro | Matches the approved Expo mix |

---

## 13b. Lessons from the Ticketing video (2026-11-23 → 11-24)

| Decision | Why |
|---|---|
| No callout card at the end of a section; the product shows the result (the row lands, the status flips) | End cards repeated what the screen already showed |
| Two to four clicks a sentence, ≥ 0.7 s apart; a move of d px takes ≥ 14 + d/28 frames; `checkCursorPace` guards it | "The mouse is moving fast and too many clicks" |
| Prefill what the voiceover doesn't name; a named control only lights; a visited control is clicked | Fewer, calmer moves that still match the words |
| A saved drawer's item lands on its list before the scene moves on | "When you save the discount rule, let it reflect on the dashboard" |
| Every Export shows a `DownloadChip` | The viewer sees the file arrive |
| Tags in a spoken list land on their own words, timed from a whisper.cpp transcript | Silence detection put every channel tag one word early |
| One modern `Email` template with the event logo for every email beat | The live-email look was dated and inconsistent |
| Title cards are framed slices of real Backstage UI (`TitleFrame`), uncrowded | Generic dashboard art "looks like AI design"; two tables plus six codes was too crowded |
| Rail points 34 px everywhere; long points wrap | One rail looked smaller than the rest |
| Live screens rebuilt in full (Embeddable Widget with its preview); bold top-bar mark; no "No Republish Required" pill | Fidelity to the live UI |
| Menus and drawers fit the box on the frame they are read | "Add companion ticket is getting cut" |

---

## 14. Pre-render checklist

- [ ] The storyboard was approved, and every line has an on-screen action in the real UI.
- [ ] Every beat is written as phrase + offset, and the phrase count matches the voiceover.
- [ ] Title cards hold ≥ 2.1 s and carry one callout below the art, clear of the UI and title.
- [ ] Nothing is frozen during a pause, and no screen arrives long before its line.
- [ ] Clicks land on their words; points tick on the first word of their lines.
- [ ] `checkCursorPace` passes in every section; no sentence carries more than four clicks.
- [ ] Phrase mapping checked against a `vo-words.sh` transcript; word-synced tags measured in the render.
- [ ] Saves show their new row; every Export shows a download chip; menus and drawers fit the box.
- [ ] No callout card at a section's end; title cards are real-UI `TitleFrame` slices, uncrowded.
- [ ] Zooms are inside the box only, ≤ 1.5×, 44-frame moves, held ≥ 1.5 s, ≥ 3 s apart, with edges in blank space.
- [ ] No sub-pixel drift on text; the cursor stays inside the zoom layer.
- [ ] The rail has an H1 plus 3 to 4 one-line points, entering after the product settles.
- [ ] Callouts state outcomes, and their numbers match across every screen.
- [ ] Demo data is fictional, with `.example` emails; third-party logos are official files, cleared for use.
- [ ] Stills were reviewed and approved before the render; only changed sections are re-rendered.
- [ ] The final stitch has music from frame 1 at the right levels, and the file length was checked.
