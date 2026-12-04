import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Origin at the canvas center. Children are positioned with stage coordinates
 * (x right, y down, 0,0 = center), so scenes re-render cleanly in other aspect ratios.
 */
export const Stage: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <AbsoluteFill style={{ overflow: "hidden", ...style }}>
    <div style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0 }}>
      {children}
    </div>
  </AbsoluteFill>
);

/** Absolutely placed box whose top-left is (x, y) in stage coordinates. */
export const At: React.FC<{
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

/** Box centered on (x, y) in stage coordinates. */
export const Centered: React.FC<{
  x: number;
  y: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, style, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translate(-50%, -50%)",
      ...style,
    }}
  >
    {children}
  </div>
);
