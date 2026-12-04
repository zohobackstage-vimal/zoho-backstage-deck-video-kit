import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

// Inter is the event website's body font (Plus Jakarta Sans for its headings).
const inter = loadInter("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
const jakarta = loadJakarta("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] }); // 400: site names and section headings

// Zoho Puvi, the typeface of the Backstage admin UI (static.zohocdn.com/zohofonts/zohopuvi/4.0).
const PUVI = [
  ["400", "Zoho_Puvi_Regular"],
  ["500", "Zoho_Puvi_Medium"],
  ["600", "Zoho_Puvi_Semibold"],
  ["700", "Zoho_Puvi_Bold"],
] as const;

const loadPuvi = () =>
  Promise.all(
    PUVI.map(([weight, file]) => {
      const face = new FontFace("ZohoPuvi", `url(${staticFile(`fonts/${file}.woff2`)}) format("woff2")`, { weight });
      document.fonts.add(face);
      return face.load();
    }),
  );

// Zoho Puvi 4.5, for all video text outside the product UI (title cards, callouts, 3D signage).
const PUVI45 = [
  ["500", "Medium"],
  ["600", "Semibold"],
  ["700", "Bold"],
  ["800", "Extrabold"],
  ["900", "Black"],
] as const;

const loadPuvi45 = () =>
  Promise.all(
    PUVI45.map(([weight, name]) => {
      const face = new FontFace("ZohoPuvi45", `url(${staticFile(`fonts/puvi45/Zoho_Puvi_45_${name}.woff2`)}) format("woff2")`, { weight });
      document.fonts.add(face);
      return face.load();
    }),
  );

/** Blocks frame 0 until every family is loaded and document.fonts is ready. */
export const useFontsReady = () => {
  const [handle] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all([inter.waitUntilDone(), jakarta.waitUntilDone(), loadPuvi(), loadPuvi45()])
      .then(() => document.fonts.ready)
      .then(() => continueRender(handle))
      .catch((e) => {
        throw e;
      });
  }, [handle]);
};
