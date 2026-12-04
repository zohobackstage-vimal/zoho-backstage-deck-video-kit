# Prompt: bring a deck-video project up to the latest kit

Paste everything in the box into Claude Code, opened in YOUR project folder. Fill [KIT PATH] (the unzipped or cloned kit) first.
Use it when your project was started from an older copy of the kit, or when a session did not follow the rules from the sales deck video.

```
My project was made from an older version of the deck video kit and is missing fixes that were made later on the Zoho Backstage sales deck
video. Bring it up to the latest kit and re-check my video against the rules. Do it in this order and tell me what you found at each step.

KIT: [KIT PATH, e.g. ~/Videos/deck-video-kit]. Read first: KIT/CHANGELOG.md, KIT/template/CLAUDE.md, KIT/guides/Motion-Graphics-Style-Guide.md
(section 13, and the dated entries in section 12), KIT/PLAYBOOK.md, KIT/skill/zoho-product-video/references/deck-video.md.

1. COMPARE. Diff my project against KIT/template for: CLAUDE.md, scripts/ (click-frames.py, reorder-points.py, stitch.sh, pdf-prepare.swift,
   timeline.mjs, render-section.sh), src/deck/ (Chapter.tsx, DeckCursor.tsx, DeckSlide.tsx, lines.ts, cue.ts, plan.ts helpers, Root.tsx).
   Do NOT overwrite my project-specific content (my plan.ts cues, my slides, voice, sections.json, intro text). Port only the kit's code changes:
   the helpers in plan.ts (endOf, c.spot tip argument, c.bullet n), lineRect exact-match preference in lines.ts, cursor size 1.5 and the single
   subtle ripple in DeckCursor.tsx, clickOf / PageCursor logic in Chapter.tsx, the contact sheets in click-frames.py, the player-compatible encode
   in stitch.sh. Replace my CLAUDE.md with KIT/template/CLAUDE.md (keep any project notes I had at the bottom). Show me the list of changed files first.
2. CHECK MY CUES against the rules (don't change anything yet, report):
   - c.bullet calls with n greater than 1 where each row is one point (should be 1);
   - click tips typed as raw numbers that are not derived from lines.json boxes or endOf(); any click that lands on text instead of beside it;
   - short snippets that could match a lookalike (photo labels, headings elsewhere): use the normalised full line;
   - points whose order differs from what the narrator says (node scripts/timeline.mjs shows each page's items), icon colours not red, green, blue, yellow;
   - uneven list spacing; customer or logo proof pages where the click is not just under the logo.
3. FIX what step 2 found (reorder-points.py for order and spacing; measured tips), then re-bundle: npx remotion bundle src/index.ts.
4. AUDIT EVERY CLICK ON EVERY PAGE: python3 scripts/click-frames.py (all pages, about 14 per batch; if it stalls, pkill -f click-frames; pkill -f "remotion still";
   pkill -f chrome-headless-shell and resume from the first unfinished page). Build and LOOK at every out/aud/sheet*.png. Tell me, page by page, anything off.
   Fix, re-bundle and re-check the pages you touched.
5. Show me the findings and the contact sheets. Only after I approve: render only the affected chapters (scripts/render-section.sh ChN ...), stitch
   (scripts/stitch.sh), check the file plays (H.264 High 4.2), and send it to me with a change list and where each change shows.

Rules that stay: plan, frames, approval, render; never change the deck's meaning or numbers; ask before downloading; commit after each approved step.
```
