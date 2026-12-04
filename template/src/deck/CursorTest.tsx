import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Cursor, cursorPath } from "../components/Cursor";
import { prog } from "../motion";
import { ease } from "../theme";
import type { Rect } from "./lines";

// Reference frames for "a cursor and a click instead of the spotlight": the cursor travels to the thing being spoken about
// and clicks; on a list the click ticks the point (grey until spoken, then ticked). Frame 30 = approaching, 66 = the click,
// 100 = resting after it.
const CREAM = "#FDF6EB";
const CLICK = 64;

export const CursorTest: React.FC<{ page: number; tx: number; ty: number; grey: Rect[]; clear: number; tick: [number, number] | null }> = ({ page, tx, ty, grey, clear, tick }) => {
  const f = useCurrentFrame();
  const start = { x: tx + 520, y: ty + 330 };
  const moves = cursorPath([{ x: tx, y: ty, arrive: CLICK }], 20, 4);
  const lit = f >= CLICK + 2 ? prog(f, CLICK + 2, 14, ease.out) : 0;
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      <Img src={staticFile(`deck/s${String(page).padStart(2, "0")}.png`)} style={{ width: 1920, height: 1080 }} />
      {grey.map(([x, y, w, h], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, background: CREAM, boxShadow: `0 0 26px 20px ${CREAM}`, opacity: 0.8 * (i === clear ? 1 - lit : 1) }} />
      ))}
      {tick && lit > 0 && (
        <div style={{ position: "absolute", left: tick[0] - 20, top: tick[1] - 20, width: 40, height: 40, borderRadius: 20, background: "#1FB46E", opacity: lit, transform: `scale(${0.6 + 0.4 * lit})`, display: "grid", placeItems: "center", boxShadow: "0 4px 10px rgba(20,120,70,0.35)" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
      )}
      <Cursor start={start} moves={moves} clicks={[CLICK]} size={1.7} />
    </AbsoluteFill>
  );
};
