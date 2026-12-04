import React from "react";

// One modern email template for every email beat in a video (rule 2026-11-24, from the Ticketing video): an inbox
// line (sender mark, subject, recipient, time), then the email: a branded header with the event logo, a headline,
// a short body, an optional detail block, one pill button and a light footer. The content follows the live email;
// the look is this template. Pass the demo event's own mark and wordmark as `brand`.
const INK = "#14152B";
const SOFT = "#6B6F85";
const LINE = "#ECEBF5";

export type EmailBrand = { name: string; dateLine: string; mark: React.ReactNode; wordmark?: React.ReactNode };

export const Email: React.FC<{
  brand: EmailBrand;
  w?: number;
  subject: string;
  to: string;
  title: string;
  greeting: string;
  body: React.ReactNode;
  detail?: React.ReactNode;
  cta?: string;
  badge?: { text: string; tone: "green" | "violet" };
}> = ({ brand, w = 480, subject, to, title, greeting, body, detail, cta, badge }) => (
  <div style={{ width: w, borderRadius: 20, background: "#fff", overflow: "hidden", fontFamily: "Inter", boxShadow: "0 30px 70px rgba(30,40,90,0.28), 0 0 0 1px rgba(60,50,160,0.06)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderBottom: `1px solid ${LINE}` }}>
      {brand.mark}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: INK }}>{brand.name}</span>
          <span style={{ marginLeft: "auto", fontSize: 11, color: SOFT }}>now</span>
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: INK, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{subject}</div>
        <div style={{ fontSize: 11, color: SOFT }}>to {to}</div>
      </div>
    </div>
    <div style={{ padding: 16, background: "#F6F5FB" }}>
      <div style={{ borderRadius: 14, overflow: "hidden", background: "#fff", border: `1px solid ${LINE}` }}>
        <div style={{ position: "relative", padding: "18px 22px 20px", background: "linear-gradient(120deg,#17144F 0%,#3B2FB8 60%,#7A3FC8 100%)", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -40, top: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(224,69,123,0.45), rgba(224,69,123,0) 70%)" }} />
          <div style={{ position: "relative", color: "#fff" }}>{brand.wordmark ?? <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800 }}>{brand.mark}{brand.name}</span>}</div>
          <div style={{ position: "relative", marginTop: 16, fontSize: 21, fontWeight: 800, lineHeight: "26px", color: "#fff", letterSpacing: -0.3 }}>{title}</div>
          <div style={{ position: "relative", marginTop: 6, fontSize: 11.5, color: "rgba(255,255,255,0.75)" }}>{brand.dateLine}</div>
        </div>
        <div style={{ padding: "16px 22px 18px", fontSize: 12.5, lineHeight: "19px", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <b>{greeting}</b>
            {badge && <span style={{ marginLeft: "auto", padding: "2px 9px", borderRadius: 999, fontSize: 10.5, fontWeight: 700, background: badge.tone === "green" ? "#E3F6EA" : "#EEEBFF", color: badge.tone === "green" ? "#1D7A45" : "#4B3FD8" }}>{badge.text}</span>}
          </div>
          <div style={{ marginTop: 6, color: "#3C3F56" }}>{body}</div>
          {detail && <div style={{ marginTop: 12, borderRadius: 10, background: "#F6F5FB", padding: "10px 12px", fontSize: 12 }}>{detail}</div>}
          {cta && <div style={{ marginTop: 14, display: "inline-block", padding: "8px 18px", borderRadius: 999, background: "linear-gradient(90deg,#4B3FD8,#7A3FC8)", color: "#fff", fontSize: 12.5, fontWeight: 600 }}>{cta}</div>}
        </div>
        <div style={{ padding: "10px 22px", borderTop: `1px solid ${LINE}`, fontSize: 10, color: "#9A9DB0" }}>You're receiving this because you registered for {brand.name}.</div>
      </div>
    </div>
  </div>
);

/** A two-column detail row inside an email's detail block. */
export const EmailRow: React.FC<{ k: string; v: React.ReactNode; first?: boolean }> = ({ k, v, first }) => (
  <div style={{ display: "flex", padding: "4px 0", borderTop: first ? undefined : `1px solid ${LINE}` }}>
    <span style={{ width: 120, color: SOFT }}>{k}</span>
    <span style={{ flex: 1, fontWeight: 600, color: INK }}>{v}</span>
  </div>
);
