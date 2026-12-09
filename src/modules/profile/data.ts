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
  logo: string;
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
  officeMainFloor: string;
  documentReview: string;
  fleetHorizontal: string;
  boardroomConference: string;
  fleetScaleWide: string;
  ferryVehicles: string;
  cotoBargeCement: string;
  cotoBargeDeck: string;
  specialistCustoms: string;
  fleetShowcaseWide: string;
  fleetVertical: string;
  cictSupervision: string;
  cotoSeaBarge: string;
  cotoIslandFreight: string;
  customs1: string;
  customs2: string;
  customs3: string;
  oog1: string;
  oog2: string;
  oog3: string;
  oog4: string;
  oog5: string;
  dkkdPage1: string;
  dkkdPage2: string;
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
  if (!assetRef || assetRef.includes("..") || assetRef.includes("\\") || assetRef.includes("\0")) {
    return "";
  }
  const cleaned = assetRef.replace(/^\/+/, "");
  if (!cleaned) return "";

  const publicDir = path.resolve(process.cwd(), "public");
  const candidate = path.resolve(publicDir, cleaned);
  if (!candidate.startsWith(publicDir + path.sep)) {
    return "";
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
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

function sanitizePdfText(input: unknown): string {
  let out = String(input ?? "").trim();
  out = out
    .replace(/Thông qua (?:đơn vị thành viên|công ty thành viên)\s*Việt Phúc Logistics,?\s*/gi, "")
    .replace(/Through (?:member unit|affiliate)\s*Viet Phuc Logistics,?\s*/gi, "")
    .replace(/依托成员企业\s*越福物流(?:（Viet Phuc Logistics）)?[，,]?\s*/gi, "")
    .replace(/Việt Phúc Logistics/gi, "Khối Vận Tải Đường Bộ GT")
    .replace(/VIỆT PHÚC LOGISTICS/g, "KHỐI VẬN TẢI ĐƯỜNG BỘ GT")
    .replace(/Việt Phúc/gi, "Logistics GT")
    .replace(/Viet Phuc/gi, "GT Logistics")
    .replace(/越福物流/gi, "GT 物流车队")
    .replace(/hơn\s+50\s+(xe\s+)?đầu kéo/gi, "đội xe đầu kéo")
    .replace(/đội\s+xe\s+50\s+(chiếc\s+|xe\s+)?đầu kéo/gi, "đội xe đầu kéo")
    .replace(/đội\s+xe\s+50\s+(chiếc\s+|xe\s+)?container/gi, "đội xe container")
    .replace(/đội\s+50\s+(xe\s+)?đầu kéo/gi, "đội xe đầu kéo")
    .replace(/50\+\s*(xe\s+)?đầu kéo/gi, "Đội xe đầu kéo")
    .replace(/^50\s+(?:xe\s+)?Đầu kéo/g, "Đội xe đầu kéo")
    .replace(/50\s+(xe\s+)?đầu kéo/gi, "đội xe đầu kéo")
    .replace(/50\s+xe\s+container/gi, "đội xe container")
    .replace(/năng lực\s+50\s+/gi, "năng lực đội ")
    .replace(/50\+/g, "24/7")
    .replace(/,\s*thợ cẩu/gi, "")
    .replace(/,\s*bãi sang tải cẩu trục 30 tấn Vinalift/gi, "")
    .replace(/dưới giàn cẩu(?: trục)?\s*30\s*tấn\s*Vinalift/gi, "sẵn sàng trực tuyến liên vận")
    .replace(/dưới cẩu Vinalift/gi, "chính ngạch tại bãi")
    .replace(/,\s*xe cẩu(?: và|,)?/gi, " và")
    .replace(/Bốc xếp cẩu nặng và\s*/gi, "")
    .replace(/cẩu bốc xếp/gi, "xếp dỡ đồng bộ")
    .replace(/Cẩu Nặng Hai Đầu Bến/gi, "Xếp Dỡ Bến Bãi Đồng Bộ")
    .replace(/cẩu bãi/gi, "thiết bị xếp dỡ")
    .replace(/bãi cầu trục 30 tấn/gi, "bãi kiểm hóa tiêu chuẩn")
    .replace(/Vinalift/gi, "GT Logistics")
    .replace(/\s{2,}/g, " ");
  return out.trim();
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
    if (idx === 1) {
      return {
        num: "CHÍNH CHỦ",
        unit: "ĐẦU KÉO",
        label: "Đầu Kéo Container",
        sub: "Đáp ứng đủ vỏ 20ft/40ft/45ft, moóc sàn, moóc lùn giao thẳng Door-to-Door",
      };
    }
    const num = idx === 2 && rawNum === "ĐỘI TÀU" ? "Cô Tô" : rawNum;
    return {
      num,
      unit: sanitizePdfText(s?.unit || DEFAULT_HOME_STATS[idx].unit),
      label: sanitizePdfText(s?.label || DEFAULT_HOME_STATS[idx].label),
      sub: sanitizePdfText(s?.sub || DEFAULT_HOME_STATS[idx].sub),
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
      cargoFocus: sanitizePdfText(base.cargoFocus.vi),
      summary: sanitizePdfText(dynamicGate?.desc || base.summary.vi),
      highwayLink: base.highwayLink.vi,
    };
  });

  const ecosystem: BrochureEcosystemUnit[] = ECOSYSTEM_UNITS.map((unit, idx) => {
    const dyn = Array.isArray(aboutData?.ecosystem)
      ? aboutData.ecosystem[idx]
      : null;
    const rawName = sanitizePdfText(dyn?.unit || unit.name);
    const metric = idx === 1 ? "24/7" : unit.metric;
    const metricLabel =
      idx === 1 ? "Đầu kéo container chính chủ" : sanitizePdfText(unit.metricLabel.vi);
    return {
      tag: sanitizePdfText(dyn?.tag || unit.tag.vi),
      name: rawName,
      role: sanitizePdfText(dyn?.role || unit.role.vi),
      desc: sanitizePdfText(dyn?.desc || unit.desc.vi),
      metric,
      metricLabel,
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
      shortTitle: sanitizePdfText(svc.shortTitle.vi),
      title: sanitizePdfText(dbMatch?.title || svc.title.vi),
      shortDesc: sanitizePdfText(dbMatch?.shortDesc || svc.shortDesc.vi),
      lead: sanitizePdfText(svc.lead.vi),
      capabilities: svc.capabilities.map((cap, cIdx) => ({
        title: sanitizePdfText(customFeatures?.[cIdx]?.title || cap.title.vi),
        desc: sanitizePdfText(customFeatures?.[cIdx]?.desc || cap.desc.vi),
      })),
      highlights: svc.highlights.map((h) => sanitizePdfText(h.vi)),
      image: svc.image,
      imageCaption: sanitizePdfText(svc.imageCaption.vi),
    };
  });

  const whyUsItems: Array<{ title: string; desc: string }> = (
    Array.isArray(whyUsData?.items) && whyUsData.items.length >= 4
      ? whyUsData.items.slice(0, 4)
      : DEFAULT_HOME_WHY_US.items
  ).map((it: any) => ({
    title: sanitizePdfText(it.title || ""),
    desc: sanitizePdfText(it.desc || ""),
  }));

  const p1 = sanitizePdfText(
    aboutData?.p1 ||
      aboutData?.paragraphs?.[0]?.vi ||
      DEFAULT_ABOUT_CONTENT.paragraphs[0].vi
  );
  const p2 = sanitizePdfText(
    aboutData?.p2 ||
      aboutData?.paragraphs?.[1]?.vi ||
      DEFAULT_ABOUT_CONTENT.paragraphs[1].vi
  );

  const openLetterParagraphs = [
    p1,
    p2,
    "Với hệ sinh thái khép kín gồm Công ty mẹ Logistics GT, Khối Vận Tải Đường Bộ GT (đội xe đầu kéo container chính chủ) và đơn vị hàng hải Vận Tải Cô Tô (đội tàu biển & sà lan chuyên tuyến đảo), chúng tôi kiểm soát trọn vẹn từ khâu tư vấn HS Code, xin cấp C/O Form E, thông quan VNACCS tới giao nhận Door-to-Door và vận chuyển ra quần đảo Cô Tô.",
    "Cam kết nhất quán của GT Logistics là 100% nghiệp vụ chính ngạch, giải phóng phương tiện ngay trong ngày, minh bạch chi phí và trực chiến 24/7 tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma cùng Cụm cảng Hải Phòng. Rất hân hạnh được trở thành đối tác tin cậy đồng hành cùng sự phát triển bền vững của Quý doanh nghiệp!",
  ];

  const rawPartners =
    Array.isArray(aboutData?.partners) && aboutData.partners.some((pt: any) => pt?.logo)
      ? aboutData.partners
      : DEFAULT_ABOUT_CONTENT.partners;

  const partners: BrochurePartner[] = rawPartners.slice(0, 24).map((pt: any, idx: number) => {
    const defPt = DEFAULT_ABOUT_CONTENT.partners[idx];
    const fallbackLogo = defPt?.logo || "/images/partners/neo-neon.png";
    const logoPath = pt?.logo || fallbackLogo;
    return {
      name: String(pt?.name || defPt?.name || "").trim(),
      category: String(pt?.category || defPt?.category || "").trim(),
      logo: resolveAssetDataUri(logoPath, fallbackLogo),
    };
  });

  const pillars = [
    {
      title: sanitizePdfText(aboutData?.scope?.heading || "Phạm vi phủ sóng 4 Cửa khẩu & Biển đảo"),
      bullets: extractBullets(aboutData?.scope, [
        "Cửa khẩu Quốc tế Móng Cái (Bắc Luân 2 & Ka Long) nối thẳng Đông Hưng & cao tốc Vân Đồn.",
        "Cửa khẩu Quốc tế Hữu Nghị (Lạng Sơn): máy móc công nghiệp, điện tử & quá cảnh ASEAN.",
        "Cửa khẩu Tân Thanh & Chi Ma: luồng xanh kiểm dịch nông sản & kiểm định vải dệt may.",
        "Chuyên tuyến tàu biển & sà lan từ Vân Đồn / Cẩm Phả ra toàn bộ quần đảo Cô Tô.",
      ]).map(sanitizePdfText),
    },
    {
      title: sanitizePdfText(aboutData?.fleetScale?.heading || "Quy mô Đội Xe Đầu Kéo & Tàu Sà Lan"),
      bullets: extractBullets(aboutData?.fleetScale, [
        "Trực tiếp sở hữu đội xe đầu kéo container 20ft, 40ft, 45ft, moóc sàn, moóc lùn và moóc rào.",
        "Kéo thẳng Door-to-Door từ bãi cửa khẩu về kho nhà máy, không qua sang tải trung gian.",
        "Đội tàu & sà lan Cô Tô chở cát đá, xi măng, sắt thép và máy xúc công trình.",
        "Giám sát hành trình GPS 24/7 kết hợp bảo hiểm trách nhiệm hàng hóa 100%.",
      ]).map(sanitizePdfText),
    },
    {
      title: sanitizePdfText(aboutData?.customsCapability?.heading || "Thông quan chính ngạch & Hàng đặc thù"),
      bullets: extractBullets(aboutData?.customsCapability, [
        "100% chính ngạch theo pháp luật Việt – Trung, xuất hóa đơn GTGT và C/O Form E chuẩn xác.",
        "Xử lý hàng quá khổ quá tải (OOG), hàng quá cảnh kẹp chì điện tử xuyên biên giới.",
        "Tư vấn giấy phép tiền chất, kiểm tra MSDS và khai báo hóa chất trên Cổng một cửa.",
        "Kiểm định nhanh Formaldehyt & amin thơm cho hàng trăm container vải may mặc mỗi tháng.",
      ]).map(sanitizePdfText),
    },
  ];

  const assets: BrochureAssets = {
    logoTransparent: resolveAssetDataUri("/images/gt_logo.png"),
    logoWhiteBg: resolveAssetDataUri("/images/gt_logo_white_bg.png"),
    coverFleet: resolveAssetDataUri("/images/about/fleet_scale_wide.webp"),
    tocOfficeWide: resolveAssetDataUri("/images/vietphuc/hero_office_panoramic.jpg"),
    openLetterPort: resolveAssetDataUri("/images/hero/hero-port-poster.webp"),
    brandWallClose: resolveAssetDataUri("/images/vietphuc/hero_fleet_6k3a8950.jpg"),
    officeWorkstations: resolveAssetDataUri("/images/vietphuc/office_workstations_wide.jpg"),
    receptionLobby: resolveAssetDataUri("/images/vietphuc/reception_lobby_wide.jpg"),
    teamDetermination: resolveAssetDataUri("/images/about/team_determination.webp"),
    officePerspective: resolveAssetDataUri("/images/vietphuc/office_perspective.jpg"),
    directorLeadership: resolveAssetDataUri("/images/vietphuc/director_leadership.jpg"),
    officeMainFloor: resolveAssetDataUri("/images/vietphuc/office_main_floor.jpg"),
    documentReview: resolveAssetDataUri("/images/vietphuc/customs_document_review.jpg"),
    fleetHorizontal: resolveAssetDataUri("/images/about/fleet_horizontal.jpg"),
    boardroomConference: resolveAssetDataUri("/images/vietphuc/boardroom_conference.jpg"),
    fleetScaleWide: resolveAssetDataUri("/images/about/fleet_scale_wide.webp"),
    ferryVehicles: resolveAssetDataUri("/images/about/coto_island_freight.webp"),
    cotoBargeCement: resolveAssetDataUri("/images/about/coto_sea_barge.webp"),
    cotoBargeDeck: resolveAssetDataUri("/images/about/coto_island_freight.webp"),
    specialistCustoms: resolveAssetDataUri("/images/vietphuc/specialist_operations.jpg"),
    fleetShowcaseWide: resolveAssetDataUri("/images/about/fleet_showcase_wide.jpg"),
    fleetVertical: resolveAssetDataUri("/images/about/fleet_vertical.jpg"),
    cictSupervision: resolveAssetDataUri("/images/services/oog-1.jpg"),
    cotoSeaBarge: resolveAssetDataUri("/images/about/coto_sea_barge.webp"),
    cotoIslandFreight: resolveAssetDataUri("/images/about/coto_island_freight.webp"),
    customs1: resolveAssetDataUri("/images/services/customs-1.jpg"),
    customs2: resolveAssetDataUri("/images/services/customs-2.jpg"),
    customs3: resolveAssetDataUri("/images/services/customs-3.jpg"),
    oog1: resolveAssetDataUri("/images/services/oog-1.jpg"),
    oog2: resolveAssetDataUri("/images/services/oog-2.jpg"),
    oog3: resolveAssetDataUri("/images/services/oog-3.jpg"),
    oog4: resolveAssetDataUri("/images/services/oog-4.jpg"),
    oog5: resolveAssetDataUri("/images/services/oog-5.jpg"),
    dkkdPage1: resolveAssetDataUri("/images/profile/dkkd-page1.jpg"),
    dkkdPage2: resolveAssetDataUri("/images/profile/dkkd-page2.jpg"),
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
    heroSubHeadline: sanitizePdfText(heroData?.subHeadline || DEFAULT_HOME_HERO.subHeadline),
    openLetterParagraphs,
    visionTitle: aboutData?.visionTitle || "TẦM NHÌN CHIẾN LƯỢC",
    visionText: sanitizePdfText(
      aboutData?.visionMission?.vision ||
        aboutData?.visionText ||
        DEFAULT_ABOUT_CONTENT.visionText
    ),
    missionTitle: aboutData?.missionTitle || "SỨ MỆNH PHỤNG SỰ",
    missionText: sanitizePdfText(
      aboutData?.visionMission?.mission ||
        aboutData?.missionText ||
        DEFAULT_ABOUT_CONTENT.missionText
    ),
    stats,
    whyUsTitle: sanitizePdfText(whyUsData?.heading || whyUsData?.title || DEFAULT_HOME_WHY_US.title),
    whyUsDescription: sanitizePdfText(whyUsData?.description || DEFAULT_HOME_WHY_US.description),
    whyUsItems,
    ecosystemHeading: sanitizePdfText(aboutData?.ecosystemHeading || DEFAULT_ABOUT_CONTENT.ecosystemHeading),
    ecosystemDesc: sanitizePdfText(aboutData?.ecosystemDesc || DEFAULT_ABOUT_CONTENT.ecosystemDesc),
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
