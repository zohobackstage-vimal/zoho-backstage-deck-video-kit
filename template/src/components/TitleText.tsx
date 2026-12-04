import React from "react";
import { Centered } from "./Stage";
import { drift, enter, exit, prog } from "../motion";
import { ease, FONT_BRAND } from "../theme";

// The section title on every title card: one size, left edge and vertical centre for all sections.
// A title only shrinks when a line would pass the right-hand safe margin.
const PINK = "#F8DDFB";
const SIZE = 132;
const LEFT = 100; // stage px (stage centre = 0, right edge = 960)
const MAX_W = 780; // keeps 80 px clear of the right edge

// Zoho Puvi 4.5 ExtraBold advance widths at 100 px (measured in Chrome with the same font file).
const W100: Record<string, number> = {
  FLOOR: 356, DESIGN: 383, BOOTH: 367, SALES: 317, EXHIBITOR: 576, PROFILE: 444, "PRE-EVENT": 578, MATCHMAKING: 809,
  LEAD: 278, RETRIEVAL: 582, MOBILE: 411, "TRACKING &": 658, ANALYTICS: 580,
};
const sizeFor = (lines: string[]) => {
  const widest = Math.max(...lines.map((l) => (W100[l] ?? l.length * 70) + l.length));
  return Math.min(SIZE, Math.floor((MAX_W / widest) * 100));
};

/** Title lines rising in, plus the outline "ghost" drifting behind. `inAt` = card start, `outAt` = card exit. */
export const TitleText: React.FC<{ lines: string[]; frame: number; inAt: number; outAt: number }> = ({ lines, frame, inAt, outAt }) => {
  const out = exit(frame, outAt);
  const ghost = prog(frame, inAt, 60, ease.out);
  const size = sizeFor(lines);
  const lh = size * 1.02;
  const ghostSize = size * 1.7;
  return (
    <>
      <Centered x={300} y={-10} style={{ opacity: ghost * (1 - out) }}>
        <div style={{ fontFamily: FONT_BRAND, fontSize: ghostSize, fontWeight: 800, lineHeight: 0.98, color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.22)", whiteSpace: "nowrap", transform: `translateX(${(1 - ghost) * 80 + drift(frame, 8, 500)}px)` }}>
          {lines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      </Centered>
      <div style={{ position: "absolute", left: LEFT, top: -(lines.length * lh) / 2, opacity: 1 - out, transform: `translateY(${-out * 40}px)` }}>
        {lines.map((line, i) => {
          const p = enter(frame, inAt + 10 + i * 6, 34);
          return (
            <div key={line} style={{ fontFamily: FONT_BRAND, fontSize: size, fontWeight: 800, lineHeight: `${lh}px`, color: PINK, letterSpacing: 1, whiteSpace: "nowrap", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 60}px)` }}>
              {line}
            </div>
          );
        })}
      </div>
    </>
  );
};
