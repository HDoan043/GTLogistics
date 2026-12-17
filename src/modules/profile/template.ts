import type { BrochureCustomPageData, BrochureData } from "./data";
import { BROCHURE_CSS } from "./styles";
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

function escMultiline(value: unknown): string {
  return esc(value).replace(/\r?\n/g, "<br/>");
}

function renderRunningHeader(
  pageNumber: number,
  variant: "even" | "odd",
  data: BrochureData,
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
        <span class="rh-label"><strong>${esc(data.runningHeaderBrand)}</strong> ${esc(data.runningHeaderTitle)}</span>
      </header>
    `;
  }
  return `
    <header class="${cls}">
      <span class="rh-label"><strong>${esc(data.runningHeaderBrand)}</strong> ${esc(data.runningHeaderTitle)}</span>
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

function renderPage01Cover(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="Trang bìa trước">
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
          <span>${esc(data.coverYearPrefix)} • ${esc(data.generatedYear)}</span>
        </div>
      </div>

      <div class="cover-stage">
        <svg class="cover-svg-layer" viewBox="0 0 794 567" preserveAspectRatio="none" style="z-index: 1;">
          <path d="M 55 82 A 315 315 0 0 0 55 485 L 106 447 A 255 255 0 0 1 106 120 Z" fill="#0B1F3A" />
          <path d="M 148 134 A 232 232 0 0 0 148 433 L 210 433 A 188 188 0 0 1 210 134 Z" fill="#D95B00" />
        </svg>

        <div class="cover-photo-hex">
          <img src="${data.assets.coverFleet}" alt="GT Logistics Container Fleet" />
          <svg class="cover-svg-layer" viewBox="0 0 650 514" preserveAspectRatio="none" style="z-index: 3;">
            <circle cx="545" cy="260" r="265" fill="none" stroke="#FFFFFF" stroke-width="48" opacity="0.18" />
            <circle cx="545" cy="260" r="180" fill="none" stroke="#38BDF8" stroke-width="26" opacity="0.14" />
          </svg>
        </div>
      </div>

      <div class="cover-bottom">
        <div class="cover-title-group">
          <div class="cover-kicker">${esc(data.tagline)}</div>
          <div class="cover-h1-solid">${esc(data.coverH1Solid)}</div>
          <div class="cover-h1-stroke">${esc(data.coverH1Stroke)}</div>
          <div class="cover-rule"></div>
          <div class="cover-company-name">${esc(data.companyName)}</div>
          <div class="cover-address">${esc(data.headquarters)}</div>
          <div class="cover-meta-pills">
            <span class="cover-meta-pill tabular">${data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST"}: ${esc(data.taxCode)}</span>
            <span class="cover-meta-pill tabular">Hotline 24/7: ${esc(data.hotline)}</span>
            <span class="cover-meta-pill">${esc(data.coverMetaRight)}</span>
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

function renderPage02Toc(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="${esc(data.tocTitle)}">
      ${renderRunningHeader(2, "even", data)}
      <div class="toc-wedge-mineral"></div>
      <div class="toc-wedge-navy"></div>

      <div class="toc-banner-ribbon">
        <div class="toc-banner-title">${esc(data.tocTitle)}</div>
        <div class="toc-banner-sub">${esc(data.tocSub)}</div>
      </div>

      <div class="toc-hero-photo">
        <img src="${data.assets.tocOfficeWide}" alt="${esc(data.tocHeroCaption)}" style="object-position: center 45%;" />
        <div class="toc-hero-caption">
          <span>${esc(data.tocHeroCaption)}</span>
          <span class="tabular">${data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST"}: ${esc(data.taxCode)}</span>
        </div>
      </div>

      <div class="toc-grid">
        ${data.tocEntries
          .map(
            (item) => `
          <div class="toc-item">
            <div>
              <span class="toc-item-label">${esc(item.label)}</span>
              <span class="toc-item-sub">${esc(item.sub)}</span>
            </div>
            <span class="toc-page-pill">${esc(item.page)}</span>
          </div>
        `
          )
          .join("")}
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage03OpenLetter(data: BrochureData): string {
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "Tax ID" : "MST";
  const greetingHtml = esc(data.openLetterGreeting).replace(
    "__COMPANY__",
    `<strong>${esc(data.companyName)}</strong>`
  );
  return `
    <section class="sheet" aria-label="${esc(data.openLetterTitle)}">
      ${renderRunningHeader(3, "odd", data, { light: true })}
      <div class="letter-backdrop">
        <img src="${data.assets.openLetterPort}" alt="GT Logistics Port" style="object-position: center center;" />
      </div>

      <div class="letter-ribbon">
        <h2>${esc(data.openLetterTitle)}</h2>
        <span>${esc(data.openLetterSub)}</span>
      </div>

      <article class="letter-card-frame">
        <div class="horizon-rule"></div>
        <div class="letter-body">
          <div class="letter-salutation">${esc(data.openLetterSalutation)}</div>
          <p>${greetingHtml}</p>
          ${data.openLetterParagraphs.map((p) => `<p>${esc(p)}</p>`).join("")}

          <div class="letter-highlight-strip">
            “${esc(data.tagline)}” — ${esc(data.openLetterHighlightTail)}
          </div>

          <p>${esc(data.openLetterClosing)}</p>
          <p style="margin-bottom: 0; white-space: pre-line;">${esc(data.openLetterSignOff)}</p>

          <div class="letter-signature">
            <div style="font-size: 7.8pt; color: #94A3B8; max-width: 70mm;">
              <div><strong>${esc(data.companyName)}</strong></div>
              <div>${mstLabel}: <span class="tabular">${esc(data.taxCode)}</span> • Hotline: <span class="tabular">${esc(data.hotline)}</span></div>
            </div>
            <div class="letter-sig-block">
              <div class="letter-sig-role">${esc(data.openLetterRole)}</div>
              <div class="letter-sig-name">${esc(data.legalRep.toUpperCase())}</div>
            </div>
          </div>
        </div>
      </article>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage04CompanyInfo(data: BrochureData): string {
  const F = data.companyFields;
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST";
  const hidden = new Set(data.hiddenLegalKeys || []);

  // Respect hiddenLegalKeys and show both corporate companyPhone & 24/7 hotline (Test.md S2)
  const nameLines = [
    !hidden.has("companyName") ? `<strong>${esc(data.companyName)}</strong>` : "",
    `${esc(F.tradeNameLabel)} <strong>${esc(data.shortName)}</strong>`,
    !hidden.has("taxCode") ? `${esc(F.taxLabel)} <strong class="tabular">${esc(data.taxCode)}</strong>` : "",
  ].filter(Boolean);

  const phoneLines = [
    !hidden.has("companyPhone")
      ? `${esc(F.companyPhoneLabel)} <strong class="tabular">${esc(data.companyPhone)}</strong>`
      : "",
    !hidden.has("hotline")
      ? `${esc(F.dispatchLabel)} <strong class="tabular">${esc(data.hotline)}</strong>`
      : "",
    esc(data.workingHours),
  ].filter(Boolean);

  const portalLines = [
    !hidden.has("email") ? `Email: <strong>${esc(data.email)}</strong>` : "",
    `Website: <strong>${esc(data.websiteDisplay)}</strong>`,
  ].filter(Boolean);

  const repLines = [
    !hidden.has("legalRep") ? `${esc(F.directorLabel)} <strong>${esc(data.legalRep)}</strong>` : "",
    `${esc(F.ecosystemLabel)} <strong>${esc(F.ecosystemValue)}</strong>`,
  ].filter(Boolean);

  const fields: Array<{ icon: IconKey; title: string; html: string }> = [
    {
      icon: "building",
      title: F.nameTitle,
      html: nameLines.join("<br/>"),
    },
    {
      icon: "mapPin",
      title: F.hqTitle,
      html: `<strong>${esc(F.hqLabel)}</strong> ${esc(data.headquarters)}<br/><strong>${esc(F.gatesLabel)}</strong> ${esc(data.branchLangSon)}`,
    },
    {
      icon: "phone",
      title: F.hotlineTitle,
      html: phoneLines.join("<br/>"),
    },
    {
      icon: "mail",
      title: F.portalTitle,
      html: portalLines.join("<br/>"),
    },
    {
      icon: "globe",
      title: F.portsTitle,
      html: `<strong>${esc(F.haiPhongLabel)}</strong> ${esc(data.branchHaiPhong)}<br/><strong>${esc(F.coToLabel)}</strong> ${esc(data.branchCoTo)}`,
    },
    {
      icon: "userCheck",
      title: F.repTitle,
      html: repLines.join("<br/>"),
    },
  ];

  const extrasHtml =
    data.legalExtraItems.length > 0
      ? `
        <div class="legal-extras-strip">
          ${data.legalExtraItems
            .map(
              (it) =>
                `<div class="legal-extra-item"><strong>${esc(it.label)}:</strong> ${esc(it.value)}</div>`
            )
            .join("")}
        </div>
      `
      : "";

  return `
    <section class="sheet" aria-label="${esc(data.companyName)}">
      ${renderRunningHeader(4, "even", data)}
      <div class="legal-top-amber-slash"></div>
      <div class="legal-top-wedge"></div>
      <div class="legal-top-navy-corner"></div>

      <div class="legal-header-block">
        <h2>${escMultiline(data.companyInfoTitle)}</h2>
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

      ${extrasHtml}

      <div class="legal-bottom-split">
        <div class="legal-bottom-photo">
          <img src="${data.assets.officeWorkstations}" alt="GT Logistics Operations Office" style="object-position: center 40%;" />
        </div>
        <div class="legal-bottom-wedge-right"></div>
        <div class="legal-bottom-badge">
          <div style="font-size: 7.5pt; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85;">${esc(data.legalBadgeEyebrow)}</div>
          <div style="font-family: Archivo, 'Be Vietnam Pro', 'Noto Sans SC', 'Microsoft YaHei', sans-serif; font-size: 13pt; font-weight: 800;" class="tabular">${mstLabel} ${esc(data.taxCode)}</div>
          <div style="font-size: 7.5pt; color: #38BDF8; font-weight: 600;">${esc(data.legalBadgeNote)}</div>
        </div>
      </div>
    </section>
  `;
}

function renderPage05BusinessLicense(data: BrochureData): string {
  const mstLabel = data.locale === "zh" ? "税号" : data.locale === "en" ? "TAX ID" : "MST";
  return `
    <section class="sheet" aria-label="${esc(data.dkkdTitle)}">
      ${renderRunningHeader(5, "odd", data)}

      <div class="dkkd-header">
        <div>
          <h2>${esc(data.dkkdTitle)}</h2>
          <div class="dkkd-sub">${esc(data.dkkdSubPrefix)} • ${esc(data.companyName)}</div>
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

function buildEcosystemCircuitSvg(count: number): string {
  const n = Math.max(1, count);
  if (n === 1) {
    return `<svg class="eco-circuit-svg" viewBox="0 0 672 60" preserveAspectRatio="none" aria-hidden="true">
      <line x1="336" y1="4" x2="336" y2="56" stroke="#005B9E" stroke-width="1.8" />
      <circle cx="336" cy="4" r="3.5" fill="#005B9E" />
      <circle cx="336" cy="56" r="3.5" fill="#005B9E" />
    </svg>`;
  }
  const palette = ["#0B1F3A", "#005B9E", "#D95B00", "#0369A1"];
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const startX = Math.round(672 / (2 * n) + (i * 672) / n);
    const offsetFromCenter = i - (n - 1) / 2;
    const endX = Math.round(336 + offsetFromCenter * 20);
    const stroke = palette[i % palette.length];
    if (Math.abs(startX - endX) < 3) {
      parts.push(`<line x1="${startX}" y1="4" x2="${endX}" y2="56" stroke="${stroke}" stroke-width="1.8" />`);
    } else {
      const dir = endX > startX ? 1 : -1;
      parts.push(`<path d="M ${startX} 4 L ${startX} 28 Q ${startX} 34 ${startX + 6 * dir} 34 L ${endX - 6 * dir} 34 Q ${endX} 34 ${endX} 40 L ${endX} 56" fill="none" stroke="${stroke}" stroke-width="1.6" />`);
    }
    parts.push(`<circle cx="${startX}" cy="4" r="3.5" fill="${stroke}" />`);
    parts.push(`<circle cx="${endX}" cy="56" r="3.5" fill="${stroke}" />`);
  }
  return `<svg class="eco-circuit-svg" viewBox="0 0 672 60" preserveAspectRatio="none" aria-hidden="true">${parts.join("")}</svg>`;
}

function renderPage06Ecosystem(data: BrochureData): string {
  const n = Math.max(1, data.ecosystem.length);
  return `
    <section class="sheet" aria-label="${esc(data.ecosystemHeading)}">
      ${renderRunningHeader(6, "even", data)}

      <div class="eco-header">
        <h2>${esc(data.ecosystemHeading)}</h2>
        <p>${esc(data.ecosystemDesc)}</p>
      </div>

      <div class="eco-hub-zone">
        <div class="eco-map-bg">${svgCorridorBackdrop()}</div>

        <div class="eco-cards-row" style="grid-template-columns: repeat(${Math.min(4, n)}, minmax(0, 1fr)); gap: ${n >= 4 ? "3.2mm" : "7mm"};">
          ${data.ecosystem
            .map(
              (unit, idx) => `
            <div class="eco-card card">
              <span class="eco-card-num tabular">${String(idx + 1).padStart(2, "0")}</span>
              <div>
                <div class="eco-card-tag">${esc(unit.tag)}</div>
                <div class="eco-card-name">${esc(unit.name)}</div>
                <div class="eco-card-role">${esc(unit.role)}</div>
                <p class="eco-card-desc">${esc(unit.desc)}</p>
              </div>
              <div class="eco-card-metric tabular">${esc(unit.metric)} — ${esc(unit.metricLabel)}</div>
            </div>
          `
            )
            .join("")}
        </div>

        ${buildEcosystemCircuitSvg(n)}

        <div class="eco-hub-capsule">
          <span>${esc(data.shortName)} • ${esc(data.ecoHubCapsule)}</span>
        </div>
      </div>

      <div class="eco-lower-split">
        <div class="eco-lower-bottom-wedge"></div>
        <div class="eco-lower-left-photo">
          <img src="${data.assets.officePerspective}" alt="GT Logistics Operations Floor" style="object-position: center center;" />
        </div>
        <div class="eco-lower-navy-stripe"></div>

        <div class="eco-lower-ribbon">${esc(data.ecoLowerRibbon)}</div>

        <div class="eco-quote-box">
          <div class="eco-quote-mark">“</div>
          <div class="eco-quote-text">${esc(data.tagline)}</div>
          <div style="font-size: 8pt; color: var(--ink-slate); margin-top: 2mm; line-height: 1.48;">
            ${esc(data.ecoQuoteSub)}
          </div>
        </div>

        <div class="eco-lower-right-photo">
          <img src="${data.assets.teamDetermination}" alt="GT Logistics Fleet & Drivers" style="object-position: center 35%;" />
        </div>
      </div>
    </section>
  `;
}

function renderPage07PillarsKpi(data: BrochureData): string {
  const pillarIcons: IconKey[] = ["compass", "truck", "fileCheck", "shield"];
  return `
    <section class="sheet" aria-label="${esc(data.pillarsTitle)}">
      ${renderRunningHeader(7, "odd", data)}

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
          <h2>${esc(data.pillarsTitle)}</h2>
          <div style="font-size: 8.5pt; color: var(--ink-slate);">${esc(data.pillarsSubtitle)}</div>
        </div>
        <span style="padding: 4px 11px; border-radius: 9999px; background: var(--ink-navy); color: #FFFFFF; font-size: 7.5pt; font-weight: 700;">${esc(data.pillarsBadge)}</span>
      </div>

      <div class="pillars-grid">
        ${data.pillars
          .map(
            (pillar, idx) => `
          <div class="pillar-card">
            <div class="pillar-head">
              <span class="pillar-icon-ring">${svgIcon(pillarIcons[idx % pillarIcons.length], { size: 15, color: "#38BDF8" })}</span>
              <h3 class="pillar-title">${esc(pillar.title)}</h3>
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

function renderPage08VisionMission(data: BrochureData): string {
  return `
    <section class="sheet vm-sheet" aria-label="Vision and Mission">
      ${renderRunningHeader(8, "even", data)}

      <div class="vm-left-photo">
        <img src="${data.assets.fleetVertical}" alt="GT Logistics Container Drivers" style="object-position: center center;" />
      </div>
      <div class="vm-vertical-ribbon"></div>
      <div class="vm-hairline"></div>

      <div class="vm-right-pane">
        <h2 class="vm-heading">${esc(data.vmHeadingLead)}<br/><span>${esc(data.vmHeadingAccent)}</span></h2>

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
            <img src="${data.assets.missionMedallion}" alt="Customs Specialists" style="object-position: center 20%;" />
            <div class="vm-medallion-ring"></div>
          </div>
          <div class="vm-pill-bar amber">${esc(data.missionTitle.toUpperCase())}</div>
          <p class="vm-copy">${esc(data.missionText)}</p>
        </div>

        <div class="vm-strategy-box">
          <div class="vm-strategy-title">${esc(data.vmStrategyTitle)}</div>
          <div class="vm-strategy-grid">
            ${data.vmStrategies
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

function renderPage09CoreValues(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="${esc(data.coreValuesTitle)}">
      ${renderRunningHeader(9, "odd", data)}

      <div class="cv-side-backdrop">
        <img src="${data.assets.officeMainFloor}" alt="GT Logistics Office" style="object-position: center center;" />
      </div>

      <div class="cv-header">
        <h2>${esc(data.coreValuesTitle)}</h2>
        <div class="cv-header-rule"></div>
      </div>

      <div class="cv-dark-panel">
        <div class="cv-grid">
          ${data.coreValues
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

function renderPage10WhyUs(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="${esc(data.whyUsTitle)}">
      ${renderRunningHeader(10, "even", data)}

      <div class="why-header">
        <h2>${esc(data.whyUsTitle)}</h2>
        <div class="why-rule"></div>
        <p>${esc(data.whyUsDescription)}</p>
      </div>

      <div class="why-matrix-band">
        <div class="why-matrix-grid">
          <span class="why-diamond d1"></span>
          <span class="why-diamond d2"></span>
          ${data.whyUsMatrixItems
            .map(
              (item) => `
            <div class="why-cell matrix-cell">
              <div class="why-circle-icon">${svgIcon(item.icon, { size: 22, color: "#FFFFFF" })}</div>
              <div class="why-cell-title">${esc(item.title)}</div>
              <p class="why-cell-desc">${esc(item.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="why-bottom-panorama">
        <img src="${data.assets.whyBottomPanorama}" alt="GT Logistics Fleet Lineup" style="object-position: center 45%;" />
        <div class="why-bottom-fade"></div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage11QualityProcess(data: BrochureData): string {
  const posList = ["tl", "tr", "bl", "br"];
  return `
    <section class="sheet" aria-label="${esc(data.qmHeading)}">
      ${renderRunningHeader(11, "odd", data)}

      <div class="qm-header">
        <h2>${esc(data.qmHeading)}</h2>
        <div class="why-rule"></div>
      </div>

      <div class="qm-band">
        <svg class="qm-connector-ring" viewBox="0 0 476 310" aria-hidden="true">
          <rect x="64" y="34" width="160" height="242" rx="34" fill="#005B9E" opacity="0.92" />
          <rect x="252" y="34" width="160" height="242" rx="34" fill="#D95B00" opacity="0.92" />
          <circle cx="238" cy="155" r="96" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="6 5" />
        </svg>

        <div class="qm-quad-grid">
          ${data.qmSteps
            .map(
              (s, idx) => `
            <div class="quad-card ${posList[idx] || (idx % 2 === 0 ? "tl" : "tr")}">
              <span class="quad-badge">${esc(s.num)}</span>
              <h3 class="quad-title">${esc(s.title)}</h3>
              <p class="quad-desc">${esc(s.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="qm-center-hub">
          <img class="logo-img" src="${data.assets.qmCenterLogo}" alt="GT Logistics Hub" />
        </div>
      </div>

      <div class="qm-bottom-quote">
        <div class="qm-bottom-quote-bg">
          <img src="${data.assets.qmBottomBg}" alt="GT Logistics Conference" style="object-position: center 35%;" />
        </div>
        <div class="qm-bottom-quote-inner">
          <div style="font-family: Archivo, 'Be Vietnam Pro', 'Noto Sans SC', 'Microsoft YaHei', sans-serif; font-size: 24pt; color: var(--hero-gantry); line-height: 0.7;">“</div>
          <div class="qm-quote-vi">${esc(data.qmQuotePrimary)}</div>
          <div class="qm-quote-en">${esc(data.qmQuoteSecondary)}</div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function buildOrgTreeConnectorSvg(count: number): string {
  const n = Math.max(1, count);
  if (n === 1) {
    return `<svg viewBox="0 0 680 34" width="100%" height="34" style="display: block; margin-bottom: -8mm;" aria-hidden="true">
      <line x1="340" y1="0" x2="340" y2="32" stroke="#44556B" stroke-width="1.6" />
    </svg>`;
  }
  const centers = Array.from({ length: n }, (_, i) => Math.round(680 / (2 * n) + (i * 680) / n));
  const minX = centers[0];
  const maxX = centers[centers.length - 1];
  const drops = centers
    .map((x) => `<line x1="${x}" y1="16" x2="${x}" y2="32" stroke="#44556B" stroke-width="1.5" />`)
    .join("");
  return `<svg viewBox="0 0 680 34" width="100%" height="34" style="display: block; margin-bottom: -8mm;" aria-hidden="true">
    <line x1="340" y1="0" x2="340" y2="16" stroke="#44556B" stroke-width="1.6" />
    <path d="M ${minX} 16 L ${maxX} 16" stroke="#44556B" stroke-width="1.6" fill="none" />
    ${drops}
  </svg>`;
}

function renderPage12OrgChart(data: BrochureData): string {
  const people = Array.from({ length: 20 }, (_, i) =>
    svgHumanPictogram(i % 4 === 1 ? "#38BDF8" : "#D95B00")
  ).join("");
  const n = Math.max(1, data.orgDepts.length);

  return `
    <section class="sheet" aria-label="${esc(data.orgHeading)}">
      ${renderRunningHeader(12, "even", data)}
      <div class="org-halftone"></div>

      <div class="org-header">
        <h2>${esc(data.orgHeading)}</h2>
        <div class="cv-header-rule"></div>
      </div>

      <div class="org-tree">
        <div class="org-director org-node">
          <strong>${esc(data.orgDirectorTitle)}</strong>
          <span>${esc(data.legalRep)} • ${esc(data.orgDirectorSubTail)}</span>
        </div>

        ${buildOrgTreeConnectorSvg(n)}

        <div class="org-depts-grid" style="grid-template-columns: repeat(${n}, 1fr);">
          ${data.orgDepts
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
        ${data.orgStats
          .map(
            (st) => `
          <div class="org-mid-stat-pill">
            <strong class="tabular">${esc(st.num)}</strong>
            <span>${esc(st.desc)}</span>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="org-staff-banner">
        <div class="org-staff-copy">
          <strong>${esc(data.orgBannerTitle)}</strong>
          ${data.orgBannerBullets.map((b) => `<br/>• ${esc(b)}`).join("")}
        </div>

        <div class="org-pictograms">${people}</div>

        <div class="org-staff-copy" style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 3mm; font-size: 8.3pt;">
          ${esc(data.orgBannerClosing)}
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage13EquipmentCollage(data: BrochureData): string {
  const rings = data.eqRings;
  const gallery = data.eqGallery;
  const splitIdx = Math.ceil(gallery.length * 0.57);
  const leftPhotos = gallery.slice(0, splitIdx);
  const rightPhotos = gallery.slice(splitIdx);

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
    <section class="sheet" aria-label="${esc(data.eqTitle)}">
      ${renderRunningHeader(13, "odd", data)}

      <div class="eq-bg-watermark">
        <img src="${data.assets.eqWatermark}" alt="Container Fleet" style="object-position: center 45%;" />
      </div>

      <div class="eq-sheet-card">
        <div class="eq-navy-head">
          <h2>${esc(data.eqTitle)}</h2>
          <p>${esc(data.eqDesc)}</p>
        </div>

        <div class="eq-rings-row">
          ${rings
            .map((r, i) => `${renderRing(r.icon, r.label)}${i < rings.length - 1 ? `<div class="eq-ring-arrow">→</div>` : ""}`)
            .join("")}
        </div>

        <div class="eq-collage">
          <div class="eq-col-left">
            ${leftPhotos
              .map(
                (item) => `
              <div class="eq-photo-box">
                <img src="${item.image}" alt="${esc(item.caption)}" style="object-position: center center;" />
                <div class="eq-photo-caption">${esc(item.caption)}</div>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="eq-col-right">
            ${rightPhotos
              .map(
                (item) => `
              <div class="eq-photo-box">
                <img src="${item.image}" alt="${esc(item.caption)}" style="object-position: center center;" />
                <div class="eq-photo-caption">${esc(item.caption)}</div>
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

function renderPage14CustomsAndGates(data: BrochureData): string {
  const svc1 = data.services[0];
  if (!svc1) return "";
  return `
    <section class="sheet" aria-label="Service 1 Customs">
      ${renderRunningHeader(14, "even", data)}

      <div class="svc1-top-band">
        <div class="svc1-wedge-amber"></div>
        <div class="svc1-wedge-navy">
          <span class="svc1-eyebrow">${esc(data.svc1Eyebrow)}</span>
          <h2>${escMultiline(data.svc1Heading)}</h2>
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
          <h3>${esc(data.svc1GatesTitle)}</h3>
          <span style="font-size: 7.5pt; font-weight: 700; color: var(--hero-gantry);">${esc(data.svc1GatesRegion)}</span>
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

function renderPage15RoadFreight(data: BrochureData): string {
  const svc2 = data.services[1];
  if (!svc2) return "";
  const specs = data.svc2Specs;
  const specCols = Math.max(1, Math.min(5, specs.length));

  return `
    <section class="sheet" aria-label="Service 2 Road Freight">
      ${renderRunningHeader(15, "odd", data)}

      <div class="svc2-top-banner">
        <img src="${data.assets.fleetShowcaseWide}" alt="GT Container Fleet" style="object-position: center 45%;" />
      </div>

      <div class="svc2-overlap-stage">
        <div class="svc2-navy-backing"></div>
        <div class="svc2-inset-photo">
          <img src="${data.assets.fleetVerticalSvc2}" alt="GT Fleet & Drivers" style="object-position: center 35%;" />
        </div>
        <div class="svc2-ribbon">
          <span>${esc(data.svc2Eyebrow)}</span>
          <h2>${escMultiline(data.svc2Heading)}</h2>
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

        <div class="svc2-fleet-specs" style="grid-template-columns: repeat(${specCols}, 1fr);">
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
          <span>${esc(data.svc2FooterRoute)}</span>
          <span style="color: var(--cobalt-gt); font-weight: 700;">${esc(data.svc2FooterWorkshop)}</span>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage16SpecializedCargo(data: BrochureData): string {
  const svc3 = data.services[2];
  if (!svc3) return "";
  return `
    <section class="sheet" aria-label="Service 3 Specialized Cargo">
      ${renderRunningHeader(16, "even", data)}

      <div class="svc3-header">
        <div>
          <span class="svc3-eyebrow">${esc(data.svc3Eyebrow)}</span>
          <h2>${escMultiline(data.svc3Heading)}</h2>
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
            <img src="${data.assets.oog1}" alt="${esc(data.svc3Photo1Caption)}" style="object-position: center center;" />
            <div class="svc3-portrait-caption">${esc(data.svc3Photo1Caption)}</div>
          </div>
          <div class="svc3-photo-card">
            <img src="${data.assets.oog4}" alt="${esc(data.svc3Photo2Caption)}" style="object-position: center center;" />
            <div class="svc3-portrait-caption">${esc(data.svc3Photo2Caption)}</div>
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

function renderPage17CoToMarine(data: BrochureData): string {
  const svc4 = data.services[3];
  if (!svc4) return "";
  return `
    <section class="sheet" aria-label="Service 4 Co To Marine">
      ${renderRunningHeader(17, "odd", data)}

      <div class="svc4-top-grid">
        <div class="svc4-portrait-card">
          <img src="${data.assets.cotoSeaBarge}" alt="Co To Marine Barge" style="object-position: center center;" />
          <span class="svc4-portrait-tag">${esc(data.svc4Tag)}</span>
        </div>

        <div class="svc4-copy-col">
          <div class="svc4-top-bar"></div>
          <span style="font-size: 7.8pt; font-weight: 800; color: var(--cobalt-gt); letter-spacing: 0.12em; text-transform: uppercase;">${esc(data.svc4Eyebrow)}</span>
          <h2>${escMultiline(data.svc4Heading)}</h2>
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

      <div class="svc4-mid-ribbon">${esc(data.svc4MidRibbon)}</div>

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

function renderPage18PartnersThanks(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="Partners and Thanks">
      ${renderRunningHeader(18, "even", data)}

      <div class="p17-top-banner">
        <div class="p17-banner-photo">
          <img src="${data.assets.partnersBanner}" alt="GT Logistics Fleet Team" style="object-position: center 82%;" />
        </div>
        <div class="p17-banner-wedge"></div>
      </div>

      <div class="p17-partners-section">
        <h2 class="p17-title">${esc(data.partnersTitle)}</h2>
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
        <h3>${esc(data.thanksHeading)}</h3>
        <p>
          ${data.locale === "vi" ? "Bằng tất cả sự trân trọng, " : ""}<strong>${esc(data.companyName)}</strong> ${esc(data.thanksPara1Suffix)}
        </p>
        <p>${esc(data.thanksPara2)}</p>
        <div class="p17-thankyou-sign">
          <div>
            <div style="font-size: 8.2pt; font-weight: 700; color: var(--ink-navy);">${esc(data.thanksHotlineTitle)}</div>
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

function renderCustomPage(cp: BrochureCustomPageData, data: BrochureData): string {
  const variant = cp.pageNumber % 2 === 0 ? "even" : "odd";
  const body =
    cp.layout === "gallery"
      ? `
        <div class="cp-gallery-grid">
          ${cp.images
            .map(
              (img) => `
            <div class="cp-gallery-card">
              <div class="cp-gallery-photo">
                <img src="${img.src}" alt="${esc(img.caption)}" />
              </div>
              <div class="cp-gallery-cap">${esc(img.caption)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `
      : `
        <div class="cp-diagram-grid">
          ${cp.steps
            .map(
              (st) => `
            <div class="cp-step-card card">
              <span class="cp-step-num tabular">${esc(st.num)}</span>
              <h3 class="cp-step-title">${esc(st.title)}</h3>
              <p class="cp-step-desc">${esc(st.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;

  return `
    <section class="sheet" aria-label="${esc(cp.pageTitle)}">
      ${renderRunningHeader(cp.pageNumber, variant, data)}
      <div class="cp-header">
        <div class="cp-eyebrow">${esc(data.runningHeaderBrand)} • APPENDIX</div>
        <h2 class="cp-title">${esc(cp.pageTitle)}</h2>
        <p class="cp-subtitle">${esc(cp.subtitle)}</p>
      </div>
      <div class="cp-summary-box">${esc(cp.summary)}</div>
      ${body}
      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage19BackCover(data: BrochureData): string {
  const BL = data.backLabels;
  const hidden = new Set(data.hiddenLegalKeys || []);
  const contacts: Array<{ icon: IconKey; text: string }> = [
    { icon: "mapPin", text: `<strong>${esc(BL.hq)}</strong> ${esc(data.headquarters)}` },
    { icon: "compass", text: `<strong>${esc(BL.gates)}</strong> ${esc(data.branchLangSon)}` },
    ...(!hidden.has("companyPhone")
      ? [{ icon: "phone" as IconKey, text: `<strong>${esc(BL.companyPhone)}</strong> <span class="tabular">${esc(data.companyPhone)}</span>` }]
      : []),
    ...(!hidden.has("hotline")
      ? [{ icon: "phone" as IconKey, text: `<strong>${esc(BL.hotline)}</strong> <span class="tabular">${esc(data.hotline)}</span>` }]
      : []),
    ...(!hidden.has("taxCode")
      ? [{ icon: "tax" as IconKey, text: `<strong>${esc(BL.tax)}</strong> <span class="tabular">${esc(data.taxCode)}</span>` }]
      : []),
    ...(!hidden.has("email")
      ? [{ icon: "mail" as IconKey, text: `<strong>${esc(BL.email)}</strong> ${esc(data.email)}` }]
      : []),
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
        <img src="${data.assets.backCoverFleet}" alt="GT Logistics Fleet" style="object-position: center 65%;" />
      </div>
      <div class="horizon-rule"></div>

      <div class="back-bottom-contact">
        <div class="back-title-wrap">
          <div class="back-title-light">${esc(data.backCoverTitleLight)}</div>
          <div class="back-title-bold">${esc(data.backCoverTitleBold)}</div>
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
  const htmlLang = data.locale === "zh" ? "zh-CN" : data.locale === "en" ? "en" : "vi";
  const docTitlePrefix =
    data.locale === "zh" ? "企业能力手册" : data.locale === "en" ? "Company Profile" : "Hồ Sơ Năng Lực";

  const pages = [
    renderPage01Cover(data),
    renderPage02Toc(data),
    renderPage03OpenLetter(data),
    renderPage04CompanyInfo(data),
    renderPage05BusinessLicense(data),
    renderPage06Ecosystem(data),
    renderPage07PillarsKpi(data),
    renderPage08VisionMission(data),
    renderPage09CoreValues(data),
    renderPage10WhyUs(data),
    renderPage11QualityProcess(data),
    renderPage12OrgChart(data),
    renderPage13EquipmentCollage(data),
    renderPage14CustomsAndGates(data),
    renderPage15RoadFreight(data),
    renderPage16SpecializedCargo(data),
    renderPage17CoToMarine(data),
    renderPage18PartnersThanks(data),
    ...data.customPages.map((cp) => renderCustomPage(cp, data)),
    renderPage19BackCover(data),
  ]
    .filter(Boolean)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${esc(htmlLang)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(docTitlePrefix)} - ${esc(data.companyName)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
    rel="stylesheet"
  />
  <style>${BROCHURE_CSS}</style>
</head>
<body>
  ${pages}
</body>
</html>`;
}
