# zoho-product-video — V2 video style kit

Everything needed to make a product video in the approved V2 style of the Zoho Backstage Expo Management video, with Claude, from a voiceover and the module's UI screens (screenshots, URLs or an HTML prototype).

## What's inside

| Path | What it is |
|---|---|
| `SKILL.md` | The instructions Claude follows: inputs to ask for, the step-by-step process, the non-negotiables. |
| `references/style-guide.md` | The full content & visual style guide (v3.0): script, on-screen text, timing, layout, motion, callouts, a worked example of the whole Expo video, templates. Readable on its own by people too. |
| `references/remotion-build.md` | How the video is built in Remotion: frame layout, voiceover-driven timing, shared components, rebuilding UI, rendering and checks, pitfalls. |
| `references/backstage-ui.md` | Measured design tokens for Backstage admin screens. |
| `references/best-practices.md` | The shareable motion playbook (pacing in frames, easing, zoom, title cards, callouts, music, working with Claude), updated with the AI and Ticketing module videos (2026-11-24). |
| `starter/` | A working Remotion project: all shared V2 components (including the in-box zoom camera, the title-card `AddOn` and `TitleFrame`, the cursor-pace guard, `DownloadChip`, the `Email` template, the corner logo, the music mix in `stitch.sh` and `vo-words.sh` for word-level transcripts) plus one complete example section (real-UI title card → product in its box → rail ticking → in-place clicks → the screen shows the result → seam fade), with a sample voiceover. |

## Using it

**Claude Code (recommended: it can run Remotion and render):**
1. Copy this folder to `~/.claude/skills/zoho-product-video/` (or to `.claude/skills/` inside a project).
2. Start Claude Code in an empty folder and say, for example: *"Use the zoho-product-video skill. Here is the voiceover `~/Downloads/lead-retrieval.mp3`, the script, and the screens in `~/Downloads/lead-retrieval/`. Build the Lead Retrieval section."*
3. Claude copies `starter/`, runs `npm install`, storyboards, shows styleframes, then renders.

Requirements on the machine: Node 18+, Python 3 with `numpy` and `Pillow`. Remotion brings its own ffmpeg.

**Claude.ai (chat):** upload the zip under Settings → Capabilities → Skills. Claude can plan, storyboard and write the code there, but rendering the video needs Claude Code or a local `npx remotion render`.

## Try the example

```bash
cd starter
npm install
npx remotion studio            # preview
scripts/render-section.sh Example   # → out/review/01-example.mp4
```

## Notes

- **Fonts:** `starter/public/fonts/` contains Zoho Puvi 4.0 and 4.5 for internal Zoho use. Don't redistribute outside Zoho.
- **Sample voiceover and portraits:** `starter/public/vo/example.mp3` is a section from the Expo video, for testing only; the two portraits are Unsplash License photos (Joseph Gonzalez, Christina @ wocintechchat.com).
- **Corner logo:** `starter/public/brand/` holds the Zoho Backstage logo; swap both files for another product.
- Built and maintained alongside the Expo Management Remotion project (branch `v2`) the AI module video and the Ticketing video (updated 2026-11-24). Add newly approved decisions to `references/style-guide.md` as a **[Rule]** with the date.
