import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import type { Rect } from "./lines";

// Highlight options for the part of a slide being spoken about (review, 2026-11-25: the dimming spotlight is out).
// None of them dim or cover the slide; each is drawn over the artwork at full strength (`a` = 0..1 is its fade).
export type HLVariant = "outline" | "marker" | "lift" | "brackets" | "bar";
const BLUE = "#3A83C5";
const INDIGO = "#4B3FD8";

export const Highlight: React.FC<{ v: HLVariant; rect: Rect; a?: number; page: number; round?: number }> = ({ v, rect, a = 1, page, round = 22 }) => {
  const [x, y, w, h] = rect;
  const box: React.CSSProperties = { position: "absolute", left: x, top: y, width: w, height: h };
  if (a <= 0) return null;
  if (v === "outline") {
    return <div style={{ ...box, opacity: a, borderRadius: round, border: `4px solid ${BLUE}`, boxShadow: `0 0 0 8px rgba(58,131,197,0.14), 0 10px 30px rgba(58,131,197,0.22)`, boxSizing: "border-box" }} />;
  }
  if (v === "marker") {
    return <div style={{ ...box, opacity: a, borderRadius: round, background: "rgba(255,206,64,0.42)", mixBlendMode: "multiply" }} />;
  }
  if (v === "lift") {
    const s = 1 + 0.05 * a;
    return (
      <div style={{ ...box, borderRadius: round, overflow: "hidden", transform: `scale(${s})`, boxShadow: `0 ${24 * a}px ${50 * a}px rgba(40,30,90,${0.28 * a})`, backgroundImage: `url(${staticFile(`deck/s${String(page).padStart(2, "0")}.png`)})`, backgroundSize: "1920px 1080px", backgroundPosition: `${-x}px ${-y}px`, outline: `3px solid rgba(255,255,255,${a})` }} />
    );
  }
  if (v === "brackets") {
    const L = Math.min(54, w / 3, h / 3);
    const c: React.CSSProperties = { position: "absolute", width: L, height: L, borderColor: INDIGO, borderStyle: "solid", opacity: a };
    return (
      <div style={box}>
        <div style={{ ...c, left: -10, top: -10, borderWidth: "5px 0 0 5px", borderTopLeftRadius: 14 }} />
        <div style={{ ...c, right: -10, top: -10, borderWidth: "5px 5px 0 0", borderTopRightRadius: 14 }} />
        <div style={{ ...c, left: -10, bottom: -10, borderWidth: "0 0 5px 5px", borderBottomLeftRadius: 14 }} />
        <div style={{ ...c, right: -10, bottom: -10, borderWidth: "0 5px 5px 0", borderBottomRightRadius: 14 }} />
      </div>
    );
  }
  // bar: an accent bar on the left edge with a soft indigo wash fading to the right (works for lists and cards alike)
  return (
    <div style={{ ...box, opacity: a }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: round, background: "linear-gradient(90deg, rgba(75,63,216,0.16), rgba(75,63,216,0))" }} />
      <div style={{ position: "absolute", left: -14, top: 6, bottom: 6, width: 8, borderRadius: 4, background: INDIGO }} />
    </div>
  );
};

export const HLTest: React.FC<{ page: number; v: HLVariant | "none"; rect: Rect }> = ({ page, v, rect }) => (
  <AbsoluteFill style={{ background: "#FDF6EB" }}>
    <Img src={staticFile(`deck/s${String(page).padStart(2, "0")}.png`)} style={{ width: 1920, height: 1080 }} />
    {v !== "none" && <Highlight v={v} rect={rect} page={page} />}
  </AbsoluteFill>
);
