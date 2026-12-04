import { Easing } from "remotion";

// Palette sampled from the Mobile module reference video.
export const C = {
  bgLight: "#F1F0FD",
  bgLavender: "#CFCBF8",
  bgViolet: "#8D85F0",
  bgDeep: "#4B43D6",
  headline: "#16153F",
  accent: "#3B35E0",
  ink: "#1C1B3A",
  inkSoft: "#6A6B8A",
  inkFaint: "#A3A5BD",
  navy: "#1E2160",
  navyLight: "#2C3080",
  primary: "#4152F1",
  primarySoft: "#E9ECFE",
  line: "#E6E8F1",
  panel: "#F7F8FC",
  white: "#FFFFFF",
  green: "#1FB46E",
  greenSoft: "#E3F7EE",
  red: "#F0445A",
  platinum: "#6A4CF5",
  gold: "#F2AE33",
  silver: "#8392BC",
  aisle: "#EEF1FC",
};

export const FONT_HEAD = "Plus Jakarta Sans"; // event website headings (UI)
export const FONT_BRAND = "ZohoPuvi45"; // Zoho Puvi 4.5: all video text outside the product UI
export const FONT_UI = "ZohoPuvi";

// Backstage admin UI, measured from the live dashboard (1512 px wide) and scaled to the 2000 px screen.
export const UI_K = 2000 / 1524; // 64 px header -> 84
export const BS = {
  navy: "#0E0C59", // header bar, table head
  primary: "#4757F2",
  primarySoft: "#EDF1FF", // Export button
  ink: "#000000",
  inkSoft: "#4B5563", // sidebar group labels
  line: "#E5E7EB",
  panel: "#F9FAFE", // rail and sidebar
  railActive: "#E2E8FF",
  sideActive: "#E2E8FF",
  section: "#F5F8FF", // table section rows
  pro: "#FFFBE6", // Exhibitor pro rows
  liveBg: "#BBF7D0",
  liveInk: "#15803D",
  headerInk: "#EBEAFF",
  danger: "#CF1322",
};

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.55, 0, 1, 0.45),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  overshoot: Easing.bezier(0.34, 1.56, 0.64, 1),
};

// Entrance ~30f with overshoot, exits ~60% of that.
export const ENTER = 30;
export const EXIT = 24;
export const SPRING = { damping: 14, mass: 1, stiffness: 120 };

// Event website (zylkersummit.com), measured from the live Backstage event site.
export const FONT_SITE = "Inter";
export const SITE = {
  primary: "#5C6BC0", // booth panel header, Request This Booth, form side panel
  cta: "#4F46E5", // Become an Exhibitor
  ink: "#000000",
  inkSoft: "#6B6F8E",
  label: "#777777",
  heading: "#0B0D2A",
  line: "#E3E5EC",
  panel: "#EEF1F7",
  available: "#E0457B", // available booths on the public plan
  selected: "#E50914", // the booth being viewed
  check: "#22A447",
};
