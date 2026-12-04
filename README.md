# Deck video kit

Everything needed to turn a slide deck plus a recorded voiceover into a finished narrated video (the Zoho Backstage
sales deck video was built this way, ~10 min, 31 slides, five chapters and the logo outro), then to start the next one.

## What is in this folder

| Path | What it is |
|---|---|
| `STARTER-PROMPT.md` | **Paste this into Claude Code as your first message** (fill the brackets). It tells Claude what to read, what the deck/voiceover pipeline is, and which decisions are already made. |
| `PLAYBOOK.md` | How the pipeline works, the exact commands, the look, every decision from the sales deck video, and the problems we hit with their fixes. Read once; Claude reads it too. |
| `template/` | The finished sales-deck Remotion project, cleaned (no media, no node_modules). It is both the starting point and the worked example: `src/deck/plan.ts` (timeline from the voice), `Chapter.tsx`, `DeckCursor.tsx`, `scripts/`. |
| `skill/zoho-product-video/` | The Zoho video style kit (skill) with the shared components and references. |
| `guides/` | `Motion-Graphics-Style-Guide.md` (all rules; §13 is the deck-video section, §12 the dated decisions log, v3.2) and `Zoho-Motion-Video-Best-Practices.md`. |

## 1. Set up your machine (once)

You need a Mac (the deck-to-slides script uses Apple's PDFKit; on Windows export the slides to PNG yourself).

1. **Claude Code** (desktop app or CLI) signed in to your own Claude account.
2. **Node 18+**: `node -v`. **Python 3** with `pip3 install numpy Pillow`.
3. **Xcode command line tools** (for `swift`): `xcode-select --install`.
4. **whisper.cpp** for word-level voiceover timing: `brew install whisper-cpp`, then download the model
   `ggml-base.en.bin` (~140 MB, from the whisper.cpp project on Hugging Face) into `~/whisper-models/`.
   Ask Claude to do this for you; it will confirm the download with you first.
5. **The skill**: copy `skill/zoho-product-video` to `~/.claude/skills/zoho-product-video` (create `~/.claude/skills` if needed).
   On claude.ai you can instead zip that folder and upload it under Settings → Capabilities → Skills; chat can plan and write
   code, but rendering needs Claude Code or a local `npx remotion render`.
6. **Fonts**: `template/public/fonts` holds Zoho Puvi (internal Zoho use only, do not share outside Zoho).

## 2. Start a new video

1. Unzip the kit somewhere permanent, for example `~/Videos/deck-video-kit`.
2. Make your project folder and copy the template into it:
   ```bash
   mkdir -p ~/Videos/my-deck-video && cp -R ~/Videos/deck-video-kit/template/. ~/Videos/my-deck-video/
   cd ~/Videos/my-deck-video && git init && npm install
   ```
3. Put your deck PDF and voiceover mp3(s) somewhere easy to reach (for example `~/Videos/my-deck-video/input/`).
4. Open Claude Code in the project folder, open `STARTER-PROMPT.md`, fill the brackets and paste it as the first message.
   Claude will read the guides, check the deck and voiceover, and propose a plan. It will not render until you approve
   the slide-to-time table and the intro frames.

## 3. Use it on a cloud account / another machine

- Your own Claude account: sign in to Claude Code with it; nothing in the kit is tied to anyone's account. Memory and
  chats do not travel, so the kit's `PLAYBOOK.md` and `guides/` are the memory.
- To work from several machines, push your project folder (not `node_modules`, `out`, `build*`) to a private git repo.
  Media (deck pages, voice, mp4s) is large; keep it in the repo only if it is allowed, or share it by a drive link.
- Claude Code on the web can edit the project and plan; final renders (ProRes, ~5 min per 2-minute chapter at 1080p60) are best
  done on a Mac with Chrome-capable graphics.

## 4. Rules to keep (details in the playbook)

- Plan → frames → approval → render. Never render before frames are approved, never render the full video without the final voice and the logo outro.
- Never change the deck's meaning or numbers; flag typos and conflicting figures instead.
- Ask before downloading anything. Fictional data only when building product UI.
- Log approved decisions in `guides/Motion-Graphics-Style-Guide.md` §12 as dated [Rule]s.

Paths inside the guides still mention the original author's folders (`/Users/vimalan-14618/...`). Treat them as examples;
the equivalent material is in this kit.
