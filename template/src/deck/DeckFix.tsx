import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useFontsReady } from "../components/Fonts";

// Deck fix, 2026-11-25 (user decision): "70k+ event organizers" reads "100,000+" everywhere. We cannot edit the deck, so the
// affected pages (24 banner, 25 to 29 footer) are re-rendered from public/deck-orig with that one phrase repainted;
// `remotion still DeckFix --props='{"page":25}'` writes the fixed page, which replaces public/deck/sNN.png.
/** Covers a region with a stretched sliver of the page's own blank pixels (the PNG's colour profile makes a CSS colour differ). */
const Cover: React.FC<{ src: string; x: number; y: number; w: number; h: number; fromX: number; fromW: number }> = ({ src, x, y, w, h, fromX, fromW }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden" }}>
    <div style={{ width: fromW, height: h, backgroundImage: `url(${src})`, backgroundSize: "1920px 1080px", backgroundPosition: `${-fromX}px ${-y}px`, transform: `scaleX(${w / fromW})`, transformOrigin: "0 0" }} />
  </div>
);

export const DeckFix: React.FC<{ page: number }> = ({ page }) => {
  useFontsReady();
  const src = staticFile(`deck-orig/s${String(page).padStart(2, "0")}.png`);
  return (
    <AbsoluteFill style={{ background: "#FFFEFF" }}>
      <Img src={src} style={{ width: 1920, height: 1080 }} />
      {page === 24 ? (
        <>
          <Cover src={src} x={615} y={14} w={690} h={66} fromX={598} fromW={14} />
          <div style={{ position: "absolute", left: 593, top: 14, width: 735, height: 66, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter", fontWeight: 500, fontSize: 29, letterSpacing: -0.2, color: "#fff", whiteSpace: "nowrap" }}>
            Trusted by 100,000+ event organizers worldwide
          </div>
        </>
      ) : (
        <>
          <Cover src={src} x={70} y={975} w={520} h={50} fromX={30} fromW={30} />
          <div style={{ position: "absolute", left: page === 26 ? 82 : 87, top: 975, height: 50, display: "flex", alignItems: "center", fontFamily: "ZohoPuvi", fontWeight: 600, fontSize: 31, color: "#000", whiteSpace: "nowrap" }}>
            100,000+ event organisers from
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
