import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";

export type CursorMove = { at: number; dur: number; x: number; y: number };

// Ease in and out, settling with a ~4% overshoot like a real hand.
const handEase = Easing.bezier(0.5, 0, 0.18, 1.08);

/** Position along a quadratic arc; control point offset 15% of the distance. */
export const cursorAt = (frame: number, start: { x: number; y: number }, moves: CursorMove[]) => {
  let p = start;
  for (const m of moves) {
    if (frame < m.at) break;
    const raw = Math.min(1, (frame - m.at) / m.dur);
    if (raw >= 1) {
      p = { x: m.x, y: m.y };
      continue;
    }
    const t = handEase(raw);
    const dx = m.x - p.x;
    const dy = m.y - p.y;
    const dist = Math.hypot(dx, dy) || 1;
    const cx = (p.x + m.x) / 2 + (-dy / dist) * dist * 0.15;
    const cy = (p.y + m.y) / 2 + (dx / dist) * dist * 0.15;
    const u = 1 - t;
    return {
      x: u * u * p.x + 2 * u * t * cx + t * t * m.x,
      y: u * u * p.y + 2 * u * t * cy + t * t * m.y,
    };
  }
  return p;
};

export const Cursor: React.FC<{
  start: { x: number; y: number };
  moves: CursorMove[];
  clicks?: number[];
  /** Frame ranges where the button is held down (drag). */
  holds?: [number, number][];
  showFrom?: number;
  /** Size multiplier, for cursors drawn inside a scaled Window. */
  size?: number;
}> = ({ start, moves, clicks = [], holds = [], showFrom = 0, size = 1 }) => {
  const frame = useCurrentFrame();
  if (frame < showFrom) return null;
  const { x, y } = cursorAt(frame, start, moves);

  let scale = 1;
  for (const c of clicks) {
    const t = (frame - c) / 8;
    if (t >= 0 && t <= 1) scale = Math.min(scale, 1 - 0.15 * Math.sin(Math.PI * t));
  }
  for (const [a, b] of holds) {
    if (frame >= a && frame <= b) {
      scale = Math.min(scale, interpolate(frame, [a, a + 5, b - 5, b], [1, 0.88, 0.88, 1]));
    }
  }
  const ripples = [...clicks, ...holds.map((h) => h[0])].map((c) => {
    const t = (frame - c) / 20;
    if (t < 0 || t > 1) return null;
    return (
      <div
        key={c}
        style={{
          position: "absolute",
          left: -28 * t,
          top: -28 * t,
          width: 56 * t,
          height: 56 * t,
          borderRadius: "50%",
          border: `3px solid ${C.primary}`,
          opacity: 0.55 * (1 - t),
        }}
      />
    );
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 100,
        transform: `scale(${size})`,
        transformOrigin: "0 0",
      }}
    >
      {ripples}
      <svg
        width={34}
        height={40}
        viewBox="0 0 22 26"
        style={{
          position: "absolute",
          left: -3,
          top: -2,
          transform: `scale(${scale})`,
          transformOrigin: "3px 2px",
          filter: "drop-shadow(0 4px 6px rgba(20,18,60,0.35))",
        }}
      >
        <path
          d="M2 1.5 L2 20 L6.8 15.8 L10 23 L13.4 21.5 L10.3 14.6 L16.6 14.6 Z"
          fill="#fff"
          stroke={C.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

// Pace guard (user, 2026-11-24 review 2: "the mouse is moving fast and too many clicks"). A move of d UI px (the
// 1568-wide admin viewport; 1 UI px ≈ 0.79 px on screen) lasts at least 14 + d/28 frames (a hand: short hops
// ~0.35 s, a box-wide sweep ~1 s), never under MIN_MOVE; clicks are at least MIN_CLICK_GAP frames apart.
// Throws at bundle time with every offending move, like the order guards.
export const PACE = { MIN_MOVE: 18, BASE: 14, PER_PX: 1 / 28, MIN_CLICK_GAP: 40, FPS: 60 };
export const minMoveFrames = (d: number) => Math.max(PACE.MIN_MOVE, Math.ceil(PACE.BASE + d * PACE.PER_PX));
export const checkCursorPace = (name: string, start: { x: number; y: number }, moves: CursorMove[], clicks: number[] = []) => {
  const issues: string[] = [];
  let p = start;
  moves.forEach((m, i) => {
    const d = Math.hypot(m.x - p.x, m.y - p.y);
    if (d > 40 && m.dur < minMoveFrames(d)) issues.push(`move ${i} @${m.at}f (${(m.at / PACE.FPS).toFixed(2)}s): ${Math.round(d)}px in ${m.dur}f, needs ${minMoveFrames(d)}f`);
    p = { x: m.x, y: m.y };
  });
  const cs = [...clicks].sort((a, b) => a - b);
  cs.forEach((c, i) => {
    if (i > 0 && c - cs[i - 1] < PACE.MIN_CLICK_GAP) issues.push(`clicks @${cs[i - 1]}f and @${c}f (${(c / PACE.FPS).toFixed(2)}s) only ${c - cs[i - 1]}f apart`);
  });
  if (issues.length) throw new Error(`${name} cursor pace:\n  ${issues.join("\n  ")}`);
};

/** Builds moves from waypoints: each move leaves `rest` frames after the previous arrival (or at `leave`) and
 *  arrives `lead` frames before `arrive` (the click), so every move uses all the time it has. */
export const cursorPath = (stops: { x: number; y: number; arrive: number; leave?: number }[], rest = 20, lead = 4): CursorMove[] => {
  let prev = -Infinity;
  return stops.map((s, i) => {
    const at = s.leave ?? (i === 0 ? s.arrive - 60 : prev + rest);
    const m = { at, dur: Math.max(1, s.arrive - lead - at), x: s.x, y: s.y };
    prev = s.arrive;
    return m;
  });
};
