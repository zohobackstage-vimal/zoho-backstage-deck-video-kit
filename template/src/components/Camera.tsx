import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { prog, lerp } from "../motion";
import { useV2 } from "./V2Context";

/** Camera looks at stage point (x, y) with zoom s. */
export type Shot = { s: number; x: number; y: number };
export type CamMove = Shot & { at: number; dur: number };

/** Calm pacing: no camera move is shorter than this (frames). Shorter moves are stretched around their
 *  midpoint so they still land on their beat. Cuts (dur ≤ 2) are left as cuts. Set to 0 to turn it off. */
export const MIN_MOVE = 60;
const paced = (m: CamMove) => {
  if (m.dur <= 2 || m.dur >= MIN_MOVE) return m;
  return { ...m, at: m.at - Math.round((MIN_MOVE - m.dur) / 2), dur: MIN_MOVE };
};

/** Stage-space box (x0, y0 top-left; x1, y1 bottom-right). */
export type Box = { x0: number; y0: number; x1: number; y1: number };

/** Limits each shot so `box` stays wholly inside the 1920 × 1080 frame with `margin` px to spare: the zoom
 *  is capped to what fits, then the look-at point is pulled back until no edge of the box is cut. */
export const keepInFrame = (moves: CamMove[], box: Box, margin = 28): CamMove[] =>
  moves.map((m) => {
    const s = Math.min(m.s, (1920 - 2 * margin) / (box.x1 - box.x0), (1080 - 2 * margin) / (box.y1 - box.y0));
    const fit = (c: number, a: number, b: number, half: number) => Math.min(Math.max(c, b - (half - margin) / s), a + (half - margin) / s);
    return { ...m, s, x: fit(m.x, box.x0, box.x1, 960), y: fit(m.y, box.y0, box.y1, 540) };
  });

export const cameraAt =(frame: number, start: Shot, moves: CamMove[]): Shot => {
  let cur = start;
  let prevAt = -Infinity;
  for (const raw of moves) {
    const p = paced(raw);
    const m = { ...p, at: Math.max(p.at, prevAt + 1) }; // never start before the previous move
    prevAt = m.at;
    if (frame < m.at) break;
    const t = prog(frame, m.at, m.dur); // easy ease on every move
    cur = { s: lerp(cur.s, m.s, t), x: lerp(cur.x, m.x, t), y: lerp(cur.y, m.y, t) };
  }
  return cur;
};

/** One camera container per scene. Always carries a micro-push so the shot never fully stops. */
export const Camera: React.FC<{
  start?: Shot;
  moves?: CamMove[];
  push?: number;
  children: React.ReactNode;
}> = ({ start = { s: 1, x: 0, y: 0 }, moves = [], push = 0.015, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const v2 = useV2();
  const cam = v2 ? v2(frame) : cameraAt(frame, start, moves);
  const s = cam.s * (v2 ? 1 : 1 + push * (frame / durationInFrames));
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${s}) translate(${-cam.x}px, ${-cam.y}px)`,
        transformOrigin: "50% 50%",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
