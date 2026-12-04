import React from "react";
import { FONT_BRAND } from "../theme";
import { useV2Look } from "./V2Context";

// Callout language from the user's references (mood board + "paid you" card + sticker):
//  · TintCard: a soft tinted, very rounded card; a solid dark disc with a white mark; a small label over
//    a heavy figure, all in the dark shade of the tint.
//  · Sticker: a dark navy pill, slightly rotated, uppercase heavy white text.
//  · Mood surfaces: flat white cards with a hairline border and a low, soft shadow (mood board).
export const MOOD = { ink: "#16153F", soft: "#6B6A8E", tile: "#ECEBFF", icon: "#4B3FD8", line: "#E4E2F3", label: "#8A89A8", navy: "#211D55" };
export const SOFT_SHADOW = "0 10px 28px rgba(40,34,120,0.10), 0 1px 2px rgba(40,34,120,0.06)";

const TONES = {
  green: { bg: "#DDEFE0", ink: "#1E4D2B", disc: "#1E4D2B" },
  lavender: { bg: "#E6E3FF", ink: "#231D73", disc: "#2B2390" },
  amber: { bg: "#FBEBCB", ink: "#6B4306", disc: "#6B4306" },
} as const;
export type Tone = keyof typeof TONES;

const MARKS: Record<string, React.ReactNode> = {
  check: <path d="M6 12.5l4 4L18 8" />,
  scan: <><path d="M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4" /><rect x="10" y="10" width="4" height="4" rx="0.5" /></>,
  sync: <path d="M5 12a7 7 0 0112-4.9L19 9M19 4v5h-5M19 12a7 7 0 01-12 4.9L5 15M5 20v-5h5" />,
  chart: <path d="M6 18V11M10 18V7M14 18v-5M18 18V9" />,
  doc: <><path d="M7 3.5h7l4 4V20a.5.5 0 01-.5.5h-10A.5.5 0 017 20z" /><path d="M14 3.5V8h4M10 12.5h5M10 16h5" /></>,
  user: <><circle cx="10" cy="8.5" r="3.5" /><path d="M3.5 19.5a6.5 6.5 0 0113 0M18.5 8v6M15.5 11h6" /></>,
  chat: <path d="M5 5.5h14a1.5 1.5 0 011.5 1.5v8.5A1.5 1.5 0 0119 17h-8l-4.5 3.5V17H5a1.5 1.5 0 01-1.5-1.5V7A1.5 1.5 0 015 5.5z" />,
  repeat: <path d="M4.5 11V9.5a3 3 0 013-3h11M15.5 3.5l3 3-3 3M19.5 13v1.5a3 3 0 01-3 3h-11M8.5 20.5l-3-3 3-3" />,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" /><path d="M4 7l8 6 8-6" /></>,
  plug: <path d="M9 3.5v4M15 3.5v4M6.5 7.5h11v3a5.5 5.5 0 01-11 0zM12 16v4.5" />,
  live: <><circle cx="12" cy="12" r="3" /><path d="M7.5 7.5a6.4 6.4 0 000 9M16.5 7.5a6.4 6.4 0 010 9" /></>,
};

/** Tinted card: disc + label over a heavy figure. `scale` 1 ≈ the reference at 1080p. */
export const TintCard: React.FC<{ tone?: Tone; mark?: string; label: string; figure: string; scale?: number; style?: React.CSSProperties }> = ({ tone = "green", mark = "check", label, figure, scale = 1, style }) => {
  const t = TONES[tone];
  const k = scale;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 30 * k, padding: `${30 * k}px ${54 * k}px ${30 * k}px ${36 * k}px`, borderRadius: 52 * k, background: t.bg, fontFamily: FONT_BRAND, whiteSpace: "nowrap", ...style }}>
      <span style={{ width: 86 * k, height: 86 * k, borderRadius: "50%", background: t.disc, display: "grid", placeItems: "center", flexShrink: 0 }}>
        <svg width={46 * k} height={46 * k} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          {MARKS[mark]}
        </svg>
      </span>
      <span style={{ display: "flex", flexDirection: "column", color: t.ink }}>
        <span style={{ fontSize: 28 * k, fontWeight: 600, lineHeight: 1.15 }}>{label}</span>
        <span style={{ fontSize: 64 * k, fontWeight: 900, lineHeight: 1.0, letterSpacing: -0.5 * k, marginTop: 4 * k }}>{figure}</span>
      </span>
    </div>
  );
};

/** V2 status tag (2026-11-11, replacing the dark pill): a white card with a tinted icon tile and a
 *  sentence-case label, upright, like a product notification. */
export const Tag: React.FC<{ text: string; mark?: string; tone?: "accent" | "green"; scale?: number; style?: React.CSSProperties }> = ({ text, mark = "check", tone = "accent", scale = 1, style }) => {
  const k = scale;
  const [bg, fg] = tone === "green" ? ["#DFF3E6", "#1D8A4B"] : [MOOD.tile, MOOD.icon];
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 16 * k, padding: `${12 * k}px ${26 * k}px ${12 * k}px ${12 * k}px`, borderRadius: 18 * k, background: "#fff", border: `1px solid ${MOOD.line}`, boxShadow: "0 16px 36px rgba(30,24,110,0.16), 0 2px 6px rgba(30,24,110,0.08)", fontFamily: FONT_BRAND, whiteSpace: "nowrap", ...style }}>
      <span style={{ width: 52 * k, height: 52 * k, borderRadius: 13 * k, background: bg, display: "grid", placeItems: "center", flexShrink: 0 }}>
        <svg width={28 * k} height={28 * k} viewBox="0 0 24 24" fill="none" stroke={fg} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
          {MARKS[mark] ?? MARKS.check}
        </svg>
      </span>
      <span style={{ fontSize: 30 * k, fontWeight: 600, color: MOOD.ink, letterSpacing: -0.2 * k }}>{text}</span>
    </div>
  );
};
// The tag's icon for each sticker text used across the video.
const TAG_MARK: Record<string, string> = { "Collateral live": "doc", "Staff added": "user", "Prospect messaged": "chat", "Lead scanned": "scan", "Re-booked for 2028": "repeat", Live: "live", "Now live": "live" };

/** Sticker: rotated dark pill with uppercase heavy text (V1). In V2 it is the upright Tag. */
export const Sticker: React.FC<{ text: string; rotate?: number; scale?: number; style?: React.CSSProperties }> = (props) => {
  const v2 = useV2Look();
  if (v2) return <Tag text={props.text} mark={TAG_MARK[props.text]} scale={(props.scale ?? 1) * 0.9} style={props.style} />;
  return <PillSticker {...props} />;
};
const PillSticker: React.FC<{ text: string; rotate?: number; scale?: number; style?: React.CSSProperties }> = ({ text, rotate = -5, scale = 1, style }) => (
  <div style={{ display: "inline-block", padding: `${20 * scale}px ${38 * scale}px`, borderRadius: 999, background: MOOD.navy, color: "#fff", fontFamily: FONT_BRAND, fontSize: 34 * scale, fontWeight: 800, letterSpacing: 1.2 * scale, textTransform: "uppercase", whiteSpace: "nowrap", transform: `rotate(${rotate}deg)`, boxShadow: "0 10px 24px rgba(20,16,70,0.22)", ...style }}>
    {text}
  </div>
);

/** Flat white mood-board surface. */
export const MoodSurface: React.FC<{ w: number; h?: number; r?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ w, h, r = 18, style, children }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: r, background: "#fff", border: `1px solid ${MOOD.line}`, boxShadow: SOFT_SHADOW, fontFamily: FONT_BRAND, overflow: "hidden", boxSizing: "border-box", ...style }}>{children}</div>
);

/** Small-caps label as on the mood-board cards ("INVOICE #1042"). */
export const SmallCaps: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 15, color = MOOD.label }) => (
  <div style={{ fontSize: size, fontWeight: 600, letterSpacing: size * 0.14, color, textTransform: "uppercase", fontFamily: FONT_BRAND }}>{children}</div>
);

/** Mood-board status pill (soft tint, coloured text). */
export const MoodPill: React.FC<{ text: string; tone: "red" | "green" | "amber" | "grey"; size?: number }> = ({ text, tone, size = 16 }) => {
  const c = { red: ["#FDECEC", "#D14343"], green: ["#E3F6EA", "#1D8A4B"], amber: ["#FFF3D6", "#A8740B"], grey: ["#EEEEF4", "#6B6A8E"] }[tone];
  return <span style={{ padding: `${size * 0.25}px ${size * 0.75}px`, borderRadius: 999, background: c[0], color: c[1], fontSize: size, fontWeight: 600, fontFamily: FONT_BRAND, whiteSpace: "nowrap" }}>{text}</span>;
};

/** Mood-board chip: lavender icon tile + label (used in the Intro). */
export const MoodChip: React.FC<{ icon: React.ReactNode; label: string; scale?: number; style?: React.CSSProperties }> = ({ icon, label, scale = 1, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 14 * scale, padding: `${10 * scale}px ${20 * scale}px ${10 * scale}px ${10 * scale}px`, borderRadius: 10 * scale, background: "#fff", border: `1px solid ${MOOD.line}`, boxShadow: SOFT_SHADOW, fontFamily: FONT_BRAND, whiteSpace: "nowrap", ...style }}>
    <span style={{ width: 38 * scale, height: 38 * scale, borderRadius: 8 * scale, background: MOOD.tile, display: "grid", placeItems: "center" }}>{icon}</span>
    <span style={{ fontSize: 22 * scale, fontWeight: 600, color: MOOD.ink }}>{label}</span>
  </div>
);

/** Pain-point flag (hook only): a small red pill, e.g. "Overdue · 14 days", "Unpaid", "No ROI data". */
export const AlertPill: React.FC<{ text: string; size?: number }> = ({ text, size = 17 }) => (
  <span style={{ padding: `${size * 0.28}px ${size * 0.8}px`, borderRadius: 999, background: "#FDECEC", color: "#D9534F", fontSize: size, fontWeight: 700, fontFamily: FONT_BRAND, whiteSpace: "nowrap" }}>{text}</span>
);
