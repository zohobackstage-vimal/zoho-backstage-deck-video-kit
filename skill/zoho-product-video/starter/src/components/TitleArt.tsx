import React from "react";
import { useCurrentFrame } from "remotion";
import { drift, enter, exit } from "../motion";
import { TintCard } from "./MoodUI";

// Title-card artwork helpers (stage coordinates: centre = 0). Each piece pops in at `at`, drifts a
// little while the card holds, and leaves with the title at `outAt`. The drift snaps to whole pixels
// (2026-11-22): sub-pixel steps made small UI text in the art shimmer.
export const Pop: React.FC<{ at: number; outAt: number; x: number; y: number; r?: number; from?: [number, number]; children: React.ReactNode }> = ({ at, outAt, x, y, r = 0, from = [0, 40], children }) => {
  const frame = useCurrentFrame();
  const p = enter(frame, at, 28);
  const out = exit(frame, outAt);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: Math.min(1, p * 1.6) * (1 - out),
        transform: `translate(${(1 - p) * from[0]}px, ${(1 - p) * from[1] + Math.round(drift(frame, 4, 320, at)) - out * 30}px) rotate(${r}deg) scale(${0.92 + 0.08 * p})`,
        transformOrigin: "50% 50%",
      }}
    >
      {children}
    </div>
  );
};

/** The title card's one add-on (2026-11-22, replacing the corner tag): a tinted callout arriving with the art.
 *  It sits just below the art, never over the UI, at 0.6 scale (user, 2026-11-23). */
export const AddOn: React.FC<{ at: number; outAt: number; label: string; figure: string; mark?: string; x?: number; y?: number; scale?: number }> = ({ at, outAt, label, figure, mark = "check", x = -700, y = 100, scale = 0.6 }) => (
  <Pop at={at} outAt={outAt} x={x} y={y}>
    <TintCard tone="lavender" mark={mark} label={label} figure={figure} scale={scale} style={{ boxShadow: "0 24px 60px rgba(20,16,90,0.30)" }} />
  </Pop>
);
