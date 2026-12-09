import type { BrochureData } from "./data";
import { BROCHURE_CSS } from "./styles";
import { getBrochureLabels, type BrochureLabels } from "./labels";
import {
  svgCorridorBackdrop,
  svgHumanPictogram,
  svgIcon,
  type IconKey,
} from "./icons";

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderRunningHeader(
  pageNumber: number,
  variant: "even" | "odd",
  labels: BrochureLabels,
  options: { light?: boolean } = {}
): string {
  const numStr = String(pageNumber).padStart(2, "0");
  const cls = options.light ? "running-header rh-light" : "running-header";
  if (variant === "even") {
    return `
      <header class="${cls}">
        <div class="rh-pill-wrap">
          <span class="rh-edge-tab left"></span>
          <span class="rh-accent-bar left"></span>
          <span class="rh-pill">${numStr}</span>
        </div>
        <span class="rh-line"></span>
        <span class="rh-label"><strong>${esc(labels.runningHeaderBrand)}</strong> ${esc(labels.runningHeaderTitle)}</span>
      </header>
    `;
  }
  return `
    <header class="${cls}">
      <span class="rh-label"><strong>${esc(labels.runningHeaderBrand)}</strong> ${esc(labels.runningHeaderTitle)}</span>
      <span class="rh-line"></span>
      <div class="rh-pill-wrap">
        <span class="rh-edge-tab right"></span>
        <span class="rh-accent-bar right"></span>
        <span class="rh-pill">${numStr}</span>
      </div>
    </header>
  `;
}

function renderBottomLock(data: BrochureData): string {
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST";
  return `
    <footer class="bottom-lock">
      <div class="bottom-lock-accent"></div>
      <div class="bottom-lock-navy">
        <span><strong>${esc(data.companyName)}</strong> — ${mstLabel} ${esc(data.taxCode)}</span>
        <span>HOTLINE 24/7: <strong>${esc(data.hotline)}</strong> • ${esc(data.websiteShort)}</span>
      </div>
    </footer>
  `;
}

function renderPage01Cover(data: BrochureData, L: BrochureLabels): string {
  return `
    <section class="sheet" aria-label="Trang bìa trước">
      <!-- Top right & bottom right sweeping Maritime Navy backdrop shapes -->
      <svg class="cover-svg-layer" viewBox="0 0 794 1123" preserveAspectRatio="none" style="z-index: 1;">
        <path d="M510,-10 C645,45 755,140 810,270 L810,-10 Z" fill="#0B1F3A" />
        <path d="M548,860 C635,840 735,868 810,940 L810,1135 L588,1135 C558,1038 548,948 548,860 Z" fill="#0B1F3A" opacity="0.96"/>
        <circle cx="670" cy="540" r="340" fill="none" stroke="#005B9E" stroke-width="58" opacity="0.10" />
        <circle cx="670" cy="540" r="245" fill="none" stroke="#38BDF8" stroke-width="44" opacity="0.10" />
      </svg>

      <div class="cover-top-brand">
        <div class="cover-logo-wrap">
          <img class="logo-img" src="${data.assets.logoTransparent}" alt="Logo GT Logistics" />
        </div>
        <div class="cover-year-badge">
          <span class="cover-year-dot"></span>
          <span>${esc(L.coverYearPrefix)} • ${esc(data.generatedYear)}</span>
        </div>
      </div>

      <div class="cover-stage">
        <!-- Left Concentric Geometric Arcs + Beveled Hexagonal Window -->
        <svg class="cover-svg-layer" viewBox="0 0 794 567" preserveAspectRatio="none" style="z-index: 1;">
          <!-- Outer Maritime Navy Arc -->
          <path d="M 55 82 A 315 315 0 0 0 55 485 L 106 447 A 255 255 0 0 1 106 120 Z" fill="#0B1F3A" />
          <!-- Inner Hero Gantry Amber Arc hugging the hexagonal photo edge -->
          <path d="M 148 134 A 232 232 0 0 0 148 433 L 210 433 A 188 188 0 0 1 210 134 Z" fill="#D95B00" />
        </svg>

        <div class="cover-photo-hex">
          <img src="${data.assets.coverFleet}" alt="Đoàn xe đầu kéo container và đội ngũ tài xế GT Logistics" />
          <!-- Subtle concentric translucent arcs across photo right edge -->
          <svg class="cover-svg-layer" viewBox="0 0 650 514" preserveAspectRatio="none" style="z-index: 3;">
            <circle cx="545" cy="260" r="265" fill="none" stroke="#FFFFFF" stroke-width="48" opacity="0.18" />
            <circle cx="545" cy="260" r="180" fill="none" stroke="#38BDF8" stroke-width="26" opacity="0.14" />
          </svg>
        </div>
      </div>

      <div class="cover-bottom">
        <div class="cover-title-group">
          <div class="cover-kicker">${esc(data.tagline)}</div>
          <div class="cover-h1-solid">${esc(L.coverH1Solid)}</div>
          <div class="cover-h1-stroke">${esc(L.coverH1Stroke)}</div>
          <div class="cover-rule"></div>
          <div class="cover-company-name">${esc(data.companyName)}</div>
          <div class="cover-address">${esc(data.headquarters)}</div>
          <div class="cover-meta-pills">
            <span class="cover-meta-pill tabular">${data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST"}: ${esc(data.taxCode)}</span>
            <span class="cover-meta-pill tabular">Hotline 24/7: ${esc(data.hotline)}</span>
            <span class="cover-meta-pill">${esc(L.coverMetaRight)}</span>
          </div>
        </div>

        <div class="cover-qr-card">
          <div class="cover-qr-inner">
            <div class="cover-qr-svg">${data.assets.qrSvg}</div>
            <div class="cover-qr-tag">${esc(data.shortName)}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPage02Toc(data: BrochureData, L: BrochureLabels): string {
  const tocEntries = L.tocEntries;

  return `
    <section class="sheet" aria-label="${esc(L.tocTitle)}">
      ${renderRunningHeader(2, "even", L)}
      <div class="toc-wedge-mineral"></div>
      <div class="toc-wedge-navy"></div>

      <div class="toc-banner-ribbon">
        <div class="toc-banner-title">${esc(L.tocTitle)}</div>
        <div class="toc-banner-sub">${esc(L.tocSub)}</div>
      </div>

      <div class="toc-hero-photo">
        <img src="${data.assets.tocOfficeWide}" alt="${esc(L.tocHeroCaption)}" style="object-position: center 45%;" />
        <div class="toc-hero-caption">
          <span>${esc(L.tocHeroCaption)}</span>
          <span class="tabular">${data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST"}: ${esc(data.taxCode)}</span>
        </div>
      </div>

      <div class="toc-grid">
        ${tocEntries
          .map(
            (item) => `
          <div class="toc-item">
            <div>
              <span class="toc-item-label">${esc(item.label)}</span>
              <span class="toc-item-sub">${esc(item.sub)}</span>
            </div>
            <span class="toc-page-pill">${item.page}</span>
          </div>
        `
          )
          .join("")}
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage03OpenLetter(data: BrochureData, L: BrochureLabels): string {
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "Tax ID" : "MST";
  return `
    <section class="sheet" aria-label="${esc(L.openLetterTitle)}">
      ${renderRunningHeader(3, "odd", L, { light: true })}
      <div class="letter-backdrop">
        <img src="${data.assets.openLetterPort}" alt="GT Logistics Port" style="object-position: center center;" />
      </div>

      <div class="letter-ribbon">
        <h2>${esc(L.openLetterTitle)}</h2>
        <span>${esc(L.openLetterSub)}</span>
      </div>

      <article class="letter-card-frame">
        <div class="horizon-rule"></div>
        <div class="letter-body">
          <div class="letter-salutation">${esc(L.openLetterSalutation)}</div>
          <p>
            ${L.openLetterGreeting.replace("__COMPANY__", esc(data.companyName))}
          </p>
          ${data.openLetterParagraphs
            .map((p) => `<p>${esc(p)}</p>`)
            .join("")}

          <div class="letter-highlight-strip">
            “${esc(data.tagline)}” — ${esc(L.openLetterHighlightTail)}
          </div>

          <p>
            ${esc(L.openLetterClosing)}
          </p>
          <p style="margin-bottom: 0; white-space: pre-line;">${esc(L.openLetterSignOff)}</p>

          <div class="letter-signature">
            <div style="font-size: 7.8pt; color: #94A3B8; max-width: 70mm;">
              <div><strong>${esc(data.companyName)}</strong></div>
              <div>${mstLabel}: <span class="tabular">${esc(data.taxCode)}</span> • Hotline: <span class="tabular">${esc(data.hotline)}</span></div>
            </div>
            <div class="letter-sig-block">
              <div class="letter-sig-role">${esc(L.openLetterRole)}</div>
              <div class="letter-sig-name">${esc(data.legalRep.toUpperCase())}</div>
            </div>
          </div>
        </div>
      </article>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage04CompanyInfo(data: BrochureData, L: BrochureLabels): string {
  const F = L.companyFields;
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST";
  const fields: Array<{ icon: IconKey; title: string; html: string }> = [
    {
      icon: "building",
      title: F.nameTitle,
      html: `<strong>${esc(data.companyName)}</strong><br/>${esc(F.tradeNameLabel)} <strong>${esc(data.shortName)}</strong><br/>${esc(F.taxLabel)} <strong class="tabular">${esc(data.taxCode)}</strong>`,
    },
    {
      icon: "mapPin",
      title: F.hqTitle,
      html: `<strong>${esc(F.hqLabel)}</strong> ${esc(data.headquarters)}<br/><strong>${esc(F.gatesLabel)}</strong> ${esc(data.branchLangSon)}`,
    },
    {
      icon: "phone",
      title: F.hotlineTitle,
      html: `${esc(F.dispatchLabel)} <strong class="tabular">${esc(data.hotline)}</strong><br/>${esc(data.workingHours)}`,
    },
    {
      icon: "mail",
      title: F.portalTitle,
      html: `Email: <strong>${esc(data.email)}</strong><br/>Website: <strong>${esc(data.websiteDisplay)}</strong>`,
    },
    {
      icon: "globe",
      title: F.portsTitle,
      html: `<strong>${esc(F.haiPhongLabel)}</strong> ${esc(data.branchHaiPhong)}<br/><strong>${esc(F.coToLabel)}</strong> ${esc(data.branchCoTo)}`,
    },
    {
      icon: "userCheck",
      title: F.repTitle,
      html: `${esc(F.directorLabel)} <strong>${esc(data.legalRep)}</strong><br/>${esc(F.ecosystemLabel)} ${F.ecosystemValueHtml}`,
    },
  ];

  return `
    <section class="sheet" aria-label="${esc(data.companyName)}">
      ${renderRunningHeader(4, "even", L)}
      <div class="legal-top-amber-slash"></div>
      <div class="legal-top-wedge"></div>
      <div class="legal-top-navy-corner"></div>

      <div class="legal-header-block">
        <h2>${L.companyInfoTitleHtml}</h2>
        <div class="legal-header-bar"></div>
      </div>

      <div class="legal-navy-band">
        <div class="legal-watermark">
          <img src="${data.assets.brandWallClose}" alt="GT Logistics Brand" style="object-position: center center;" />
        </div>

        <div class="legal-medallion">
          <img class="logo-img" src="${data.assets.logoWhiteBg}" alt="GT Logistics Emblem" />
        </div>

        <div class="legal-grid">
          ${fields
            .map(
              (f) => `
            <div class="legal-field card">
              <div class="legal-field-head">
                <span class="legal-icon-box">${svgIcon(f.icon, { size: 14, color: "#38BDF8" })}</span>
                <span class="legal-field-title">${esc(f.title)}</span>
              </div>
              <div class="legal-field-val">${f.html}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="legal-bottom-split">
        <div class="legal-bottom-photo">
          <img src="${data.assets.officeWorkstations}" alt="GT Logistics Operations Office" style="object-position: center 40%;" />
        </div>
        <div class="legal-bottom-wedge-right"></div>
        <div class="legal-bottom-badge">
          <div style="font-size: 7.5pt; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85;">${esc(L.legalBadgeEyebrow)}</div>
          <div style="font-family: Archivo, 'Be Vietnam Pro', 'Noto Sans SC', 'Microsoft YaHei', sans-serif; font-size: 13pt; font-weight: 800;" class="tabular">${mstLabel} ${esc(data.taxCode)}</div>
          <div style="font-size: 7.5pt; color: #38BDF8; font-weight: 600;">${esc(L.legalBadgeNote)}</div>
        </div>
      </div>
    </section>
  `;
}

function renderPage05BusinessLicense(data: BrochureData, L: BrochureLabels): string {
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST";
  return `
    <section class="sheet" aria-label="${esc(L.dkkdTitle)}">
      ${renderRunningHeader(5, "odd", L)}

      <div class="dkkd-header">
        <div>
          <h2>${esc(L.dkkdTitle)}</h2>
          <div class="dkkd-sub">${esc(L.dkkdSubPrefix)} • ${esc(data.companyName)}</div>
          <div class="legal-header-bar" style="margin-top: 2.5mm;"></div>
        </div>
        <div class="dkkd-brand-card">
          <div class="dkkd-logo-box">
            <img class="logo-img" src="${data.assets.logoTransparent}" alt="Logo GT Logistics" />
          </div>
          <span class="dkkd-mst-pill tabular">${mstLabel}: ${esc(data.taxCode)}</span>
        </div>
      </div>

      <div class="dkkd-bottom-band">
        <div class="dkkd-bottom-accent"></div>
      </div>

      <div class="dkkd-stage">
        <div class="dkkd-doc-frame page-1">
          <img src="${data.assets.dkkdPage1}" alt="Business Registration Certificate Page 1" />
        </div>
        <div class="dkkd-doc-frame page-2">
          <img src="${data.assets.dkkdPage2}" alt="Business Registration Certificate Page 2" />
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage06Ecosystem(data: BrochureData, L: BrochureLabels): string {
  return `
    <section class="sheet" aria-label="${esc(L.ecoTitle)}">
      ${renderRunningHeader(6, "even", L)}

      <div class="eco-header">
        <h2>${esc(L.ecoTitle)}</h2>
        <p>${esc(data.ecosystemDesc)}</p>
      </div>

      <div class="eco-hub-zone">
        <div class="eco-map-bg">${svgCorridorBackdrop()}</div>

        <div class="eco-cards-row">
          ${data.ecosystem
            .map(
              (unit, idx) => `
            <div class="eco-card card">
              <span class="eco-card-num tabular">0${idx + 1}</span>
              <div>
                <div class="eco-card-tag">${esc(unit.tag)}</div>
                <div class="eco-card-name">${esc(unit.name).replace(/LOGISTICS GT$/i, "LOGISTICS&nbsp;GT")}</div>
                <div class="eco-card-role">${esc(unit.role)}</div>
                <p class="eco-card-desc">${esc(unit.desc)}</p>
              </div>
              <div class="eco-card-metric tabular">${esc(unit.metric)} — ${esc(unit.metricLabel.replace("Đầu kéo container chính chủ", "Đầu kéo chính chủ"))}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <svg class="eco-circuit-svg" viewBox="0 0 672 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 104 4 L 104 28 Q 104 34 110 34 L 310 34 Q 316 34 316 40 L 316 56" fill="none" stroke="#0B1F3A" stroke-width="1.6" />
          <path d="M 336 4 L 336 56" fill="none" stroke="#005B9E" stroke-width="1.8" />
          <path d="M 568 4 L 568 28 Q 568 34 562 34 L 362 34 Q 356 34 356 40 L 356 56" fill="none" stroke="#D95B00" stroke-width="1.6" />
          <circle cx="104" cy="4" r="3.5" fill="#D95B00" />
          <circle cx="336" cy="4" r="3.5" fill="#005B9E" />
          <circle cx="568" cy="4" r="3.5" fill="#0B1F3A" />
          <circle cx="316" cy="56" r="3.5" fill="#0B1F3A" />
          <circle cx="336" cy="56" r="3.5" fill="#005B9E" />
          <circle cx="356" cy="56" r="3.5" fill="#D95B00" />
        </svg>

        <div class="eco-hub-capsule">
          <span>${esc(data.shortName)} • ${esc(L.ecoHubCapsule)}</span>
        </div>
      </div>

      <div class="eco-lower-split">
        <div class="eco-lower-bottom-wedge"></div>
        <div class="eco-lower-left-photo">
          <img src="${data.assets.officePerspective}" alt="GT Logistics Operations Floor" style="object-position: center center;" />
        </div>
        <div class="eco-lower-navy-stripe"></div>

        <div class="eco-lower-ribbon">${esc(L.ecoLowerRibbon)}</div>

        <div class="eco-quote-box">
          <div class="eco-quote-mark">“</div>
          <div class="eco-quote-text">${esc(data.tagline)}</div>
          <div style="font-size: 8pt; color: var(--ink-slate); margin-top: 2mm; line-height: 1.48;">
            ${L.ecoQuoteSub}
          </div>
        </div>

        <div class="eco-lower-right-photo">
          <img src="${data.assets.teamDetermination}" alt="GT Logistics Fleet & Drivers" style="object-position: center 35%;" />
        </div>
      </div>
    </section>
  `;
}

function renderPage07PillarsKpi(data: BrochureData, L: BrochureLabels): string {
  const pillarIcons: IconKey[] = ["compass", "truck", "fileCheck"];
  return `
    <section class="sheet" aria-label="${esc(L.pillarsTitle)}">
      ${renderRunningHeader(7, "odd", L)}

      <div class="kpi-top-split">
        <div class="kpi-top-photo">
          <img src="${data.assets.fleetHorizontal}" alt="GT Logistics Fleet Yard" style="object-position: center 54%;" />
        </div>
        <div class="kpi-top-dark">
          ${data.stats
            .map(
              (st) => `
            <div class="kpi-box">
              <div class="kpi-num tabular">${esc(st.num)}</div>
              <div class="kpi-label">${esc(st.label)}</div>
              <div class="kpi-sub">${esc(st.sub)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="kpi-intro-bar">
        <div>
          <h2>${esc(L.pillarsTitle)}</h2>
          <div style="font-size: 8.5pt; color: var(--ink-slate);">${esc(L.pillarsSubtitle)}</div>
        </div>
        <span style="padding: 4px 11px; border-radius: 9999px; background: var(--ink-navy); color: #FFFFFF; font-size: 7.5pt; font-weight: 700;">${esc(L.pillarsBadge)}</span>
      </div>

      <div class="pillars-grid">
        ${data.pillars
          .map(
            (pillar, idx) => `
          <div class="pillar-card">
            <div class="pillar-head">
              <span class="pillar-icon-ring">${svgIcon(pillarIcons[idx] || "shield", { size: 15, color: "#38BDF8" })}</span>
              <h3 class="pillar-title">${esc(pillar.title).replace(/ &amp; Biển đảo$/i, " &amp;&nbsp;Biển&nbsp;đảo").replace(/ &amp; Hàng đặc thù$/i, " &amp;&nbsp;Hàng&nbsp;đặc&nbsp;thù")}</h3>
            </div>
            <ul class="pillar-bullets">
              ${pillar.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>
          </div>
        `
          )
          .join("")}

        <div class="pillar-photo-cell">
          <div class="pillar-photo-offset">
            <div class="pillar-photo-inner">
              <img src="${data.assets.directorLeadership}" alt="GT Logistics Executive Leadership" style="object-position: center 18%;" />
            </div>
          </div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage08VisionMission(data: BrochureData, L: BrochureLabels): string {
  const strategies = L.vmStrategies;

  return `
    <section class="sheet vm-sheet" aria-label="Vision and Mission">
      ${renderRunningHeader(8, "even", L)}

      <div class="vm-left-photo">
        <img src="${data.assets.fleetVertical}" alt="GT Logistics Container Drivers" style="object-position: center center;" />
      </div>
      <div class="vm-vertical-ribbon"></div>
      <div class="vm-hairline"></div>

      <div class="vm-right-pane">
        <h2 class="vm-heading">${L.vmHeadingHtml}</h2>

        <div class="vm-block">
          <div class="vm-medallion">
            <img src="${data.assets.boardroomConference}" alt="Strategy Meeting" style="object-position: center center;" />
            <div class="vm-medallion-ring"></div>
          </div>
          <div class="vm-pill-bar">${esc(data.visionTitle.toUpperCase())}</div>
          <p class="vm-copy">${esc(data.visionText)}</p>
        </div>

        <div class="vm-block" style="margin-top: 14mm;">
          <div class="vm-medallion">
            <img src="${data.assets.officeWorkstations}" alt="Customs Specialists" style="object-position: center 20%;" />
            <div class="vm-medallion-ring"></div>
          </div>
          <div class="vm-pill-bar amber">${esc(data.missionTitle.toUpperCase())}</div>
          <p class="vm-copy">${esc(data.missionText)}</p>
        </div>

        <div class="vm-strategy-box">
          <div class="vm-strategy-title">${esc(L.vmStrategyTitle)}</div>
          <div class="vm-strategy-grid">
            ${strategies
              .map(
                (s) => `
              <div class="vm-strat-item card">
                <strong>${esc(s.title)}</strong>
                <p>${esc(s.desc)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage09CoreValues(data: BrochureData, L: BrochureLabels): string {
  const coreValues = L.coreValues;

  return `
    <section class="sheet" aria-label="${esc(L.coreValuesTitle)}">
      ${renderRunningHeader(9, "odd", L)}

      <div class="cv-side-backdrop">
        <img src="${data.assets.officeMainFloor}" alt="GT Logistics Office" style="object-position: center center;" />
      </div>

      <div class="cv-header">
        <h2>${esc(L.coreValuesTitle)}</h2>
        <div class="cv-header-rule"></div>
      </div>

      <div class="cv-dark-panel">
        <div class="cv-grid">
          ${coreValues
            .map(
              (v) => `
            <div class="card">
              <div class="cv-cell-head">
                <span class="cv-icon">${svgIcon(v.icon, { size: 15, color: "#FFFFFF" })}</span>
                <span class="cv-title">${esc(v.title)}</span>
              </div>
              <p class="cv-desc">${esc(v.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="cv-arch-wrap">
          <div class="cv-arch-white-ring"></div>
          <div class="cv-arch-outer">
            <img src="${data.assets.documentReview}" alt="Customs Review Team" style="object-position: center 22%;" />
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPage10WhyUs(data: BrochureData, L: BrochureLabels): string {
  const matrixItems: Array<{ icon: IconKey; title: string; desc: string }> = [
    {
      icon: "truck",
      title: data.whyUsItems[0]?.title || "",
      desc: data.whyUsItems[0]?.desc || "",
    },
    {
      icon: "compass",
      title: data.whyUsItems[1]?.title || "",
      desc: data.whyUsItems[1]?.desc || "",
    },
    {
      icon: "shield",
      title: data.whyUsItems[2]?.title || "",
      desc: data.whyUsItems[2]?.desc || "",
    },
    {
      icon: "zap",
      title: data.whyUsItems[3]?.title || "",
      desc: data.whyUsItems[3]?.desc || "",
    },
    ...L.whyUsExtra,
  ];

  return `
    <section class="sheet" aria-label="${esc(L.whyUsHeading)}">
      ${renderRunningHeader(10, "even", L)}

      <div class="why-header">
        <h2>${esc(L.whyUsHeading)}</h2>
        <div class="why-rule"></div>
        <p>${esc(data.whyUsDescription)}</p>
      </div>

      <div class="why-matrix-band">
        <div class="why-matrix-grid">
          <span class="why-diamond d1"></span>
          <span class="why-diamond d2"></span>
          ${matrixItems
            .map(
              (item) => `
            <div class="why-cell matrix-cell">
              <div class="why-circle-icon">${svgIcon(item.icon, { size: 22, color: "#FFFFFF" })}</div>
              <div class="why-cell-title">${esc(item.title).replace(/Sà Lan/gi, "Sà&nbsp;Lan")}</div>
              <p class="why-cell-desc">${esc(item.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="why-bottom-panorama">
        <img src="${data.assets.fleetHorizontal}" alt="GT Logistics Fleet Lineup" style="object-position: center 45%;" />
        <div class="why-bottom-fade"></div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage11QualityProcess(data: BrochureData, L: BrochureLabels): string {
  const steps = L.qmSteps;

  return `
    <section class="sheet" aria-label="Quality Process">
      ${renderRunningHeader(11, "odd", L)}

      <div class="qm-header">
        <h2>${L.qmHeadingHtml}</h2>
        <div class="why-rule"></div>
      </div>

      <div class="qm-band">
        <!-- Interlocking quadrant backing arcs -->
        <svg class="qm-connector-ring" viewBox="0 0 476 310" aria-hidden="true">
          <rect x="64" y="34" width="160" height="242" rx="34" fill="#005B9E" opacity="0.92" />
          <rect x="252" y="34" width="160" height="242" rx="34" fill="#D95B00" opacity="0.92" />
          <circle cx="238" cy="155" r="96" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="6 5" />
        </svg>

        <div class="qm-quad-grid">
          ${steps
            .map(
              (s) => `
            <div class="quad-card ${s.pos}">
              <span class="quad-badge">${s.num}</span>
              <h3 class="quad-title">${esc(s.title)}</h3>
              <p class="quad-desc">${esc(s.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="qm-center-hub">
          <img class="logo-img" src="${data.assets.logoWhiteBg}" alt="GT Logistics Hub" />
        </div>
      </div>

      <div class="qm-bottom-quote">
        <div class="qm-bottom-quote-bg">
          <img src="${data.assets.boardroomConference}" alt="GT Logistics Conference" style="object-position: center 35%;" />
        </div>
        <div class="qm-bottom-quote-inner">
          <div style="font-family: Archivo, 'Be Vietnam Pro', 'Noto Sans SC', 'Microsoft YaHei', sans-serif; font-size: 24pt; color: var(--hero-gantry); line-height: 0.7;">“</div>
          <div class="qm-quote-vi">${esc(L.qmQuotePrimary)}</div>
          <div class="qm-quote-en">${esc(L.qmQuoteSecondary)}</div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage12OrgChart(data: BrochureData, L: BrochureLabels): string {
  const depts = L.orgDepts;

  const people = Array.from({ length: 20 }, (_, i) =>
    svgHumanPictogram(i % 4 === 1 ? "#38BDF8" : "#D95B00")
  ).join("");

  return `
    <section class="sheet" aria-label="Organization Chart">
      ${renderRunningHeader(12, "even", L)}
      <div class="org-halftone"></div>

      <div class="org-header">
        <h2>${L.orgHeadingHtml}</h2>
        <div class="cv-header-rule"></div>
      </div>

      <div class="org-tree">
        <div class="org-director org-node">
          <strong>${esc(L.orgDirectorTitle)}</strong>
          <span>${esc(data.legalRep)} • ${esc(L.orgDirectorSubTail)}</span>
        </div>

        <!-- Orthogonal tree connectors -->
        <svg viewBox="0 0 680 34" width="100%" height="34" style="display: block; margin-bottom: -8mm;" aria-hidden="true">
          <line x1="340" y1="0" x2="340" y2="16" stroke="#44556B" stroke-width="1.6" />
          <path d="M 65 16 L 615 16" stroke="#44556B" stroke-width="1.6" fill="none" />
          <line x1="65" y1="16" x2="65" y2="32" stroke="#44556B" stroke-width="1.5" />
          <line x1="202" y1="16" x2="202" y2="32" stroke="#44556B" stroke-width="1.5" />
          <line x1="340" y1="16" x2="340" y2="32" stroke="#44556B" stroke-width="1.5" />
          <line x1="478" y1="16" x2="478" y2="32" stroke="#44556B" stroke-width="1.5" />
          <line x1="615" y1="16" x2="615" y2="32" stroke="#44556B" stroke-width="1.5" />
        </svg>

        <div class="org-depts-grid">
          ${depts
            .map(
              (d) => `
            <div class="org-dept-col">
              <div class="org-dept-pill org-node">${esc(d.name)}</div>
              <div class="org-arrow-down"></div>
              <div class="org-sub-node org-node">${esc(d.sub1)}</div>
              <div class="org-arrow-down"></div>
              <div class="org-sub-node org-node">${esc(d.sub2)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="org-mid-stats">
        ${L.orgStats
          .map(
            (st) => `
          <div class="org-mid-stat-pill">
            <strong class="tabular">${esc(st.num)}</strong>
            <span>${st.desc}</span>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="org-staff-banner">
        <div class="org-staff-copy">
          <strong>${esc(L.orgBannerTitle)}</strong>
          <br/>• ${L.orgBannerBullet1}
          <br/>• ${L.orgBannerBullet2}
        </div>

        <div class="org-pictograms">${people}</div>

        <div class="org-staff-copy" style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 3mm; font-size: 8.3pt;">
          ${L.orgBannerClosing}
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage13EquipmentCollage(data: BrochureData, L: BrochureLabels): string {
  const rings = L.eqRings;
  const captions = L.eqCaptions;

  const renderRing = (icon: IconKey, label: string) => `
    <div class="eq-ring-item">
      <div class="eq-ring-svg">
        <svg viewBox="0 0 80 80" width="76" height="76" style="position: absolute; inset: 0;">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#CBD5E1" stroke-width="2" />
          <circle cx="40" cy="40" r="35" fill="none" stroke="#D95B00" stroke-width="3.5" stroke-dasharray="135 85" stroke-linecap="round" transform="rotate(-35 40 40)" />
        </svg>
        <div style="position: relative; z-index: 2; color: #0B1F3A;">
          ${svgIcon(icon, { size: 24, color: "#005B9E", strokeWidth: 1.75 })}
        </div>
      </div>
      <div class="eq-ring-label">${esc(label)}</div>
    </div>
  `;

  return `
    <section class="sheet" aria-label="Fleet Hardware">
      ${renderRunningHeader(13, "odd", L)}

      <div class="eq-bg-watermark">
        <img src="${data.assets.coverFleet}" alt="Container Fleet" style="object-position: center 45%;" />
      </div>

      <div class="eq-sheet-card">
        <div class="eq-navy-head">
          <h2>${L.eqTitleHtml}</h2>
          <p>
            ${L.eqDescHtml}
          </p>
        </div>

        <div class="eq-rings-row">
          ${rings
            .map((r, i) => `${renderRing(r.icon, r.label)}${i < rings.length - 1 ? `<div class="eq-ring-arrow">→</div>` : ""}`)
            .join("")}
        </div>

        <div class="eq-collage">
          <div class="eq-col-left">
            <div class="eq-photo-box">
              <img src="${data.assets.customs1}" alt="${esc(captions[0])}" style="object-position: center center;" />
              <div class="eq-photo-caption">${esc(captions[0])}</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.teamDetermination}" alt="${esc(captions[1])}" style="object-position: center 42%;" />
              <div class="eq-photo-caption">${esc(captions[1])}</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.fleetShowcaseWide}" alt="${esc(captions[2])}" style="object-position: center 45%;" />
              <div class="eq-photo-caption">${esc(captions[2])}</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.ferryVehicles}" alt="${esc(captions[3])}" style="object-position: center center;" />
              <div class="eq-photo-caption">${esc(captions[3])}</div>
            </div>
          </div>

          <div class="eq-col-right">
            <div class="eq-photo-box">
              <img src="${data.assets.oog3}" alt="${esc(captions[4])}" style="object-position: center 45%;" />
              <div class="eq-photo-caption">${esc(captions[4])}</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.oog1}" alt="${esc(captions[5])}" style="object-position: center center;" />
              <div class="eq-photo-caption">${esc(captions[5])}</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.cotoBargeCement}" alt="${esc(captions[6])}" style="object-position: center 65%;" />
              <div class="eq-photo-caption">${esc(captions[6])}</div>
            </div>
          </div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage14CustomsAndGates(data: BrochureData, L: BrochureLabels): string {
  const svc1 = data.services[0];
  return `
    <section class="sheet" aria-label="Service 1 Customs">
      ${renderRunningHeader(14, "even", L)}

      <div class="svc1-top-band">
        <div class="svc1-wedge-amber"></div>
        <div class="svc1-wedge-navy">
          <span class="svc1-eyebrow">${esc(L.svc1Eyebrow)}</span>
          <h2>${L.svc1HeadingHtml}</h2>
        </div>
      </div>

      <div class="svc1-mid-split">
        <div>
          <div class="svc1-quote-card">
            <p>${esc(svc1.lead)}</p>
          </div>
          <div class="svc1-cap-pills">
            ${svc1.capabilities
              .map(
                (cap) => `
              <div class="svc1-cap-mini">
                <strong>${esc(cap.title)}</strong>
                <span>${esc(cap.desc)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="svc1-portrait-frame">
          <img src="${data.assets.customs2}" alt="Customs Documentation" style="object-position: center 22%;" />
        </div>
      </div>

      <div class="gates-section">
        <div class="gates-section-head">
          <h3>${esc(L.svc1GatesTitle)}</h3>
          <span style="font-size: 7.5pt; font-weight: 700; color: var(--hero-gantry);">${esc(L.svc1GatesRegion)}</span>
        </div>

        <div class="gates-grid">
          ${data.borderGates
            .map(
              (g) => `
            <div class="gate-card">
              <div class="gate-card-top">
                <span class="gate-code">${esc(g.code)}</span>
                <span class="gate-sla">${esc(g.clearanceTime)}</span>
              </div>
              <div class="gate-name">${esc(g.name)}</div>
              <div class="gate-corridor">${esc(g.corridor)}</div>
              <p class="gate-desc">${esc(g.summary)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="svc1-bottom-yard">
        <div class="svc1-yard-gallery">
          <div class="svc1-yard-card">
            <img src="${data.assets.customs1}" alt="Border Customs Counter" style="object-position: center center;" />
          </div>
          <div class="svc1-yard-card">
            <img src="${data.assets.customs3}" alt="VNACCS Declaration" style="object-position: center 45%;" />
          </div>
        </div>
        ${renderBottomLock(data)}
      </div>
    </section>
  `;
}

function renderPage15RoadFreight(data: BrochureData, L: BrochureLabels): string {
  const svc2 = data.services[1];
  const specs = L.svc2Specs;

  return `
    <section class="sheet" aria-label="Service 2 Road Freight">
      ${renderRunningHeader(15, "odd", L)}

      <div class="svc2-top-banner">
        <img src="${data.assets.fleetShowcaseWide}" alt="GT Container Fleet" style="object-position: center 45%;" />
      </div>

      <div class="svc2-overlap-stage">
        <div class="svc2-navy-backing"></div>
        <div class="svc2-inset-photo">
          <img src="${data.assets.fleetVertical}" alt="GT Fleet & Drivers" style="object-position: center 35%;" />
        </div>
        <div class="svc2-ribbon">
          <span>${esc(L.svc2Eyebrow)}</span>
          <h2>${L.svc2HeadingHtml}</h2>
        </div>
      </div>

      <div class="svc2-body">
        <p class="svc2-lead">${esc(svc2.lead)}</p>

        <div class="svc2-caps-grid">
          ${svc2.capabilities
            .map(
              (cap) => `
            <div class="service-cap">
              <h3>${esc(cap.title)}</h3>
              <p>${esc(cap.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="svc2-fleet-specs">
          ${specs
            .map(
              (sp) => `
            <div class="svc2-spec-item">
              <strong class="tabular">${esc(sp.val)}</strong>
              <span>${esc(sp.lbl)}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <div style="margin-top: 4mm; font-size: 8.2pt; color: var(--ink-slate); display: flex; justify-content: space-between; align-items: center;">
          <span>${L.svc2FooterRoute}</span>
          <span style="color: var(--cobalt-gt); font-weight: 700;">${esc(L.svc2FooterWorkshop)}</span>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage16SpecializedCargo(data: BrochureData, L: BrochureLabels): string {
  const svc3 = data.services[2];
  return `
    <section class="sheet" aria-label="Service 3 Specialized Cargo">
      ${renderRunningHeader(16, "even", L)}

      <div class="svc3-header">
        <div>
          <span class="svc3-eyebrow">${esc(L.svc3Eyebrow)}</span>
          <h2>${L.svc3HeadingHtml}</h2>
          <p class="svc3-lead">${esc(svc3.lead)}</p>

          <div class="svc3-list">
            ${svc3.capabilities
              .map(
                (cap) => `
              <div class="svc3-list-item">
                <strong>${svgIcon("shield", { size: 14, color: "#D95B00" })} ${esc(cap.title)}</strong>
                <p>${esc(cap.desc)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="svc3-portrait-col">
          <div class="svc3-photo-card">
            <img src="${data.assets.oog1}" alt="${esc(L.svc3Photo1Caption)}" style="object-position: center center;" />
            <div class="svc3-portrait-caption">${esc(L.svc3Photo1Caption)}</div>
          </div>
          <div class="svc3-photo-card">
            <img src="${data.assets.oog4}" alt="${esc(L.svc3Photo2Caption)}" style="object-position: center center;" />
            <div class="svc3-portrait-caption">${esc(L.svc3Photo2Caption)}</div>
          </div>
        </div>
      </div>

      <div class="svc3-bottom-diagonal">
        <div class="svc3-diag-amber"></div>
        <div class="svc3-diag-navy"></div>
        <div class="svc3-diag-photo">
          <img src="${data.assets.oog3}" alt="Oversized Cargo" style="object-position: center 45%;" />
        </div>
        <div class="svc3-diag-footer-bar"></div>
      </div>
    </section>
  `;
}

function renderPage17CoToMarine(data: BrochureData, L: BrochureLabels): string {
  const svc4 = data.services[3];
  return `
    <section class="sheet" aria-label="Service 4 Co To Marine">
      ${renderRunningHeader(17, "odd", L)}

      <div class="svc4-top-grid">
        <div class="svc4-portrait-card">
          <img src="${data.assets.cotoSeaBarge}" alt="Co To Marine Barge" style="object-position: center center;" />
          <span class="svc4-portrait-tag">${esc(L.svc4Tag)}</span>
        </div>

        <div class="svc4-copy-col">
          <div class="svc4-top-bar"></div>
          <span style="font-size: 7.8pt; font-weight: 800; color: var(--cobalt-gt); letter-spacing: 0.12em; text-transform: uppercase;">${esc(L.svc4Eyebrow)}</span>
          <h2>${L.svc4HeadingHtml}</h2>
          <p class="svc4-lead">${esc(svc4.lead)}</p>

          <div class="svc4-caps">
            ${svc4.capabilities
              .map(
                (cap) => `
              <div class="svc4-cap-item">
                <strong>${esc(cap.title)}</strong>
                <span>${esc(cap.desc)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="svc4-mid-ribbon">${L.svc4MidRibbon}</div>

      <div class="svc4-bottom-gallery">
        <div class="svc4-side-navy"></div>
        <div class="svc4-sea-frame">
          <img src="${data.assets.cotoIslandFreight}" alt="Co To Island Deck Barge" style="object-position: center 62%; transform: scale(1.22); transform-origin: center 75%;" />
        </div>
        <div class="svc4-sea-frame">
          <img src="${data.assets.cotoBargeCement}" alt="Co To Construction Freight" style="object-position: center 62%;" />
        </div>
        <div class="svc4-side-navy"></div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage18PartnersThanks(data: BrochureData, L: BrochureLabels): string {
  return `
    <section class="sheet" aria-label="Partners and Thanks">
      ${renderRunningHeader(18, "even", L)}

      <div class="p17-top-banner">
        <div class="p17-banner-photo">
          <img src="${data.assets.teamDetermination}" alt="GT Logistics Fleet Team" style="object-position: center 82%;" />
        </div>
        <div class="p17-banner-wedge"></div>
      </div>

      <div class="p17-partners-section">
        <h2 class="p17-title">${L.partnersTitleHtml}</h2>
        <div class="why-rule"></div>
        <div class="p17-partners-grid">
          ${data.partners
            .map(
              (pt) => `
            <div class="partner-card">
              <div class="partner-logo-box">
                <img src="${pt.logo}" alt="${esc(pt.name)}" />
              </div>
              <div class="partner-name">${esc(pt.name)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="p17-thanks-box">
        <h3>${L.thanksHeadingHtml}</h3>
        <p>
          ${data.locale === "vi" ? "Bằng tất cả sự trân trọng, " : ""}<strong>${esc(data.companyName)}</strong> ${esc(L.thanksPara1Suffix)}
        </p>
        <p>
          ${esc(L.thanksPara2)}
        </p>
        <div class="p17-thankyou-sign">
          <div>
            <div style="font-size: 8.2pt; font-weight: 700; color: var(--ink-navy);">${L.thanksHotlineTitle}</div>
            <div style="font-size: 9.5pt; font-weight: 800; color: var(--cobalt-gt);" class="tabular">Hotline 24/7: ${esc(data.hotline)} • ${esc(data.email)}</div>
          </div>
          <div class="p17-thankyou-word">Thank you!</div>
        </div>
      </div>

      <div class="p17-bottom-wedges">
        <div class="p17-wedge-3"></div>
        <div class="p17-wedge-2"></div>
        <div class="p17-wedge-1"></div>
      </div>
    </section>
  `;
}

function renderPage19BackCover(data: BrochureData, L: BrochureLabels): string {
  const BL = L.backLabels;
  const contacts: Array<{ icon: IconKey; text: string }> = [
    { icon: "mapPin", text: `<strong>${esc(BL.hq)}</strong> ${esc(data.headquarters)}` },
    { icon: "compass", text: `<strong>${esc(BL.gates)}</strong> ${esc(data.branchLangSon)}` },
    { icon: "phone", text: `<strong>${esc(BL.hotline)}</strong> <span class="tabular">${esc(data.hotline)}</span>` },
    { icon: "tax", text: `<strong>${esc(BL.tax)}</strong> <span class="tabular">${esc(data.taxCode)}</span>` },
    { icon: "mail", text: `<strong>${esc(BL.email)}</strong> ${esc(data.email)}` },
    { icon: "globe", text: `<strong>${esc(BL.website)}</strong> ${esc(data.websiteDisplay)}` },
  ];

  return `
    <section class="sheet" aria-label="Back Cover">
      <div class="back-top-logo">
        <div class="back-logo-img">
          <img class="logo-img" src="${data.assets.logoTransparent}" alt="Logo GT Logistics" />
        </div>
        <div class="back-slogan">${esc(data.tagline)}</div>
      </div>

      <div class="back-fleet-band">
        <img src="${data.assets.coverFleet}" alt="GT Logistics Fleet" style="object-position: center 65%;" />
      </div>
      <div class="horizon-rule"></div>

      <div class="back-bottom-contact">
        <div class="back-title-wrap">
          <div class="back-title-light">${esc(L.backCoverTitleLight)}</div>
          <div class="back-title-bold">${esc(L.backCoverTitleBold)}</div>
        </div>

        <div class="back-info-row">
          <div>
            <div class="back-company-heading">${esc(data.companyName)}</div>
            <ul class="back-contact-list">
              ${contacts
                .map(
                  (c) => `
                <li>
                  <span class="back-contact-icon">${svgIcon(c.icon, { size: 15, color: "#005B9E" })}</span>
                  <span>${c.text}</span>
                </li>
              `
                )
                .join("")}
            </ul>
          </div>

          <div class="cover-qr-card">
            <div class="cover-qr-inner">
              <div class="cover-qr-svg">${data.assets.qrSvg}</div>
              <div class="cover-qr-tag">${esc(data.shortName)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderCompanyProfileHtml(data: BrochureData): string {
  const L = getBrochureLabels(data.locale);
  const pages = [
    renderPage01Cover(data, L),
    renderPage02Toc(data, L),
    renderPage03OpenLetter(data, L),
    renderPage04CompanyInfo(data, L),
    renderPage05BusinessLicense(data, L),
    renderPage06Ecosystem(data, L),
    renderPage07PillarsKpi(data, L),
    renderPage08VisionMission(data, L),
    renderPage09CoreValues(data, L),
    renderPage10WhyUs(data, L),
    renderPage11QualityProcess(data, L),
    renderPage12OrgChart(data, L),
    renderPage13EquipmentCollage(data, L),
    renderPage14CustomsAndGates(data, L),
    renderPage15RoadFreight(data, L),
    renderPage16SpecializedCargo(data, L),
    renderPage17CoToMarine(data, L),
    renderPage18PartnersThanks(data, L),
    renderPage19BackCover(data, L),
  ].join("\n");

  return `<!DOCTYPE html>
<html lang="${esc(L.htmlLang)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(L.docTitlePrefix)} - ${esc(data.companyName)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Noto+Sans+SC:wght@400;500;700;800&display=swap"
    rel="stylesheet"
  />
  <style>${BROCHURE_CSS}</style>
</head>
<body>
  ${pages}
</body>
</html>`;
}
