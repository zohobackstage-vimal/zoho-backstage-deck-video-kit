import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { cursorAt, CursorMove } from "../components/Cursor";

// The cursor for deck slides: the feature videos' arrow, larger for a full-frame slide, with a bolder click (a filled
// pulse and two rings) so the click reads at video size.
const INDIGO = "#4B3FD8";
export const DeckCursor: React.FC<{ start: { x: number; y: number }; moves: CursorMove[]; clicks: number[]; size?: number }> = ({ start, moves, clicks, size = 1.5 }) => {
  const f = useCurrentFrame();
  const { x, y } = cursorAt(f, start, moves);
  let press = 1;
  for (const c of clicks) {
    const t = (f - c) / 10;
    if (t >= 0 && t <= 1) press = Math.min(press, 1 - 0.18 * Math.sin(Math.PI * t));
  }
  const rings = clicks.map((c) => {
    const t = (f - c) / 28;
    if (t < 0 || t > 1) return null;
    const e = 1 - Math.pow(1 - t, 3);
    return (
      <React.Fragment key={c}>
        <div style={{ position: "absolute", left: -15 * e, top: -15 * e, width: 30 * e, height: 30 * e, borderRadius: "50%", border: `2px solid ${INDIGO}`, background: `${INDIGO}18`, opacity: 0.55 * (1 - t) * interpolate(t, [0, 0.1], [0, 1], { extrapolateRight: "clamp" }) }} />
      </React.Fragment>
    );
  });
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 100, transform: `scale(${size})`, transformOrigin: "0 0" }}>
      {rings}
      <svg width={34} height={40} viewBox="0 0 22 26" style={{ position: "absolute", left: -3, top: -2, transform: `scale(${press})`, transformOrigin: "3px 2px", filter: "drop-shadow(0 4px 6px rgba(20,18,60,0.35))" }}>
        <path d="M2 1.5 L2 20 L6.8 15.8 L10 23 L13.4 21.5 L10.3 14.6 L16.6 14.6 Z" fill="#fff" stroke="#1C1B3A" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
