import React from "react";
import { useCurrentFrame } from "remotion";
import { prog } from "../motion";
import { C, ease, FONT_BRAND } from "../theme";

const ALERT = "#D9534F"; // pain points (the intro hook) get an alert mark instead of a tick

// Headings sit on one line (2026-11-11): one that would run past the frame's right margin is set a little
// smaller, measured in the brand font.
const MARGIN = 56;
const WIDE = 1.14;
const fitSize = (text: string, size: number, room: number) => {
  // A hidden probe in the page; it reads about 12% narrower than the heading as drawn (checked on the
  // render, 2026-11-11), so it is scaled up by WIDE.
  const probe = document.createElement("span");
  Object.assign(probe.style, { position: "absolute", visibility: "hidden", whiteSpace: "nowrap", fontFamily: FONT_BRAND, fontWeight: "700", fontSize: `${size}px`, letterSpacing: "-1px" });
  probe.textContent = text;
  document.body.appendChild(probe);
  const w = probe.getBoundingClientRect().width * WIDE;
  probe.remove();
  return w > room ? Math.floor((size * room) / w) : size;
};

/** V2 text rail (approved 2026-11-10): the section heading, then its points on the right 30%. A point stays
 *  greyed out until `on[i]`, when the voiceover starts on it: it then ticks and stays bold until the next
 *  point starts. The rail fades in at `from` and out at `out`. */
export const Rail: React.FC<{ h1: string; bullets: string[]; on: number[]; from: number; out?: number; mark?: "tick" | "alert"; h1Size?: number; left?: number; fitLeft?: number }> = ({ h1, bullets, on, from, out, mark = "tick", h1Size = 66, left = 1392, fitLeft = left }) => {
  const frame = useCurrentFrame();
  const inP = prog(frame, from, 30, ease.out);
  const outP = out === undefined ? 0 : prog(frame, out, 20, ease.in);
  if (inP <= 0 || outP >= 1) return null;
  const size = fitSize(h1, h1Size, 1920 - MARGIN - fitLeft);
  // Points stay on one line too (2026-11-23, Ticketing: the doc's longer points): the longest one sets a
  // slightly smaller size for all of them; 50 px is the marker and its gap.
  // One bullet size in every section (user, 2026-11-24, review 3: "not in sync with the other rails"): 34 px; a point
  // too long for one line wraps onto two balanced lines instead of shrinking every point.
  const bSize = 34;
  const wraps = bullets.map((b) => fitSize(b, 34, 480 - 50) < 34);
  return (
    <div style={{ position: "absolute", left, top: 0, bottom: 0, width: 480, display: "flex", flexDirection: "column", justifyContent: "center", fontFamily: FONT_BRAND, opacity: inP * (1 - outP), transform: `translateX(${(1 - inP) * 30}px)` }}>
      <div style={{ fontSize: size, lineHeight: 1.06, fontWeight: 700, color: C.headline, letterSpacing: -1, whiteSpace: "nowrap" }}>{h1}</div>
      <div style={{ marginTop: 52, display: "flex", flexDirection: "column", gap: 34 }}>
        {bullets.map((b, i) => {
          const a = prog(frame, on[i], 16, ease.out); // grey → ticked
          const d = a;
          const ring = frame >= on[i] && (i === bullets.length - 1 || frame < on[i + 1]) ? a : 0; // current point
          return (
            <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 20, transform: `translateX(${ring * 4}px)` }}>
              <div
                style={{
                  position: "relative",
                  marginTop: 6,
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  flex: "none",
                  boxSizing: "border-box",
                  background: a > 0 ? "#fff" : "rgba(255,255,255,0.35)",
                  border: `3px solid ${a > 0.5 ? (mark === "alert" ? ALERT : C.accent) : "rgba(106,107,138,0.45)"}`,
                  boxShadow: mark === "alert" ? `0 0 0 ${8 * ring}px rgba(217,83,79,${0.16 * ring})` : `0 0 0 ${8 * ring}px rgba(59,53,224,${0.14 * ring})`,
                }}
              >
                <div style={{ position: "absolute", inset: -3, borderRadius: 15, background: mark === "alert" ? ALERT : C.accent, opacity: d, display: "grid", placeItems: "center", transform: `scale(${0.6 + 0.4 * d})` }}>
                  {mark === "alert" ? (
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path d="M12 6v7.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
                      <circle cx="12" cy="18" r="1.9" fill="#fff" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={22} strokeDashoffset={22 * (1 - d)} />
                    </svg>
                  )}
                </div>
              </div>
              <div style={{ fontSize: bSize, whiteSpace: wraps[i] ? "normal" : "nowrap", textWrap: "balance", maxWidth: 480 - 50, lineHeight: 1.22, color: `rgba(22,21,63,${0.38 + 0.62 * a})`, fontWeight: ring > 0.5 ? 600 : 500, letterSpacing: -0.3 }}>{b}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Stacked variation of the rail: the heading centred above the screen and the points in one row below it,
 *  so the screen gets more of the frame. Same markers and grey-until-spoken behaviour as Rail. */
export const RowRail: React.FC<{ h1: string; bullets: string[]; on: number[]; from: number; headY: number; rowY: number; out?: number }> = ({ h1, bullets, on, from, headY, rowY, out }) => {
  const frame = useCurrentFrame();
  const inP = prog(frame, from, 30, ease.out);
  const outP = out === undefined ? 0 : prog(frame, out, 20, ease.in);
  if (inP <= 0 || outP >= 1) return null;
  const o = inP * (1 - outP);
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: headY, textAlign: "center", fontFamily: FONT_BRAND, fontSize: 56, lineHeight: 1, fontWeight: 700, color: C.headline, letterSpacing: -1, opacity: o, transform: `translateY(${(1 - inP) * -16}px)` }}>{h1}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: rowY, display: "flex", justifyContent: "center", gap: 76, fontFamily: FONT_BRAND, opacity: o, transform: `translateY(${(1 - inP) * 16}px)` }}>
        {bullets.map((b, i) => {
          const a = prog(frame, on[i], 16, ease.out);
          const d = a;
          const ring = frame >= on[i] && (i === bullets.length - 1 || frame < on[i + 1]) ? a : 0;
          return (
            <div key={b} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  position: "relative",
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  flex: "none",
                  boxSizing: "border-box",
                  background: a > 0 ? "#fff" : "rgba(255,255,255,0.35)",
                  border: `3px solid ${a > 0.5 ? C.accent : "rgba(106,107,138,0.45)"}`,
                  boxShadow: `0 0 0 ${8 * ring}px rgba(59,53,224,${0.14 * ring})`,
                }}
              >
                <div style={{ position: "absolute", inset: -3, borderRadius: 14, background: C.accent, opacity: d, display: "grid", placeItems: "center", transform: `scale(${0.6 + 0.4 * d})` }}>
                  <svg width="15" height="15" viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={22} strokeDashoffset={22 * (1 - d)} />
                  </svg>
                </div>
              </div>
              <div style={{ fontSize: 31, lineHeight: 1, whiteSpace: "nowrap", color: `rgba(22,21,63,${0.38 + 0.62 * a})`, fontWeight: ring > 0.5 ? 600 : 500, letterSpacing: -0.3 }}>{b}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};
