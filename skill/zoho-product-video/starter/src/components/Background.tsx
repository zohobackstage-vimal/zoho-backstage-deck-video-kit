import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";
import { drift } from "../motion";
import { useV2 } from "./V2Context";

/** Lavender → violet gradient with slow glows. `parallax` shifts it opposite the camera. */
export const Background: React.FC<{ parallax?: { x: number; y: number }; deep?: number }> = ({
  parallax = { x: 0, y: 0 },
  deep = 0,
}) => {
  const frame = useCurrentFrame();
  const v2 = useV2();
  const par = v2 ? v2(frame) : parallax;
  const px = -par.x * 0.15;
  const py = -par.y * 0.15;
  return (
    <AbsoluteFill style={{ background: C.bgLight, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(160deg, ${C.bgLight} 0%, ${C.bgLavender} 45%, ${C.bgViolet} 85%, ${C.bgDeep} 120%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 1100 + px + drift(frame, 40, 600),
          top: 520 + py + drift(frame, 30, 520, 90),
          width: 1300,
          height: 1300,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.bgDeep}aa 0%, ${C.bgDeep}00 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -300 + px * 0.6 + drift(frame, 30, 700, 200),
          top: -380 + py * 0.6 + drift(frame, 24, 560),
          width: 1200,
          height: 1000,
          borderRadius: "50%",
          background: "radial-gradient(circle, #ffffffee 0%, #ffffff00 65%)",
        }}
      />
      <AbsoluteFill style={{ background: C.bgDeep, opacity: deep }} />
    </AbsoluteFill>
  );
};
