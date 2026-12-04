# Starter prompt: narrated deck video

Fill the **[brackets]**, then paste everything inside the box as your first message in Claude Code (opened in your project folder,
which you made by copying the kit's `template/` into it; see README.md). Put the deck and voiceover paths in the message.

```
I'm making a narrated deck video: a presenter's voiceover plays over my slide deck, slide by slide. You build it from my
PDF deck and my voiceover, with an intro and the shared Zoho Backstage logo outro, and stitch it into one file.
A previous project in this same folder structure (the Zoho Backstage sales deck video) already solved this; reuse its pipeline.

READ FIRST (all paths are inside the deck video kit folder: [KIT PATH, e.g. ~/Videos/deck-video-kit]):
1. PLAYBOOK.md: the pipeline, commands, look, decisions and known problems. Follow it.
2. guides/Motion-Graphics-Style-Guide.md (read §13 for deck videos and §12, the decisions log; newest dated rule wins) and
   guides/Zoho-Motion-Video-Best-Practices.md.
3. skill/zoho-product-video/ (SKILL.md and references/remotion-build.md) for the build method and shared components.
4. This project's own code: src/deck/plan.ts (timeline from the voice), Chapter.tsx, DeckCursor.tsx, DeckSlide.tsx, lines.ts,
   IntroLayer.tsx, Outro.tsx; scripts/ (pdf-prepare.swift, vo-words-json.py, render-section.sh, stitch.sh, timeline.mjs, frames.py);
   CLAUDE.md. The existing plan.ts is the worked example for my deck; replace its content, keep its structure.

THE NEW VIDEO
- Title: [title]
- Audience: [prospects / enterprise buyers / partners / internal]
- Deck: [path to PDF] ([N] slides, 16:9). HTML export of the deck, if any, for gifs: [path or none]
- Voiceover: [path(s) to mp3, in order, with the slides each covers]; length ~[mm:ss]
- Other media: [screen recordings / videos, and which slide each belongs on, or "extract the gifs from the HTML"]
- Intro: ~10 s, in the deck's own look, text: [headline] ; Outro: the shared logo outro (public/brand/logo-outro.mp4 + the fade in Outro.tsx)
- Output: 1920×1080, 60 fps, mp4 H.264 + AAC (tell me before choosing a lower frame rate)

DECISIONS ALREADY MADE (from the sales deck video; keep unless I say otherwise)
- Look = the deck's own design (not the feature videos' indigo stage). Calm cross-fade between slides, slow 3 % push.
- Highlights are a CURSOR with a click, not a dimming spotlight. Lists stay grey until their word is spoken, no added ticks.
  Click ripple small and subtle. The cursor waits on an item until its sentence ends, then makes one quick move and clicks on the
  next item's word. Blocks: tip at the lower right so it never covers text. (PLAYBOOK §2.)
- Every cue is word-synced from whisper word times; a phrase missing from the take must fail the bundle loudly. Slides may be
  narrated in a different order than the deck: check.
- Click rules: every click is measured from lines.json (never by eye), lands beside the text it names and never covers it; proof pages click under the logo;
  audit ALL clicks on ALL pages with scripts/click-frames.py contact sheets before every render. Equal list spacing; points in the narrator's order.
- Delivery: scripts/stitch.sh (H.264 High 4.2, bt709, crf 18); re-render only changed chapters. (Style guide §13 has the full rules.)
- Never change the deck's meaning or numbers. Flag typos, overlapping text and conflicting figures (e.g. the same stat shown two ways)
  and ask me; fix a figure only on my decision (DeckFix.tsx repaint method).
- Plan → frames → approval → render. Never render before frames are approved; never render the full video without the final voice and the logo outro.
- After code changes always re-bundle before render/still (npx remotion bundle src/index.ts).
- Render chapter by chapter (2–4 min each) to ProRes, then stitch. Run renders with run_in_background and log to out/render.log.
- Ask before downloading any file (name, source, size). Fictional data only if you build product UI.
- On timestamped feedback: fix exactly those points, re-render only the affected chapters, re-stitch, send the file with a list of changes and their new timestamps.
- Commit after each approved step; log new decisions in guides/Motion-Graphics-Style-Guide.md §12 as dated [Rule]s.

WHAT TO DO NOW (don't render yet)
1. Read everything above and tell me in a few lines what you understood and which inputs you still need.
2. Set up: check Node, Python (numpy, Pillow), whisper-cli and ~/whisper-models/ggml-base.en.bin (ask before downloading); npm install; confirm fonts and one still.
3. Export the slides: swift scripts/pdf-prepare.swift [deck.pdf]; list every slide with a one-line description; flag tiny text, low-res images and slides too dense for video.
4. Transcribe the voiceover with word times; match slides to the transcript; give me the slide → timestamp table (docs/slide-timing.md style) to approve, plus
   proposed chapters, which highlights/clicks you would use per slide, and 2–3 intro options as frames.
5. Wait for my approval before building chapters, and for approved frames before rendering.
```

## Notes for you
- Send the first message with the deck, voiceover and any gifs/recordings attached or their paths. If the voiceover is in several files, list them in order.
- Expect: approvals on the slide → timestamp table and intro frames; a 2-slide cursor preview if you want to see the highlight style before the full render;
  one full render per round (about 25–30 min for 10 minutes of video at 60 fps).
