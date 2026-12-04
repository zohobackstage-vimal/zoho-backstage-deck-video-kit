import React from "react";
import { useCurrentFrame } from "remotion";
import { prog } from "../motion";
import { BS, ease, FONT_UI } from "../theme";
import { BackstageMark, Icon } from "./Icons";
import { Abs } from "./Window";

// Title-card art as a framed slice of the real product UI (rule 2026-11-24, from the Ticketing video): the admin's
// navy top bar with the bold Backstage mark, the page title with its count and the primary button, then one table
// or panel built from `TitleHead` / `TitleRow` / `TitleText9` / `TitleBar`. Author the content in admin px
// (TITLE_UI.W × TITLE_UI.H); the frame scales it to HERO. Keep it uncrowded: one main table or panel plus at most
// one supporting element, real demo numbers, a short staggered build from the title's entrance (`useTitleBuild`).
// Place it with <Pop x={HERO.x} y={HERO.y}> and the one AddOn at x={HERO.x + 100} y={HERO_ADDON_Y}.
export const HERO = { W: 740, H: 480, x: -860, y: -262 };
export const HERO_ADDON_Y = HERO.y + HERO.H - 40;
export const TITLE_UI = { W: 520, H: 337, BAR: 34 };
const S = HERO.W / TITLE_UI.W;
const INK = "#111827";
const SOFT = "#4B5563";
const LINE = BS.line;
const HEAD_BG = "#F5F7FE";

export const useTitleBuild = (at: number, gap = 5, start = 10) => {
  const f = useCurrentFrame();
  return (i: number, dur = 16) => prog(f, at + start + i * gap, dur, ease.out);
};
export const titleRise = (p: number, d = 8): React.CSSProperties => ({ opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * d}px)` });

export const TitleFrame: React.FC<{ event: string; title: string; count?: string; action?: string; children: React.ReactNode }> = ({ event, title, count, action, children }) => (
  <div style={{ width: HERO.W, height: HERO.H, borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 40px 90px rgba(10,8,70,0.42), 0 0 0 1px rgba(255,255,255,0.35)" }}>
    <div style={{ position: "relative", width: TITLE_UI.W, height: TITLE_UI.H, transform: `scale(${S})`, transformOrigin: "0 0", fontFamily: FONT_UI, color: INK }}>
      <Abs x={0} y={0} w={TITLE_UI.W} h={TITLE_UI.BAR} style={{ background: BS.navy, color: "#fff" }}>
        <Abs x={11} y={8}><BackstageMark size={18} color="#D3D2F5" bold={44} /></Abs>
        <Abs x={38} y={9} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 500 }}>
          {event}
          <span style={{ padding: "0 5px", borderRadius: 7, background: "#BBF7D0", color: "#15803D", fontSize: 7.5, fontWeight: 600, lineHeight: "12px" }}>LIVE</span>
        </Abs>
        <Abs x={TITLE_UI.W - 82} y={8} w={58} h={18} style={{ borderRadius: 3, background: BS.primary, display: "grid", placeItems: "center", fontSize: 9.5, fontWeight: 500 }}>Publish</Abs>
        <Abs x={TITLE_UI.W - 18} y={9} w={14} h={14} style={{ borderRadius: 7, background: "linear-gradient(160deg,#8C8FB8,#4E5278)" }} />
      </Abs>
      <Abs x={16} y={TITLE_UI.BAR + 12} style={{ display: "flex", alignItems: "baseline", gap: 5, fontSize: 14, fontWeight: 500 }}>
        {title}{count && <span style={{ fontWeight: 400 }}>({count})</span>}
      </Abs>
      {action && (
        <Abs x={TITLE_UI.W - 16 - (action.length * 6 + 30)} y={TITLE_UI.BAR + 9} w={action.length * 6 + 30} h={22} style={{ borderRadius: 3, background: BS.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 10, fontWeight: 500 }}>
          <Icon name="plus" size={9} color="#fff" />{action}
        </Abs>
      )}
      {children}
    </div>
  </div>
);

/** A table head on #F5F7FE; `cols` are [label, x] in admin px from the table's left edge. */
export const TitleHead: React.FC<{ y: number; cols: [string, number][] }> = ({ y, cols }) => (
  <Abs x={16} y={y} w={TITLE_UI.W - 32} h={24} style={{ background: HEAD_BG, borderRadius: "3px 3px 0 0", border: `1px solid ${LINE}`, boxSizing: "border-box" }}>
    {cols.map(([t, x]) => <Abs key={t} x={x} y={6} style={{ fontSize: 9, fontWeight: 600, color: INK }}>{t}</Abs>)}
  </Abs>
);
/** A table row; `color` draws the product's left colour bar, `hot` the selected-row tint, `p` its build. */
export const TitleRow: React.FC<{ y: number; h: number; p: number; color?: string; hot?: boolean; children: React.ReactNode }> = ({ y, h, p, color, hot, children }) => (
  <Abs x={16} y={y} w={TITLE_UI.W - 32} h={h} style={{ borderLeft: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, boxSizing: "border-box", background: hot ? HEAD_BG : "#fff", ...titleRise(p) }}>
    {color && <Abs x={0} y={0} w={3} h={h - 1} style={{ background: color }} />}
    {children}
  </Abs>
);
export const TitleText9: React.FC<{ x: number; y: number; c?: string; b?: boolean; s?: number; children: React.ReactNode }> = ({ x, y, c = INK, b, s = 9.5, children }) => (
  <Abs x={x} y={y} style={{ fontSize: s, color: c, fontWeight: b ? 600 : 400, whiteSpace: "nowrap" }}>{children}</Abs>
);
export const TitleBar: React.FC<{ x: number; y: number; w: number; p: number; color: string }> = ({ x, y, w, p, color }) => (
  <Abs x={x} y={y} w={w} h={4} style={{ borderRadius: 2, background: "#EEF0F4", overflow: "hidden" }}>
    <div style={{ width: `${Math.min(1, Math.max(0, p)) * 100}%`, height: 4, background: color }} />
  </Abs>
);
/** The product's status pill (dot + label), e.g. green "Open", red "Sold Out". */
export const TitlePill: React.FC<{ text: string; bg: string; fg?: string; dot?: boolean; size?: number }> = ({ text, bg, fg = "#fff", dot = true, size = 8 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "1px 7px", borderRadius: 9, background: bg, color: fg, fontSize: size, fontWeight: 500, lineHeight: "14px", whiteSpace: "nowrap" }}>
    {dot && <span style={{ width: 5, height: 5, borderRadius: 3, background: fg }} />}
    {text}
  </span>
);
export const TITLE_COLORS = { INK, SOFT, LINE, HEAD_BG, GREEN: "#16A34A", RED: BS.danger, ORANGE: "#D97706" };
