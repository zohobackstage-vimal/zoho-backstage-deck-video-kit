// Prints the video's timeline (page starts/ends, chapters) from the bundled project and writes docs/slide-timing.md.
//   npx remotion bundle --out-dir build && node scripts/timeline.mjs
import { selectComposition } from "@remotion/renderer";
import { writeFileSync } from "node:fs";
const c = await selectComposition({ serveUrl: "build", id: "Timeline", logLevel: "error" });
const { pages, chapters } = c.props;
const fmt = (f) => `${Math.floor(f / 3600)}:${(((f / 60) % 60)).toFixed(1).padStart(4, "0")}`;
let md = "# Slide to timestamp (built from the voiceover; placeholder voice after 0:58)\n\n| Deck page | Start | Length | Cues |\n|---|---|---|---|\n";
md += `| intro | 0:00.0 | - | - |\n`;
for (const p of pages) md += `| ${p.page} | ${fmt(p.start)} | ${((p.end - p.start) / 60).toFixed(0)} s | ${p.items} |\n`;
md += "\n| Chapter | Start | Length |\n|---|---|---|\n";
for (const k of chapters) md += `| ${k.id} | ${fmt(k.start)} | ${(k.duration / 60).toFixed(1)} s |\n`;
writeFileSync("docs/slide-timing.md", md);
console.log(JSON.stringify(c.props));
