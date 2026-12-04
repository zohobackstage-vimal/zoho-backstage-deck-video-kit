import React from "react";

// Product screens are authored in the screenshots' own pixel space (2000 × 1094),
// then scaled by one uniform factor and centered on the 1920 canvas.
export const SW = 2000;
export const SH = 1094;
export const WS = 0.78;

/** Screen-space point → stage coordinates (for camera targets). */
export const toStage = (x: number, y: number) => ({ x: (x - SW / 2) * WS, y: (y - SH / 2) * WS });

export const Window: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      left: (-SW * WS) / 2,
      top: (-SH * WS) / 2,
      width: SW,
      height: SH,
      transform: `scale(${WS})`,
      transformOrigin: "0 0",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 26,
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 40px 90px rgba(30,24,110,0.28), 0 8px 24px rgba(30,24,110,0.16)",
      }}
    >
      {children}
    </div>
  </div>
);

/** Screen-space absolute box. */
export const Abs: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
    {children}
  </div>
);
