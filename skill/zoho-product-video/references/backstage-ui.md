# Backstage UI style guide (exhibitor module)

The rules every Backstage admin screen in these videos follows. They're taken from the product's own compiled CSS and computed styles (the user's export `index_29_55.html`, "Exhibitors on Website" prototype, 2026-11-03) and agree with the live dashboard measured earlier. Tokens live in `src/ui/backstage.ts`; values are CSS px at the dashboard's 1512 px width, scaled by `ux()` (×2000/1512) to the 2000 px video screen.

## Fonts
- **Zoho Puvi** everywhere in the admin: regular 400, medium 500, semibold 600, bold 700 (`puviregular` / `puvimedium` / `puvisemibold` / `puvibold` in the product). The video loads it as `ZohoPuvi` from `public/fonts/`.
- Non-UI video text (title cards, callouts) uses Puvi 4.5 (`ZohoPuvi45`). The event website and mobile app keep their own fonts (Inter, Plus Jakarta Sans).

## Colors (product variables)
| Use | Value | Variable |
|---|---|---|
| Primary (buttons, links, active items) | `#4757F2` | `--ulx-primary` (hover `#313BCC`) |
| Text / secondary text / light text | `#000000` / `#4B5563` / `#8995A0` | `--ulx-text-color`, `--ulx-secondary-text-color`, `--ulx-light-text-color` |
| Borders: default / inputs | `#E5E7EB` / `#D1D5DB` | `--ulx-default-border-color`, `--ulx-dark-border-color` |
| Table header, section rows | `#F5F8FF` | `--ulx-primary-layer1-bg` |
| Outline-button fill / active sidebar & rail item | `#EDF1FF` / `#E2E8FF` | `--ulx-primary-layer2-bg`, `--ulx-primary-layer3-bg` |
| Row hover / count chip | `#F5F6F8` / `#F2F3F5` | `--ulx-layer1-bg`, `--ulx-layer2-bg` |
| Success pill ("Shown", "Approved") | bg `#DCFCE7`, text `#166534` | `--ulx-success-bg-color` |
| Delete / danger text | `#CF1322` | `--danger` |
| Top bar / its links | `#0E0C59` / `#EBEAFF` | `--ulx-topbar-link-color` |
| LIVE badge | bg `#BBF7D0`, text `#15803D` | |
| Exhibitor Pro badge | `#FFECAD` | |
| Toggle on / off | `#4CAF50` / `#D4DDE7` | `--ulx-toggle-before-bg` |

## Type scale (size / line-height / weight / color)
| Element | Style |
|---|---|
| Page title ("Exhibitors (14)") | 20 / 28 · medium · black |
| Settings section title | 16 / 24 · medium |
| Section description | 13 / 20 · regular · `#4B5563` |
| Tabs | 15 / 22 · regular; active in primary with a 2 px underline, 12 px below the label |
| Table cell | 14 / 22 · regular |
| Table header, buttons | 14 / 22 · medium |
| Exhibitor name in a row | 15 / 22 · medium |
| Secondary cell text (price) | 14 / 22 · regular · `#4B5563` |
| Links ("Exhibitor Profile", "Advanced Search") | 13–14 · medium · primary |
| Sidebar item / group label | 13 / 20 regular (active: medium, primary) / 12 semibold uppercase `#4B5563` |
| Rail label | 11 / 16 regular (active: medium, primary) |
| Pill / count chip / badge | 12 medium / 11 medium / 11 regular |
| Top bar: event name / date / links | 18 medium white / 13 regular white / 14 medium `#EBEAFF` |

## Layout
- Top bar 64 · rail 80 wide (items 64 tall) · sidebar 240 wide (items 32 tall, 36 apart, inset 16, radius 6).
- Page content starts at x 344 (24 px into the main area). Page title at y 80; toolbar row 18 px below the title; table 17 px below the toolbar.
- Settings sections are about 32 px apart, separated by a 1 px `#E5E7EB` line.

## Components
| Component | Metrics |
|---|---|
| Primary button | 32 tall · radius 6 · 12 px side padding · primary fill · white 14 medium |
| Outline / icon button, dropdown, input | 32 tall · radius 6 · white · 1 px inset ring `#D1D5DB` (icon button 40 wide; dropdown 8 px left padding, 13 px text) |
| Secondary button (e.g. Export) | `#EDF1FF` fill · primary text · radius 6 |
| Table header | 52 tall · `#F5F8FF` · 16 px cell padding · 1 px `#E5E7EB` bottom border |
| Table row | 80 tall · 16 px cell padding · 1 px `#E5E7EB` bottom border · hover `#F5F6F8` |
| Pill | 22 tall · fully rounded · 9 px side padding |
| Exhibitor Pro badge | 20 tall · radius 32 · icon at left (25 px left padding) |
| Count chip | 18 tall · radius 9 · 6 px side padding |
| Toggle | 40 × 20 · fully rounded · white knob |
| Info banner | radius 6 · `#EFF6FF` fill |
