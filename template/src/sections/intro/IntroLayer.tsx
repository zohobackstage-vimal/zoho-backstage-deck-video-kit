import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Centered, Stage } from "../../components/Stage";
import { drift, enter, exit, prog } from "../../motion";
import { ease, FONT_BRAND } from "../../theme";

// Intro in the deck's own design (rule 2026-11-25): the cream page with the leaf strip and diamond corner taken from
// the deck itself (page 11 with its content covered), the Backstage logo, the blue
// rule and a heavy black headline, exactly as pages 10 and 11 are composed.
export const DECK = { cream: "#FDF6EB", blue: "#3A83C5", ink: "#000000" };

export const DeckPlate: React.FC = () => (
  <AbsoluteFill style={{ background: DECK.cream }}>
    <Img src={staticFile("deck/s11.png")} style={{ width: 1920, height: 1080 }} />
    {/* the cover is cut from the page's own blank top band (the PNG's colour profile makes a CSS cream differ), stretched */}
    <div style={{ position: "absolute", left: 360, top: 250, width: 1200, height: 520, overflow: "hidden" }}>
      <div style={{ width: 1200, height: 250, backgroundImage: `url(${staticFile("deck/s11.png")})`, backgroundSize: "1920px 1080px", backgroundPosition: "-360px 0", transform: "scaleY(2.08)", transformOrigin: "0 0" }} />
    </div>
  </AbsoluteFill>
);

export const IntroLayer: React.FC<{ frame: number; inAt: number; outAt: number }> = ({ frame, inAt, outAt }) => {
  const out = exit(frame, outAt);
  const logo = enter(frame, inAt + 4, 40);
  const rule = prog(frame, inAt + 14, 40, ease.out);
  const h1 = enter(frame, inAt + 26, 40);
  const h2 = enter(frame, inAt + 36, 40);
  const line = (t: string, p: number, y: number) => (
    <Centered x={0} y={y} style={{ opacity: Math.min(1, p * 1.5) * (1 - out), transform: `translate(-50%, calc(-50% + ${(1 - p) * 40 - out * 30}px))` }}>
      <div style={{ fontFamily: FONT_BRAND, fontWeight: 800, fontSize: 96, color: DECK.ink, whiteSpace: "nowrap", lineHeight: 1, letterSpacing: -1 }}>{t}</div>
    </Centered>
  );
  return (
    <Stage>
      <Centered x={0} y={-190} style={{ opacity: Math.min(1, logo * 1.5) * (1 - out) }}>
        <Img src={staticFile("brand/backstage-logo-alpha.png")} style={{ width: 410, display: "block", transform: `translateY(${(1 - logo) * 34 + drift(frame, 3, 420)}px)` }} />
      </Centered>
      <Centered x={0} y={-90} style={{ opacity: 1 - out }}>
        <div style={{ width: 840, height: 8, background: DECK.blue, transform: `scaleX(${rule})`, transformOrigin: "50% 50%" }} />
      </Centered>
      {line("Built from", h1, 40)}
      {line("actual experience.", h2, 150)}
    </Stage>
  );
};
