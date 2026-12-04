import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, Video } from "remotion";
import { DeckSlide, FADE, Spot } from "./DeckSlide";
import { useFontsReady } from "../components/Fonts";
import { prog } from "../motion";
import { ease } from "../theme";
import { DeckPlate, IntroLayer } from "../sections/intro/IntroLayer";
import { chapterBounds, INTRO, Item, PARTS } from "./plan";
import { cursorPath } from "../components/Cursor";
import { DeckCursor } from "./DeckCursor";

const CREAM = "#FDF6EB";
const DIM = "rgba(20,18,50,0.30)";

/** Rectangular spotlight with a feathered edge: everything outside the box dims while its phrase is spoken. */
const SpotRect: React.FC<{ frame: number; from: number; to: number; rect: [number, number, number, number] }> = ({ frame, from, to, rect }) => {
  const a = prog(frame, from - 8, 16, ease.out) * (1 - prog(frame, to, 20, ease.inOut));
  if (a <= 0) return null;
  const [x, y, w, h] = rect;
  return (
    <AbsoluteFill style={{ opacity: a, filter: "blur(10px)" }}>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, boxShadow: `0 0 0 3000px ${DIM}` }} />
    </AbsoluteFill>
  );
};

/** A point greyed out until it is spoken. */
const Dim: React.FC<{ frame: number; at: number; rect: [number, number, number, number] }> = ({ frame, at, rect }) => {
  const a = 0.8 * (1 - prog(frame, at - 4, 18, ease.out));
  if (a <= 0) return null;
  const [x, y, w, h] = rect;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: CREAM, opacity: a, boxShadow: `0 0 16px 8px ${CREAM}` }} />;
};

export const Media: React.FC<{ it: Extract<Item, { k: "video" }>; frame: number; offset: number }> = ({ it, frame, offset }) => {
  const [x, y, w, h] = it.rect;
  const local = frame - (it.from - offset);
  if (local < 0) return null;
  const sw = it.srcSize?.[0];
  const key = it.src.includes("webcast"); // the gif's transparent corners decode as black: key pure black back to transparent
  return (
    <>
      {key && <div style={{ position: "absolute", left: x - 20, top: y - 25, width: w + 60, height: h + 70, background: "#fff", opacity: prog(local, 0, 8) }} />}
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", opacity: prog(local, 0, 20), filter: key ? "url(#keyblack)" : undefined }}>
      {key && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id="keyblack" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  30 30 30 0 -0.5" />
          </filter>
        </svg>
      )}
      <Video
        src={staticFile(it.src)}
        muted
        loop
        style={sw ? { position: "absolute", left: -(it.srcX ?? 0), top: 0, width: sw, height: it.srcSize![1] } : { width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
    </>
  );
};

/** Where the cursor clicks for an item, in slide px, and when (global frame). Text lines: just under the line. Blocks: inside. */
const clickOf = (it: Item): { at: number; x: number; y: number } | null => {
  if (it.k !== "dim" && it.k !== "video" && it.tip) return { at: it.from, x: it.tip[0], y: it.tip[1] };
  if (it.k === "ell") return { at: it.from, x: it.cx + it.rx * 0.2, y: it.cy + it.ry * 0.5 };
  if (it.k === "spot") { const [x, y, w, h] = it.rect; return { at: it.from, x: x + w * 0.88, y: y + Math.min(h * 0.62, 260) }; }
  if (it.k === "dim") { const [x, y, w, h] = it.rect; return { at: it.at, x: x + w - 70 + 24, y: y + h - 32 + 2 }; } // right of the last line, never on the words
  return null;
};

/** One page's cursor: waits on each item until its sentence ends, then a quick move lands the click on the next item's word. */
const PageCursor: React.FC<{ items: Item[]; off: number }> = ({ items, off }) => {
  const cl = items.map(clickOf).filter((c): c is NonNullable<typeof c> => !!c).sort((a, b) => a.at - b.at).map((c) => ({ ...c, at: c.at - off }));
  if (!cl.length) return null;
  const moves = cursorPath(cl.map((c, i) => ({ x: c.x, y: c.y, arrive: c.at, leave: i === 0 ? c.at - 34 : Math.max(cl[i - 1].at + 6, c.at - 28) })), 6, 2);
  return <DeckCursor start={{ x: 1800, y: 980 }} moves={moves} clicks={cl.map((c) => c.at)} />;
};

export const makeChapter = (id: string): React.FC => () => {
  useFontsReady();
  const frame = useCurrentFrame();
  const { ch, ps, start, duration } = chapterBounds(id);
  const off = start; // chapter frame 0 = global frame `start`
  const g = frame + off;
  return (
    <AbsoluteFill style={{ background: CREAM, textRendering: "geometricPrecision", WebkitFontSmoothing: "antialiased" }}>
      {PARTS.filter((p) => p.at < start + duration && p.end > start).map((p) => (
        <Sequence key={p.file} from={p.at - off}>
          <Audio src={staticFile(p.file)} />
        </Sequence>
      ))}
      {ch.intro && frame < ps[0].start + FADE + 2 && <DeckPlate />}
      {ch.intro && frame < INTRO.end + 2 && <IntroLayer frame={frame} inAt={0} outAt={INTRO.end - 27} />}
      {ps.map((p, k) => {
        const next = ps[k + 1];
        const inAt = ch.intro && k === 0 ? p.start : p.start - off;
        return (
          <DeckSlide key={p.page} n={p.page} frame={frame} inAt={Math.max(0, inAt)} outAt={next ? next.start - off : undefined}>
            {p.items.map((it, i) => {
              if (it.k === "ell" || it.k === "spot") return null; // highlights are now cursor clicks (PageCursor)
              if (it.k === "dim") return <Dim key={i} frame={g} at={it.at} rect={it.rect} />;
              return <Media key={i} it={it} frame={g} offset={0} />;
            })}
            <PageCursor items={p.items} off={off} />
          </DeckSlide>
        );
      })}
      {/* chapter seam: a short dip through the cream page */}
      <AbsoluteFill style={{ background: CREAM, opacity: prog(frame, duration - 24, 24, ease.inOut), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
