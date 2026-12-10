export type Locale = "vi" | "en" | "zh";

export interface LocalizedText {
  vi: string;
  en: string;
  zh: string;
}

export function tLoc(text: LocalizedText | string | undefined, locale: Locale): string {
  if (!text) return "";
  if (typeof text === "string") return text;
  return text[locale] || text.vi || text.en || text.zh || "";
}

const PARTNER_CATEGORY_MAP: Record<string, LocalizedText> = {
  "Chiếu Sáng & Thiết Bị Điện": {
    vi: "Chiếu Sáng & Thiết Bị Điện",
    en: "Lighting & Electrical Equipment",
    zh: "照明与电气设备",
  },
  "Sản Xuất & Gia Công": {
    vi: "Sản Xuất & Gia Công",
    en: "Manufacturing & Processing",
    zh: "制造与精密加工",
  },
  "Cơ Khí Chính Xác CNC": {
    vi: "Cơ Khí Chính Xác CNC",
    en: "Precision CNC Engineering",
    zh: "精密数控机械制造",
  },
  "Năng Lượng & Công Nghệ Xanh": {
    vi: "Năng Lượng & Công Nghệ Xanh",
    en: "Clean Energy & Green Tech",
    zh: "新能源与绿色科技",
  },
  "Điện Tử & Tự Động Hóa": {
    vi: "Điện Tử & Tự Động Hóa",
    en: "Electronics & Automation",
    zh: "电子电器与工业自动化",
  },
  "Linh Kiện & Bo Mạch Điện Tử": {
    vi: "Linh Kiện & Bo Mạch Điện Tử",
    en: "Electronics & PCB Components",
    zh: "电子元器件与印制电路板",
  },
  "Thiết Bị & Vật Tư Công Nghiệp": {
    vi: "Thiết Bị & Vật Tư Công Nghiệp",
    en: "Industrial Supplies & Hardware",
    zh: "工业设备与生产耗材",
  },
  "Thiết Bị Thông Minh Toàn Cầu": {
    vi: "Thiết Bị Thông Minh Toàn Cầu",
    en: "Global Smart Devices",
    zh: "全球智能终端设备",
  },
  "Công Nghệ & Điện Tử Tiêu Dùng": {
    vi: "Công Nghệ & Điện Tử Tiêu Dùng",
    en: "Consumer Tech & Electronics",
    zh: "智能科技与消费电子",
  },
  "Tập Đoàn Điện Tử & Công Nghệ": {
    vi: "Tập Đoàn Điện Tử & Công Nghệ",
    en: "Global Electronics Group",
    zh: "全球知名电子科技集团",
  },
  "Nguyên Liệu & Công Nghiệp Nhẹ": {
    vi: "Nguyên Liệu & Công Nghiệp Nhẹ",
    en: "Industrial Materials & Light Industry",
    zh: "工业原材料与轻工制造",
  },
  "Thương Mại & Xuất Nhập Khẩu": {
    vi: "Thương Mại & Xuất Nhập Khẩu",
    en: "International Trade & Import/Export",
    zh: "国际商贸与进出口",
  },
  "Linh Kiện & Cáp Kết Nối Chính Xác": {
    vi: "Linh Kiện & Cáp Kết Nối Chính Xác",
    en: "Precision Interconnects & Components",
    zh: "精密电子连接与线缆组件",
  },
  "Âm Thanh & Vi Điện Tử": {
    vi: "Âm Thanh & Vi Điện Tử",
    en: "Acoustics & Microelectronics",
    zh: "精密声学与微电子器件",
  },
  "Tập Đoàn Máy Móc & Thương Mại": {
    vi: "Tập Đoàn Máy Móc & Thương Mại",
    en: "Machinery & Industrial Commerce Group",
    zh: "机械设备与大型商贸集团",
  },
  "Thiết Bị Di Động Thông Minh": {
    vi: "Thiết Bị Di Động Thông Minh",
    en: "Smart Mobile Devices",
    zh: "智能手机与智能终端",
  },
  "Hạ Tầng Viễn Thông & ICT": {
    vi: "Hạ Tầng Viễn Thông & ICT",
    en: "ICT Infrastructure & Telecom",
    zh: "信息通信与 ICT 基础设施",
  },
  "Thời Trang Thể Thao Quốc Tế": {
    vi: "Thời Trang Thể Thao Quốc Tế",
    en: "International Sportswear",
    zh: "国际运动鞋服品牌",
  },
  "Thương Hiệu Thể Thao Toàn Cầu": {
    vi: "Thương Hiệu Thể Thao Toàn Cầu",
    en: "Global Athletic Footwear & Apparel",
    zh: "全球体育用品领军品牌",
  },
  "Giày Dép & May Mặc Xuất Khẩu": {
    vi: "Giày Dép & May Mặc Xuất Khẩu",
    en: "Footwear & Apparel Manufacturing",
    zh: "鞋履与服装出口制造",
  },
  "Điều Khiển Thông Minh & Bo Mạch": {
    vi: "Điều Khiển Thông Minh & Bo Mạch",
    en: "Intelligent Controllers & PCBA",
    zh: "智能控制器与精密主板",
  },
  "Thiết Bị Gia Dụng & Vật Tư": {
    vi: "Thiết Bị Gia Dụng & Vật Tư",
    en: "Home Appliances & Components",
    zh: "智能家居卫浴与五金配件",
  },
  "Tập Đoàn Dệt Sợi & Vải May Mặc": {
    vi: "Tập Đoàn Dệt Sợi & Vải May Mặc",
    en: "Textile & Garment Fabrics Group",
    zh: "大型纺织纱线与面料集团",
  },
  "Sản xuất công nghiệp": {
    vi: "Sản xuất công nghiệp",
    en: "Industrial Manufacturing",
    zh: "工业制造",
  },
  "Đối tác doanh nghiệp": {
    vi: "Đối tác doanh nghiệp",
    en: "Enterprise Partner",
    zh: "企业战略客户",
  },
};

export function localizePartnerCategory(category: string | undefined, locale: Locale): string {
  const raw = (category || "").trim();
  if (!raw) return "";
  const matched = PARTNER_CATEGORY_MAP[raw];
  if (matched) return tLoc(matched, locale);
  if (locale !== "vi" && /[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i.test(raw)) {
    return locale === "zh" ? "战略制造合作伙伴" : "Enterprise Manufacturing Partner";
  }
  return raw;
}

export const COMPANY_INFO = {
  companyName: {
    vi: "CÔNG TY TNHH LOGISTICS GT",
    en: "GT LOGISTICS CO., LTD",
    zh: "GT 物流有限责任公司",
  },
  shortName: "GT LOGISTICS",
  slogan: {
    vi: "Đồng hành tin cậy, phát triển bền vững",
    en: "Reliable Partner, Sustainable Growth",
    zh: "值得信赖的伙伴，可持续发展",
  },
  taxCode: "5701750095",
  legalRep: "Lê Thanh Tâm",
  legalRepLoc: {
    vi: "Lê Thanh Tâm",
    en: "Le Thanh Tam",
    zh: "黎清心",
  } as LocalizedText,
  hotline: "0904.382.777",
  hotlineTel: "0904382777",
  zaloUrl: "https://zalo.me/0904382777",
  email: "contact@logisticsgt.vn",
  workingHours: {
    vi: "Thứ Hai – Chủ Nhật: 07:30 – 18:30 (Trực hiện trường cửa khẩu 24/7)",
    en: "Mon – Sun: 07:30 – 18:30 (24/7 Border Gate Dispatch)",
    zh: "周一至周日 07:30 – 18:30（口岸现场团队 24/7 全天候值守）",
  },
  headquarters: {
    vi: "Căn ĐLTC 39-41, KĐT Vinhomes Golden Avenue, Cửa khẩu Bắc Luân 2, Phường Hải Hòa, TP. Móng Cái, Tỉnh Quảng Ninh",
    en: "Unit DLTC 39-41, Vinhomes Golden Avenue, Bac Luan 2 Border Gate, Hai Hoa Ward, Mong Cai City, Quang Ninh",
    zh: "越南广宁省芒街市海和坊北仑二桥口岸 Vinhomes Golden Avenue 商业区 DLTC 39-41 号",
  },
};

export interface BorderGate {
  id: string;
  code: string;
  shortName?: LocalizedText;
  province: LocalizedText;
  name: LocalizedText;
  corridor: LocalizedText;
  clearanceTime: LocalizedText;
  cargoFocus: LocalizedText;
  summary: LocalizedText;
  highwayLink: LocalizedText;
}

export const BORDER_GATES: BorderGate[] = [
  {
    id: "mong-cai",
    code: "MC-BL2",
    shortName: { vi: "Móng Cái", en: "Mong Cai", zh: "芒街" },
    province: { vi: "Quảng Ninh", en: "Quang Ninh", zh: "广宁省" },
    name: {
      vi: "Cửa khẩu Quốc tế Móng Cái (Bắc Luân 2 & Ka Long)",
      en: "Mong Cai International Gate (Bac Luan 2 & Ka Long)",
      zh: "芒街国际口岸（北仑二桥及卡隆）",
    },
    corridor: {
      vi: "Móng Cái ⇄ Đông Hưng (Quảng Tây)",
      en: "Mong Cai ⇄ Dongxing (Guangxi)",
      zh: "芒街 ⇄ 中国东兴（广西）",
    },
    clearanceTime: {
      vi: "Giải phóng xe trong ngày",
      en: "Same-day vehicle release",
      zh: "当天查验当日放行",
    },
    cargoFocus: {
      vi: "Linh kiện điện tử, hàng tiêu dùng, nông thủy sản, hàng container chính ngạch",
      en: "Electronics, consumer goods, agricultural & seafood, official container freight",
      zh: "电子元器件、日用百货、农水产品及正贸集装箱货物",
    },
    summary: {
      vi: "Trụ sở điều hành Logistics GT đặt trực tiếp tại Vinhomes Golden Avenue ngay lối vào Bắc Luân 2, kết nối trực tiếp cao tốc Vân Đồn – Móng Cái – Hải Phòng – Hà Nội.",
      en: "GT Logistics headquarters sits directly at Vinhomes Golden Avenue outside Bac Luan 2 Gate, linked straight to the Van Don – Mong Cai – Hai Phong – Hanoi expressway.",
      zh: "GT 物流总部直驻北仑二桥口岸旁 Vinhomes Golden Avenue，无缝连接云屯—芒街—海防—河内高速通道。",
    },
    highwayLink: {
      vi: "Cao tốc Vân Đồn – Móng Cái (3h về Hà Nội / Hải Phòng)",
      en: "Van Don – Mong Cai Expressway (3h to Hanoi / Hai Phong)",
      zh: "云屯—芒街高速公路（3小时直抵河内/海防港）",
    },
  },
  {
    id: "huu-nghi",
    code: "LS-HN",
    shortName: { vi: "Hữu Nghị", en: "Huu Nghi", zh: "友谊关" },
    province: { vi: "Lạng Sơn", en: "Lang Son", zh: "谅山省" },
    name: {
      vi: "Cửa khẩu Quốc tế Hữu Nghị",
      en: "Huu Nghi International Border Gate",
      zh: "友谊关国际口岸",
    },
    corridor: {
      vi: "Hữu Nghị ⇄ Hữu Nghị Quan (Bằng Tường)",
      en: "Huu Nghi ⇄ Youyiguan (Pingxiang)",
      zh: "友谊关 ⇄ 中国凭祥友谊关",
    },
    clearanceTime: {
      vi: "Luồng thông quan liên tục 24/7",
      en: "Continuous 24/7 border clearance",
      zh: "24/7 连续通关流转",
    },
    cargoFocus: {
      vi: "Máy móc công nghiệp, dây chuyền sản xuất, linh kiện công nghệ cao, hàng quá cảnh ASEAN",
      en: "Industrial machinery, production lines, high-tech components, ASEAN bonded transit",
      zh: "工业设备、整套生产线、高新技术零配件及东盟保税过境货物",
    },
    summary: {
      vi: "Tuyến huyết mạch đường bộ quan trọng bậc nhất cho hàng điện tử, thiết bị nhà máy và hàng quá cảnh kẹp chì điện tử xuyên biên giới Trung Quốc – Việt Nam – Lào – Campuchia.",
      en: "Primary overland freight artery for electronics, industrial machinery, and electronically sealed bonded transit across China, Vietnam, Laos, and Cambodia.",
      zh: "中越最核心陆路货运主干道，承接高价值电子器件、大型工业设备及中越老柬泰电子封条保税过境业务。",
    },
    highwayLink: {
      vi: "Quốc lộ 1A & Cao tốc Bắc Giang – Lạng Sơn",
      en: "National Highway 1A & Bac Giang – Lang Son Expressway",
      zh: "1A国道及北江—谅山高速公路",
    },
  },
  {
    id: "tan-thanh",
    code: "LS-TT",
    shortName: { vi: "Tân Thanh", en: "Tan Thanh", zh: "新清" },
    province: { vi: "Lạng Sơn", en: "Lang Son", zh: "谅山省" },
    name: {
      vi: "Cửa khẩu Tân Thanh",
      en: "Tan Thanh Border Gate",
      zh: "新清口岸",
    },
    corridor: {
      vi: "Tân Thanh ⇄ Pò Chài (Quảng Tây)",
      en: "Tan Thanh ⇄ Puzhai (Guangxi)",
      zh: "新清 ⇄ 中国浦寨",
    },
    clearanceTime: {
      vi: "Ưu tiên luồng xanh kiểm dịch nông sản",
      en: "Priority quarantine lane for fresh produce",
      zh: "农产品生鲜检疫绿色优先通道",
    },
    cargoFocus: {
      vi: "Hoa quả tươi sống, nông sản xuất khẩu, hàng tiêu dùng và container lạnh",
      en: "Fresh fruit, export agricultural produce, consumer cargo, and reefer containers",
      zh: "新鲜水果、出口农产品、日用消费品及冷链集装箱",
    },
    summary: {
      vi: "Trung tâm thông quan hàng nông sản, trái cây tươi và hàng tiêu dùng với quy trình kiểm dịch thực vật, lấy mẫu và giải phóng phương tiện lạnh nhanh gọn.",
      en: "Dedicated agricultural and fresh-fruit clearance hub featuring streamlined phytosanitary inspection and fast cold-chain truck turnaround.",
      zh: "大型农产品及生鲜果蔬集散通关口岸，提供高效动植物检疫衔接与冷链车辆快速周转。",
    },
    highwayLink: {
      vi: "Kết nối trực tiếp trục container lạnh Bắc – Nam",
      en: "Direct North–South refrigerated container corridor",
      zh: "直连越南南北冷链干线通道",
    },
  },
  {
    id: "chi-ma",
    code: "LS-CM",
    shortName: { vi: "Chi Ma", en: "Chi Ma", zh: "峙马" },
    province: { vi: "Lạng Sơn", en: "Lang Son", zh: "谅山省" },
    name: {
      vi: "Cửa khẩu Chi Ma",
      en: "Chi Ma Border Gate",
      zh: "峙马口岸",
    },
    corridor: {
      vi: "Chi Ma ⇄ Ái Điểm (Ninh Minh)",
      en: "Chi Ma ⇄ Aidian (Ningming)",
      zh: "峙马 ⇄ 中国爱店",
    },
    clearanceTime: {
      vi: "Thông thoáng, tối ưu chi phí lưu bãi",
      en: "Low congestion, minimal yard detention",
      zh: "通关顺畅，显著压降滞港滞车成本",
    },
    cargoFocus: {
      vi: "Nguyên phụ liệu dệt may (hàng vải cuộn), hàng bách hóa và thương mại biên giới",
      en: "Garment textiles & fabric rolls, general merchandise, and border trade",
      zh: "纺织服装面料原辅料、综合百货及边贸进出口货物",
    },
    summary: {
      vi: "Giải pháp thông quan tối ưu chi phí và thời gian cho hàng vải, nguyên phụ liệu may mặc cần kiểm định Formaldehyt và các lô hàng bách hóa tổng hợp.",
      en: "Cost- and time-optimized customs route for bulk textile rolls requiring Formaldehyde compliance testing and general cargo shipments.",
      zh: "针对纺织面料（含甲醛快速抽检出证）及综合百货的高性价比分流清关枢纽。",
    },
    highwayLink: {
      vi: "Huyện Lộc Bình, Lạng Sơn – phân luồng tránh ùn tắc",
      en: "Loc Binh, Lang Son – peak-season congestion bypass",
      zh: "谅山省禄平县——高峰期智能分流避堵口岸",
    },
  },
];

export interface ServiceDetail {
  slug: string;
  anchor: string;
  quoteKey: string;
  iconName: "FileCheck" | "Truck" | "ShieldCheck" | "Ship";
  title: LocalizedText;
  shortTitle: LocalizedText;
  shortDesc: LocalizedText;
  lead: LocalizedText;
  image: string;
  gallery?: Array<{
    src: string;
    caption: LocalizedText;
  }>;
  imageCaption: LocalizedText;
  imageAspect: "portrait" | "landscape";
  capabilities: Array<{
    title: LocalizedText;
    desc: LocalizedText;
  }>;
  highlights: LocalizedText[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "khai-bao-hai-quan-thong-quan",
    anchor: "khai-bao-hai-quan-thong-quan",
    quoteKey: "khai-bao-hai-quan",
    iconName: "FileCheck",
    title: {
      vi: "Khai Báo Hải Quan & Thông Quan Cửa Khẩu",
      en: "Customs Brokerage & Northern Border Clearance",
      zh: "北部口岸正规报关与极速清关服务",
    },
    shortTitle: {
      vi: "Khai Báo Hải Quan",
      en: "Customs Brokerage",
      zh: "报关清关",
    },
    shortDesc: {
      vi: "Đại lý hải quan điện tử chính ngạch trực tiếp tại Móng Cái, Hữu Nghị, Tân Thanh và Chi Ma.",
      en: "Official electronic customs brokerage at Mong Cai, Huu Nghi, Tan Thanh, and Chi Ma.",
      zh: "在芒街、友谊关、新清、峙马口岸提供正贸电子报关与原产地证代办。",
    },
    lead: {
      vi: "Đội ngũ nhân sự hiện trường thường trực 24/7 tại Móng Cái (Bắc Luân 2 & Ka Long) và Lạng Sơn (Hữu Nghị, Tân Thanh, Chi Ma), trực tiếp xử lý tờ khai VNACCS/VCIS, kiểm hóa tại bãi và chuẩn hóa hồ sơ C/O Form E.",
      en: "Permanent 24/7 customs specialists stationed at Mong Cai (Bac Luan 2 & Ka Long) and Lang Son (Huu Nghi, Tan Thanh, Chi Ma), managing VNACCS/VCIS declarations, physical inspections, and C/O Form E compliance.",
      zh: "专业单证与现场查验团队 24/7 常驻芒街及谅山四大口岸，统筹 VNACCS 电子申报、现场理货查验与 Form E 原产地证合规办理。",
    },
    image: "/images/services/customs-1.webp",
    gallery: [
      {
        src: "/images/services/customs-1.webp",
        caption: {
          vi: "Quầy làm thủ tục khai báo hải quan điện tử chính ngạch tại khu vực cửa khẩu",
          en: "Electronic customs declaration & documentation desk at the border gate",
          zh: "口岸现场电子海关报关与单证受理窗口",
        },
      },
      {
        src: "/images/services/customs-2.webp",
        caption: {
          vi: "Chuyên viên GT Logistics tiếp nhận chứng từ và đối chiếu mã HS trực tiếp",
          en: "GT Logistics customs specialist reviewing original dossiers & HS codes",
          zh: "GT 物流关务专员现场审核正本单据与税则归类",
        },
      },
      {
        src: "/images/services/customs-3.webp",
        caption: {
          vi: "Không gian xử lý tờ khai VNACCS/VCIS và cấp C/O Form E nhanh trong ngày",
          en: "VNACCS/VCIS clearance counter delivering same-day document release",
          zh: "VNACCS 报关系统及 Form E 原产地证当天受理放行大厅",
        },
      },
    ],
    imageCaption: {
      vi: "Thủ tục khai báo hải quan chính ngạch trực tiếp tại sảnh tiếp nhận cửa khẩu",
      en: "Official electronic customs declaration directly at border clearance hall",
      zh: "口岸报关大厅现场直办正贸海关通关手续",
    },
    imageAspect: "landscape",
    capabilities: [
      {
        title: {
          vi: "Khai báo điện tử VNACCS/VCIS",
          en: "VNACCS/VCIS Electronic Filing",
          zh: "VNACCS/VCIS 电子申报",
        },
        desc: {
          vi: "Truyền tờ khai nhanh chóng, tiếp nhận luồng Xanh, Vàng, Đỏ và phối hợp kiểm hóa thực tế ngay trong ngày.",
          en: "Rapid declaration filing across Green, Yellow, and Red channels with same-day physical inspection coordination.",
          zh: "快速完成绿、黄、红通道申报，当天协同海关实地查验放行。",
        },
      },
      {
        title: {
          vi: "C/O Form E (ACFTA) & mã HS Code",
          en: "C/O Form E & HS Classification",
          zh: "Form E 原产地证与税则归类",
        },
        desc: {
          vi: "Rà soát Commercial Invoice, Packing List, tra cứu mã HS tối ưu biểu thuế và thẩm định Form E hưởng thuế 0%.",
          en: "Audit Invoice and Packing List, verify HS codes, and authenticate ACFTA Form E for 0% preferential duty.",
          zh: "审核发票装箱单、精准 HS 归类筹划及 Form E 合规核验以享受优惠税率。",
        },
      },
      {
        title: {
          vi: "Đa dạng loại hình xuất nhập khẩu",
          en: "All Customs Trade Regimes",
          zh: "全贸易监管方式覆盖",
        },
        desc: {
          vi: "Nhập kinh doanh (A11), sản xuất xuất khẩu (E31), gia công (E21), tạm nhập tái xuất (G11/G21) và đầu tư miễn thuế.",
          en: "Commercial import (A11), export manufacturing (E31), processing (E21), temporary import/re-export, and duty-free assets.",
          zh: "一般贸易正贸进口（A11）、进料加工（E31）、来料加工（E21）、暂进再出及免税设备。",
        },
      },
      {
        title: {
          vi: "Kiểm dịch & kiểm tra chuyên ngành",
          en: "Quarantine & Specialized Testing",
          zh: "动植物检疫与专业质检",
        },
        desc: {
          vi: "Đăng ký kiểm dịch thực vật, động vật, an toàn thực phẩm, công bố hợp quy và kiểm định dệt may.",
          en: "Phytosanitary, veterinary quarantine, food safety registration, conformity certificates, and textile inspection.",
          zh: "代办动植物检疫、食品安全检测、合规认证与纺织品抽检出证。",
        },
      },
    ],
    highlights: [
      {
        vi: "100% hóa đơn GTGT và chứng từ chính ngạch",
        en: "100% official VAT invoices and legal customs dossiers",
        zh: "100% 正规增值税发票与合规海关档案",
      },
      {
        vi: "Văn phòng tại Bắc Luân 2 rút ngắn thời gian tiếp nhận hồ sơ",
        en: "Office right at Bac Luan 2 cuts paperwork turnaround",
        zh: "北仑二桥口岸直驻办公室大幅缩减审单时间",
      },
    ],
  },
  {
    slug: "van-tai-duong-bo-viet-trung",
    anchor: "van-tai-duong-bo-viet-trung",
    quoteKey: "van-tai-duong-bo",
    iconName: "Truck",
    title: {
      vi: "Vận Tải Đường Bộ Việt – Trung (Đội 50 Xe Container)",
      en: "Vietnam – China Road Freight (50 Container Fleet)",
      zh: "中越跨境公路运输（50辆自营集装箱车队）",
    },
    shortTitle: {
      vi: "Vận Tải Đường Bộ",
      en: "Cross-Border Trucking",
      zh: "跨境公路运输",
    },
    shortDesc: {
      vi: "Sở hữu trực tiếp đội 50 đầu kéo container GT Logistics, giao thẳng Door-to-Door không qua trung gian.",
      en: "Direct ownership of 50 container tractors by GT Logistics for Door-to-Door transit.",
      zh: "GT 物流自有 50 辆集装箱牵引车，门到门直达交付。",
    },
    lead: {
      vi: "GT Logistics trực tiếp sở hữu và điều phối 50 đầu kéo container hoạt động liên tục trên trục cửa khẩu phía Bắc – Hải Phòng – Hà Nội – toàn quốc.",
      en: "GT Logistics directly owns and dispatches 50 modern container tractors across Northern border gates, Hai Phong port, Hanoi, and industrial hubs nationwide.",
      zh: "GT 物流直接掌控并调度 50 辆现代化集装箱牵引车，高频往返北部口岸、海防港与全国工业园区。",
    },
    image: "/images/about/fleet_horizontal.jpg",
    imageCaption: {
      vi: "Đội xe đầu kéo container chính chủ GT Logistics trực chiến điều phối liên vận Việt – Trung",
      en: "GT Logistics owned container tractor fleet staged for cross-border dispatch",
      zh: "GT 物流自有集装箱牵引车队随时待命中越跨境发运",
    },
    imageAspect: "landscape",
    capabilities: [
      {
        title: {
          vi: "50 đầu kéo chuyên dụng chính chủ",
          en: "50 Directly Owned Tractor Units",
          zh: "50 辆自营大功率牵引车",
        },
        desc: {
          vi: "Đáp ứng đủ vỏ container 20ft, 40ft, 45ft, moóc sàn, moóc lùn và moóc rào cho mọi quy cách hàng hóa.",
          en: "Equipped with 20ft, 40ft, and 45ft boxes alongside flatbeds, lowboys, and stake trailers.",
          zh: "配备 20/40/45尺集装箱底盘、平板车、低平板及高栏半挂车。",
        },
      },
      {
        title: {
          vi: "Giao thẳng Door-to-Door từ cửa khẩu",
          en: "Direct Gate-to-Factory Delivery",
          zh: "口岸至工厂门到门直发",
        },
        desc: {
          vi: "Nhận hàng ngay tại bãi Móng Cái, Lạng Sơn và kéo thẳng về nhà máy khách hàng, loại bỏ sang tải trung gian.",
          en: "Cargo leaves Mong Cai or Lang Son border yards straight for client factories with zero double handling.",
          zh: "口岸清关放行后即刻直发客户工厂仓库，免除二次倒箱。",
        },
      },
      {
        title: {
          vi: "Bình ổn giá cước mùa cao điểm",
          en: "Peak-Season Rate Stability",
          zh: "旺季运价高度平稳",
        },
        desc: {
          vi: "Không qua môi giới trung gian, triệt tiêu phí lưu ca xe và lưu bãi phát sinh, tối ưu 15–25% chi phí vận hành.",
          en: "Direct fleet ownership eliminates broker markups, yard detention, and idle wait charges.",
          zh: "自有运力不倒手，杜绝额外压夜费与堆存费，降低综合成本 15–25%。",
        },
      },
      {
        title: {
          vi: "Giám sát hành trình GPS 24/7",
          en: "24/7 Real-Time GPS & Cargo Cover",
          zh: "24/7 GPS 实时轨迹监控",
        },
        desc: {
          vi: "Theo dõi lộ trình, tốc độ thời gian thực và cam kết bảo hiểm 100% trách nhiệm hàng hóa trên toàn tuyến.",
          en: "Continuous telemetry tracking paired with 100% cargo liability coverage across every mile.",
          zh: "全天候追踪车辆轨迹与时效，配备 100% 货物运输责任险。",
        },
      },
    ],
    highlights: [
      {
        vi: "Lịch xe chạy hằng ngày nối Móng Cái – Hải Phòng – Hà Nội",
        en: "Daily scheduled runs connecting Mong Cai – Hai Phong – Hanoi",
        zh: "每日固定班次串联芒街—海防港—河内走廊",
      },
      {
        vi: "Xưởng bảo dưỡng đội xe riêng đảm bảo sẵn sàng vận hành",
        en: "In-house maintenance depot keeping fleet readiness high",
        zh: "自有维修维保车间保障车队全天候出勤率",
      },
    ],
  },
  {
    slug: "van-chuyen-hang-dac-thu",
    anchor: "van-chuyen-hang-dac-thu",
    quoteKey: "hang-dac-thu",
    iconName: "ShieldCheck",
    title: {
      vi: "Vận Chuyển & Thông Quan Hàng Hóa Đặc Thù",
      en: "Specialized, OOG & Bonded Transit Cargo",
      zh: "特种货物、大件设备与过境货物运输",
    },
    shortTitle: {
      vi: "Hàng Hóa Đặc Thù",
      en: "Specialized Cargo",
      zh: "特种与过境货物",
    },
    shortDesc: {
      vi: "Chuyên gia xử lý hàng quá khổ quá tải, hàng quá cảnh kẹp chì, hóa chất và kiểm định vải may mặc.",
      en: "Technical specialists for OOG project cargo, bonded transit seals, chemicals, and fabric inspections.",
      zh: "精通超限大件设备、海关监管过境、危化品审批及服装面料快速检测。",
    },
    lead: {
      vi: "Sở hữu năng lực thực chiến cho những mặt hàng có yêu cầu kỹ thuật và pháp lý khắt khe tại cửa khẩu phía Bắc và cụm cảng nước sâu Hải Phòng – Quảng Ninh.",
      en: "Proven operational expertise in tightly regulated, high-complexity shipments across Northern land borders and Hai Phong – Quang Ninh deep-water terminals.",
      zh: "具备北部陆路口岸及海防—广宁深水港高难度、严监管特种货物的实战处理能力。",
    },
    image: "/images/services/oog-1.webp",
    gallery: [
      {
        src: "/images/services/oog-1.webp",
        caption: {
          vi: "Vận chuyển máy móc và kiện thiết bị công nghiệp quá khổ bằng moóc chuyên dụng",
          en: "Oversized industrial equipment and machinery hauled on heavy flatbed trailer",
          zh: "特种大型平板半挂车承运超限工业成套机械设备",
        },
      },
      {
        src: "/images/services/oog-2.webp",
        caption: {
          vi: "Điều vận hàng máy móc dây chuyền siêu trường siêu trọng ban đêm tại Lạng Sơn",
          en: "Nighttime heavy machinery haulage along Lang Son border corridor",
          zh: "谅山边境夜间重型机械生产线设备直运现场",
        },
      },
      {
        src: "/images/services/oog-3.webp",
        caption: {
          vi: "Kiện hàng thiết bị quá khổ phủ bạt niêm phong an toàn từ cửa khẩu về nhà máy",
          en: "Wrapped & lashed out-of-gauge plant machinery leaving factory bay",
          zh: "严密捆扎防雨封装的超限大型工业部件出厂发运",
        },
      },
      {
        src: "/images/services/oog-4.webp",
        caption: {
          vi: "Moóc lùn chuyên chở cấu kiện công trình quá khổ qua Quốc lộ 1A Đồng Đăng",
          en: "Specialized lowboy trailer hauling oversized components via Dong Dang, Lang Son",
          zh: "同登口岸低平板半挂专车承运超宽超高结构件",
        },
      },
      {
        src: "/images/services/oog-5.webp",
        caption: {
          vi: "Bàn giao trọn gói lô hàng quá khổ quá tải đúng tiến độ tại cửa ngõ biên giới",
          en: "On-schedule milestone delivery of heavy oversized project cargo at border gate",
          zh: "大件超限项目货物准点抵达口岸交接现场",
        },
      },
    ],
    imageCaption: {
      vi: "Vận chuyển thiết bị và kiện hàng quá khổ quá tải bằng moóc lùn & moóc sàn chuyên dụng",
      en: "Oversized & project cargo transported safely on specialized lowboy and flatbed rigs",
      zh: "低平板及重型平板半挂专车安全承运中越超限大件设备",
    },
    imageAspect: "landscape",
    capabilities: [
      {
        title: {
          vi: "Hàng quá khổ, quá tải (OOG / Dự án)",
          en: "Oversized & Overweight Project Cargo",
          zh: "超限大件工程设备 (OOG)",
        },
        desc: {
          vi: "Vận chuyển dây chuyền máy móc, thiết bị công trình, kết cấu thép bằng moóc lùn, moóc rút kèm giấy phép lưu hành đặc biệt.",
          en: "Transport industrial machinery, plant lines, and steel structures on lowboy trailers with route survey permits.",
          zh: "低平板及抽拉特种半挂车承运整套产线与钢构，代办超限路线勘测许可。",
        },
      },
      {
        title: {
          vi: "Hàng quá cảnh kẹp chì điện tử",
          en: "Electronically Sealed Bonded Transit",
          zh: "海关电子封条监管过境",
        },
        desc: {
          vi: "Khai báo vận chuyển độc lập, niêm phong hải quan xuyên biên giới Trung Quốc ⇄ Việt Nam ⇄ Lào / Campuchia / Thái Lan và cảng Hải Phòng.",
          en: "Independent transit declarations with electronic customs seals connecting China ⇄ Vietnam ⇄ ASEAN and Hai Phong Port.",
          zh: "办理独立转关与电子封条，贯通中越老柬泰内陆及海防国际出海口。",
        },
      },
      {
        title: {
          vi: "Hàng hóa chất & tiền chất công nghiệp",
          en: "Industrial Chemicals & Precursors",
          zh: "工业化学品与前体审批",
        },
        desc: {
          vi: "Tư vấn giấy phép tiền chất, kiểm tra MSDS, khai báo hóa chất trên Cổng một cửa quốc gia và điều xe đạt chuẩn an toàn.",
          en: "Precursor licensing, MSDS verification, National Single Window chemical filing, and certified transport rigs.",
          zh: "代办前体化学品许可、MSDS 审核、国家单一窗口申报及合规危险品车队。",
        },
      },
      {
        title: {
          vi: "Vải cuộn & nguyên phụ liệu dệt may",
          en: "Apparel Textiles & Fabric Rolls",
          zh: "服装面料与原辅料快清",
        },
        desc: {
          vi: "Thông quan số lượng lớn hàng trăm container vải mỗi tháng, xử lý kiểm định Formaldehyt và amin thơm kịp tiến độ xưởng may.",
          en: "Clear hundreds of fabric containers monthly with expedited Formaldehyde and aromatic amine lab clearances.",
          zh: "月均高效清关数百柜面料，专人跟进甲醛与芳香胺快检出证保障产线交期。",
        },
      },
    ],
    highlights: [
      {
        vi: "Xử lý hồ sơ kỹ thuật trước khi tàu cập cảng hoặc xe tới cửa khẩu",
        en: "Pre-clearance technical review before vessels dock or trucks reach gate",
        zh: "船舶靠港或车辆抵口岸前预审全套技术单证",
      },
      {
        vi: "Kết nối trực tiếp cảng nước sâu CICT Cái Lân & Đình Vũ",
        en: "Direct terminal coordination at CICT Cai Lan and Dinh Vu",
        zh: "直连广宁 CICT 与海防亭武深水码头作业",
      },
    ],
  },
  {
    slug: "van-tai-bien-dao-co-to",
    anchor: "van-tai-bien-dao-co-to",
    quoteKey: "van-tai-co-to",
    iconName: "Ship",
    title: {
      vi: "Vận Tải Biển Tàu & Sà Lan Đi Các Đảo Cô Tô",
      en: "Sea Vessel & Barge Freight to Co To Archipelago",
      zh: "姑苏群岛全境货轮与工程驳船专线",
    },
    shortTitle: {
      vi: "Tàu & Sà Lan Cô Tô",
      en: "Co To Island Barges",
      zh: "姑苏海运驳船",
    },
    shortDesc: {
      vi: "Khai thác đội tàu tải trọng lớn và sà lan chuyên dụng từ đất liền ra toàn bộ quần đảo Cô Tô.",
      en: "High-tonnage cargo vessels and barges linking mainland ports directly to all Co To islands.",
      zh: "自营大吨位货轮与工程驳船，从陆地港口直达姑苏全境各岛屿。",
    },
    lead: {
      vi: "Đơn vị thành viên Vận Tải Cô Tô trực tiếp vận hành tàu biển và sà lan boong tải trọng lớn từ bến Vân Đồn / Cẩm Phả đi Cô Tô lớn, Cô Tô con, đảo Thanh Lân và các đảo lân cận.",
      en: "Member unit Van Tai Co To operates heavy marine freighters and deck barges from Van Don and Cam Pha terminals to Greater Co To, Minor Co To, Thanh Lan, and nearby islands.",
      zh: "成员企业姑苏海运直营大吨位货轮与甲板驳船，从云屯、锦普港发往姑苏大岛、小岛、清麟岛及周边岛屿。",
    },
    image: "/images/about/coto_sea_barge.webp",
    imageCaption: {
      vi: "Sà lan chở container, vật tư xây dựng và thiết bị cơ giới vượt biển ra đảo Cô Tô",
      en: "Heavy deck barge carrying containers and machinery across to Co To Island",
      zh: "装载集装箱、建材及工程机械的驳船航行前往姑苏岛",
    },
    imageAspect: "portrait",
    capabilities: [
      {
        title: {
          vi: "Phủ sóng toàn bộ quần đảo Cô Tô",
          en: "All Co To Archipelago Terminals",
          zh: "覆盖姑苏群岛全部岛屿",
        },
        desc: {
          vi: "Chuyến tàu đều đặn từ bến đất liền Vân Đồn, Cẩm Phả ra Cô Tô lớn, Cô Tô con, đảo Thanh Lân và các điểm công trình.",
          en: "Scheduled crossings from Van Don and Cam Pha piers to Greater Co To, Minor Co To, Thanh Lan, and project sites.",
          zh: "云屯、锦普陆地码头定期直航姑苏大岛、小岛、清麟岛及施工泊位。",
        },
      },
      {
        title: {
          vi: "Vật liệu xây dựng & máy cơ giới nặng",
          en: "Bulk Construction & Heavy Equipment",
          zh: "大宗工程建材与重型施工机械",
        },
        desc: {
          vi: "Chuyên chở cát, đá, xi măng, sắt thép, máy xúc, xe trộn bê tông và thiết bị điện nước hạ tầng đảo.",
          en: "Transport sand, stone, cement, steel rebar, excavators, concrete trucks, and island utility hardware.",
          zh: "承运砂石、水泥、钢筋、挖掘机、混凝土罐车及海岛水电基建设备。",
        },
      },
      {
        title: {
          vi: "Cung ứng dân sinh & dự án du lịch",
          en: "Island Supplies & Hospitality Cargo",
          zh: "民生保障与海岛文旅物资",
        },
        desc: {
          vi: "Duy trì nguồn hàng lương thực, thực phẩm, hàng tiêu dùng và vật tư trang thiết bị cho hệ thống lưu trú trên đảo.",
          en: "Reliable freight schedules for food, consumer essentials, furnishings, and resort development equipment.",
          zh: "稳定供应生鲜粮油、日用消费品及海岛酒店度假村配套工程设备。",
        },
      },
      {
        title: {
          vi: "Chủ động phương tiện & bến bãi tập kết",
          en: "Direct Fleet & Port Terminal Handling",
          zh: "自主调度船期与港口装卸泊位",
        },
        desc: {
          vi: "Kiểm soát lịch chạy tàu linh hoạt theo thủy văn sóng gió, bố trí bến bãi tập kết rộng và xếp dỡ an toàn.",
          en: "Weather-smart vessel dispatch backed by spacious staging yards and safe terminal cargo handling at both ends.",
          zh: "结合东北海域水文精准调度船期，两岸配备宽阔堆场与安全装卸作业区。",
        },
      },
    ],
    highlights: [
      {
        vi: "Tàu & sà lan tự hành chuyên dụng cho vùng biển Đông Bắc",
        en: "Self-propelled barges engineered for Northeast Vietnam waters",
        zh: "针对越南东北海域潮汐风浪优化的自航工程驳船",
      },
      {
        vi: "Kết nối liền mạch từ container đường bộ xuống bến cảng",
        en: "Seamless handoff from overland 50-truck fleet straight to pier",
        zh: "与50辆陆运集装箱车队实现码头零等待陆海联运接驳",
      },
    ],
  },
];

export interface EcosystemUnit {
  tag: LocalizedText;
  name: LocalizedText;
  role: LocalizedText;
  desc: LocalizedText;
  metric: string;
  metricLabel: LocalizedText;
}

export const ECOSYSTEM_UNITS: EcosystemUnit[] = [
  {
    tag: { vi: "Công ty mẹ", en: "Parent Company", zh: "母公司" },
    name: {
      vi: "CÔNG TY TNHH LOGISTICS GT",
      en: "GT LOGISTICS CO., LTD",
      zh: "GT 物流有限责任公司",
    },
    role: {
      vi: "Trung tâm Điều hành & Thủ tục Hải quan",
      en: "Operations Hub & Customs Brokerage",
      zh: "总运营调度与海关关务中心",
    },
    desc: {
      vi: "Quản trị chuỗi cung ứng, khai báo hải quan điện tử chính ngạch tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma; xử lý hàng quá khổ, quá cảnh, hóa chất và vải dệt may.",
      en: "Supply chain governance and electronic customs clearance across Mong Cai, Huu Nghi, Tan Thanh, and Chi Ma; specialized handling for OOG, transit, chemical, and textile freight.",
      zh: "统筹跨境供应链，主导芒街、友谊关、新清、峙马四大口岸正贸报关及超限、过境、化工、纺织等特殊货物通关。",
    },
    metric: "04",
    metricLabel: { vi: "Cửa khẩu trực 24/7", en: "Border gates staffed 24/7", zh: "大核心口岸 24/7 值守" },
  },
  {
    tag: { vi: "Bộ phận trực thuộc", en: "Fleet Division", zh: "直属车队部门" },
    name: {
      vi: "KHỐI VẬN TẢI ĐƯỜNG BỘ GT",
      en: "GT ROAD FREIGHT DIVISION",
      zh: "GT 公路集装箱运输部",
    },
    role: {
      vi: "Vận tải Đường bộ Liên vận & Nội địa",
      en: "Cross-Border & Domestic Trucking",
      zh: "中越跨境公路与内陆集装箱运输",
    },
    desc: {
      vi: "Trực tiếp sở hữu và điều phối đội 50 đầu kéo container 20ft/40ft/45ft, moóc lùn, moóc sàn; giao thẳng Door-to-Door từ cửa khẩu Lạng Sơn – Quảng Ninh – Hải Phòng đi toàn quốc.",
      en: "Directly owns and dispatches 50 container tractors (20ft/40ft/45ft, flatbeds, lowboys), running direct Door-to-Door routes from northern border gates and Hai Phong nationwide.",
      zh: "直接管理调度 50 辆集装箱牵引车及特种半挂车，打通谅山—广宁—海防至全国工业园区的门到门直达干线。",
    },
    metric: "50+",
    metricLabel: { vi: "Đầu kéo container chính chủ", en: "Owned container tractors", zh: "辆自营集装箱牵引车" },
  },
  {
    tag: { vi: "Công ty thành viên", en: "Member Entity", zh: "成员企业" },
    name: {
      vi: "VẬN TẢI CÔ TÔ",
      en: "VAN TAI CO TO MARINE",
      zh: "姑苏海运与驳船公司",
    },
    role: {
      vi: "Đội Tàu Biển & Sà Lan Chuyên Tuyến Đảo",
      en: "Island Sea Vessels & Deck Barges",
      zh: "海岛专业货运轮船与工程驳船",
    },
    desc: {
      vi: "Vận hành tàu biển và sà lan tải trọng lớn chuyên chở vật liệu xây dựng, xe cơ giới, container và nhu yếu phẩm từ đất liền ra toàn bộ các đảo thuộc huyện đảo Cô Tô.",
      en: "Operates high-tonnage cargo vessels and deck barges transporting building materials, heavy machinery, containers, and vital goods across the entire Co To archipelago.",
      zh: "运营大吨位货轮与工程驳船，专责将建材、工程机械、集装箱与民生物资从陆地港口安全送达姑苏全境各岛。",
    },
    metric: "100%",
    metricLabel: { vi: "Các đảo thuộc Cô Tô", en: "Co To archipelago coverage", zh: "覆盖姑苏群岛全境" },
  },
];

export interface OfficeStation {
  id: string;
  city: LocalizedText;
  role: LocalizedText;
  address: LocalizedText;
  note: LocalizedText;
  isHq?: boolean;
}

export const OFFICE_STATIONS: OfficeStation[] = [
  {
    id: "mong-cai",
    city: { vi: "Móng Cái", en: "Mong Cai", zh: "芒街" },
    role: { vi: "Trụ sở điều hành chính", en: "Headquarters", zh: "总运营指挥部" },
    address: {
      vi: "Căn ĐLTC 39-41, KĐT Vinhomes Golden Avenue, Cửa khẩu Bắc Luân 2, Phường Hải Hòa, TP. Móng Cái, Tỉnh Quảng Ninh",
      en: "Unit DLTC 39-41, Vinhomes Golden Avenue, Bac Luan 2 Border Gate, Hai Hoa Ward, Mong Cai City, Quang Ninh",
      zh: "越南广宁省芒街市海和坊北仑二桥口岸 Vinhomes Golden Avenue DLTC 39-41 号",
    },
    note: {
      vi: "Tiếp nhận chứng từ gốc, khai báo VNACCS và điều phối bãi kiểm hóa Bắc Luân 2 & Ka Long.",
      en: "Primary customs documentation desk, VNACCS filing, and Bac Luan 2 / Ka Long yard dispatch.",
      zh: "受理原产地单据、VNACCS 报关并直接协调北仑二桥及卡隆货场放行。",
    },
    isHq: true,
  },
  {
    id: "lang-son",
    city: { vi: "Lạng Sơn & Cửa khẩu", en: "Lang Son & Border Gates", zh: "谅山及各大口岸" },
    role: { vi: "Điểm trực cửa khẩu", en: "Border Gate Field Desks", zh: "口岸现场驻点" },
    address: {
      vi: "Cửa khẩu Quốc tế Móng Cái (Quảng Ninh) & Khu vực Cửa khẩu Quốc tế Hữu Nghị, Tân Thanh, Chi Ma (Tỉnh Lạng Sơn)",
      en: "Mong Cai International Gate (Quang Ninh) & Huu Nghi, Tan Thanh, Chi Ma Border Gates (Lang Son)",
      zh: "芒街国际口岸（广宁省）及友谊关国际口岸、新清口岸、峙马口岸区域（谅山省）",
    },
    note: {
      vi: "Thường trực hiện trường kiểm dịch nông sản, kiểm định hàng vải và điều xe quá cảnh kẹp chì.",
      en: "On-site produce quarantine, textile compliance testing, and sealed transit coordination.",
      zh: "驻场处理生鲜果蔬检疫、服装面料抽检及过境货物封条监管。",
    },
  },
  {
    id: "hai-phong",
    city: { vi: "Hải Phòng", en: "Hai Phong", zh: "海防港" },
    role: { vi: "Văn phòng cụm cảng", en: "Seaport Operations Office", zh: "海防深水港办事处" },
    address: {
      vi: "Khu vực Cụm Cảng Đình Vũ, Phường Đông Hải 2, Quận Hải An, TP. Hải Phòng",
      en: "Dinh Vu Port Cluster, Dong Hai 2 Ward, Hai An District, Hai Phong City",
      zh: "越南海防市海安郡东海二坊亭武国际港区",
    },
    note: {
      vi: "Giao nhận hàng biển container, sang tải và kết nối thẳng trục cao tốc đi Móng Cái – Lạng Sơn.",
      en: "Maritime container pickup, transshipment, and expressway dispatch north to border gates.",
      zh: "统筹海运集装箱提箱、换装及直发芒街与谅山口岸陆海联运干线。",
    },
  },
  {
    id: "co-to",
    city: { vi: "Cô Tô", en: "Co To Island", zh: "姑苏群岛" },
    role: { vi: "Đầu mối tàu & sà lan", en: "Island Barge Terminal", zh: "海岛船运与驳船枢纽" },
    address: {
      vi: "Khu vực cảng bến đất liền Vân Đồn / Cẩm Phả & Huyện đảo Cô Tô, Tỉnh Quảng Ninh",
      en: "Van Don / Cam Pha Mainland Piers & Co To Island District, Quang Ninh Province",
      zh: "越南广宁省云屯/锦普陆地码头及姑苏群岛海运枢纽",
    },
    note: {
      vi: "Điều hành tàu, sà lan chở vật tư công trình và hàng hóa đi Cô Tô lớn, Cô Tô con, Thanh Lân.",
      en: "Dispatch vessels and deck barges carrying cargo & equipment to Greater Co To, Minor Co To, and Thanh Lan.",
      zh: "调度货运轮船及工程驳船直达姑苏大岛、小岛与清麟岛。",
    },
  },
];

export const CATEGORY_TRANSLATIONS: Record<string, LocalizedText> = {
  "Tin tức ngành": { vi: "Tin tức ngành", en: "Industry News", zh: "行业新闻" },
  "Cẩm nang": { vi: "Cẩm nang", en: "Field Guide", zh: "通关手册" },
  "Cẩm nang XNK": { vi: "Cẩm nang XNK", en: "Customs Guide", zh: "通关指南" },
  "Nghiệp vụ": { vi: "Nghiệp vụ", en: "Customs & Ops", zh: "清关实务" },
  "Vận tải": { vi: "Vận tải", en: "Road Freight", zh: "公路运输" },
  "Vận tải biển": { vi: "Vận tải biển", en: "Island Shipping", zh: "海岛船运" },
  "Sự kiện": { vi: "Sự kiện", en: "Company News", zh: "公司动态" },
  "Thông báo": { vi: "Thông báo", en: "Announcement", zh: "企业公告" },
};

export function localizeCategory(cat: string, locale: Locale): string {
  const match = CATEGORY_TRANSLATIONS[cat];
  return match ? match[locale] || cat : cat;
}

export function cleanTel(phone?: string): string {
  const digits = (phone || COMPANY_INFO.hotline).replace(/[^0-9+]/g, "");
  return digits || COMPANY_INFO.hotlineTel;
}

export function buildZaloUrl(zaloPhone?: string): string {
  const clean = (zaloPhone || COMPANY_INFO.hotlineTel).replace(/[^0-9]/g, "");
  return clean ? `https://zalo.me/${clean}` : COMPANY_INFO.zaloUrl;
}
