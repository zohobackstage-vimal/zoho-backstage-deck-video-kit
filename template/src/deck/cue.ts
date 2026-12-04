import { FPS } from "../theme";

// Word-synced cues: every beat is anchored to the words the narrator says (whisper word times), so a re-recorded
// take re-times itself. A phrase that is not found throws at bundle time, so a bad take fails loudly.
type W = { w: string; s: number; e: number };
const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");

export const makeCue = (words: W[], delay: number) => {
  const ws = words.map((x) => ({ ...x, n: norm(x.w) }));
  const fr = (sec: number) => Math.round(sec * FPS) + delay;
  /** First occurrence of the phrase at or after word index `from`. Returns frames and the word index range. */
  const find = (phrase: string, from = 0) => {
    const toks = phrase.split(/\s+/).map(norm).filter(Boolean);
    for (let i = from; i + toks.length <= ws.length; i++) {
      if (toks.every((t, k) => ws[i + k].n === t)) {
        return { start: fr(ws[i].s), end: fr(ws[i + toks.length - 1].e), idx: i, last: i + toks.length - 1 };
      }
    }
    throw new Error(`cue: "${phrase}" not found after word ${from}. Check the take against the script.`);
  };
  return { find, fr };
};
