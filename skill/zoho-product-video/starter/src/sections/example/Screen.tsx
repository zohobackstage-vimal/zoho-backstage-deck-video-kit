import React from "react";
import { staticFile } from "remotion";
import { Icon } from "../../components/Icons";
import { Abs } from "../../components/Window";
import { FONT_SITE } from "../../theme";

// Product screens are rebuilt as vector components in the SCREENSHOT's own pixel space (2000 × 1094 here):
// measure each element's x / y / size / colour from the screenshot (or the HTML prototype's CSS) and place it
// with <Abs>. State comes in as props, so the section can change it frame by frame. Never paste a screenshot.
const INK = "#0B0D2A";
const LINE = "#E5E7EB";
const PRIMARY = "#5C6BC0";
const CTA = "#4B3BF5";

const PEOPLE = [
  { name: "Ryan Cooper", role: "VP of E-commerce", photo: "people/ryan-cooper.jpg", match: true },
  { name: "Megan Foster", role: "Director of Digital", photo: "people/megan-foster.jpg", match: true },
  { name: "Sam Taylor", role: "Operations Lead", photo: null, match: false },
  { name: "Alex Morgan", role: "Head of Sales", photo: null, match: false },
];

export const ExampleScreen: React.FC<{ filtered: number; filterPress: number; bookPress: number; booked: boolean }> = ({ filtered, filterPress, bookPress, booked }) => (
  <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: FONT_SITE, color: INK }}>
    {/* Top bar */}
    <Abs x={0} y={0} w={2000} h={74} style={{ borderBottom: `1px solid ${LINE}`, display: "flex", alignItems: "center", paddingLeft: 60, gap: 14, fontWeight: 800, fontSize: 24 }}>
      <span style={{ width: 36, height: 36, borderRadius: 9, background: CTA, color: "#fff", display: "grid", placeItems: "center" }}>Z</span>
      Zylker Summit
    </Abs>
    <Abs x={80} y={120} style={{ fontSize: 40, fontWeight: 700 }}>Networking</Abs>
    <Abs x={1660} y={126} w={260} h={48} style={{ border: `1.5px solid ${PRIMARY}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, color: PRIMARY, fontSize: 20, transform: `scale(${filterPress})` }}>
      <Icon name="list" size={20} color={PRIMARY} /> {filtered > 0.5 ? "Interests: Retail" : "Filter"}
    </Abs>
    {/* Participant cards: non-matching ones fade out as the filter applies */}
    {PEOPLE.map((p, i) => {
      const fade = p.match ? 0 : filtered;
      if (fade >= 1) return null;
      return (
        <Abs key={p.name} x={80 + i * 460} y={230} w={430} h={360} style={{ border: `1px solid ${LINE}`, borderRadius: 12, textAlign: "center", opacity: 1 - fade }}>
          <div style={{ width: 150, height: 150, borderRadius: "50%", margin: "40px auto 0", background: p.photo ? `center/cover url(${staticFile(p.photo)})` : "#DDE1EE" }} />
          <div style={{ marginTop: 30, fontSize: 24, fontWeight: 600 }}>{p.name}</div>
          <div style={{ marginTop: 8, fontSize: 19, color: "#6B6F80" }}>{p.role}</div>
        </Abs>
      );
    })}
    <Abs x={80} y={650} w={430} h={56} style={{ background: booked ? "#DCFCE7" : CTA, color: booked ? "#166534" : "#fff", borderRadius: 28, display: "grid", placeItems: "center", fontSize: 21, fontWeight: 600, transform: `scale(${bookPress})` }}>
      {booked ? "Meeting confirmed" : "Book Meeting"}
    </Abs>
  </div>
);

/** Click targets in screen space (feed them to the Cursor). */
export const TARGETS = { filter: { x: 1790, y: 150 }, book: { x: 295, y: 678 } };
