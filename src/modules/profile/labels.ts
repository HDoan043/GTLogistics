import type { IconKey } from "./icons";
import type { BrochureLocale } from "./data";

export interface TocEntry {
  label: string;
  sub: string;
  page: string;
}

export interface BrochureLabels {
  htmlLang: string;
  docTitlePrefix: string;
  coverYearPrefix: string;
  coverH1Solid: string;
  coverH1Stroke: string;
  coverMetaRight: string;
  runningHeaderBrand: string;
  runningHeaderTitle: string;
  tocTitle: string;
  tocSub: string;
  tocHeroCaption: string;
  tocEntries: TocEntry[];
  openLetterTitle: string;
  openLetterSub: string;
  openLetterSalutation: string;
  openLetterGreeting: string;
  openLetterHighlightTail: string;
  openLetterClosing: string;
  openLetterSignOff: string;
  openLetterRole: string;
  companyInfoTitleHtml: string;
  companyFields: {
    nameTitle: string;
    tradeNameLabel: string;
    taxLabel: string;
    hqTitle: string;
    hqLabel: string;
    gatesLabel: string;
    hotlineTitle: string;
    companyPhoneLabel: string;
    dispatchLabel: string;
    portalTitle: string;
    portsTitle: string;
    haiPhongLabel: string;
    coToLabel: string;
    repTitle: string;
    directorLabel: string;
    ecosystemLabel: string;
    ecosystemValueHtml: string;
  };
  legalBadgeEyebrow: string;
  legalBadgeNote: string;
  dkkdTitle: string;
  dkkdSubPrefix: string;
  ecoTitle: string;
  ecoHubCapsule: string;
  ecoLowerRibbon: string;
  ecoQuoteSub: string;
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillarsBadge: string;
  vmHeadingHtml: string;
  vmStrategyTitle: string;
  vmStrategies: Array<{ title: string; desc: string }>;
  coreValuesTitle: string;
  coreValues: Array<{ icon: IconKey; title: string; desc: string }>;
  whyUsHeading: string;
  whyUsExtra: Array<{ icon: IconKey; title: string; desc: string }>;
  qmHeadingHtml: string;
  qmSteps: Array<{ num: string; pos: string; title: string; desc: string }>;
  qmQuotePrimary: string;
  qmQuoteSecondary: string;
  orgHeadingHtml: string;
  orgDirectorTitle: string;
  orgDirectorSubTail: string;
  orgDepts: Array<{ name: string; sub1: string; sub2: string }>;
  orgStats: Array<{ num: string; desc: string }>;
  orgBannerTitle: string;
  orgBannerBullet1: string;
  orgBannerBullet2: string;
  orgBannerClosing: string;
  eqTitleHtml: string;
  eqDescHtml: string;
  eqRings: Array<{ icon: IconKey; label: string }>;
  eqCaptions: [string, string, string, string, string, string, string];
  svc1Eyebrow: string;
  svc1HeadingHtml: string;
  svc1GatesTitle: string;
  svc1GatesRegion: string;
  svc2Eyebrow: string;
  svc2HeadingHtml: string;
  svc2Specs: Array<{ val: string; lbl: string }>;
  svc2FooterRoute: string;
  svc2FooterWorkshop: string;
  svc3Eyebrow: string;
  svc3HeadingHtml: string;
  svc3Photo1Caption: string;
  svc3Photo2Caption: string;
  svc4Tag: string;
  svc4Eyebrow: string;
  svc4HeadingHtml: string;
  svc4MidRibbon: string;
  partnersTitleHtml: string;
  thanksHeadingHtml: string;
  thanksPara1Suffix: string;
  thanksPara2: string;
  thanksHotlineTitle: string;
  backCoverTitleLight: string;
  backCoverTitleBold: string;
  backLabels: {
    hq: string;
    gates: string;
    companyPhone: string;
    hotline: string;
    tax: string;
    email: string;
    website: string;
  };
}

const LABELS_VI: BrochureLabels = {
  htmlLang: "vi",
  docTitlePrefix: "Hồ Sơ Năng Lực",
  coverYearPrefix: "HỒ SƠ NĂNG LỰC",
  coverH1Solid: "COMPANY",
  coverH1Stroke: "PROFILE",
  coverMetaRight: "4 Cửa khẩu Bắc Bộ • Đội Xe Container • Tàu Sà Lan Cô Tô",
  runningHeaderBrand: "GT LOGISTICS",
  runningHeaderTitle: "COMPANY PROFILE",
  tocTitle: "MỤC LỤC",
  tocSub: "TABLE OF CONTENTS",
  tocHeroCaption: "Trụ sở điều hành GT Logistics — Cửa khẩu Quốc tế Bắc Luân 2, TP. Móng Cái",
  tocEntries: [
    { label: "THƯ NGỎ BAN GIÁM ĐỐC", sub: "Lời chào & cam kết đồng hành", page: "03" },
    { label: "THÔNG TIN DOANH NGHIỆP", sub: "Hồ sơ pháp lý & hệ thống điểm trực", page: "04" },
    { label: "CƠ SỞ PHÁP LÝ & ĐKKD", sub: "Giấy chứng nhận đăng ký doanh nghiệp", page: "05" },
    { label: "HỆ SINH THÁI TIẾP VẬN KHÉP KÍN", sub: "Logistics GT • Vận Tải Đường Bộ • Vận Tải Cô Tô", page: "06" },
    { label: "NĂNG LỰC CỐT LÕI & CHỈ SỐ KPI", sub: "Phạm vi phủ sóng & quy mô vận tải", page: "07" },
    { label: "TẦM NHÌN, SỨ MỆNH & CHIẾN LƯỢC", sub: "Định hướng phát triển bền vững", page: "08" },
    { label: "GIÁ TRỊ CỐT LÕI", sub: "6 chuẩn mực vận hành GT Logistics", page: "09" },
    { label: "VÌ SAO CHỌN GT LOGISTICS?", sub: "6 lợi thế cạnh tranh vượt trội", page: "10" },
    { label: "QUY TRÌNH & QUẢN LÝ CHẤT LƯỢNG", sub: "Chuẩn hóa 4 bước khép kín", page: "11" },
    { label: "SƠ ĐỒ TỔ CHỨC & NHÂN LỰC", sub: "Cơ cấu vận hành đa phòng ban", page: "12" },
    { label: "NĂNG LỰC THIẾT BỊ & PHƯƠNG TIỆN", sub: "Đầu kéo container đa tải trọng & sà lan", page: "13" },
    { label: "HẢI QUAN & 4 CỬA KHẨU CHIẾN LƯỢC", sub: "Móng Cái • Hữu Nghị • Tân Thanh • Chi Ma", page: "14" },
    { label: "VẬN TẢI ĐƯỜNG BỘ CHÍNH CHỦ", sub: "Liên vận Việt – Trung Door-to-Door", page: "15" },
    { label: "HÀNG HÓA ĐẶC THÙ & QUÁ CẢNH", sub: "OOG quá khổ • Kẹp chì ASEAN • Hóa chất • Vải", page: "16" },
    { label: "TÀU & SÀ LAN BIỂN ĐẢO CÔ TÔ", sub: "Chuyên tuyến đất liền – quần đảo Cô Tô", page: "17" },
    { label: "ĐỐI TÁC & LỜI CẢM ƠN", sub: "24 đối tác chiến lược & tri ân hợp tác", page: "18" },
    { label: "LIÊN HỆ ĐIỀU PHỐI 24/7", sub: "Thông tin liên lạc & mã QR chính thức", page: "19" },
  ],
  openLetterTitle: "THƯ NGỎ",
  openLetterSub: "OPEN LETTER FROM LEADERSHIP",
  openLetterSalutation: "Kính gửi Quý đối tác và Quý khách hàng!",
  openLetterGreeting:
    "Thay mặt Ban Lãnh đạo và toàn thể cán bộ nhân viên, <strong>__COMPANY__</strong> xin gửi tới Quý đối tác, Quý khách hàng lời chào trân trọng cùng lời chúc hợp tác phát triển bền vững.",
  openLetterHighlightTail:
    "Chúng tôi trực chiến 24/7 tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma, Hải Phòng và tuyến biển đảo Cô Tô để bảo vệ từng tiến độ giao hàng của Quý doanh nghiệp.",
  openLetterClosing:
    "Kính chúc Quý đối tác sức khỏe, thịnh vượng và bứt phá doanh thu trong mọi hành trình giao thương!",
  openLetterSignOff: "Trân trọng,",
  openLetterRole: "Giám đốc điều hành",
  companyInfoTitleHtml: "THÔNG TIN<br/>DOANH NGHIỆP",
  companyFields: {
    nameTitle: "Tên doanh nghiệp",
    tradeNameLabel: "Tên giao dịch:",
    taxLabel: "Mã số thuế:",
    hqTitle: "Trụ sở chính & Hệ thống điểm trực",
    hqLabel: "Trụ sở Móng Cái:",
    gatesLabel: "Điểm trực cửa khẩu:",
    hotlineTitle: "Hotline & Điều phối 24/7",
    companyPhoneLabel: "SĐT doanh nghiệp:",
    dispatchLabel: "Hotline điều vận 24/7:",
    portalTitle: "Cổng thông tin & Email",
    portsTitle: "Văn phòng Cảng & Biển đảo",
    haiPhongLabel: "Hải Phòng:",
    coToLabel: "Cô Tô:",
    repTitle: "Đại diện pháp luật & Hệ sinh thái",
    directorLabel: "Giám đốc:",
    ecosystemLabel: "Hệ sinh thái:",
    ecosystemValueHtml:
      "<strong>Khối Vận Tải Đường Bộ GT</strong> &amp; <strong>Vận Tải Cô Tô</strong> (Tàu &amp; sà lan biển đảo)",
  },
  legalBadgeEyebrow: "Định danh pháp lý",
  legalBadgeNote: "100% Chính ngạch • VAT đầy đủ",
  dkkdTitle: "CƠ SỞ PHÁP LÝ",
  dkkdSubPrefix: "GIẤY CHỨNG NHẬN ĐĂNG KÝ DOANH NGHIỆP",
  ecoTitle: "HỆ SINH THÁI TIẾP VẬN KHÉP KÍN",
  ecoHubCapsule: "HỆ SINH THÁI ĐA PHƯƠNG THỨC",
  ecoLowerRibbon: "DỊCH VỤ LINH HOẠT — NHANH CHÓNG — CHÍNH NGẠCH",
  ecoQuoteSub:
    "Chủ động đồng bộ từ chứng từ cửa khẩu tới đội xe đầu kéo container &amp; đội tàu sà lan biển đảo.",
  pillarsTitle: "NĂNG LỰC TRIỂN KHAI THỰC ĐỊA",
  pillarsSubtitle: "Ba trụ cột bảo chứng năng lực thực chiến của hệ sinh thái GT Logistics",
  pillarsBadge: "CHỦ ĐỘNG 100% PHƯƠNG TIỆN",
  vmHeadingHtml: "TẦM NHÌN,<br/><span>SỨ MỆNH</span>",
  vmStrategyTitle: "CHIẾN LƯỢC PHÁT TRIỂN 4 TRỤ CỘT",
  vmStrategies: [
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
  ],
  coreValuesTitle: "GIÁ TRỊ CỐT LÕI",
  coreValues: [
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
      desc: "Sở hữu trực tiếp đội xe đầu kéo container & đội tàu sà lan không qua trung gian, tối ưu 15–25% chi phí logistics.",
    },
  ],
  whyUsHeading: "VÌ SAO CHỌN LOGISTICS GT?",
  whyUsExtra: [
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
  ],
  qmHeadingHtml: "QUẢN LÝ CHẤT LƯỢNG &amp; QUY TRÌNH",
  qmSteps: [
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
      title: "Điều xe đầu kéo hoặc sà lan",
      desc: "Đội xe đầu kéo GT Logistics (20ft/40ft/45ft, moóc lùn, moóc sàn) hoặc tàu tự hành – sà lan Vận Tải Cô Tô tiếp nhận trực tiếp không qua trung gian.",
    },
    {
      num: "04",
      pos: "br",
      title: "Bàn giao tận kho & biển đảo",
      desc: "Giám sát hành trình GPS 24/7 suốt tuyến đường bộ và biển đảo, bàn giao nghiệm thu đúng hẹn kèm hóa đơn GTGT hợp pháp.",
    },
  ],
  qmQuotePrimary: "CHẤT LƯỢNG TẠO NIỀM TIN",
  qmQuoteSecondary: "QUALITY CREATES SUSTAINABLE TRUST",
  orgHeadingHtml: "SƠ ĐỒ TỔ CHỨC &amp; NHÂN LỰC",
  orgDirectorTitle: "GIÁM ĐỐC ĐIỀU HÀNH",
  orgDirectorSubTail: "Chỉ đạo toàn hệ sinh thái",
  orgDepts: [
    { name: "PHÒNG HẢI QUAN & CHỨNG TỪ", sub1: "Khai báo VNACCS & C/O Form E", sub2: "Hiện trường 4 Cửa khẩu" },
    { name: "KHỐI VẬN TẢI ĐƯỜNG BỘ GT", sub1: "Điều độ Liên vận 24/7", sub2: "Xưởng Bảo dưỡng Riêng" },
    { name: "ĐỘI TÀU & SÀ LAN CÔ TÔ", sub1: "Tàu Tự hành Quần đảo", sub2: "Xếp Dỡ Bến Bãi Đồng Bộ" },
    { name: "PHÒNG KINH DOANH & CSKH", sub1: "Báo giá Nhanh 15 Phút", sub2: "Chăm sóc Dự án & FBA" },
    { name: "PHÒNG TÀI CHÍNH KẾ TOÁN", sub1: "Hóa đơn GTGT Chính ngạch", sub2: "Kiểm soát Công nợ & Thuế" },
  ],
  orgStats: [
    { num: "60+", desc: "Nhân sự vận hành &amp; Lái xe – Thuyền viên" },
    { num: "24/7", desc: "Trực chiến 4 Cửa khẩu &amp; Cảng Hải Phòng" },
    { num: "15’", desc: "Phản hồi báo giá &amp; Xử lý chứng từ" },
  ],
  orgBannerTitle: "Đội ngũ nhân sự tinh nhuệ hơn 60 cán bộ chuyên môn và lái xe – thuyền viên:",
  orgBannerBullet1:
    "Khối văn phòng &amp; hải quan hiện trường: Chuyên viên khai báo VNACCS, C/O Form E và kiểm hóa túc trực 24/7 tại Bắc Luân 2, Hữu Nghị, Tân Thanh, Chi Ma và Cụm cảng Hải Phòng.",
  orgBannerBullet2:
    "Khối vận tải thực địa: Đội ngũ tài xế container giàu kinh nghiệm tuyến biên giới &amp; đường dài Bắc – Nam cùng thuyền trưởng, thủy thủ đoàn chuyên tuyến biển đảo Cô Tô.",
  orgBannerClosing:
    "Với tinh thần <strong>“Kết nối – An toàn – Tối ưu – Hiệu quả – Uy tín – Tiết kiệm”</strong>, tập thể Logistics GT luôn sẵn sàng xử lý mọi tình huống hiện trường phát sinh để bảo đảm tiến độ cho Quý khách hàng.",
  eqTitleHtml: "NĂNG LỰC THIẾT BỊ &amp; ĐỘI PHƯƠNG TIỆN",
  eqDescHtml:
    "Hệ sinh thái GT Logistics sở hữu trực tiếp đội <strong>xe đầu kéo container chính chủ</strong> (SITRAK, Chenglong, Hino — 20ft/40ft/45ft, moóc sàn, moóc lùn, moóc rào), phương tiện vận chuyển hàng quá khổ quá tải cùng đội <strong>tàu biển &amp; sà lan tự hành Cô Tô</strong>, đáp ứng trọn gói từ biên giới đường bộ tới công trình hải đảo.",
  eqRings: [
    { icon: "truck", label: "Đa dạng đầu kéo 20/40/45ft" },
    { icon: "compass", label: "Moóc sàn, moóc lùn chuyên dụng" },
    { icon: "wheel", label: "Đội lái xe chính chủ" },
    { icon: "ship", label: "Tàu biển & Sà lan Cô\u00A0Tô" },
    { icon: "radar", label: "Giám sát GPS 24/7" },
  ],
  eqCaptions: [
    "Quầy làm thủ tục khai báo hải quan cửa khẩu",
    "Đội ngũ lái xe GT Logistics trực tuyến biên mậu",
    "Đội xe đầu kéo chính chủ sẵn sàng điều động 24/7",
    "Vận chuyển đa dạng xe cơ giới & hàng hóa ra đảo",
    "Chuyên chở hàng quá khổ quá tải xuyên biên giới",
    "Thiết bị công nghiệp quá khổ moóc sàn",
    "Sà lan chuyên tuyến chở vật liệu xây dựng đi Cô Tô",
  ],
  svc1Eyebrow: "DỊCH VỤ 01 • THẾ MẠNH BIÊN MẬU",
  svc1HeadingHtml: "KHAI BÁO HẢI QUAN &amp; 4 CỬA KHẨU CHIẾN LƯỢC",
  svc1GatesTitle: "MẠNG LƯỚI 4 CỬA KHẨU TRỌNG ĐIỂM TRỰC 24/7",
  svc1GatesRegion: "Quảng Ninh • Lạng Sơn",
  svc2Eyebrow: "DỊCH VỤ 02 • KHỐI VẬN TẢI ĐƯỜNG BỘ GT",
  svc2HeadingHtml: "VẬN TẢI ĐƯỜNG BỘ VIỆT – TRUNG<br/>ĐỘI XE ĐẦU KÉO CONTAINER CHÍNH CHỦ",
  svc2Specs: [
    { val: "CHÍNH CHỦ", lbl: "Đầu kéo Container đa tải trọng" },
    { val: "20–45ft", lbl: "Moóc sàn, lùn, rào, cont lạnh" },
    { val: "15–25%", lbl: "Tiết kiệm chi phí vận hành" },
    { val: "24/7", lbl: "GPS & Bảo hiểm 100%" },
  ],
  svc2FooterRoute: "• Lịch xe chạy hằng ngày nối <strong>Móng Cái – Lạng Sơn – Hải Phòng – Hà Nội – Toàn quốc</strong>",
  svc2FooterWorkshop: "Xưởng bảo dưỡng đội xe riêng",
  svc3Eyebrow: "DỊCH VỤ 03 • CHUYÊN GIA HÀNG KHÓ",
  svc3HeadingHtml: "VẬN CHUYỂN &amp; THÔNG QUAN HÀNG HÓA ĐẶC THÙ",
  svc3Photo1Caption: "Thiết bị công nghiệp quá khổ moóc sàn",
  svc3Photo2Caption: "Chuyên tuyến moóc lùn hàng dự án Đồng Đăng",
  svc4Tag: "Tuyến Vân Đồn / Cẩm Phả ⇄ Cô Tô",
  svc4Eyebrow: "DỊCH VỤ 04 • VẬN TẢI CÔ TÔ",
  svc4HeadingHtml: "VẬN TẢI BIỂN BẰNG TÀU &amp; SÀ LAN ĐI QUẦN ĐẢO CÔ TÔ",
  svc4MidRibbon: "CHỦ ĐỘNG LỊCH TÀU TỰ HÀNH &amp; BẾN BÃI XẾP DỠ ĐỒNG BỘ",
  partnersTitleHtml: "ĐỐI TÁC &amp; KHÁCH HÀNG TIÊU BIỂU",
  thanksHeadingHtml: "LỜI CẢM ƠN &amp; CAM KẾT ĐỒNG HÀNH",
  thanksPara1Suffix:
    "xin chân thành cảm ơn sự tin tưởng và đồng hành quý báu của Quý khách hàng, Quý đối tác sản xuất – xuất nhập khẩu và các đơn vị hạ tầng biển đảo trong suốt thời gian qua.",
  thanksPara2:
    "Chúng tôi cam kết tiếp tục nâng cao chất lượng dịch vụ, hiện đại hóa quy trình khai báo hải quan số hóa và tối ưu lịch chạy tàu sà lan Cô Tô nhằm mang lại chuỗi cung ứng thông suốt, minh bạch và tiết kiệm nhất.",
  thanksHotlineTitle: "Tổng đài Điều phối &amp; Báo giá 15 phút",
  backCoverTitleLight: "COMPANY",
  backCoverTitleBold: "PROFILE",
  backLabels: {
    hq: "Trụ sở chính:",
    gates: "Điểm trực cửa khẩu:",
    companyPhone: "SĐT doanh nghiệp:",
    hotline: "Hotline 24/7:",
    tax: "Mã số thuế:",
    email: "Email:",
    website: "Website:",
  },
};

const LABELS_EN: BrochureLabels = {
  htmlLang: "en",
  docTitlePrefix: "Company Profile",
  coverYearPrefix: "COMPANY PROFILE",
  coverH1Solid: "COMPANY",
  coverH1Stroke: "PROFILE",
  coverMetaRight: "4 Northern Gates • Owned Truck Fleet • Co To Marine Barges",
  runningHeaderBrand: "GT LOGISTICS",
  runningHeaderTitle: "COMPANY PROFILE",
  tocTitle: "CONTENTS",
  tocSub: "COMPANY CAPABILITY OVERVIEW",
  tocHeroCaption: "GT Logistics Headquarters — Bac Luan 2 International Gate, Mong Cai",
  tocEntries: [
    { label: "OPEN LETTER FROM LEADERSHIP", sub: "Welcome & commitment to partnership", page: "03" },
    { label: "CORPORATE LEGAL PROFILE", sub: "Registration & station directory", page: "04" },
    { label: "BUSINESS REGISTRATION", sub: "Official enterprise license certificate", page: "05" },
    { label: "INTEGRATED LOGISTICS ECOSYSTEM", sub: "GT Logistics • Road Fleet • Co To Marine", page: "06" },
    { label: "CORE CAPABILITIES & KPI", sub: "Network footprint & asset scale", page: "07" },
    { label: "VISION, MISSION & STRATEGY", sub: "Sustainable multimodal growth roadmap", page: "08" },
    { label: "CORPORATE CORE VALUES", sub: "Six operational standards of GT Logistics", page: "09" },
    { label: "WHY CHOOSE GT LOGISTICS?", sub: "Six decisive competitive advantages", page: "10" },
    { label: "QUALITY & WORKFLOW CONTROL", sub: "Four-step closed-loop SOP", page: "11" },
    { label: "ORGANIZATION & WORKFORCE", sub: "Cross-functional operational structure", page: "12" },
    { label: "FLEET & VESSEL HARDWARE", sub: "Container tractors, lowboys & deck barges", page: "13" },
    { label: "CUSTOMS & 4 BORDER GATES", sub: "Mong Cai • Huu Nghi • Tan Thanh • Chi Ma", page: "14" },
    { label: "DIRECT ROAD FREIGHT FLEET", sub: "Vietnam – China Door-to-Door transit", page: "15" },
    { label: "SPECIALIZED & TRANSIT CARGO", sub: "OOG machinery • Bonded seals • Textiles", page: "16" },
    { label: "CO TO ISLAND VESSELS & BARGES", sub: "Direct mainland – Co To sea logistics", page: "17" },
    { label: "KEY PARTNERS & APPRECIATION", sub: "24 strategic enterprise clients", page: "18" },
    { label: "24/7 DISPATCH & CONTACT", sub: "Hotline desks & official QR code", page: "19" },
  ],
  openLetterTitle: "OPEN LETTER",
  openLetterSub: "MESSAGE FROM MANAGEMENT",
  openLetterSalutation: "Dear Valued Partners and Clients,",
  openLetterGreeting:
    "On behalf of our Board of Directors and entire operational team, <strong>__COMPANY__</strong> extends our warmest greetings and sincere appreciation for your continued trust and collaboration.",
  openLetterHighlightTail:
    "Our field desks operate 24/7 across Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, Hai Phong, and Co To island lines to safeguard every milestone in your supply chain.",
  openLetterClosing:
    "Wishing our partners lasting health, prosperity, and sustained growth across every trade corridor!",
  openLetterSignOff: "Sincerely,",
  openLetterRole: "Managing Director",
  companyInfoTitleHtml: "CORPORATE<br/>PROFILE",
  companyFields: {
    nameTitle: "Legal Entity",
    tradeNameLabel: "Trading Name:",
    taxLabel: "Tax Code (MST):",
    hqTitle: "Headquarters & Border Stations",
    hqLabel: "Mong Cai HQ:",
    gatesLabel: "Border Field Desks:",
    hotlineTitle: "24/7 Hotline & Dispatch",
    companyPhoneLabel: "Company Phone:",
    dispatchLabel: "24/7 Dispatch Line:",
    portalTitle: "Digital Portal & Email",
    portsTitle: "Seaport & Island Offices",
    haiPhongLabel: "Hai Phong:",
    coToLabel: "Co To Island:",
    repTitle: "Legal Rep & Ecosystem",
    directorLabel: "Managing Director:",
    ecosystemLabel: "Ecosystem:",
    ecosystemValueHtml:
      "<strong>GT Road Fleet Division</strong> &amp; <strong>Van Tai Co To</strong> (Island sea vessels &amp; barges)",
  },
  legalBadgeEyebrow: "Verified Entity",
  legalBadgeNote: "100% Official • Full VAT",
  dkkdTitle: "LEGAL CREDENTIALS",
  dkkdSubPrefix: "BUSINESS REGISTRATION CERTIFICATE",
  ecoTitle: "INTEGRATED LOGISTICS ECOSYSTEM",
  ecoHubCapsule: "MULTIMODAL OPERATIONS HUB",
  ecoLowerRibbon: "AGILE SERVICE — RAPID CLEARANCE — FULL COMPLIANCE",
  ecoQuoteSub:
    "Seamless internal control from border customs documentation to container tractors and island cargo barges.",
  pillarsTitle: "FIELD EXECUTION CAPABILITIES",
  pillarsSubtitle: "Three core operational pillars safeguarding every GT Logistics shipment",
  pillarsBadge: "100% OWNED FLEET CONTROL",
  vmHeadingHtml: "VISION &amp;<br/><span>MISSION</span>",
  vmStrategyTitle: "FOUR STRATEGIC GROWTH PILLARS",
  vmStrategies: [
    {
      title: "For Clients",
      desc: "Cut logistics cost 15–25% with same-day border release, transparent VAT billing, and verified C/O Form E.",
    },
    {
      title: "For Our People",
      desc: "Intensive training in VNACCS customs filing, long-haul road safety, and dedicated 24/7 customer service.",
    },
    {
      title: "For Carriers & Ports",
      desc: "Direct operational coordination with Hai Phong – Quang Ninh terminals, shipping lines, and border inspection yards.",
    },
    {
      title: "For Island Infrastructure",
      desc: "Sustain dependable supply lines for bulk construction materials, machinery, and essentials across Co To islands.",
    },
  ],
  coreValuesTitle: "CORE VALUES",
  coreValues: [
    {
      icon: "connect",
      title: "CONNECTIVITY",
      desc: "Unbroken supply chains linking Vietnam – China gates with Hai Phong deepwater ports and Co To island piers.",
    },
    {
      icon: "shield",
      title: "SAFETY",
      desc: "100% real-time 24/7 GPS telemetry, compliant customs e-seals, and full cargo liability insurance.",
    },
    {
      icon: "sliders",
      title: "OPTIMIZATION",
      desc: "Dynamic routing across Mong Cai, Huu Nghi, Tan Thanh, and Chi Ma to bypass peak-season congestion.",
    },
    {
      icon: "chart",
      title: "EFFICIENCY",
      desc: "Precise HS Code advisory and ACFTA C/O Form E validation unlocking 0% tariff benefits with same-day release.",
    },
    {
      icon: "award",
      title: "INTEGRITY",
      desc: "100% official trade compliance, verified VAT invoices, and end-to-end accountability through final delivery.",
    },
    {
      icon: "savings",
      title: "COST VALUE",
      desc: "Direct tractor fleet and sea barge ownership eliminates broker markups, saving 15–25% total freight spend.",
    },
  ],
  whyUsHeading: "WHY CHOOSE GT LOGISTICS?",
  whyUsExtra: [
    {
      icon: "fileCheck",
      title: "100% Official & C/O Form E",
      desc: "Audit-ready legal dossiers, official VAT invoicing, and Form E verification securing 0% preferential duty.",
    },
    {
      icon: "radar",
      title: "24/7 GPS & Border Field Desk",
      desc: "Live route visibility paired with resident customs teams on duty round the clock at gates and seaports.",
    },
  ],
  qmHeadingHtml: "QUALITY &amp; PROCESS CONTROL",
  qmSteps: [
    {
      num: "01",
      pos: "tl",
      title: "Dossier & HS Code Audit",
      desc: "Pre-screen Commercial Invoices, Packing Lists, C/O Form E eligibility, and quarantine permits before trucks arrive at gates.",
    },
    {
      num: "02",
      pos: "tr",
      title: "VNACCS Filing & Inspection",
      desc: "Submit official electronic declarations across Green/Yellow/Red lanes with on-site staff releasing trucks same day.",
    },
    {
      num: "03",
      pos: "bl",
      title: "Direct Tractor or Barge Dispatch",
      desc: "Dispatch owned GT container tractors (20ft/40ft/45ft, lowboys, flatbeds) or Van Tai Co To sea barges directly.",
    },
    {
      num: "04",
      pos: "br",
      title: "Door-to-Door & Island Delivery",
      desc: "Monitor every haul via 24/7 GPS telemetry across mainland highways and Co To waters with full VAT billing.",
    },
  ],
  qmQuotePrimary: "QUALITY CREATES TRUST",
  qmQuoteSecondary: "QUALITY CREATES SUSTAINABLE TRUST",
  orgHeadingHtml: "ORGANIZATION &amp; WORKFORCE",
  orgDirectorTitle: "MANAGING DIRECTOR",
  orgDirectorSubTail: "Leading the integrated ecosystem",
  orgDepts: [
    { name: "CUSTOMS & DOCUMENTATION", sub1: "VNACCS Filing & Form E", sub2: "4 Border Field Desks" },
    { name: "GT ROAD FLEET DIVISION", sub1: "24/7 Cross-Border Dispatch", sub2: "In-House Repair Depot" },
    { name: "CO TO VESSELS & BARGES", sub1: "Self-Propelled Island Ships", sub2: "Synced Pier Handling" },
    { name: "COMMERCIAL & CLIENT CARE", sub1: "15-Minute Quote Desk", sub2: "Project & FBA Support" },
    { name: "FINANCE & TAX COMPLIANCE", sub1: "Official VAT Invoicing", sub2: "Billing & Tariff Audit" },
  ],
  orgStats: [
    { num: "60+", desc: "Operations Staff, Drivers &amp; Marine Crew" },
    { num: "24/7", desc: "Resident Teams at 4 Gates &amp; Hai Phong" },
    { num: "15’", desc: "Express Quote &amp; Dossier Turnaround" },
  ],
  orgBannerTitle: "Over 60 seasoned customs specialists, heavy-rig drivers, and marine crew:",
  orgBannerBullet1:
    "Customs &amp; Documentation Division: Licensed declarants handling VNACCS filings, Form E audits, and yard inspections 24/7 at Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, and Hai Phong.",
  orgBannerBullet2:
    "Field Transport &amp; Marine Crew: Veteran cross-border tractor drivers alongside certified captains and crews serving the Co To archipelago year-round.",
  orgBannerClosing:
    "Guided by <strong>“Connectivity – Safety – Optimization – Efficiency – Integrity – Cost Value”</strong>, GT Logistics resolves every field challenge on schedule.",
  eqTitleHtml: "FLEET &amp; MARINE EQUIPMENT",
  eqDescHtml:
    "GT Logistics directly owns a dedicated fleet of <strong>container tractors</strong> (SITRAK, Chenglong, Hino — 20ft/40ft/45ft, flatbeds, lowboys, high-side trailers), oversized haulage rigs, and <strong>Van Tai Co To self-propelled sea barges</strong>, ensuring seamless end-to-end execution.",
  eqRings: [
    { icon: "truck", label: "20/40/45ft Container Tractors" },
    { icon: "compass", label: "Flatbeds & Lowboy Trailers" },
    { icon: "wheel", label: "Directly Managed Drivers" },
    { icon: "ship", label: "Co To Vessels & Barges" },
    { icon: "radar", label: "24/7 GPS Monitoring" },
  ],
  eqCaptions: [
    "Border electronic customs filing desk",
    "GT Logistics cross-border driver fleet",
    "Owned container tractors staged 24/7",
    "Machinery & vehicles transported by barge",
    "Cross-border oversized project freight",
    "Heavy industrial equipment on flatbed rig",
    "Dedicated construction barge bound for Co To",
  ],
  svc1Eyebrow: "SERVICE 01 • BORDER GATE STRENGTH",
  svc1HeadingHtml: "CUSTOMS CLEARANCE &amp; 4 STRATEGIC GATES",
  svc1GatesTitle: "4 KEY BORDER GATES STAFFED 24/7",
  svc1GatesRegion: "Quang Ninh • Lang Son",
  svc2Eyebrow: "SERVICE 02 • GT ROAD FLEET DIVISION",
  svc2HeadingHtml: "VIETNAM – CHINA ROAD FREIGHT<br/>OWNED CONTAINER TRACTOR FLEET",
  svc2Specs: [
    { val: "OWNED", lbl: "Multi-Ton Container Tractors" },
    { val: "20–45ft", lbl: "Flatbeds, Lowboys & Reefers" },
    { val: "15–25%", lbl: "Lower Total Transit Cost" },
    { val: "24/7", lbl: "GPS & 100% Cargo Cover" },
  ],
  svc2FooterRoute: "• Daily scheduled departures: <strong>Mong Cai – Lang Son – Hai Phong – Hanoi – Nationwide</strong>",
  svc2FooterWorkshop: "Dedicated In-House Maintenance Bay",
  svc3Eyebrow: "SERVICE 03 • SPECIALIZED CARGO EXPERTS",
  svc3HeadingHtml: "OVERSIZED, BONDED TRANSIT &amp; SPECIALTY FREIGHT",
  svc3Photo1Caption: "Heavy industrial equipment on flatbed rig",
  svc3Photo2Caption: "Lowboy project transit via Dong Dang gate",
  svc4Tag: "Van Don / Cam Pha ⇄ Co To Route",
  svc4Eyebrow: "SERVICE 04 • VAN TAI CO TO MARINE",
  svc4HeadingHtml: "SEA VESSELS &amp; BARGES TO CO TO ARCHIPELAGO",
  svc4MidRibbon: "OWNED SELF-PROPELLED BARGES &amp; SYNCED PIER HANDLING",
  partnersTitleHtml: "STRATEGIC CLIENTS &amp; PARTNERS",
  thanksHeadingHtml: "APPRECIATION &amp; COMMITMENT",
  thanksPara1Suffix:
    "sincerely thanks our valued manufacturers, importers, exporters, and island infrastructure partners for placing your trust in our logistics ecosystem.",
  thanksPara2:
    "We remain committed to elevating service speed, advancing digital customs clearance, and maintaining dependable road-and-barge links for transparent, cost-effective supply chains.",
  thanksHotlineTitle: "24/7 Dispatch &amp; 15-Minute Quote Desk",
  backCoverTitleLight: "COMPANY",
  backCoverTitleBold: "PROFILE",
  backLabels: {
    hq: "Headquarters:",
    gates: "Border Gates:",
    companyPhone: "Company Phone:",
    hotline: "Hotline 24/7:",
    tax: "Tax ID (MST):",
    email: "Email:",
    website: "Website:",
  },
};

const LABELS_ZH: BrochureLabels = {
  htmlLang: "zh-CN",
  docTitlePrefix: "企业能力手册",
  coverYearPrefix: "企业能力手册",
  coverH1Solid: "COMPANY",
  coverH1Stroke: "PROFILE",
  coverMetaRight: "四大北部口岸 • 自营集装箱车队 • 姑苏海运驳船",
  runningHeaderBrand: "GT LOGISTICS",
  runningHeaderTitle: "企业能力手册 / PROFILE",
  tocTitle: "目录索引",
  tocSub: "TABLE OF CONTENTS",
  tocHeroCaption: "GT 物流总运营部 — 越南芒街国际口岸北仑二桥旁",
  tocEntries: [
    { label: "领导致辞与合作寄语", sub: "合作初心与全天候履约承诺", page: "03" },
    { label: "企业基本档案与网点", sub: "法人信息与口岸港口分布", page: "04" },
    { label: "企业营业执照与资质", sub: "广宁省计划与投资厅核准证照", page: "05" },
    { label: "一体化供应链生态体系", sub: "GT物流母公司 • 公路车队 • 姑苏海运", page: "06" },
    { label: "核心业务支柱与指标", sub: "四大战略口岸与陆海运力规模", page: "07" },
    { label: "发展愿景、使命与战略", sub: "四大战略发展支柱规划", page: "08" },
    { label: "企业核心价值观", sub: "六大标准化运营执行准则", page: "09" },
    { label: "为什么选择 GT 物流？", sub: "六大核心竞争优势解读", page: "10" },
    { label: "标准化作业与品控体系", sub: "四步闭环跨境物流服务流程", page: "11" },
    { label: "组织架构与专业团队", sub: "多部门协同作战管理体系", page: "12" },
    { label: "自有车辆与船舶装备", sub: "集装箱重卡、低平板与海运驳船", page: "13" },
    { label: "海关报关与四大口岸", sub: "芒街 • 友谊关 • 新清 • 峙马", page: "14" },
    { label: "中越跨境公路直达专运", sub: "自有车队口岸至工厂门到门直发", page: "15" },
    { label: "特种大件与过境运输", sub: "超限设备 • 电子封条转关 • 化工面料", page: "16" },
    { label: "姑苏群岛货轮与驳船专线", sub: "陆地港口直达姑苏全境各岛屿", page: "17" },
    { label: "核心合作伙伴与致谢", sub: "24家知名跨国制造企业信赖之选", page: "18" },
    { label: "24/7 业务调度联系方式", sub: "官方热线与企业官网二维码", page: "19" },
  ],
  openLetterTitle: "领导致辞",
  openLetterSub: "OPEN LETTER FROM LEADERSHIP",
  openLetterSalutation: "尊敬的各位合作伙伴与尊贵客户：",
  openLetterGreeting:
    "谨代表全体管理层及一线员工，<strong>__COMPANY__</strong> 向长期以来支持与信赖我司的各位客户与合作伙伴致以最诚挚的问候与感谢！",
  openLetterHighlightTail:
    "我们在芒街、友谊关、新清、峙马、海防港及姑苏岛航线 24/7 全天候驻守现场，全力守护您的每一批货物准时交付。",
  openLetterClosing:
    "衷心祝愿贵司商祺顺遂、基业长青，在每一条跨境经贸通途上再创辉煌！",
  openLetterSignOff: "此致\n敬礼！",
  openLetterRole: "执行董事 / 总经理",
  companyInfoTitleHtml: "企业基本档案",
  companyFields: {
    nameTitle: "企业法定全称与税号",
    tradeNameLabel: "企业简称：",
    taxLabel: "企业税号：",
    hqTitle: "总运营部与口岸现场网点",
    hqLabel: "芒街总部：",
    gatesLabel: "口岸驻点：",
    hotlineTitle: "24/7 业务热线与调度",
    companyPhoneLabel: "企业电话：",
    dispatchLabel: "24/7 调度热线：",
    portalTitle: "官方门户与电子邮箱",
    portsTitle: "海防港口与海岛办事处",
    haiPhongLabel: "海防港：",
    coToLabel: "姑苏岛：",
    repTitle: "法定代表人与协同架构",
    directorLabel: "总经理：",
    ecosystemLabel: "生态板块：",
    ecosystemValueHtml:
      "<strong>GT 公路集装箱车队</strong> 与 <strong>姑苏海运</strong>（海岛货轮与驳船）",
  },
  legalBadgeEyebrow: "合规企业认证",
  legalBadgeNote: "100% 正贸报关 • 全额增值税发票",
  dkkdTitle: "企业法定资质",
  dkkdSubPrefix: "企业营业执照登记证明",
  ecoTitle: "一体化闭合跨境物流生态",
  ecoHubCapsule: "中越陆海多式联运中枢",
  ecoLowerRibbon: "灵活调度 — 极速清关 — 100% 正规合规",
  ecoQuoteSub:
    "全面掌控从口岸关务单证审核到集装箱牵引车队及海岛工程驳船的每一环节点。",
  pillarsTitle: "核心现场履约保障能力",
  pillarsSubtitle: "三大硬核支柱筑牢 GT 物流全链路交付效率",
  pillarsBadge: "100% 自有车船运力",
  vmHeadingHtml: "战略愿景与<br/><span>企业使命</span>",
  vmStrategyTitle: "四大战略发展支柱",
  vmStrategies: [
    {
      title: "面向客户",
      desc: "降低 15–25% 综合物流成本，实现当天报关放行，合规提供增值税发票与 Form E 原产地证。",
    },
    {
      title: "面向员工",
      desc: "深耕 VNACCS 关务培训与长途安全驾驶规范，锻造 24/7 响应的专业现场团队。",
    },
    {
      title: "面向港航伙伴",
      desc: "紧密协同海防—广宁深水港码头、国际班轮船东及中越边境监管查验货场。",
    },
    {
      title: "面向海岛基建",
      desc: "稳健保障大宗工程建材、重型机械及民生物资持续直抵姑苏群岛各岛屿。",
    },
  ],
  coreValuesTitle: "企业核心价值观",
  coreValues: [
    {
      icon: "connect",
      title: "互联互通",
      desc: "无缝串联中越四大陆路口岸、海防国际深水港与姑苏群岛海运码头网络。",
    },
    {
      icon: "shield",
      title: "安全护航",
      desc: "全车船 24/7 GPS 实时监控、海关电子封条合规加封与 100% 货运责任险保障。",
    },
    {
      icon: "sliders",
      title: "精准优化",
      desc: "根据口岸排队态势智能分流芒街、友谊关、新清与峙马，轻松避开旺季拥堵。",
    },
    {
      icon: "chart",
      title: "高效通关",
      desc: "精准 HS 税则归类筹划与 ACFTA Form E 审证，助力客户享零关税并实现当天放行。",
    },
    {
      icon: "award",
      title: "诚信履约",
      desc: "坚持 100% 正贸海关申报与合规开票，全流程专人跟进直至安全卸货签收。",
    },
    {
      icon: "savings",
      title: "降本增效",
      desc: "自有牵引车与驳船运力零中间环节倒手，为合作企业节省 15–25% 运输成本。",
    },
  ],
  whyUsHeading: "为什么选择 GT 物流？",
  whyUsExtra: [
    {
      icon: "fileCheck",
      title: "100% 正贸合规与 Form E",
      desc: "单证档案严谨可溯、开具足额增值税发票，专业代办 Form E 享零关税政策红利。",
    },
    {
      icon: "radar",
      title: "GPS 全程监控与 24/7 值守",
      desc: "实时回传在途轨迹与定位，口岸及深水港口驻场团队全天候第一时间应急处置。",
    },
  ],
  qmHeadingHtml: "标准化质量管理与服务流程",
  qmSteps: [
    {
      num: "01",
      pos: "tl",
      title: "单证预审与 HS 归类",
      desc: "车辆抵口岸前全面核验商业发票、装箱单、Form E 减免条件及动植物检疫批件。",
    },
    {
      num: "02",
      pos: "tr",
      title: "VNACCS 申报与实地查验",
      desc: "高效提交电子报关单，统筹绿黄红通道及北仑二桥、谅山现场查验，当天放行。",
    },
    {
      num: "03",
      pos: "bl",
      title: "直派集卡或姑苏驳船",
      desc: "即时调派自有集装箱车队（20/40/45尺、低平板）或姑苏海运自航驳船直装发运。",
    },
    {
      num: "04",
      pos: "br",
      title: "门到门直达厂区与海岛",
      desc: "全程 24/7 GPS 监控陆海运输干线，准时完成工厂仓库或岛屿工地交接并开具合规票据。",
    },
  ],
  qmQuotePrimary: "以卓越服务品质 铸就长远信任",
  qmQuoteSecondary: "卓越品质铸就长久信赖",
  orgHeadingHtml: "企业组织架构与专业人才",
  orgDirectorTitle: "执行董事 / 总经理",
  orgDirectorSubTail: "统筹全生态协同运营",
  orgDepts: [
    { name: "报关与单证审核部", sub1: "VNACCS 电子申报与 Form E", sub2: "四大口岸现场理货" },
    { name: "GT 公路车队运营部", sub1: "24/7 跨境与内陆调度", sub2: "自有专职维保车间" },
    { name: "姑苏海运与驳船部", sub1: "海岛自航货轮船队", sub2: "港口泊位协同装卸" },
    { name: "商务拓展与客服部", sub1: "15分钟极速方案报价", sub2: "重点项目与 FBA 跟进" },
    { name: "财务与税务合规部", sub1: "正贸增值税合规开票", sub2: "结算审核与风控" },
  ],
  orgStats: [
    { num: "60+", desc: "专业关务、驾驶及船员团队" },
    { num: "24/7", desc: "四大口岸与海防港全天候值守" },
    { num: "15’", desc: "极速报价与单证预审响应" },
  ],
  orgBannerTitle: "汇聚 60 余名关务专家、资深集卡驾驶员与持证船员团队：",
  orgBannerBullet1:
    "口岸关务与单证板块：资深报关员常驻北仑二桥、友谊关、新清、峙马及海防港，24/7 快速处理 VNACCS 申报、Form E 审核及查验配合。",
  orgBannerBullet2:
    "现场运输与海运板块：经验丰富的中越长途重卡驾驶队与专注姑苏群岛航线的资深船长水手协同保障安全准点。",
  orgBannerClosing:
    "秉持<strong>“互联互通 – 安全护航 – 精准优化 – 高效通关 – 诚信履约 – 降本增效”</strong>精神，GT 物流全力应对一切现场挑战。",
  eqTitleHtml: "自有核心装备与海陆运输力量",
  eqDescHtml:
    "GT 物流直接运营现代化<strong>集装箱牵引车队</strong>（中国重汽 SITRAK、乘龙、日野 — 适配 20/40/45尺、平板、低平板及高栏车）、大件超限专车与<strong>姑苏自航工程驳船</strong>，全面打通跨境陆运与海岛基建交付。",
  eqRings: [
    { icon: "truck", label: "全规格 20/40/45尺牵引车" },
    { icon: "compass", label: "重型平板与低平板专车" },
    { icon: "wheel", label: "自有直管核心驾驶员" },
    { icon: "ship", label: "姑苏货轮与工程驳船" },
    { icon: "radar", label: "24/7 GPS 实时监控" },
  ],
  eqCaptions: [
    "口岸正贸电子报关现场受理窗口",
    "GT 物流中越跨境重卡驾驶员团队",
    "自有集装箱牵引车队 24/7 待命发运",
    "海运船舶装运工程机械直发海岛",
    "特种超限成套设备中越跨境直运",
    "工业大型机械平板半挂专项运输",
    "专运海岛建设大宗建材货轮驶向姑苏",
  ],
  svc1Eyebrow: "核心业务 01 • 口岸通关王牌",
  svc1HeadingHtml: "正贸海关报关与四大战略口岸",
  svc1GatesTitle: "四大重点口岸 24/7 现场服务网络",
  svc1GatesRegion: "广宁省 • 谅山省",
  svc2Eyebrow: "核心业务 02 • GT 公路集装箱车队",
  svc2HeadingHtml: "中越跨境公路直运<br/>自营现代化集装箱牵引车队",
  svc2Specs: [
    { val: "自有车队", lbl: "多种吨位集装箱牵引车" },
    { val: "20–45ft", lbl: "平板、低平板、高栏与冷链" },
    { val: "15–25%", lbl: "显著节省综合运营运费" },
    { val: "24/7", lbl: "GPS 追踪与 100% 货运险" },
  ],
  svc2FooterRoute: "• 每日固定往返干线：<strong>芒街 – 谅山 – 海防港 – 河内 – 越南全国</strong>",
  svc2FooterWorkshop: "自有专属维修保养车间",
  svc3Eyebrow: "核心业务 03 • 疑难货物专家",
  svc3HeadingHtml: "特种大件、监管过境与重点品类",
  svc3Photo1Caption: "重型工业超限设备平板挂车专运",
  svc3Photo2Caption: "同登口岸低平板项目工程设备直运",
  svc4Tag: "云屯 / 锦普港 ⇄ 姑苏群岛航线",
  svc4Eyebrow: "核心业务 04 • 姑苏海运专营",
  svc4HeadingHtml: "姑苏群岛全境货轮与驳船海运专线",
  svc4MidRibbon: "自主掌握自航船期与两岸码头标准化装卸作业",
  partnersTitleHtml: "代表性战略合作伙伴与客户",
  thanksHeadingHtml: "诚挚致谢与长远承诺",
  thanksPara1Suffix:
    "谨向长期给予我们充分信赖与鼎力支持的制造企业、外贸进出口伙伴及海岛工程建设单位致以最衷心的感谢！",
  thanksPara2:
    "我们将持续精进服务品质，加快数字化无纸通关与智能化陆海联运调度升级，为您打造安全高效、透明可控的跨境供应链护航体系。",
  thanksHotlineTitle: "24/7 全球调度与 15 分钟极速报价热线",
  backCoverTitleLight: "COMPANY",
  backCoverTitleBold: "PROFILE",
  backLabels: {
    hq: "总运营部：",
    gates: "口岸驻点：",
    companyPhone: "企业电话：",
    hotline: "24/7 热线：",
    tax: "企业税号：",
    email: "电子邮箱：",
    website: "官方网站：",
  },
};

export function getBrochureLabels(locale: BrochureLocale): BrochureLabels {
  if (locale === "en") return LABELS_EN;
  if (locale === "zh") return LABELS_ZH;
  return LABELS_VI;
}
