import {
  DEFAULT_ABOUT_CMS,
  DEFAULT_BORDER_GATES_CMS,
  DEFAULT_ECOSYSTEM_UNITS,
  DEFAULT_HOME_WHY_US_CMS,
  DEFAULT_SERVICES_PAGE_CMS,
  mergeLocalized,
} from "@/modules/content/defaults";
import { COMPANY_INFO } from "@/data/site-content";
import type { LocalizedText } from "@/modules/content/types";
import type {
  CompanyProfileCms,
  ProfileAssetsConfig,
  ProfileCustomPage,
  ProfileEqRingItem,
  ProfileGalleryItem,
  ProfileIconCardItem,
  ProfileOrgDeptItem,
  ProfileOrgStatItem,
  ProfileProcessStepItem,
  ProfileSpecItem,
  ProfileStatItem,
  ProfileStrategyItem,
  ProfileTocItem,
} from "./types";

function cloneJson<T>(val: T): T {
  return JSON.parse(JSON.stringify(val));
}

export const DEFAULT_PROFILE_ASSETS: ProfileAssetsConfig = {
  logoTransparent: "/images/gt_logo.png",
  logoWhiteBg: "/images/gt_logo_white_bg.png",
  coverFleet: "/images/about/fleet_scale_wide.webp",
  tocOfficeWide: "/images/vietphuc/hero_office_panoramic.jpg",
  openLetterPort: "/images/hero/hero-port-poster.webp",
  brandWallClose: "/images/vietphuc/hero_fleet_6k3a8950.jpg",
  officeWorkstations: "/images/vietphuc/office_workstations_wide.jpg",
  teamDetermination: "/images/about/team_determination.webp",
  officePerspective: "/images/vietphuc/office_perspective.jpg",
  directorLeadership: "/images/vietphuc/director_leadership.jpg",
  officeMainFloor: "/images/vietphuc/office_main_floor.jpg",
  documentReview: "/images/vietphuc/customs_document_review.jpg",
  fleetHorizontal: "/images/about/fleet_horizontal.jpg",
  boardroomConference: "/images/vietphuc/boardroom_conference.jpg",
  missionMedallion: "/images/vietphuc/office_workstations_wide.jpg",
  whyBottomPanorama: "/images/about/fleet_horizontal.jpg",
  qmCenterLogo: "/images/gt_logo_white_bg.png",
  qmBottomBg: "/images/vietphuc/boardroom_conference.jpg",
  eqWatermark: "/images/about/fleet_scale_wide.webp",
  fleetScaleWide: "/images/about/fleet_scale_wide.webp",
  fleetShowcaseWide: "/images/about/fleet_showcase_wide.jpg",
  fleetVertical: "/images/about/fleet_vertical.jpg",
  fleetVerticalSvc2: "/images/about/fleet_vertical.jpg",
  cotoSeaBarge: "/images/about/coto_sea_barge.webp",
  cotoIslandFreight: "/images/about/coto_island_freight.webp",
  cotoBargeCement: "/images/about/coto_sea_barge.webp",
  customs1: "/images/services/customs-1.jpg",
  customs2: "/images/services/customs-2.jpg",
  customs3: "/images/services/customs-3.jpg",
  oog1: "/images/services/oog-1.jpg",
  oog2: "/images/services/oog-2.jpg",
  oog3: "/images/services/oog-3.jpg",
  oog4: "/images/services/oog-4.jpg",
  oog5: "/images/services/oog-5.jpg",
  dkkdPage1: "/images/profile/dkkd-page1.jpg",
  dkkdPage2: "/images/profile/dkkd-page2.jpg",
  partnersBanner: "/images/about/team_determination.webp",
  backCoverFleet: "/images/about/fleet_scale_wide.webp",
};

const DEFAULT_TOC_ENTRIES: ProfileTocItem[] = [
  { id: "toc-1", page: "03", label: { vi: "THƯ NGỎ BAN GIÁM ĐỐC", en: "OPEN LETTER FROM LEADERSHIP", zh: "领导致辞与合作寄语" }, sub: { vi: "Lời chào & cam kết đồng hành", en: "Welcome & commitment to partnership", zh: "合作初心与全天候履约承诺" } },
  { id: "toc-2", page: "04", label: { vi: "THÔNG TIN DOANH NGHIỆP", en: "CORPORATE LEGAL PROFILE", zh: "企业基本档案与网点" }, sub: { vi: "Hồ sơ pháp lý & hệ thống điểm trực", en: "Registration & station directory", zh: "法人信息与口岸港口分布" } },
  { id: "toc-3", page: "05", label: { vi: "CƠ SỞ PHÁP LÝ & ĐKKD", en: "BUSINESS REGISTRATION", zh: "企业营业执照与资质" }, sub: { vi: "Giấy chứng nhận đăng ký doanh nghiệp", en: "Official enterprise license certificate", zh: "广宁省计划与投资厅核准证照" } },
  { id: "toc-4", page: "06", label: { vi: "HỆ SINH THÁI TIẾP VẬN KHÉP KÍN", en: "INTEGRATED LOGISTICS ECOSYSTEM", zh: "一体化供应链生态体系" }, sub: { vi: "Logistics GT • Vận Tải Đường Bộ • Vận Tải Cô Tô", en: "GT Logistics • Road Fleet • Co To Marine", zh: "GT物流母公司 • 公路车队 • 姑苏海运" } },
  { id: "toc-5", page: "07", label: { vi: "NĂNG LỰC CỐT LÕI & CHỈ SỐ KPI", en: "CORE CAPABILITIES & KPI", zh: "核心业务支柱与指标" }, sub: { vi: "Phạm vi phủ sóng & quy mô vận tải", en: "Network footprint & asset scale", zh: "四大战略口岸与陆海运力规模" } },
  { id: "toc-6", page: "08", label: { vi: "TẦM NHÌN, SỨ MỆNH & CHIẾN LƯỢC", en: "VISION, MISSION & STRATEGY", zh: "发展愿景、使命与战略" }, sub: { vi: "Định hướng phát triển bền vững", en: "Sustainable multimodal growth roadmap", zh: "四大战略发展支柱规划" } },
  { id: "toc-7", page: "09", label: { vi: "GIÁ TRỊ CỐT LÕI", en: "CORPORATE CORE VALUES", zh: "企业核心价值观" }, sub: { vi: "6 chuẩn mực vận hành GT Logistics", en: "Six operational standards of GT Logistics", zh: "六大标准化运营执行准则" } },
  { id: "toc-8", page: "10", label: { vi: "VÌ SAO CHỌN GT LOGISTICS?", en: "WHY CHOOSE GT LOGISTICS?", zh: "为什么选择 GT 物流？" }, sub: { vi: "6 lợi thế cạnh tranh vượt trội", en: "Six decisive competitive advantages", zh: "六大核心竞争优势解读" } },
  { id: "toc-9", page: "11", label: { vi: "QUY TRÌNH & QUẢN LÝ CHẤT LƯỢNG", en: "QUALITY & WORKFLOW CONTROL", zh: "标准化作业与品控体系" }, sub: { vi: "Chuẩn hóa 4 bước khép kín", en: "Four-step closed-loop SOP", zh: "四步闭环跨境物流服务流程" } },
  { id: "toc-10", page: "12", label: { vi: "SƠ ĐỒ TỔ CHỨC & NHÂN LỰC", en: "ORGANIZATION & WORKFORCE", zh: "组织架构与专业团队" }, sub: { vi: "Cơ cấu vận hành đa phòng ban", en: "Cross-functional operational structure", zh: "多部门协同作战管理体系" } },
  { id: "toc-11", page: "13", label: { vi: "NĂNG LỰC THIẾT BỊ & PHƯƠNG TIỆN", en: "FLEET & VESSEL HARDWARE", zh: "自有车辆与船舶装备" }, sub: { vi: "Đầu kéo container đa tải trọng & sà lan", en: "Container tractors, lowboys & deck barges", zh: "集装箱重卡、低平板与海运驳船" } },
  { id: "toc-12", page: "14", label: { vi: "HẢI QUAN & 4 CỬA KHẨU CHIẾN LƯỢC", en: "CUSTOMS & 4 BORDER GATES", zh: "海关报关与四大口岸" }, sub: { vi: "Móng Cái • Hữu Nghị • Tân Thanh • Chi Ma", en: "Mong Cai • Huu Nghi • Tan Thanh • Chi Ma", zh: "芒街 • 友谊关 • 新清 • 峙马" } },
  { id: "toc-13", page: "15", label: { vi: "VẬN TẢI ĐƯỜNG BỘ CHÍNH CHỦ", en: "DIRECT ROAD FREIGHT FLEET", zh: "中越跨境公路直达专运" }, sub: { vi: "Liên vận Việt – Trung Door-to-Door", en: "Vietnam – China Door-to-Door transit", zh: "自有车队口岸至工厂门到门直发" } },
  { id: "toc-14", page: "16", label: { vi: "HÀNG HÓA ĐẶC THÙ & QUÁ CẢNH", en: "SPECIALIZED & TRANSIT CARGO", zh: "特种大件与过境运输" }, sub: { vi: "OOG quá khổ • Kẹp chì ASEAN • Hóa chất • Vải", en: "OOG machinery • Bonded seals • Textiles", zh: "超限设备 • 电子封条转关 • 化工面料" } },
  { id: "toc-15", page: "17", label: { vi: "TÀU & SÀ LAN BIỂN ĐẢO CÔ TÔ", en: "CO TO ISLAND VESSELS & BARGES", zh: "姑苏群岛货轮与驳船专线" }, sub: { vi: "Chuyên tuyến đất liền – quần đảo Cô Tô", en: "Direct mainland – Co To sea logistics", zh: "陆地港口直达姑苏全境各岛屿" } },
  { id: "toc-16", page: "18", label: { vi: "ĐỐI TÁC & LỜI CẢM ƠN", en: "KEY PARTNERS & APPRECIATION", zh: "核心合作伙伴与致谢" }, sub: { vi: "24 đối tác chiến lược & tri ân hợp tác", en: "24 strategic enterprise clients", zh: "24家知名跨国制造企业信赖之选" } },
  { id: "toc-17", page: "19", label: { vi: "LIÊN HỆ ĐIỀU PHỐI 24/7", en: "24/7 DISPATCH & CONTACT", zh: "24/7 业务调度联系方式" }, sub: { vi: "Thông tin liên lạc & mã QR chính thức", en: "Hotline desks & official QR code", zh: "官方热线与企业官网二维码" } },
];

const DEFAULT_PROFILE_STATS: ProfileStatItem[] = [
  {
    id: "kpi-1",
    num: { vi: "04", en: "04", zh: "04" },
    unit: { vi: "CỬA KHẨU", en: "GATES", zh: "口岸" },
    label: { vi: "Cửa khẩu trọng điểm", en: "Border Gate Network", zh: "大战略口岸" },
    sub: { vi: "Móng Cái – Hữu Nghị – Tân Thanh – Chi Ma", en: "Mong Cai – Huu Nghi – Tan Thanh – Chi Ma", zh: "芒街 – 友谊关 – 新清 – 峙马现场驻点" },
  },
  {
    id: "kpi-2",
    num: { vi: "24/7", en: "24/7", zh: "24/7" },
    unit: { vi: "ĐẦU KÉO", en: "FLEET", zh: "车队" },
    label: { vi: "Đầu kéo container chính chủ", en: "Owned Container Tractors", zh: "自营集装箱甩挂车队" },
    sub: { vi: "Đội xe hùng hậu, vận chuyển giao thẳng không qua trung gian", en: "Powerful direct fleet, Door-to-Door without middlemen", zh: "自有雄厚车队，点到点直发无需中转" },
  },
  {
    id: "kpi-3",
    num: { vi: "Vận tải Cô Tô", en: "Co To Line", zh: "姑苏海运" },
    unit: { vi: "SÀ LAN", en: "BARGES", zh: "驳船" },
    label: { vi: "Tàu & sà lan biển đảo", en: "Dedicated Island Barges", zh: "海运货船与工程驳船" },
    sub: { vi: "Kết nối hàng hóa trực tiếp tới tất cả các đảo thuộc Cô Tô", en: "Direct cargo connectivity to all Co To islands", zh: "货运航线直抵姑苏大岛、小岛与清麟岛" },
  },
  {
    id: "kpi-4",
    num: { vi: "Hàng quá cảnh", en: "Sealed Transit", zh: "保税过境" },
    unit: { vi: "KẸP CHÌ", en: "SEALED", zh: "封条" },
    label: { vi: "Kẹp chì & thông quan chính ngạch", en: "Sealed Transit & Customs", zh: "全天候专业正贸报关" },
    sub: { vi: "Chuyên xử lý hàng quá cảnh, kẹp chì ASEAN, hóa chất, vải vóc", en: "Bonded transit, ASEAN seals, chemicals and textiles", zh: "海关监管过境电子封条、合规资质及全额增值税发票" },
  },
];

export const DEFAULT_COMPANY_PROFILE_CMS: CompanyProfileCms = {
  runningHeaderBrand: { vi: "GT LOGISTICS", en: "GT LOGISTICS", zh: "GT LOGISTICS" },
  runningHeaderTitle: { vi: "COMPANY PROFILE", en: "COMPANY PROFILE", zh: "企业能力手册 / PROFILE" },
  coverYearPrefix: { vi: "HỒ SƠ NĂNG LỰC", en: "COMPANY PROFILE", zh: "企业能力手册" },
  coverH1Solid: { vi: "COMPANY", en: "COMPANY", zh: "COMPANY" },
  coverH1Stroke: { vi: "PROFILE", en: "PROFILE", zh: "PROFILE" },
  coverMetaRight: {
    vi: "4 Cửa khẩu Bắc Bộ • Đội Xe Container • Tàu Sà Lan Cô Tô",
    en: "4 Northern Gates • Owned Truck Fleet • Co To Marine Barges",
    zh: "四大北部口岸 • 自营集装箱车队 • 姑苏海运驳船",
  },

  tocTitle: { vi: "MỤC LỤC", en: "CONTENTS", zh: "目录索引" },
  tocSub: { vi: "TABLE OF CONTENTS", en: "COMPANY CAPABILITY OVERVIEW", zh: "TABLE OF CONTENTS" },
  tocHeroCaption: {
    vi: "Trụ sở điều hành GT Logistics — Cửa khẩu Quốc tế Bắc Luân 2, TP. Móng Cái",
    en: "GT Logistics Headquarters — Bac Luan 2 International Gate, Mong Cai",
    zh: "GT 物流总运营部 — 越南芒街国际口岸北仑二桥旁",
  },
  tocEntries: cloneJson(DEFAULT_TOC_ENTRIES),

  openLetterTitle: { vi: "THƯ NGỎ", en: "OPEN LETTER", zh: "领导致辞" },
  openLetterSub: { vi: "OPEN LETTER FROM LEADERSHIP", en: "MESSAGE FROM MANAGEMENT", zh: "OPEN LETTER FROM LEADERSHIP" },
  openLetterSalutation: {
    vi: "Kính gửi Quý đối tác và Quý khách hàng!",
    en: "Dear Valued Partners and Clients,",
    zh: "尊敬的各位合作伙伴与尊贵客户：",
  },
  openLetterGreeting: {
    vi: "Thay mặt Ban Lãnh đạo và toàn thể cán bộ nhân viên, __COMPANY__ xin gửi tới Quý đối tác, Quý khách hàng lời chào trân trọng cùng lời chúc hợp tác phát triển bền vững.",
    en: "On behalf of our Board of Directors and entire operational team, __COMPANY__ extends our warmest greetings and sincere appreciation for your continued trust and collaboration.",
    zh: "谨代表全体管理层及一线员工，__COMPANY__ 向长期以来支持与信赖我司的各位客户与合作伙伴致以最诚挚的问候与感谢！",
  },
  openLetterParagraphs: [
    DEFAULT_ABOUT_CMS.introParagraphs[0],
    DEFAULT_ABOUT_CMS.introParagraphs[1],
    {
      vi: "Với hệ sinh thái khép kín gồm Công ty mẹ Logistics GT, Khối Vận Tải Đường Bộ GT (đội xe đầu kéo container chính chủ) và đơn vị hàng hải Vận Tải Cô Tô (đội tàu biển & sà lan chuyên tuyến đảo), chúng tôi kiểm soát trọn vẹn từ khâu tư vấn HS Code, xin cấp C/O Form E, thông quan VNACCS tới giao nhận Door-to-Door và vận chuyển ra quần đảo Cô Tô.",
      en: "With our integrated ecosystem uniting GT Logistics (parent customs hub), GT Road Fleet Division (owned container tractors), and Van Tai Co To (marine vessels & deck barges), we control every link from HS classification and C/O Form E auditing to VNACCS filing, Door-to-Door trucking, and Co To island barge deliveries.",
      zh: "依托 GT 物流母公司（关务与总运营中心）、GT 公路集装箱车队（自营现代牵引车队）与姑苏海运（海岛货轮及驳船）三大板块协同闭环，我们全面掌控从 HS 归类筹划、Form E 原产地证审核、VNACCS 报关到门到门陆运及姑苏海岛交付的每一项环节。",
    },
    {
      vi: "Cam kết nhất quán của GT Logistics là 100% nghiệp vụ chính ngạch, giải phóng phương tiện ngay trong ngày, minh bạch chi phí và trực chiến 24/7 tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma cùng Cụm cảng Hải Phòng. Rất hân hạnh được trở thành đối tác tin cậy đồng hành cùng sự phát triển bền vững của Quý doanh nghiệp!",
      en: "Our steadfast commitment is 100% official customs compliance, same-day vehicle release, transparent VAT invoicing, and 24/7 field readiness across Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, and Hai Phong Port. We look forward to partnering in your sustainable growth!",
      zh: "GT 物流始终坚守 100% 正贸合规通关、当天查验放行、价格体系透明以及全天候驻守芒街、友谊关、新清、峙马与海防港区的服务承诺，期待成为贵司值得信赖的长期跨境供应链合作伙伴！",
    },
  ],
  openLetterHighlightTail: {
    vi: "Chúng tôi trực chiến 24/7 tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma, Hải Phòng và tuyến biển đảo Cô Tô để bảo vệ từng tiến độ giao hàng của Quý doanh nghiệp.",
    en: "Our field desks operate 24/7 across Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, Hai Phong, and Co To island lines to safeguard every milestone in your supply chain.",
    zh: "我们在芒街、友谊关、新清、峙马、海防港及姑苏岛航线 24/7 全天候驻守现场，全力守护您的每一批货物准时交付。",
  },
  openLetterClosing: {
    vi: "Kính chúc Quý đối tác sức khỏe, thịnh vượng và bứt phá doanh thu trong mọi hành trình giao thương!",
    en: "Wishing our partners lasting health, prosperity, and sustained growth across every trade corridor!",
    zh: "衷心祝愿贵司商祺顺遂、基业长青，在每一条跨境经贸通途上再创辉煌！",
  },
  openLetterSignOff: { vi: "Trân trọng,", en: "Sincerely,", zh: "此致\n敬礼！" },
  openLetterRole: { vi: "Giám đốc điều hành", en: "Managing Director", zh: "执行董事 / 总经理" },

  companyInfoTitle: {
    vi: "THÔNG TIN\nDOANH NGHIỆP",
    en: "CORPORATE\nPROFILE",
    zh: "企业基本档案",
  },
  companyFields: {
    nameTitle: { vi: "Tên doanh nghiệp", en: "Legal Entity", zh: "企业法定全称与税号" },
    tradeNameLabel: { vi: "Tên giao dịch:", en: "Trading Name:", zh: "企业简称：" },
    taxLabel: { vi: "Mã số thuế:", en: "Tax Code (MST):", zh: "企业税号：" },
    hqTitle: { vi: "Trụ sở chính & Hệ thống điểm trực", en: "Headquarters & Border Stations", zh: "总运营部与口岸现场网点" },
    hqLabel: { vi: "Trụ sở Móng Cái:", en: "Mong Cai HQ:", zh: "芒街总部：" },
    gatesLabel: { vi: "Điểm trực cửa khẩu:", en: "Border Field Desks:", zh: "口岸驻点：" },
    hotlineTitle: { vi: "Hotline & Điều phối 24/7", en: "24/7 Hotline & Dispatch", zh: "24/7 业务热线与调度" },
    companyPhoneLabel: { vi: "SĐT doanh nghiệp:", en: "Company Phone:", zh: "企业电话：" },
    dispatchLabel: { vi: "Hotline điều vận 24/7:", en: "24/7 Dispatch Line:", zh: "24/7 调度热线：" },
    portalTitle: { vi: "Cổng thông tin & Email", en: "Digital Portal & Email", zh: "官方门户与电子邮箱" },
    portsTitle: { vi: "Văn phòng Cảng & Biển đảo", en: "Seaport & Island Offices", zh: "海防港口与海岛办事处" },
    haiPhongLabel: { vi: "Hải Phòng:", en: "Hai Phong:", zh: "海防港：" },
    coToLabel: { vi: "Cô Tô:", en: "Co To Island:", zh: "姑苏岛：" },
    repTitle: { vi: "Đại diện pháp luật & Hệ sinh thái", en: "Legal Rep & Ecosystem", zh: "法定代表人与协同架构" },
    directorLabel: { vi: "Giám đốc:", en: "Managing Director:", zh: "总经理：" },
    ecosystemLabel: { vi: "Hệ sinh thái:", en: "Ecosystem:", zh: "生态板块：" },
    ecosystemValue: {
      vi: "Khối Vận Tải Đường Bộ GT & Vận Tải Cô Tô (Tàu & sà lan biển đảo)",
      en: "GT Road Fleet Division & Van Tai Co To (Island sea vessels & barges)",
      zh: "GT 公路集装箱车队 与 姑苏海运（海岛货轮与驳船）",
    },
  },
  legalBadgeEyebrow: { vi: "Định danh pháp lý", en: "Verified Entity", zh: "合规企业认证" },
  legalBadgeNote: { vi: "100% Chính ngạch • VAT đầy đủ", en: "100% Official • Full VAT", zh: "100% 正贸报关 • 全额增值税发票" },

  dkkdTitle: { vi: "CƠ SỞ PHÁP LÝ", en: "LEGAL CREDENTIALS", zh: "企业法定资质" },
  dkkdSubPrefix: {
    vi: "GIẤY CHỨNG NHẬN ĐĂNG KÝ DOANH NGHIỆP",
    en: "BUSINESS REGISTRATION CERTIFICATE",
    zh: "企业营业执照登记证明",
  },

  ecoTitle: { vi: "HỆ SINH THÁI TIẾP VẬN KHÉP KÍN", en: "INTEGRATED LOGISTICS ECOSYSTEM", zh: "一体化闭合跨境物流生态" },
  ecoDesc: cloneJson(DEFAULT_ABOUT_CMS.ecosystemDesc),
  ecosystem: cloneJson(DEFAULT_ECOSYSTEM_UNITS),
  ecoHubCapsule: { vi: "HỆ SINH THÁI ĐA PHƯƠNG THỨC", en: "MULTIMODAL OPERATIONS HUB", zh: "中越陆海多式联运中枢" },
  ecoLowerRibbon: {
    vi: "DỊCH VỤ LINH HOẠT — NHANH CHÓNG — CHÍNH NGẠCH",
    en: "AGILE SERVICE — RAPID CLEARANCE — FULL COMPLIANCE",
    zh: "灵活调度 — 极速清关 — 100% 正规合规",
  },
  ecoQuoteSub: {
    vi: "Chủ động đồng bộ từ chứng từ cửa khẩu tới đội xe đầu kéo container & đội tàu sà lan biển đảo.",
    en: "Seamless internal control from border customs documentation to container tractors and island cargo barges.",
    zh: "全面掌控从口岸关务单证审核到集装箱牵引车队及海岛工程驳船的每一环节点。",
  },

  stats: cloneJson(DEFAULT_PROFILE_STATS),
  pillarsTitle: { vi: "NĂNG LỰC TRIỂN KHAI THỰC ĐỊA", en: "FIELD EXECUTION CAPABILITIES", zh: "核心现场履约保障能力" },
  pillarsSubtitle: {
    vi: "Ba trụ cột bảo chứng năng lực thực chiến của hệ sinh thái GT Logistics",
    en: "Three core operational pillars safeguarding every GT Logistics shipment",
    zh: "三大硬核支柱筑牢 GT 物流全链路交付效率",
  },
  pillarsBadge: { vi: "CHỦ ĐỘNG 100% PHƯƠNG TIỆN", en: "100% OWNED FLEET CONTROL", zh: "100% 自有车船运力" },
  pillars: cloneJson(DEFAULT_ABOUT_CMS.pillars),

  vmHeadingLead: { vi: "TẦM NHÌN,", en: "VISION &", zh: "战略愿景与" },
  vmHeadingAccent: { vi: "SỨ MỆNH", en: "MISSION", zh: "企业使命" },
  visionTitle: cloneJson(DEFAULT_ABOUT_CMS.visionTitle),
  visionText: cloneJson(DEFAULT_ABOUT_CMS.visionQuote),
  missionTitle: cloneJson(DEFAULT_ABOUT_CMS.missionTitle),
  missionText: cloneJson(DEFAULT_ABOUT_CMS.missionQuote),
  vmStrategyTitle: { vi: "CHIẾN LƯỢC PHÁT TRIỂN 4 TRỤ CỘT", en: "FOUR STRATEGIC GROWTH PILLARS", zh: "四大战略发展支柱" },
  vmStrategies: [
    {
      id: "vm-s-1",
      title: { vi: "Với Khách Hàng", en: "For Clients", zh: "面向客户" },
      desc: {
        vi: "Tối ưu 15–25% chi phí tiếp vận, giải phóng xe ngay trong ngày, minh bạch hóa đơn GTGT và C/O Form E.",
        en: "Cut logistics cost 15–25% with same-day border release, transparent VAT billing, and verified C/O Form E.",
        zh: "降低 15–25% 综合物流成本，实现当天报关放行，合规提供增值税发票与 Form E 原产地证。",
      },
    },
    {
      id: "vm-s-2",
      title: { vi: "Với Đội Ngũ Nhân Sự", en: "For Our People", zh: "面向员工" },
      desc: {
        vi: "Đào tạo chuyên sâu nghiệp vụ hải quan VNACCS, an toàn lái xe đường dài và văn hóa phục vụ tận tâm 24/7.",
        en: "Intensive training in VNACCS customs filing, long-haul road safety, and dedicated 24/7 customer service.",
        zh: "深耕 VNACCS 关务培训与长途安全驾驶规范，锻造 24/7 响应的专业现场团队。",
      },
    },
    {
      id: "vm-s-3",
      title: { vi: "Với Đối Tác & Hãng Tàu", en: "For Carriers & Ports", zh: "面向港航伙伴" },
      desc: {
        vi: "Liên kết chặt chẽ cảng Hải Phòng – Quảng Ninh, hãng tàu quốc tế và các bãi kiểm hóa cửa khẩu biên giới.",
        en: "Direct operational coordination with Hai Phong – Quang Ninh terminals, shipping lines, and border inspection yards.",
        zh: "紧密协同海防—广宁深水港码头、国际班轮船东及中越边境监管查验货场。",
      },
    },
    {
      id: "vm-s-4",
      title: { vi: "Với Hạ Tầng Biển Đảo", en: "For Island Infrastructure", zh: "面向海岛基建" },
      desc: {
        vi: "Bảo đảm mạch cung ứng vật tư xây dựng, máy cơ giới và nhu yếu phẩm bền bỉ ra toàn bộ quần đảo Cô Tô.",
        en: "Sustain dependable supply lines for bulk construction materials, machinery, and essentials across Co To islands.",
        zh: "稳健保障大宗工程建材、重型机械及民生物资持续直抵姑苏群岛各岛屿。",
      },
    },
  ] as ProfileStrategyItem[],

  coreValuesTitle: { vi: "GIÁ TRỊ CỐT LÕI", en: "CORE VALUES", zh: "企业核心价值观" },
  coreValues: [
    {
      id: "cv-1",
      icon: "connect",
      title: { vi: "KẾT NỐI", en: "CONNECTIVITY", zh: "互联互通" },
      desc: {
        vi: "Kết nối liền mạch chuỗi cung ứng từ cửa khẩu Việt – Trung tới cụm cảng biển Hải Phòng và tuyến đảo Cô Tô.",
        en: "Unbroken supply chains linking Vietnam – China gates with Hai Phong deepwater ports and Co To island piers.",
        zh: "无缝串联中越四大陆路口岸、海防国际深水港与姑苏群岛海运码头网络。",
      },
    },
    {
      id: "cv-2",
      icon: "shield",
      title: { vi: "AN TOÀN", en: "SAFETY", zh: "安全护航" },
      desc: {
        vi: "100% phương tiện giám sát hành trình GPS 24/7, kẹp chì hải quan chuẩn xác và bảo hiểm trách nhiệm hàng hóa.",
        en: "100% real-time 24/7 GPS telemetry, compliant customs e-seals, and full cargo liability insurance.",
        zh: "全车船 24/7 GPS 实时监控、海关电子封条合规加封与 100% 货运责任险保障。",
      },
    },
    {
      id: "cv-3",
      icon: "sliders",
      title: { vi: "TỐI ƯU", en: "OPTIMIZATION", zh: "精准优化" },
      desc: {
        vi: "Phân luồng thông minh giữa 4 cửa khẩu Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma để tránh ùn tắc mùa cao điểm.",
        en: "Dynamic routing across Mong Cai, Huu Nghi, Tan Thanh, and Chi Ma to bypass peak-season congestion.",
        zh: "根据口岸排队态势智能分流芒街、友谊关、新清与峙马，轻松避开旺季拥堵。",
      },
    },
    {
      id: "cv-4",
      icon: "chart",
      title: { vi: "HIỆU QUẢ", en: "EFFICIENCY", zh: "高效通关" },
      desc: {
        vi: "Tư vấn mã HS Code và C/O Form E chuẩn xác giúp doanh nghiệp hưởng ưu đãi thuế 0% và thông quan trong ngày.",
        en: "Precise HS Code advisory and ACFTA C/O Form E validation unlocking 0% tariff benefits with same-day release.",
        zh: "精准 HS 税则归类筹划与 ACFTA Form E 审证，助力客户享零关税并实现当天放行。",
      },
    },
    {
      id: "cv-5",
      icon: "award",
      title: { vi: "UY TÍN", en: "INTEGRITY", zh: "诚信履约" },
      desc: {
        vi: "100% nghiệp vụ chính ngạch, hóa đơn GTGT đầy đủ, cam kết tiến độ và chịu trách nhiệm đến khâu nghiệm thu cuối.",
        en: "100% official trade compliance, verified VAT invoices, and end-to-end accountability through final delivery.",
        zh: "坚持 100% 正贸海关申报与合规开票，全流程专人跟进直至安全卸货签收。",
      },
    },
    {
      id: "cv-6",
      icon: "savings",
      title: { vi: "TIẾT KIỆM", en: "COST VALUE", zh: "降本增效" },
      desc: {
        vi: "Sở hữu trực tiếp đội xe đầu kéo container & đội tàu sà lan không qua trung gian, tối ưu 15–25% chi phí logistics.",
        en: "Direct tractor fleet and sea barge ownership eliminates broker markups, saving 15–25% total freight spend.",
        zh: "自有牵引车与驳船运力零中间环节倒手，为合作企业节省 15–25% 运输成本。",
      },
    },
  ] as ProfileIconCardItem[],

  whyUsHeading: { vi: "VÌ SAO CHỌN LOGISTICS GT?", en: "WHY CHOOSE GT LOGISTICS?", zh: "为什么选择 GT 物流？" },
  whyUsDescription: cloneJson(DEFAULT_HOME_WHY_US_CMS.description),
  whyMatrixItems: [
    ...DEFAULT_HOME_WHY_US_CMS.items.slice(0, 4).map((it, idx) => ({
      id: `why-${idx + 1}`,
      icon: (["truck", "compass", "shield", "zap"][idx] || "shield") as ProfileIconCardItem["icon"],
      title: cloneJson(it.title),
      desc: cloneJson(it.desc),
    })),
    {
      id: "why-5",
      icon: "fileCheck",
      title: { vi: "100% Chính Ngạch & C/O Form E", en: "100% Official & C/O Form E", zh: "100% 正贸合规与 Form E" },
      desc: {
        vi: "Hồ sơ pháp lý minh bạch, hóa đơn GTGT đầy đủ và thẩm định Form E hưởng ưu đãi thuế quan 0%.",
        en: "Audit-ready legal dossiers, official VAT invoicing, and Form E verification securing 0% preferential duty.",
        zh: "单证档案严谨可溯、开具足额增值税发票，专业代办 Form E 享零关税政策红利。",
      },
    },
    {
      id: "why-6",
      icon: "radar",
      title: { vi: "Giám Sát GPS & Trực Chiến 24/7", en: "24/7 GPS & Border Field Desk", zh: "GPS 全程监控与 24/7 值守" },
      desc: {
        vi: "Theo dõi lộ trình thời gian thực kết hợp đội hiện trường túc trực liên tục tại cửa khẩu và cảng biển.",
        en: "Live route visibility paired with resident customs teams on duty round the clock at gates and seaports.",
        zh: "实时回传在途轨迹与定位，口岸及深水港口驻场团队全天候第一时间应急处置。",
      },
    },
  ],

  qmHeading: { vi: "QUẢN LÝ CHẤT LƯỢNG & QUY TRÌNH", en: "QUALITY & PROCESS CONTROL", zh: "标准化质量管理与服务流程" },
  qmSteps: [
    {
      id: "qm-1",
      num: "01",
      title: { vi: "Rà soát chứng từ & Mã HS", en: "Dossier & HS Code Audit", zh: "单证预审与 HS 归类" },
      desc: {
        vi: "Kiểm tra kỹ Commercial Invoice, Packing List, điều kiện C/O Form E ưu đãi thuế 0% và yêu cầu kiểm tra chuyên ngành trước khi xe tới cửa khẩu.",
        en: "Pre-screen Commercial Invoices, Packing Lists, C/O Form E eligibility, and quarantine permits before trucks arrive at gates.",
        zh: "车辆抵口岸前全面核验商业发票、装箱单、Form E 减免条件及动植物检疫批件。",
      },
    },
    {
      id: "qm-2",
      num: "02",
      title: { vi: "Khai VNACCS & Kiểm hóa bãi", en: "VNACCS Filing & Inspection", zh: "VNACCS 申报与实地查验" },
      desc: {
        vi: "Truyền tờ khai điện tử chính ngạch, phân luồng Xanh/Vàng/Đỏ và điều động nhân sự hiện trường Bắc Luân 2, Lạng Sơn giải phóng xe trong ngày.",
        en: "Submit official electronic declarations across Green/Yellow/Red lanes with on-site staff releasing trucks same day.",
        zh: "高效提交电子报关单，统筹绿黄红通道及北仑二桥、谅山现场查验，当天放行。",
      },
    },
    {
      id: "qm-3",
      num: "03",
      title: { vi: "Điều xe đầu kéo hoặc sà lan", en: "Direct Tractor or Barge Dispatch", zh: "直派集卡或姑苏驳船" },
      desc: {
        vi: "Đội xe đầu kéo GT Logistics (20ft/40ft/45ft, moóc lùn, moóc sàn) hoặc tàu tự hành – sà lan Vận Tải Cô Tô tiếp nhận trực tiếp không qua trung gian.",
        en: "Dispatch owned GT container tractors (20ft/40ft/45ft, lowboys, flatbeds) or Van Tai Co To sea barges directly.",
        zh: "即时调派自有集装箱车队（20/40/45尺、低平板）或姑苏海运自航驳船直装发运。",
      },
    },
    {
      id: "qm-4",
      num: "04",
      title: { vi: "Bàn giao tận kho & biển đảo", en: "Door-to-Door & Island Delivery", zh: "门到门直达厂区与海岛" },
      desc: {
        vi: "Giám sát hành trình GPS 24/7 suốt tuyến đường bộ và biển đảo, bàn giao nghiệm thu đúng hẹn kèm hóa đơn GTGT hợp pháp.",
        en: "Monitor every haul via 24/7 GPS telemetry across mainland highways and Co To waters with full VAT billing.",
        zh: "全程 24/7 GPS 监控陆海运输干线，准时完成工厂仓库或岛屿工地交接并开具合规票据。",
      },
    },
  ] as ProfileProcessStepItem[],
  qmQuotePrimary: { vi: "CHẤT LƯỢNG TẠO NIỀM TIN", en: "QUALITY CREATES TRUST", zh: "以卓越服务品质 铸就长远信任" },
  qmQuoteSecondary: { vi: "CHẤT LƯỢNG TẠO NIỀM TIN BỀN VỮNG", en: "QUALITY CREATES SUSTAINABLE TRUST", zh: "卓越品质铸就长久信赖" },

  orgHeading: { vi: "SƠ ĐỒ TỔ CHỨC & NHÂN LỰC", en: "ORGANIZATION & WORKFORCE", zh: "企业组织架构与专业人才" },
  orgDirectorTitle: { vi: "GIÁM ĐỐC ĐIỀU HÀNH", en: "MANAGING DIRECTOR", zh: "执行董事 / 总经理" },
  orgDirectorSubTail: { vi: "Chỉ đạo toàn hệ sinh thái", en: "Leading the integrated ecosystem", zh: "统筹全生态协同运营" },
  orgDepts: [
    { id: "org-1", name: { vi: "PHÒNG HẢI QUAN & CHỨNG TỪ", en: "CUSTOMS & DOCUMENTATION", zh: "报关与单证审核部" }, sub1: { vi: "Khai báo VNACCS & C/O Form E", en: "VNACCS Filing & Form E", zh: "VNACCS 电子申报与 Form E" }, sub2: { vi: "Hiện trường 4 Cửa khẩu", en: "4 Border Field Desks", zh: "四大口岸现场理货" } },
    { id: "org-2", name: { vi: "KHỐI VẬN TẢI ĐƯỜNG BỘ GT", en: "GT ROAD FLEET DIVISION", zh: "GT 公路车队运营部" }, sub1: { vi: "Điều độ Liên vận 24/7", en: "24/7 Cross-Border Dispatch", zh: "24/7 跨境与内陆调度" }, sub2: { vi: "Xưởng Bảo dưỡng Riêng", en: "In-House Repair Depot", zh: "自有专职维保车间" } },
    { id: "org-3", name: { vi: "ĐỘI TÀU & SÀ LAN CÔ TÔ", en: "CO TO VESSELS & BARGES", zh: "姑苏海运与驳船部" }, sub1: { vi: "Tàu Tự hành Quần đảo", en: "Self-Propelled Island Ships", zh: "海岛自航货轮船队" }, sub2: { vi: "Xếp Dỡ Bến Bãi Đồng Bộ", en: "Synced Pier Handling", zh: "港口泊位协同装卸" } },
    { id: "org-4", name: { vi: "PHÒNG KINH DOANH & CSKH", en: "COMMERCIAL & CLIENT CARE", zh: "商务拓展与客服部" }, sub1: { vi: "Báo giá Nhanh 15 Phút", en: "15-Minute Quote Desk", zh: "15分钟极速方案报价" }, sub2: { vi: "Chăm sóc Dự án & FBA", en: "Project & FBA Support", zh: "重点项目与 FBA 跟进" } },
    { id: "org-5", name: { vi: "PHÒNG TÀI CHÍNH KẾ TOÁN", en: "FINANCE & TAX COMPLIANCE", zh: "财务与税务合规部" }, sub1: { vi: "Hóa đơn GTGT Chính ngạch", en: "Official VAT Invoicing", zh: "正贸增值税合规开票" }, sub2: { vi: "Kiểm soát Công nợ & Thuế", en: "Billing & Tariff Audit", zh: "结算审核与风控" } },
  ] as ProfileOrgDeptItem[],
  orgStats: [
    { id: "os-1", num: "60+", desc: { vi: "Nhân sự vận hành & Lái xe – Thuyền viên", en: "Operations Staff, Drivers & Marine Crew", zh: "专业关务、驾驶及船员团队" } },
    { id: "os-2", num: "24/7", desc: { vi: "Trực chiến 4 Cửa khẩu & Cảng Hải Phòng", en: "Resident Teams at 4 Gates & Hai Phong", zh: "四大口岸与海防港全天候值守" } },
    { id: "os-3", num: "15’", desc: { vi: "Phản hồi báo giá & Xử lý chứng từ", en: "Express Quote & Dossier Turnaround", zh: "极速报价与单证预审响应" } },
  ] as ProfileOrgStatItem[],
  orgBannerTitle: {
    vi: "Đội ngũ nhân sự tinh nhuệ hơn 60 cán bộ chuyên môn và lái xe – thuyền viên:",
    en: "Over 60 seasoned customs specialists, heavy-rig drivers, and marine crew:",
    zh: "汇聚 60 余名关务专家、资深集卡驾驶员与持证船员团队：",
  },
  orgBannerBullets: [
    {
      vi: "Khối văn phòng & hải quan hiện trường: Chuyên viên khai báo VNACCS, C/O Form E và kiểm hóa túc trực 24/7 tại Bắc Luân 2, Hữu Nghị, Tân Thanh, Chi Ma và Cụm cảng Hải Phòng.",
      en: "Customs & Documentation Division: Licensed declarants handling VNACCS filings, Form E audits, and yard inspections 24/7 at Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, and Hai Phong.",
      zh: "口岸关务与单证板块：资深报关员常驻北仑二桥、友谊关、新清、峙马及海防港，24/7 快速处理 VNACCS 申报、Form E 审核及查验配合。",
    },
    {
      vi: "Khối vận tải thực địa: Đội ngũ tài xế container giàu kinh nghiệm tuyến biên giới & đường dài Bắc – Nam cùng thuyền trưởng, thủy thủ đoàn chuyên tuyến biển đảo Cô Tô.",
      en: "Field Transport & Marine Crew: Veteran cross-border tractor drivers alongside certified captains and crews serving the Co To archipelago year-round.",
      zh: "现场运输与海运板块：经验丰富的中越长途重卡驾驶队与专注姑苏群岛航线的资深船长水手协同保障安全准点。",
    },
  ],
  orgBannerClosing: {
    vi: "Với tinh thần “Kết nối – An toàn – Tối ưu – Hiệu quả – Uy tín – Tiết kiệm”, tập thể Logistics GT luôn sẵn sàng xử lý mọi tình huống hiện trường phát sinh để bảo đảm tiến độ cho Quý khách hàng.",
    en: "Guided by “Connectivity – Safety – Optimization – Efficiency – Integrity – Cost Value”, GT Logistics resolves every field challenge on schedule.",
    zh: "秉持“互联互通 – 安全护航 – 精准优化 – 高效通关 – 诚信履约 – 降本增效”精神，GT 物流全力应对一切现场挑战。",
  },

  eqTitle: {
    vi: "NĂNG LỰC THIẾT BỊ & ĐỘI PHƯƠNG TIỆN",
    en: "FLEET & MARINE EQUIPMENT",
    zh: "自有核心装备与海陆运输力量",
  },
  eqDesc: {
    vi: "Hệ sinh thái GT Logistics sở hữu trực tiếp đội xe đầu kéo container chính chủ (SITRAK, Chenglong, Hino — 20ft/40ft/45ft, moóc sàn, moóc lùn, moóc rào), phương tiện vận chuyển hàng quá khổ quá tải cùng đội tàu biển & sà lan tự hành Cô Tô, đáp ứng trọn gói từ biên giới đường bộ tới công trình hải đảo.",
    en: "GT Logistics directly owns a dedicated fleet of container tractors (SITRAK, Chenglong, Hino — 20ft/40ft/45ft, flatbeds, lowboys, high-side trailers), oversized haulage rigs, and Van Tai Co To self-propelled sea barges, ensuring seamless end-to-end execution.",
    zh: "GT 物流直接运营现代化集装箱牵引车队（中国重汽 SITRAK、乘龙、日野 — 适配 20/40/45尺、平板、低平板及高栏车）、大件超限专车与姑苏自航工程驳船，全面打通跨境陆运与海岛基建交付。",
  },
  eqRings: [
    { id: "eqr-1", icon: "truck", label: { vi: "Đa dạng đầu kéo 20/40/45ft", en: "20/40/45ft Container Tractors", zh: "全规格 20/40/45尺牵引车" } },
    { id: "eqr-2", icon: "compass", label: { vi: "Moóc sàn, moóc lùn chuyên dụng", en: "Flatbeds & Lowboy Trailers", zh: "重型平板与低平板专车" } },
    { id: "eqr-3", icon: "wheel", label: { vi: "Đội lái xe chính chủ", en: "Directly Managed Drivers", zh: "自有直管核心驾驶员" } },
    { id: "eqr-4", icon: "ship", label: { vi: "Tàu biển & Sà lan Cô Tô", en: "Co To Vessels & Barges", zh: "姑苏货轮与工程驳船" } },
    { id: "eqr-5", icon: "radar", label: { vi: "Giám sát GPS 24/7", en: "24/7 GPS Monitoring", zh: "24/7 GPS 实时监控" } },
  ] as ProfileEqRingItem[],
  eqGallery: [
    { id: "eqg-1", image: "/images/services/customs-1.jpg", caption: { vi: "Quầy làm thủ tục khai báo hải quan cửa khẩu", en: "Border electronic customs filing desk", zh: "口岸正贸电子报关现场受理窗口" } },
    { id: "eqg-2", image: "/images/about/team_determination.webp", caption: { vi: "Đội ngũ lái xe GT Logistics trực tuyến biên mậu", en: "GT Logistics cross-border driver fleet", zh: "GT 物流中越跨境重卡驾驶员团队" } },
    { id: "eqg-3", image: "/images/about/fleet_showcase_wide.jpg", caption: { vi: "Đội xe đầu kéo chính chủ sẵn sàng điều động 24/7", en: "Owned container tractors staged 24/7", zh: "自有集装箱牵引车队 24/7 待命发运" } },
    { id: "eqg-4", image: "/images/about/coto_island_freight.webp", caption: { vi: "Vận chuyển đa dạng xe cơ giới & hàng hóa ra đảo", en: "Machinery & vehicles transported by barge", zh: "海运船舶装运工程机械直发海岛" } },
    { id: "eqg-5", image: "/images/services/oog-3.jpg", caption: { vi: "Chuyên chở hàng quá khổ quá tải xuyên biên giới", en: "Cross-border oversized project freight", zh: "特种超限成套设备中越跨境直运" } },
    { id: "eqg-6", image: "/images/services/oog-1.jpg", caption: { vi: "Thiết bị công nghiệp quá khổ moóc sàn", en: "Heavy industrial equipment on flatbed rig", zh: "工业大型机械平板半挂专项运输" } },
    { id: "eqg-7", image: "/images/about/coto_sea_barge.webp", caption: { vi: "Sà lan chuyên tuyến chở vật liệu xây dựng đi Cô Tô", en: "Dedicated construction barge bound for Co To", zh: "专运海岛建设大宗建材货轮驶向姑苏" } },
  ] as ProfileGalleryItem[],

  svc1Eyebrow: { vi: "DỊCH VỤ 01 • THẾ MẠNH BIÊN MẬU", en: "SERVICE 01 • BORDER GATE STRENGTH", zh: "核心业务 01 • 口岸通关王牌" },
  svc1Heading: { vi: "KHAI BÁO HẢI QUAN & 4 CỬA KHẨU CHIẾN LƯỢC", en: "CUSTOMS CLEARANCE & 4 STRATEGIC GATES", zh: "正贸海关报关与四大战略口岸" },
  svc1GatesTitle: { vi: "MẠNG LƯỚI 4 CỬA KHẨU TRỌNG ĐIỂM TRỰC 24/7", en: "4 KEY BORDER GATES STAFFED 24/7", zh: "四大重点口岸 24/7 现场服务网络" },
  svc1GatesRegion: { vi: "Quảng Ninh • Lạng Sơn", en: "Quang Ninh • Lang Son", zh: "广宁省 • 谅山省" },
  borderGates: cloneJson(DEFAULT_BORDER_GATES_CMS.gates),

  svc2Eyebrow: { vi: "DỊCH VỤ 02 • KHỐI VẬN TẢI ĐƯỜNG BỘ GT", en: "SERVICE 02 • GT ROAD FLEET DIVISION", zh: "核心业务 02 • GT 公路集装箱车队" },
  svc2Heading: {
    vi: "VẬN TẢI ĐƯỜNG BỘ VIỆT – TRUNG\nĐỘI XE ĐẦU KÉO CONTAINER CHÍNH CHỦ",
    en: "VIETNAM – CHINA ROAD FREIGHT\nOWNED CONTAINER TRACTOR FLEET",
    zh: "中越跨境公路直运\n自营现代化集装箱牵引车队",
  },
  svc2Specs: [
    { id: "sp-1", val: { vi: "CHÍNH CHỦ", en: "OWNED", zh: "自有车队" }, lbl: { vi: "Đầu kéo Container đa tải trọng", en: "Multi-Ton Container Tractors", zh: "多种吨位集装箱牵引车" } },
    { id: "sp-2", val: { vi: "20–45ft", en: "20–45ft", zh: "20–45ft" }, lbl: { vi: "Moóc sàn, lùn, rào, cont lạnh", en: "Flatbeds, Lowboys & Reefers", zh: "平板、低平板、高栏与冷链" } },
    { id: "sp-3", val: { vi: "15–25%", en: "15–25%", zh: "15–25%" }, lbl: { vi: "Tiết kiệm chi phí vận hành", en: "Lower Total Transit Cost", zh: "显著节省综合运营运费" } },
    { id: "sp-4", val: { vi: "24/7", en: "24/7", zh: "24/7" }, lbl: { vi: "GPS & Bảo hiểm 100%", en: "GPS & 100% Cargo Cover", zh: "GPS 追踪与 100% 货运险" } },
  ] as ProfileSpecItem[],
  svc2FooterRoute: {
    vi: "• Lịch xe chạy hằng ngày nối Móng Cái – Lạng Sơn – Hải Phòng – Hà Nội – Toàn quốc",
    en: "• Daily scheduled departures: Mong Cai – Lang Son – Hai Phong – Hanoi – Nationwide",
    zh: "• 每日固定往返干线：芒街 – 谅山 – 海防港 – 河内 – 越南全国",
  },
  svc2FooterWorkshop: {
    vi: "Xưởng bảo dưỡng đội xe riêng",
    en: "Dedicated In-House Maintenance Bay",
    zh: "自有专属维修保养车间",
  },

  svc3Eyebrow: { vi: "DỊCH VỤ 03 • CHUYÊN GIA HÀNG KHÓ", en: "SERVICE 03 • SPECIALIZED CARGO EXPERTS", zh: "核心业务 03 • 疑难货物专家" },
  svc3Heading: { vi: "VẬN CHUYỂN & THÔNG QUAN HÀNG HÓA ĐẶC THÙ", en: "OVERSIZED, BONDED TRANSIT & SPECIALTY FREIGHT", zh: "特种大件、监管过境与重点品类" },
  svc3Photo1Caption: { vi: "Thiết bị công nghiệp quá khổ moóc sàn", en: "Heavy industrial equipment on flatbed rig", zh: "重型工业超限设备平板挂车专运" },
  svc3Photo2Caption: { vi: "Chuyên tuyến moóc lùn hàng dự án Đồng Đăng", en: "Lowboy project transit via Dong Dang gate", zh: "同登口岸低平板项目工程设备直运" },

  svc4Tag: { vi: "Tuyến Vân Đồn / Cẩm Phả ⇄ Cô Tô", en: "Van Don / Cam Pha ⇄ Co To Route", zh: "云屯 / 锦普港 ⇄ 姑苏群岛航线" },
  svc4Eyebrow: { vi: "DỊCH VỤ 04 • VẬN TẢI CÔ TÔ", en: "SERVICE 04 • VAN TAI CO TO MARINE", zh: "核心业务 04 • 姑苏海运专营" },
  svc4Heading: { vi: "VẬN TẢI BIỂN BẰNG TÀU & SÀ LAN ĐI QUẦN ĐẢO CÔ TÔ", en: "SEA VESSELS & BARGES TO CO TO ARCHIPELAGO", zh: "姑苏群岛全境货轮与驳船海运专线" },
  svc4MidRibbon: {
    vi: "CHỦ ĐỘNG LỊCH TÀU TỰ HÀNH & BẾN BÃI XẾP DỠ ĐỒNG BỘ",
    en: "OWNED SELF-PROPELLED BARGES & SYNCED PIER HANDLING",
    zh: "自主掌握自航船期与两岸码头标准化装卸作业",
  },

  services: cloneJson(DEFAULT_SERVICES_PAGE_CMS.items),

  partnersTitle: { vi: "ĐỐI TÁC & KHÁCH HÀNG TIÊU BIỂU", en: "STRATEGIC CLIENTS & PARTNERS", zh: "代表性战略合作伙伴与客户" },
  partners: cloneJson(DEFAULT_ABOUT_CMS.partners),
  thanksHeading: { vi: "LỜI CẢM ƠN & CAM KẾT ĐỒNG HÀNH", en: "APPRECIATION & COMMITMENT", zh: "诚挚致谢与长远承诺" },
  thanksPara1Suffix: {
    vi: "xin chân thành cảm ơn sự tin tưởng và đồng hành quý báu của Quý khách hàng, Quý đối tác sản xuất – xuất nhập khẩu và các đơn vị hạ tầng biển đảo trong suốt thời gian qua.",
    en: "sincerely thanks our valued manufacturers, importers, exporters, and island infrastructure partners for placing your trust in our logistics ecosystem.",
    zh: "谨向长期给予我们充分信赖与鼎力支持的制造企业、外贸进出口伙伴及海岛工程建设单位致以最衷心的感谢！",
  },
  thanksPara2: {
    vi: "Chúng tôi cam kết tiếp tục nâng cao chất lượng dịch vụ, hiện đại hóa quy trình khai báo hải quan số hóa và tối ưu lịch chạy tàu sà lan Cô Tô nhằm mang lại chuỗi cung ứng thông suốt, minh bạch và tiết kiệm nhất.",
    en: "We remain committed to elevating service speed, advancing digital customs clearance, and maintaining dependable road-and-barge links for transparent, cost-effective supply chains.",
    zh: "我们将持续精进服务品质，加快数字化无纸通关与智能化陆海联运调度升级，为您打造安全高效、透明可控的跨境供应链护航体系。",
  },
  thanksHotlineTitle: {
    vi: "Tổng đài Điều phối & Báo giá 15 phút",
    en: "24/7 Dispatch & 15-Minute Quote Desk",
    zh: "24/7 全球调度与 15 分钟极速报价热线",
  },

  backCoverTitleLight: { vi: "COMPANY", en: "COMPANY", zh: "COMPANY" },
  backCoverTitleBold: { vi: "PROFILE", en: "PROFILE", zh: "PROFILE" },
  backLabels: {
    hq: { vi: "Trụ sở chính:", en: "Headquarters:", zh: "总运营部：" },
    gates: { vi: "Điểm trực cửa khẩu:", en: "Border Gates:", zh: "口岸驻点：" },
    companyPhone: { vi: "SĐT doanh nghiệp:", en: "Company Phone:", zh: "企业电话：" },
    hotline: { vi: "Hotline 24/7:", en: "Hotline 24/7:", zh: "24/7 热线：" },
    tax: { vi: "Mã số thuế:", en: "Tax ID (MST):", zh: "企业税号：" },
    email: { vi: "Email:", en: "Email:", zh: "电子邮箱：" },
    website: { vi: "Website:", en: "Website:", zh: "官方网站：" },
  },

  customPages: [] as ProfileCustomPage[],
  assets: cloneJson(DEFAULT_PROFILE_ASSETS),
};

export function buildDefaultCompanyProfileCms(): CompanyProfileCms {
  return cloneJson(DEFAULT_COMPANY_PROFILE_CMS);
}

export function mergeCompanyProfileCms(raw: any): CompanyProfileCms {
  const def = buildDefaultCompanyProfileCms();
  if (!raw || typeof raw !== "object") return def;

  const mergeArray = <T>(
    arr: unknown,
    fallback: T[],
    mapFn: (item: any, fallbackItem: T, idx: number) => T
  ): T[] => {
    if (!Array.isArray(arr) || arr.length === 0) return cloneJson(fallback);
    return arr.map((it, idx) => mapFn(it, fallback[idx] || fallback[0], idx));
  };

  const allowEmptyArray = <T>(
    arr: unknown,
    fallback: T[],
    templateItem: T,
    mapFn: (item: any, fb: T, idx: number) => T
  ): T[] => {
    if (!Array.isArray(arr)) return cloneJson(fallback);
    return arr.map((it, idx) => mapFn(it, fallback[idx] || templateItem, idx));
  };

  const mergedAssets: ProfileAssetsConfig = { ...def.assets };
  if (raw.assets && typeof raw.assets === "object") {
    for (const k of Object.keys(def.assets) as Array<keyof ProfileAssetsConfig>) {
      const v = raw.assets[k];
      if (typeof v === "string" && v.trim()) mergedAssets[k] = v.trim();
    }
  }

  return {
    runningHeaderBrand: mergeLocalized(raw.runningHeaderBrand, def.runningHeaderBrand),
    runningHeaderTitle: mergeLocalized(raw.runningHeaderTitle, def.runningHeaderTitle),
    coverYearPrefix: mergeLocalized(raw.coverYearPrefix, def.coverYearPrefix),
    coverH1Solid: mergeLocalized(raw.coverH1Solid, def.coverH1Solid),
    coverH1Stroke: mergeLocalized(raw.coverH1Stroke, def.coverH1Stroke),
    coverMetaRight: mergeLocalized(raw.coverMetaRight, def.coverMetaRight),

    tocTitle: mergeLocalized(raw.tocTitle, def.tocTitle),
    tocSub: mergeLocalized(raw.tocSub, def.tocSub),
    tocHeroCaption: mergeLocalized(raw.tocHeroCaption, def.tocHeroCaption),
    tocEntries: mergeArray(raw.tocEntries, def.tocEntries, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `toc-${idx + 1}`),
      page: String(it?.page ?? fb.page),
      label: mergeLocalized(it?.label, fb.label),
      sub: mergeLocalized(it?.sub, fb.sub),
    })),

    openLetterTitle: mergeLocalized(raw.openLetterTitle, def.openLetterTitle),
    openLetterSub: mergeLocalized(raw.openLetterSub, def.openLetterSub),
    openLetterSalutation: mergeLocalized(raw.openLetterSalutation, def.openLetterSalutation),
    openLetterGreeting: mergeLocalized(raw.openLetterGreeting, def.openLetterGreeting),
    openLetterParagraphs: mergeArray(
      raw.openLetterParagraphs,
      def.openLetterParagraphs,
      (it, fb) => mergeLocalized(it, fb)
    ),
    openLetterHighlightTail: mergeLocalized(raw.openLetterHighlightTail, def.openLetterHighlightTail),
    openLetterClosing: mergeLocalized(raw.openLetterClosing, def.openLetterClosing),
    openLetterSignOff: mergeLocalized(raw.openLetterSignOff, def.openLetterSignOff),
    openLetterRole: mergeLocalized(raw.openLetterRole, def.openLetterRole),

    companyInfoTitle: mergeLocalized(raw.companyInfoTitle, def.companyInfoTitle),
    companyFields: {
      nameTitle: mergeLocalized(raw.companyFields?.nameTitle, def.companyFields.nameTitle),
      tradeNameLabel: mergeLocalized(raw.companyFields?.tradeNameLabel, def.companyFields.tradeNameLabel),
      taxLabel: mergeLocalized(raw.companyFields?.taxLabel, def.companyFields.taxLabel),
      hqTitle: mergeLocalized(raw.companyFields?.hqTitle, def.companyFields.hqTitle),
      hqLabel: mergeLocalized(raw.companyFields?.hqLabel, def.companyFields.hqLabel),
      gatesLabel: mergeLocalized(raw.companyFields?.gatesLabel, def.companyFields.gatesLabel),
      hotlineTitle: mergeLocalized(raw.companyFields?.hotlineTitle, def.companyFields.hotlineTitle),
      companyPhoneLabel: mergeLocalized(raw.companyFields?.companyPhoneLabel, def.companyFields.companyPhoneLabel),
      dispatchLabel: mergeLocalized(raw.companyFields?.dispatchLabel, def.companyFields.dispatchLabel),
      portalTitle: mergeLocalized(raw.companyFields?.portalTitle, def.companyFields.portalTitle),
      portsTitle: mergeLocalized(raw.companyFields?.portsTitle, def.companyFields.portsTitle),
      haiPhongLabel: mergeLocalized(raw.companyFields?.haiPhongLabel, def.companyFields.haiPhongLabel),
      coToLabel: mergeLocalized(raw.companyFields?.coToLabel, def.companyFields.coToLabel),
      repTitle: mergeLocalized(raw.companyFields?.repTitle, def.companyFields.repTitle),
      directorLabel: mergeLocalized(raw.companyFields?.directorLabel, def.companyFields.directorLabel),
      ecosystemLabel: mergeLocalized(raw.companyFields?.ecosystemLabel, def.companyFields.ecosystemLabel),
      ecosystemValue: mergeLocalized(raw.companyFields?.ecosystemValue, def.companyFields.ecosystemValue),
    },
    legalBadgeEyebrow: mergeLocalized(raw.legalBadgeEyebrow, def.legalBadgeEyebrow),
    legalBadgeNote: mergeLocalized(raw.legalBadgeNote, def.legalBadgeNote),

    dkkdTitle: mergeLocalized(raw.dkkdTitle, def.dkkdTitle),
    dkkdSubPrefix: mergeLocalized(raw.dkkdSubPrefix, def.dkkdSubPrefix),

    ecoTitle: mergeLocalized(raw.ecoTitle, def.ecoTitle),
    ecoDesc: mergeLocalized(raw.ecoDesc, def.ecoDesc),
    ecosystem: mergeArray(raw.ecosystem, def.ecosystem, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `eco-${idx + 1}`),
      tag: mergeLocalized(it?.tag, fb.tag),
      name: mergeLocalized(it?.name, fb.name),
      role: mergeLocalized(it?.role, fb.role),
      desc: mergeLocalized(it?.desc, fb.desc),
      metric: String(it?.metric ?? fb.metric),
      metricLabel: mergeLocalized(it?.metricLabel, fb.metricLabel),
    })),
    ecoHubCapsule: mergeLocalized(raw.ecoHubCapsule, def.ecoHubCapsule),
    ecoLowerRibbon: mergeLocalized(raw.ecoLowerRibbon, def.ecoLowerRibbon),
    ecoQuoteSub: mergeLocalized(raw.ecoQuoteSub, def.ecoQuoteSub),

    stats: mergeArray(raw.stats, def.stats, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `kpi-${idx + 1}`),
      num: mergeLocalized(it?.num, fb.num),
      unit: mergeLocalized(it?.unit, fb.unit),
      label: mergeLocalized(it?.label, fb.label),
      sub: mergeLocalized(it?.sub, fb.sub),
    })),
    pillarsTitle: mergeLocalized(raw.pillarsTitle, def.pillarsTitle),
    pillarsSubtitle: mergeLocalized(raw.pillarsSubtitle, def.pillarsSubtitle),
    pillarsBadge: mergeLocalized(raw.pillarsBadge, def.pillarsBadge),
    pillars: mergeArray(raw.pillars, def.pillars, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `pil-${idx + 1}`),
      num: String(it?.num || `0${idx + 1}`),
      title: mergeLocalized(it?.title, fb.title),
      bullets: Array.isArray(it?.bullets) && it.bullets.length > 0
        ? it.bullets.map((b: any, bIdx: number) =>
            mergeLocalized(b, fb.bullets[bIdx] || fb.bullets[0] || { vi: "Năng lực thực chiến", en: "Field capability", zh: "现场执行能力" })
          )
        : cloneJson(fb.bullets),
    })),

    vmHeadingLead: mergeLocalized(raw.vmHeadingLead, def.vmHeadingLead),
    vmHeadingAccent: mergeLocalized(raw.vmHeadingAccent, def.vmHeadingAccent),
    visionTitle: mergeLocalized(raw.visionTitle, def.visionTitle),
    visionText: mergeLocalized(raw.visionText, def.visionText),
    missionTitle: mergeLocalized(raw.missionTitle, def.missionTitle),
    missionText: mergeLocalized(raw.missionText, def.missionText),
    vmStrategyTitle: mergeLocalized(raw.vmStrategyTitle, def.vmStrategyTitle),
    vmStrategies: mergeArray(raw.vmStrategies, def.vmStrategies, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `vm-s-${idx + 1}`),
      title: mergeLocalized(it?.title, fb.title),
      desc: mergeLocalized(it?.desc, fb.desc),
    })),

    coreValuesTitle: mergeLocalized(raw.coreValuesTitle, def.coreValuesTitle),
    coreValues: mergeArray(raw.coreValues, def.coreValues, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `cv-${idx + 1}`),
      icon: (it?.icon || fb.icon) as ProfileIconCardItem["icon"],
      title: mergeLocalized(it?.title, fb.title),
      desc: mergeLocalized(it?.desc, fb.desc),
    })),

    whyUsHeading: mergeLocalized(raw.whyUsHeading, def.whyUsHeading),
    whyUsDescription: mergeLocalized(raw.whyUsDescription, def.whyUsDescription),
    whyMatrixItems: mergeArray(raw.whyMatrixItems, def.whyMatrixItems, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `why-${idx + 1}`),
      icon: (it?.icon || fb.icon) as ProfileIconCardItem["icon"],
      title: mergeLocalized(it?.title, fb.title),
      desc: mergeLocalized(it?.desc, fb.desc),
    })),

    qmHeading: mergeLocalized(raw.qmHeading, def.qmHeading),
    qmSteps: mergeArray(raw.qmSteps, def.qmSteps, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `qm-${idx + 1}`),
      num: String(it?.num || `0${idx + 1}`),
      title: mergeLocalized(it?.title, fb.title),
      desc: mergeLocalized(it?.desc, fb.desc),
    })),
    qmQuotePrimary: mergeLocalized(raw.qmQuotePrimary, def.qmQuotePrimary),
    qmQuoteSecondary: mergeLocalized(raw.qmQuoteSecondary, def.qmQuoteSecondary),

    orgHeading: mergeLocalized(raw.orgHeading, def.orgHeading),
    orgDirectorTitle: mergeLocalized(raw.orgDirectorTitle, def.orgDirectorTitle),
    orgDirectorSubTail: mergeLocalized(raw.orgDirectorSubTail, def.orgDirectorSubTail),
    orgDepts: mergeArray(raw.orgDepts, def.orgDepts, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `org-${idx + 1}`),
      name: mergeLocalized(it?.name, fb.name),
      sub1: mergeLocalized(it?.sub1, fb.sub1),
      sub2: mergeLocalized(it?.sub2, fb.sub2),
    })),
    orgStats: mergeArray(raw.orgStats, def.orgStats, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `os-${idx + 1}`),
      num: String(it?.num ?? fb.num),
      desc: mergeLocalized(it?.desc, fb.desc),
    })),
    orgBannerTitle: mergeLocalized(raw.orgBannerTitle, def.orgBannerTitle),
    orgBannerBullets: mergeArray(raw.orgBannerBullets, def.orgBannerBullets, (it, fb) =>
      mergeLocalized(it, fb)
    ),
    orgBannerClosing: mergeLocalized(raw.orgBannerClosing, def.orgBannerClosing),

    eqTitle: mergeLocalized(raw.eqTitle, def.eqTitle),
    eqDesc: mergeLocalized(raw.eqDesc, def.eqDesc),
    eqRings: mergeArray(raw.eqRings, def.eqRings, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `eqr-${idx + 1}`),
      icon: (it?.icon || fb.icon) as ProfileEqRingItem["icon"],
      label: mergeLocalized(it?.label, fb.label),
    })),
    eqGallery: mergeArray(raw.eqGallery, def.eqGallery, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `eqg-${idx + 1}`),
      image: typeof it?.image === "string" && it.image.trim() ? it.image : fb.image,
      caption: mergeLocalized(it?.caption, fb.caption),
    })),

    svc1Eyebrow: mergeLocalized(raw.svc1Eyebrow, def.svc1Eyebrow),
    svc1Heading: mergeLocalized(raw.svc1Heading, def.svc1Heading),
    svc1GatesTitle: mergeLocalized(raw.svc1GatesTitle, def.svc1GatesTitle),
    svc1GatesRegion: mergeLocalized(raw.svc1GatesRegion, def.svc1GatesRegion),
    borderGates: mergeArray(raw.borderGates, def.borderGates, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `gate-${idx + 1}`),
      code: String(it?.code || fb.code),
      shortName: mergeLocalized(it?.shortName, fb.shortName || fb.name),
      province: mergeLocalized(it?.province, fb.province),
      name: mergeLocalized(it?.name, fb.name),
      corridor: mergeLocalized(it?.corridor, fb.corridor),
      clearanceTime: mergeLocalized(it?.clearanceTime, fb.clearanceTime),
      cargoFocus: mergeLocalized(it?.cargoFocus, fb.cargoFocus),
      summary: mergeLocalized(it?.summary, fb.summary),
      highwayLink: mergeLocalized(it?.highwayLink, fb.highwayLink),
      image: typeof it?.image === "string" && it.image.trim() ? it.image : fb.image,
    })),

    svc2Eyebrow: mergeLocalized(raw.svc2Eyebrow, def.svc2Eyebrow),
    svc2Heading: mergeLocalized(raw.svc2Heading, def.svc2Heading),
    svc2Specs: mergeArray(raw.svc2Specs, def.svc2Specs, (it, fb, idx) => ({
      id: String(it?.id || fb.id || `sp-${idx + 1}`),
      val: mergeLocalized(it?.val, fb.val),
      lbl: mergeLocalized(it?.lbl, fb.lbl),
    })),
    svc2FooterRoute: mergeLocalized(raw.svc2FooterRoute, def.svc2FooterRoute),
    svc2FooterWorkshop: mergeLocalized(raw.svc2FooterWorkshop, def.svc2FooterWorkshop),

    svc3Eyebrow: mergeLocalized(raw.svc3Eyebrow, def.svc3Eyebrow),
    svc3Heading: mergeLocalized(raw.svc3Heading, def.svc3Heading),
    svc3Photo1Caption: mergeLocalized(raw.svc3Photo1Caption, def.svc3Photo1Caption),
    svc3Photo2Caption: mergeLocalized(raw.svc3Photo2Caption, def.svc3Photo2Caption),

    svc4Tag: mergeLocalized(raw.svc4Tag, def.svc4Tag),
    svc4Eyebrow: mergeLocalized(raw.svc4Eyebrow, def.svc4Eyebrow),
    svc4Heading: mergeLocalized(raw.svc4Heading, def.svc4Heading),
    svc4MidRibbon: mergeLocalized(raw.svc4MidRibbon, def.svc4MidRibbon),

    services: mergeArray(raw.services, def.services, (it, fb, idx) => ({
      slug: String(it?.slug || fb.slug || `service-${idx + 1}`),
      anchor: String(it?.anchor || fb.anchor || `service-${idx + 1}`),
      quoteKey: String(it?.quoteKey || fb.quoteKey || fb.slug),
      iconName: (it?.iconName || fb.iconName || "Truck") as typeof fb.iconName,
      imageAspect: (it?.imageAspect || fb.imageAspect || "landscape") as typeof fb.imageAspect,
      shortTitle: mergeLocalized(it?.shortTitle, fb.shortTitle),
      title: mergeLocalized(it?.title, fb.title),
      shortDesc: mergeLocalized(it?.shortDesc, fb.shortDesc),
      lead: mergeLocalized(it?.lead, fb.lead),
      cardImage: typeof it?.cardImage === "string" && it.cardImage.trim() ? it.cardImage : fb.cardImage,
      image: typeof it?.image === "string" && it.image.trim() ? it.image : fb.image,
      imageCaption: mergeLocalized(it?.imageCaption, fb.imageCaption),
      stackImages: Array.isArray(it?.stackImages) && it.stackImages.length > 0 ? it.stackImages : cloneJson(fb.stackImages),
      capabilities: mergeArray(it?.capabilities, fb.capabilities, (c, fc) => ({
        title: mergeLocalized(c?.title, fc.title),
        desc: mergeLocalized(c?.desc, fc.desc),
      })),
      highlights: mergeArray(it?.highlights, fb.highlights, (h, fh) => mergeLocalized(h, fh)),
      ctaLabel: it?.ctaLabel || fb.ctaLabel ? mergeLocalized(it?.ctaLabel, fb.ctaLabel || { vi: "Chi tiết", en: "Details", zh: "查看详情" }) : undefined,
    })),

    partnersTitle: mergeLocalized(raw.partnersTitle, def.partnersTitle),
    partners: allowEmptyArray(
      raw.partners,
      def.partners,
      def.partners[0],
      (it, fb, idx) => ({
        id: String(it?.id || fb.id || `pt-${idx + 1}`),
        name: String(it?.name || fb.name),
        category: String(it?.category || fb.category),
        logo: typeof it?.logo === "string" && it.logo.trim() ? it.logo : fb.logo,
      })
    ),
    thanksHeading: mergeLocalized(raw.thanksHeading, def.thanksHeading),
    thanksPara1Suffix: mergeLocalized(raw.thanksPara1Suffix, def.thanksPara1Suffix),
    thanksPara2: mergeLocalized(raw.thanksPara2, def.thanksPara2),
    thanksHotlineTitle: mergeLocalized(raw.thanksHotlineTitle, def.thanksHotlineTitle),

    backCoverTitleLight: mergeLocalized(raw.backCoverTitleLight, def.backCoverTitleLight),
    backCoverTitleBold: mergeLocalized(raw.backCoverTitleBold, def.backCoverTitleBold),
    backLabels: {
      hq: mergeLocalized(raw.backLabels?.hq, def.backLabels.hq),
      gates: mergeLocalized(raw.backLabels?.gates, def.backLabels.gates),
      companyPhone: mergeLocalized(raw.backLabels?.companyPhone, def.backLabels.companyPhone),
      hotline: mergeLocalized(raw.backLabels?.hotline, def.backLabels.hotline),
      tax: mergeLocalized(raw.backLabels?.tax, def.backLabels.tax),
      email: mergeLocalized(raw.backLabels?.email, def.backLabels.email),
      website: mergeLocalized(raw.backLabels?.website, def.backLabels.website),
    },

    customPages: Array.isArray(raw.customPages)
      ? raw.customPages.map((cp: any, idx: number): ProfileCustomPage => {
          const defText = (v: string): LocalizedText => ({ vi: v, en: v, zh: v });
          return {
            id: String(cp?.id || `custom-page-${idx + 1}`),
            pageTitle: mergeLocalized(cp?.pageTitle, defText("NĂNG LỰC BỔ SUNG")),
            subtitle: mergeLocalized(cp?.subtitle, defText("Thông tin dự án & năng lực chuyên sâu")),
            layout: cp?.layout === "gallery" ? "gallery" : "diagram",
            summary: mergeLocalized(cp?.summary, defText("Chi tiết năng lực vận hành thực tế tại cửa khẩu và tuyến biển đảo.")),
            steps: Array.isArray(cp?.steps)
              ? cp.steps.map((s: any, sIdx: number) => ({
                  id: String(s?.id || `step-${sIdx + 1}`),
                  num: String(s?.num || `0${sIdx + 1}`),
                  title: mergeLocalized(s?.title, defText("Bước thực hiện")),
                  desc: mergeLocalized(s?.desc, defText("Mô tả quy trình phối hợp triển khai.")),
                }))
              : [
                  { id: "st-1", num: "01", title: defText("Tiếp nhận & khảo sát"), desc: defText("Kiểm tra chứng từ & phương án tuyến") },
                  { id: "st-2", num: "02", title: defText("Triển khai hiện trường"), desc: defText("Điều xe, thông quan & giám sát 24/7") },
                ],
            images: Array.isArray(cp?.images)
              ? cp.images.map((im: any, iIdx: number) => ({
                  id: String(im?.id || `img-${iIdx + 1}`),
                  src: typeof im?.src === "string" && im.src.trim() ? im.src : "/images/about/fleet_horizontal.jpg",
                  caption: mergeLocalized(im?.caption, defText("Hình ảnh thực tế triển khai")),
                }))
              : [
                  { id: "ci-1", src: "/images/about/fleet_horizontal.jpg", caption: defText("Đội xe container GT Logistics") },
                  { id: "ci-2", src: "/images/services/customs-1.jpg", caption: defText("Thông quan cửa khẩu 24/7") },
                ],
          };
        })
      : [],

    assets: mergedAssets,
  };
}

export { COMPANY_INFO };
