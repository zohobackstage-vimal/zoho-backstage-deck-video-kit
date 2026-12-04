import React from "react";

// Simple line icons in a 24×24 box, drawn to match Backstage's outline style.
const P: Record<string, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="3.5" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  manage: (
    <>
      <rect x="4" y="5" width="15" height="14" rx="2" />
      <path d="M4 9h15M8 3v4M15 3v4" />
      <circle cx="16" cy="16" r="3" />
    </>
  ),
  registrations: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 3h6v3H9zM8.5 11h1M11.5 11h4M8.5 15h1M11.5 15h4" />
    </>
  ),
  exhibitors: (
    <>
      <path d="M4 9l1.5-4h13L20 9c0 1.4-1.1 2.5-2.5 2.5S15 10.4 15 9c0 1.4-1.3 2.5-3 2.5S9 10.4 9 9c0 1.4-1.1 2.5-2.5 2.5S4 10.4 4 9z" />
      <path d="M5.5 12v8h13v-8M4 20h16" />
    </>
  ),
  design: (
    <>
      <path d="M5 19L19 5" />
      <circle cx="7.5" cy="7.5" r="2.5" />
      <path d="M13 17l2-4 4 2-2 4zM15 13l3-1" />
    </>
  ),
  communicate: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M4 7l8 6 8-6M4 17l6-5M20 17l-6-5" />
    </>
  ),
  reports: (
    <>
      <path d="M12 4a8 8 0 1 0 8 8h-8z" />
      <path d="M14 3a7 7 0 0 1 7 7h-7z" />
    </>
  ),
  eventday: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 9h16M8 3v4M16 3v4M9 14.5l2 2 4-4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5l1.6 2.2 2.6-.6.6 2.6 2.2 1.6-1.2 2.4 1.2 2.4-2.2 1.6-.6 2.6-2.6-.6L12 20.5l-1.6-2.2-2.6.6-.6-2.6-2.2-1.6L6.2 12 5 9.6l2.2-1.6.6-2.6 2.6.6z" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
    </>
  ),
  list: <path d="M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11" />,
  form: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M9 9h6M9 13h6M9 17h3" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M10.5 9a1.5 1.5 0 1 1 2 1.4c-.5.2-.5.6-.5 1.1M12 13.5v.1" />
    </>
  ),
  floorplan: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 12h6M10 4v5M14 12h6M14 12v8M10 15v5" />
    </>
  ),
  booth: (
    <>
      <path d="M4 9l2-4h12l2 4zM5 9v10h14V9M9 19v-5h6v5" />
    </>
  ),
  building: (
    <>
      <path d="M4 20h16M5 20V8l7-4 7 4v12M9 11h1M14 11h1M9 15h1M14 15h1" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3 3 3 6" />
    </>
  ),
  chart: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  select: (
    <>
      <path d="M9 9l11 4-5 2-2 5z" />
      <path d="M5 3v3M3 5h3M3.5 9.5l1.5-1M9.5 3.5l-1 1.5" />
    </>
  ),
  hand: (
    <path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7-2.5 0-4-1.5-5.5-3.5L3.8 13a1.5 1.5 0 0 1 2.4-1.8L8 13z" />
  ),
  boothTool: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
      <path d="M4 4l16 16M20 4L4 20" />
    </>
  ),
  text: <path d="M5 5h14M12 5v15M9.5 20h5" />,
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M4 18l5-5 4 4 3-3 4.5 4.5" />
    </>
  ),
  shape: <rect x="4" y="5" width="16" height="14" rx="2.5" />,
  elements: (
    <>
      <path d="M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4" />
      <rect x="4" y="11" width="16" height="5" rx="1.5" />
      <path d="M6 16v4M18 16v4" />
    </>
  ),
  clip: (
    <>
      <path d="M4 20l1-4L16 5l3 3L8 19z" />
      <path d="M14 7l3 3" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  plusSquare: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  import: (
    <>
      <path d="M8 4H5v16h14v-6" />
      <path d="M13 4h6v6M19 4l-8 8M9 14v-3" />
    </>
  ),
  undo: <path d="M9 7L4 11l5 4M4.5 11H14a5.5 5.5 0 0 1 0 11h-2" />,
  redo: <path d="M15 7l5 4-5 4M19.5 11H10a5.5 5.5 0 0 0 0 11h2" />,
  grid: <path d="M4 8h16M4 12h16M4 16h16M8 4v16M12 4v16M16 4v16" />,
  focus: (
    <>
      <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
      <rect x="8" y="8" width="8" height="8" rx="1" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  chevronDown: <path d="M6 9l6 6 6-6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3M12 16.5v.1" />
    </>
  ),
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4" />,
  upload: <path d="M12 15V4M8 8l4-4 4 4M5 14v6h14v-6" />,
  download: <path d="M12 4v11M8 11l4 4 4-4M5 14v6h14v-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  website: (
    <>
      <rect x="4" y="4" width="11" height="16" rx="1.5" />
      <path d="M15 9h5v11h-5M8 17h3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.5v.1" />
    </>
  ),
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.4 1-1.9A6 6 0 0 0 12 3z" />,
  fullscreen: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
  abstract: (
    <>
      <path d="M6 4h11a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z" />
      <path d="M5 18a2 2 0 0 1 2-2h11" />
    </>
  ),
  edit: (
    <>
      <path d="M5 19h4L19 9l-4-4L5 15z" />
      <path d="M13 7l4 4M4 21h16" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8.5 3v4M15.5 3v4" />
    </>
  ),
  closeCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  phone: <path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 005.7 5.7L16 13l4 1.5v3a2 2 0 01-2 2A15 15 0 014.5 6a2 2 0 012-2z" />,
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </>
  ),
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  kebab: (
    <>
      <circle cx="12" cy="5.5" r="1.2" fill="currentColor" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <circle cx="12" cy="18.5" r="1.2" fill="currentColor" />
    </>
  ),
  star: <path d="M12 4l2.4 5 5.4.7-4 3.7 1 5.4L12 16.3 7.2 18.8l1-5.4-4-3.7 5.4-.7z" fill="currentColor" />,
  pin: (
    <>
      <path d="M12 21s-6-5.6-6-10.5a6 6 0 0112 0C18 15.4 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  briefcase: <path d="M4 8h16v11H4zM9 8V5.5h6V8M4 13h16" />,
  sort: <path d="M8 4v16M4.5 7.5L8 4l3.5 3.5M16 20V4M12.5 16.5L16 20l3.5-3.5" />,
  filter: <path d="M4 7h16M7 12h10M10 17h4" />,
  file: <path d="M6 3h8l4 4v14H6zM14 3v4h4M12 11v6M9 14h6" />,
  leads: <path d="M4 5h16l-6 7v5l-4 2v-7z" />,
  trash: <path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13M10 11v6M14 11v6" />,
};

export type IconName = keyof typeof P;

export const Icon: React.FC<{
  name: string;
  size?: number;
  color?: string;
  stroke?: number;
  style?: React.CSSProperties;
}> = ({ name, size = 24, color = "currentColor", stroke = 1.7, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "block", flexShrink: 0, color, ...style }}
  >
    {P[name]}
  </svg>
);

/** Zoho Backstage hexagon mark, rebuilt as vector. */
export const BackstageMark: React.FC<{ size?: number; color?: string; bold?: number }> = ({
  size = 40,
  color = "#fff",
  bold = 0, // stroke width in mark units; the admin top bar uses 44 (the live UI's bold mark, 2026-11-24)
}) => (
  // Official Zoho Backstage mark (Backstage-whiteBG.svg from the brand files)
  <svg width={size} height={size} viewBox="-40 -40 1104 1104" style={{ display: "block", overflow: "visible" }}>
    <path
      fill={color}
      stroke={bold ? color : undefined}
      strokeWidth={bold || undefined}
      strokeLinejoin="round"
      d="M921.7,223.6L556.9,13c-27.7-16-62.1-16-89.8,0L102.3,223.6c-27.7,16-44.9,45.8-44.9,77.8v421.2c0,32,17.2,61.8,44.9,77.8L467.1,1011c13.8,8,29.4,12,44.9,12c15.5,0,31.1-4,44.9-12l152.5-88c27.7-16,44.9-45.8,44.9-77.8V512c0,0,0,0,0-0.1c0-3.8-0.7-7.7-2.3-11.4c0,0,0,0,0,0c-0.2-0.6-0.5-1.2-0.8-1.7c0,0,0,0,0,0c-0.3-0.6-0.6-1.1-0.9-1.7c-2.9-5-7-8.8-11.7-11.4L527,363.5c-9.3-5.4-20.7-5.4-29.9,0L299.7,477.4L117.2,372.1v-70.7c0-10.7,5.7-20.6,15-25.9L497,64.9c9.2-5.3,20.7-5.3,29.9,0l364.8,210.6c9.2,5.3,15,15.3,15,25.9v421.2c0,10.7-5.7,20.6-15,25.9l-70.9,40.9c-14.3,8.3-19.2,26.6-11,40.9c8.3,14.3,26.6,19.2,40.9,11l70.9-40.9c27.7-16,44.9-45.8,44.9-77.8V301.4C966.6,269.4,949.4,239.6,921.7,223.6z M512,424l152.4,88L512,600l-152.5-88L512,424z M497,660.5c4.6,2.7,9.8,4,15,4s10.3-1.3,15-4l167.4-96.7v281.3c0,10.7-5.7,20.6-15,25.9l-152.5,88c-9.2,5.3-20.7,5.3-29.9,0L132.2,748.5c-9.2-5.3-15-15.3-15-25.9V441.3L497,660.5z"
    />
  </svg>
);
