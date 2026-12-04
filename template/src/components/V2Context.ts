import { createContext, useContext } from "react";
import type { Shot } from "./Camera";

// In the Expo project this let V2 replay V1 scenes on a retimed clock. A new video is V2 from the start:
// no replay camera (useV2 → null, so scenes keep their own locked framing) and always the V2 look
// (useV2Look → true: upright Tags instead of the V1 tilted pill stickers).
export const V2Shot = createContext<((frame: number) => Shot) | null>(null);
export const useV2 = () => useContext(V2Shot);
export const useV2Look = () => true;
