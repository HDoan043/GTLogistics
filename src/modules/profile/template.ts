import type { BrochureData } from "./data";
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

function renderRunningHeader(
  pageNumber: number,
  variant: "even" | "odd",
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
        <span class="rh-label"><strong>GT LOGISTICS</strong> COMPANY PROFILE</span>
      </header>
    `;
  }
  return `
    <header class="${cls}">
      <span class="rh-label"><strong>GT LOGISTICS</strong> COMPANY PROFILE</span>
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
  return `
    <footer class="bottom-lock">
      <div class="bottom-lock-accent"></div>
      <div class="bottom-lock-navy">
        <span><strong>${esc(data.companyName)}</strong> — MST ${esc(data.taxCode)}</span>
        <span>HOTLINE 24/7: <strong>${esc(data.hotline)}</strong> • ${esc(data.websiteShort)}</span>
      </div>
    </footer>
  `;
}

function renderPage01Cover(data: BrochureData): string {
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
          <span>HỒ SƠ NĂNG LỰC • ${esc(data.generatedYear)}</span>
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
          <div class="cover-h1-solid">COMPANY</div>
          <div class="cover-h1-stroke">PROFILE</div>
          <div class="cover-rule"></div>
          <div class="cover-company-name">${esc(data.companyName)}</div>
          <div class="cover-address">${esc(data.headquarters)}</div>
          <div class="cover-meta-pills">
            <span class="cover-meta-pill tabular">MST: ${esc(data.taxCode)}</span>
            <span class="cover-meta-pill tabular">Hotline 24/7: ${esc(data.hotline)}</span>
            <span class="cover-meta-pill">4 Cửa khẩu Bắc Bộ • 50+ Đầu kéo • Tàu Sà Lan Cô Tô</span>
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
  const tocEntries = [
    { label: "THƯ NGỎ BAN GIÁM ĐỐC", sub: "Lời chào & cam kết đồng hành", page: "03" },
    { label: "THÔNG TIN DOANH NGHIỆP", sub: "Hồ sơ pháp lý & hệ thống điểm trực", page: "04" },
    { label: "HỆ SINH THÁI 3 ĐƠN VỊ", sub: "GT Logistics • Việt Phúc • Vận Tải Cô Tô", page: "05" },
    { label: "NĂNG LỰC CỐT LÕI & CHỈ SỐ KPI", sub: "Phạm vi phủ sóng & quy mô vận tải", page: "06" },
    { label: "TẦM NHÌN, SỨ MỆNH & CHIẾN LƯỢC", sub: "Định hướng phát triển bền vững", page: "07" },
    { label: "GIÁ TRỊ CỐT LÕI", sub: "6 chuẩn mực vận hành GT Logistics", page: "08" },
    { label: "VÌ SAO CHỌN GT LOGISTICS?", sub: "6 lợi thế cạnh tranh vượt trội", page: "09" },
    { label: "QUY TRÌNH & QUẢN LÝ CHẤT LƯỢNG", sub: "Chuẩn hóa 4 bước khép kín", page: "10" },
    { label: "SƠ ĐỒ TỔ CHỨC & NHÂN LỰC", sub: "Cơ cấu vận hành đa phòng ban", page: "11" },
    { label: "NĂNG LỰC THIẾT BỊ & PHƯƠNG TIỆN", sub: "50+ đầu kéo, cẩu bãi & sà lan", page: "12" },
    { label: "HẢI QUAN & 4 CỬA KHẨU CHIẾN LƯỢC", sub: "Móng Cái • Hữu Nghị • Tân Thanh • Chi Ma", page: "13" },
    { label: "VẬN TẢI ĐƯỜNG BỘ 50 ĐẦU KÉO", sub: "Liên vận Việt – Trung Door-to-Door", page: "14" },
    { label: "HÀNG HÓA ĐẶC THÙ & QUÁ CẢNH", sub: "OOG • Kẹp chì ASEAN • Hóa chất • Vải", page: "15" },
    { label: "TÀU & SÀ LAN BIỂN ĐẢO CÔ TÔ", sub: "Chuyên tuyến đất liền – quần đảo Cô Tô", page: "16" },
    { label: "ĐỐI TÁC & LỜI CẢM ƠN", sub: "Khách hàng tiêu biểu & tri ân hợp tác", page: "17" },
    { label: "LIÊN HỆ ĐIỀU PHỐI 24/7", sub: "Thông tin liên lạc & mã QR chính thức", page: "18" },
  ];

  return `
    <section class="sheet" aria-label="Mục lục">
      ${renderRunningHeader(2, "even")}
      <div class="toc-wedge-mineral"></div>
      <div class="toc-wedge-navy"></div>

      <div class="toc-banner-ribbon">
        <div class="toc-banner-title">MỤC LỤC</div>
        <div class="toc-banner-sub">TABLE OF CONTENTS</div>
      </div>

      <div class="toc-hero-photo">
        <img src="${data.assets.tocOfficeWide}" alt="Trụ sở điều hành Công ty TNHH Logistics GT tại Bắc Luân 2, Móng Cái" style="object-position: center 45%;" />
        <div class="toc-hero-caption">
          <span>Trụ sở điều hành GT Logistics — Cửa khẩu Quốc tế Bắc Luân 2, TP. Móng Cái</span>
          <span class="tabular">MST: ${esc(data.taxCode)}</span>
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

function renderPage03OpenLetter(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="Thư ngỏ">
      ${renderRunningHeader(3, "odd", { light: true })}
      <div class="letter-backdrop">
        <img src="${data.assets.openLetterPort}" alt="Toàn cảnh cảng container hoàng hôn" style="object-position: center center;" />
      </div>

      <div class="letter-ribbon">
        <h2>THƯ NGỎ</h2>
        <span>OPEN LETTER FROM LEADERSHIP</span>
      </div>

      <article class="letter-card-frame">
        <div class="horizon-rule"></div>
        <div class="letter-body">
          <div class="letter-salutation">Kính gửi Quý đối tác và Quý khách hàng!</div>
          <p>
            Thay mặt Ban Lãnh đạo và toàn thể cán bộ nhân viên, <strong>${esc(data.companyName)}</strong> xin gửi tới Quý đối tác, Quý khách hàng lời chào trân trọng cùng lời chúc hợp tác phát triển bền vững.
          </p>
          ${data.openLetterParagraphs
            .map((p) => `<p>${esc(p)}</p>`)
            .join("")}

          <div class="letter-highlight-strip">
            “${esc(data.tagline)}” — Chúng tôi trực chiến 24/7 tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma, Hải Phòng và tuyến biển đảo Cô Tô để bảo vệ từng tiến độ giao hàng của Quý doanh nghiệp.
          </div>

          <p>
            Kính chúc Quý đối tác sức khỏe, thịnh vượng và bứt phá doanh thu trong mọi hành trình giao thương!
          </p>
          <p style="margin-bottom: 0;">Trân trọng,</p>

          <div class="letter-signature">
            <div style="font-size: 7.8pt; color: #94A3B8; max-width: 70mm;">
              <div><strong>${esc(data.companyName)}</strong></div>
              <div>MST: <span class="tabular">${esc(data.taxCode)}</span> • Hotline: <span class="tabular">${esc(data.hotline)}</span></div>
            </div>
            <div class="letter-sig-block">
              <div class="letter-sig-role">Giám đốc điều hành</div>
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
  const fields: Array<{ icon: IconKey; title: string; html: string }> = [
    {
      icon: "building",
      title: "Tên doanh nghiệp",
      html: `<strong>${esc(data.companyName)}</strong><br/>Tên giao dịch: <strong>${esc(data.shortName)}</strong><br/>Mã số thuế: <strong class="tabular">${esc(data.taxCode)}</strong>`,
    },
    {
      icon: "mapPin",
      title: "Trụ sở chính & Hệ thống điểm trực",
      html: `<strong>Trụ sở Móng Cái:</strong> ${esc(data.headquarters)}<br/><strong>Điểm trực Lạng Sơn:</strong> ${esc(data.branchLangSon)}`,
    },
    {
      icon: "phone",
      title: "Hotline & Điều phối 24/7",
      html: `Hotline điều vận 24/7: <strong class="tabular">${esc(data.hotline)}</strong><br/>${esc(data.workingHours)}`,
    },
    {
      icon: "mail",
      title: "Cổng thông tin & Email",
      html: `Email: <strong>${esc(data.email)}</strong><br/>Website: <strong>${esc(data.websiteDisplay)}</strong>`,
    },
    {
      icon: "globe",
      title: "Văn phòng Cảng & Biển đảo",
      html: `<strong>Hải Phòng:</strong> ${esc(data.branchHaiPhong)}<br/><strong>Cô Tô:</strong> ${esc(data.branchCoTo)}`,
    },
    {
      icon: "userCheck",
      title: "Đại diện pháp luật & Hệ sinh thái",
      html: `Giám đốc: <strong>${esc(data.legalRep)}</strong><br/>Đơn vị thành viên: <strong>Việt Phúc Logistics</strong> (50+ đầu kéo) &amp; <strong>Vận Tải Cô Tô</strong> (Tàu &amp; sà lan biển đảo)`,
    },
  ];

  return `
    <section class="sheet" aria-label="Thông tin doanh nghiệp">
      ${renderRunningHeader(4, "even")}
      <div class="legal-top-amber-slash"></div>
      <div class="legal-top-wedge"></div>
      <div class="legal-top-navy-corner"></div>

      <div class="legal-header-block">
        <h2>THÔNG TIN<br/>DOANH NGHIỆP</h2>
        <div class="legal-header-bar"></div>
      </div>

      <div class="legal-navy-band">
        <div class="legal-watermark">
          <img src="${data.assets.brandWallClose}" alt="Nhận diện GT Logistics" style="object-position: center center;" />
        </div>

        <div class="legal-medallion">
          <img class="logo-img" src="${data.assets.logoWhiteBg}" alt="Huy hiệu GT Logistics" />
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
          <img src="${data.assets.officeWorkstations}" alt="Phòng nghiệp vụ chứng từ & điều vận GT Logistics" style="object-position: center 40%;" />
        </div>
        <div class="legal-bottom-wedge-right"></div>
        <div class="legal-bottom-badge">
          <div style="font-size: 7.5pt; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85;">Định danh pháp lý</div>
          <div style="font-family: Archivo, sans-serif; font-size: 13pt; font-weight: 800;" class="tabular">MST ${esc(data.taxCode)}</div>
          <div style="font-size: 7.5pt; color: #38BDF8; font-weight: 600;">100% Chính ngạch • VAT đầy đủ</div>
        </div>
      </div>
    </section>
  `;
}

function renderPage05Ecosystem(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="Hệ sinh thái 3 đơn vị">
      ${renderRunningHeader(5, "odd")}

      <div class="eco-header">
        <h2>HỆ SINH THÁI TIẾP VẬN KHÉP KÍN</h2>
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
          <span>${esc(data.shortName)} • HỆ SINH THÁI ĐA PHƯƠNG THỨC</span>
        </div>
      </div>

      <div class="eco-lower-split">
        <div class="eco-lower-bottom-wedge"></div>
        <div class="eco-lower-left-photo">
          <img src="${data.assets.officePerspective}" alt="Khu vực điều phối nghiệp vụ văn phòng GT Logistics" style="object-position: center center;" />
        </div>
        <div class="eco-lower-navy-stripe"></div>

        <div class="eco-lower-ribbon">DỊCH VỤ LINH HOẠT — NHANH CHÓNG — CHÍNH NGẠCH</div>

        <div class="eco-quote-box">
          <div class="eco-quote-mark">“</div>
          <div class="eco-quote-text">${esc(data.tagline)}</div>
          <div style="font-size: 8pt; color: var(--ink-slate); margin-top: 2mm; line-height: 1.48;">
            Chủ động đồng bộ từ chứng từ cửa khẩu tới 50 đầu kéo container &amp; đội tàu sà lan biển đảo.
          </div>
        </div>

        <div class="eco-lower-right-photo">
          <img src="${data.assets.teamDetermination}" alt="Đội ngũ tài xế Việt Phúc Logistics trước đoàn xe đầu kéo SITRAK" style="object-position: center 35%;" />
        </div>
      </div>
    </section>
  `;
}

function renderPage06PillarsKpi(data: BrochureData): string {
  const pillarIcons: IconKey[] = ["compass", "truck", "fileCheck"];
  return `
    <section class="sheet" aria-label="Năng lực triển khai và chỉ số KPI">
      ${renderRunningHeader(6, "even")}

      <div class="kpi-top-split">
        <div class="kpi-top-photo">
          <img src="${data.assets.fleetHorizontal}" alt="Đoàn đầu kéo container và đội ngũ lái xe GT Logistics tại bãi tập kết" style="object-position: center 54%;" />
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
          <h2>NĂNG LỰC TRIỂN KHAI THỰC ĐỊA</h2>
          <div style="font-size: 8.5pt; color: var(--ink-slate);">Ba trụ cột bảo chứng năng lực thực chiến của hệ sinh thái GT Logistics</div>
        </div>
        <span style="padding: 4px 11px; border-radius: 9999px; background: var(--ink-navy); color: #FFFFFF; font-size: 7.5pt; font-weight: 700;">CHỦ ĐỘNG 100% PHƯƠNG TIỆN</span>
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
              <img src="${data.assets.directorLeadership}" alt="Giám đốc điều hành trực tiếp rà soát hồ sơ cùng chuyên viên" style="object-position: center 18%;" />
            </div>
          </div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage07VisionMission(data: BrochureData): string {
  const strategies = [
    {
      title: "Với Khách Hàng",
      desc: "Tối ưu 15–25% chi phí tiếp vận, giải phóng xe ngay trong ngày, minh bạch hóa đơn GTGT và C/O Form E.",
    },
    {
      title: "Với Đội Ngũ Nhân Sự",
      desc: "Đào tạo chuyên sâu nghiệp vụ hải quan VNACCS, an toàn lái xe đường dài và văn hóa phục vụ tận tâm 24/7.",
    },
    {
      title: "Với Đối Tác & Hãng Tàu",
      desc: "Liên kết chặt chẽ cảng Hải Phòng – Quảng Ninh, hãng tàu quốc tế và các bãi kiểm hóa cửa khẩu biên giới.",
    },
    {
      title: "Với Hạ Tầng Biển Đảo",
      desc: "Bảo đảm mạch cung ứng vật tư xây dựng, máy cơ giới và nhu yếu phẩm bền bỉ ra toàn bộ quần đảo Cô Tô.",
    },
  ];

  return `
    <section class="sheet vm-sheet" aria-label="Tầm nhìn và Sứ mệnh">
      ${renderRunningHeader(7, "odd")}

      <div class="vm-left-photo">
        <img src="${data.assets.sitrakPortrait}" alt="Đầu kéo SITRAK liên vận dưới giàn cẩu trục 30 tấn Vinalift" style="object-position: center center;" />
      </div>
      <div class="vm-vertical-ribbon"></div>
      <div class="vm-hairline"></div>

      <div class="vm-right-pane">
        <h2 class="vm-heading">TẦM NHÌN,<br/><span>SỨ MỆNH</span></h2>

        <div class="vm-block">
          <div class="vm-medallion">
            <img src="${data.assets.visionMeeting}" alt="Họp chiến lược đa phương thức GT Logistics" style="object-position: center center;" />
            <div class="vm-medallion-ring"></div>
          </div>
          <div class="vm-pill-bar">${esc(data.visionTitle.toUpperCase())}</div>
          <p class="vm-copy">${esc(data.visionText)}</p>
        </div>

        <div class="vm-block" style="margin-top: 14mm;">
          <div class="vm-medallion">
            <img src="${data.assets.missionOffice}" alt="Nhân sự nghiệp vụ xử lý chứng từ hải quan điện tử" style="object-position: center 20%;" />
            <div class="vm-medallion-ring"></div>
          </div>
          <div class="vm-pill-bar amber">${esc(data.missionTitle.toUpperCase())}</div>
          <p class="vm-copy">${esc(data.missionText)}</p>
        </div>

        <div class="vm-strategy-box">
          <div class="vm-strategy-title">CHIẾN LƯỢC PHÁT TRIỂN 4 TRỤ CỘT</div>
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

function renderPage08CoreValues(data: BrochureData): string {
  const coreValues: Array<{ icon: IconKey; title: string; desc: string }> = [
    {
      icon: "connect",
      title: "KẾT NỐI",
      desc: "Kết nối liền mạch chuỗi cung ứng từ cửa khẩu Việt – Trung tới cụm cảng biển Hải Phòng và tuyến đảo Cô Tô.",
    },
    {
      icon: "shield",
      title: "AN TOÀN",
      desc: "100% phương tiện giám sát hành trình GPS 24/7, kẹp chì hải quan chuẩn xác và bảo hiểm trách nhiệm hàng hóa.",
    },
    {
      icon: "sliders",
      title: "TỐI ƯU",
      desc: "Phân luồng thông minh giữa 4 cửa khẩu Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma để tránh ùn tắc mùa cao điểm.",
    },
    {
      icon: "chart",
      title: "HIỆU QUẢ",
      desc: "Tư vấn mã HS Code và C/O Form E chuẩn xác giúp doanh nghiệp hưởng ưu đãi thuế 0% và thông quan trong ngày.",
    },
    {
      icon: "award",
      title: "UY TÍN",
      desc: "100% nghiệp vụ chính ngạch, hóa đơn GTGT đầy đủ, cam kết tiến độ và chịu trách nhiệm đến khâu nghiệm thu cuối.",
    },
    {
      icon: "savings",
      title: "TIẾT KIỆM",
      desc: "Sở hữu trực tiếp 50 đầu kéo container & đội tàu sà lan không qua trung gian, tối ưu 15–25% chi phí logistics.",
    },
  ];

  return `
    <section class="sheet" aria-label="Giá trị cốt lõi">
      ${renderRunningHeader(8, "even")}

      <div class="cv-side-backdrop">
        <img src="${data.assets.officeMainFloor}" alt="Không gian văn phòng GT Logistics" style="object-position: center center;" />
      </div>

      <div class="cv-header">
        <h2>GIÁ TRỊ CỐT LÕI</h2>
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
            <img src="${data.assets.documentReview}" alt="Ban giám đốc và quản lý rà soát chứng từ xuất nhập khẩu" style="object-position: center 22%;" />
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPage09WhyUs(data: BrochureData): string {
  const matrixItems: Array<{ icon: IconKey; title: string; desc: string }> = [
    {
      icon: "truck",
      title: data.whyUsItems[0]?.title || "50 Xe Container & Tàu Sà Lan",
      desc: data.whyUsItems[0]?.desc || "Chủ động 100% phương tiện, bình ổn giá cước mùa cao điểm không qua trung gian.",
    },
    {
      icon: "compass",
      title: data.whyUsItems[1]?.title || "Phủ Sóng 4 Cửa Khẩu Lớn",
      desc: data.whyUsItems[1]?.desc || "Linh hoạt điều phối luồng hàng giữa Móng Cái, Hữu Nghị, Tân Thanh và Chi Ma.",
    },
    {
      icon: "shield",
      title: data.whyUsItems[2]?.title || "Chuyên Gia Xử Lý Hàng Khó",
      desc: data.whyUsItems[2]?.desc || "Thực chiến hàng quá khổ quá tải, quá cảnh kẹp chì, hóa chất MSDS và vải may mặc.",
    },
    {
      icon: "zap",
      title: data.whyUsItems[3]?.title || "Thông Quan Nhanh – Giao Thẳng",
      desc: data.whyUsItems[3]?.desc || "Giải phóng xe ngay tại bãi, kéo thẳng về kho nhà máy, triệt tiêu phí lưu bãi.",
    },
    {
      icon: "fileCheck",
      title: "100% Chính Ngạch & C/O Form E",
      desc: "Hồ sơ pháp lý minh bạch, hóa đơn GTGT đầy đủ và thẩm định Form E hưởng ưu đãi thuế quan 0%.",
    },
    {
      icon: "radar",
      title: "Giám Sát GPS & Trực Chiến 24/7",
      desc: "Theo dõi lộ trình thời gian thực kết hợp đội hiện trường túc trực liên tục tại cửa khẩu và cảng biển.",
    },
  ];

  return `
    <section class="sheet" aria-label="Vì sao chọn GT Logistics">
      ${renderRunningHeader(9, "odd")}

      <div class="why-header">
        <h2>VÌ SAO CHỌN LOGISTICS GT?</h2>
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
        <img src="${data.assets.fleetHorizontal}" alt="Đoàn xe đầu kéo container Việt Phúc xếp hàng tại bãi" style="object-position: center 45%;" />
        <div class="why-bottom-fade"></div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage10QualityProcess(data: BrochureData): string {
  const steps = [
    {
      num: "01",
      pos: "tl",
      title: "Rà soát chứng từ & Mã HS",
      desc: "Kiểm tra kỹ Commercial Invoice, Packing List, điều kiện C/O Form E ưu đãi thuế 0% và yêu cầu kiểm tra chuyên ngành trước khi xe tới cửa khẩu.",
    },
    {
      num: "02",
      pos: "tr",
      title: "Khai VNACCS & Kiểm hóa bãi",
      desc: "Truyền tờ khai điện tử chính ngạch, phân luồng Xanh/Vàng/Đỏ và điều động nhân sự hiện trường Bắc Luân 2, Lạng Sơn giải phóng xe trong ngày.",
    },
    {
      num: "03",
      pos: "bl",
      title: "Điều 50 đầu kéo hoặc sà lan",
      desc: "Đội xe Việt Phúc (20ft/40ft/45ft, moóc lùn, moóc sàn) hoặc tàu tự hành – sà lan Vận Tải Cô Tô tiếp nhận trực tiếp không qua trung gian.",
    },
    {
      num: "04",
      pos: "br",
      title: "Bàn giao tận kho & biển đảo",
      desc: "Giám sát hành trình GPS 24/7 suốt tuyến đường bộ và biển đảo, bàn giao nghiệm thu đúng hẹn kèm hóa đơn GTGT hợp pháp.",
    },
  ];

  return `
    <section class="sheet" aria-label="Quy trình và Quản lý chất lượng">
      ${renderRunningHeader(10, "even")}

      <div class="qm-header">
        <h2>QUẢN LÝ CHẤT LƯỢNG &amp; QUY TRÌNH</h2>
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
          <img class="logo-img" src="${data.assets.logoWhiteBg}" alt="Trung tâm điều hành GT Logistics" />
        </div>
      </div>

      <div class="qm-bottom-quote">
        <div class="qm-bottom-quote-bg">
          <img src="${data.assets.boardroomConference}" alt="Phòng họp chiến lược GT Logistics" style="object-position: center 35%;" />
        </div>
        <div class="qm-bottom-quote-inner">
          <div style="font-family: Archivo, sans-serif; font-size: 24pt; color: var(--hero-gantry); line-height: 0.7;">“</div>
          <div class="qm-quote-vi">CHẤT LƯỢNG TẠO NIỀM TIN</div>
          <div class="qm-quote-en">QUALITY CREATES SUSTAINABLE TRUST</div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage11OrgChart(data: BrochureData): string {
  const depts = [
    {
      name: "PHÒNG HẢI QUAN & CHỨNG TỪ",
      sub1: "Khai báo VNACCS & C/O Form E",
      sub2: "Hiện trường 4 Cửa khẩu",
    },
    {
      name: "ĐỘI XE VIỆT PHÚC (50+ ĐẦU KÉO)",
      sub1: "Điều độ Liên vận 24/7",
      sub2: "Xưởng Bảo dưỡng Riêng",
    },
    {
      name: "ĐỘI TÀU & SÀ LAN CÔ TÔ",
      sub1: "Tàu Tự hành Quần đảo",
      sub2: "Cẩu Nặng Hai Đầu Bến",
    },
    {
      name: "PHÒNG KINH DOANH & CSKH",
      sub1: "Báo giá Nhanh 15 Phút",
      sub2: "Chăm sóc Dự án & FBA",
    },
    {
      name: "PHÒNG TÀI CHÍNH KẾ TOÁN",
      sub1: "Hóa đơn GTGT Chính ngạch",
      sub2: "Kiểm soát Công nợ & Thuế",
    },
  ];

  const people = Array.from({ length: 20 }, (_, i) =>
    svgHumanPictogram(i % 4 === 1 ? "#38BDF8" : "#D95B00")
  ).join("");

  return `
    <section class="sheet" aria-label="Sơ đồ tổ chức và nhân lực">
      ${renderRunningHeader(11, "odd")}
      <div class="org-halftone"></div>

      <div class="org-header">
        <h2>SƠ ĐỒ TỔ CHỨC &amp; NHÂN LỰC</h2>
        <div class="cv-header-rule"></div>
      </div>

      <div class="org-tree">
        <div class="org-director org-node">
          <strong>GIÁM ĐỐC ĐIỀU HÀNH</strong>
          <span>${esc(data.legalRep)} • Chỉ đạo toàn hệ sinh thái</span>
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
        <div class="org-mid-stat-pill">
          <strong class="tabular">60+</strong>
          <span>Nhân sự vận hành &amp; Lái xe – Thuyền viên</span>
        </div>
        <div class="org-mid-stat-pill">
          <strong class="tabular">24/7</strong>
          <span>Trực chiến 4 Cửa khẩu &amp; Cảng Hải Phòng</span>
        </div>
        <div class="org-mid-stat-pill">
          <strong class="tabular">15’</strong>
          <span>Phản hồi báo giá &amp; Xử lý chứng từ</span>
        </div>
      </div>

      <div class="org-staff-banner">
        <div class="org-staff-copy">
          <strong>Đội ngũ nhân sự tinh nhuệ hơn 60 cán bộ chuyên môn và lái xe – thuyền viên:</strong>
          <br/>• Khối văn phòng &amp; hải quan hiện trường: Chuyên viên khai báo VNACCS, C/O Form E và kiểm hóa túc trực 24/7 tại Bắc Luân 2, Hữu Nghị, Tân Thanh, Chi Ma và Cụm cảng Hải Phòng.
          <br/>• Khối vận tải thực địa: Đội ngũ tài xế container giàu kinh nghiệm tuyến biên giới &amp; đường dài Bắc – Nam cùng thuyền trưởng, thợ cẩu chuyên tuyến biển đảo Cô Tô.
        </div>

        <div class="org-pictograms">${people}</div>

        <div class="org-staff-copy" style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 3mm; font-size: 8.3pt;">
          Với tinh thần <strong>“Kết nối – An toàn – Tối ưu – Hiệu quả – Uy tín – Tiết kiệm”</strong>, tập thể Logistics GT luôn sẵn sàng xử lý mọi tình huống hiện trường phát sinh để bảo đảm tiến độ cho Quý khách hàng.
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage12EquipmentCollage(data: BrochureData): string {
  const rings: Array<{ icon: IconKey; label: string }> = [
    { icon: "truck", label: "Đa dạng đầu kéo 20/40/45ft" },
    { icon: "crane", label: "Moóc lùn & Cẩu 30T Vinalift" },
    { icon: "wheel", label: "Đội lái xe chính chủ" },
    { icon: "ship", label: "Tàu biển & Sà lan Cô\u00A0Tô" },
    { icon: "radar", label: "Giám sát GPS 24/7" },
  ];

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
    <section class="sheet" aria-label="Năng lực thiết bị và phương tiện">
      ${renderRunningHeader(12, "even")}

      <div class="eq-bg-watermark">
        <img src="${data.assets.coverFleet}" alt="Nền đoàn xe container" style="object-position: center 45%;" />
      </div>

      <div class="eq-sheet-card">
        <div class="eq-navy-head">
          <h2>NĂNG LỰC THIẾT BỊ &amp; ĐỘI PHƯƠNG TIỆN</h2>
          <p>
            Hệ sinh thái GT Logistics sở hữu trực tiếp hơn <strong>50 đầu kéo container</strong> (SITRAK, Chenglong, Hino — 20ft/40ft/45ft, moóc sàn, moóc lùn, moóc rào), bãi sang tải cẩu trục 30 tấn Vinalift cùng đội <strong>tàu biển &amp; sà lan tự hành Cô Tô</strong>, đáp ứng trọn gói từ biên giới đường bộ tới công trình hải đảo.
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
              <img src="${data.assets.yardMaersk45}" alt="Đầu kéo container 45ft Maersk tại nhà kiểm hóa cầu trục" style="object-position: center center;" />
              <div class="eq-photo-caption">Kiểm hóa &amp; sang tải container 45ft dưới cẩu Vinalift</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.teamDetermination}" alt="Đội ngũ tài xế và dàn đầu kéo SITRAK Việt Phúc" style="object-position: center 42%;" />
              <div class="eq-photo-caption">Đội ngũ lái xe Việt Phúc sẵn sàng trực tuyến biên mậu</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.fleetLineup2}" alt="Dàn đầu kéo container Việt Phúc xếp hàng tại bãi tập kết" style="object-position: center 45%;" />
              <div class="eq-photo-caption">50+ đầu kéo chính chủ sẵn sàng điều động 24/7</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.ferryVehicles}" alt="Phương tiện vận chuyển trên boong tàu ra đảo" style="object-position: center center;" />
              <div class="eq-photo-caption">Vận chuyển đa dạng xe cơ giới &amp; hàng hóa ra đảo</div>
            </div>
          </div>

          <div class="eq-col-right">
            <div class="eq-photo-box">
              <img src="${data.assets.yardDualContainers}" alt="Hai container 45ft nối đuôi vào bãi cầu trục 30 tấn" style="object-position: center center;" />
              <div class="eq-photo-caption">Bãi cầu trục 30 tấn phục vụ kiểm hóa tốc độ cao</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.cotoBargeCement}" alt="Sà lan chở vật tư xây dựng bao lớn vượt biển ra Cô Tô" style="object-position: center 65%;" />
              <div class="eq-photo-caption">Sà lan chuyên tuyến chở vật liệu xây dựng đi Cô Tô</div>
            </div>
            <div class="eq-photo-box">
              <img src="${data.assets.cotoBargeDeck}" alt="Xe tải xếp kín trên boong sà lan hướng ra đảo Cô Tô" style="object-position: center 55%;" />
              <div class="eq-photo-caption">Boong tàu chở hàng dân sinh &amp; công trình biển đảo</div>
            </div>
          </div>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage13CustomsAndGates(data: BrochureData): string {
  const svc1 = data.services[0];
  return `
    <section class="sheet" aria-label="Dịch vụ 1 và Mạng lưới 4 Cửa khẩu">
      ${renderRunningHeader(13, "odd")}

      <div class="svc1-top-band">
        <div class="svc1-wedge-amber"></div>
        <div class="svc1-wedge-navy">
          <span class="svc1-eyebrow">DỊCH VỤ 01 • THẾ MẠNH BIÊN MẬU</span>
          <h2>KHAI BÁO HẢI QUAN &amp; 4 CỬA KHẨU CHIẾN LƯỢC</h2>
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
          <img src="${data.assets.specialistCustoms}" alt="Chuyên viên chứng từ GT Logistics truyền tờ khai VNACCS" style="object-position: center 12%; transform: scale(1.06); transform-origin: center 15%;" />
        </div>
      </div>

      <div class="gates-section">
        <div class="gates-section-head">
          <h3>MẠNG LƯỚI 4 CỬA KHẨU TRỌNG ĐIỂM TRỰC 24/7</h3>
          <span style="font-size: 7.5pt; font-weight: 700; color: var(--hero-gantry);">Quảng Ninh • Lạng Sơn</span>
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
        <div class="svc1-yard-photo">
          <img src="${data.assets.openLetterPort}" alt="Hệ thống cảng biển quốc tế và tuyến kết nối cửa khẩu phía Bắc" style="object-position: center 58%;" />
        </div>
        ${renderBottomLock(data)}
      </div>
    </section>
  `;
}

function renderPage14RoadFreight(data: BrochureData): string {
  const svc2 = data.services[1];
  const specs = [
    { val: "50+", lbl: "Đầu kéo Container chính chủ" },
    { val: "20–45ft", lbl: "Moóc sàn, lùn, rào, cont lạnh" },
    { val: "15–25%", lbl: "Tiết kiệm chi phí vận hành" },
    { val: "24/7", lbl: "GPS & Bảo hiểm 100%" },
  ];

  return `
    <section class="sheet" aria-label="Dịch vụ 2 Vận tải đường bộ">
      ${renderRunningHeader(14, "even")}

      <div class="svc2-top-banner">
        <img src="${data.assets.fleetShowcaseWide}" alt="Đoàn xe container Việt Phúc Logistics và đội ngũ tài xế" style="object-position: center 45%;" />
      </div>

      <div class="svc2-overlap-stage">
        <div class="svc2-navy-backing"></div>
        <div class="svc2-inset-photo">
          <img src="${data.assets.fleetVertical}" alt="Cận cảnh đội xe và tài xế Việt Phúc Logistics" style="object-position: center 35%;" />
        </div>
        <div class="svc2-ribbon">
          <span>DỊCH VỤ 02 • VIỆT PHÚC LOGISTICS</span>
          <h2>VẬN TẢI ĐƯỜNG BỘ VIỆT – TRUNG<br/>ĐỘI XE 50 ĐẦU KÉO CONTAINER</h2>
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
          <span>• Lịch xe chạy hằng ngày nối <strong>Móng Cái – Lạng Sơn – Hải Phòng – Hà Nội – Toàn quốc</strong></span>
          <span style="color: var(--cobalt-gt); font-weight: 700;">Xưởng bảo dưỡng đội xe riêng</span>
        </div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage15SpecializedCargo(data: BrochureData): string {
  const svc3 = data.services[2];
  return `
    <section class="sheet" aria-label="Dịch vụ 3 Hàng hóa đặc thù">
      ${renderRunningHeader(15, "odd")}

      <div class="svc3-header">
        <div>
          <span class="svc3-eyebrow">DỊCH VỤ 03 • CHUYÊN GIA HÀNG KHÓ</span>
          <h2>VẬN CHUYỂN &amp; THÔNG QUAN HÀNG HÓA ĐẶC THÙ</h2>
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
          <img src="${data.assets.cictSupervision}" alt="Đội ngũ kỹ thuật giám sát xếp dỡ hàng dự án tại cảng nước sâu CICT" style="object-position: center 22%;" />
          <div class="svc3-portrait-caption">Giám sát hiện trường cảng nước sâu CICT &amp; Đình Vũ</div>
        </div>
      </div>

      <div class="svc3-bottom-diagonal">
        <div class="svc3-diag-amber"></div>
        <div class="svc3-diag-navy"></div>
        <div class="svc3-diag-photo">
          <img src="${data.assets.yardMaersk45}" alt="Kiểm hóa và sang tải hàng dự án tại bãi cầu trục 30 tấn" style="object-position: center 45%;" />
        </div>
        <div class="svc3-diag-footer-bar"></div>
      </div>
    </section>
  `;
}

function renderPage16CoToMarine(data: BrochureData): string {
  const svc4 = data.services[3];
  return `
    <section class="sheet" aria-label="Dịch vụ 4 Vận tải biển Cô Tô">
      ${renderRunningHeader(16, "even")}

      <div class="svc4-top-grid">
        <div class="svc4-portrait-card">
          <img src="${data.assets.cotoSeaBarge}" alt="Sà lan chở container, xe cẩu và thiết bị cơ giới ra đảo Cô Tô" style="object-position: center center;" />
          <span class="svc4-portrait-tag">Tuyến Vân Đồn / Cẩm Phả ⇄ Cô Tô</span>
        </div>

        <div class="svc4-copy-col">
          <div class="svc4-top-bar"></div>
          <span style="font-size: 7.8pt; font-weight: 800; color: var(--cobalt-gt); letter-spacing: 0.12em; text-transform: uppercase;">DỊCH VỤ 04 • VẬN TẢI CÔ TÔ</span>
          <h2>VẬN TẢI BIỂN BẰNG TÀU &amp; SÀ LAN ĐI QUẦN ĐẢO CÔ TÔ</h2>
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

      <div class="svc4-mid-ribbon">CHỦ ĐỘNG LỊCH TÀU TỰ HÀNH &amp; CẨU BỐC XẾP HAI ĐẦU BẾN</div>

      <div class="svc4-bottom-gallery">
        <div class="svc4-side-navy"></div>
        <div class="svc4-sea-frame">
          <img src="${data.assets.cotoIslandFreight}" alt="Boong tàu vận tải chở xe hàng vượt sóng hướng về đảo Cô Tô" style="object-position: center 62%; transform: scale(1.22); transform-origin: center 75%;" />
        </div>
        <div class="svc4-sea-frame">
          <img src="${data.assets.cotoBargeCement}" alt="Sà lan chở vật liệu xây dựng và hàng công trình ra đảo Cô Tô" style="object-position: center 62%;" />
        </div>
        <div class="svc4-side-navy"></div>
      </div>

      ${renderBottomLock(data)}
    </section>
  `;
}

function renderPage17PartnersThanks(data: BrochureData): string {
  return `
    <section class="sheet" aria-label="Đối tác tiêu biểu và Lời cảm ơn">
      ${renderRunningHeader(17, "odd")}

      <div class="p17-top-banner">
        <div class="p17-banner-photo">
          <img src="${data.assets.teamDetermination}" alt="Đội ngũ tài xế và đoàn xe đầu kéo GT Logistics" style="object-position: center 82%;" />
        </div>
        <div class="p17-banner-wedge"></div>
      </div>

      <div class="p17-partners-section">
        <h2 class="p17-title">ĐỐI TÁC &amp; KHÁCH HÀNG TIÊU BIỂU</h2>
        <div class="why-rule"></div>
        <div class="p17-partners-grid">
          ${data.partners
            .map(
              (pt) => `
            <div class="partner-card">
              <div class="partner-name">${esc(pt.name)}</div>
              <div class="partner-cat">${esc(pt.category)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="p17-thanks-box">
        <h3>LỜI CẢM ƠN &amp; CAM KẾT ĐỒNG HÀNH</h3>
        <p>
          Bằng tất cả sự trân trọng, <strong>${esc(data.companyName)}</strong> xin chân thành cảm ơn sự tin tưởng và đồng hành quý báu của Quý khách hàng, Quý đối tác sản xuất – xuất nhập khẩu và các đơn vị hạ tầng biển đảo trong suốt thời gian qua.
        </p>
        <p>
          Chúng tôi cam kết tiếp tục đầu tư mở rộng đội xe container, nâng cấp quy trình khai báo hải quan số hóa và tối ưu lịch chạy tàu sà lan Cô Tô nhằm mang lại chuỗi cung ứng thông suốt, minh bạch và tiết kiệm nhất.
        </p>
        <div class="p17-thankyou-sign">
          <div>
            <div style="font-size: 8.2pt; font-weight: 700; color: var(--ink-navy);">Tổng đài Điều phối &amp; Báo giá 15 phút</div>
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

function renderPage18BackCover(data: BrochureData): string {
  const contacts: Array<{ icon: IconKey; text: string }> = [
    { icon: "mapPin", text: `<strong>Trụ sở chính:</strong> ${esc(data.headquarters)}` },
    { icon: "compass", text: `<strong>Điểm trực cửa khẩu:</strong> ${esc(data.branchLangSon)}` },
    { icon: "phone", text: `<strong>Hotline 24/7:</strong> <span class="tabular">${esc(data.hotline)}</span>` },
    { icon: "tax", text: `<strong>Mã số thuế:</strong> <span class="tabular">${esc(data.taxCode)}</span>` },
    { icon: "mail", text: `<strong>Email:</strong> ${esc(data.email)}` },
    { icon: "globe", text: `<strong>Website:</strong> ${esc(data.websiteDisplay)}` },
  ];

  return `
    <section class="sheet" aria-label="Trang bìa sau">
      <div class="back-top-logo">
        <div class="back-logo-img">
          <img class="logo-img" src="${data.assets.logoTransparent}" alt="Logo GT Logistics" />
        </div>
        <div class="back-slogan">${esc(data.tagline)}</div>
      </div>

      <div class="back-fleet-band">
        <img src="${data.assets.coverFleet}" alt="Toàn cảnh đoàn xe đầu kéo container và đội ngũ tài xế GT Logistics" style="object-position: center 65%;" />
      </div>
      <div class="horizon-rule"></div>

      <div class="back-bottom-contact">
        <div class="back-title-wrap">
          <div class="back-title-light">COMPANY</div>
          <div class="back-title-bold">PROFILE</div>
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
  const pages = [
    renderPage01Cover(data),
    renderPage02Toc(data),
    renderPage03OpenLetter(data),
    renderPage04CompanyInfo(data),
    renderPage05Ecosystem(data),
    renderPage06PillarsKpi(data),
    renderPage07VisionMission(data),
    renderPage08CoreValues(data),
    renderPage09WhyUs(data),
    renderPage10QualityProcess(data),
    renderPage11OrgChart(data),
    renderPage12EquipmentCollage(data),
    renderPage13CustomsAndGates(data),
    renderPage14RoadFreight(data),
    renderPage15SpecializedCargo(data),
    renderPage16CoToMarine(data),
    renderPage17PartnersThanks(data),
    renderPage18BackCover(data),
  ].join("\n");

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hồ Sơ Năng Lực - ${esc(data.companyName)}</title>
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
