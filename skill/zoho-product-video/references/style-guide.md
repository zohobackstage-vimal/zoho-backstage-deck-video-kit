# Product Motion Graphics: Master Style & Content Guide

**Version 3.2 · 2026-12-04 · Based on the approved Zoho Backstage Expo Management launch video (V2), with the AI and Ticketing module videos' decisions, and the narrated sales-deck video (§13)**

> **What changed in 3.2 (sales deck video, 2026-11-25 to 12-04):** new §13 for videos built from a slide deck plus a recorded voiceover: the deck's own look, a word-synced cursor with a click instead of spotlights, points in the order the narrator says them, every click on the thing named and never covering text, equal list spacing, a click audit of every page before every render, and a player-compatible H.264 stitch. See §13 and §12.

> **What changed in 3.1 (Ticketing video, 2026-11-23/24):** title cards carry a framed slice of a real Backstage screen (§4.4); no callout card at the end of a section, the product shows the result (§6.3); fewer, slower clicks with a cursor-pace guard (§6.2, §5.2); word-synced callouts are timed from a word-level transcript (§5.2); every Export shows a download chip, and all emails share one modern template (§4.5); rail points are one size everywhere and wrap instead of shrinking (§4.1); saves show their new row; drawers fit the box; the admin top bar's mark is bold; live screens are rebuilt in full (§6.2). See §12.

> **What changed in 3.0 (approved 2026-11-11/12):** every title card holds at least 2 s and carries **one** add-on that arrives with its visual; pain points are marked in **red**; motion never freezes during a voiceover pause; demo numbers are realistic and identical everywhere (Kitewave: 73 leads, 27 meetings); the intro floor plan uses spaced booth blocks and opens large; the promise beat fans the modules out of the product card; the close puts its captions **below** the cards in a numbered style and drops the on-screen call line; tags dock overlapping the phone. See §12 for the full list.
>
> **What changed in 2.0:** rail headings are sentence case on one line (they shrink to fit instead of wrapping); confirmation stickers are now upright V2 **tags** (white card, tinted icon tile, sentence case) instead of tilted uppercase pills; added §11 on how the video is built (Remotion), which points to `remotion-build.md`.

This guide is the shared standard for writing and planning our product motion graphics videos. It covers the voiceover script, the on-screen copy, and the visual direction, and it is written so that any AI tool (Gemini, Claude, or another) can follow it and produce content that matches what we have already made.

**How to read the labels**

- **[Rule]**: established and approved in the finished video. Follow it unless the brief explicitly says otherwise.
- **[Rec]**: a recommendation that follows from our approach but was not explicitly decided. Use it as the default; it can be changed.
- **[Avoid]**: something we tried or were told not to do.

---

## Contents

1. What our videos are
2. Video structure
3. Voiceover script guidelines
4. On-screen text guidelines
5. Voiceover and visual synchronization
6. Motion graphics and visual storytelling
7. Consistency rules (dos and don'ts)
8. Worked example: the full Expo Management video
9. Templates for new videos
10. Reusable Gemini prompt
11. How the video is built (Remotion)
12. Decisions log
13. Deck-built videos: slide deck + recorded voiceover

---

## 1. What our videos are

- **Format [Rule]:** 1920 × 1080, 60 fps, landscape. A product launch / feature overview video for one product module.
- **Length [Rule]:** around 2:30 to 3:00 in total. The Expo video is 2:45: an intro of about 18 s, seven feature sections of 14 to 23 s each, and a close of about 19 s.
- **Voice [Rule]:** a single US English narrator (generated with ElevenLabs). Confident, warm and unhurried; never salesy or hyped.
- **Purpose [Rule]:** show a real workflow in the real product UI, in the order a customer would do it, and tie each step to the business problem it removes.
- **Audience [Rule]:** the decision maker and the operator together (for Expo: event organizers, their ops team, and the exhibitors and sponsors they serve). Speak to the customer as "you" / "your team".

---

## 2. Video structure

### 2.1 The overall arc [Rule]

| Part | Job | Expo example |
|---|---|---|
| **Hook** (1 sentence) | Name 2 to 3 concrete pains in one breath, then land a short verdict. | "Between managing square footage, chasing booth payments, and proving sponsor ROI, expo operations get messy fast." |
| **Promise** (1 sentence) | Product name + the modules it covers + "into one system". | "Zoho Backstage brings the entire workflow—floor mapping, booth sales, digital booths, and lead retrieval—into one system." |
| **Feature sections** (one per module) | Bumper sentence (why it matters), then the workflow in short steps. | Floor Design, Booth Sales, Exhibitor Profile, Pre-Event Matchmaking, Lead Retrieval, Exhibitor Mobile, Tracking & Analytics |
| **Close** (2 sentences) | Mirror the hook's pains as three payoffs, then the call line. | "Protect your floor yield, eliminate administrative drag, and give sponsors the proof they need to rebook next year. Run your exhibition on Zoho Backstage." |
| **Logo outro** | Product logo, then the Zoho logo animation. | Feature-chip cloud → push into white → Zoho logo |

### 2.2 The close mirrors the hook [Rule]

The three payoffs in the close are the three pains from the hook, solved, in the same order:

| Hook pain | Close payoff |
|---|---|
| managing square footage | Protect your floor yield |
| chasing booth payments | Eliminate administrative drag ("No chasing") |
| proving sponsor ROI | Give sponsors the proof they need to rebook ("Re-booked for 2028") |

Write the hook and the close together so they pair up.

### 2.3 Inside a feature section [Rule]

Every feature section has the same two parts:

1. **Bumper sentence:** one sentence over the section title card. It states the value or the stakes, not the steps. Examples:
   - "Turn empty floor space into bookable inventory in minutes."
   - "Publish the live floor plan to your event site."
   - "Exhibitors measure your event's value by the pipeline they take home."
   - "Reps shouldn't be tied to a laptop while working the floor."
2. **Workflow sentences:** 3 to 6 short sentences that walk through what the user does in the product, in the order they would do it. Each step has its own sentence and its own on-screen moment.

Some sections skip the title-card bumper and open straight on the product, with the first sentence doing the bumper's job (Exhibitor Profile: "Give exhibitors a dedicated digital booth."). Either is fine; the first sentence must still be a "why".

### 2.4 Section order [Rule]

Follow the customer's real lifecycle, so each section hands naturally to the next. For Expo: build the floor → sell booths → give exhibitors their booth page → set up meetings before the event → capture leads at the event → manage on the move → prove results after. **[Rec]** For other modules, order by "set up → sell / invite → run → measure".

---

## 3. Voiceover script guidelines

### 3.1 Tone [Rule]

- **Calm, clear and confident.** We explain rather than pitch. No exclamation marks, no "revolutionary", "seamless", "game-changing", "unlock", "supercharge" or "effortlessly".
- **Operator's language.** Name real objects and actions: floor plan, DXF file, booths and aisles, pricing and packages, booking requests, allocations, collateral, staff passes, badges, CRM.
- **The customer is "you" / "your team"**; their customers are named by role ("prospective exhibitors", "booth reps", "booth managers", "sponsors", "attendees").

### 3.2 Sentence structure [Rule]

- **Short sentences, one action each.** Break a list of steps into separate sentences, and start the later ones with "And" or "Then":
  > "Prospective exhibitors select their spot. Review pricing. And submit booking requests. Your team approves spaces. Tracks payments. And locks down allocations."
- **Fragments are fine** when the subject carries over ("Review pricing." after "Prospective exhibitors select their spot.").
- **"And" opens the last step** of a run of steps. It signals the end of the list to the listener:
  > "Build your floor plan from scratch. Or import a DXF file. Mark booths and aisles. And visualize the layout in 3D."
- **"Then" marks a new phase** within a section: "Then assign pricing and packages to make booths ready for booking."
- **Em dashes** frame an inserted list or a consequence: "brings the entire workflow—floor mapping, booth sales, digital booths, and lead retrieval—into one system"; "Booth teams get real-time metrics on booked meetings and scanned leads—with one-click email export."
- **Oxford comma** in lists of three.
- **Contractions** are fine and keep it natural: "Don't leave networking to random foot traffic." "Reps shouldn't be tied to a laptop."

### 3.3 Storytelling moves we use [Rule]

| Move | When | Example |
|---|---|---|
| Pain triad + verdict | Hook | "Between X, Y, and Z, expo operations get messy fast." |
| Stakes reframing | Bumper | "Exhibitors measure your event's value by the pipeline they take home." |
| "Don't…" contrast | Opening a section that replaces an old habit | "Don't leave networking to random foot traffic." |
| "shouldn't be…" contrast | Same, for a constraint | "Reps shouldn't be tied to a laptop while working the floor." |
| Two audiences in one section | When a feature serves both sides | "Give sponsors instant proof… For your team, a centralized dashboard…" |
| Outcome tail | End of a section's last sentence | "…to make booths ready for booking." "…before setup day." "…straight into their CRM." "All from their phones." |

### 3.4 Explaining features naturally [Rule]

- **Describe what the user does, not what the product "offers".** "Mark booths and aisles", not "The platform offers booth marking capabilities."
- **One feature per sentence**, and the sentence must be something we can show on screen.
- **Name a feature only when the name helps** ("the Lead Capture app", "DXF file", "Zoho CRM"). Otherwise describe the action.
- **End on a real-world result** (booked booths, confirmed meetings, CRM records, proof for sponsors).

### 3.5 Pacing [Rule]

- **Delivery:** the approved take reads at roughly **150 to 160 words per minute**, with about 0.3 to 0.5 s of natural breath between sentences. The whole script (about 300 words) is about 115 s of speech; the video around it is 2:45.
- **Added pauses:** in editing we add a **0.5 s pause after every sentence end** (not at commas), so each screen has time to land. Write sentences knowing each one gets that beat.
- **Bumper sentence:** about 2.5 to 3.5 s of speech.
- **A feature section's workflow sentences:** about 8 to 12 s of speech in total.
- **[Rec]:** if a step needs a long on-screen action (for example, a chat exchange or a multi-step form), keep its sentence short; the visual can hold longer than the line.

### 3.6 Length budget [Rule]

| Part | Speech | Words (approx.) |
|---|---|---|
| Hook | ~7 s | 15 to 20 |
| Promise | ~7.5 s | 15 to 20 |
| Each feature section | ~9 to 15 s | 25 to 40 |
| Close | ~9 s | 25 to 30 |

---

## 4. On-screen text guidelines

### 4.1 The text rail [Rule]

On every product screen, the text lives in **one fixed rail on the right** of the frame. The product stays in a fixed box on the left (see section 6).

- **Position:** the right ~30% of the frame. Browser sections: the rail starts at x = 1392 px, 480 px wide, vertically centred. Phone sections: the rail sits closer, just right of the phone (x ≈ 1060 px), so the phone and the text read as one group.
- **Contents: an H1 and 3 to 4 points. Nothing else.**
  - **[Avoid]** Eyebrows / kickers above the H1, H2 sub-headers and descriptive paragraphs. We tried them and removed them: "we don't need so much text on each frame".
- **H1:** the section name in **sentence case** ("Floor design", "Pre-event matchmaking"), 66 px, bold, dark navy (`#16153F`), on **one line**. A heading that would run past the right margin (56 px) is set a little smaller, never wrapped ("Pre-event matchmaking" ≈ 47 px). When a section has two rails (Tracking & analytics), both use the smaller size so the heading never changes size mid-section.
- **Points:** 34 px, sentence case, 2 to 5 words, no full stop at the end, "&" instead of "and".
- **One point size everywhere [Rule] (2026-11-24):** points are 34 px in every section. A point the brief fixes that is too long for one line ("Revenue, taxes & outstanding payments") wraps onto **two balanced lines**; the list never shrinks. **[Avoid]** Shrinking all of a section's points to fit its longest one, which makes that rail look different from the others.
- **The rail appears only once the product has settled into its box**, so text and UI never overlap while moving.

### 4.2 Point states (the "grey until spoken" pattern) [Rule]

1. **Upcoming:** greyed text (~38% opacity) with a visible grey ring as the marker.
2. **Being spoken:** the moment the narrator **starts** the line that point stands for, the marker fills with the accent colour and the tick draws in. The current point is bold, with a soft ring halo, and nudges 4 px right.
3. **Done:** stays ticked and at full colour, but returns to medium weight when the next point starts.

The point ticks when the narrator **starts** talking about it, not when the line ends.

### 4.3 Turning voiceover into on-screen copy [Rule]

The on-screen point is the **feature noun phrase** behind the spoken step, not a transcript of it. It names the capability; the voiceover tells the story.

| Voiceover | On-screen point |
|---|---|
| "Build your floor plan from scratch. Or import a DXF file." | Custom & DXF floor plans |
| "Mark booths and aisles. And visualize the layout in 3D." | 2D & 3D booth layouts |
| "Then assign pricing and packages…" | Tiered pricing & packages |
| "Prospective exhibitors select their spot. Review pricing." | Interactive booth selection |
| "And submit booking requests. Your team approves spaces." | Instant space approval |
| "Tracks payments. And locks down allocations." | Locked allocations & payments |
| "Booth reps scan attendee badges with their phones." | QR badge scanning |
| "Qualify prospects on the spot." | Hot, warm & cold grading |
| "And sync verified contact data straight into their CRM." | Export leads instantly |

**Patterns:**

- **[Rule]** Adjective + noun, or noun & noun: "Interactive booth selection", "Live footfall tracking", "On-site team profiles".
- **[Rule]** Several spoken steps can merge into one point, as long as each point lines up with one stretch of the voiceover.
- **[Rule]** Use the product's real terms in the points (DXF, QR, CRM).
- **[Rule]** Prefer the product's own feature names where they exist ("AI matchmaking", not "Interest-based matching") and plain verbs for outcomes ("Schedule meetings in advance", "Export leads instantly").
- **[Rec]** Keep every point to a single line in the rail (about 28 characters or fewer). Three points per section is the default; four only when the voiceover has four clear beats (Exhibitor Mobile).

### 4.4 Intro and title-card text [Rule]

- **Intro:** the heading only, no points. It is a full sentence **with a full stop**: "Expo operations get messy fast." then "Streamlining the workflow". It is large (76 px), set on the left in the reference format (section 6.6), in **two lines** with fixed breaks ("Expo operations / get messy fast.", "Streamlining / the workflow").
- **Section title cards (bumpers):** the section name in **UPPERCASE**, Zoho Puvi 4.5 ExtraBold, pale pink-white (`#F8DDFB`), in two lines (FLOOR / DESIGN, BOOTH / SALES, LEAD / RETRIEVAL), with a large outlined "echo" of the same words behind it. The cards sit on deep indigo with a product illustration on the left (for example, the isometric 3D floor map).
- **Title-card mockup [Rule] (2026-11-24):** the illustration is a framed, enlarged slice of the section's **real Backstage screen**, rebuilt from the same admin parts as the product scenes: the navy top bar with the bold Backstage mark, event name and LIVE pill; the page title with its count and the blue primary button; then one table or panel (light-blue table head `#F5F7FE`, 1 px `#E5E7EB` lines, 3–4 px radii, green status pills, the product font). It keeps the section's concept (tiers as the Ticket Class list, the offer ladder as the Offers table, the capacity bar with a sold-out tier and its waitlist) with real demo numbers, builds row by row while the bumper is read, and stays uncrowded: one main table or panel plus at most one supporting element. Size about 740 × 480 px, left of the title. **[Avoid]** Generic dashboard art that doesn't look like Backstage (gradient coupons, pastel rounded cards, countdown chips), and crowded cards (two code tables plus six codes).
- **Section title holds [Rule]:** every title card stays fully on screen for **at least 2 s** (we use 2.1 s or more) before it starts to leave, even when the bumper sentence is short. The product screen comes in after it, a little later in the first sentence if needed.
- **Close [Rule]:** the three payoff captions sit **below** their cards, centred, as the conclusion of the video: a small accent number between two thin rules ("— 01 —"), then the heading in two lines, 50 px ExtraBold, the verb line in the indigo-to-violet gradient (`#4B3FD8 → #8B5CF6`) and the object line in near-black (`#0C0B22`): "Protect / your floor yield", "Eliminate / administrative drag", "Give sponsors / the proof to re-book". Each caption fades up just after its card. The call line "Run your exhibition on Zoho Backstage." is **spoken only**, with no text on screen.

### 4.5 Callouts, badges and stickers [Rule]

- **Result card (tint card):** a soft tinted card with a round icon, a small label line and a big figure. Use it for the one number that proves a step worked:
  - "Kitewave Commerce paid" / "$18,000.00"
  - "Exported to CRM" / "73 verified leads" (the number counts up; same sync icon)
  - "P101 · Kitewave Commerce" / "Booked" (green, with a tick)
- **Status tags (V2, 2026-11-11):** an upright white card with a soft shadow, a tinted square icon tile on the left and a **sentence-case** label of 2 to 3 words, like a product notification. Used for confirmations and outcomes: "No chasing", "Re-booked for 2028", "Collateral live", "Staff added", "Prospect messaged", "Lead scanned". Each label has a matching icon (doc, user, chat, scan, repeat, live, check).
  - **[Avoid]** The V1 tilted dark pill in UPPERCASE. It was replaced by the tag.
- **Title-frame add-ons [Rule]:** each section title card has the illustration plus **one** add-on (a tint card or one tag), and the add-on arrives **with** the illustration, not after it. It overlaps the illustration's bottom edge (about 40 px), offset ~100 px in from its left. Where it repeats a number, it is the **same** number as the card (Tracking & analytics: card "Leads 73", callout "Leads scanned at booth P101 · 73", counting up together). **[Avoid]** Two or three add-ons on one title frame ("Booked" sticker + "Paid $18k" card): it reads as clutter.
- **Tags around a phone [Rule]:** when several tags dock beside a phone, they surround it, alternating left and right, and each **overlaps the phone's edge** (left tags end ~130 px inside, right tags start ~60 px inside so they stay clear of the rail). **[Avoid]** A column of tags floating away from the phone.
- **Pain marks in red [Rule]:** in the hook, every pain card carries a red mark so it reads as a problem: a red alert pill ("Overdue · 14 days", "Unpaid", "No ROI data", "3 booths unsold"), unsold booths drawn with a **red dashed** outline and pale red fill, a red "?" on the empty sponsor chart, red count badges, a red mail icon on the email thread. Red (`#D9534F`, pill background `#FDECEC`) is used for pains only.
- **Pain props (intro only):** yellow sticky notes in handwritten-feeling copy ("Sponsor report due Fri!", "P101 double-booked??"), red count badges, and an email thread "Re: Re: Fwd: Booth G202 invoice" with an "Unpaid" flag.
- **No end-of-section callout card [Rule] (2026-11-24):** a feature section ends on the product screen showing the result (the row that landed, the status that flipped). Callouts beside the box stay for things the UI has no screen for (an email sent, where a cap applies). Replaces "every section ends on a proof card".
- **Download chip [Rule] (2026-11-24):** every Export or Download click shows a small file chip under the box's right edge: a CSV/XLSX tile, the file name, a bar that fills, then a check and "Downloaded" (`DownloadChip` in the starter).
- **Emails [Rule] (2026-11-24):** an automatic email lands beside the box in one modern template used for every email in the video: an inbox line (sender mark, subject, recipient, "now"), a branded header with the **event logo**, a headline, a two-line body, one detail block, one pill button and a light footer. The content follows the live email; the look is the template.
- **Tags named in a list land on their own words [Rule] (2026-11-24):** when the voiceover lists channels or modules ("website, manual orders, imports, approvals and check-in"), each tag arrives as its word starts, timed from a word-level transcript (§5.2).
- **[Avoid]** Generic "AI-template" callouts: gradient blobs, glassy neon cards, emoji, random icons, "Did you know?" boxes. Callouts must look like they belong to the product's world (the mood-board card style: white or soft-tint surfaces, thin borders, soft shadows).

### 4.6 Data shown on screen [Rule]

- Use one consistent, fictional demo world throughout: event "Zylker Summit 2027"; exhibitor "Kitewave Commerce" at booth P101 (Platinum, $18,000); other companies such as DataNimbus, EdgeSense and Zephyr Commerce.
- Emails always use `.example` domains (`ryan.cooper@northwind.example`). **Never use real people's emails or data.**
- Numbers must agree across screens: the same booth, price, lead count and dates everywhere they appear.
- **Numbers must be realistic [Rule]:** a Platinum exhibitor at a large expo captures dozens of leads, not twenty. Kitewave: **72 leads before the scan, 73 after**, **27 meetings**, 3 booth members; lead quality 42 Hot / 21 Warm / 10 Cold (after the scan). Other exhibitors' leads and meetings are scaled to match (EdgeSense: 56 leads, 18 meetings). A list may show only the first rows; its header count still says "Leads (72)".
- **Company logos [Rule]:** fictional logos are flat and modern: a solid rounded tile in one brand colour with a simple white geometric mark and at most one accent colour (Kitewave: teal tile, white kite, yellow tail; EdgeSense: orange tile, slanted white "E" of three bars, yellow sensor dot). **[Avoid]** Initials in a gradient square ("ES").

---

## 5. Voiceover and visual synchronization

### 5.1 Core principle [Rule]

The voiceover tells the story; the screen proves it, and the rail labels it. The three must never say the same sentence three times:

- **Voiceover:** the action in natural language ("Your team approves spaces.").
- **Product UI:** the action actually happening (the request drawer opens and Approve is clicked).
- **Rail:** the capability name ("Instant space approval").

### 5.2 Timing rules [Rule]

1. **Every visual beat is tied to a word.** A card, click or screen change lands on the word that names it: the invoice card on "chasing booth payments", the booth tile lighting on "booth sales", the badge scan on "scan attendee badges".
2. **A point ticks on the first word of its line** (section 4.2).
3. **The title card holds through its own sentence.** The bumper stays fully on screen while the bumper sentence is spoken.
4. **The next screen arrives just before the next sentence starts**, not seconds earlier. **[Avoid]** Bringing the product in long before its sentence, which leaves dead air after the title, and adding a long pause after the title card.
5. **0.5 s pause at every sentence break**, so each step's screen settles before the next line.
6. **Screens settle before the next action.** If an on-screen action needs more time than its line (a chat exchange, a long form), the visual is allowed to hold. The voice waits; the visuals never rush.
7. **Motion never freezes during a pause [Rule].** Where the voiceover pauses (or the V2 take holds longer than the action needs), the next element is already moving: the badge drifts into the scanner from the moment the camera opens, with a slight hand-held sway; the product card arrives on its name and the modules fan out of it during the rest of the sentence. **[Avoid]** An element sitting still at the edge of the frame for a second, or 2 to 3 s with nothing moving.
8. **Title cards hold at least 2 s** (§4.4).
9. **The section end holds about 1.7 s** of quiet, then the scene fades to the dark title background and the next section's title card builds.
10. **Word timing comes from a transcript [Rule] (2026-11-24).** Phrase detection by silence finds sentence breaks, but it can put a break in the wrong place (a breath reads as a pause, a comma as none). Check every section's phrase mapping against a word-level transcript (whisper.cpp, offline) and time anything that lands on a single word (tags in a list, a click on its verb) from the transcript's word times. Verify in the rendered file before sending.
11. **Cursor pace [Rule] (2026-11-24).** A move of d px (in the admin's 1568-wide viewport) takes at least 14 + d/28 frames at 60 fps: a short hop about 0.35 s, a sweep across the box about 1 s. Each move leaves about 0.3 s after the last click; clicks are at least 0.7 s apart; a sentence carries two to four clicks. When the clicks don't fit, prefill, drop a click or add a pause; never speed the cursor up. `checkCursorPace` enforces it at bundle time.

### 5.3 What the on-screen copy must not do [Rule]

- **[Avoid]** Captions that repeat the voiceover word for word.
- **[Avoid]** Text arriving before the voiceover reaches it. Upcoming points stay grey.
- **[Avoid]** Text that overlaps the UI while either is still moving in.

---

## 6. Motion graphics and visual storytelling

### 6.1 Locked framing [Rule] (the most important visual rule)

- **The product sits in a fixed box and the camera does not move.** No pans or push-ins on the frame during a section. Zooms happen only inside the box (see the zoom rule below).
  - **Browser UI:** the window is scaled to 1240 px wide and centred in the left 70% of the frame (centre x ≈ 702).
  - **Phone UI:** the phone is shown whole, never cropped at the top or bottom, centred at x ≈ 720 with the rail beside it.
- **[Avoid]** Erratic pan and zoom movement, and zooming so far that the phone or window is cut off at the frame edge.
- **The UI zooms inside a fixed box [Rule] (2026-11-16, replaces the 2026-11-13 no-zoom rule).** The box or phone never moves or changes size, as in the AI console scene. Only the UI inside it eases in on the area being used (1.25–1.5×, about 0.75 s ease-in-out), holds while the action happens, and eases back out. Keep zooms rare: at most one zoom in and out per beat, a hold of at least 1.5 s, and at least 3 s from one move to the next zoom-in. Pick a view whose edges fall in blank space (a sidebar's empty area, a margin), never through text. Be back out before a tap or click on something outside the zoomed view, and before a screen change. Skip the zoom where the screen runs edge to edge (a phone chat thread), since any zoom would cut it. On a phone, the status bar stays at its own size. Never zoom the whole frame or the box itself.
- **AI is shown as Zia [Rule] (2026-11-13).** When a step is the AI working (reading profiles, matching, writing), show Zia, Zoho's AI, beside the box or phone using the brand collateral (swirl, logo, orbit line), not an invented card full of text. Zia takes in the data and hands its result into the UI (for example, matched portraits fly into the app's suggestion cards).
- **Chat messages come up, never typed [Rule] (2026-11-13).** In a chat screen the sent message appears in the thread as a bubble; do not type it out in the message bar or raise a keyboard.
- **Everything plays in place.** Panels, drawers, popovers and tabs open and cross-fade inside the fixed box: Booth Details slides out on the floor plan, the request drawer opens over it, the booth flips to booked and the padlock snaps shut, all without cutting away.
- **[Rec]** Prefer clean in-place state changes (cross-fades, drawers sliding in) or a clean cut to the next state over a long cursor journey.

### 6.2 Real product UI [Rule]

- Rebuild screens from the **real product**: real layouts, labels, colours and flows (live admin pages, the exhibitor website, the mobile app). The UI is never mocked loosely or "inspired by".
- Show the **real workflow order**: Floor Plan page → Import DXF → editor → 3D preview → Booth Type pricing.
- A visible cursor (or tap ripples on mobile) performs each click, landing on the word that names the action.
- **Fewer, slower clicks [Rule] (2026-11-24):** prefill fields the voiceover doesn't name and start a flow on its first relevant screen (a drawer already open); a control the voiceover only names lights up without the cursor going to it. **When the cursor visits a control, it clicks it** and the state changes.
- **A save shows its result [Rule] (2026-11-24):** when a drawer is saved (a code, a rule, a ticket), the new row lands on the list behind it before the scene moves on.
- **Drawers and menus fit [Rule] (2026-11-24):** every menu item and the last field of a drawer is fully inside the box on the frame it is read; menus anchored at the box edge open inward with room for their longest label.
- **Rebuild a live screen in full [Rule] (2026-11-24):** when the product has the screen (Embeddable Widget), rebuild it from a capture, preview included, not a simplified stand-in.
- **The admin top bar's Backstage mark is the bold mark** of the live UI, in every scene and title card (2026-11-24).
- **Leave out status pills that add nothing** to the beat ("No Republish Required") (2026-11-24).
- **Front ends** (event site, partner site) may be modernised, but their ticket cards follow the live site's structure: a dark header with the class name and a soft glow, the price large, "Sales end on …", a full-width pill button and a note under it. Show their frames for approval (2026-11-23/24).
- **Registration additions (2026-11-24):** the pressed state shows only on a click or a visible drag; click-heavy flows are simplified (panel opens on the named tab, one Next, Select all, fields prefill) with about 1 s between clicks; a widget is shown on a realistic third-party site; a dragged field lands with the whole properties panel in frame; empty gaps in screens collapse. Details in §12.

### 6.3 Section anatomy on screen [Rule]

1. **Title bumper:** deep indigo stage (`#3B36B8` family), a product illustration on the left with **one** add-on arriving with it, the UPPERCASE title with its outline echo on the right. It holds for the bumper sentence, and at least 2 s.
2. **Background shift:** the indigo gives way to the light lavender stage (`#F1F0FD` → soft violet).
3. **Product in:** the window or phone rises gently into its fixed box.
4. **Rail in:** once the product has settled, the H1 and grey points slide in from the right.
5. **Workflow:** each sentence drives one in-place state change; each point ticks as its line starts.
6. **Proof moment:** the product itself shows the outcome (the row lands, the status flips, the file downloads). No callout card at the section end (2026-11-24); a tag or email beside the box only for what has no screen.
7. **Hand-off:** a short hold, then a fade to the dark title background for the next section.

### 6.4 Motion feel [Rule]

- **Calm, uniform easing.** Elements ease in over about 0.5 s (30 frames). Nothing snaps, bounces hard or spins.
- **Entrances:** fade in plus a 30 to 50 px rise and a small 0.95 → 1.0 scale.
- **Emphasis:** a gentle pulse (a booth pulsing while it's selected), a soft glow on a price row, a lift of about 14 px for the active tile.
- **No micro-drift on UI screens**, because sub-pixel motion makes text shimmer. Floating cards with large text (the intro stack, tiles) are the exception: they drift with sub-pixel `translate3d`, never rounded values (§12, 2026-11-24).

### 6.5 Visual language [Rule]

- **Font:** Zoho Puvi for all video text outside the product UI. The product UI keeps its own fonts.
- **Palette:**
  - Headline navy `#16153F`
  - Accent indigo `#3B35E0`
  - Light stage `#F1F0FD` → lavender `#CFCBF8` → violet `#8D85F0`
  - Bumper indigo `#3B36B8` / `#4B43D6`
  - Alert red `#D9534F` (pain badges only)
- **Cards:** white or soft-tint surfaces, rounded 18 to 24 px, 1 px light border (`#E4E2F3`), soft low shadow.

### 6.6 Intro format [Rule]

Approved from our reference frame:

- **Stage:** the same lavender-to-violet gradient background as every other section, so the background never changes between screens. No panel or board behind the cards.
- **Left:** the heading, large, in two lines. It arrives **together with the first visual**, never on its own before it.
- **Right:** a **tidy board of cards**, aligned and arranged rather than scattered or tilted, that slip in **one by one on the words that name them**:
  - "managing square footage": the floor plan card. While it is alone it opens **about 16% larger and centred** on the right half, level with the heading, so the frame is balanced from the first word; it eases up into its slot as the next card arrives. Its plan follows a real show-floor reference: **blocks of booths** that touch inside a block (thin 4 px seams) with clear aisles between blocks, some blocks split into a tall booth, a wide booth or one island; booth numbers are the block letter plus two digits (A11, C15); no aisle labels. Booths fill in, and the unsold ones show **red dashed** with a "3 booths unsold" red pill.
  - "chasing booth payments": the overdue invoice card ("$18,000 · Overdue · 14 days")
  - "proving sponsor ROI": the sponsor card with the company's logo, empty metrics, a red "No ROI data" pill and a red "?" over the chart
  - "messy fast": the board gets buried. The email thread (red mail icon, "Unpaid") lands on top, red count badges sit on card corners and sticky notes go underneath (the only slightly tilted elements).
- **Promise sentence:** the board clears in the pause. On "Zoho Backstage" the **product logo card** arrives in the middle of the right half with the heading "Streamlining the workflow". It then lifts up and **four large labelled module tiles fan out of it** into a row beneath, so they are in place by "workflow". Each tile lights on its spoken name **and stays lit**. On "into one system" the tiles merge back into the card, which settles to the centre with "All in **one system.**" under it ("one system." in the accent colour).
- **[Avoid]** Icon-only tiles. Every tile carries its module name.
- **[Avoid]** A second-long hold where only the heading and one static card are on screen.

### 6.7 Close and outro format [Rule]

1. **Three payoff columns** build side by side, each on its spoken phrase. Each column is its visual proof on top with its caption **below** (§4.4), the whole group centred vertically. For Expo: the floor plan as a **square card** (same block layout as the intro) filling to "100% booked"; the paid card plus "Booth P101 approved / Allocation locked" and a "No chasing" tag; the sponsor card with its logo, real numbers and a "Re-booked for 2028" tag.
2. **Call line:** spoken only ("Run your exhibition on Zoho Backstage."). On screen, the cloud of feature chips (all the modules and sub-features, at three depths, the back ones smaller and soft), **centred on the frame** around the logo card, with even space above and below.
3. **Logo:** the product logo card lands on "Zoho" in the middle of the cloud, then the camera pushes through into white. This is the only camera move in the video.
4. **Logo outro:** the Zoho brand logo animation, which starts and ends on white.

---

## 7. Consistency rules (dos and don'ts)

### Do [Rule]

- **Script:**
  - Write the hook and the close as a matched pair (pains → payoffs).
  - Give each workflow step its own short sentence; start the last one with "And".
- **Rail:**
  - Keep the rail to an H1 + 3 to 4 short points.
  - Grey upcoming points, and tick each one on the first word of its line.
  - Use "&", sentence case, and no full stop on points.
- **Framing:**
  - Use the same lavender-to-violet gradient background on every screen, intro included.
  - Keep the product in its fixed box with a locked camera.
  - Show phones whole.
  - Bring the rail in only after the product has settled.
- **Timing:**
  - Hold every title card at least 2 s.
  - Keep something moving through every voiceover pause.
  - Land every visual beat on the word that names it.
  - Hold the title card through its own sentence; bring the next screen in just before the next sentence.
  - Add a 0.5 s pause at every sentence end.
- **Content:**
  - Show the real product UI in the real workflow order.
  - Use one fictional demo world with consistent numbers and `.example` emails.
  - End every section on the product screen showing the result; give every Export a download chip.
  - Build title cards from real Backstage UI parts, uncrowded.
  - Pace the cursor (two to four clicks a sentence, 0.7 s apart) and check it with `checkCursorPace`.
  - Time word-level beats from a transcript and check them in the render.
  - Mark every hook pain in red; keep numbers realistic and identical across scenes.
  - Give title frames one add-on, arriving with the illustration.

### Don't [Avoid]

- **On-screen copy:**
  - Eyebrows, H2 sub-headers or paragraphs on screen.
  - Captions that repeat the voiceover word for word.
  - Generic, template-looking AI graphics or callouts.
  - Icon-only tiles without labels.
  - More than one add-on on a title frame; tags floating away from the phone.
  - Callout cards at the end of a section; status pills that add nothing ("No Republish Required").
  - Generic dashboard art on title cards; crowded title cards.
  - Shrinking rail points to fit; a cursor that flicks between controls or visits without clicking.
  - Title Case or two-line rail headings; text over the closing feature cloud.
- **Framing and motion:**
  - Camera pans or zooms on the frame or the box during a section, crops that cut off a phone or window, or zooms inside the box that come too often or cut through text.
  - Text overlapping UI while either is still entering.
- **Timing:**
  - Long empty pauses after title cards, or a product screen arriving long before its sentence.
  - Title cards shorter than 2 s, or an element frozen on screen during a pause.
- **Script:**
  - Hype words, exclamation marks, or feature lists the screen can't show.
- **Data:**
  - Real customer names, real emails, or numbers that disagree between screens.

---

## 8. Worked example: the full Expo Management video

Each row is one sentence (or phrase) of the approved voiceover, its on-screen text, and the visual treatment.

### 8.1 Intro (≈18 s)

| Voiceover | On-screen text | Visual |
|---|---|---|
| "Between managing square footage, | **Heading (left):** Expo operations / get messy fast. | Gradient stage (as every section). The floor plan card (booth blocks) opens large and centred; booths fill; 3 unsold booths show red dashed, "3 booths unsold". |
| chasing booth payments, | (heading stays) | The floor card eases up into its slot; the overdue invoice card slips in below. |
| and proving sponsor ROI, | | The EdgeSense sponsor card slips in beside it (logo, empty metrics, red "No ROI data", red "?"). |
| expo operations get messy fast." | | The email thread ("Unpaid"), red "3" and "7" badges, and two sticky notes bury the board. |
| *(0.5 s pause)* | | The board clears. |
| "Zoho Backstage brings the entire workflow— | **Heading:** Streamlining the workflow | The Zoho Backstage card arrives on its name, lifts, and four labelled module tiles fan out of it. |
| floor mapping, booth sales, digital booths, and lead retrieval— | | Each tile lights on its name and stays lit. |
| into one system." | All in **one system.** | The tiles merge back into the Zoho Backstage card. |

### 8.2 Floor Design (≈20 s)

**Rail:** H1 "Floor design". Points: Custom & DXF floor plans · 2D & 3D booth layouts · Tiered pricing & packages

| Voiceover | Rail state | Visual (fixed browser box) |
|---|---|---|
| "Turn empty floor space into bookable inventory in minutes." | (title card) | Bumper: FLOOR / DESIGN, with the isometric 3D floor map on indigo. |
| "Build your floor plan from scratch." | ✓ Custom & DXF floor plans | Floor Plan page; the cursor settles on Create Floor Plan. |
| "Or import a DXF file." | | Chevron → Import DXF; the drawer slides in and the file is attached. |
| "Mark booths and aisles." | ✓ 2D & 3D booth layouts | The editor: the hall draws and the booths appear. |
| "And visualize the layout in 3D." | | Preview → 3D: the plan hands off to the 3D model, and stands rise. |
| "Then assign pricing and packages to make booths ready for booking." | ✓ Tiered pricing & packages | The Booth Type table: price row, package columns, benefit ticks. |

### 8.3 Booth Sales (≈17 s)

**Rail:** H1 "Booth sales". Points: Interactive booth selection · Instant space approval · Locked allocations & payments

| Voiceover | Rail state | Visual |
|---|---|---|
| "Publish the live floor plan to your event site." | (title card holds through the sentence) | Bumper: BOOTH / SALES, the floor card with "P101 · Kitewave Commerce · Booked" (green tick) arriving with it. |
| "Prospective exhibitors select their spot." | ✓ Interactive booth selection | The Apply to Exhibit page arrives just before this line; its floor plan widget morphs into the full live plan; P101 is clicked and pulses. |
| "Review pricing." | | Booth Details slides out; the price row glows. |
| "And submit booking requests." | | Request Booth is pressed. |
| "Your team approves spaces." | ✓ Instant space approval | The request drawer opens over the plan; Approve is clicked. |
| "Tracks payments." | ✓ Locked allocations & payments | Result card: "Kitewave Commerce paid $18,000.00". |
| "And locks down allocations." | | P101 flips to booked; the purple padlock snaps shut. |

### 8.4 Exhibitor Profile (≈14.5 s)

**Rail:** H1 "Exhibitor profile". Points: Digital brochures & videos · On-site team profiles · Pre-scheduled meetings

| Voiceover | Rail state | Visual |
|---|---|---|
| "Give exhibitors a dedicated digital booth." | (title card, then H1 with grey points) | Bumper, then Kitewave Commerce's booth page on the event site, scrolling through the profile. |
| "Brands can publish collateral." | ✓ Digital brochures & videos | Exhibitor dashboard › Booth Materials: Upload; the new file lands. |
| "Introduce their on-site team." | ✓ On-site team profiles | Booth Members cross-fades in; the team rows fill. |
| "And book meetings weeks in advance." | ✓ Pre-scheduled meetings | Meetings: availability slots, then the Confirmed tab. |

### 8.5 Pre-Event Matchmaking (≈15 s)

**Rail:** H1 "Pre-event matchmaking". Points: AI matchmaking · 1-on-1 meeting requests · Schedule meetings in advance

| Voiceover | Rail state | Visual |
|---|---|---|
| "Don't leave networking to random foot traffic." | (title card) | Bumper, then the event Networking page. |
| "Backstage pairs exhibitors with relevant attendees based on interests—" | ✓ AI matchmaking | The filter drawer opens; two interest tags are picked; the grid filters. |
| "letting reps fill their calendars with confirmed meetings before setup day." | ✓ 1-on-1 meeting requests (on the Book click) · ✓ Schedule meetings in advance (on the confirmed list) | A participant opens → Book Meeting → Request; then the exhibitor's confirmed meetings list. |

### 8.6 Lead Retrieval (≈18 s)

**Rail (beside the phone):** H1 "Lead retrieval". Points: QR badge scanning · Hot, warm & cold grading · Export leads instantly

| Voiceover | Rail state | Visual (whole phone, fixed) |
|---|---|---|
| "Exhibitors measure your event's value by the pipeline they take home." | (title card) | Bumper: LEAD / RETRIEVAL, then the app's Leads list. |
| "With the Lead Capture app," | | Scan Leads is tapped. |
| "booth reps scan attendee badges with their phones." | ✓ QR badge scanning | The badge has been drifting in since the camera opened (slight sway); it settles and locks. |
| "Qualify prospects on the spot." | ✓ Hot, warm & cold grading | The form fills; Hot is tapped; a note is typed. |
| "And sync verified contact data straight into their CRM." | ✓ Export leads instantly | The new lead lands in the list ("Leads (73)"); Export; result card "Exported to CRM · 73 verified leads" (counts up) docks beside the phone. |

### 8.7 Exhibitor Mobile (≈23 s)

**Rail (beside the phone):** H1 "Exhibitor mobile". Points: Collateral updates · Staff pass management · Direct prospect messaging · Mobile lead capture

| Voiceover | Rail state | Visual |
|---|---|---|
| "Reps shouldn't be tied to a laptop while working the floor." | (title card) | Bumper, then the app home screen. |
| "Through the exhibitor experience in the mobile app," | | Profile menu → Exhibitor Space → Profile. |
| "booth managers can swap out collateral." | ✓ Collateral updates | Edit → Materials: the brochure is swapped; back on the profile showing the new file. |
| "Assign staff passes." | ✓ Staff pass management | Booth Members; Add Member is highlighted. |
| "Message prospects." | ✓ Direct prospect messaging | Networking → prospect → chat: messages go out and come back. |
| "And scan leads." | ✓ Mobile lead capture | Scan Leads; the badge locks. |
| "All from their phones." | | Tags dock around the phone, alternating sides and overlapping its edges: Collateral live, Staff added, Prospect messaged, Lead scanned. |

### 8.8 Tracking & Analytics (≈20.5 s)

Two halves. The rail swaps its points when the view changes from the phone to the browser.

**Rail A (phone):** H1 "Tracking & analytics". Points: Live lead & meeting metrics · Rep performance breakdown · One-click email export
**Rail B (browser):** H1 "Tracking & analytics". Points: Live footfall tracking · Scanned leads aggregation · Booked meetings overview

| Voiceover | Rail state | Visual |
|---|---|---|
| "Give sponsors instant proof of performance right on their phones." | A ✓ Live lead & meeting metrics | Bumper (Kitewave card: Leads 73 · Meetings 27 · Members 3, with "Leads scanned at booth P101 · 73" overlapping it), then the exhibitor overview on the phone; Leads Scanned counts up to 73. |
| "Booth teams get real-time metrics on booked meetings and scanned leads—" | A ✓ Rep performance breakdown | Scrolls to Lead Quality and Leads by Booth Members. |
| "with one-click email export." | A ✓ One-click email export | Leads tab → Export → Send Email sheet. |
| "For your team," | (switches to rail B) | The phone leaves; the admin Exhibitor Summary dashboard arrives. |
| "a centralized dashboard compares footfall," | B ✓ Live footfall tracking | KPI cards count up (77 Exhibitors, $313,500…). |
| "leads scanned," | B ✓ Scanned leads aggregation | The Leads column highlights. |
| "and meetings booked across the expo floor." | B ✓ Booked meetings overview | The Meetings column and Kitewave's row highlight. |

### 8.9 Close (≈19 s, full frame, no rail)

| Voiceover | On-screen text | Visual |
|---|---|---|
| "Protect your floor yield," | — 01 — Protect / your floor yield (below the card) | Column 1: the square floor plan card fills, "100% booked". |
| "eliminate administrative drag," | — 02 — Eliminate / administrative drag | Column 2: "Kitewave Commerce paid you $18,000.00", "Booth P101 approved", "Allocation locked", "No chasing" tag. |
| "and give sponsors the proof they need to rebook next year." | — 03 — Give sponsors / the proof to re-book | Column 3: the EdgeSense sponsor card (logo, 4 members · 56 leads · 18 meetings, bars), "Re-booked for 2028" tag. |
| "Run your exhibition on Zoho Backstage." | (none: spoken only) | Feature-chip cloud centred on the frame; the Zoho Backstage card lands on "Zoho"; push into white; Zoho logo outro. |

---

## 9. Templates for new videos

### 9.1 Script template

```
[HOOK] Between <pain 1, as an -ing activity>, <pain 2>, and <pain 3>, <domain> gets <short verdict>.
[PROMISE] <Product> brings the entire workflow—<module 1>, <module 2>, <module 3>, and <module 4>—into one system.

[SECTION: <Module name>]
Bumper: <One sentence of value or stakes. No steps.>
Workflow:
  <Step 1, imperative or "<role> <verb>…".>
  <Step 2.>
  And <final step>.
  (optional) Then <next phase, ending on a real-world outcome>.

[CLOSE] <Payoff 1 (mirrors pain 1)>, <payoff 2>, and <payoff 3>. Run your <domain noun> on <Product>.
```

### 9.2 Section planning table (fill in one per section)

| # | Voiceover sentence | Rail point it ticks (or —) | What happens on screen (in the fixed box) | Proof / callout | Est. speech (s) |
|---|---|---|---|---|---|
| 0 | Bumper sentence | (title card) | Title bumper: UPPERCASE name + illustration | — | 3 |
| 1 | … | Point 1 | … | — | 2 |
| … | | | | | |

**Self-check before handing off:**

- [ ] 3 to 4 points, each 2 to 5 words, "&", no full stop, one line.
- [ ] Every point ties to the first word of a voiceover line.
- [ ] Every sentence has an on-screen action in the real UI, in workflow order.
- [ ] No camera moves; the product is in the fixed box; phones are whole.
- [ ] The section ends on the product showing the result (no end callout card).
- [ ] The section's speech is about 9 to 15 s.
- [ ] The demo data matches every other section, and the numbers are realistic.
- [ ] The title card holds at least 2 s and has one add-on, arriving with its visual.
- [ ] Nothing sits frozen on screen during a voiceover pause.
- [ ] `checkCursorPace` passes; no sentence has more than four clicks.
- [ ] Phrase mapping checked against a word-level transcript; word-synced tags verified in the render.
- [ ] Every save shows its new row; every Export shows a download chip; every menu and drawer fits the box.
- [ ] The title card is a real-UI mockup, uncrowded, with one add-on.

---

## 10. Reusable Gemini prompt
11. How the video is built (Remotion)

Paste this into Gemini together with this file:

```
You are helping me write a product motion graphics video for Zoho. The attached file
"Motion-Graphics-Style-Guide.md" is our master style guide. It was built from a finished,
approved video (Zoho Backstage Expo Management, V2). Treat every item marked [Rule] as
mandatory, every [Avoid] as forbidden, and every [Rec] as the default unless I say otherwise.
Do not introduce a new style or generic best practices that conflict with the guide.

Product / module: <name>
Audience: <who>
Key modules or features to cover, in workflow order: <list>
Main customer pains (3): <list>
Demo world (fictional names, event/company, key numbers): <details, or "propose one">
Target length: <e.g. 2:30–3:00>

Produce, in this order:
1. The hook and promise sentences, and the close (payoffs that mirror the 3 pains, plus the
   "Run your <X> on <Product>." line).
2. For each feature section: the bumper sentence, the workflow sentences, the rail H1 and
   its 3–4 points, and a filled-in Section planning table (guide §9.2) that maps every
   sentence to its point and its on-screen action in the real product UI.
3. The intro visual plan in the guide's intro format (§6.6) and the close plan (§6.7).
4. A word count and estimated speech time per section (about 150–160 wpm, plus 0.5 s at
   every sentence end).
5. A self-check against guide §7 (dos and don'ts) and §9.2's checklist, listing anything
   that does not comply and why.

Ask me for any missing product details before guessing UI screens or flows.
```

---

## 11. How the video is built (Remotion)

Everything above is the *what*. The *how* is in `remotion-build.md` next to this file: the Remotion project layout, the fixed product box, the voiceover-driven timing system (phrase detection, held pauses, beats written as "phrase + offset"), the shared components (title card, rail, tint card, tag, cursor, seam fade), rebuilding UI from screenshots or an HTML prototype, and the render-and-check loop. The `starter/` project is a working V2 section to copy.

---

*Maintained alongside the Remotion project for the Expo video (V2 branch). When we approve a new decision on a future video, add it here as a [Rule] with the date.*

---

## 12. Decisions log

Approved changes, newest first. Each one is already written into the sections above.

**2026-12-04** (Sales deck video, pointer audit and delivery)
- [Rule] Before every render of a deck video, audit every click on every page, not only the changed ones: `scripts/click-frames.py` stills 8 frames after each click, built into half-scale contact sheets and looked at (81 clicks over 31 pages took two review rounds). A click point is never placed by eye: measure it from `lines.json` (or the logo/button box) and use `endOf()` or a tip derived from it. [Avoid] Hand-typed click coordinates: "Made in India." was clicked 440 px away from its text (page 1) (§13.4).
- [Rule] A phrase matched against `lines.json` must match the thing named, not a lookalike: the "2018" row click went to a "2018" label on a photo. Use the normalised full line ("2008 → 2018" is `20082018`) or a unique snippet; `lineRect` prefers an exact normalised line match (§13.4).
- [Rule] Deliver an H.264 file every player opens: High profile, level 4.2, `yuv420p`, bt709 colour tags, `avc1` tag, crf 18 with `-maxrate 25M`, faststart (`scripts/stitch.sh`). The first 1080p60 stitch (crf 16, level 5.0, untagged colour, 322 MB) was reported as not playing. Re-render only the chapters that changed, then re-stitch from the ProRes masters (§13.8).
- [Rule] When a still or render sits idle with no CPU (it happens on long batches), kill it (`pkill -f click-frames; pkill -f "remotion still"; pkill -f chrome-headless-shell`) and resume from the first unfinished page or chapter; run stills in batches of about 14 pages (§13.8).

**2026-11-27** (Sales deck video, review 4: dimming, spacing, clicks)
- [Rule] `c.bullet(phrase, page, match, n)` dims `n` rows: use `n = 1` for a one-line-per-point list, otherwise the next row is double-dimmed and the click lands on it. Dim shadow is `0 0 16px 8px` so neighbouring rows don't dim each other (§13.3).
- [Rule] List points are equally spaced: respace the slide image rows to one pitch (`SPACE` in `scripts/reorder-points.py`, e.g. tops 382, 470, 559, 647) and align odd rows (an "MCP" row nudged by a few px) (§13.5).
- [Rule] The cursor never covers readable text: bullets are clicked just right of the last line of text, headings just right of the heading, buttons at their lower right; cursor size 1.5 (§13.4).
- [Rule] On customer-proof pages (logo panels) the click lands just under the customer's or event's logo, not in the gutter and not on the highlight text (§13.4).

**2026-11-26** (Sales deck video, review 2 and 3: cursor)
- [Rule] A deck video highlights with a cursor and a click, not a spotlight (a dimming spotlight was rejected twice). Lists stay grey until their word is spoken; no added ticks; the click ripple is small and subtle (30 px ring, faint fill, about 0.5 s) (§13.3).
- [Rule] The cursor waits on an item until its sentence ends, then makes one quick move (about 28 frames) and clicks on the next item's word: `leave = max(previousClick + 6, thisClick - 28)`. Drifting during the sentence was the first review comment (§13.3).
- [Rule] Points are read in the order the narrator says them. If the slide lists them in another order, reorder the slide's text (text only; the red, green, blue, yellow icons keep their order from the top) with `scripts/reorder-points.py`; originals stay in `public/deck-orig` (§13.5).
- [Rule] Pointer colour order for four-point lists is red, green, blue, yellow, top to bottom (§13.5).

**2026-11-25** (Sales deck video, intro)
- [Rule] A video built from a customer deck takes its look from the deck itself, not from the feature-video stage: cream page (#FDF6EB), the leaf strip and diamond corner cut from the deck's own pages, the Backstage logo with its blue rule, heavy black headlines, the deck's colour squares. No indigo title stage, framed admin slices or outline-echo titles in that video. Intro and chapter cards copy pages 10 and 11 of the deck.
- [Rule] Sales deck: "70k+ event organizers" is shown as "100,000+" on every page (24 banner, 25 to 29 footer), as the user decided (2026-11-25). The deck files are not edited; the one phrase is repainted on the page image in the project (`src/deck/DeckFix.tsx`, originals kept in `public/deck-orig/`) and the user is asked for a corrected deck when one exists.
- [Rule] When the voiceover and the deck disagree on a figure, the user's decision wins and the deck is not edited by us: ask for the corrected deck page rather than painting over it (sales deck: "100,000+" organizers, 2026-11-25).

**2026-11-24** (Registration video, review 1 and title cards)
- [Rule] Smooth idle motion: cards and stacks that float or settle use sub-pixel `translate3d` (never `Math.round` on an animated position, never animating `top`/`left`), a slow period (about 7 s) and a few px of amplitude; entrances of text-bearing cards ease out instead of springing with overshoot. Whole-pixel drift stays only for small UI text inside a screen (§6.4). [Avoid] Rounded float values: they step in whole pixels and the cards look like they vibrate.
- [Rule] The cursor shows a pressed state only for a click (one short ripple). A drag holds the pressed state only when a ghost of the dragged item is visible; a click on a row or button is never "held" for a second (§6.2).
- [Rule] Click-heavy flows are simplified, not rushed: open a panel already on the tab the sentence names, fold sequential Next clicks into one, let fields the voiceover does not name fill on their own, tick one row then Select all, let a dropped item select itself. Keep about 1 s between clicks and at least 0.6 s of cursor travel; fill the time with held beats between phrases, never faster moves. After a review, list every change with its timestamp in the new cut (§6.2).
- [Rule] Retiming clicks means re-checking the UI camera: a zoom-in needs at least 180 frames after the last zoom-out and a hold of at least 90 frames; the bundle fails loudly if not (§6.1).
- [Rule] An embeddable widget is shown on a realistic third-party site (browser frame, its own header and hero, the widget outlined and tagged "Zoho Backstage widget"), after the admin's Embeddable Widget page and its Copy. The button then opens the ticket listing as a popup over the page. [Avoid] A generic "site editor" stand-in (§6.2).
- [Rule] Dragging a field from a palette (form builder): the frame holds the palette chip, the drop target and the whole Field Properties panel; once dropped the field selects itself and the panel lists every option the real field has (title, field name, hint, allowed types, size, number of files, mandatory, visibility). Field names are everyday ones ("Accommodation preference"), never insider or placeholder ones ("lounge guest name") (§6.2).
- [Rule] Screens collapse empty gaps: a section that follows an option that has not appeared yet sits right under the section above and moves down as the option arrives (e.g. Cancellation Approval under Registration Approval) (§6.2).
- [Rule] No callout card at the end of a Registration feature section (same as the Ticketing rule); the title-card add-on stays. "No Republish Required" is off by default in the shared shell (§4.5, §6.2).
- [Rule] Replacing one line of voiceover: splice the new clip in front of the section file from the midpoint of the gap after the old line, keep the old cut, re-detect phrases and re-anchor every beat to the new phrase times. Keep the splice in a script (`scripts/patch-vo-revenue.py` is the pattern) and re-run it after any re-cut of the full take (§5.1).
- [Rule] Title cards in the Ticketing mockup form for every section: one framed slice of the real admin (`shared/TitleMockups.tsx`: HERO size and placement, `HERO_ADDON_Y`, staggered build), one main table or panel plus one supporting element, real demo numbers, the add-on overlapping the bottom edge. A drag-and-drop concept shows the field palette and a chip mid-drag over a labelled drop slot. Show the frames before rendering (§6.3).
- [Rule] Add-on copy is benefit-led, not compliance-led: label names the thing, figure says what the organizer gets ("Custom fields / Built in minutes", not "Compliance / GDPR & CAPTCHA active"). When asked for text options, give 4 to 5 label / figure pairs and mark any the user chose earlier (§4.5).
- [Rule] Where the script package and the build disagree, the package wins; list every departure when asked. Screens come from the live UI; where a live page is empty, draw it from the help article and tell the user which screens are approximations (§6.2).
- [Rule] Review loop: after each round, render all sections, stitch, send the full video with the change list; commit once the round is applied; give an ETA from the last section render times (about 1 to 1.5 min per section) when asked (§11).

**2026-11-24** (Ticketing video, review 3)
- [Rule] Title-card mockups: each title card carries one framed slice of a real Backstage screen, rebuilt from the admin's own parts and enlarged (navy top bar with the bold mark, the product font at live proportions, 1 px #E5E7EB lines, 3–4 px radii, the primary blue button, green status pills, table heads on #F5F7FE), keeping the section's concept; real demo numbers; a short staggered build while the bumper is read; the one add-on overlaps its bottom edge. [Avoid] Generic dashboard art (gradient coupons, rounded pastel cards, big countdown chips) that doesn't look like Backstage, and small flat list cards with empty space around them (§4.4, §4.5).
- [Rule] A save shows its result: whenever a drawer is saved (a rule, a code, a ticket), the new item lands on the list behind it before the scene moves on (§6.2).
- [Rule] Rail points are 34 px in every section; a point too long for one line wraps onto two balanced lines instead of shrinking the whole list (replaces the 2026-11-23 shrink-to-fit rule) (§4.1).
- [Rule] Word-synced callouts (channel tags, chips named in a list) are timed from word-level timestamps (a transcript with word times), not from silence gaps; verify against the rendered file before sending (§5.2).

**2026-11-24** (Ticketing video, review 2)
- [Rule] Cursor pace: a move of d UI px (the 1568-wide admin viewport) takes at least 14 + d/28 frames at 60 fps (a short hop ~0.35 s, a sweep across the box ~1 s), leaves ~0.3 s after the last click, and clicks are at least 0.7 s apart. When a sentence can't fit its clicks at that pace, drop or prefill clicks or add a pause; never speed the cursor up. `checkCursorPace` in the starter's Cursor.tsx enforces it at bundle time (§6.2). [Avoid] Quick flicks between controls, two clicks inside 0.7 s.
- [Rule] Drawers and panels fit the box: check the last line of every drawer (e.g. "Add companion ticket") is fully inside the box and above its footer on the frame it is read (§6.2).
- [Rule] Front-end ticket cards follow the live site's cards: a dark header with the class name and a soft glow, the price large, "Sales end on …" below, a full-width pill button, a status note under it; generous padding (§6.2).
- [Rule] Every Export/Download click shows a small download proof outside the box: a file chip (icon, filename .csv/.xlsx, size) drops from the button towards the bottom-right corner with a progress tick (§4.5, §6.1).
- [Rule] Icon callouts and tags beside the box each land on the word that names them, never as one group (§5.2).
- [Rule] Emails look modern: the event logo and name in a branded header, a clear H2, a short body, one primary pill button, a light footer; the same email template across all email beats in a video (§4.5).
- [Rule] The Zoho Backstage mark in the admin top bar is the product's bold mark (thick stroke, as in the live UI), in every section (§6.2).
- [Rule] When an admin screen exists in the live product (e.g. Embeddable Widget), rebuild it from a capture of that screen, controls and preview included, instead of a simplified stand-in (§6.2).
- [Rule] Updated VO: when the user re-records a section's VO and gives new on-screen text, recut the section's audio, re-detect phrases and re-anchor every beat; the rail copy follows the user's text exactly (§5.1).

**2026-11-24** (Ticketing video)
- [Rule] Model use: Opus for storyboards, building sections and reviewing frames; renders, file checks and stitching go to the project's `renderer` agent (Sonnet), frame grabs and contact sheets to the `checker` agent (Haiku). Set by `CLAUDE.md` and `.claude/agents/` in each project (from the starter), so it carries to any device or account (§11).

**2026-11-24** (Ticketing video, review 1)
- [Rule] No callout card at the end of a feature section: the proof card (TintCard bottom-left) is dropped; the section ends on the product screen itself. Replaces "every section ends on a proof moment" (§4.5, §6.3). Callouts beside the box for things with no screen (emails, tags) stay.
- [Rule] Fewer, slower clicks: prefill fields the voiceover does not name and start a flow on its first relevant screen (e.g. a drawer already open), so a sentence carries two to four clicks spaced at least ~0.7 s apart (§6.2).
- [Rule] When the cursor visits a control it clicks it and the state changes; a control that is only named lights up without the cursor going to it (§6.2).
- [Rule] Leave out "No Republish Required" and similar status pills that add nothing to the beat (§6.2).

**2026-11-23** (Ticketing video)
- [Rule] Front-end pages (the event website, a partner site carrying the embed widget) may be modernised; the builder or admin chrome around them stays the live UI. Show their frames for approval before rendering (§6.2).
- [Rule] Product behaviours with no screen of their own (where a cap is enforced, automatic emails and cancellations, approval-then-waitlist order) are shown with visuals outside the box: tags on one shared line under the box, the real email landing beside it, a step strip. No invented UI inside the box (§6.1).
- [Rule] Third-party logos (payment gateways) are the real ones, taken from the product's own assets (Backstage's gateway sprite), after the user approves the download (§4.5).
- [Rule] Rail points stay on one line: when a section's longest point would wrap at 34 px, all its points share the slightly smaller size that fits, like the H1 (§4.1). Replaced on 2026-11-24 (review 3): points stay at 34 px and wrap.

**2026-11-19** (AI module video)
- [Rule] Proof cards state the benefit: the label names the thing, the figure states the organizer's outcome ("Setup copy · Written in seconds"). [Avoid] A raw metric that doesn't say why it matters ("99% longer") (§4.5).
- [Rule] Intro headings: few, held long. The problem heading holds through the whole setup; one answer heading arrives with the Zoho Backstage card ("AI built for organizers", like the Expo's "Streamlining the workflow"). [Avoid] A heading per sentence (§6.6).
- [Rule] Space around cards: proof cards stay inside their column with clear space between columns; tile labels keep ~24 px padding inside their tile (§6.5, §6.7).
- [Rule] Repeats and waits: show a full product flow once; a repeat of the same flow (e.g. the certificate after the badge) joins at its midpoint. Product waits (scans, processing) compress to 1–2 s (§5.2).

**2026-11-18** (AI module video)
- [Rule] Screens: rebuild the live UI and leave out dialogs, tips and info boxes that don't serve the beat. When the live UI and a demo recording differ, the live UI is the UI reference and the recording is the workflow reference (§6.2).

**2026-11-16**
- The UI may zoom inside the fixed box again, as in the AI console scene: ease in on the area in use, hold, ease out; rare (3 s or more between zoom-ins), 1.25–1.5×, edges in blank space, status bar fixed on a phone. This replaces the 2026-11-13 no-zoom rule (§6.1).

**2026-11-13**
- No zooming the UI: the product box, viewport and phone keep one size and one place for the whole section; no ease-in close-ups (§6.1). Replaced on 2026-11-16 by the zoom-inside-the-box rule.
- On-screen copy follows the V2 Expo voice: rail points are short capability names ("AI matchmaking", "1-on-1 meeting requests"); tags and result cards are 2 to 3 word outcomes ("Lead captured", "Prospect messaged"); title-card pains are short and specific, like a sticky note ("Sponsor report due Fri!") (§4.1, §4.5).
- Screens stay true to the product UI: no invented overlays (scan bands, "Shared:" chips) drawn inside the app. An idea the UI does not show, like the AI reading profiles, is shown beside the phone or box instead (§6.1).
- AI is shown with Zia, Zoho's AI, from the brand collateral (swirl, logo, orbit), not as an invented card; it reads the data and hands its result into the UI (§6.1).
- Chat messages come up in the thread; never type them out in the message bar (§6.1).

**2026-11-12**
- Every title card holds **at least 2 s** (§4.4, §5.2).
- The closing feature cloud is centred on the frame (§6.7).

**2026-11-11**
- Close: captions **below** the cards, numbered ("— 01 —"), verb line in the indigo-to-violet gradient; no on-screen call line (§4.4, §6.7). Four other caption styles (eyebrow, outline, marker, numeral) were tried; this one was chosen.
- Close: the floor plan is a **square** card (§6.7).
- Title frames: **one** add-on, arriving with the illustration and overlapping it; a repeated number matches the card (§4.5).
- Tags: upright white cards with an icon tile (replacing the tilted dark pills); around a phone they alternate sides and overlap its edges (§4.5).
- Rail headings: sentence case, one line, shrink to fit (§4.1).
- Rail copy: "AI matchmaking", "Schedule meetings in advance", "Export leads instantly"; result card "Exported to CRM" (§4.3, §4.5).
- Numbers: realistic and consistent (Kitewave 72 → 73 leads, 27 meetings) (§4.6).
- Logos: flat solid tile + white geometric mark (EdgeSense redrawn like Kitewave) (§4.6).
- Intro: two-line heading; floor plan in spaced booth blocks after a real floor-plan reference, opening large and centred; pains marked in red; the promise fans the modules out of the product card (§4.4, §4.5, §6.6).
- Motion never freezes during a pause (the scanned badge drifts in from the start) (§5.2).

---

## 13. Deck-built videos: slide deck + recorded voiceover

For a narrated video made from a finished PDF deck and the presenter's recording (the sales deck video: 31 slides, two voice takes, 9:47). Everything below was decided with the owner in review; the working project and commands are in the deck video kit (`PLAYBOOK.md`, `template/`).

### 13.1 Look [Rule]
- The video takes the **deck's own design** (cream page, brand strip, heavy black headlines), not the feature videos' indigo stage. Intro: light, Backstage logo + rule + a two-line headline. Outro: the shared logo clip (`public/brand/logo-outro.mp4`) after a dip to white; never redraw it.
- Slides cross-fade over 30 frames with a slow 3 % push; chapters end on a short dip to the page colour. Nothing flashy.
- Never change the deck's meaning or numbers. List typos, overlapping text and conflicting figures for the owner; a figure is repainted (`DeckFix.tsx`, original kept) only on the owner's decision ("100,000+" for the old "70k+" on every page).

### 13.2 Timeline from the voice [Rule]
- The voiceover is the clock. Whisper word times (`scripts/vo-words-json.py`) feed `makeCue(words, delay).find(phrase, from)`; a phrase that is missing, or spoken on a later page, fails the bundle. Never nudge by hand: change the phrase and the cue re-times.
- Pages are listed in the order the narrator reaches them, which is not always the deck order (page 9 was spoken before page 8). A page starts 15 frames before its first words. Several recordings become parts; the next part starts 24 frames after the previous ends. Silent slides hold 360 frames.

### 13.3 Highlights: a cursor, not a spotlight [Rule]
- Lists and bullets stay **grey until their word is spoken**, then light up. No ticks are added; the deck has its own icons.
- Every highlight is a **click**: a small ripple (30 px ring, faint fill, about 0.5 s), cursor size 1.5.
- The cursor **waits on an item until its sentence ends**, then moves once (about 28 frames) and clicks on the next item's word. It never drifts early.
- `c.bullet(phrase, page, match, n)`: `n` is the number of rows dimmed. Use 1 for one row per point, or the next row is dimmed twice and the click lands on it.

### 13.4 Where the click lands [Rule]
- **Never on readable text.** Bullet: just right of the last line of text. Heading: just right of it (`endOf(page, match)`). Button or banner: its lower right. Number cards: just right of the number line. Customer-proof pages: just under the customer or event logo.
- Click points are **measured**, never placed by eye: from `lines.json` boxes, or the button/logo box, through `endOf()` or a tip coordinate computed from it.
- Match the thing named, not a lookalike: use the normalised full line (`20082018` for "2008 → 2018"). `lineRect` prefers an exact normalised line match.
- **Audit all clicks on all pages before every render**: `npx remotion bundle src/index.ts`, then `python3 scripts/click-frames.py <pages>` (a still 8 frames after each click in `out/aud/`), then half-scale contact sheets and look at every one. The sales deck needed two rounds to reach 81 right clicks.

### 13.5 Order, colour and spacing of points [Rule]
- Points follow the order of the script. Reorder the slide's text if needed (`scripts/reorder-points.py`: text only; red, green, blue, yellow icons keep their order from the top; originals in `public/deck-orig`).
- Lists are equally spaced: respace to one pitch (`SPACE` in the same script) and align odd rows.
- Audit order with `node scripts/timeline.mjs` (each page's `its` list).

### 13.6 Review loop [Rule]
- Plan, then frames, then approval, then render. On timestamped feedback fix exactly those points, find the **cause** (say it in the reply, e.g. "n=2 covered two rows"), re-render only the affected chapters, re-stitch, send the file with the change list and where each change shows.
- Commit after each approved round. Log new decisions in §12 as dated [Rule]s.

### 13.7 Open questions to raise with the owner [Rec]
- Contradicting figures (6000+ against 12,000+ events), overlapping text on a slide, an old number repeated on several pages, panels narrated in the opposite order to the layout (left/right), a silent outro. Report them; never silently fix.

### 13.8 Rendering and delivery [Rule]
- Render chapter by chapter to ProRes (`scripts/render-section.sh Ch1 …`, about 5 min per chapter at 1080p60), log to `out/render.log`, stitch (`scripts/stitch.sh`). Always re-bundle before `remotion still/render build …`.
- The delivered mp4 is H.264 High, level 4.2, `yuv420p`, bt709 tags, `avc1`, crf 18, `-maxrate 25M`, faststart, AAC; about 250 MB for 10 minutes. Ask before dropping to 30 fps.
- An idle render (no CPU) is killed and resumed; do not wait on it.
