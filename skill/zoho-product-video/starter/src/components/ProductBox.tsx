import React from "react";
import { AbsoluteFill } from "remotion";

// V2 framing: the product sits in a FIXED box and the camera never moves during a section.
//  · Browser UI: authored at 2000 × 1094 (the screenshot's own pixel space), shown 1240 px wide, centred at
//    x 702 (the left 70% of the frame). The text rail lives at x ≥ 1392.
//  · Phone UI: shown whole (never cropped), centred at x 720; its rail sits just right of it at x 1060.
export const SCREEN_W = 2000;
export const SCREEN_H = 1094;
export const BROWSER = { w: 1240, cx: 702, cy: 540 };
export const BROWSER_K = BROWSER.w / SCREEN_W;
export const RAIL_LEFT = 1392;
export const PHONE = { cx: 720, cy: 540, h: 960 };
export const PHONE_RAIL_LEFT = 1060;

/** Screen-space point (0..2000, 0..1094) → frame px, for placing callouts beside the box. */
export const toFrame = (x: number, y: number) => ({
  x: BROWSER.cx + (x - SCREEN_W / 2) * BROWSER_K,
  y: BROWSER.cy + (y - SCREEN_H / 2) * BROWSER_K,
});

/** The browser window in its fixed box. `p` 0→1 is the gentle rise-in after the title card. */
export const ProductBox: React.FC<{ p?: number; children: React.ReactNode }> = ({ p = 1, children }) => (
  <AbsoluteFill>
    <div
      style={{
        position: "absolute",
        left: BROWSER.cx - (SCREEN_W * BROWSER_K) / 2,
        top: BROWSER.cy - (SCREEN_H * BROWSER_K) / 2,
        width: SCREEN_W,
        height: SCREEN_H,
        transform: `translateY(${(1 - p) * 60}px) scale(${BROWSER_K * (0.95 + 0.05 * p)})`,
        transformOrigin: "0 0",
        opacity: Math.min(1, p * 1.5),
      }}
    >
      <div style={{ position: "absolute", inset: 0, borderRadius: 26, overflow: "hidden", background: "#fff", boxShadow: "0 40px 90px rgba(30,24,110,0.28), 0 8px 24px rgba(30,24,110,0.16)" }}>
        {children}
      </div>
    </div>
  </AbsoluteFill>
);

/** A phone shown whole. The screen is authored at `w` × `h` (the recording's CSS px, e.g. 390 × 844). */
export const PhoneBox: React.FC<{ p?: number; w?: number; h?: number; children: React.ReactNode }> = ({ p = 1, w = 390, h = 844, children }) => {
  const bezel = 14;
  const k = (PHONE.h - 2 * bezel) / h;
  const outerW = w * k + 2 * bezel;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: PHONE.cx - outerW / 2,
          top: PHONE.cy - PHONE.h / 2,
          width: outerW,
          height: PHONE.h,
          borderRadius: 64,
          background: "#14142B",
          boxShadow: "0 40px 90px rgba(30,24,110,0.30)",
          opacity: Math.min(1, p * 1.5),
          transform: `translateY(${(1 - p) * 60}px)`,
        }}
      >
        <div style={{ position: "absolute", left: bezel, top: bezel, width: w, height: h, transform: `scale(${k})`, transformOrigin: "0 0", borderRadius: 50 / k, overflow: "hidden", background: "#fff" }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
