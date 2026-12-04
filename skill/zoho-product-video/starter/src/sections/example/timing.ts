// Beat sheet for the example section (frames @ 60 fps), anchored to the voiceover phrases in vo.json.
// Regenerate vo.json whenever the voiceover changes:
//   python3 scripts/vo-phrases.py public/vo/example.mp3 src/sections/example/vo.json
//
// Phrases (what the narrator says; write them here so beats can be reviewed against the words):
//   0  "Don't leave networking to random foot traffic."                       ← bumper, over the title card
//   1  "Backstage pairs exhibitors with relevant attendees based on interests,"
//   2  "letting reps fill their calendars with confirmed meetings before setup day."
import { FPS } from "../../theme";
import vo from "./vo.json";

export const VO_DELAY = 50; // the title card lands before the first word
const PHRASES = 3;
if (vo.phrases.length !== PHRASES) {
  throw new Error(`example/vo.json has ${vo.phrases.length} phrases, timing.ts expects ${PHRASES}. Review the beat-to-phrase mapping.`);
}

// Held beats: the voiceover is cut in the silence after a phrase and everything after it plays later.
// V2 rule: ~0.5 s (30 frames) at every sentence end; more when a screen needs time to land.
export const PAUSES: Record<number, number> = { 0: 30, 1: 30 };

const shift = (p: number) => Object.entries(PAUSES).reduce((s, [k, v]) => s + (p > Number(k) ? v : 0), 0);
/** Voiceover segments: [trimBefore, trimAfter) in voiceover frames, and where each starts in the section. */
export const VO_SEGMENTS = (() => {
  const cuts = Object.keys(PAUSES)
    .map(Number)
    .sort((a, b) => a - b)
    .map((k) => ({ k, at: Math.round(((vo.phrases[k].end + vo.phrases[k + 1].start) / 2) * FPS) }));
  const out: { from: number; to?: number; start: number }[] = [];
  let from = 0;
  let held = 0;
  for (const c of cuts) {
    out.push({ from, to: c.at, start: VO_DELAY + from + held });
    held += PAUSES[c.k];
    from = c.at;
  }
  out.push({ from, start: VO_DELAY + from + held });
  return out;
})();
/** Frame where phrase `p` starts (or ends), plus an offset. Every beat is written with these. */
const at = (p: number, o = 0) => VO_DELAY + Math.round(vo.phrases[p].start * FPS) + shift(p) + o;
const end = (p: number, o = 0) => VO_DELAY + Math.round(vo.phrases[p].end * FPS) + shift(p) + o;

/** Every title card holds at least 2 s (126 frames) before it starts to leave. */
const TITLE_HOLD = 126;

export const T = {
  duration: end(2, 100), // last word + the section-end hold (~1.7 s incl. the 24-frame seam fade)

  // Title card holds through its own sentence (phrase 0)
  titleIn: 6,
  titleOut: Math.max(end(0, 4), TITLE_HOLD), // through the bumper sentence, and at least 2 s
  bgToLight: end(0, 4),

  // Product rises into its fixed box just before the next sentence; the rail comes once it has settled
  productIn: at(1, -30),
  railIn: at(1, 4),

  // Phrase 1: filter by interests (point 1 ticks on the first word of its line)
  point1: at(1),
  toFilter: at(1, 6),
  clickFilter: at(1, 40),
  filterApplied: at(1, 70),

  // Phrase 2: book a meeting → confirmed (points 2 and 3 tick on their moments)
  point2: at(2),
  toBook: at(2, 4),
  clickBook: at(2, 34),
  point3: at(2, 90),
  confirmed: at(2, 96), // proof moment: the screen shows the meeting booked
};

// Beats that must stay in this order whatever the voiceover timing. Rendering fails loudly if a new take breaks it.
const ORDER: (keyof typeof T)[] = ["titleIn", "titleOut", "productIn", "point1", "railIn", "clickFilter", "filterApplied", "point2", "clickBook", "point3", "confirmed", "duration"];
ORDER.forEach((k, i) => {
  if (i > 0 && T[k] < T[ORDER[i - 1]]) throw new Error(`Example timing: ${k} (${T[k]}) must come after ${ORDER[i - 1]} (${T[ORDER[i - 1]]}).`);
});
