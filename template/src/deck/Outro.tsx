import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { prog } from "../motion";
import { ease } from "../theme";

// The shared Zoho Backstage logo outro (public/brand/logo-outro.mp4, identical in every project): the page dips to white,
// then the logo animation plays; it starts and ends on white, so nothing here redraws it.
export const OUTRO_LOGO_FRAMES = 414; // round(6.9069 s x 60 fps)
export const OUTRO_LEAD = 24;
export const OUTRO_FRAMES = OUTRO_LEAD + OUTRO_LOGO_FRAMES;

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#FDF6EB" }}>
      <AbsoluteFill style={{ background: "#fff", opacity: prog(f, 0, OUTRO_LEAD, ease.inOut) }} />
      <Sequence from={OUTRO_LEAD} durationInFrames={OUTRO_LOGO_FRAMES}>
        <OffthreadVideo src={staticFile("brand/logo-outro.mp4")} muted />
      </Sequence>
    </AbsoluteFill>
  );
};
