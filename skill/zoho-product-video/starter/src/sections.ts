// The video's sections, in playing order. sections.json holds the order and output file names (shared with
// scripts/render-section.sh and scripts/stitch.sh); this file maps each id to its component and length.
import type React from "react";
import registry from "../sections.json";
import { ExampleSection } from "./sections/example/ExampleSection";
import { T as EXAMPLE_T } from "./sections/example/timing";

const COMPONENTS: Record<string, { component: React.FC; durationInFrames: number }> = {
  Example: { component: ExampleSection, durationInFrames: EXAMPLE_T.duration },
};

export const SECTIONS = registry.sections.map((s) => {
  const c = COMPONENTS[s.id];
  if (!c) throw new Error(`sections.json lists "${s.id}" but src/sections.ts has no component for it.`);
  return { ...s, ...c };
});
export const MASTER_DURATION = SECTIONS.reduce((sum, s) => sum + s.durationInFrames, 0);
