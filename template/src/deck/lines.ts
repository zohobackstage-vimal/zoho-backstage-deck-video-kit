import lines from "./lines.json";

// Text line boxes of every deck page in slide px (1920 x 1080), read from the PDF with PDFKit. Cues point at the deck's
// own text by a snippet instead of hand-measured coordinates; a snippet that is not found throws at bundle time.
export type Rect = [number, number, number, number]; // x, y, w, h
type L = { t: string; x: number; y: number; w: number; h: number };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Box around the line containing `match` (spaces and punctuation ignored) and the `n - 1` lines after it. */
export const lineRect = (page: number, match: string, n = 1): Rect => {
  const ls = (lines as Record<string, L[]>)[String(page)] ?? [];
  let i = ls.findIndex((l) => norm(l.t) === norm(match)); // an exact line wins ("MCP" is a heading elsewhere on page 18)
  if (i < 0) i = ls.findIndex((l) => norm(l.t).includes(norm(match)));
  if (i < 0) throw new Error(`lineRect: "${match}" not found on page ${page}`);
  const g = ls.slice(i, i + n);
  const x0 = Math.min(...g.map((l) => l.x)), y0 = Math.min(...g.map((l) => l.y));
  const x1 = Math.max(...g.map((l) => l.x + l.w)), y1 = Math.max(...g.map((l) => l.y + l.h));
  return [x0, y0, x1 - x0, y1 - y0];
};
export const pad = (r: Rect, px: number, py = px): Rect => [r[0] - px, r[1] - py, r[2] + 2 * px, r[3] + 2 * py];

/** The `match` line in the left or right half of a two-panel page (e.g. the "Highlights" heading of each panel). */
export const lineRectSide = (page: number, match: string, side: "left" | "right"): Rect => {
  const ls = ((lines as Record<string, L[]>)[String(page)] ?? []).filter((l) => norm(l.t).includes(norm(match)));
  if (!ls.length) throw new Error(`lineRectSide: "${match}" not found on page ${page}`);
  const l = ls.reduce((a, b) => ((side === "left") === (b.x < a.x) ? b : a));
  return [l.x, l.y, l.w, l.h];
};
