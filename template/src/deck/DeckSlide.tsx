import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { prog } from "../motion";
import { ease } from "../theme";

// A deck slide (1920 x 1080 PNG of the PDF page) that fades in over the previous one (calm cross-fade, ~0.5 s),
// stays opaque under the next, and drifts in with a slow push. Everything inside `children` (spotlights, dims)
// rides the same transform, so it stays locked to the artwork. Sub-pixel transforms only.
export const FADE = 30;
export const DeckSlide: React.FC<{ n: number; frame: number; inAt: number; outAt?: number; push?: number; origin?: string; children?: React.ReactNode }> = ({ n, frame, inAt, outAt, push = 0.03, origin = "50% 50%", children }) => {
  if (frame < inAt || (outAt !== undefined && frame >= outAt + FADE)) return null;
  const end = outAt !== undefined ? outAt + FADE : inAt + 600;
  const k = prog(frame, inAt, end - inAt, (t) => t);
  return (
    <AbsoluteFill style={{ opacity: prog(frame, inAt, FADE, ease.inOut) }}>
      <AbsoluteFill style={{ transform: `scale(${1 + push * k})`, transformOrigin: origin }}>
        <Img src={staticFile(`deck/s${String(n).padStart(2, "0")}.png`)} style={{ width: 1920, height: 1080 }} />
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Soft spotlight on the part being spoken: the rest of the slide dims a little. Positions are slide px. */
export const Spot: React.FC<{ frame: number; from: number; to: number; cx: number; cy: number; rx: number; ry: number; dim?: number }> = ({ frame, from, to, cx, cy, rx, ry, dim = 0.2 }) => {
  const a = prog(frame, from - 8, 16, ease.out) * (1 - prog(frame, to, 20, ease.inOut));
  if (a <= 0) return null;
  return <AbsoluteFill style={{ opacity: a, background: `radial-gradient(ellipse ${rx}px ${ry}px at ${cx}px ${cy}px, rgba(20,18,50,0) 62%, rgba(20,18,50,${dim}) 100%)` }} />;
};

/** Greys a point out until it is spoken (rule 4.2), then lifts. `bg` is the slide's own background colour. */
export const Unspoken: React.FC<{ frame: number; at: number; x: number; y: number; w: number; h: number; bg: string; amount?: number }> = ({ frame, at, x, y, w, h, bg, amount = 0.78 }) => {
  const a = amount * (1 - prog(frame, at - 4, 18, ease.out));
  if (a <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, opacity: a, boxShadow: `0 0 26px 20px ${bg}` }} />;
};
