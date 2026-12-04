import React from "react";
import { ease } from "../theme";
import { lerp, prog } from "../motion";

// The camera inside the product box or phone (user, 2026-11-16, after the AI console scene): the box itself
// never moves or scales; the UI inside it eases in on the area in use, holds through the action, and eases
// back out. A shot (Z, cx, cy) puts UI point (cx, cy) at the viewport centre at zoom Z, clamped so the UI
// always fills the viewport.

export type UiShot = { Z: number; cx: number; cy: number };
export type UiMove = { at: number; to: UiShot | "wide"; dur?: number };

export const UI_ZOOM_MAX = 1.5;
/** Calm pacing: a new zoom-in starts at least 3 s after the last move; a zoom holds at least 1.5 s. */
export const UI_MOVE_GAP = 180;
export const UI_HOLD = 90;
export const UI_MOVE_DUR = 44;

export type UiCam = { Z: number; tx: number; ty: number };

export const uiCamera = (vw: number, vh: number, moves: UiMove[], name: string) => {
  moves.forEach((m, i) => {
    if (m.to !== "wide" && m.to.Z > UI_ZOOM_MAX) throw new Error(`${name} camera: move ${i} zooms ${m.to.Z}×, more than ${UI_ZOOM_MAX}×.`);
    const need = i > 0 && moves[i - 1].to !== "wide" ? UI_HOLD : UI_MOVE_GAP;
    if (i > 0 && m.at - moves[i - 1].at < need) {
      throw new Error(`${name} camera: move ${i} starts ${m.at - moves[i - 1].at} frames after the last; keep at least ${need}.`);
    }
  });
  const toCam = (s: UiShot | "wide"): UiCam => {
    if (s === "wide") return { Z: 1, tx: 0, ty: 0 };
    const clamp = (t: number, size: number) => Math.min(0, Math.max(size - size * s.Z, t));
    return { Z: s.Z, tx: clamp(vw / 2 - s.cx * s.Z, vw), ty: clamp(vh / 2 - s.cy * s.Z, vh) };
  };
  return (f: number): UiCam => {
    let c: UiCam = { Z: 1, tx: 0, ty: 0 };
    for (const m of moves) {
      if (f < m.at) break;
      const t = prog(f, m.at, m.dur ?? UI_MOVE_DUR, ease.inOut);
      const to = toCam(m.to);
      c = { Z: lerp(c.Z, to.Z, t), tx: lerp(c.tx, to.tx, t), ty: lerp(c.ty, to.ty, t) };
    }
    return c;
  };
};

/** Wraps the UI (and anything pinned to it, like taps or the cursor) inside the box's viewport. */
export const UiCamFrame: React.FC<{ cam: UiCam; w: number; h: number; children: React.ReactNode }> = ({ cam, w, h, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.Z})`, transformOrigin: "0 0" }}>
    {children}
  </div>
);
