import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useFontsReady } from "../components/Fonts";
import { cursorPath } from "../components/Cursor";
import { prog } from "../motion";
import { ease } from "../theme";
import { DeckSlide } from "./DeckSlide";
import { DeckCursor } from "./DeckCursor";
import { Media } from "./Chapter";
import { OPEN_IDX, PAGES, PART2 } from "./plan";
import { lineRect, Rect } from "./lines";

// Review preview, 2026-11-25: two main slides with a cursor and click instead of the spotlight. Page 5 (three buttons) and
// page 13 (a list: grey until the cursor clicks it, then ticked). Clicks land on the words that name each item.
const CREAM = "#FDF6EB";
const OFF = { x: 1800, y: 980 };

type Stop = { phrase: string; tip: { x: number; y: number }; grey?: { rect: Rect; tick: [number, number] } };

const Scene: React.FC<{ page: number; stops: Stop[]; local: number; g0: number; len: number }> = ({ page, stops, local, g0, len }) => {
  const pg = PAGES.find((p) => p.page === page)!;
  let from = OPEN_IDX[page];
  const clickG = stops.map((s) => {
    const r = PART2.cue.find(s.phrase, from);
    from = r.last + 1;
    return r.start;
  });
  const clicks = clickG.map((c) => c - g0);
  const moves = cursorPath(stops.map((s, i) => ({ x: s.tip.x, y: s.tip.y, arrive: clicks[i], leave: i === 0 ? Math.max(20, clicks[0] - 30) : Math.max(clicks[i - 1] + 6, clicks[i] - 28) })), 6, 2);
  return (
    <AbsoluteFill>
      <Audio src={staticFile(PART2.file)} trimBefore={g0 - PART2.at} trimAfter={g0 + len - PART2.at} />
      <DeckSlide n={page} frame={local} inAt={0}>
        {pg.items.filter((it) => it.k === "video").map((it, i) => it.k === "video" && <Media key={i} it={it} frame={local + g0} offset={0} />)}
        {stops.map((s, i) => {
          if (!s.grey) return null;
          const lit = prog(local, clicks[i] + 2, 14, ease.out);
          const [x, y, w, h] = s.grey.rect;
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: CREAM, opacity: 0.8 * (1 - lit), boxShadow: `0 0 26px 20px ${CREAM}` }} />
            </React.Fragment>
          );
        })}
      </DeckSlide>
      <DeckCursor start={OFF} moves={moves} clicks={clicks} />
    </AbsoluteFill>
  );
};

const b = (page: number, m: string, n = 1): Rect => {
  const [x, y, w, h] = lineRect(page, m, n);
  return [x - 70, y - 14, w + 110, h + 28];
};
const PAGE5: Stop[] = [
  { phrase: "security", tip: { x: 380, y: 340 } },
  { phrase: "privacy", tip: { x: 990, y: 340 } },
  { phrase: "compliance", tip: { x: 1590, y: 340 } },
];
const tickOf = (page: number, m: string): [number, number] => {
  const [x, y, , h] = lineRect(page, m);
  return [x - 48, y + h / 2];
};
const PAGE13: Stop[] = [
  { phrase: "multilingual", tip: { x: 250, y: lineRect(13, "Multilingual")[1] + 44 }, grey: { rect: b(13, "Multilingual"), tick: tickOf(13, "Multilingual") } },
  { phrase: "registration", tip: { x: 300, y: lineRect(13, "seamless", 2)[1] + 100 }, grey: { rect: b(13, "seamless", 2), tick: tickOf(13, "seamless") } },
  { phrase: "rsvp", tip: { x: 190, y: lineRect(13, "RSVP")[1] + 44 }, grey: { rect: b(13, "RSVP"), tick: tickOf(13, "RSVP") } },
  { phrase: "analytics", tip: { x: 260, y: lineRect(13, "Analytics")[1] + 44 }, grey: { rect: b(13, "Analytics"), tick: tickOf(13, "Analytics") } },
];

const win = (page: number) => {
  const p = PAGES.find((q) => q.page === page)!;
  return { g0: p.start, len: p.end - p.start };
};
const A = win(5), B = win(13);
export const CURSOR_PREVIEW_FRAMES = A.len + B.len;

export const CursorPreview: React.FC = () => {
  useFontsReady();
  return (
    <AbsoluteFill style={{ background: CREAM, textRendering: "geometricPrecision", WebkitFontSmoothing: "antialiased" }}>
      <Sequence from={0} durationInFrames={A.len}><LocalScene page={5} stops={PAGE5} g0={A.g0} len={A.len} /></Sequence>
      <Sequence from={A.len} durationInFrames={B.len}><LocalScene page={13} stops={PAGE13} g0={B.g0} len={B.len} /></Sequence>
    </AbsoluteFill>
  );
};
import { useCurrentFrame } from "remotion";
const LocalScene: React.FC<{ page: number; stops: Stop[]; g0: number; len: number }> = (p) => {
  const local = useCurrentFrame();
  return <Scene {...p} local={local} />;
};
