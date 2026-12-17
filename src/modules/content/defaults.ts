import {
  BORDER_GATES,
  COMPANY_INFO,
  ECOSYSTEM_UNITS,
  OFFICE_STATIONS,
  SERVICES,
  type BorderGate,
  type EcosystemUnit,
  type LocalizedText,
  type OfficeStation,
  type ServiceDetail,
} from "@/data/site-content";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_BANNERS_CONTENT,
  DEFAULT_BORDER_GATES,
  DEFAULT_CONTACT_CONTENT,
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_SERVICES,
  DEFAULT_HOME_WHY_US,
} from "@/modules/content/constants";
import type {
  AboutCms,
  AboutPartnerItem,
  AboutPillarItem,
  BorderGateCms,
  BorderGatesCms,
  CompanyLegalItem,
  ContactCms,
  GlobalCompanyConfig,
  HomeHeroCms,
  HomeNewsCms,
  HomeServicesCms,
  HomeWhyUsCms,
  NewsPageCms,
  QuotePageCms,
  QuotePanelCms,
  ServiceItemCms,
  ServiceProcessStep,
  ServiceStackPhoto,
  ServicesPageCms,
  VisualStudioBundle,
} from "@/modules/content/types";

export const CMS_KEYS = {
  homeHero: "content_home_hero",
  homeStats: "content_home_stats",
  homeServices: "content_home_services",
  borderGates: "content_border_gates",
  homeWhyUs: "content_home_why_us",
  ecosystem: "content_ecosystem",
  homeNews: "content_home_news",
  quotePanel: "content_quote_panel",
  about: "content_about",
  servicesPage: "content_services_page",
  servicesDetails: "content_services_details",
  newsPage: "content_news_page",
  quotePage: "content_quote_page",
  contact: "content_contact",
  banners: "content_banners",
  backupLatest: "content_backup_latest",
} as const;

export function cloneData<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function mergeLocalized(
  raw: unknown,
  fallback: LocalizedText,
  legacyEn?: string,
  legacyZh?: string
): LocalizedText {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    const vi = typeof obj.vi === "string" && obj.vi.trim() ? obj.vi : fallback.vi;
    const viCustomized = vi !== fallback.vi;
    const en =
      typeof obj.en === "string" && obj.en.trim()
        ? obj.en
        : legacyEn || (viCustomized ? vi : fallback.en);
    const zh =
      typeof obj.zh === "string" && obj.zh.trim()
        ? obj.zh
        : legacyZh || (viCustomized ? vi : fallback.zh);
    return { vi, en, zh };
  }
  // Legacy plain-string CMS rows only stored Vietnamese text, so preserve authentic EN/ZH fallbacks.
  if (typeof raw === "string" && raw.trim()) {
    return {
      vi: raw,
      en: legacyEn || fallback.en,
      zh: legacyZh || fallback.zh,
    };
  }
  return { ...fallback };
}

export const DEFAULT_GLOBAL_CONFIG: GlobalCompanyConfig = {
  companyName: COMPANY_INFO.companyName.vi,
  companyNameEn: COMPANY_INFO.companyName.en,
  companyNameZh: COMPANY_INFO.companyName.zh,
  tagline: COMPANY_INFO.slogan.vi,
  taglineEn: COMPANY_INFO.slogan.en,
  taglineZh: COMPANY_INFO.slogan.zh,
  footerDesc:
    "Kết nối thông quan 4 cửa khẩu phía Bắc (Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma), đội 50 đầu kéo container chính chủ và tuyến tàu sà lan biển đảo Cô Tô.",
  footerDescEn:
    "Unified customs clearance across 4 Northern border gates (Mong Cai, Huu Nghi, Tan Thanh, Chi Ma), 50 owned container tractors, and Co To Island marine barges.",
  footerDescZh:
    "整合北部芒街、友谊关、新清、峙马四大口岸正贸报关、50辆自营集装箱拖车及姑苏群岛海运驳船业务。",
  taxCode: COMPANY_INFO.taxCode,
  legalRep: COMPANY_INFO.legalRep,
  // Keep corporate legal phone distinct from operational dispatch hotline
  companyPhone: COMPANY_INFO.hotline,
  hotline: COMPANY_INFO.hotline,
  zaloPhone: COMPANY_INFO.zaloUrl.replace(/^https?:\/\/zalo\.me\//i, "") || "0904382777",
  email: COMPANY_INFO.email,
  workingHours: COMPANY_INFO.workingHours.vi,
  workingHoursEn: COMPANY_INFO.workingHours.en,
  workingHoursZh: COMPANY_INFO.workingHours.zh,
  headquarters: COMPANY_INFO.headquarters.vi,
  headquartersEn: COMPANY_INFO.headquarters.en,
  headquartersZh: COMPANY_INFO.headquarters.zh,
  legalRepEn: COMPANY_INFO.legalRepLoc.en,
  legalRepZh: COMPANY_INFO.legalRepLoc.zh,
  branchLangSon: OFFICE_STATIONS[1].address.vi,
  branchLangSonEn: OFFICE_STATIONS[1].address.en,
  branchLangSonZh: OFFICE_STATIONS[1].address.zh,
  branchHaiPhong: OFFICE_STATIONS[2].address.vi,
  branchHaiPhongEn: OFFICE_STATIONS[2].address.en,
  branchHaiPhongZh: OFFICE_STATIONS[2].address.zh,
  branchCoTo: OFFICE_STATIONS[3].address.vi,
  branchCoToEn: OFFICE_STATIONS[3].address.en,
  branchCoToZh: OFFICE_STATIONS[3].address.zh,
  logoUrl: "/images/gt_logo.webp",
  legalExtraItems: [],
  hiddenLegalKeys: [],
};

const VALID_LEGAL_KINDS = new Set(["text", "tel", "email", "url"]);

// Guard against malformed JSON in SiteSetting so broken admin inputs never crash SSR/PDF rendering.
function parseLegalExtrasSafe(raw: string | undefined): CompanyLegalItem[] {
  if (!raw || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const items: CompanyLegalItem[] = [];
    for (let i = 0; i < parsed.length; i += 1) {
      const entry = parsed[i];
      if (!entry || typeof entry !== "object") continue;
      const obj = entry as Record<string, unknown>;
      const id = typeof obj.id === "string" && obj.id.trim() ? obj.id.trim() : `legal-extra-${i + 1}`;
      const rawKind = typeof obj.kind === "string" ? obj.kind : "text";
      const kind = (VALID_LEGAL_KINDS.has(rawKind) ? rawKind : "text") as CompanyLegalItem["kind"];
      items.push({
        id,
        label: mergeLocalized(obj.label, { vi: "", en: "", zh: "" }),
        value: mergeLocalized(obj.value, { vi: "", en: "", zh: "" }),
        kind,
      });
    }
    return items;
  } catch {
    return [];
  }
}

function parseHiddenLegalKeysSafe(raw: string | undefined): string[] {
  if (!raw || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((k): k is string => typeof k === "string" && k.trim().length > 0);
  } catch {
    return [];
  }
}

const normCmp = (val: string | undefined) =>
  (val || "")
    .toLowerCase()
    .replace(/[\s\-–—,.·•:;()]+/g, " ")
    .trim();

export function buildGlobalConfigFromSettings(
  settings: Record<string, string> = {}
): GlobalCompanyConfig {
  const s = settings || {};
  const pickGlobalPair = (
    viVal: string | undefined,
    defVi: string,
    locVal: string | undefined,
    defLoc: string,
    legacyDefaultVariants: string[] = []
  ) => {
    if (locVal && locVal.trim()) return locVal.trim();
    const nVi = normCmp(viVal);
    if (
      viVal &&
      viVal.trim() &&
      nVi !== normCmp(defVi) &&
      !legacyDefaultVariants.some((alt) => normCmp(alt) === nVi)
    ) {
      return viVal.trim();
    }
    return defLoc;
  };
  const companyName = s.companyName?.trim() || DEFAULT_GLOBAL_CONFIG.companyName;
  const tagline = s.tagline?.trim() || DEFAULT_GLOBAL_CONFIG.tagline;
  const footerDesc = s.footerDesc?.trim() || DEFAULT_GLOBAL_CONFIG.footerDesc;
  const workingHours = s.workingHours?.trim() || DEFAULT_GLOBAL_CONFIG.workingHours;
  const headquarters = s.headquarters?.trim() || DEFAULT_GLOBAL_CONFIG.headquarters;
  const legalRep = s.legalRep?.trim() || DEFAULT_GLOBAL_CONFIG.legalRep;
  const branchLangSon =
    s.branchLangSon?.trim() ||
    s.borderHuuNghiTanThanh?.trim() ||
    DEFAULT_GLOBAL_CONFIG.branchLangSon;
  const branchHaiPhong = s.branchHaiPhong?.trim() || DEFAULT_GLOBAL_CONFIG.branchHaiPhong;
  const branchCoTo =
    s.branchCoTo?.trim() || s.portCoTo?.trim() || DEFAULT_GLOBAL_CONFIG.branchCoTo;

  const taglineLegacy = ["Đồng Hành Tin Cậy - Phát Triển Bền Vững"];
  const hoursLegacy = [
    "Thứ Hai - Chủ Nhật: 07:30 - 18:30 (Trực cửa khẩu & thông quan 24/7)",
    "Thứ Hai – Chủ Nhật (07:30 – 18:30, trực hotline 24/7)",
    "08:00 - 18:00 Thử Nghiệm Đồng Bộ",
  ];
  const branchLsLegacy = [
    "Cửa khẩu Quốc tế Móng Cái (Quảng Ninh) & Khu vực Cửa khẩu Quốc tế Hữu Nghị, Tân Thanh, Chi Ma (Tỉnh Lạng Sơn)",
    "CK Quốc tế Móng Cái & Hữu Nghị, Tân Thanh, Chi Ma",
  ];
  const branchHpLegacy = [
    "Khu vực Cụm Cảng Đình Vũ, Quận Hải An, TP. Hải Phòng",
    "Cụm Cảng Đình Vũ, Q. Hải An, TP. Hải Phòng",
  ];
  const branchCtLegacy = [
    "Khu vực cảng bến đất liền Vân Đồn / Cẩm Phả & Huyện đảo Cô Tô, Tỉnh Quảng Ninh",
    "Bến Vân Đồn / Cẩm Phả & Quần đảo Cô Tô",
  ];

  return {
    companyName,
    companyNameEn: pickGlobalPair(companyName, DEFAULT_GLOBAL_CONFIG.companyName, s.companyNameEn, DEFAULT_GLOBAL_CONFIG.companyNameEn),
    companyNameZh: pickGlobalPair(companyName, DEFAULT_GLOBAL_CONFIG.companyName, s.companyNameZh, DEFAULT_GLOBAL_CONFIG.companyNameZh),
    tagline,
    taglineEn: pickGlobalPair(tagline, DEFAULT_GLOBAL_CONFIG.tagline, s.taglineEn, DEFAULT_GLOBAL_CONFIG.taglineEn, taglineLegacy),
    taglineZh: pickGlobalPair(tagline, DEFAULT_GLOBAL_CONFIG.tagline, s.taglineZh, DEFAULT_GLOBAL_CONFIG.taglineZh, taglineLegacy),
    footerDesc,
    footerDescEn: pickGlobalPair(footerDesc, DEFAULT_GLOBAL_CONFIG.footerDesc, s.footerDescEn, DEFAULT_GLOBAL_CONFIG.footerDescEn),
    footerDescZh: pickGlobalPair(footerDesc, DEFAULT_GLOBAL_CONFIG.footerDesc, s.footerDescZh, DEFAULT_GLOBAL_CONFIG.footerDescZh),
    taxCode: s.taxCode?.trim() || DEFAULT_GLOBAL_CONFIG.taxCode,
    legalRep,
    legalRepEn: pickGlobalPair(legalRep, DEFAULT_GLOBAL_CONFIG.legalRep, s.legalRepEn, COMPANY_INFO.legalRepLoc.en),
    legalRepZh: pickGlobalPair(legalRep, DEFAULT_GLOBAL_CONFIG.legalRep, s.legalRepZh, COMPANY_INFO.legalRepLoc.zh),
    // Keep corporate legal phone separate from dispatch hotline (fallback to legacy phone/hotline only when unset)
    companyPhone: s.companyPhone?.trim() || s.phone?.trim() || s.hotline?.trim() || DEFAULT_GLOBAL_CONFIG.companyPhone,
    hotline: s.hotline?.trim() || DEFAULT_GLOBAL_CONFIG.hotline,
    zaloPhone: s.zaloPhone?.trim() || s.hotline?.trim() || DEFAULT_GLOBAL_CONFIG.zaloPhone,
    email: s.email?.trim() || DEFAULT_GLOBAL_CONFIG.email,
    workingHours,
    workingHoursEn: pickGlobalPair(workingHours, DEFAULT_GLOBAL_CONFIG.workingHours, s.workingHoursEn, DEFAULT_GLOBAL_CONFIG.workingHoursEn, hoursLegacy),
    workingHoursZh: pickGlobalPair(workingHours, DEFAULT_GLOBAL_CONFIG.workingHours, s.workingHoursZh, DEFAULT_GLOBAL_CONFIG.workingHoursZh, hoursLegacy),
    headquarters,
    headquartersEn: pickGlobalPair(headquarters, DEFAULT_GLOBAL_CONFIG.headquarters, s.headquartersEn, DEFAULT_GLOBAL_CONFIG.headquartersEn, [COMPANY_INFO.headquarters.vi]),
    headquartersZh: pickGlobalPair(headquarters, DEFAULT_GLOBAL_CONFIG.headquarters, s.headquartersZh, DEFAULT_GLOBAL_CONFIG.headquartersZh, [COMPANY_INFO.headquarters.vi]),
    branchLangSon,
    branchLangSonEn: pickGlobalPair(branchLangSon, DEFAULT_GLOBAL_CONFIG.branchLangSon, s.branchLangSonEn, OFFICE_STATIONS[1].address.en, branchLsLegacy),
    branchLangSonZh: pickGlobalPair(branchLangSon, DEFAULT_GLOBAL_CONFIG.branchLangSon, s.branchLangSonZh, OFFICE_STATIONS[1].address.zh, branchLsLegacy),
    branchHaiPhong,
    branchHaiPhongEn: pickGlobalPair(branchHaiPhong, DEFAULT_GLOBAL_CONFIG.branchHaiPhong, s.branchHaiPhongEn, OFFICE_STATIONS[2].address.en, branchHpLegacy),
    branchHaiPhongZh: pickGlobalPair(branchHaiPhong, DEFAULT_GLOBAL_CONFIG.branchHaiPhong, s.branchHaiPhongZh, OFFICE_STATIONS[2].address.zh, branchHpLegacy),
    branchCoTo,
    branchCoToEn: pickGlobalPair(branchCoTo, DEFAULT_GLOBAL_CONFIG.branchCoTo, s.branchCoToEn, OFFICE_STATIONS[3].address.en, branchCtLegacy),
    branchCoToZh: pickGlobalPair(branchCoTo, DEFAULT_GLOBAL_CONFIG.branchCoTo, s.branchCoToZh, OFFICE_STATIONS[3].address.zh, branchCtLegacy),
    logoUrl: s.logoUrl?.trim() || DEFAULT_GLOBAL_CONFIG.logoUrl,
    profileVersion: s.content_profile_version?.trim() || "1",
    legalExtraItems: parseLegalExtrasSafe(s.companyLegalExtras),
    hiddenLegalKeys: parseHiddenLegalKeysSafe(s.companyHiddenLegalKeys),
  };
}

export const DEFAULT_HOME_HERO_CMS: HomeHeroCms = {
  corridorLine: {
    vi: "Móng Cái · Hữu Nghị · Tân Thanh · Chi Ma · Đảo Cô Tô",
    en: "Mong Cai · Huu Nghi · Tan Thanh · Chi Ma · Co To Island",
    zh: "芒街 · 友谊关 · 新清 · 峙马 · 姑苏群岛",
  },
  headline: {
    vi: "Vận tải liên vận Việt – Trung, hải quan chính ngạch & tàu sà lan Cô\u00A0Tô",
    en: "Vietnam–China Cross-Border Freight & Co\u00A0To Island Shipping",
    zh: "中越跨境公路运输、正规清关与姑苏海岛船运",
  },
  subHeadline: {
    vi: DEFAULT_HOME_HERO.subHeadline,
    en: DEFAULT_HOME_HERO.subHeadlineEn,
    zh: DEFAULT_HOME_HERO.subHeadlineZh,
  },
  btnQuote: {
    vi: "Nhận báo giá trong 15 phút",
    en: "Get route quote in 15 mins",
    zh: "15分钟内获取运费报价",
  },
  btnCallPrefix: {
    vi: "Gọi điều vận",
    en: "Call dispatch",
    zh: "调度热线",
  },
  btnProfile: {
    vi: "Hồ sơ năng lực Logistics GT",
    en: "Logistics GT Profile (PDF)",
    zh: "下载企业能力手册 (PDF)",
  },
  posterImage: "/images/hero/hero-port-poster.webp",
  videoWebm: "/videos/hero-logistics.webm",
  videoMp4: "/videos/hero-logistics.mp4",
  metrics: [
    {
      id: "metric-gates",
      value: { vi: "04", en: "04", zh: "04" },
      label: {
        vi: "Cửa khẩu trọng điểm trực 24/7",
        en: "Border gates staffed 24/7",
        zh: "北部战略口岸现场值守",
      },
    },
    {
      id: "metric-fleet",
      value: { vi: "50+", en: "50+", zh: "50+" },
      label: {
        vi: "Đầu kéo container chính chủ",
        en: "Owned container tractors",
        zh: "自营集装箱牵引车",
      },
    },
    {
      id: "metric-coto",
      value: { vi: "Vận tải Cô Tô", en: "Co\u00A0To Line", zh: "姑苏海运" },
      label: {
        vi: "Tàu & sà lan ra đảo Cô Tô",
        en: "Island cargo vessels & barges",
        zh: "岛屿货轮与工程驳船",
      },
    },
    {
      id: "metric-transit",
      value: { vi: "Hàng quá cảnh", en: "Sealed Transit", zh: "保税过境" },
      label: {
        vi: "Áp tải kẹp chì & hàng OOG",
        en: "Bonded customs transit & OOG",
        zh: "海关封条监管与大件",
      },
    },
  ],
};

export const DEFAULT_HOME_SERVICES_CMS: HomeServicesCms = {
  titleLead: {
    vi: "GIẢI PHÁP TIẾP VẬN",
    en: "END-TO-END LOGISTICS",
    zh: "一体化物流",
  },
  titleAccent: {
    vi: "TRỌN GÓI",
    en: "SOLUTIONS",
    zh: "核心解决方案",
  },
  description: {
    vi: DEFAULT_HOME_SERVICES.description,
    en: DEFAULT_HOME_SERVICES.descriptionEn,
    zh: DEFAULT_HOME_SERVICES.descriptionZh,
  },
  bullets: SERVICES.map((svc, idx) => ({
    id: `home-svc-${idx + 1}`,
    slug: svc.slug,
    title: { ...svc.shortTitle },
    desc: { ...svc.shortDesc },
    href: `/services#${svc.anchor}`,
  })),
  btnDetail: {
    vi: "Xem chi tiết năng lực dịch vụ",
    en: "View full service specs",
    zh: "查看全部服务细节",
  },
  btnQuote: {
    vi: "Yêu cầu báo giá",
    en: "Request quote",
    zh: "获取方案报价",
  },
  imageTop: "/images/about/sitrak_crossborder_truck.webp",
  imageMain: "/images/about/viet_china_border_transfer.webp",
  imageCorner: "/images/about/coto_island_freight.webp",
};

export const DEFAULT_BORDER_GATES_CMS: BorderGatesCms = {
  titleLead: {
    vi: "ĐIỀU PHỐI TẠI",
    en: "FOUR NORTHERN",
    zh: "北部四大",
  },
  titleAccent: {
    vi: "4 CỬA KHẨU",
    en: "BORDER GATES",
    zh: "战略口岸",
  },
  description: {
    vi: "Nhân sự hiện trường thường trực tại Quảng Ninh và Lạng Sơn linh hoạt điều phối luồng xe để giải phóng hàng ngay trong ngày.",
    en: "On-site officers in Quang Ninh and Lang Son route trucks dynamically across four gates for same-day clearance.",
    zh: "常驻现场单证与查验团队根据实时排车情况在芒街与谅山间灵活分流，保证货物当日放行。",
  },
  btnQuoteGate: {
    vi: "Báo giá tuyến cửa khẩu này",
    en: "Quote through this gate",
    zh: "按此口岸询价",
  },
  btnStations: {
    vi: "Xem địa chỉ các điểm trực",
    en: "View field stations",
    zh: "查看各口岸办事处",
  },
  gates: BORDER_GATES.map((g) => ({
    ...cloneData<BorderGate>(g),
    shortName: cloneData(g.shortName || g.name),
    image: "/images/about/viet_china_border_transfer.webp",
  })),
};

export const DEFAULT_HOME_WHY_US_CMS: HomeWhyUsCms = {
  titleLead: {
    vi: "CHỦ ĐỘNG ĐỘI 50 XE ĐẦU KÉO &",
    en: "OWNED TRUCKS, BARGES &",
    zh: "自有车队与",
  },
  titleAccent: {
    vi: "SÀ LAN BIỂN ĐẢO",
    en: "SINGLE CONTROL",
    zh: "生态联运实力",
  },
  description: {
    vi: "Hệ sinh thái Logistics GT kết nối đồng bộ thông quan cửa khẩu, đội xe đầu kéo container và Vận Tải Cô Tô từ cửa khẩu tới nhà máy hoặc bến đảo.",
    en: "GT Logistics integrates border customs clearance, owned container trucking, and Co To Island marine barges as one closed-loop network.",
    zh: "GT 物流全面整合口岸通关、集装箱车队直运与姑苏海运专班，实现直接把控时效、运价与货物安全。",
  },
  bgImage: "/images/about/fleet_horizontal.jpg",
  items: DEFAULT_HOME_WHY_US.items.slice(0, 4).map((it, idx) => ({
    id: `why-us-${idx + 1}`,
    title: { vi: it.title, en: it.titleEn, zh: it.titleZh },
    desc: { vi: it.desc, en: it.descEn, zh: it.descZh },
  })),
};

export const DEFAULT_ECOSYSTEM_UNITS: EcosystemUnit[] = cloneData(ECOSYSTEM_UNITS);

export const DEFAULT_HOME_NEWS_CMS: HomeNewsCms = {
  titleLead: {
    vi: "CẨM NANG NGHIỆP VỤ &",
    en: "BORDER UPDATES &",
    zh: "通关指南与",
  },
  titleAccent: {
    vi: "TIN TỨC CỬA KHẨU",
    en: "CUSTOMS GUIDES",
    zh: "口岸动态",
  },
  btnAll: {
    vi: "Xem toàn bộ bài viết",
    en: "All articles",
    zh: "浏览全部文章",
  },
  readMoreLabel: {
    vi: "Đọc chi tiết",
    en: "Read guide",
    zh: "阅读全文",
  },
};

export const DEFAULT_QUOTE_PANEL_CMS: QuotePanelCms = {
  title: {
    vi: "Gửi thông tin lô hàng để nhận báo giá trong 15 phút",
    en: "Submit your cargo manifest for a 15-minute route quote",
    zh: "提交货物清单，15分钟内回复运费报价",
  },
  description: {
    vi: "Cung cấp điểm nhận, điểm giao, loại hàng và sản lượng dự kiến để bộ phận điều vận và chứng từ lên phương án tuyến đi tối ưu.",
    en: "Share your origin, destination, cargo type, and estimated volume. Our dispatch and customs desk calculates the cleanest route with zero middleman markups.",
    zh: "请提供起运地、目的地、货物品类及预计方量或柜型，GT 调度与关务团队将测算最优线路及正规报关方案。",
  },
  hotlineLabel: {
    vi: "Tổng đài điều vận trực tiếp 24/7",
    en: "24/7 Direct Dispatch Hotline",
    zh: "24/7 口岸与车队调度热线",
  },
  slaText: {
    vi: "Phản hồi phương án tuyến và biểu phí trong vòng 15 phút",
    en: "Written rate breakdown and clearance timeline within 15 minutes",
    zh: "15分钟内出具明确运价与清关时效评估",
  },
  securityText: {
    vi: "Bảo mật tuyệt đối chứng từ, mã HS và tuyến giao nhận của doanh nghiệp",
    en: "Confidential handling of commercial invoices, HS codes, and factory routes",
    zh: "100% 保护客户商业合同、HS 编码与供应链隐私",
  },
  formTitle: {
    vi: "Phiếu yêu cầu báo giá vận tải & thông quan",
    en: "Freight & Customs Quotation Request",
    zh: "货物运价与报关询价单",
  },
  formSubtitle: {
    vi: "Thông tin có dấu * giúp chuyên viên liên hệ báo giá trực tiếp",
    en: "Fields marked with * are required so our team can reach you",
    zh: "带 * 号为必填联系信息",
  },
};

const DEFAULT_ABOUT_PILLARS: AboutPillarItem[] = [
  {
    id: "pillar-scope",
    title: {
      vi: "Phạm vi phủ sóng",
      en: "4 Border Gates & Island Reach",
      zh: "四大口岸与海岛覆盖",
    },
    bullets: [
      {
        vi: "Cửa khẩu Quốc tế Móng Cái (Bắc Luân 2 & Ka Long) nối thẳng Đông Hưng và cao tốc Vân Đồn",
        en: "Mong Cai International Gate (Bac Luan 2 & Ka Long) linked to Dongxing",
        zh: "芒街国际口岸（北仑二桥及卡隆）：直通东兴及云屯高速",
      },
      {
        vi: "Cửa khẩu Quốc tế Hữu Nghị (Lạng Sơn) chuyên hàng điện tử, máy móc và hàng quá cảnh",
        en: "Huu Nghi International Gate (Lang Son) for machinery, electronics, and transit",
        zh: "友谊关国际口岸（谅山）：高精电子器件、机械与东盟过境",
      },
      {
        vi: "Cửa khẩu Tân Thanh & Chi Ma tối ưu kiểm dịch nông sản, bách hóa và vải may mặc",
        en: "Tan Thanh & Chi Ma Gates for produce quarantine and textile rolls",
        zh: "新清及峙马口岸（谅山）：农产冷链、百货与服装面料",
      },
      {
        vi: "Chuyên tuyến tàu & sà lan từ Vân Đồn / Cẩm Phả ra khắp quần đảo Cô Tô",
        en: "Co To Island sea & barge runs across Greater Co To, Minor Co To, and Thanh Lan",
        zh: "姑苏群岛全境海运专线：直达姑苏大岛、小岛与清麟岛",
      },
    ],
  },
  {
    id: "pillar-fleet",
    title: {
      vi: "Quy mô phương tiện vận tải",
      en: "Fleet & vessel scale",
      zh: "自有陆运与海运规模",
    },
    bullets: [
      {
        vi: "Sở hữu trực tiếp 50 đầu kéo container 20ft, 40ft, 45ft, moóc sàn và moóc lùn",
        en: "50 directly owned tractor units pulling 20ft, 40ft, 45ft boxes, flatbeds, and lowboys",
        zh: "直接自营 50 辆集装箱牵引车，配备 20/40/45 尺平板及低平板半挂",
      },
      {
        vi: "Kéo thẳng Door-to-Door từ bãi cửa khẩu về nhà máy không qua sang tải trung gian",
        en: "Direct Door-to-Door haulage from border yards to domestic factories",
        zh: "口岸清关放行后直接点到点发往全国工厂，免除中转倒箱",
      },
      {
        vi: "Đội tàu biển và sà lan Cô Tô chở cát đá, xi măng, sắt thép, xe cơ giới công trình",
        en: "High-tonnage cargo ships and deck barges carrying construction materials and machinery",
        zh: "姑苏大吨位货轮与自航工程驳船承运建材、吊车、挖掘机与民生品",
      },
      {
        vi: "Giám sát hành trình GPS 24/7 và bảo hiểm 100% trách nhiệm hàng hóa",
        en: "100% real-time GPS fleet telemetry and full cargo liability insurance",
        zh: "100% 车辆配备 GPS 轨迹监控与货运责任险",
      },
    ],
  },
  {
    id: "pillar-customs",
    title: {
      vi: "Năng lực thông quan hàng hóa",
      en: "Customs clearance compliance",
      zh: "口岸正规通关实战能力",
    },
    bullets: [
      {
        vi: "100% chính ngạch theo pháp luật hải quan Việt – Trung, xuất hóa đơn GTGT đầy đủ",
        en: "100% official customs compliance with valid VAT invoicing",
        zh: "100% 合规正贸申报，全额开具合法增值税发票",
      },
      {
        vi: "Xử lý hàng quá khổ quá tải, hàng quá cảnh kẹp chì và khai báo hóa chất MSDS",
        en: "Field expertise on oversized OOG cargo, sealed transit, and chemical permits",
        zh: "深度处理超限大件工程设备、电子封条过境及危化品审批",
      },
      {
        vi: "Kiểm định nhanh Formaldehyt và amin thơm cho hàng vải cuộn may mặc",
        en: "Rapid Formaldehyde lab testing coordination for garment textile imports",
        zh: "服装面料甲醛与芳香胺染料快速取样出证，保障工厂产线工期",
      },
      {
        vi: "Xin cấp và thẩm tra tính hợp lệ C/O Form E hưởng ưu đãi thuế 0%",
        en: "Accurate ACFTA C/O Form E filing and audit for preferential tariffs",
        zh: "精准办理与核验东盟 Form E 原产地证，享受最优关税减免",
      },
    ],
  },
];

const DEFAULT_ABOUT_PARTNERS: AboutPartnerItem[] = (DEFAULT_ABOUT_CONTENT.partners || []).map(
  (p, idx) => ({
    id: `partner-${idx + 1}`,
    name: p.name,
    category: p.category || "Đối tác doanh nghiệp",
    logo: p.logo || "/images/partners/goertek.png",
  })
);

export const DEFAULT_ABOUT_CMS: AboutCms = {
  breadcrumb: { vi: "Giới thiệu", en: "Company Profile", zh: "关于我们" },
  heroTitle: {
    vi: "Hồ sơ năng lực tiếp vận biên mậu Việt – Trung và biển đảo Cô Tô",
    en: "GT Logistics: Integrated Border & Maritime Capabilities",
    zh: "GT 物流：陆海一体化的中越跨境供应链体系",
  },
  heroSubtitle: {
    vi: "Với trụ sở đặt ngay cửa ngõ Bắc Luân 2 (TP. Móng Cái), Công ty TNHH Logistics GT kết nối khép kín từ thủ tục hải quan, đội 50 đầu kéo container tới tuyến tàu sà lan đảo Cô Tô.",
    en: "Headquartered at Bac Luan 2 Gate in Mong Cai, uniting customs brokerage, 50 container tractors, and Co To Island marine vessels under one operational team.",
    zh: "总部坐落于芒街北仑二桥口岸 Vinhomes Golden Avenue DLTC 39-41 号，统筹跨境报关、50 辆集装箱车队与姑苏岛海运航线。",
  },
  heroImage: "/images/vietphuc/hero_office_panoramic.webp",
  btnQuote: { vi: "Yêu cầu báo giá", en: "Request freight quote", zh: "获取运费方案" },
  introHeading: {
    vi: "Về Công ty TNHH Logistics GT",
    en: "Built at the border gate, backed by owned assets",
    zh: "关于 GT 物流有限责任公司",
  },
  introParagraphs: [
    {
      vi: DEFAULT_ABOUT_CONTENT.paragraphs[0]?.vi ||
        "Được thành lập với sứ mệnh trở thành cầu nối giao thương tin cậy giữa Việt Nam, Trung Quốc và khu vực ASEAN, Công ty TNHH Logistics GT (MST: 5702190226) khẳng định vị thế hàng đầu trong tiếp vận biên mậu và vận tải biển đảo phía Bắc.",
      en: DEFAULT_ABOUT_CONTENT.paragraphs[0]?.en ||
        "Founded to serve as a dependable commercial corridor between Vietnam, China, and ASEAN, GT Logistics Co., Ltd (Tax Code: 5702190226) is a premier cross-border logistics and island shipping operator in Northern Vietnam.",
      zh: DEFAULT_ABOUT_CONTENT.paragraphs[0]?.zh ||
        "GT 物流有限责任公司（税号：5702190226）以构建越南、中国与东盟之间的合规贸易通道为使命，已在越南北部确立领先的边贸物流与海岛船运地位。",
    },
    {
      vi: DEFAULT_ABOUT_CONTENT.paragraphs[1]?.vi ||
        "Từ trụ sở ngay cổng Cửa khẩu Bắc Luân 2 kết hợp các điểm trực tại Hữu Nghị, Tân Thanh, Chi Ma cùng năng lực 50 đầu kéo container và đội tàu sà lan Cô Tô, chúng tôi cung cấp dòng chảy vận chuyển thông suốt từ biên giới tới tận hải đảo.",
      en: DEFAULT_ABOUT_CONTENT.paragraphs[1]?.en ||
        "Combining our Bac Luan 2 headquarters, permanent Lang Son border desks (Huu Nghi, Tan Thanh, Chi Ma), 50 container tractors, and Co To marine barges, we deliver uninterrupted freight execution from border yards to island piers.",
      zh: DEFAULT_ABOUT_CONTENT.paragraphs[1]?.zh ||
        "依托芒街北仑二桥总部、谅山三口岸驻场团队、50 辆自营集装箱车队及姑苏海岛驳船运力，我们让跨境陆运与海岛工程物流无缝衔接。",
    },
  ],
  hqLabel: { vi: "Trụ sở chính", en: "Registered Headquarters", zh: "注册总部地址" },
  heritageMainImage: "/images/about/gala_team_leadership.webp",
  heritageInsetImage: "/images/vietphuc/customs_document_review.webp",
  vmHeading: { vi: "Tầm nhìn & Sứ mệnh", en: "Vision & Mission", zh: "企业愿景与使命" },
  vmDesc: {
    vi: "Định hướng phát triển dài hạn gắn liền với năng lực vận tải sở hữu trực tiếp và tuân thủ chính ngạch.",
    en: "Guided by long-term investment in owned transport capacity and transparent border compliance.",
    zh: "凝聚中越口岸通关专长与海陆自有运力，持续提升跨境供应链效率。",
  },
  visionTitle: { vi: "Tầm nhìn", en: "Vision", zh: "战略愿景" },
  visionImage: "/images/about/fleet_horizontal.jpg",
  visionQuote: {
    vi: DEFAULT_ABOUT_CONTENT.visionText ||
      "Trở thành doanh nghiệp Logistics đa phương thức hàng đầu khu vực phía Bắc, kết nối hoàn hảo giữa vận tải đường bộ biên giới Việt – Trung và vận tải tàu, sà lan biển đảo.",
    en: "Become Northern Vietnam's leading multimodal logistics enterprise bridging cross-border road freight with offshore island shipping.",
    zh: "成为越南北部领先的多式联运物流企业，无缝衔接中越边境公路运输与远海岛屿驳船航运。",
  },
  visionFooter: {
    vi: "Tầm nhìn chiến lược · Logistics GT",
    en: "Strategic Vision · GT Logistics",
    zh: "战略愿景 · GT 物流",
  },
  missionTitle: { vi: "Sứ mệnh", en: "Mission", zh: "核心使命" },
  missionImage: "/images/about/viet_china_border_transfer.webp",
  missionQuote: {
    vi: DEFAULT_ABOUT_CONTENT.missionText ||
      "Đơn giản hóa mọi thủ tục hải quan phức tạp, cung cấp năng lực vận tải mạnh mẽ cho các mặt hàng đặc thù và công trình biển đảo, giúp đối tác tối ưu chi phí.",
    en: "Simplify complex customs procedures and deliver dependable freight capacity for specialized goods and island infrastructure projects.",
    zh: "化繁为简破解复杂报关手续，为特殊监管物资与海岛建设工程提供坚实运力保障，助力客户降本增效。",
  },
  missionFooter: {
    vi: "Sứ mệnh cốt lõi · Logistics GT",
    en: "Core Mission · GT Logistics",
    zh: "核心使命 · GT 物流",
  },
  ecosystemHeading: {
    vi: "Hệ sinh thái tiếp vận khép kín 3 đơn vị",
    en: "Three operating units in one closed-loop system",
    zh: "三大核心实体组成的闭环生态",
  },
  ecosystemDesc: {
    vi: "Liên kết trực tiếp giữa công ty mẹ và hai đơn vị vận tải thành viên giúp kiểm soát đồng bộ chất lượng, giá cước và tiến độ.",
    en: "Customs governance, overland container haulage, and island marine vessels coordinated without handoff gaps.",
    zh: "关务统筹、陆运车队与海岛驳船协同调度，杜绝环节脱节。",
  },
  ecosystemBgImage: "/images/about/cict_port_supervision.webp",
  pillarsHeading: {
    vi: "Năng lực triển khai thực địa",
    en: "Operational scope and asset specifications",
    zh: "核心运力与合规指标",
  },
  pillarsDesc: {
    vi: "Hệ thống vận hành thực địa đồng bộ từ cửa khẩu đường bộ, đội xe container tới tuyến biển đảo Cô Tô.",
    en: "Field coverage across border gates, owned tractor dispatch, and island marine freight.",
    zh: "覆盖陆路口岸、自有车队调度及海岛重型工程驳运。",
  },
  pillars: cloneData(DEFAULT_ABOUT_PILLARS),
  partnersHeading: {
    vi: "Đối tác chiến lược & Khách hàng tiêu biểu",
    en: "Strategic Partners & Enterprise Clients",
    zh: "战略合作伙伴与标杆客户",
  },
  partnersDesc: {
    vi: "Đồng hành bền vững cùng các tập đoàn sản xuất điện tử, cơ khí chính xác, dệt may và thương mại quốc tế trên trục giao thương Việt – Trung.",
    en: "Trusted long-term cross-border logistics partner for leading global electronics, manufacturing, energy, and textile enterprises.",
    zh: "长期陪伴电子智造、精密机械、新能源及大型服装纺织企业畅通中越供应链。",
  },
  partnersCountLabel: {
    vi: "Đối tác tiêu biểu",
    en: "Key Partners",
    zh: "家标杆合作伙伴",
  },
  partners: cloneData(DEFAULT_ABOUT_PARTNERS),
};

const DEFAULT_PROCESS_STEPS: ServiceProcessStep[] = [
  {
    id: "step-1",
    step: "1",
    title: {
      vi: "Rà soát chứng từ & mã HS",
      en: "Document & HS audit",
      zh: "单证预审与税则归类",
    },
    desc: {
      vi: "Kiểm tra Invoice, Packing List, C/O Form E và điều kiện kiểm tra chuyên ngành.",
      en: "Verify Invoice, Packing List, MSDS, and C/O Form E eligibility before departure.",
      zh: "核对商业发票、装箱单、MSDS 及 Form E 合规要件。",
    },
  },
  {
    id: "step-2",
    step: "2",
    title: {
      vi: "Khai VNACCS & kiểm hóa bãi",
      en: "VNACCS filing & yard inspection",
      zh: "电子报关与现场查验",
    },
    desc: {
      vi: "Truyền tờ khai điện tử và phối hợp kiểm hóa thực tế giải phóng xe trong ngày.",
      en: "On-site officers handle green/yellow/red channel inspection in the same day.",
      zh: "芒街与谅山现场专员协同查验放行，消除滞留等待。",
    },
  },
  {
    id: "step-3",
    step: "3",
    title: {
      vi: "Điều 50 đầu kéo hoặc sà lan",
      en: "50-truck haul or island barge",
      zh: "直派拖车或驳船启运",
    },
    desc: {
      vi: "Đội xe 50 đầu kéo GT Logistics hoặc tàu sà lan Cô Tô tiếp nhận hàng ngay không qua trung gian.",
      en: "Direct dispatch on GT Logistics container tractors or Van Tai Co To deck barges.",
      zh: "由 GT 物流自营集装箱拖车或姑苏工程驳船直接装运出发。",
    },
  },
  {
    id: "step-4",
    step: "4",
    title: {
      vi: "Bàn giao kho nhà máy hoặc đảo",
      en: "Plant or island pier delivery",
      zh: "工厂车间或海岛码头交付",
    },
    desc: {
      vi: "Giám sát GPS suốt tuyến, bàn giao biên bản nghiệm thu và hóa đơn GTGT đầy đủ.",
      en: "GPS-tracked Door-to-Door arrival with signed proof of delivery and VAT invoice.",
      zh: "全程 GPS 追踪，签收交接单与全额正规增值税发票。",
    },
  },
];

const DEFAULT_SERVICE_STACK_MAP: Record<string, { cardImage: string; cardPos: string; stackImages: ServiceStackPhoto[] }> = {
  "van-tai-duong-bo-viet-trung": {
    cardImage: "/images/about/sitrak_crossborder_truck.webp",
    cardPos: "object-[50%_70%]",
    stackImages: [
      {
        src: "/images/about/fleet_horizontal.jpg",
        alt: "Đội xe đầu kéo container chính chủ GT Logistics",
        pos: "object-center",
      },
      {
        src: "/images/about/team_determination.webp",
        alt: "Đội ngũ lái xe và điều vận tuyến cửa khẩu phía Bắc",
        pos: "object-center",
      },
    ],
  },
  "khai-bao-hai-quan-thong-quan": {
    cardImage: "/images/services/customs-1.webp",
    cardPos: "object-[38%_46%]",
    stackImages: [
      {
        src: "/images/services/customs-1.webp",
        alt: "Khai báo hải quan điện tử tại cửa khẩu",
        pos: "object-center",
      },
      {
        src: "/images/vietphuc/customs_document_review.webp",
        alt: "Chuyên viên tiếp nhận chứng từ thông quan",
        pos: "object-[50%_35%]",
      },
      {
        src: "/images/services/customs-3.webp",
        alt: "Quầy xử lý hồ sơ và cấp C/O Form E",
        pos: "object-center",
      },
    ],
  },
  "van-chuyen-hang-dac-thu": {
    cardImage: "/images/services/oog-3.webp",
    cardPos: "object-center",
    stackImages: [
      {
        src: "/images/services/oog-1.webp",
        alt: "Vận chuyển hàng quá khổ bằng moóc sàn chuyên dụng",
        pos: "object-center",
      },
      {
        src: "/images/services/oog-4.webp",
        alt: "Moóc lùn chở cấu kiện công trình qua Lạng Sơn",
        pos: "object-center",
      },
      {
        src: "/images/services/oog-3.webp",
        alt: "Kiện hàng máy móc quá khổ bọc bạt an toàn",
        pos: "object-center",
      },
    ],
  },
  "van-tai-bien-dao-co-to": {
    cardImage: "/images/about/coto_sea_barge.webp",
    cardPos: "object-[50%_70%]",
    stackImages: [
      {
        src: "/images/about/coto_sea_barge.webp",
        alt: "Sà lan chở vật tư vượt biển ra đảo Cô Tô",
        pos: "object-[50%_68%]",
      },
      {
        src: "/images/about/coto_island_freight.webp",
        alt: "Tàu vận tải hàng hóa tại cầu cảng đảo Cô Tô",
        pos: "object-center",
      },
    ],
  },
};

export const DEFAULT_SERVICES_PAGE_ITEMS: ServiceItemCms[] = SERVICES.map((svc) => {
  const media = DEFAULT_SERVICE_STACK_MAP[svc.slug] || {
    cardImage: svc.image,
    cardPos: "object-center",
    stackImages: [{ src: svc.image, alt: svc.title.vi, pos: "object-center" }],
  };
  return {
    ...cloneData<ServiceDetail>(svc),
    cardImage: media.cardImage,
    cardPos: media.cardPos,
    stackImages: cloneData(media.stackImages),
    ctaLabel: {
      vi: "Báo giá dịch vụ này",
      en: "Quote this service",
      zh: "获取此项报价",
    },
  };
});

export const DEFAULT_SERVICES_PAGE_CMS: ServicesPageCms = {
  breadcrumb: { vi: "Dịch vụ", en: "Services", zh: "核心服务" },
  heroTitle: {
    vi: "Dịch vụ thông quan cửa khẩu, vận tải container và tàu sà lan Cô Tô",
    en: "Customs Brokerage, Cross-Border Trucking & Island Barges",
    zh: "跨境通关、陆运车队与海岛船运服务",
  },
  heroSubtitle: {
    vi: "Triển khai trực tiếp bằng nhân sự và phương tiện của hệ sinh thái GT Logistics, không qua đơn vị trung gian.",
    en: "Executed directly by GT Logistics and Van Tai Co To without third-party brokerage delays.",
    zh: "由 GT 物流与姑苏海运直接执行，消除多级代理加价与交接延误。",
  },
  processSteps: cloneData(DEFAULT_PROCESS_STEPS),
  overviewHeading: {
    vi: "Hệ thống 4 dịch vụ tiếp vận & hải quan cốt lõi",
    en: "Four integrated freight and customs services",
    zh: "四大核心物流与关务服务",
  },
  overviewDesc: {
    vi: "Chọn từng nhóm dịch vụ bên dưới để xem chi tiết năng lực triển khai và yêu cầu báo giá.",
    en: "Select a vertical service card below to jump directly to scope specifications and pricing.",
    zh: "点击下方卡片快速定位对应业务的详细能力说明与报价入口。",
  },
  ctaHeading: {
    vi: "Cần phương án vận chuyển riêng cho lô hàng sắp tới?",
    en: "Need a tailored cross-border or barge charter plan?",
    zh: "需要定制跨省陆运或海岛包船方案？",
  },
  ctaDesc: {
    vi: "Liên hệ trực tiếp bộ phận điều vận để được khảo sát tuyến đường và báo giá chi tiết trong 15 phút.",
    en: "Reach our 24/7 dispatch desk for route advice and transparent freight pricing within 15 minutes.",
    zh: "直接联系 24/7 调度热线，15分钟内提供清晰报价。",
  },
  btnQuote: { vi: "Gửi yêu cầu báo giá", en: "Request Quote", zh: "在线询价" },
  items: cloneData(DEFAULT_SERVICES_PAGE_ITEMS),
};

export const DEFAULT_NEWS_PAGE_CMS: NewsPageCms = {
  breadcrumb: { vi: "Tin tức", en: "Updates", zh: "行业资讯" },
  heroTitle: {
    vi: "Tin tức cửa khẩu và cẩm nang xuất nhập khẩu",
    en: "Customs Guides & Border Trade Updates",
    zh: "通关指南、口岸新闻与实务动态",
  },
  heroSubtitle: {
    vi: "Chia sẻ kinh nghiệm thông quan thực địa, chính sách biên mậu Việt – Trung và lịch trình tàu sà lan biển đảo.",
    en: "Field notes on VNACCS filings, northern expressway transit, fabric inspections, and Co To barge operations.",
    zh: "分享芒街、友谊关、新清、峙马最新通关实务、海运驳船调度经验与政策变化。",
  },
  allCategoryLabel: { vi: "Tất cả", en: "All updates", zh: "全部文章" },
  readMoreLabel: { vi: "Đọc bài viết", en: "Read article", zh: "阅读全文" },
};

export const DEFAULT_QUOTE_PAGE_CMS: QuotePageCms = {
  breadcrumb: { vi: "Báo giá", en: "Quote", zh: "快速报价" },
  heroTitle: {
    vi: "Yêu cầu báo giá vận tải và thông quan",
    en: "Request a Direct Freight & Customs Quote",
    zh: "在线货物运价与报关报价申请",
  },
  heroSubtitle: {
    vi: "Điền thông tin tuyến đường và mặt hàng để nhận phương án xe container hoặc tàu sà lan tối ưu trong 15 phút.",
    en: "Enter route and cargo specs to receive a clear fleet or barge rate card within 15 minutes.",
    zh: "填写出发地、目的地及货物规格，15分钟内由调度团队反馈清晰运价。",
  },
  heroTruckImage: "/images/about/sitrak_crossborder_truck.webp",
  presets: [
    {
      key: "van-tai-duong-bo",
      iconName: "Truck",
      label: {
        vi: "Vận tải đường bộ",
        en: "Road Freight",
        zh: "跨境公路运输",
      },
    },
    {
      key: "khai-bao-hai-quan",
      iconName: "FileCheck",
      label: {
        vi: "Khai báo hải quan",
        en: "Customs Clearance",
        zh: "正规报关清关",
      },
    },
    {
      key: "hang-dac-thu",
      iconName: "ShieldCheck",
      label: {
        vi: "Hàng quá khổ / quá cảnh",
        en: "OOG & Transit Cargo",
        zh: "超限与过境货物",
      },
    },
    {
      key: "van-tai-co-to",
      iconName: "Ship",
      label: {
        vi: "Tàu & sà lan Cô Tô",
        en: "Co To Marine Barge",
        zh: "姑苏海岛驳船",
      },
    },
  ],
};

export const DEFAULT_CONTACT_CMS: ContactCms = {
  breadcrumb: { vi: "Liên hệ", en: "Contact", zh: "联系方式" },
  heroTitle: {
    vi: "Thông tin pháp nhân và hệ thống điểm trực",
    en: "Corporate Profile & Border Station Directory",
    zh: "企业法人资质与口岸现场驻点",
  },
  heroSubtitle: {
    vi: "Kết nối trực tiếp trụ sở Cửa khẩu Bắc Luân 2 Móng Cái, các điểm trực Lạng Sơn, cụm cảng Hải Phòng và đầu mối Cô Tô.",
    en: "Direct access to Mong Cai headquarters, Lang Son border desks, Hai Phong port office, and Co To Island marine terminal.",
    zh: "直连芒街北仑二桥总指挥部、谅山口岸现场站、海防亭武港办事处及姑苏岛海运码头。",
  },
  directorPhoto: "/images/vietphuc/director_leadership.webp",
  ctaCallPrefix: {
    vi: "Gọi Hotline ngay",
    en: "Call Hotline Now",
    zh: "立即拨打热线",
  },
  ctaQuoteLabel: {
    vi: "Đặt đơn / Báo giá",
    en: "Request a Quote",
    zh: "立即下单报价",
  },
  hotlineCardLabel: {
    vi: "Hotline điều vận 24/7",
    en: "24/7 Dispatch Hotline",
    zh: "24/7 调度热线",
  },
  emailCardLabel: {
    vi: "Email tiếp nhận chứng từ",
    en: "Official Email",
    zh: "官方单证邮箱",
  },
  pdfButtonLabel: {
    vi: "Hồ sơ năng lực (PDF)",
    en: "Company Profile (PDF)",
    zh: "下载企业能力手册 (PDF)",
  },
  legalHeading: {
    vi: "Hồ sơ pháp nhân doanh nghiệp",
    en: "Legal Entity Details",
    zh: "工商注册与法人信息",
  },
  cardCompanyLabel: { vi: "Tên doanh nghiệp", en: "Company name", zh: "企业全称" },
  cardCompanySub: {
    vi: "Cấp phép bởi Sở KH&ĐT Tỉnh Quảng Ninh",
    en: "Licensed by Quang Ninh Department of Planning & Investment",
    zh: "广宁省计划与投资厅依法核准设立",
  },
  cardTaxLabel: { vi: "Mã số thuế", en: "Tax ID (MST)", zh: "企业税号 (MST)" },
  cardTaxSub: {
    vi: "Đầy đủ hóa đơn GTGT và chứng từ thông quan chính ngạch",
    en: "100% official customs clearance and VAT billing",
    zh: "100% 正贸海关申报与增值税发票合规",
  },
  cardRepLabel: {
    vi: "Đại diện pháp luật",
    en: "Legal representative",
    zh: "法定代表人",
  },
  cardRepSub: {
    vi: "Giám đốc điều hành",
    en: "Managing Director",
    zh: "执行董事 / 总经理",
  },
  cardCompanyPhoneLabel: {
    vi: "Số điện thoại công ty",
    en: "Company Phone",
    zh: "企业联系电话",
  },
  cardCompanyPhoneSub: {
    vi: "Số điện thoại chính thức theo hồ sơ pháp nhân doanh nghiệp",
    en: "Official phone number on corporate registration dossier",
    zh: "工商登记档案正式企业电话",
  },
  cardHotlineLegalLabel: {
    vi: "Hotline liên hệ điều vận",
    en: "24/7 Dispatch Hotline",
    zh: "24/7 业务调度热线",
  },
  cardHotlineLegalSub: {
    vi: "Đường dây trực tiếp đặt xe, thông quan & xử lý hiện trường 24/7",
    en: "Direct line for dispatch, customs & 24/7 on-site support",
    zh: "直接联系报关、拖车及现场 24/7 应急处理",
  },
  cardEmailLegalLabel: {
    vi: "Email tiếp nhận chứng từ",
    en: "Official Document Email",
    zh: "官方单证邮箱",
  },
  cardEmailLegalSub: {
    vi: "Tiếp nhận chứng từ hải quan, hợp đồng & thông tin đối soát",
    en: "Receives customs dossiers, contracts & billing records",
    zh: "接收报关单证、合同与对账文件",
  },
  stationsHeading: {
    vi: "Hệ thống văn phòng và điểm trực cửa khẩu",
    en: "Offices & On-Site Field Stations",
    zh: "办公网点与口岸现场工作站",
  },
  photo1: "/images/vietphuc/boardroom_conference.webp",
  photo2: "/images/vietphuc/gt_brand_wall_illuminated.webp",
  stations: cloneData<OfficeStation[]>(OFFICE_STATIONS),
};

export function buildDefaultVisualStudioBundle(
  settings: Record<string, string> = {}
): VisualStudioBundle {
  return {
    globalConfig: buildGlobalConfigFromSettings(settings),
    homeHero: cloneData(DEFAULT_HOME_HERO_CMS),
    homeServices: cloneData(DEFAULT_HOME_SERVICES_CMS),
    borderGates: cloneData(DEFAULT_BORDER_GATES_CMS),
    homeWhyUs: cloneData(DEFAULT_HOME_WHY_US_CMS),
    ecosystemUnits: cloneData(DEFAULT_ECOSYSTEM_UNITS),
    homeNews: cloneData(DEFAULT_HOME_NEWS_CMS),
    quotePanel: cloneData(DEFAULT_QUOTE_PANEL_CMS),
    about: cloneData(DEFAULT_ABOUT_CMS),
    servicesPage: cloneData(DEFAULT_SERVICES_PAGE_CMS),
    newsPage: cloneData(DEFAULT_NEWS_PAGE_CMS),
    quotePage: cloneData(DEFAULT_QUOTE_PAGE_CMS),
    contact: cloneData(DEFAULT_CONTACT_CMS),
  };
}

export function mergeHomeHeroCms(rawHero: any, rawStats?: any): HomeHeroCms {
  const def = cloneData(DEFAULT_HOME_HERO_CMS);
  if (!rawHero && !rawStats) return def;

  const r = rawHero && typeof rawHero === "object" ? rawHero : {};
  const mergedMetrics = Array.isArray(r.metrics) && r.metrics.length > 0
    ? r.metrics.map((m: any, idx: number) => {
        const d = def.metrics[idx] || {
          id: `metric-${idx + 1}`,
          value: { vi: "00", en: "00", zh: "00" },
          label: { vi: "Chỉ số vận hành", en: "Operational KPI", zh: "核心运营指标" },
        };
        return {
          id: String(m?.id || d.id),
          value: mergeLocalized(m?.value, d.value),
          label: mergeLocalized(m?.label, d.label),
        };
      })
    : Array.isArray(rawStats) && rawStats.length > 0
    ? rawStats.map((s: any, idx: number) => {
        const d = def.metrics[idx] || {
          id: `metric-${idx + 1}`,
          value: { vi: "00", en: "00", zh: "00" },
          label: { vi: "Chỉ số", en: "KPI", zh: "指标" },
        };
        const rawNum = String(s?.num || "").trim();
        const isLegacyRewritten =
          (idx === 2 && rawNum.toUpperCase() === "ĐỘI TÀU") ||
          (idx === 3 && rawNum === "100%");
        return {
          id: d.id,
          value: isLegacyRewritten
            ? { ...d.value }
            : mergeLocalized(rawNum || s?.value, d.value),
          label: isLegacyRewritten
            ? { ...d.label }
            : mergeLocalized(s?.label, d.label, s?.labelEn, s?.labelZh),
        };
      })
    : def.metrics;

  return {
    corridorLine: mergeLocalized(r.corridorLine, def.corridorLine),
    headline: mergeLocalized(r.headline, def.headline, r.headlineEn, r.headlineZh),
    subHeadline: mergeLocalized(r.subHeadline, def.subHeadline, r.subHeadlineEn, r.subHeadlineZh),
    btnQuote: mergeLocalized(r.btnQuote, def.btnQuote, r.btnQuoteEn, r.btnQuoteZh),
    btnCallPrefix: mergeLocalized(r.btnCallPrefix, def.btnCallPrefix),
    btnProfile: mergeLocalized(r.btnProfile, def.btnProfile),
    posterImage: typeof r.posterImage === "string" && r.posterImage.trim() ? r.posterImage : def.posterImage,
    videoWebm: typeof r.videoWebm === "string" && r.videoWebm.trim() ? r.videoWebm : def.videoWebm,
    videoMp4: typeof r.videoMp4 === "string" && r.videoMp4.trim() ? r.videoMp4 : def.videoMp4,
    metrics: mergedMetrics,
  };
}

export function mergeHomeServicesCms(raw: any): HomeServicesCms {
  const def = cloneData(DEFAULT_HOME_SERVICES_CMS);
  if (!raw || typeof raw !== "object") return def;

  const bullets = Array.isArray(raw.bullets) && raw.bullets.length > 0
    ? raw.bullets.map((b: any, idx: number) => {
        const d = def.bullets[idx] || {
          id: `home-svc-${idx + 1}`,
          slug: `service-${idx + 1}`,
          title: { vi: "Dịch vụ tiếp vận", en: "Freight service", zh: "物流服务" },
          desc: { vi: "Giải pháp vận tải & thông quan chính ngạch", en: "Direct transport & customs clearance", zh: "正贸清关与运输方案" },
          href: "/services",
        };
        return {
          id: String(b?.id || d.id),
          slug: String(b?.slug || d.slug),
          title: mergeLocalized(b?.title, d.title),
          desc: mergeLocalized(b?.desc, d.desc),
          href: String(b?.href || d.href),
        };
      })
    : def.bullets;

  return {
    titleLead: mergeLocalized(raw.titleLead, def.titleLead),
    titleAccent: mergeLocalized(raw.titleAccent, def.titleAccent),
    description: mergeLocalized(raw.description, def.description, raw.descriptionEn, raw.descriptionZh),
    bullets,
    btnDetail: mergeLocalized(raw.btnDetail, def.btnDetail),
    btnQuote: mergeLocalized(raw.btnQuote, def.btnQuote),
    imageTop: typeof raw.imageTop === "string" && raw.imageTop.trim() ? raw.imageTop : def.imageTop,
    imageMain: typeof raw.imageMain === "string" && raw.imageMain.trim() ? raw.imageMain : def.imageMain,
    imageCorner: typeof raw.imageCorner === "string" && raw.imageCorner.trim() ? raw.imageCorner : def.imageCorner,
  };
}

export function mergeBorderGatesCms(raw: any): BorderGatesCms {
  const def = cloneData(DEFAULT_BORDER_GATES_CMS);
  if (!raw || typeof raw !== "object") return def;

  const rawGates = Array.isArray(raw.gates) && raw.gates.length > 0 ? raw.gates : null;
  const gates: BorderGateCms[] = rawGates
    ? rawGates.map((g: any, idx: number) => {
        const d = def.gates[idx] || def.gates[0];
        return {
          id: String(g?.id || d.id || `gate-${idx + 1}`),
          code: String(g?.code || d.code),
          shortName: mergeLocalized(g?.shortName, d.shortName || d.name),
          name: mergeLocalized(g?.name, d.name, g?.nameEn, g?.nameZh),
          province: mergeLocalized(g?.province, d.province),
          corridor: mergeLocalized(g?.corridor, d.corridor),
          clearanceTime: mergeLocalized(g?.clearanceTime, d.clearanceTime),
          cargoFocus: mergeLocalized(g?.cargoFocus, d.cargoFocus),
          summary: mergeLocalized(g?.summary ?? g?.desc, d.summary, g?.descEn, g?.descZh),
          highwayLink: mergeLocalized(g?.highwayLink, d.highwayLink),
          image: typeof g?.image === "string" && g.image.trim() ? g.image : d.image,
        };
      })
    : def.gates;

  return {
    titleLead: mergeLocalized(raw.titleLead, def.titleLead),
    titleAccent: mergeLocalized(raw.titleAccent, def.titleAccent),
    description: mergeLocalized(raw.description, def.description, raw.descriptionEn, raw.descriptionZh),
    btnQuoteGate: mergeLocalized(raw.btnQuoteGate, def.btnQuoteGate),
    btnStations: mergeLocalized(raw.btnStations, def.btnStations),
    gates,
  };
}

export function mergeHomeWhyUsCms(raw: any): HomeWhyUsCms {
  const def = cloneData(DEFAULT_HOME_WHY_US_CMS);
  if (!raw || typeof raw !== "object") return def;

  const items = Array.isArray(raw.items) && raw.items.length > 0
    ? raw.items.map((it: any, idx: number) => {
        const d = def.items[idx] || {
          id: `why-us-${idx + 1}`,
          title: { vi: "Năng lực triển khai", en: "Field capability", zh: "核心实施能力" },
          desc: { vi: "Chủ động phương tiện và nhân sự", en: "Owned assets & on-site staff", zh: "自营运力与现场人员" },
        };
        return {
          id: String(it?.id || d.id),
          title: mergeLocalized(it?.title, d.title, it?.titleEn, it?.titleZh),
          desc: mergeLocalized(it?.desc, d.desc, it?.descEn, it?.descZh),
        };
      })
    : def.items;

  return {
    titleLead: mergeLocalized(raw.titleLead, def.titleLead),
    titleAccent: mergeLocalized(raw.titleAccent, def.titleAccent),
    description: mergeLocalized(raw.description, def.description, raw.descriptionEn, raw.descriptionZh),
    bgImage: typeof raw.bgImage === "string" && raw.bgImage.trim() ? raw.bgImage : def.bgImage,
    items,
  };
}

export function mergeEcosystemUnitsCms(raw: any, rawAboutEco?: any): EcosystemUnit[] {
  const def = cloneData(DEFAULT_ECOSYSTEM_UNITS);
  const src = Array.isArray(raw) && raw.length > 0 ? raw : Array.isArray(rawAboutEco) && rawAboutEco.length > 0 ? rawAboutEco : null;
  if (!src) return def;

  return src.map((u: any, idx: number) => {
    const d = def[idx] || def[0];
    return {
      tag: mergeLocalized(u?.tag, d.tag),
      name: mergeLocalized(u?.name ?? u?.unit, d.name, u?.nameEn, u?.nameZh),
      role: mergeLocalized(u?.role, d.role),
      desc: mergeLocalized(u?.desc, d.desc),
      metric: typeof u?.metric === "string" && u.metric.trim() ? u.metric : d.metric,
      metricLabel: mergeLocalized(u?.metricLabel, d.metricLabel),
    };
  });
}

export function mergeHomeNewsCms(raw: any): HomeNewsCms {
  const def = cloneData(DEFAULT_HOME_NEWS_CMS);
  if (!raw || typeof raw !== "object") return def;
  return {
    titleLead: mergeLocalized(raw.titleLead, def.titleLead),
    titleAccent: mergeLocalized(raw.titleAccent, def.titleAccent),
    btnAll: mergeLocalized(raw.btnAll, def.btnAll),
    readMoreLabel: mergeLocalized(raw.readMoreLabel, def.readMoreLabel),
  };
}

export function mergeQuotePanelCms(raw: any): QuotePanelCms {
  const def = cloneData(DEFAULT_QUOTE_PANEL_CMS);
  if (!raw || typeof raw !== "object") return def;
  return {
    title: mergeLocalized(raw.title, def.title),
    description: mergeLocalized(raw.description, def.description),
    hotlineLabel: mergeLocalized(raw.hotlineLabel, def.hotlineLabel),
    slaText: mergeLocalized(raw.slaText, def.slaText),
    securityText: mergeLocalized(raw.securityText, def.securityText),
    formTitle: mergeLocalized(raw.formTitle, def.formTitle),
    formSubtitle: mergeLocalized(raw.formSubtitle, def.formSubtitle),
  };
}

export function mergeAboutCms(raw: any): AboutCms {
  const def = cloneData(DEFAULT_ABOUT_CMS);
  if (!raw || typeof raw !== "object") return def;

  const isLegacyHeroImg = typeof raw.storyImage === "string" && raw.storyImage.includes("gala_team_leadership");
  const heroImage =
    typeof raw.heroImage === "string" && raw.heroImage.trim()
      ? raw.heroImage
      : typeof raw.storyImage === "string" && raw.storyImage.trim() && !isLegacyHeroImg
      ? raw.storyImage
      : def.heroImage;

  const introParagraphs: LocalizedText[] =
    Array.isArray(raw.introParagraphs) && raw.introParagraphs.length > 0
      ? raw.introParagraphs.map((p: any, idx: number) =>
          mergeLocalized(p, def.introParagraphs[idx] || def.introParagraphs[0])
        )
      : Array.isArray(raw.paragraphs) && raw.paragraphs.length > 0
      ? raw.paragraphs.map((p: any, idx: number) =>
          mergeLocalized(p, def.introParagraphs[idx] || def.introParagraphs[0])
        )
      : def.introParagraphs;

  const pillars: AboutPillarItem[] =
    Array.isArray(raw.pillars) && raw.pillars.length > 0
      ? raw.pillars.map((p: any, idx: number) => {
          const dp = def.pillars[idx] || def.pillars[0];
          const bullets = Array.isArray(p?.bullets) && p.bullets.length > 0
            ? p.bullets.map((b: any, bIdx: number) =>
                mergeLocalized(b, dp.bullets[bIdx] || dp.bullets[0])
              )
            : dp.bullets;
          return {
            id: String(p?.id || dp.id || `pillar-${idx + 1}`),
            title: mergeLocalized(p?.title, dp.title),
            bullets,
          };
        })
      : def.pillars;

  const partners: AboutPartnerItem[] =
    Array.isArray(raw.partners) && raw.partners.length > 0 && raw.partners.some((p: any) => p?.logo)
      ? raw.partners.map((p: any, idx: number) => {
          const dp = def.partners[idx] || def.partners[0];
          return {
            id: String(p?.id || `partner-${idx + 1}`),
            name: String(p?.name || dp?.name || "Partner"),
            category: String(p?.category || dp?.category || "Manufacturing"),
            logo: String(p?.logo || dp?.logo || "/images/partners/goertek.png"),
          };
        })
      : def.partners;

  return {
    breadcrumb: mergeLocalized(raw.breadcrumb, def.breadcrumb),
    heroTitle: mergeLocalized(raw.heroTitle, def.heroTitle),
    heroSubtitle: mergeLocalized(raw.heroSubtitle ?? raw.subtitle, def.heroSubtitle),
    heroImage,
    btnQuote: mergeLocalized(raw.btnQuote, def.btnQuote),
    introHeading: mergeLocalized(raw.introHeading, def.introHeading),
    introParagraphs,
    hqLabel: mergeLocalized(raw.hqLabel, def.hqLabel),
    heritageMainImage:
      typeof raw.heritageMainImage === "string" && raw.heritageMainImage.trim()
        ? raw.heritageMainImage
        : def.heritageMainImage,
    heritageInsetImage:
      typeof raw.heritageInsetImage === "string" && raw.heritageInsetImage.trim()
        ? raw.heritageInsetImage
        : def.heritageInsetImage,
    vmHeading: mergeLocalized(raw.vmHeading, def.vmHeading),
    vmDesc: mergeLocalized(raw.vmDesc, def.vmDesc),
    visionTitle: mergeLocalized(raw.visionTitle, def.visionTitle),
    visionImage:
      typeof raw.visionImage === "string" && raw.visionImage.trim()
        ? raw.visionImage
        : def.visionImage,
    visionQuote: mergeLocalized(
      raw.visionQuote ?? raw.visionMission?.vision ?? raw.visionText,
      def.visionQuote
    ),
    visionFooter: mergeLocalized(raw.visionFooter, def.visionFooter),
    missionTitle: mergeLocalized(raw.missionTitle, def.missionTitle),
    missionImage:
      typeof raw.missionImage === "string" && raw.missionImage.trim()
        ? raw.missionImage
        : def.missionImage,
    missionQuote: mergeLocalized(
      raw.missionQuote ?? raw.visionMission?.mission ?? raw.missionText,
      def.missionQuote
    ),
    missionFooter: mergeLocalized(raw.missionFooter, def.missionFooter),
    ecosystemHeading: mergeLocalized(raw.ecosystemHeading, def.ecosystemHeading),
    ecosystemDesc: mergeLocalized(raw.ecosystemDesc, def.ecosystemDesc),
    ecosystemBgImage:
      typeof raw.ecosystemBgImage === "string" && raw.ecosystemBgImage.trim()
        ? raw.ecosystemBgImage
        : def.ecosystemBgImage,
    pillarsHeading: mergeLocalized(raw.pillarsHeading, def.pillarsHeading),
    pillarsDesc: mergeLocalized(raw.pillarsDesc, def.pillarsDesc),
    pillars,
    partnersHeading: mergeLocalized(raw.partnersHeading, def.partnersHeading),
    partnersDesc: mergeLocalized(raw.partnersDesc, def.partnersDesc),
    partnersCountLabel: mergeLocalized(raw.partnersCountLabel, def.partnersCountLabel),
    partners,
  };
}

export function mergeServicesPageCms(raw: any, rawLegacyDetails?: any): ServicesPageCms {
  const def = cloneData(DEFAULT_SERVICES_PAGE_CMS);
  if ((!raw || typeof raw !== "object") && !Array.isArray(rawLegacyDetails)) return def;

  const r = raw && typeof raw === "object" ? raw : {};

  const processSteps: ServiceProcessStep[] =
    Array.isArray(r.processSteps) && r.processSteps.length > 0
      ? r.processSteps.map((s: any, idx: number) => {
          const ds = def.processSteps[idx] || def.processSteps[0];
          return {
            id: String(s?.id || ds.id || `step-${idx + 1}`),
            step: String(s?.step || `${idx + 1}`),
            title: mergeLocalized(s?.title, ds.title),
            desc: mergeLocalized(s?.desc, ds.desc),
          };
        })
      : def.processSteps;

  const items: ServiceItemCms[] =
    Array.isArray(r.items) && r.items.length > 0
      ? r.items.map((item: any, idx: number) => {
          const d = def.items[idx] || def.items[0];
          const stackImages = Array.isArray(item?.stackImages) && item.stackImages.length > 0
            ? item.stackImages.map((img: any, pIdx: number) => ({
                src: String(img?.src || d.stackImages[pIdx]?.src || d.cardImage),
                alt: String(img?.alt || d.stackImages[pIdx]?.alt || item?.title?.vi || d.title.vi),
                pos: img?.pos || d.stackImages[pIdx]?.pos || "object-center",
              }))
            : d.stackImages;
          const capabilities = Array.isArray(item?.capabilities) && item.capabilities.length > 0
            ? item.capabilities.map((cap: any, cIdx: number) => {
                const dc = d.capabilities[cIdx] || d.capabilities[0];
                return {
                  title: mergeLocalized(cap?.title, dc.title),
                  desc: mergeLocalized(cap?.desc, dc.desc),
                };
              })
            : d.capabilities;
          const highlights = Array.isArray(item?.highlights) && item.highlights.length > 0
            ? item.highlights.map((hl: any, hIdx: number) =>
                mergeLocalized(hl, d.highlights[hIdx] || d.highlights[0])
              )
            : d.highlights;
          return {
            slug: String(item?.slug || d.slug),
            anchor: String(item?.anchor || d.anchor),
            quoteKey: String(item?.quoteKey || d.quoteKey),
            iconName: (item?.iconName || d.iconName) as ServiceDetail["iconName"],
            shortTitle: mergeLocalized(item?.shortTitle, d.shortTitle),
            title: mergeLocalized(item?.title, d.title),
            shortDesc: mergeLocalized(item?.shortDesc, d.shortDesc),
            lead: mergeLocalized(item?.lead, d.lead),
            capabilities,
            highlights,
            image: String(item?.cardImage || item?.image || d.image),
            imageAspect: (item?.imageAspect === "portrait" ? "portrait" : d.imageAspect || "landscape") as ServiceDetail["imageAspect"],
            imageCaption: mergeLocalized(item?.imageCaption, d.imageCaption),
            cardImage: String(item?.cardImage || item?.image || d.cardImage),
            cardPos: item?.cardPos || d.cardPos || "object-center",
            stackImages,
            ctaLabel: mergeLocalized(item?.ctaLabel, d.ctaLabel || { vi: "Báo giá dịch vụ này", en: "Quote this service", zh: "获取此项报价" }),
          };
        })
      : Array.isArray(rawLegacyDetails)
      ? def.items.map((d, idx) => {
          const legacyFeatures = Array.isArray(rawLegacyDetails[idx]?.features)
            ? rawLegacyDetails[idx].features
            : null;
          if (!legacyFeatures) return d;
          return {
            ...d,
            capabilities: d.capabilities.map((cap, cIdx) => {
              const lf = legacyFeatures[cIdx];
              if (!lf) return cap;
              return {
                title: mergeLocalized(lf.title, cap.title),
                desc: mergeLocalized(lf.desc, cap.desc),
              };
            }),
          };
        })
      : def.items;

  return {
    breadcrumb: mergeLocalized(r.breadcrumb, def.breadcrumb),
    heroTitle: mergeLocalized(r.heroTitle, def.heroTitle),
    heroSubtitle: mergeLocalized(r.heroSubtitle, def.heroSubtitle),
    processSteps,
    overviewHeading: mergeLocalized(r.overviewHeading, def.overviewHeading),
    overviewDesc: mergeLocalized(r.overviewDesc, def.overviewDesc),
    ctaHeading: mergeLocalized(r.ctaHeading, def.ctaHeading),
    ctaDesc: mergeLocalized(r.ctaDesc, def.ctaDesc),
    btnQuote: mergeLocalized(r.btnQuote, def.btnQuote),
    items,
  };
}

export function mergeNewsPageCms(raw: any, rawBanners?: any): NewsPageCms {
  const def = cloneData(DEFAULT_NEWS_PAGE_CMS);
  const r = raw && typeof raw === "object" ? raw : {};
  return {
    breadcrumb: mergeLocalized(r.breadcrumb, def.breadcrumb),
    heroTitle: mergeLocalized(r.heroTitle, def.heroTitle),
    heroSubtitle: mergeLocalized(
      r.heroSubtitle ?? rawBanners?.newsSubtitle,
      def.heroSubtitle
    ),
    allCategoryLabel: mergeLocalized(r.allCategoryLabel, def.allCategoryLabel),
    readMoreLabel: mergeLocalized(r.readMoreLabel, def.readMoreLabel),
  };
}

export function mergeQuotePageCms(raw: any, rawBanners?: any): QuotePageCms {
  const def = cloneData(DEFAULT_QUOTE_PAGE_CMS);
  const r = raw && typeof raw === "object" ? raw : {};
  const presets = Array.isArray(r.presets) && r.presets.length > 0
    ? r.presets.map((p: any, idx: number) => {
        const dp = def.presets[idx] || def.presets[0];
        return {
          key: String(p?.key || dp.key),
          iconName: (p?.iconName || dp.iconName) as QuotePageCms["presets"][number]["iconName"],
          label: mergeLocalized(p?.label, dp.label),
        };
      })
    : def.presets;
  return {
    breadcrumb: mergeLocalized(r.breadcrumb, def.breadcrumb),
    heroTitle: mergeLocalized(r.heroTitle, def.heroTitle),
    heroSubtitle: mergeLocalized(
      r.heroSubtitle ?? rawBanners?.quoteSubtitle,
      def.heroSubtitle
    ),
    heroTruckImage:
      typeof r.heroTruckImage === "string" && r.heroTruckImage.trim()
        ? r.heroTruckImage
        : def.heroTruckImage,
    presets,
  };
}

export function mergeContactCms(
  raw: any,
  settings: Record<string, string> = {}
): ContactCms {
  const def = cloneData(DEFAULT_CONTACT_CMS);
  const r = raw && typeof raw === "object" ? raw : {};
  const globalCfg = buildGlobalConfigFromSettings(settings);

  let stations: OfficeStation[];
  if (Array.isArray(r.stations) && r.stations.length > 0) {
    stations = r.stations.map((st: any, idx: number) => {
      const ds = def.stations[idx] || def.stations[0];
      return {
        id: String(st?.id || ds.id || `station-${idx + 1}`),
        city: mergeLocalized(st?.city ?? st?.label, ds.city),
        role: mergeLocalized(st?.role, ds.role),
        address: mergeLocalized(st?.address, ds.address),
        note: mergeLocalized(st?.note, ds.note),
      };
    });
  } else {
    stations = def.stations.map((ds, idx) => {
      const legacyOffice = Array.isArray(r.offices) ? r.offices[idx] : null;
      const viAddr =
        idx === 0
          ? globalCfg.headquarters || legacyOffice?.address || ds.address.vi
          : idx === 1
          ? globalCfg.branchLangSon || legacyOffice?.address || ds.address.vi
          : idx === 2
          ? globalCfg.branchHaiPhong || legacyOffice?.address || ds.address.vi
          : idx === 3
          ? globalCfg.branchCoTo || legacyOffice?.address || ds.address.vi
          : legacyOffice?.address || ds.address.vi;

      const roleVi = legacyOffice?.title || ds.role.vi;
      const noteVi = legacyOffice?.note || ds.note.vi;

      return {
        id: ds.id,
        city: ds.city,
        role: { ...ds.role, vi: roleVi },
        address: {
          vi: viAddr,
          en:
            idx === 0
              ? globalCfg.headquartersEn || ds.address.en
              : idx === 1
              ? globalCfg.branchLangSonEn || ds.address.en
              : idx === 2
              ? globalCfg.branchHaiPhongEn || ds.address.en
              : idx === 3
              ? globalCfg.branchCoToEn || ds.address.en
              : ds.address.en,
          zh:
            idx === 0
              ? globalCfg.headquartersZh || ds.address.zh
              : idx === 1
              ? globalCfg.branchLangSonZh || ds.address.zh
              : idx === 2
              ? globalCfg.branchHaiPhongZh || ds.address.zh
              : idx === 3
              ? globalCfg.branchCoToZh || ds.address.zh
              : ds.address.zh,
        },
        note: { ...ds.note, vi: noteVi },
      };
    });
  }

  return {
    breadcrumb: mergeLocalized(r.breadcrumb, def.breadcrumb),
    heroTitle: mergeLocalized(r.heroTitle, def.heroTitle),
    heroSubtitle: mergeLocalized(r.heroSubtitle, def.heroSubtitle),
    directorPhoto:
      typeof r.directorPhoto === "string" && r.directorPhoto.trim()
        ? r.directorPhoto
        : def.directorPhoto,
    ctaCallPrefix: mergeLocalized(r.ctaCallPrefix, def.ctaCallPrefix),
    ctaQuoteLabel: mergeLocalized(r.ctaQuoteLabel, def.ctaQuoteLabel),
    hotlineCardLabel: mergeLocalized(r.hotlineCardLabel, def.hotlineCardLabel),
    emailCardLabel: mergeLocalized(r.emailCardLabel, def.emailCardLabel),
    pdfButtonLabel: mergeLocalized(r.pdfButtonLabel, def.pdfButtonLabel),
    legalHeading: mergeLocalized(r.legalHeading, def.legalHeading),
    cardCompanyLabel: mergeLocalized(r.cardCompanyLabel, def.cardCompanyLabel),
    cardCompanySub: mergeLocalized(r.cardCompanySub, def.cardCompanySub),
    cardTaxLabel: mergeLocalized(r.cardTaxLabel, def.cardTaxLabel),
    cardTaxSub: mergeLocalized(r.cardTaxSub, def.cardTaxSub),
    cardRepLabel: mergeLocalized(r.cardRepLabel, def.cardRepLabel),
    cardRepSub: mergeLocalized(r.cardRepSub, def.cardRepSub),
    cardCompanyPhoneLabel: mergeLocalized(r.cardCompanyPhoneLabel, def.cardCompanyPhoneLabel),
    cardCompanyPhoneSub: mergeLocalized(r.cardCompanyPhoneSub, def.cardCompanyPhoneSub),
    cardHotlineLegalLabel: mergeLocalized(r.cardHotlineLegalLabel, def.cardHotlineLegalLabel),
    cardHotlineLegalSub: mergeLocalized(r.cardHotlineLegalSub, def.cardHotlineLegalSub),
    cardEmailLegalLabel: mergeLocalized(r.cardEmailLegalLabel, def.cardEmailLegalLabel),
    cardEmailLegalSub: mergeLocalized(r.cardEmailLegalSub, def.cardEmailLegalSub),
    stationsHeading: mergeLocalized(r.stationsHeading, def.stationsHeading),
    photo1: typeof r.photo1 === "string" && r.photo1.trim() ? r.photo1 : def.photo1,
    photo2: typeof r.photo2 === "string" && r.photo2.trim() ? r.photo2 : def.photo2,
    stations,
  };
}
