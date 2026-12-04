import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Background } from "../../components/Background";
import { checkCursorPace, Cursor, CursorMove, cursorPath } from "../../components/Cursor";
import { useFontsReady } from "../../components/Fonts";
import { ProductBox, RAIL_LEFT } from "../../components/ProductBox";
import { Rail } from "../../components/Rail";
import { Stage } from "../../components/Stage";
import { AddOn, Pop } from "../../components/TitleArt";
import { CornerLogo } from "../../components/CornerLogo";
import { SectionOutro, TitleBackground } from "../../components/TitleBackground";
import { TitleText } from "../../components/TitleText";
import { enter, press, prog } from "../../motion";
import { C, ease } from "../../theme";
import { ExampleScreen, TARGETS } from "./Screen";
import { HERO, HERO_ADDON_Y, TITLE_COLORS, TitleFrame, TitleHead, TitlePill, TitleRow, TitleText9, useTitleBuild } from "../../components/TitleFrame";
import { T, VO_SEGMENTS } from "./timing";

// One V2 section, end to end: title card over its bumper sentence → product rises into its fixed box →
// rail with grey-until-spoken points → in-place state changes on cue → the product shows the result → seam fade.
// One waypoint per click; checkCursorPace throws at bundle time if a move is too fast (rule 2026-11-24).
const CURSOR_START = { x: 1600, y: 420 };
const CURSOR: CursorMove[] = cursorPath([
  { ...TARGETS.filter, arrive: T.clickFilter, leave: T.productIn + 20 },
  { ...TARGETS.book, arrive: T.clickBook },
]);
checkCursorPace("Example", CURSOR_START, CURSOR, [T.clickFilter, T.clickBook]);

/** Title-card art: a framed slice of the real screen, built from TitleFrame parts (rule 2026-11-24). */
const TitleMeetings: React.FC = () => {
  const b = useTitleBuild(T.titleIn);
  const top = 34 + 44;
  const rows = [["Ryan Cooper", "Northwind Retail", "Requested"], ["Grace Sullivan", "Lumen Labs", "Suggested"], ["Ethan Ross", "Brightpath", "Suggested"]];
  return (
    <TitleFrame event="Zylker Summit 2027" title="Meetings" count="12" action="Request Meeting">
      <TitleHead y={top} cols={[["Attendee", 14], ["Company", 190], ["Status", 360]]} />
      {rows.map(([n, c, st], i) => (
        <TitleRow key={n} y={top + 24 + i * 46} h={46} p={b(i)} hot={i === 0}>
          <TitleText9 x={14} y={16} b s={10.5}>{n}</TitleText9>
          <TitleText9 x={190} y={17} c={TITLE_COLORS.SOFT}>{c}</TitleText9>
          <div style={{ position: "absolute", left: 360, top: 15 }}><TitlePill text={st} bg={i === 0 ? TITLE_COLORS.GREEN : "#6B7280"} /></div>
        </TitleRow>
      ))}
    </TitleFrame>
  );
};

export const ExampleSection: React.FC = () => {
  useFontsReady();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: C.bgLight, textRendering: "geometricPrecision", WebkitFontSmoothing: "antialiased" }}>
      {VO_SEGMENTS.map((seg) => (
        <Sequence key={seg.from} from={seg.start}>
          <Audio src={staticFile("vo/example.mp3")} trimBefore={seg.from || undefined} trimAfter={seg.to} />
        </Sequence>
      ))}
      <Background />
      <TitleBackground opacity={1 - prog(frame, T.bgToLight, 36)} />

      {/* Title card: the art on the left, its one add-on just below it (never over UI or the title), arriving
          with it at 0.6 scale; the UPPERCASE title on the right (2026-11-23) */}
      {frame < T.titleOut + 30 && (
        <Stage>
          <Pop at={T.titleIn} outAt={T.titleOut} x={HERO.x} y={HERO.y}><TitleMeetings /></Pop>
          <AddOn at={T.titleIn} outAt={T.titleOut} label="Meeting booked" figure="Mar 11 · 10:30" x={HERO.x + 100} y={HERO_ADDON_Y} />
          <TitleText lines={["PRE-EVENT", "MATCHMAKING"]} frame={frame} inAt={T.titleIn} outAt={T.titleOut} />
        </Stage>
      )}

      {/* The product, locked in its box: every state change plays in place */}
      {frame >= T.productIn && (
        <ProductBox p={enter(frame, T.productIn, 40)}>
          <ExampleScreen filtered={prog(frame, T.filterApplied, 24, ease.inOut)} filterPress={press(frame, T.clickFilter)} bookPress={press(frame, T.clickBook)} booked={frame >= T.confirmed} />
          <Cursor start={CURSOR_START} moves={CURSOR} clicks={[T.clickFilter, T.clickBook]} showFrom={T.productIn + 20} size={2.2} />
        </ProductBox>
      )}

      {/* Text rail: H1 + 3 points, each ticks on the first word of its line */}
      <Rail h1="Pre-event matchmaking" bullets={["Interest-based matching", "1-on-1 meeting requests", "Pre-event calendar sync"]} on={[T.point1, T.point2, T.point3]} from={T.railIn} out={T.duration - 24} left={RAIL_LEFT} />

      {/* No callout card at the section end (rule 2026-11-24): the booked state in the screen is the proof. */}

      <CornerLogo bgToLight={T.bgToLight} />
      <SectionOutro durationInFrames={T.duration} />
    </AbsoluteFill>
  );
};
