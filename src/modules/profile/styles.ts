export const BROCHURE_CSS = `
:root {
  --ink-navy: #0B1F3A;
  --hero-abyss: #061326;
  --cobalt-gt: #005B9E;
  --gantry-amber: #B34A00;
  --hero-gantry: #D95B00;
  --sky-accent: #38BDF8;
  --surface-paper: #FFFFFF;
  --canvas-mineral: #F4F6F8;
  --ink-slate: #44556B;
  --rule-grid: #CBD5E1;
  --shadow-arch: 0 18px 40px -12px rgba(6, 19, 38, 0.24), 0 6px 16px -6px rgba(6, 19, 38, 0.12);
  --shadow-soft: 0 10px 26px -8px rgba(6, 19, 38, 0.14), 0 3px 10px -4px rgba(6, 19, 38, 0.08);
}

@page {
  size: A4 portrait;
  margin: 0;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}

html, body {
  width: 210mm;
  background: var(--surface-paper);
  color: var(--ink-navy);
  font-family: "Be Vietnam Pro", "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif;
  font-size: 9.5pt;
  line-height: 1.56;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4, .font-display {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
  letter-spacing: -0.025em;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

img.logo-img {
  object-fit: contain;
}

.sheet {
  width: 210mm;
  height: 297mm;
  position: relative;
  overflow: hidden;
  background: var(--surface-paper);
  page-break-after: always;
  break-after: page;
}

.sheet:last-child {
  page-break-after: auto;
  break-after: auto;
}

.card, .kpi-box, .org-node, .matrix-cell, .gate-card, .service-cap, .partner-card, .quad-card, .pillar-card, figure {
  break-inside: avoid;
  page-break-inside: avoid;
}

.horizon-rule {
  height: 2.5px;
  background: linear-gradient(90deg, var(--cobalt-gt) 0%, var(--sky-accent) 48%, var(--hero-gantry) 100%);
}

/* =========================================================
   RUNNING HEADERS & BOTTOM LOCKS
   ========================================================= */
.running-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 18mm;
  padding: 8mm 16mm 0;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 10;
}

.rh-pill-wrap {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.rh-edge-tab {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 16mm;
  height: 2.6mm;
  background: var(--hero-gantry);
}

.rh-edge-tab.left {
  left: -16mm;
  clip-path: polygon(0 0, 100% 0, 90% 100%, 0 100%);
}

.rh-edge-tab.right {
  right: -16mm;
  clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%);
}

.rh-accent-bar {
  position: absolute;
  top: -3.2mm;
  height: 1.5mm;
  width: 26mm;
  background: var(--hero-gantry);
}

.rh-accent-bar.left {
  left: 8mm;
  clip-path: polygon(0 0, 100% 0, 92% 100%, 0 100%);
}

.rh-accent-bar.right {
  right: 8mm;
  clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%);
}

.rh-pill {
  width: 26px;
  height: 26px;
  border-radius: 9999px;
  background: var(--ink-navy);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 8.5pt;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
  border: 2px solid #FFFFFF;
  box-shadow: 0 2px 6px rgba(6, 19, 38, 0.18);
  position: relative;
  z-index: 2;
}

.rh-line {
  flex: 1;
  height: 1.5px;
  background: linear-gradient(90deg, var(--cobalt-gt), var(--ink-navy));
  opacity: 0.78;
}

.rh-label {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 8pt;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-slate);
  white-space: nowrap;
}

.rh-label strong {
  color: var(--ink-navy);
  font-weight: 800;
}

.rh-light .rh-line {
  background: linear-gradient(90deg, rgba(255,255,255,0.65), rgba(56,189,248,0.65));
}

.rh-light .rh-label {
  color: rgba(255,255,255,0.75);
}

.rh-light .rh-label strong {
  color: #FFFFFF;
}

.bottom-lock {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 8;
}

.bottom-lock-accent {
  height: 2mm;
  background: linear-gradient(90deg, var(--hero-gantry) 0%, var(--sky-accent) 55%, var(--cobalt-gt) 100%);
}

.bottom-lock-navy {
  height: 9.2mm;
  background: var(--ink-navy);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16mm;
  color: rgba(255, 255, 255, 0.78);
  font-size: 7pt;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
}

.bottom-lock-navy strong {
  color: #FFFFFF;
}

/* =========================================================
   PAGE 01: FRONT COVER
   ========================================================= */
.cover-top-brand {
  position: relative;
  z-index: 3;
  padding: 13mm 16mm 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cover-logo-wrap {
  width: 58mm;
  height: 34mm;
  display: flex;
  align-items: center;
}

.cover-year-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1.5px solid var(--cobalt-gt);
  color: var(--ink-navy);
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 8.5pt;
  letter-spacing: 0.08em;
  box-shadow: var(--shadow-soft);
}

.cover-year-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: var(--hero-gantry);
}

.cover-stage {
  position: relative;
  height: 150mm;
  margin-top: 4mm;
  z-index: 2;
}

.cover-photo-hex {
  position: absolute;
  top: 4mm;
  right: 0;
  width: 172mm;
  height: 136mm;
  clip-path: polygon(13% 0, 100% 0, 100% 100%, 11% 100%, 0 68%, 0 32%);
  overflow: hidden;
  background: var(--hero-abyss);
  z-index: 2;
  box-shadow: var(--shadow-arch);
}

.cover-photo-hex img {
  object-position: center 72%;
  transform: scale(1.10);
  transform-origin: center 76%;
}

.cover-photo-hex::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 91, 158, 0.22) 0%, rgba(0, 91, 158, 0.04) 48%, rgba(6, 19, 38, 0.14) 100%);
  pointer-events: none;
}

.cover-svg-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.cover-bottom {
  position: relative;
  z-index: 3;
  padding: 6mm 16mm 14mm;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12mm;
}

.cover-title-group {
  flex: 1;
  min-width: 0;
}

.cover-kicker {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 9pt;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cobalt-gt);
  margin-bottom: 3mm;
}

.cover-h1-solid {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 46pt;
  line-height: 0.94;
  color: var(--ink-navy);
  letter-spacing: -0.025em;
  overflow-wrap: break-word;
}

.cover-h1-stroke {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 44pt;
  line-height: 0.98;
  color: transparent;
  -webkit-text-stroke: 2px var(--hero-gantry);
  letter-spacing: 0.01em;
  margin-top: 1.5mm;
  overflow-wrap: break-word;
}

.cover-rule {
  width: 82mm;
  height: 3.5px;
  margin: 5mm 0 4.5mm;
  background: linear-gradient(90deg, var(--cobalt-gt) 0%, var(--sky-accent) 48%, var(--hero-gantry) 100%);
}

.cover-company-name {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 13.5pt;
  color: var(--ink-navy);
  letter-spacing: 0.01em;
}

.cover-address {
  font-size: 8.6pt;
  color: var(--ink-slate);
  margin-top: 1.5mm;
  max-width: 106mm;
  line-height: 1.46;
}

.cover-meta-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 3.5mm;
}

.cover-meta-pill {
  font-size: 7.8pt;
  font-weight: 600;
  color: var(--ink-navy);
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  padding: 2.5px 9px;
  border-radius: 9999px;
}

.cover-qr-card {
  width: 34mm;
  flex-shrink: 0;
  padding: 2.5px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--cobalt-gt), var(--sky-accent), var(--hero-gantry));
  box-shadow: var(--shadow-soft);
}

.cover-qr-inner {
  background: #FFFFFF;
  border-radius: 10px;
  padding: 3mm;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.2mm;
}

.cover-qr-svg {
  width: 24mm;
  height: 24mm;
}

.cover-qr-svg svg {
  width: 100%;
  height: 100%;
  display: block;
}

.cover-qr-tag {
  width: 100%;
  text-align: center;
  background: var(--ink-navy);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 700;
  font-size: 7.2pt;
  letter-spacing: 0.08em;
  padding: 3.5px 4px;
  border-radius: 5px;
}

/* =========================================================
   PAGE 02: TABLE OF CONTENTS
   ========================================================= */
.toc-wedge-navy {
  position: absolute;
  top: 0;
  left: 0;
  width: 68mm;
  height: 58mm;
  background: var(--ink-navy);
  clip-path: polygon(0 0, 100% 0, 0 100%);
  z-index: 1;
}

.toc-wedge-mineral {
  position: absolute;
  top: 0;
  left: 0;
  width: 112mm;
  height: 120mm;
  background: var(--canvas-mineral);
  clip-path: polygon(0 0, 100% 0, 0 100%);
  z-index: 0;
}

.toc-banner-ribbon {
  position: relative;
  z-index: 3;
  margin: 22mm 0 0 10mm;
  height: 24mm;
  background: linear-gradient(95deg, var(--hero-gantry) 0%, var(--gantry-amber) 34%, var(--cobalt-gt) 100%);
  clip-path: polygon(5% 0, 100% 0, 100% 100%, 0 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16mm 0 24mm;
  color: #FFFFFF;
  box-shadow: var(--shadow-soft);
}

.toc-banner-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 23pt;
  letter-spacing: 0.02em;
}

.toc-banner-sub {
  font-size: 8.5pt;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.9;
}

.toc-hero-photo {
  position: relative;
  z-index: 2;
  margin: 7mm 16mm 0;
  height: 76mm;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--rule-grid);
  box-shadow: var(--shadow-soft);
}

.toc-hero-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 14px 6px;
  background: linear-gradient(0deg, rgba(6, 19, 38, 0.92) 0%, rgba(6, 19, 38, 0.45) 55%, transparent 100%);
  color: #FFFFFF;
  font-size: 8pt;
  font-weight: 500;
  display: flex;
  justify-content: space-between;
}

.toc-grid {
  position: relative;
  z-index: 2;
  margin: 7.5mm 16mm 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(9, auto);
  grid-auto-flow: column;
  gap: 0 14mm;
}

.toc-item {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
  padding: 2.3mm 0 1.8mm;
  border-bottom: 1px solid var(--rule-grid);
}

.toc-item-label {
  font-size: 8.8pt;
  font-weight: 600;
  color: var(--ink-navy);
  line-height: 1.3;
  letter-spacing: 0.01em;
}

.toc-item-sub {
  display: block;
  font-size: 7.3pt;
  font-weight: 400;
  color: var(--ink-slate);
  margin-top: 1px;
}

.toc-page-pill {
  flex-shrink: 0;
  min-width: 11mm;
  height: 7.5mm;
  background: var(--ink-navy);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 9pt;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
}

.toc-item:nth-child(-n+8) .toc-page-pill {
  background: var(--cobalt-gt);
}

/* =========================================================
   PAGE 03: OPEN LETTER
   ========================================================= */
.letter-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.letter-backdrop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(6,19,38,0.52) 0%, rgba(6,19,38,0.32) 45%, rgba(6,19,38,0.72) 100%);
}

.letter-ribbon {
  position: relative;
  z-index: 4;
  margin-top: 23mm;
  height: 22mm;
  background: linear-gradient(90deg, rgba(217, 91, 0, 0.96) 0%, rgba(179, 74, 0, 0.96) 45%, rgba(0, 91, 158, 0.94) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  box-shadow: 0 10px 26px rgba(6, 19, 38, 0.35);
}

.letter-ribbon h2 {
  font-size: 22pt;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.letter-ribbon span {
  font-size: 7.8pt;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  opacity: 0.9;
}

.letter-card-frame {
  position: relative;
  z-index: 3;
  width: 152mm;
  margin: -22mm auto 0;
  padding-top: 23.5mm;
  padding-bottom: 13mm;
  background: rgba(6, 19, 38, 0.89);
  border-left: 1.5px solid rgba(255, 255, 255, 0.72);
  border-right: 1.5px solid rgba(255, 255, 255, 0.72);
  box-shadow: 0 24px 56px rgba(6, 19, 38, 0.55);
  color: #F1F5F9;
}

.letter-body {
  padding: 5mm 14mm 4mm;
  font-size: 9.4pt;
  line-height: 1.66;
}

.letter-salutation {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 700;
  font-size: 10.5pt;
  color: #FFFFFF;
  margin-bottom: 3.5mm;
}

.letter-body p {
  margin-bottom: 3.8mm;
  text-align: justify;
  color: #E2E8F0;
}

.letter-highlight-strip {
  margin: 4.5mm 0;
  padding: 3.5mm 5mm;
  border-left: 3px solid var(--hero-gantry);
  background: rgba(0, 91, 158, 0.28);
  border-radius: 0 8px 8px 0;
  font-size: 8.8pt;
  color: #FFFFFF;
  font-weight: 500;
}

.letter-signature {
  margin-top: 6mm;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 4mm;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.letter-sig-block {
  text-align: center;
  min-width: 58mm;
}

.letter-sig-role {
  font-size: 8.5pt;
  color: var(--sky-accent);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.letter-sig-name {
  margin-top: 8mm;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 12pt;
  font-weight: 800;
  color: #FFFFFF;
  letter-spacing: 0.03em;
}

/* =========================================================
   PAGE 04: COMPANY LEGAL PROFILE
   ========================================================= */
.legal-top-wedge {
  position: absolute;
  top: 0;
  left: 0;
  width: 148mm;
  height: 76mm;
  background: var(--canvas-mineral);
  clip-path: polygon(0 0, 100% 0, 62% 100%, 0 100%);
  z-index: 1;
}

.legal-top-navy-corner {
  position: absolute;
  top: 0;
  left: 0;
  width: 44mm;
  height: 44mm;
  background: var(--ink-navy);
  clip-path: polygon(0 0, 100% 0, 0 100%);
  z-index: 2;
}

.legal-top-amber-slash {
  position: absolute;
  top: 0;
  left: 96mm;
  width: 68mm;
  height: 76mm;
  background: var(--hero-gantry);
  clip-path: polygon(74% 0, 100% 0, 26% 100%, 0 100%);
  z-index: 0;
}

.legal-header-block {
  position: relative;
  z-index: 3;
  padding: 23mm 16mm 0;
}

.legal-header-block h2 {
  font-size: 25pt;
  font-weight: 800;
  line-height: 1.08;
  color: var(--cobalt-gt);
}

.legal-header-bar {
  width: 44mm;
  height: 3.5px;
  margin-top: 3.5mm;
  background: var(--hero-gantry);
}

/* Slightly tightened vertical rhythm so Page 04 fits companyPhone + optional legalExtras cleanly without A4 overflow (Test.md S2) */
.legal-navy-band {
  position: relative;
  margin-top: 6mm;
  height: 146mm;
  background: linear-gradient(155deg, var(--ink-navy) 0%, #07284E 60%, var(--cobalt-gt) 100%);
  z-index: 1;
  padding: 11mm 16mm 9mm;
  color: #FFFFFF;
}

.legal-watermark {
  position: absolute;
  inset: 0;
  opacity: 0.075;
  mix-blend-mode: luminosity;
  pointer-events: none;
  z-index: 0;
}

.legal-medallion {
  position: absolute;
  top: -19mm;
  right: 18mm;
  width: 38mm;
  height: 38mm;
  border-radius: 9999px;
  background: #FFFFFF;
  border: 4px solid var(--hero-gantry);
  box-shadow: 0 0 0 3px #FFFFFF, var(--shadow-arch);
  padding: 5mm;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
}

.legal-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 7mm 12mm;
  margin-top: 10mm;
}

.legal-field {
  padding-bottom: 4mm;
  border-bottom: 1px dotted rgba(255, 255, 255, 0.32);
}

.legal-field-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 2mm;
}

.legal-icon-box {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1.2px solid rgba(56, 189, 248, 0.55);
  background: rgba(255, 255, 255, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sky-accent);
  flex-shrink: 0;
}

.legal-field-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 9pt;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #FFFFFF;
  padding-bottom: 1.5px;
  border-bottom: 1.5px solid var(--hero-gantry);
}

.legal-field-val {
  font-size: 8.7pt;
  line-height: 1.52;
  color: #E2E8F0;
}

.legal-field-val strong {
  color: #FFFFFF;
  font-weight: 700;
}

.legal-extras-strip {
  position: relative;
  z-index: 3;
  margin: 3.5mm 16mm 0;
  padding: 2.5mm 4mm;
  border-radius: 8px;
  border: 1px solid var(--rule-grid);
  background: var(--canvas-mineral);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5mm 8mm;
  max-height: 28mm;
  overflow: hidden;
}

.legal-extra-item {
  font-size: 7.8pt;
  line-height: 1.38;
  color: var(--ink-navy);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.legal-extra-item strong {
  color: var(--cobalt-gt);
  font-weight: 700;
}

.legal-bottom-split {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 63mm;
  z-index: 2;
  overflow: hidden;
  background: var(--hero-gantry);
}

.legal-bottom-photo {
  position: absolute;
  inset: 0;
  width: 150mm;
  clip-path: polygon(0 0, 96% 0, 72% 100%, 0 100%);
  z-index: 2;
}

.legal-bottom-wedge-right {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--cobalt-gt) 0%, var(--ink-navy) 100%);
  clip-path: polygon(82% 0, 100% 0, 100% 100%, 62% 100%);
  z-index: 1;
}

.legal-bottom-badge {
  position: absolute;
  right: 12mm;
  bottom: 8mm;
  z-index: 3;
  text-align: right;
  color: #FFFFFF;
}

/* =========================================================
   PAGE 05: ECOSYSTEM HUB & SPOKE
   ========================================================= */
.eco-header {
  position: relative;
  z-index: 2;
  padding: 23mm 16mm 0;
  text-align: center;
}

.eco-header h2 {
  font-size: 21pt;
  font-weight: 800;
  color: var(--ink-navy);
}

.eco-header p {
  font-size: 8.8pt;
  color: var(--ink-slate);
  max-width: 140mm;
  margin: 2mm auto 0;
}

.eco-hub-zone {
  position: relative;
  margin: 5mm 16mm 0;
  min-height: 102mm;
  padding-bottom: 2mm;
  z-index: 2;
}

.eco-map-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 14px;
  overflow: hidden;
}

.eco-cards-row {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7mm;
  padding-top: 6mm;
}

.eco-card {
  position: relative;
  min-width: 0;
  background: rgba(244, 246, 248, 0.96);
  border: 1px solid var(--rule-grid);
  border-radius: 14px;
  padding: 7mm 3.2mm 4mm;
  text-align: center;
  box-shadow: var(--shadow-soft);
  min-height: 49mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.eco-card-num {
  position: absolute;
  top: -5.5mm;
  left: 50%;
  transform: translateX(-50%);
  width: 11.5mm;
  height: 11.5mm;
  border-radius: 9999px;
  background: var(--hero-gantry);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 11pt;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2.5px solid #FFFFFF;
  box-shadow: 0 4px 10px rgba(6, 19, 38, 0.18);
}

.eco-card:nth-child(2) .eco-card-num {
  background: var(--cobalt-gt);
}

.eco-card:nth-child(3) .eco-card-num {
  background: var(--ink-navy);
}

.eco-card-tag {
  font-size: 7pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--cobalt-gt);
}

.eco-card-name {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 7.7pt;
  line-height: 1.25;
  color: var(--ink-navy);
  margin-top: 1.5mm;
  overflow-wrap: break-word;
}

.eco-card-role {
  font-size: 7.8pt;
  font-weight: 600;
  color: var(--gantry-amber);
  margin-top: 1mm;
}

.eco-card-desc {
  font-size: 7.6pt;
  color: var(--ink-slate);
  line-height: 1.42;
  margin-top: 1.5mm;
}

.eco-card-metric {
  margin-top: 2mm;
  padding-top: 2mm;
  border-top: 1px dashed var(--rule-grid);
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 7.4pt;
  line-height: 1.3;
  color: var(--ink-navy);
  overflow-wrap: break-word;
}

.eco-circuit-svg {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 16mm;
  display: block;
}

.eco-hub-capsule {
  position: relative;
  z-index: 3;
  width: 124mm;
  height: 13.5mm;
  margin: -1mm auto 0;
  padding: 0 8mm;
  border-radius: 9999px;
  background: linear-gradient(95deg, var(--hero-abyss) 0%, var(--ink-navy) 52%, var(--cobalt-gt) 100%);
  border: 2px solid var(--sky-accent);
  box-shadow: var(--shadow-arch);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 9.8pt;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.eco-lower-split {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 132mm;
  overflow: hidden;
  z-index: 2;
}

.eco-lower-left-photo {
  position: absolute;
  top: 0;
  left: 0;
  width: 112mm;
  height: 76mm;
  clip-path: polygon(0 0, 74% 0, 100% 38%, 68% 100%, 0 100%);
  overflow: hidden;
  z-index: 2;
}

.eco-lower-navy-stripe {
  position: absolute;
  top: 0;
  left: 69mm;
  width: 34mm;
  height: 36mm;
  background: var(--ink-navy);
  clip-path: polygon(0 0, 22% 0, 100% 100%, 78% 100%);
  z-index: 3;
}

.eco-lower-ribbon {
  position: absolute;
  top: 7mm;
  right: 0;
  width: 120mm;
  height: 13mm;
  background: linear-gradient(90deg, var(--hero-gantry), var(--gantry-amber));
  clip-path: polygon(7% 0, 100% 0, 100% 100%, 0 100%);
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 8mm;
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 9.8pt;
  letter-spacing: 0.04em;
}

.eco-quote-box {
  position: absolute;
  top: 23mm;
  right: 16mm;
  width: 82mm;
  z-index: 4;
}

.eco-quote-mark {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 28pt;
  font-weight: 800;
  line-height: 0.8;
  color: var(--cobalt-gt);
}

.eco-quote-text {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-style: italic;
  font-weight: 700;
  font-size: 11.2pt;
  color: var(--ink-navy);
  margin-top: 1.5mm;
}

.eco-lower-right-photo {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 146mm;
  height: 82mm;
  clip-path: polygon(34% 0, 100% 0, 100% 100%, 0 100%);
  overflow: hidden;
  z-index: 2;
}

.eco-lower-bottom-wedge {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 96mm;
  height: 60mm;
  background: linear-gradient(135deg, var(--ink-navy) 0%, var(--cobalt-gt) 100%);
  clip-path: polygon(0 0, 92% 0, 44% 100%, 0 100%);
  z-index: 1;
}

/* =========================================================
   PAGE 06: KPI & OPERATIONAL PILLARS
   ========================================================= */
.kpi-top-split {
  position: relative;
  margin-top: 20mm;
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  height: 78mm;
  border-top: 1px solid var(--rule-grid);
  border-bottom: 3px solid var(--hero-gantry);
}

.kpi-top-photo {
  position: relative;
  overflow: hidden;
}

.kpi-top-dark {
  background: linear-gradient(155deg, var(--hero-abyss) 0%, var(--ink-navy) 100%);
  color: #FFFFFF;
  padding: 5mm 7mm;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4mm;
  align-content: center;
}

.kpi-box {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 10px;
  padding: 3.5mm 3mm;
}

.kpi-num {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 16pt;
  font-weight: 800;
  color: var(--sky-accent);
  line-height: 1.05;
}

.kpi-box:nth-child(even) .kpi-num {
  color: #FDBA74;
}

.kpi-label {
  font-size: 7.4pt;
  font-weight: 700;
  color: #FFFFFF;
  margin-top: 1mm;
}

.kpi-sub {
  font-size: 6.7pt;
  color: #CBD5E1;
  line-height: 1.3;
  margin-top: 1px;
}

.kpi-intro-bar {
  padding: 5.5mm 16mm 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8mm;
}

.kpi-intro-bar h2 {
  font-size: 18.5pt;
  font-weight: 800;
  color: var(--ink-navy);
}

.pillars-grid {
  padding: 5mm 16mm 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6mm 10mm;
}

.pillar-card {
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  border-top: 3px solid var(--cobalt-gt);
  border-radius: 12px;
  padding: 5mm 5.5mm;
}

.pillar-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 2.5mm;
  border-bottom: 1px solid var(--rule-grid);
  margin-bottom: 2.5mm;
}

.pillar-icon-ring {
  width: 30px;
  height: 30px;
  border-radius: 9999px;
  background: var(--ink-navy);
  color: #FFFFFF;
  border: 2px solid var(--sky-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 9.4pt;
  font-weight: 800;
  color: var(--ink-navy);
  line-height: 1.28;
}

.pillar-bullets {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2.2mm;
}

.pillar-bullets li {
  position: relative;
  padding-left: 11px;
  font-size: 8.1pt;
  color: var(--ink-slate);
  line-height: 1.44;
}

.pillar-bullets li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 5.5px;
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background: var(--hero-gantry);
}

.pillar-photo-cell {
  position: relative;
  padding: 3mm 3mm 0 0;
}

.pillar-photo-offset {
  position: relative;
  width: 100%;
  height: 67mm;
}

.pillar-photo-offset::before {
  content: "";
  position: absolute;
  inset: 0;
  transform: translate(3mm, 3mm);
  border-radius: 28px 4px 28px 4px;
  background: linear-gradient(135deg, var(--cobalt-gt), var(--ink-navy));
  z-index: 1;
}

.pillar-photo-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  border-radius: 28px 4px 28px 4px;
  overflow: hidden;
  border: 2px solid #FFFFFF;
  box-shadow: var(--shadow-soft);
}

/* =========================================================
   PAGE 07: VISION & MISSION
   ========================================================= */
.vm-sheet .running-header {
  left: 84mm;
  padding-left: 6mm;
}

.vm-left-photo {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 68mm;
  z-index: 1;
  overflow: hidden;
}

.vm-left-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(6, 19, 38, 0.25) 0%, transparent 35%, rgba(6, 19, 38, 0.4) 100%);
}

.vm-vertical-ribbon {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 68mm;
  width: 11mm;
  background: linear-gradient(180deg, var(--hero-gantry) 0%, var(--gantry-amber) 55%, var(--cobalt-gt) 100%);
  z-index: 2;
}

.vm-hairline {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 84mm;
  width: 1px;
  background: var(--rule-grid);
  z-index: 2;
}

.vm-right-pane {
  position: relative;
  z-index: 3;
  margin-left: 88mm;
  padding: 25mm 16mm 0 6mm;
}

.vm-heading {
  font-size: 27pt;
  font-weight: 800;
  line-height: 1.08;
  color: var(--cobalt-gt);
}

.vm-heading span {
  color: var(--ink-navy);
}

.vm-block {
  position: relative;
  margin-top: 12mm;
}

.vm-medallion {
  position: absolute;
  left: -45mm;
  top: -7mm;
  width: 40mm;
  height: 40mm;
  border-radius: 9999px;
  border: 5px solid var(--ink-navy);
  box-shadow: 0 0 0 3px #FFFFFF, var(--shadow-arch);
  overflow: hidden;
  background: #FFFFFF;
  z-index: 5;
}

.vm-medallion-ring {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 3px solid #FFFFFF;
  pointer-events: none;
  z-index: 2;
}

.vm-pill-bar {
  height: 11.5mm;
  border-radius: 0 9999px 9999px 0;
  background: linear-gradient(90deg, var(--ink-navy) 0%, var(--cobalt-gt) 100%);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  padding-left: 7mm;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 12pt;
  letter-spacing: 0.05em;
  box-shadow: var(--shadow-soft);
}

.vm-pill-bar.amber {
  background: linear-gradient(90deg, var(--hero-gantry) 0%, var(--cobalt-gt) 100%);
}

.vm-copy {
  margin-top: 4.5mm;
  padding-left: 3mm;
  font-size: 9.2pt;
  line-height: 1.62;
  color: var(--ink-slate);
  text-align: justify;
}

.vm-strategy-box {
  margin-top: 12mm;
  padding-top: 6mm;
  border-top: 2px solid var(--ink-navy);
}

.vm-strategy-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 10.5pt;
  font-weight: 800;
  color: var(--ink-navy);
  margin-bottom: 4mm;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.vm-strategy-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4mm;
}

.vm-strat-item {
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  border-left: 3px solid var(--hero-gantry);
  border-radius: 8px;
  padding: 3.2mm 3.8mm;
}

.vm-strat-item strong {
  display: block;
  font-size: 8.3pt;
  color: var(--ink-navy);
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
}

.vm-strat-item p {
  font-size: 7.6pt;
  color: var(--ink-slate);
  line-height: 1.4;
  margin-top: 1mm;
}

/* =========================================================
   PAGE 08: CORE VALUES + ARCH WINDOW
   ========================================================= */
.cv-side-backdrop {
  position: absolute;
  inset: 0;
  opacity: 0.09;
  filter: grayscale(100%);
  z-index: 0;
}

.cv-header {
  position: relative;
  z-index: 2;
  padding: 23mm 16mm 0;
  text-align: center;
}

.cv-header h2 {
  font-size: 23pt;
  font-weight: 800;
  color: var(--ink-navy);
}

.cv-header-rule {
  width: 52mm;
  height: 3px;
  margin: 3mm auto 0;
  background: linear-gradient(90deg, var(--cobalt-gt), var(--sky-accent), var(--hero-gantry));
}

.cv-dark-panel {
  position: relative;
  z-index: 2;
  width: 168mm;
  height: 243mm;
  margin: 7mm auto 0;
  background: linear-gradient(175deg, var(--hero-abyss) 0%, var(--ink-navy) 52%, var(--cobalt-gt) 100%);
  padding: 10mm 11mm 0;
  color: #FFFFFF;
  box-shadow: var(--shadow-arch);
  overflow: hidden;
}

.cv-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7mm 10mm;
  position: relative;
  z-index: 2;
}

.cv-cell-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 2.2mm;
  border-bottom: 1px solid rgba(255, 255, 255, 0.36);
}

.cv-icon {
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background: rgba(217, 91, 0, 0.92);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cv-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 11pt;
  font-weight: 800;
  color: #FFFFFF;
}

.cv-desc {
  margin-top: 2.5mm;
  font-size: 8.3pt;
  line-height: 1.54;
  color: #E2E8F0;
}

.cv-arch-wrap {
  position: absolute;
  bottom: -2mm;
  left: 50%;
  transform: translateX(-50%);
  width: 148mm;
  height: 77mm;
  z-index: 3;
}

.cv-arch-outer {
  position: absolute;
  inset: 0;
  border-radius: 150mm 150mm 0 0;
  border-top: 11mm solid var(--hero-gantry);
  border-left: 11mm solid var(--hero-gantry);
  border-right: 11mm solid var(--hero-gantry);
  overflow: hidden;
  background: var(--ink-navy);
}

.cv-arch-white-ring {
  position: absolute;
  top: -15mm;
  left: -4mm;
  right: -4mm;
  bottom: 0;
  border-radius: 160mm 160mm 0 0;
  border-top: 1.5px solid rgba(255, 255, 255, 0.8);
  border-left: 1.5px solid rgba(255, 255, 255, 0.8);
  border-right: 1.5px solid rgba(255, 255, 255, 0.8);
  pointer-events: none;
}

/* =========================================================
   PAGE 09: WHY CHOOSE US (3x2 DIAMOND MATRIX)
   ========================================================= */
.why-header {
  padding: 24mm 16mm 7mm;
}

.why-header h2 {
  font-size: 22pt;
  font-weight: 800;
  color: var(--cobalt-gt);
}

.why-rule {
  width: 72mm;
  height: 3.5px;
  margin: 3mm 0 3.5mm;
  background: linear-gradient(90deg, var(--hero-gantry), var(--cobalt-gt));
}

.why-header p {
  font-size: 9pt;
  color: var(--ink-slate);
  max-width: 158mm;
}

.why-matrix-band {
  position: relative;
  background: linear-gradient(160deg, var(--hero-abyss) 0%, var(--ink-navy) 70%, #0E315D 100%);
  padding: 11mm 16mm;
  color: #FFFFFF;
}

.why-matrix-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

.why-cell {
  padding: 7mm 6mm;
  text-align: center;
  border-right: 1px solid rgba(255, 255, 255, 0.28);
  border-bottom: 1px solid rgba(255, 255, 255, 0.28);
}

.why-cell:nth-child(3n) {
  border-right: none;
}

.why-cell:nth-child(n+4) {
  border-bottom: none;
}

.why-circle-icon {
  width: 14mm;
  height: 14mm;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  background: rgba(0, 91, 158, 0.35);
  margin: 0 auto 3.5mm;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
}

.why-cell-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 9.1pt;
  font-weight: 800;
  text-transform: uppercase;
  color: #FFFFFF;
  line-height: 1.3;
  min-height: 9mm;
  display: flex;
  align-items: center;
  justify-content: center;
}

.why-cell-desc {
  margin-top: 2.5mm;
  font-size: 8.1pt;
  line-height: 1.52;
  color: #CBD5E1;
}

.why-diamond {
  position: absolute;
  width: 9px;
  height: 9px;
  background: #FFFFFF;
  transform: translate(-50%, -50%) rotate(45deg);
  top: 50%;
  z-index: 3;
  box-shadow: 0 0 0 3px var(--hero-gantry);
}

.why-diamond.d1 { left: 33.333%; }
.why-diamond.d2 { left: 66.666%; }

.why-bottom-panorama {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 76mm;
  overflow: hidden;
}

.why-bottom-panorama img {
  filter: grayscale(100%) contrast(1.06) brightness(1.08);
  opacity: 0.38;
}

.why-bottom-fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.22) 45%, rgba(11,31,58,0.12) 100%);
}

/* =========================================================
   PAGE 10: QUALITY MANAGEMENT & 4-STEP HUB QUADRANT
   ========================================================= */
.qm-header {
  padding: 23mm 16mm 6mm;
}

.qm-header h2 {
  font-size: 22pt;
  font-weight: 800;
  color: var(--cobalt-gt);
}

.qm-band {
  position: relative;
  height: 170mm;
  background: linear-gradient(165deg, var(--ink-navy) 0%, #0A2E5A 100%);
  padding: 13mm 16mm;
  overflow: hidden;
}

.qm-quad-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8mm;
  height: 100%;
}

.quad-card {
  position: relative;
  background: #FFFFFF;
  padding: 7mm 6.5mm;
  box-shadow: 0 18px 36px rgba(6, 19, 38, 0.34);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.quad-badge {
  position: absolute;
  width: 13mm;
  height: 13mm;
  background: var(--hero-gantry);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 11.5pt;
  display: flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
}

.quad-card.tl .quad-badge { top: 0; left: 0; border-radius: 0 0 22px 0; }
.quad-card.tr .quad-badge { top: 0; right: 0; border-radius: 0 0 0 22px; background: var(--cobalt-gt); }
.quad-card.bl .quad-badge { bottom: 0; left: 0; border-radius: 0 22px 0 0; background: var(--cobalt-gt); }
.quad-card.br .quad-badge { bottom: 0; right: 0; border-radius: 22px 0 0 0; }

.quad-card.tl { padding-right: 17mm; padding-bottom: 11mm; }
.quad-card.bl { padding-right: 17mm; padding-top: 11mm; }
.quad-card.tr { padding-left: 17mm; padding-bottom: 11mm; }
.quad-card.br { padding-left: 17mm; padding-top: 11mm; }

.quad-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 10pt;
  font-weight: 800;
  color: var(--ink-navy);
  text-transform: uppercase;
  margin-bottom: 2mm;
}

.quad-desc {
  font-size: 8.2pt;
  line-height: 1.52;
  color: var(--ink-slate);
}

.qm-connector-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 126mm;
  height: 82mm;
  z-index: 1;
  pointer-events: none;
}

.qm-center-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 37mm;
  height: 37mm;
  border-radius: 9999px;
  background: #FFFFFF;
  border: 4.5px solid var(--hero-gantry);
  box-shadow: 0 0 0 3.5px rgba(56, 189, 248, 0.35), 0 18px 36px rgba(6, 19, 38, 0.45);
  padding: 4.5mm;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qm-bottom-quote {
  position: relative;
  height: 75mm;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.qm-bottom-quote-bg {
  position: absolute;
  inset: 0;
  opacity: 0.2;
  filter: grayscale(100%);
}

.qm-bottom-quote-inner {
  position: relative;
  z-index: 2;
  padding: 0 16mm;
}

.qm-quote-vi {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 20pt;
  font-weight: 800;
  color: var(--ink-navy);
  letter-spacing: 0.03em;
}

.qm-quote-en {
  font-size: 10pt;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--cobalt-gt);
  margin-top: 2mm;
}

/* =========================================================
   PAGE 11: ORG CHART & HUMAN PICTOGRAMS
   ========================================================= */
.org-halftone {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 165mm;
  background-image: radial-gradient(rgba(0, 91, 158, 0.14) 2px, transparent 2px);
  background-size: 11px 11px;
  mask-image: radial-gradient(ellipse at 70% 25%, #000 10%, transparent 72%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 25%, #000 10%, transparent 72%);
  z-index: 0;
}

.org-header {
  position: relative;
  z-index: 2;
  padding: 23mm 16mm 4mm;
  text-align: center;
}

.org-header h2 {
  font-size: 22pt;
  font-weight: 800;
  color: var(--cobalt-gt);
}

.org-tree {
  position: relative;
  z-index: 2;
  padding: 3mm 14mm 0;
}

.org-director {
  width: 78mm;
  margin: 0 auto;
  padding: 4.5mm 6mm;
  border-radius: 12px;
  background: linear-gradient(120deg, var(--hero-abyss) 0%, var(--ink-navy) 60%, var(--cobalt-gt) 100%);
  color: #FFFFFF;
  text-align: center;
  box-shadow: var(--shadow-soft);
}

.org-director strong {
  display: block;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 11pt;
  font-weight: 800;
}

.org-director span {
  font-size: 7.8pt;
  color: var(--sky-accent);
  font-weight: 600;
}

.org-depts-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3.5mm;
  margin-top: 10.5mm;
}

.org-dept-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3.2mm;
}

.org-dept-pill {
  width: 100%;
  min-height: 14.5mm;
  border-radius: 9px;
  background: var(--hero-gantry);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 7.8pt;
  font-weight: 800;
  text-align: center;
  padding: 2.5mm 2mm;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1.25;
  box-shadow: 0 6px 14px rgba(217, 91, 0, 0.22);
}

.org-dept-col:nth-child(2) .org-dept-pill,
.org-dept-col:nth-child(4) .org-dept-pill {
  background: var(--cobalt-gt);
  box-shadow: 0 6px 14px rgba(0, 91, 158, 0.22);
}

.org-sub-node {
  width: 100%;
  min-height: 14.5mm;
  border-radius: 8px;
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  color: var(--ink-navy);
  font-size: 7.5pt;
  font-weight: 700;
  text-align: center;
  padding: 2.2mm 1.5mm;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1.28;
}

.org-arrow-down {
  width: 1.5px;
  height: 5mm;
  background: var(--ink-slate);
  position: relative;
}

.org-arrow-down::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: -2.5px;
  border-left: 3.2px solid transparent;
  border-right: 3.2px solid transparent;
  border-top: 4px solid var(--ink-slate);
}

.org-mid-stats {
  position: relative;
  z-index: 2;
  margin: 7.5mm 14mm 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4.5mm;
}

.org-mid-stat-pill {
  background: #FFFFFF;
  border: 1px solid var(--rule-grid);
  border-left: 3.5px solid var(--cobalt-gt);
  border-radius: 9px;
  padding: 3.2mm 4mm;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 6px 14px rgba(6, 19, 38, 0.06);
}

.org-mid-stat-pill:nth-child(2) {
  border-left-color: var(--hero-gantry);
}

.org-mid-stat-pill strong {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 13pt;
  font-weight: 800;
  color: var(--ink-navy);
  line-height: 1;
  flex-shrink: 0;
}

.org-mid-stat-pill span {
  font-size: 7.4pt;
  font-weight: 600;
  color: var(--ink-slate);
  line-height: 1.3;
}

.org-staff-banner {
  position: absolute;
  bottom: 10mm;
  left: 0;
  right: 0;
  height: 100mm;
  background: linear-gradient(155deg, var(--hero-abyss) 0%, var(--ink-navy) 60%, var(--cobalt-gt) 100%);
  color: #FFFFFF;
  padding: 8.5mm 16mm;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.org-staff-copy {
  font-size: 8.8pt;
  line-height: 1.58;
  color: #E2E8F0;
}

.org-staff-copy strong {
  color: #FFFFFF;
}

.org-pictograms {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3.5mm 0;
}

/* =========================================================
   PAGE 12: EQUIPMENT & 7-PHOTO COLLAGE
   ========================================================= */
.eq-bg-watermark {
  position: absolute;
  top: 16mm;
  left: 0;
  right: 0;
  height: 82mm;
  opacity: 0.22;
  z-index: 0;
}

.eq-bg-watermark::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255,255,255,0.4) 0%, #FFFFFF 100%);
}

.eq-sheet-card {
  position: relative;
  z-index: 2;
  width: 184mm;
  height: 256mm;
  margin: 22mm auto 0;
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 22px 52px rgba(6, 19, 38, 0.24);
  overflow: hidden;
  border: 1px solid var(--rule-grid);
}

.eq-navy-head {
  background: linear-gradient(115deg, var(--hero-abyss) 0%, var(--ink-navy) 55%, var(--cobalt-gt) 100%);
  padding: 7.5mm 9mm;
  color: #FFFFFF;
}

.eq-navy-head h2 {
  font-size: 19.5pt;
  font-weight: 800;
  color: #FFFFFF;
}

.eq-navy-head p {
  font-size: 8.2pt;
  line-height: 1.52;
  color: #E2E8F0;
  margin-top: 2mm;
}

.eq-rings-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 5.5mm 7mm 4mm;
  gap: 2mm;
}

.eq-ring-item {
  width: 30.5mm;
  text-align: center;
}

.eq-ring-svg {
  width: 20mm;
  height: 20mm;
  margin: 0 auto 2mm;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.eq-ring-label {
  font-size: 7.3pt;
  font-weight: 700;
  color: var(--ink-navy);
  line-height: 1.3;
}

.eq-ring-arrow {
  margin-top: 8.5mm;
  color: var(--hero-gantry);
  font-weight: 800;
  font-size: 11pt;
}

.eq-collage {
  padding: 0 7mm 6mm;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3.5mm;
  height: 162mm;
}

.eq-col-left {
  display: grid;
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 3mm;
  height: 100%;
  min-height: 0;
}

.eq-col-right {
  display: grid;
  grid-template-rows: minmax(0, 1.72fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 3mm;
  height: 100%;
  min-height: 0;
}

.eq-photo-box {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  border: 1.5px solid var(--cobalt-gt);
  border-radius: 6px;
  overflow: hidden;
  background: var(--canvas-mineral);
}

.eq-photo-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 4px 8px;
  background: rgba(6, 19, 38, 0.92);
  color: #FFFFFF;
  font-size: 6.8pt;
  font-weight: 600;
}

/* =========================================================
   PAGE 13: SERVICE 01 CUSTOMS + 4 BORDER GATES
   ========================================================= */
.svc1-top-band {
  position: relative;
  margin-top: 20mm;
  height: 36mm;
  overflow: hidden;
}

.svc1-wedge-navy {
  position: absolute;
  inset: 0;
  background: var(--ink-navy);
  clip-path: polygon(0 0, 74% 0, 62% 100%, 0 100%);
  z-index: 2;
  padding: 6mm 16mm;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #FFFFFF;
}

.svc1-wedge-amber {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--hero-gantry), var(--cobalt-gt));
  clip-path: polygon(74% 0, 100% 0, 100% 100%, 62% 100%);
  z-index: 1;
}

.svc1-eyebrow {
  font-size: 7.8pt;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--sky-accent);
  text-transform: uppercase;
}

.svc1-wedge-navy h2 {
  font-size: 16.5pt;
  font-weight: 800;
  line-height: 1.18;
  margin-top: 1.5mm;
  max-width: 112mm;
}

.svc1-mid-split {
  padding: 6mm 16mm 0;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 7mm;
  align-items: center;
}

.svc1-quote-card {
  background: var(--canvas-mineral);
  border-left: 4px solid var(--hero-gantry);
  border-radius: 0 10px 10px 0;
  padding: 4.5mm 5.5mm;
}

.svc1-quote-card p {
  font-size: 8.6pt;
  color: var(--ink-navy);
  line-height: 1.54;
}

.svc1-cap-pills {
  margin-top: 3mm;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5mm;
}

.svc1-cap-mini {
  background: #FFFFFF;
  border: 1px solid var(--rule-grid);
  border-radius: 6px;
  padding: 2.2mm 3mm;
}

.svc1-cap-mini strong {
  display: block;
  font-size: 7.7pt;
  color: var(--cobalt-gt);
}

.svc1-cap-mini span {
  display: block;
  font-size: 7pt;
  color: var(--ink-slate);
  line-height: 1.35;
}

.svc1-portrait-frame {
  position: relative;
  height: 55mm;
  border-radius: 12px;
  overflow: hidden;
  border: 1.5px solid var(--cobalt-gt);
  box-shadow: var(--shadow-soft);
}

.gates-section {
  padding: 5.5mm 16mm 0;
}

.gates-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3.5mm;
}

.gates-section-head h3 {
  font-size: 12pt;
  font-weight: 800;
  color: var(--ink-navy);
}

.gates-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5mm;
}

.gate-card {
  background: #FFFFFF;
  border: 1px solid var(--rule-grid);
  border-top: 2.5px solid var(--ink-navy);
  border-radius: 10px;
  padding: 3.5mm 4mm;
  box-shadow: 0 4px 12px rgba(6, 19, 38, 0.06);
}

.gate-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 1.5mm;
}

.gate-code {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 7.5pt;
  font-weight: 800;
  background: var(--hero-gantry);
  color: #FFFFFF;
  padding: 2px 7px;
  border-radius: 4px;
}

.gate-sla {
  font-size: 7pt;
  font-weight: 700;
  color: var(--cobalt-gt);
}

.gate-name {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 8.6pt;
  font-weight: 800;
  color: var(--ink-navy);
  line-height: 1.3;
}

.gate-corridor {
  font-size: 7.4pt;
  font-weight: 700;
  color: var(--gantry-amber);
  margin-top: 1mm;
}

.gate-desc {
  font-size: 7.3pt;
  color: var(--ink-slate);
  line-height: 1.4;
  margin-top: 1.2mm;
}

.svc1-bottom-yard {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60mm;
}

.svc1-yard-gallery {
  height: 51mm;
  padding: 0 16mm;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 4mm;
}

.svc1-yard-card {
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
  border: 1.5px solid var(--cobalt-gt);
  position: relative;
}

/* =========================================================
   PAGE 14: SERVICE 02 ROAD FREIGHT (LAYERED OVERLAP)
   ========================================================= */
.svc2-top-banner {
  margin-top: 18mm;
  height: 66mm;
  overflow: hidden;
  position: relative;
}

.svc2-overlap-stage {
  position: relative;
  height: 62mm;
}

.svc2-navy-backing {
  position: absolute;
  top: 0;
  right: 0;
  width: 108mm;
  height: 62mm;
  background: var(--ink-navy);
  z-index: 1;
}

.svc2-inset-photo {
  position: absolute;
  top: 5mm;
  right: 12mm;
  width: 82mm;
  height: 52mm;
  border: 4px solid #FFFFFF;
  box-shadow: var(--shadow-arch);
  z-index: 2;
  overflow: hidden;
}

.svc2-ribbon {
  position: absolute;
  top: 15mm;
  left: 0;
  width: 136mm;
  height: 29mm;
  background: linear-gradient(95deg, var(--hero-gantry) 0%, var(--gantry-amber) 55%, rgba(11, 31, 58, 0.94) 100%);
  z-index: 3;
  padding: 4mm 10mm 4mm 16mm;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #FFFFFF;
  box-shadow: var(--shadow-soft);
}

.svc2-ribbon span {
  font-size: 7.5pt;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #FEF3C7;
  text-transform: uppercase;
}

.svc2-ribbon h2 {
  font-size: 16pt;
  font-weight: 800;
  line-height: 1.15;
  margin-top: 1.5mm;
}

.svc2-body {
  padding: 7mm 16mm 0;
}

.svc2-lead {
  font-size: 9pt;
  color: var(--ink-navy);
  font-weight: 500;
  line-height: 1.58;
  padding-bottom: 4mm;
  border-bottom: 1px solid var(--rule-grid);
}

.svc2-caps-grid {
  margin-top: 5mm;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5mm 8mm;
}

.service-cap {
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  border-left: 3.5px solid var(--cobalt-gt);
  border-radius: 8px;
  padding: 4mm 4.5mm;
}

.service-cap h3 {
  font-size: 9.5pt;
  font-weight: 800;
  color: var(--ink-navy);
  margin-bottom: 1.5mm;
}

.service-cap p {
  font-size: 8.1pt;
  color: var(--ink-slate);
  line-height: 1.5;
}

.svc2-fleet-specs {
  margin-top: 5mm;
  background: var(--ink-navy);
  color: #FFFFFF;
  border-radius: 10px;
  padding: 4mm 5.5mm;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4mm;
  text-align: center;
}

.svc2-spec-item strong {
  display: block;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 11.5pt;
  font-weight: 800;
  color: var(--sky-accent);
}

.svc2-spec-item span {
  font-size: 7.2pt;
  color: #CBD5E1;
}

/* =========================================================
   PAGE 15: SERVICE 03 SPECIALIZED CARGO (45-DEG DIAGONAL CUT)
   ========================================================= */
.svc3-header {
  padding: 23mm 16mm 0;
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 8mm;
  align-items: start;
}

.svc3-eyebrow {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 9999px;
  background: rgba(0, 91, 158, 0.1);
  color: var(--cobalt-gt);
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 7.8pt;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.svc3-header h2 {
  font-size: 21pt;
  font-weight: 800;
  color: var(--ink-navy);
  line-height: 1.12;
  margin-top: 2.5mm;
}

.svc3-lead {
  font-size: 8.8pt;
  color: var(--ink-slate);
  line-height: 1.56;
  margin-top: 3mm;
}

.svc3-list {
  margin-top: 4.5mm;
  display: flex;
  flex-direction: column;
  gap: 3.2mm;
}

.svc3-list-item {
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  border-radius: 9px;
  padding: 3.2mm 4.2mm;
}

.svc3-list-item strong {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 9pt;
  color: var(--ink-navy);
}

.svc3-list-item p {
  font-size: 7.9pt;
  color: var(--ink-slate);
  line-height: 1.46;
  margin-top: 1mm;
}

.svc3-portrait-col {
  height: 108mm;
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 3mm;
}

.svc3-photo-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid var(--cobalt-gt);
  box-shadow: var(--shadow-soft);
}

.svc3-portrait-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 4.5px 8px;
  background: rgba(6, 19, 38, 0.95);
  color: #FFFFFF;
  font-size: 6.7pt;
}

.svc3-bottom-diagonal {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 112mm;
  overflow: hidden;
}

.svc3-diag-photo {
  position: absolute;
  bottom: 8mm;
  left: 0;
  width: 176mm;
  height: 98mm;
  clip-path: polygon(0 0, 56% 0, 100% 42%, 100% 100%, 0 100%);
  z-index: 2;
  overflow: hidden;
}

.svc3-diag-amber {
  position: absolute;
  top: 26mm;
  right: 0;
  width: 96mm;
  height: 12mm;
  background: var(--hero-gantry);
  z-index: 1;
}

.svc3-diag-navy {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 108mm;
  height: 76mm;
  background: linear-gradient(135deg, var(--cobalt-gt) 0%, var(--ink-navy) 100%);
  clip-path: polygon(25% 0, 100% 0, 100% 100%, 0 100%);
  z-index: 1;
}

.svc3-diag-footer-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 10mm;
  background: var(--ink-navy);
  z-index: 3;
  clip-path: polygon(0 45%, 100% 0, 100% 100%, 0 100%);
}

/* =========================================================
   PAGE 16: SERVICE 04 CO TO MARINE & BARGE FREIGHT
   ========================================================= */
.svc4-top-grid {
  padding: 23mm 16mm 0;
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: 8mm;
  align-items: start;
}

.svc4-portrait-card {
  position: relative;
  height: 124mm;
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid var(--ink-navy);
  box-shadow: var(--shadow-arch);
}

.svc4-portrait-tag {
  position: absolute;
  top: 4mm;
  left: 4mm;
  background: rgba(6, 19, 38, 0.88);
  color: #FFFFFF;
  padding: 3px 9px;
  border-radius: 9999px;
  font-size: 7.2pt;
  font-weight: 700;
  border: 1px solid var(--sky-accent);
}

.svc4-copy-col {
  padding-top: 2mm;
}

.svc4-top-bar {
  width: 100%;
  height: 3.5px;
  background: var(--hero-gantry);
  margin-bottom: 4mm;
}

.svc4-copy-col h2 {
  font-size: 19pt;
  font-weight: 800;
  color: var(--ink-navy);
  line-height: 1.16;
}

.svc4-lead {
  font-size: 8.7pt;
  color: var(--ink-slate);
  line-height: 1.56;
  margin-top: 2.5mm;
}

.svc4-caps {
  margin-top: 4.5mm;
  display: flex;
  flex-direction: column;
  gap: 2.8mm;
}

.svc4-cap-item {
  border-left: 3px solid var(--cobalt-gt);
  padding: 2mm 0 2mm 3.5mm;
  background: var(--canvas-mineral);
  border-radius: 0 8px 8px 0;
}

.svc4-cap-item strong {
  display: block;
  font-size: 8.6pt;
  color: var(--ink-navy);
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
}

.svc4-cap-item span {
  display: block;
  font-size: 7.7pt;
  color: var(--ink-slate);
  line-height: 1.42;
}

.svc4-mid-ribbon {
  margin: 6mm 0 0;
  width: 146mm;
  height: 10mm;
  background: linear-gradient(90deg, var(--hero-gantry), var(--cobalt-gt));
  color: #FFFFFF;
  display: flex;
  align-items: center;
  padding-left: 16mm;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 9pt;
  letter-spacing: 0.08em;
  clip-path: polygon(0 0, 96% 0, 100% 100%, 0 100%);
}

.svc4-bottom-gallery {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 112mm;
  display: grid;
  grid-template-columns: 12mm 1fr 1fr 12mm;
  gap: 5mm;
  align-items: stretch;
  padding-bottom: 10mm;
}

.svc4-side-navy {
  background: var(--ink-navy);
}

.svc4-sea-frame {
  border: 1.5px solid var(--cobalt-gt);
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.svc4-sea-frame img {
  transform: scale(1.16);
  transform-origin: center 84%;
}

/* =========================================================
   PAGE 05: LEGAL BASIS & BUSINESS REGISTRATION (DKKD 2 PAGES)
   ========================================================= */
.dkkd-header {
  position: relative;
  z-index: 3;
  padding: 20mm 16mm 0;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8mm;
}

.dkkd-header h2 {
  font-size: 21pt;
  font-weight: 800;
  color: var(--cobalt-gt);
  letter-spacing: -0.01em;
  line-height: 1.08;
}

.dkkd-sub {
  font-size: 8.2pt;
  font-weight: 700;
  color: var(--ink-slate);
  letter-spacing: 0.08em;
  margin-top: 1.2mm;
}

.dkkd-brand-card {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1.5mm;
}

.dkkd-logo-box {
  width: 34mm;
  height: 14mm;
}

.dkkd-mst-pill {
  padding: 2.5px 9px;
  border-radius: 9999px;
  background: var(--ink-navy);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 7.2pt;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.dkkd-bottom-band {
  position: absolute;
  bottom: 10mm;
  left: 0;
  right: 0;
  height: 92mm;
  background: linear-gradient(155deg, var(--hero-abyss) 0%, var(--ink-navy) 58%, var(--cobalt-gt) 100%);
  z-index: 1;
}

.dkkd-bottom-accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 68mm;
  height: 4px;
  background: var(--hero-gantry);
}

.dkkd-stage {
  position: relative;
  z-index: 3;
  height: 218mm;
  margin: 4mm 13mm 0;
}

.dkkd-doc-frame {
  position: absolute;
  width: 97mm;
  height: 138mm;
  background: #FFFFFF;
  border: 2.5px solid var(--hero-gantry);
  outline: 3.5px solid #FFFFFF;
  padding: 2mm;
  box-shadow: 0 18px 42px rgba(6, 19, 38, 0.24);
  overflow: hidden;
}

.dkkd-doc-frame.page-1 {
  top: 0;
  left: 0;
  z-index: 3;
}

.dkkd-doc-frame.page-2 {
  bottom: 2mm;
  right: 0;
  border-color: var(--cobalt-gt);
  z-index: 4;
}

.dkkd-doc-frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #FFFFFF;
}

/* =========================================================
   PAGE 18: STRATEGIC PARTNERS (24 LOGOS) & APPRECIATION
   ========================================================= */
.p17-top-banner {
  position: relative;
  margin-top: 18.5mm;
  height: 33mm;
  overflow: hidden;
}

.p17-banner-photo {
  width: 100%;
  height: 100%;
  clip-path: polygon(0 0, 86% 0, 100% 100%, 0 100%);
}

.p17-banner-wedge {
  position: absolute;
  top: 0;
  right: 0;
  width: 30mm;
  height: 20mm;
  background: rgba(217, 91, 0, 0.88);
  clip-path: polygon(0 0, 100% 0, 100% 100%);
}

.p17-partners-section {
  padding: 4.5mm 16mm 0;
}

.p17-title {
  font-size: 16pt;
  font-weight: 800;
  color: var(--cobalt-gt);
}

.p17-partners-grid {
  margin-top: 3mm;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 2.6mm;
}

.partner-card {
  background: #FFFFFF;
  border: 1px solid var(--rule-grid);
  border-top: 2px solid var(--cobalt-gt);
  border-radius: 7px;
  padding: 1.8mm 2mm;
  box-shadow: 0 3px 10px rgba(6, 19, 38, 0.06);
  text-align: center;
  min-height: 17mm;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.8mm;
}

.partner-card:nth-child(even) {
  border-top-color: var(--hero-gantry);
}

.partner-logo-box {
  width: 100%;
  height: 9.5mm;
  display: flex;
  align-items: center;
  justify-content: center;
}

.partner-logo-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.partner-name {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 5.8pt;
  font-weight: 700;
  color: var(--ink-navy);
  line-height: 1.1;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.p17-thanks-box {
  margin: 5mm 16mm 0;
  padding: 5.5mm 7mm;
  background: var(--canvas-mineral);
  border: 1px solid var(--rule-grid);
  border-left: 4px solid var(--ink-navy);
  border-radius: 0 12px 12px 0;
}

.p17-thanks-box h3 {
  font-size: 13.5pt;
  font-weight: 800;
  color: var(--ink-navy);
  margin-bottom: 2.5mm;
}

.p17-thanks-box p {
  font-size: 8.3pt;
  color: var(--ink-slate);
  line-height: 1.5;
  margin-bottom: 2.4mm;
  text-align: justify;
}

.p17-thankyou-sign {
  margin-top: 2.5mm;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.p17-thankyou-word {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-style: italic;
  font-size: 21pt;
  font-weight: 800;
  color: var(--hero-gantry);
  letter-spacing: -0.02em;
}

.p17-bottom-wedges {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 20mm;
  overflow: hidden;
}

.p17-wedge-1 {
  position: absolute;
  inset: 0;
  background: var(--ink-navy);
  clip-path: polygon(0 0, 56% 0, 68% 100%, 0 100%);
  z-index: 2;
}

.p17-wedge-2 {
  position: absolute;
  inset: 0;
  background: var(--hero-gantry);
  clip-path: polygon(54% 0, 68% 0, 78% 100%, 64% 100%);
  z-index: 1;
}

.p17-wedge-3 {
  position: absolute;
  inset: 0;
  background: var(--canvas-mineral);
  clip-path: polygon(74% 0, 100% 0, 100% 100%, 82% 100%);
}

/* =========================================================
   PAGE 18: SYMMETRIC BACK COVER
   ========================================================= */
/* Tightened Back Cover spacing so both companyPhone and hotline fit inside 297mm A4 sheet (Test.md S2) */
.back-top-logo {
  padding: 13mm 16mm 9mm;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3mm;
}

.back-logo-img {
  width: 62mm;
  height: 36mm;
}

.back-slogan {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 9pt;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--cobalt-gt);
}

.back-fleet-band {
  position: relative;
  height: 102mm;
  border-top: 5mm solid var(--ink-navy);
  border-bottom: 5mm solid var(--ink-navy);
  overflow: hidden;
}

.back-bottom-contact {
  padding: 10mm 16mm 0;
}

.back-title-wrap {
  text-align: center;
  margin-bottom: 7mm;
}

.back-title-light {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 600;
  font-size: 24pt;
  color: var(--cobalt-gt);
  letter-spacing: 0.08em;
  line-height: 1;
}

.back-title-bold {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-weight: 800;
  font-size: 29pt;
  color: var(--ink-navy);
  letter-spacing: 0.04em;
  line-height: 1.05;
}

.back-info-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10mm;
}

.back-company-heading {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 13pt;
  font-weight: 800;
  color: var(--hero-gantry);
  margin-bottom: 3mm;
}

.back-contact-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2.3mm;
  max-width: 132mm;
}

.back-contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 8.8pt;
  color: var(--ink-navy);
  line-height: 1.4;
}

.back-contact-icon {
  color: var(--cobalt-gt);
  flex-shrink: 0;
  margin-top: 1px;
}

/* =========================================================
   DYNAMIC CUSTOM PAGES (APPENDIX DIAGRAMS & PHOTO GALLERIES)
   ========================================================= */
.cp-header {
  padding: 23mm 16mm 5mm;
}

.cp-eyebrow {
  font-size: 7.5pt;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--hero-gantry);
  margin-bottom: 1.5mm;
}

.cp-title {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 21pt;
  font-weight: 800;
  color: var(--ink-navy);
  line-height: 1.15;
}

.cp-subtitle {
  margin-top: 2mm;
  font-size: 9pt;
  color: var(--ink-slate);
  line-height: 1.48;
}

.cp-summary-box {
  margin: 0 16mm 6mm;
  padding: 4.5mm 5.5mm;
  background: var(--canvas-mineral);
  border-left: 3.5px solid var(--hero-gantry);
  border-radius: 0 10px 10px 0;
  font-size: 8.8pt;
  color: var(--ink-navy);
  line-height: 1.55;
}

.cp-diagram-grid {
  padding: 0 16mm;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5.5mm;
}

.cp-step-card {
  position: relative;
  background: var(--surface-paper);
  border: 1px solid var(--rule-grid);
  border-top: 3px solid var(--cobalt-gt);
  border-radius: 10px;
  padding: 4.5mm 5mm;
  box-shadow: var(--shadow-soft);
}

.cp-step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 8mm;
  height: 6.5mm;
  padding: 0 2mm;
  border-radius: 6px;
  background: var(--ink-navy);
  color: #FFFFFF;
  font-family: "Archivo", "Be Vietnam Pro", sans-serif;
  font-weight: 800;
  font-size: 8.5pt;
  margin-bottom: 2mm;
}

.cp-step-title {
  font-size: 10pt;
  font-weight: 800;
  color: var(--ink-navy);
  margin-bottom: 1.5mm;
}

.cp-step-desc {
  font-size: 8.4pt;
  color: var(--ink-slate);
  line-height: 1.5;
}

.cp-gallery-grid {
  padding: 0 16mm;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5.5mm;
}

.cp-gallery-card {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--rule-grid);
  background: var(--surface-paper);
  box-shadow: var(--shadow-soft);
}

.cp-gallery-photo {
  position: relative;
  height: 52mm;
  background: #0B1F3A;
}

.cp-gallery-cap {
  padding: 3mm 4mm;
  font-size: 8.2pt;
  font-weight: 600;
  color: var(--ink-navy);
}
`;

export function getScopedStudioBrochureCss(): string {
  const withoutHeader = BROCHURE_CSS.replace(
    /^[\s\S]*?(?=\.sheet\s*\{)/m,
    `
.brochure-studio-canvas {
  --ink-navy: #0B1F3A;
  --hero-abyss: #061326;
  --cobalt-gt: #005B9E;
  --gantry-amber: #B34A00;
  --hero-gantry: #D95B00;
  --sky-accent: #38BDF8;
  --surface-paper: #FFFFFF;
  --canvas-mineral: #F4F6F8;
  --ink-slate: #44556B;
  --rule-grid: #CBD5E1;
  --shadow-arch: 0 18px 40px -12px rgba(6, 19, 38, 0.24), 0 6px 16px -6px rgba(6, 19, 38, 0.12);
  --shadow-soft: 0 10px 26px -8px rgba(6, 19, 38, 0.14), 0 3px 10px -4px rgba(6, 19, 38, 0.08);
  width: 210mm;
  color: var(--ink-navy);
  font-family: "Be Vietnam Pro", "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif;
  font-size: 9.5pt;
  line-height: 1.56;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.brochure-studio-canvas h1,
.brochure-studio-canvas h2,
.brochure-studio-canvas h3,
.brochure-studio-canvas h4,
.brochure-studio-canvas .font-display {
  font-family: "Archivo", "Be Vietnam Pro", "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
  letter-spacing: -0.025em;
}
.brochure-studio-canvas .tabular {
  font-variant-numeric: tabular-nums;
}
.brochure-studio-canvas img:not([data-studio-img]) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.brochure-studio-canvas img.logo-img {
  object-fit: contain;
}
`
  );

  return `${withoutHeader}
.brochure-studio-canvas .sheet {
  box-shadow: 0 22px 54px -14px rgba(6, 19, 38, 0.22);
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
`;
}
