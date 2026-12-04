import { FPS } from "../theme";
import { makeCue } from "./cue";
import { lineRect, lineRectSide, pad, Rect } from "./lines";
import real2 from "./part2.words.json";
import real from "../sections/ch1/words.json";

// The whole video's timeline, built from the voiceover: every page's start, the voice parts, and every cue (spotlights,
// greyed-until-spoken points, media that plays in place) anchored to the narrator's word times. A re-recorded take
// re-times itself; a phrase that is not in the take fails loudly at bundle time.
const LEAD = 30; // the slide is fully in before the voice starts (placeholder pages)
const GAP = 24; // breath after a page's last word before the next slide begins
const HOLD = 360; // silent holds (pages with no narration)
const REAL_DELAY = 50; // the intro card lands before the first word
const CREAM = "#FDF6EB";

export type Item =
  | { k: "ell"; from: number; to: number; cx: number; cy: number; rx: number; ry: number; tip?: [number, number] }
  | { k: "spot"; from: number; to: number; rect: Rect; tip?: [number, number] }
  | { k: "dim"; at: number; rect: Rect }
  | { k: "video"; src: string; rect: Rect; from: number; srcSize?: [number, number]; srcX?: number };
export type Page = { page: number; start: number; end: number; items: Item[] };
export type Part = { file: string; at: number; end: number; trimEnd?: number };

const pages: Page[] = [];
const parts: Part[] = [];

type Ctx = {
  /** next word match, in speech order */ w: (phrase: string) => { start: number; end: number };
  /** end of the page's voice */ voiceEnd: number;
  start: number;
  items: Item[];
  /** spotlight a text line (or block of lines) while its phrase is spoken */
  spot: (phrase: string, rect: Rect, tail?: number, tip?: [number, number]) => void;
  /** grey a text line until its phrase is spoken */
  bullet: (phrase: string | null, page: number, match: string, n?: number) => void;
  /** time-based spot for silent holds, seconds after the page starts */
  at: (sec: number, rect: Rect, len?: number) => void;
  video: (src: string, rect: Rect, from?: number, srcSize?: [number, number], srcX?: number) => void;
};

const mk = (page: number, start: number, find: (p: string, from?: number) => { start: number; end: number; last: number }, voiceEnd: number, items: Item[]): Ctx => {
  let i = 0;
  const w = (phrase: string) => {
    const r = find(phrase, i);
    i = r.last + 1;
    return r;
  };
  return {
    w, voiceEnd, start, items,
    spot: (phrase, rect, tail = 22, tip) => {
      const r = w(phrase);
      items.push({ k: "spot", from: r.start, to: r.end + tail, rect, tip });
    },
    bullet: (phrase, pg, match, n = 1) => {
      const r = lineRect(pg, match, n);
      items.push({ k: "dim", at: phrase === null ? voiceEnd : w(phrase).start, rect: pad(r, 70, 14) });
    },
    at: (sec, rect, len = 70) => items.push({ k: "spot", from: start + Math.round(sec * FPS), to: start + Math.round(sec * FPS) + len, rect }),
    video: (src, rect, from = start, srcSize, srcX) => items.push({ k: "video", src, rect, from, srcSize, srcX }),
  };
};

// ---------------------------------------------------------------- real take: intro, pages 1 to 3
const rc = makeCue(real.words, REAL_DELAY);
const rf = rc.find;
const s1 = rf("but first"), s2 = rf("we deliver an entirely"), s3 = rf("we are a private company");
const realEnd = rc.fr(real.words[real.words.length - 1].e);
parts.push({ file: "vo/part1-real.mp3", at: REAL_DELAY, end: realEnd }); // the word times carry the 50-frame delay, so the audio starts there too
export const INTRO = { start: 0, end: s1.start - 15 };

const wrapReal = (phr: string, from: number) => rf(phr, from);
{
  const it: Item[] = [];
  const ell = (t: { start: number; end: number }, cx: number, cy: number, rx: number, ry: number, tail = 20, tip?: [number, number]) => it.push({ k: "ell", from: t.start, to: t.end + tail, cx, cy, rx, ry, tip });
  ell(rf("30-year-old", s1.idx), 189, 770, 260, 150);
  ell(rf("born in india", s1.idx), 190, 995, 300, 120, 60, [692, 982]); // just above the "Made in India." line
  ell(rf("built for the world", s1.idx), 1376, 995, 330, 120, 20, [1556, 982]);
  ell(rf("130 million users", s1.idx), 1273, 141, 330, 170);
  ell(rf("150 countries", s1.idx), 550, 157, 330, 170);
  ell(rf("18,000 employees", s1.idx), 1650, 424, 300, 170);
  pages.push({ page: 1, start: s1.start - 15, end: s2.start - 15, items: it });
}
{
  const it: Item[] = [];
  const ell = (t: { start: number; end: number }, cx: number, cy: number, rx: number, ry: number) => it.push({ k: "ell", from: t.start, to: t.end + 20, cx, cy, rx, ry });
  const tip = (k: { start: number; end: number }, cx: number, cy: number, rx: number, ry: number, t: [number, number]) => it.push({ k: "ell", from: k.start, to: k.end + 20, cx, cy, rx, ry, tip: t });
  // clicks rest beside each category's heading, clear of the product names
  tip(wrapReal("sales", s2.idx), 270, 340, 330, 120, [175, 272]);
  tip(wrapReal("marketing", s2.idx), 370, 650, 380, 270, [245, 458]);
  tip(wrapReal("finance", s2.idx), 730, 890, 340, 200, [870, 748]);
  tip(wrapReal("hr", s2.idx), 1110, 920, 270, 200, [1150, 758]);
  tip(wrapReal("collaboration", s2.idx), 1630, 720, 380, 290, [1765, 515]);
  pages.push({ page: 2, start: s2.start - 15, end: s3.start - 15, items: it });
}
const p3items: Item[] = [];
{
  const b = (phr: string, match: string, n = 1) => p3items.push({ k: "dim", at: wrapReal(phr, s3.idx).start, rect: pad(lineRect(3, match, n), 70, 14) });
  b("private company", "A private company");
  b("continuous product development", "Committed", 2);
  b("success of our customers", "Dedicated", 2);
}

pages.push({ page: 3, start: s3.start - 15, end: 0, items: p3items });

// ---------------------------------------------------------------- the rest of the take: one recording, pages open on their first words
const P2_AT = realEnd + 24;
const c2 = makeCue(real2.words, P2_AT);
const p2End = c2.fr(real2.words[real2.words.length - 1].e) + 12;
parts.push({ file: "vo/part2-real.mp3", at: P2_AT, end: p2End });

const L = lineRect;
/** Click point just right of a heading (the cursor rests beside the words, never on them). */
const endOf = (page: number, match: string, n = 1): [number, number] => { const [x, y, w] = lineRect(page, match, n); return [x + w + 26, y - 6]; }; // tip at the heading's top: the arrow body falls in the gap above the line below
/** (unused now) a click point beside a panel's "Highlights" heading. Proof pages click just under the customer/event logo instead. */
const hl = (page: number, side: "left" | "right"): [number, number] => { const [x, y, w, h] = lineRectSide(page, "Highlights", side); return [x + w + 24, y + h / 2 + 2]; };
type PageCfg = { page: number; open: string; cues?: (c: Ctx) => void };
const CFG: PageCfg[] = [
  { page: 4, open: "able to make these promises", cues: (c) => c.video("media/stack.mp4", [1220, 0, 700, 1080], c.start + 20, [1920, 1080], 95) },
  { page: 5, open: "vertical integration", cues: (c) => {
    c.spot("security", [190, 235, 370, 520], 22, [495, 335]); // the three buttons (lower right of each, clear of the label)
    c.spot("privacy", [790, 235, 340, 520], 22, [1100, 335]);
    c.spot("compliance", [1390, 235, 340, 520], 22, [1700, 335]);
  } },
  { page: 6, open: "you already know" },
  { page: 7, open: "stress intimately", cues: (c) => {
    c.spot("25", [1080, 265, 700, 125], 22, endOf(7, "25 Member")); // cards reordered to the script (reorder-points.py): team first, then events
    c.spot("750", [1080, 470, 700, 125], 22, endOf(7, "750+"));
    c.spot("100", [1080, 840, 700, 125], 22, endOf(7, "100% in"));
  } },
  { page: 9, open: "always the case", cues: (c) => {
    c.spot("2008", [230, 465, 700, 135], 22, endOf(9, "2008: First"));
    c.spot("20", [230, 650, 700, 150], 22, endOf(9, "20082018"));
    c.spot("12,000", [230, 850, 700, 150], 22, endOf(9, "Today"));
  } },
  { page: 8, open: "event ecosystem spans", cues: (c) => {
    c.spot("field", pad(L(8, "Field marketing", 2), 40, 30), 22, endOf(8, "Field marketing"));
    c.spot("advocacy", pad(L(8, "Advocacy", 2), 40, 30), 22, endOf(8, "Advocacy"));
    c.spot("roadshows", pad(L(8, "Prospect events", 2), 40, 30), 22, endOf(8, "Prospect events"));
    c.spot("internal", pad(L(8, "Internal events", 3), 40, 30), 22, endOf(8, "Internal events"));
  } },
  { page: 10, open: "scale to this level" },
  { page: 11, open: "platform designed" },
  { page: 12, open: "single powerful platform", cues: (c) => {
    c.spot("before", [140, 240, 470, 760], 22, [530, 335]); // the phase buttons
    c.spot("during", [660, 240, 480, 760], 22, [1100, 335]);
    c.spot("after", [1270, 240, 470, 760], 22, [1680, 335]);
  } },
  { page: 13, open: "seamless attendee experience", cues: (c) => {
    c.video("media/site-india.mp4", [660, 55, 748, 420]);
    c.bullet("multilingual", 13, "Multilingual");
    c.bullet("registration", 13, "seamless", 2);
    c.bullet("rsvp", 13, "RSVP");
    c.bullet("analytics", 13, "Analytics");
  } },
  { page: 14, open: "ticketing engine", cues: (c) => {
    c.bullet("commission", 14, "Commission");
    c.bullet("taxenabled", 14, "Tax");
    c.bullet("payment", 14, "Payment");
    c.bullet(null, 14, "Sales Dashboard");
  } },
  { page: 15, open: "event day arrives", cues: (c) => {
    c.video("media/badge-scan.mp4", [1482, 178, 406, 723], c.start + 20);
    c.bullet("touchless", 15, "Touchless");
    c.bullet("ondemand", 15, "On Demand");
    c.bullet("builder", 15, "Badge Builder");
    c.bullet("zones", 15, "Zones");
  } },
  { page: 16, open: "on the ground", cues: (c) => {
    c.spot("attendees access", [1320, 30, 570, 330], 22, [1790, 100]); // the role buttons
    c.spot("organizers run", [1310, 345, 590, 325], 22, [1790, 425]);
    c.spot("exhibitors manage", [1320, 685, 560, 330], 22, [1790, 765]);
  } },
  { page: 17, open: "throughout the event journey", cues: (c) => {
    c.bullet("multichannel", 17, "Promote");
    c.bullet("emails", 17, "Emails");
    c.bullet("announcements", 17, "Announcements");
    c.bullet("whatsapp", 17, "WhatsApp");
  } },
  { page: 18, open: "behind the scenes", cues: (c) => {
    c.bullet("analytics", 18, "Registrations");
    c.bullet("checkin", 18, "Event Attendance");
    c.bullet("sentiment", 18, "Attendee Sentiment");
    c.bullet("mcp", 18, "MCP");
  } },
  { page: 19, open: "for trade shows and sponsorships", cues: (c) => {
    c.video("media/floor-planner.mp4", [667, 698, 587, 330], c.start + 20);
    c.bullet("floor planner", 19, "3D Floor");
    c.bullet("exhibitors", 19, "Exhibitor Management", 1);
    c.bullet("portal", 19, "Exhibitor Portal");
    c.bullet("lead", 19, "Lead Capture");
  } },
  { page: 20, open: "if you run academic", cues: (c) => {
    c.bullet("papers", 20, "Submission");
    c.bullet("peer", 20, "Reviews");
    c.bullet("session", 20, "Sessions");
    c.bullet("certificate", 20, "Certificates");
  } },
  { page: 21, open: "infused backstage", cues: (c) => {
    c.video("media/site-gallery.mp4", [696, 68, 804, 453]);
    c.video("media/phone-filter.mp4", [1590, 122, 276, 596]);
    c.bullet("generate", 21, "Create");
    c.bullet("matchmaking", 21, "Matchmaking");
    c.bullet("face", 21, "Face search");
    c.bullet(null, 21, "MCP");
  } },
  { page: 22, open: "whether your audience", cues: (c) => c.video("media/webcast.mp4", [833, 190, 992, 634], c.start) },
  { page: 23, open: "connects directly into the software", cues: (c) => {
    c.spot("zoho ecosystem", [140, 135, 715, 830], 22, [740, 195]); // the three headings
    c.spot("printer partnerships", [910, 135, 935, 380], 22, [1640, 195]);
    c.spot("hardware rental", [910, 570, 935, 400], 22, [1640, 635]);
  } },
  { page: 24, open: "trusted engine" },
  { page: 25, open: "in india", cues: (c) => {
    c.spot("global", [60, 100, 940, 760], 22, [760, 238]);
    c.spot("b2b", [1010, 100, 880, 760], 22, [1700, 216]);
  } },
  { page: 26, open: "in the middle", cues: (c) => {
    c.spot("expo", [1010, 100, 880, 760], 22, [1716, 304]);
    c.spot("mecsr", [60, 100, 940, 760], 22, [820, 294]);
  } },
  { page: 27, open: "in north america", cues: (c) => c.spot("makeco", [60, 100, 940, 760], 22, [780, 232]) },
  { page: 28, open: "in europe", cues: (c) => {
    c.spot("action", [60, 100, 940, 760], 22, [725, 190]);
    c.spot("trail", [1010, 100, 880, 760], 22, [1715, 230]);
  } },
  { page: 29, open: "and in australia", cues: (c) => {
    c.spot("business", [1010, 100, 880, 760], 22, [1720, 188]);
    c.spot("school", [60, 100, 940, 760], 22, [790, 222]);
  } },
  { page: 30, open: "so why choose", cues: (c) => {
    c.spot("shaped by experience", [85, 215, 1110, 400], 22, endOf(30, "In-house Experience"));
    c.spot("grounded in trust", [1250, 185, 610, 470], 22, endOf(30, "Grounded in Trust"));
    c.spot("jumpstart", [85, 625, 1110, 320], 22, endOf(30, "The Jumpstart"));
  } },
  { page: 31, open: "thank you for your time" },
];

export const PART2 = { cue: c2, at: P2_AT, file: "vo/part2-real.mp3" };
export const OPEN_IDX: Record<number, number> = {};
// pass 1: where each page opens (in the order the narrator reaches them; a missing opener fails the bundle)
let at = 0;
const opens = CFG.map((cfg) => {
  const r = c2.find(cfg.open, at);
  at = r.last + 1;
  OPEN_IDX[cfg.page] = r.idx;
  return { cfg, idx: r.idx, start: r.start - 15 };
});
// page 3 keeps running into the start of this take ("Above all, your privacy ...")
const page3 = pages[pages.length - 1];
page3.end = opens[0].start;
opens.forEach((o, k) => {
  const end = k + 1 < opens.length ? opens[k + 1].start : p2End + 90;
  const items: Item[] = [];
  pages.push({ page: o.cfg.page, start: o.start, end, items });
  if (o.cfg.cues) {
    const lastIdx = k + 1 < opens.length ? opens[k + 1].idx : Infinity;
    const guard = (phrase: string, from?: number) => {
      const r = c2.find(phrase, from);
      if (r.idx >= lastIdx) throw new Error(`cue "${phrase}" of page ${o.cfg.page} is spoken on a later page; check the take against the script.`);
      return r;
    };
    o.cfg.cues(mk(o.cfg.page, o.start, (ph, from) => guard(ph, Math.max(from ?? 0, o.idx)), end - 20, items));
  }
});
// page 3's last bullet (privacy) is spoken at the start of this take
{
  const c = mk(3, page3.start, (ph, from) => c2.find(ph, from), page3.end - 20, page3.items);
  c.bullet("privacy", 3, "Your privacy");
}

export const PAGES = pages;
export const PARTS = parts;
/** Chapters are rendered separately (one composition each) and stitched; they split on page boundaries. */
export const CHAPTERS: { id: string; file: string; from: number; to: number; intro?: boolean }[] = [
  { id: "Ch1", file: "01-zoho", from: 1, to: 5, intro: true },
  { id: "Ch2", file: "02-events", from: 6, to: 12 },
  { id: "Ch3", file: "03-product", from: 13, to: 17 },
  { id: "Ch4", file: "04-modules", from: 18, to: 23 },
  { id: "Ch5", file: "05-proof", from: 24, to: 31 },
];
export const chapterBounds = (id: string) => {
  const ch = CHAPTERS.find((c) => c.id === id)!;
  const ps = pages.filter((p) => p.page >= ch.from && p.page <= ch.to);
  const start = ch.intro ? 0 : ps[0].start;
  const end = ps[ps.length - 1].end;
  return { ch, ps, start, end, duration: end - start };
};
