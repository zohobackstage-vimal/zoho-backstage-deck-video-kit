// The video's chapters, in playing order (sections.json holds order and file names; src/deck/plan.ts holds the timeline).
import type React from "react";
import registry from "../sections.json";
import { makeChapter } from "./deck/Chapter";
import { chapterBounds } from "./deck/plan";
import { Outro, OUTRO_FRAMES } from "./deck/Outro";

const COMPONENTS: Record<string, { component: React.FC; durationInFrames: number }> = Object.fromEntries(
  [
    ...["Ch1", "Ch2", "Ch3", "Ch4", "Ch5"].map((id) => [id, { component: makeChapter(id), durationInFrames: chapterBounds(id).duration }] as const),
    ["Outro", { component: Outro, durationInFrames: OUTRO_FRAMES }] as const,
  ],
);

export const SECTIONS = registry.sections.map((s) => {
  const c = COMPONENTS[s.id];
  if (!c) throw new Error(`sections.json lists "${s.id}" but src/sections.ts has no component for it.`);
  return { ...s, ...c };
});
export const MASTER_DURATION = SECTIONS.reduce((sum, s) => sum + s.durationInFrames, 0);
