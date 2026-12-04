import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ease } from "../theme";

/** Count-up over ~1 s (60 frames), ease-out. Never jumps to the final value in one frame. */
export const countValue = (frame: number, from: number, to: number, start: number, dur = 60) =>
  Math.round(
    interpolate(frame, [start, start + dur], [from, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ease.out,
    }),
  );

export const Counter: React.FC<{
  from?: number;
  to: number;
  start: number;
  dur?: number;
  format?: (n: number) => string;
  style?: React.CSSProperties;
}> = ({ from = 0, to, start, dur = 60, format = (n) => n.toLocaleString("en-US"), style }) => {
  const frame = useCurrentFrame();
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {format(countValue(frame, from, to, start, dur))}
    </span>
  );
};
