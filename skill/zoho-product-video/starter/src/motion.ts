import { interpolate, spring } from "remotion";
import { ease, ENTER, EXIT, FPS, SPRING } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 entrance with overshoot, ~30 frames. */
export const enter = (frame: number, start: number, dur = ENTER) =>
  spring({ frame: frame - start, fps: FPS, config: SPRING, durationInFrames: dur });

/** 0→1 exit, ease-in, faster than the entrance. */
export const exit = (frame: number, start: number, dur = EXIT) =>
  interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: ease.in });

/** Eased 0→1 progress over a window. */
export const prog = (frame: number, start: number, dur: number, easing = ease.inOut) =>
  interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing });

/** Click press: 1 → 0.96 → 1 over 8 frames. */
export const press = (frame: number, at: number) => {
  const t = (frame - at) / 8;
  if (t < 0 || t > 1) return 1;
  return 1 - 0.04 * Math.sin(Math.PI * t);
};

/** Card pulse when it starts working: 1 → 1.04 → 1 over 16 frames, plus a 0→1→0 glow. */
export const pulse = (frame: number, at: number) => {
  const t = (frame - at) / 16;
  if (t < 0 || t > 1) return { scale: 1, glow: 0 };
  const s = Math.sin(Math.PI * t);
  return { scale: 1 + 0.04 * s, glow: s };
};

/** Slow idle drift so nothing ever fully stops. */
export const drift = (frame: number, amp = 4, period = 240, phase = 0) =>
  Math.sin(((frame + phase) / period) * Math.PI * 2) * amp;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
