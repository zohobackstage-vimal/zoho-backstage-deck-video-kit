import React from "react";
import { Composition, Series } from "remotion";
import { MASTER_DURATION, SECTIONS } from "./sections";
import { FPS, HEIGHT, WIDTH } from "./theme";

const Master: React.FC = () => (
  <Series>
    {SECTIONS.map((s) => (
      <Series.Sequence key={s.id} durationInFrames={s.durationInFrames}>
        <s.component />
      </Series.Sequence>
    ))}
  </Series>
);

export const Root: React.FC = () => (
  <>
    {SECTIONS.map((s) => (
      <Composition key={s.id} id={s.id} component={s.component} durationInFrames={s.durationInFrames} fps={FPS} width={WIDTH} height={HEIGHT} />
    ))}
    <Composition id="Master" component={Master} durationInFrames={MASTER_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
