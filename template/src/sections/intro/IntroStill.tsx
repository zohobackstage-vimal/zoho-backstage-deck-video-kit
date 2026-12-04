import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useFontsReady } from "../../components/Fonts";
import { DeckPlate, IntroLayer } from "./IntroLayer";

export const IntroStill: React.FC = () => {
  useFontsReady();
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ textRendering: "geometricPrecision", WebkitFontSmoothing: "antialiased" }}>
      <DeckPlate />
      <IntroLayer frame={frame} inAt={0} outAt={9999} />
    </AbsoluteFill>
  );
};
