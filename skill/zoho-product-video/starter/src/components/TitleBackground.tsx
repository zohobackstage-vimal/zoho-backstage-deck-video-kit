import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { drift, prog } from "../motion";
import { ease } from "../theme";

/** Deep-indigo stage behind every section title card. `frame` pins the glow (used by SectionOutro). */
export const TitleBackground: React.FC<{ opacity: number; frame?: number }> = ({ opacity, frame: at }) => {
  const current = useCurrentFrame();
  const frame = at ?? current;
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ background: "linear-gradient(135deg, #5D59CC 0%, #4743B8 45%, #2C2A86 100%)" }} />
      <div
        style={{
          position: "absolute",
          left: -260 + drift(frame, 30, 520),
          top: -340 + drift(frame, 20, 460, 80),
          width: 1200,
          height: 1000,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(150,145,255,0.55) 0%, rgba(150,145,255,0) 65%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Seam between sections: the last OUTRO frames fade into the title background exactly as the next
 *  section's first frame shows it (glow pinned at frame 0), so stitched sections flow into each other. */
export const OUTRO = 24;
export const SectionOutro: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const t = prog(frame, durationInFrames - OUTRO, OUTRO, ease.inOut);
  if (t <= 0) return null;
  return <TitleBackground opacity={frame >= durationInFrames - 1 ? 1 : t} frame={0} />;
};
