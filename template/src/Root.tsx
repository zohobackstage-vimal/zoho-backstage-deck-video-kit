import React from "react";
import { Composition, Series } from "remotion";
import { MASTER_DURATION, SECTIONS } from "./sections";
import { FPS, HEIGHT, WIDTH } from "./theme";
import { IntroStill } from "./sections/intro/IntroStill";
import { HLTest } from "./deck/Highlight";
import { DeckFix } from "./deck/DeckFix";
import { CursorTest } from "./deck/CursorTest";
import { CursorPreview, CURSOR_PREVIEW_FRAMES } from "./deck/CursorPreview";
import { CHAPTERS, chapterBounds, PAGES } from "./deck/plan";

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
    <Composition id="IntroStill" component={IntroStill} durationInFrames={240} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition
      id="Timeline"
      component={() => null}
      defaultProps={{ pages: [] as unknown[], chapters: [] as unknown[] }}
      durationInFrames={1}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      calculateMetadata={async () => ({ props: { pages: PAGES.map((p) => ({ page: p.page, start: p.start, end: p.end, items: p.items.length, its: p.items })), chapters: CHAPTERS.map((c) => ({ id: c.id, ...(({ start, end, duration }) => ({ start, end, duration }))(chapterBounds(c.id)) })) } })}
    />
    <Composition id="HLTest" component={HLTest as React.FC} defaultProps={{ page: 1, v: "none", rect: [0, 0, 10, 10] } as never} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="DeckFix" component={DeckFix as React.FC} defaultProps={{ page: 24 } as never} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="CursorTest" component={CursorTest as React.FC} defaultProps={{ page: 1, tx: 960, ty: 540, grey: [], clear: -1, tick: null } as never} durationInFrames={120} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="CursorPreview" component={CursorPreview} durationInFrames={CURSOR_PREVIEW_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Master" component={Master} durationInFrames={MASTER_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
