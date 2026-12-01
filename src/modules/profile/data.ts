import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";
import { prisma } from "@/lib/db";
import { getSiteSettings } from "@/modules/settings/actions";
import { getPageSectionContent } from "@/modules/content/actions";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_BORDER_GATES,
  DEFAULT_CONTACT_CONTENT,
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_STATS,
  DEFAULT_HOME_WHY_US,
} from "@/modules/content/constants";
import {
  BORDER_GATES,
  COMPANY_INFO,
  ECOSYSTEM_UNITS,
  OFFICE_STATIONS,
  SERVICES,
} from "@/data/site-content";
import { DEFAULT_COMPANY_INFO } from "@/lib/constants";

export interface BrochureStat {
  num: string;
  unit: string;
  label: string;
  sub: string;
}

export interface BrochureGate {
  code: string;
  province: string;
  name: string;
  corridor: string;
  clearanceTime: string;
  cargoFocus: string;
  summary: string;
  highwayLink: string;
}

export interface BrochureService {
  indexLabel: string;
  slug: string;
  shortTitle: string;
  title: string;
  shortDesc: string;
  lead: string;
  capabilities: Array<{ title: string; desc: string }>;
  highlights: string[];
  image: string;
  imageCaption: string;
}

export interface BrochureEcosystemUnit {
  tag: string;
  name: string;
  role: string;
  desc: string;
  metric: string;
  metricLabel: string;
}

export interface BrochurePartner {
  name: string;
  category: string;
}

export interface BrochureAssets {
  logoTransparent: string;
  logoWhiteBg: string;
  coverFleet: string;
  tocOfficeWide: string;
  openLetterPort: string;
  brandWallClose: string;
  officeWorkstations: string;
  receptionLobby: string;
  teamDetermination: string;
  officePerspective: string;
  directorLeadership: string;
  sitrakPortrait: string;
  visionMeeting: string;
  missionOffice: string;
  officeMainFloor: string;
  documentReview: string;
  fleetHorizontal: string;
  boardroomConference: string;
  borderTransfer: string;
  yardMaersk45: string;
  fleetLineup2: string;
  ferryVehicles: string;
  yardDualContainers: string;
  cotoBargeCement: string;
  cotoBargeDeck: string;
  specialistCustoms: string;
  fleetShowcaseWide: string;
  fleetVertical: string;
  cictSupervision: string;
  cotoSeaBarge: string;
  cotoIslandFreight: string;
  qrSvg: string;
}

export interface BrochureData {
  companyName: string;
  shortName: string;
  tagline: string;
  taglineEn: string;
  taxCode: string;
  legalRep: string;
  hotline: string;
  email: string;
  websiteUrl: string;
  websiteDisplay: string;
  websiteShort: string;
  workingHours: string;
  headquarters: string;
  branchLangSon: string;
  branchHaiPhong: string;
  branchCoTo: string;
  heroSubHeadline: string;
  openLetterParagraphs: string[];
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionText: string;
  stats: BrochureStat[];
  whyUsTitle: string;
  whyUsDescription: string;
  whyUsItems: Array<{ title: string; desc: string }>;
  ecosystemHeading: string;
  ecosystemDesc: string;
  ecosystem: BrochureEcosystemUnit[];
  officeStations: Array<{
    id: string;
    city: string;
    role: string;
    address: string;
    note: string;
  }>;
  borderGatesHeading: string;
  borderGatesDesc: string;
  borderGates: BrochureGate[];
  services: BrochureService[];
  partners: BrochurePartner[];
  pillars: Array<{ title: string; bullets: string[] }>;
  generatedYear: string;
  assets: BrochureAssets;
}

const assetCache = new Map<string, string>();

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".svg") return "image/svg+xml";
  return "image/jpeg";
}

function resolveDiskPath(assetRef: string): string {
  const cleaned = assetRef.replace(/^\/+/, "");
  const root = process.cwd();
  const candidates = [
    path.isAbsolute(assetRef) ? assetRef : "",
    path.join(root, "public", cleaned),
    path.join(root, cleaned),
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return "";
}

export function resolveAssetDataUri(assetRef: string, fallbackRef?: string): string {
  const cached = assetCache.get(assetRef);
  if (cached) return cached;

  // Prefer native JPEG twin over WebP so Chromium PDF embeds compact DCTDecode streams
  const jpgTwin = assetRef.toLowerCase().endsWith(".webp")
    ? assetRef.replace(/\.webp$/i, ".jpg")
    : "";

  let diskPath = jpgTwin ? resolveDiskPath(jpgTwin) : "";
  if (!diskPath) {
    diskPath = resolveDiskPath(assetRef);
  }
  if (!diskPath && fallbackRef) {
    diskPath = resolveDiskPath(fallbackRef);
  }
  if (!diskPath) {
    throw new Error(`Missing brochure asset: ${assetRef}`);
  }

  const mime = getMimeType(diskPath);
  const base64 = fs.readFileSync(diskPath).toString("base64");
  const uri = `data:${mime};base64,${base64}`;
  assetCache.set(assetRef, uri);
  return uri;
}

const LIVE_FALLBACK_SITE_URL = "http://160.191.46.105";

function sanitizeWorkingHours(): string {
  return "Trực hiện trường cửa khẩu & điều vận 24/7";
}

function isUsablePublicUrl(candidate?: string): string {
  const trimmed = (candidate || "").trim().replace(/\/+$/, "");
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return "";
  if (
    /htc-logistics|logisticshtc|vercel\.app|logisticsgt\.vn|localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(
      trimmed
    )
  ) {
    return "";
  }
  return trimmed;
}

function normalizeWebsite(
  settingsUrl?: string,
  envUrl?: string,
  requestOrigin?: string
): { url: string; display: string; short: string } {
  const resolved =
    isUsablePublicUrl(settingsUrl) ||
    isUsablePublicUrl(requestOrigin) ||
    isUsablePublicUrl(envUrl) ||
    LIVE_FALLBACK_SITE_URL;

  return {
    url: resolved,
    display: resolved,
    short: resolved.replace(/^https?:\/\//i, ""),
  };
}

function extractBullets(block: any, fallback: string[]): string[] {
  if (!block || typeof block !== "object") return fallback;
  const list = Array.isArray(block.bullets)
    ? block.bullets
    : Array.isArray(block.items)
    ? block.items
    : null;
  if (!list || list.length === 0) return fallback;
  const cleaned = list
    .map((item: unknown) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
  return cleaned.length > 0 ? cleaned.slice(0, 4) : fallback;
}

export async function loadBrochureData(options?: {
  requestOrigin?: string;
}): Promise<BrochureData> {
  const [
    settings,
    heroData,
    statsData,
    whyUsData,
    aboutData,
    borderGatesData,
    contactData,
    servicesDetails,
    dbServices,
  ] = await Promise.all([
    getSiteSettings(),
    getPageSectionContent<Record<string, any>>("content_home_hero", DEFAULT_HOME_HERO),
    getPageSectionContent("content_home_stats", DEFAULT_HOME_STATS),
    getPageSectionContent<Record<string, any>>("content_home_why_us", DEFAULT_HOME_WHY_US),
    getPageSectionContent<Record<string, any>>("content_about", DEFAULT_ABOUT_CONTENT),
    getPageSectionContent<Record<string, any>>("content_border_gates", DEFAULT_BORDER_GATES),
    getPageSectionContent<Record<string, any>>("content_contact", DEFAULT_CONTACT_CONTENT),
    getPageSectionContent<Array<{ features?: Array<{ title?: string; desc?: string }> }> | null>(
      "content_services_details",
      null
    ),
    prisma.service
      .findMany({ orderBy: { sortOrder: "asc" } })
      .catch(() => []),
  ]);

  const companyName =
    settings.companyName || contactData?.companyName || COMPANY_INFO.companyName.vi;
  const shortName = settings.shortName || COMPANY_INFO.shortName;
  const tagline =
    settings.tagline || heroData?.slogan || COMPANY_INFO.slogan.vi;
  const taxCode = settings.taxCode || contactData?.taxCode || COMPANY_INFO.taxCode;
  const legalRep = settings.legalRep || contactData?.legalRep || COMPANY_INFO.legalRep;
  const hotline = settings.hotline || contactData?.hotline || COMPANY_INFO.hotline;
  const email = settings.email || contactData?.email || COMPANY_INFO.email;
  const headquarters =
    settings.headquarters ||
    (typeof contactData?.headquarters === "string"
      ? contactData.headquarters
      : contactData?.headquarters?.address) ||
    COMPANY_INFO.headquarters.vi;
  const branchLangSon =
    settings.branchLangSon ||
    settings.borderHuuNghiTanThanh ||
    contactData?.branchLangSon ||
    DEFAULT_COMPANY_INFO.borderHuuNghiTanThanh;
  const branchHaiPhong =
    settings.branchHaiPhong ||
    contactData?.branchHaiPhong ||
    DEFAULT_COMPANY_INFO.branchHaiPhong;
  const branchCoTo =
    settings.branchCoTo ||
    settings.portCoTo ||
    contactData?.branchCoTo ||
    DEFAULT_COMPANY_INFO.portCoTo;

  const { url: websiteUrl, display: websiteDisplay, short: websiteShort } = normalizeWebsite(
    settings.websiteUrl,
    process.env.NEXT_PUBLIC_SITE_URL,
    options?.requestOrigin
  );

  const qrSvg = await QRCode.toString(websiteUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    width: 140,
    color: {
      dark: "#0B1F3A",
      light: "#FFFFFF",
    },
  });

  const stats: BrochureStat[] = (
    Array.isArray(statsData) && statsData.length >= 4
      ? statsData.slice(0, 4)
      : DEFAULT_HOME_STATS
  ).map((s: any, idx: number) => {
    const rawNum = String(s?.num || DEFAULT_HOME_STATS[idx].num).trim();
    const num = idx === 2 && rawNum === "ĐỘI TÀU" ? "Cô Tô" : rawNum;
    return {
      num,
      unit: String(s?.unit || DEFAULT_HOME_STATS[idx].unit),
      label: String(s?.label || DEFAULT_HOME_STATS[idx].label),
      sub: String(s?.sub || DEFAULT_HOME_STATS[idx].sub),
    };
  });

  const rawGates = Array.isArray(borderGatesData?.gates)
    ? borderGatesData.gates
    : [];
  const borderGates: BrochureGate[] = BORDER_GATES.map((base, idx) => {
    const dynamicGate = rawGates[idx];
    return {
      code: base.code,
      province: String(dynamicGate?.province || base.province.vi).trim(),
      name: String(dynamicGate?.name || base.name.vi).trim(),
      corridor: base.corridor.vi,
      clearanceTime: base.clearanceTime.vi,
      cargoFocus: base.cargoFocus.vi,
      summary: String(dynamicGate?.desc || base.summary.vi).trim(),
      highwayLink: base.highwayLink.vi,
    };
  });

  const ecosystem: BrochureEcosystemUnit[] = ECOSYSTEM_UNITS.map((unit, idx) => {
    const dyn = Array.isArray(aboutData?.ecosystem)
      ? aboutData.ecosystem[idx]
      : null;
    return {
      tag: dyn?.tag || unit.tag.vi,
      name: unit.name,
      role: dyn?.role || unit.role.vi,
      desc: dyn?.desc || unit.desc.vi,
      metric: unit.metric,
      metricLabel: unit.metricLabel.vi,
    };
  });

  const services: BrochureService[] = SERVICES.map((svc, idx) => {
    const dbMatch = dbServices.find((d) => d.slug === svc.slug);
    const customFeatures = Array.isArray(servicesDetails?.[idx]?.features)
      ? servicesDetails[idx]?.features
      : null;
    return {
      indexLabel: `0${idx + 1}`,
      slug: svc.slug,
      shortTitle: svc.shortTitle.vi,
      title: dbMatch?.title || svc.title.vi,
      shortDesc: dbMatch?.shortDesc || svc.shortDesc.vi,
      lead: svc.lead.vi,
      capabilities: svc.capabilities.map((cap, cIdx) => ({
        title: customFeatures?.[cIdx]?.title || cap.title.vi,
        desc: customFeatures?.[cIdx]?.desc || cap.desc.vi,
      })),
      highlights: svc.highlights.map((h) => h.vi),
      image: svc.image,
      imageCaption: svc.imageCaption.vi,
    };
  });

  const whyUsItems: Array<{ title: string; desc: string }> = (
    Array.isArray(whyUsData?.items) && whyUsData.items.length >= 4
      ? whyUsData.items.slice(0, 4)
      : DEFAULT_HOME_WHY_US.items
  ).map((it: any) => ({
    title: String(it.title || "").trim(),
    desc: String(it.desc || "").trim(),
  }));

  const p1 =
    aboutData?.p1 ||
    aboutData?.paragraphs?.[0]?.vi ||
    DEFAULT_ABOUT_CONTENT.paragraphs[0].vi;
  const p2 =
    aboutData?.p2 ||
    aboutData?.paragraphs?.[1]?.vi ||
    DEFAULT_ABOUT_CONTENT.paragraphs[1].vi;

  const openLetterParagraphs = [
    p1,
    p2,
    "Với hệ sinh thái khép kín gồm Công ty mẹ Logistics GT, đơn vị vận tải đường bộ Việt Phúc Logistics (50 đầu kéo container chính chủ) và đơn vị hàng hải Vận Tải Cô Tô (đội tàu biển & sà lan chuyên tuyến đảo), chúng tôi kiểm soát trọn vẹn từ khâu tư vấn HS Code, xin cấp C/O Form E, thông quan VNACCS tới giao nhận Door-to-Door và vận chuyển ra quần đảo Cô Tô.",
    "Cam kết nhất quán của GT Logistics là 100% nghiệp vụ chính ngạch, giải phóng phương tiện ngay trong ngày, minh bạch chi phí và trực chiến 24/7 tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma cùng Cụm cảng Hải Phòng. Rất hân hạnh được trở thành đối tác tin cậy đồng hành cùng sự phát triển bền vững của Quý doanh nghiệp!",
  ];

  const partners: BrochurePartner[] =
    Array.isArray(aboutData?.partners) && aboutData.partners.length > 0
      ? aboutData.partners.slice(0, 8)
      : DEFAULT_ABOUT_CONTENT.partners;

  const pillars = [
    {
      title: String(aboutData?.scope?.heading || "Phạm vi phủ sóng 4 Cửa khẩu & Biển đảo"),
      bullets: extractBullets(aboutData?.scope, [
        "Cửa khẩu Quốc tế Móng Cái (Bắc Luân 2 & Ka Long) nối thẳng Đông Hưng & cao tốc Vân Đồn.",
        "Cửa khẩu Quốc tế Hữu Nghị (Lạng Sơn): máy móc công nghiệp, điện tử & quá cảnh ASEAN.",
        "Cửa khẩu Tân Thanh & Chi Ma: luồng xanh kiểm dịch nông sản & kiểm định vải dệt may.",
        "Chuyên tuyến tàu biển & sà lan từ Vân Đồn / Cẩm Phả ra toàn bộ quần đảo Cô Tô.",
      ]),
    },
    {
      title: String(aboutData?.fleetScale?.heading || "Quy mô 50+ Đầu kéo & Tàu Sà Lan"),
      bullets: extractBullets(aboutData?.fleetScale, [
        "Trực tiếp sở hữu 50 đầu kéo container 20ft, 40ft, 45ft, moóc sàn, moóc lùn và moóc rào.",
        "Kéo thẳng Door-to-Door từ bãi cửa khẩu về kho nhà máy, không qua sang tải trung gian.",
        "Đội tàu & sà lan Cô Tô chở cát đá, xi măng, sắt thép, xe cẩu và máy xúc công trình.",
        "Giám sát hành trình GPS 24/7 kết hợp bảo hiểm trách nhiệm hàng hóa 100%.",
      ]),
    },
    {
      title: String(aboutData?.customsCapability?.heading || "Thông quan chính ngạch & Hàng đặc thù"),
      bullets: extractBullets(aboutData?.customsCapability, [
        "100% chính ngạch theo pháp luật Việt – Trung, xuất hóa đơn GTGT và C/O Form E chuẩn xác.",
        "Xử lý hàng quá khổ quá tải (OOG), hàng quá cảnh kẹp chì điện tử xuyên biên giới.",
        "Tư vấn giấy phép tiền chất, kiểm tra MSDS và khai báo hóa chất trên Cổng một cửa.",
        "Kiểm định nhanh Formaldehyt & amin thơm cho hàng trăm container vải may mặc mỗi tháng.",
      ]),
    },
  ];

  const assets: BrochureAssets = {
    logoTransparent: resolveAssetDataUri("/images/gt_logo.png"),
    logoWhiteBg: resolveAssetDataUri("/images/gt_logo_white_bg.png"),
    coverFleet: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/0fd6d53b-33db-492d-b611-a895efca0f28.jfif",
      "/images/about/fleet_scale_wide.webp"
    ),
    tocOfficeWide: resolveAssetDataUri("/images/vietphuc/hero_office_panoramic.jpg"),
    openLetterPort: resolveAssetDataUri("/images/hero/hero-port-poster.webp"),
    brandWallClose: resolveAssetDataUri("/images/vietphuc/hero_fleet_6k3a8950.jpg"),
    officeWorkstations: resolveAssetDataUri("/images/vietphuc/office_workstations_wide.jpg"),
    receptionLobby: resolveAssetDataUri("/images/vietphuc/reception_lobby_wide.jpg"),
    teamDetermination: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/3d7e477a-d674-411b-90cc-22af9550b61d.jfif",
      "/images/about/team_determination.webp"
    ),
    officePerspective: resolveAssetDataUri("/images/vietphuc/office_perspective.jpg"),
    directorLeadership: resolveAssetDataUri("/images/vietphuc/director_leadership.jpg"),
    sitrakPortrait: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/0f056c4b-f863-4ad7-8b94-7972e9f5dc3a.jfif",
      "/images/about/sitrak_crossborder_truck.webp"
    ),
    visionMeeting: resolveAssetDataUri("/images/vietphuc/presentation_multimodal.jpg"),
    missionOffice: resolveAssetDataUri("/images/vietphuc/office_workstations_wide.jpg"),
    officeMainFloor: resolveAssetDataUri("/images/vietphuc/office_main_floor.jpg"),
    documentReview: resolveAssetDataUri("/images/vietphuc/customs_document_review.jpg"),
    fleetHorizontal: resolveAssetDataUri("/images/about/fleet_horizontal.jpg"),
    boardroomConference: resolveAssetDataUri("/images/vietphuc/boardroom_conference.jpg"),
    borderTransfer: resolveAssetDataUri("/images/about/viet_china_border_transfer.webp"),
    yardMaersk45: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/11a55540-feb8-4d51-a66b-daeb25a00ffb.jfif",
      "/images/about/viet_china_border_transfer.webp"
    ),
    fleetLineup2: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/8904308d-b916-49df-b6ce-c438b50e8974.jfif",
      "/images/about/fleet_showcase_wide.jpg"
    ),
    ferryVehicles: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/e6982336-cadb-4ea1-b183-4a3fbf1c8dec.jfif",
      "/images/about/coto_island_freight.webp"
    ),
    yardDualContainers: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/0697b118-8b04-45a9-89fc-e199f9b785e7.jfif",
      "/images/about/sitrak_crossborder_truck.webp"
    ),
    cotoBargeCement: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/246d797b-102c-497c-9d06-853620aa2fb9.jfif",
      "/images/about/coto_sea_barge.webp"
    ),
    cotoBargeDeck: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/f6f2732e-6831-4bf9-8470-329e01fc845b.jfif",
      "/images/about/coto_island_freight.webp"
    ),
    specialistCustoms: resolveAssetDataUri("/images/vietphuc/specialist_operations.jpg"),
    fleetShowcaseWide: resolveAssetDataUri("/images/about/fleet_showcase_wide.jpg"),
    fleetVertical: resolveAssetDataUri("/images/about/fleet_vertical.jpg"),
    cictSupervision: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/ee1bd5c7-47b7-4e6c-8f53-c59d91b37f6a.jfif",
      "/images/about/cict_port_supervision.webp"
    ),
    cotoSeaBarge: resolveAssetDataUri(
      "VIỆT PHÚC/NewImage/10769803-e64f-4834-a504-323db9653b7d.jfif",
      "/images/about/coto_sea_barge.webp"
    ),
    cotoIslandFreight: resolveAssetDataUri("/images/about/coto_island_freight.webp"),
    qrSvg,
  };

  return {
    companyName,
    shortName,
    tagline,
    taglineEn: COMPANY_INFO.slogan.en,
    taxCode,
    legalRep,
    hotline,
    email,
    websiteUrl,
    websiteDisplay,
    websiteShort,
    workingHours: sanitizeWorkingHours(),
    headquarters,
    branchLangSon,
    branchHaiPhong,
    branchCoTo,
    heroSubHeadline: heroData?.subHeadline || DEFAULT_HOME_HERO.subHeadline,
    openLetterParagraphs,
    visionTitle: aboutData?.visionTitle || "TẦM NHÌN CHIẾN LƯỢC",
    visionText:
      aboutData?.visionMission?.vision ||
      aboutData?.visionText ||
      DEFAULT_ABOUT_CONTENT.visionText,
    missionTitle: aboutData?.missionTitle || "SỨ MỆNH PHỤNG SỰ",
    missionText:
      aboutData?.visionMission?.mission ||
      aboutData?.missionText ||
      DEFAULT_ABOUT_CONTENT.missionText,
    stats,
    whyUsTitle: whyUsData?.heading || whyUsData?.title || DEFAULT_HOME_WHY_US.title,
    whyUsDescription: whyUsData?.description || DEFAULT_HOME_WHY_US.description,
    whyUsItems,
    ecosystemHeading: aboutData?.ecosystemHeading || DEFAULT_ABOUT_CONTENT.ecosystemHeading,
    ecosystemDesc: aboutData?.ecosystemDesc || DEFAULT_ABOUT_CONTENT.ecosystemDesc,
    ecosystem,
    officeStations: [
      {
        id: OFFICE_STATIONS[0].id,
        city: OFFICE_STATIONS[0].city,
        role: OFFICE_STATIONS[0].role.vi,
        address: contactData?.offices?.[0]?.address || headquarters,
        note: OFFICE_STATIONS[0].note.vi,
      },
      {
        id: OFFICE_STATIONS[1].id,
        city: OFFICE_STATIONS[1].city,
        role: OFFICE_STATIONS[1].role.vi,
        address: contactData?.offices?.[1]?.address || branchLangSon,
        note: OFFICE_STATIONS[1].note.vi,
      },
      {
        id: OFFICE_STATIONS[2].id,
        city: OFFICE_STATIONS[2].city,
        role: OFFICE_STATIONS[2].role.vi,
        address: contactData?.offices?.[2]?.address || branchHaiPhong,
        note: OFFICE_STATIONS[2].note.vi,
      },
      {
        id: OFFICE_STATIONS[3].id,
        city: OFFICE_STATIONS[3].city,
        role: OFFICE_STATIONS[3].role.vi,
        address: contactData?.offices?.[3]?.address || branchCoTo,
        note: OFFICE_STATIONS[3].note.vi,
      },
    ],
    borderGatesHeading: borderGatesData?.heading || DEFAULT_BORDER_GATES.heading,
    borderGatesDesc: borderGatesData?.description || DEFAULT_BORDER_GATES.description,
    borderGates,
    services,
    partners,
    pillars,
    generatedYear: String(new Date().getFullYear()),
    assets,
  };
}
