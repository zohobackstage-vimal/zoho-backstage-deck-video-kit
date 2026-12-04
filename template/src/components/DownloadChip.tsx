import React from "react";
import { useCurrentFrame } from "remotion";
import { prog } from "../motion";
import { ease, FONT_BRAND } from "../theme";
import { MOOD } from "./MoodUI";

// Download proof outside the box (user, 2026-11-24, review 2: "when export is pressed, show a minor visual of the
// export getting downloaded", for every export click). A file chip rises under the box's right edge, its bar fills,
// a check lands, it holds, then leaves. `at` is the Export click.
export const DownloadChip: React.FC<{ at: number; name: string; meta: string; ext?: string; x?: number; y?: number; hold?: number }> = ({ at, name, meta, ext = "CSV", x = 932, y = 900, hold = 110 }) => {
  const f = useCurrentFrame();
  const inP = prog(f, at + 4, 22, ease.out);
  const outP = prog(f, at + 4 + hold, 20, ease.in);
  if (inP <= 0 || outP >= 1) return null;
  const bar = prog(f, at + 14, 36, ease.inOut);
  const done = prog(f, at + 50, 12, ease.out);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 388, height: 82, borderRadius: 18, background: "#fff", boxShadow: "0 18px 40px rgba(30,24,110,0.18)", border: `1px solid ${MOOD.line}`, display: "flex", alignItems: "center", gap: 14, padding: "0 18px", boxSizing: "border-box", fontFamily: FONT_BRAND, opacity: Math.min(1, inP * 1.5) * (1 - outP), transform: `translateY(${(1 - inP) * -26 + outP * 16}px)` }}>
      <div style={{ width: 46, height: 52, borderRadius: 8, background: "#E3F6EA", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 800, color: "#1D7A45", letterSpacing: 0.5, position: "relative" }}>
        {ext}
        <span style={{ position: "absolute", right: 0, top: 0, width: 12, height: 12, background: "#C6EBD4", borderRadius: "0 8px 0 4px" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: MOOD.ink, whiteSpace: "nowrap" }}>{name}</div>
        <div style={{ marginTop: 6, height: 6, borderRadius: 3, background: "#ECEBF5", overflow: "hidden" }}>
          <div style={{ width: `${bar * 100}%`, height: 6, borderRadius: 3, background: "linear-gradient(90deg,#4B3FD8,#8B5CF6)" }} />
        </div>
        <div style={{ marginTop: 5, fontSize: 13.5, color: MOOD.soft }}>{done > 0.5 ? "Downloaded" : "Downloading"} · {meta}</div>
      </div>
      <div style={{ width: 34, height: 34, borderRadius: 17, background: done > 0 ? `rgba(34,176,125,${done})` : "#ECEBF5", display: "grid", placeItems: "center", transform: `scale(${0.8 + 0.2 * done})` }}>
        <svg width={18} height={18} viewBox="0 0 24 24">
          {done > 0 ? <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14" fill="none" stroke={MOOD.icon} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      </div>
    </div>
  );
};
