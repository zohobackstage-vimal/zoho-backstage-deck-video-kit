import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { prog } from "../motion";
import { OUTRO } from "./TitleBackground";

// The product logo in the top-right corner (swap the two files in public/brand for your product's logo), as in the Expo video (V2, 2026-11-12; added here 2026-11-22).
// Per section, since sections render separately: it turns white while the purple title background shows (until
// `bgToLight`, and in the section-end seam), and steps aside over `hide` [from, to) frames.
const FADE = 20;
const LOGO_W = 195;

export const CornerLogo: React.FC<{ bgToLight?: number | null; hide?: [number, number][] }> = ({ bgToLight = null, hide = [] }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const away = Math.max(0, ...hide.map(([a, b]) => prog(f, a - FADE, FADE) * (1 - prog(f, b, FADE))));
  if (away >= 1) return null;
  const white = Math.max(bgToLight === null ? 0 : 1 - prog(f, bgToLight, 36), prog(f, durationInFrames - OUTRO, OUTRO));
  return (
    <div style={{ position: "absolute", right: 48, top: 44, opacity: 1 - away, zIndex: 50 }}>
      <Img src={staticFile("brand/backstage-logo-alpha.png")} style={{ width: LOGO_W, display: "block", opacity: 1 - white }} />
      <Img src={staticFile("brand/backstage-logo-white.png")} style={{ position: "absolute", left: 0, top: 0, width: LOGO_W, display: "block", opacity: white }} />
    </div>
  );
};
