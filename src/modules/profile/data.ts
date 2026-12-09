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
  tLoc,
} from "@/data/site-content";
import { DEFAULT_COMPANY_INFO } from "@/lib/constants";

export type BrochureLocale = "vi" | "en" | "zh";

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
  locale: BrochureLocale;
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

function sanitizeWorkingHours(locale: BrochureLocale): string {
  if (locale === "en") return "24/7 Border Gate & Dispatch Field Operations";
  if (locale === "zh") return "口岸现场与车船运力 24/7 全天候调度值守";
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
    .replace(/50 辆集装箱甩挂车队与海运驳船/g, "自营集装箱甩挂车队与海运驳船")
    .replace(/50 辆自营集装箱车队及/g, "自营集装箱车队及")
    .replace(/50 辆自营集装箱牵引车/g, "自营集装箱牵引车")
    .replace(/50 辆集装箱牵引车/g, "自营集装箱牵引车")
    .replace(/50 辆现代化集装箱牵引车/g, "现代化集装箱牵引车")
    .replace(/50 辆集装箱车队/g, "自营集装箱车队")
    .replace(/Direct Ownership of 50 Container Trucks/gi, "Owned Container Tractor Fleet")
    .replace(/fleet of 50 container trucks/gi, "dedicated container fleet")
    .replace(/dispatches 50 modern container tractors/gi, "dispatches modern container tractors")
    .replace(/dispatches 50 container tractors/gi, "dispatches owned container tractors")
    .replace(/50 Directly Owned Tractor Units/gi, "Directly Owned Container Tractors")
    .replace(/50 container tractors/gi, "owned container tractors")
    .replace(/50 Container Fleet/gi, "Owned Container Fleet")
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
  locale?: BrochureLocale;
}): Promise<BrochureData> {
  const locale: BrochureLocale =
    options?.locale === "en" || options?.locale === "zh" ? options.locale : "vi";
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
    locale === "en"
      ? COMPANY_INFO.companyName.en
      : locale === "zh"
      ? COMPANY_INFO.companyName.zh
      : settings.companyName || contactData?.companyName || COMPANY_INFO.companyName.vi;
  const shortName = settings.shortName || COMPANY_INFO.shortName;
  const tagline =
    locale === "en"
      ? heroData?.sloganEn || COMPANY_INFO.slogan.en
      : locale === "zh"
      ? heroData?.sloganZh || COMPANY_INFO.slogan.zh
      : settings.tagline || heroData?.slogan || COMPANY_INFO.slogan.vi;
  const taxCode = settings.taxCode || contactData?.taxCode || COMPANY_INFO.taxCode;
  const legalRep = settings.legalRep || contactData?.legalRep || COMPANY_INFO.legalRep;
  const hotline = settings.hotline || contactData?.hotline || COMPANY_INFO.hotline;
  const email = settings.email || contactData?.email || COMPANY_INFO.email;
  const headquarters =
    locale === "vi"
      ? settings.headquarters ||
        (typeof contactData?.headquarters === "string"
          ? contactData.headquarters
          : contactData?.headquarters?.address) ||
        COMPANY_INFO.headquarters.vi
      : tLoc(COMPANY_INFO.headquarters, locale);
  const branchLangSon =
    locale === "vi"
      ? settings.branchLangSon ||
        settings.borderHuuNghiTanThanh ||
        contactData?.branchLangSon ||
        DEFAULT_COMPANY_INFO.borderHuuNghiTanThanh
      : tLoc(OFFICE_STATIONS[1].address, locale);
  const branchHaiPhong =
    locale === "vi"
      ? settings.branchHaiPhong ||
        contactData?.branchHaiPhong ||
        DEFAULT_COMPANY_INFO.branchHaiPhong
      : tLoc(OFFICE_STATIONS[2].address, locale);
  const branchCoTo =
    locale === "vi"
      ? settings.branchCoTo ||
        settings.portCoTo ||
        contactData?.branchCoTo ||
        DEFAULT_COMPANY_INFO.portCoTo
      : tLoc(OFFICE_STATIONS[3].address, locale);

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
    const def = DEFAULT_HOME_STATS[idx];
    const rawNum = String(s?.num || def.num).trim();
    if (idx === 1) {
      if (locale === "en") {
        return {
          num: "OWNED",
          unit: "TRACTORS",
          label: "Container Fleet",
          sub: "20ft/40ft/45ft boxes, flatbeds & lowboys for direct Door-to-Door haulage",
        };
      }
      if (locale === "zh") {
        return {
          num: "自营车队",
          unit: "牵引重卡",
          label: "集装箱牵引车队",
          sub: "20/40/45尺柜车、重型平板与低平板直发，门到门准时交付",
        };
      }
      return {
        num: "CHÍNH CHỦ",
        unit: "ĐẦU KÉO",
        label: "Đầu Kéo Container",
        sub: "Đáp ứng đủ vỏ 20ft/40ft/45ft, moóc sàn, moóc lùn giao thẳng Door-to-Door",
      };
    }
    if (locale === "en") {
      const enNum = idx === 2 ? "Co To" : idx === 3 ? "Transit" : rawNum;
      return {
        num: enNum,
        unit: idx === 0 ? "GATES" : idx === 2 ? "BARGES" : "SEALED",
        label: sanitizePdfText(def.labelEn || def.label),
        sub: sanitizePdfText(def.subEn || def.sub),
      };
    }
    if (locale === "zh") {
      const zhNum = idx === 2 ? "姑苏海运" : idx === 3 ? "合规过境" : rawNum;
      return {
        num: zhNum,
        unit: idx === 0 ? "口岸" : idx === 2 ? "驳船" : "封条",
        label: sanitizePdfText(def.labelZh || def.label),
        sub: sanitizePdfText(def.subZh || def.sub),
      };
    }
    const num = idx === 2 && rawNum === "ĐỘI TÀU" ? "Cô Tô" : rawNum;
    return {
      num,
      unit: sanitizePdfText(s?.unit || def.unit),
      label: sanitizePdfText(s?.label || def.label),
      sub: sanitizePdfText(s?.sub || def.sub),
    };
  });

  const rawGates = Array.isArray(borderGatesData?.gates)
    ? borderGatesData.gates
    : [];
  const borderGates: BrochureGate[] = BORDER_GATES.map((base, idx) => {
    const dynamicGate = rawGates[idx];
    if (locale === "vi") {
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
    }
    return {
      code: base.code,
      province: tLoc(base.province, locale),
      name: tLoc(base.name, locale),
      corridor: tLoc(base.corridor, locale),
      clearanceTime: tLoc(base.clearanceTime, locale),
      cargoFocus: sanitizePdfText(tLoc(base.cargoFocus, locale)),
      summary: sanitizePdfText(tLoc(base.summary, locale)),
      highwayLink: tLoc(base.highwayLink, locale),
    };
  });

  const localizedEcoNames: Record<BrochureLocale, string[]> = {
    vi: ["CÔNG TY TNHH LOGISTICS GT", "KHỐI VẬN TẢI ĐƯỜNG BỘ GT", "VẬN TẢI CÔ TÔ"],
    en: ["GT LOGISTICS CO., LTD", "GT ROAD FLEET DIVISION", "VAN TAI CO TO MARINE"],
    zh: ["GT 物流有限责任公司", "GT 公路集装箱车队", "姑苏海运成员企业"],
  };

  const ecosystem: BrochureEcosystemUnit[] = ECOSYSTEM_UNITS.map((unit, idx) => {
    const dyn = Array.isArray(aboutData?.ecosystem)
      ? aboutData.ecosystem[idx]
      : null;
    const rawName =
      locale === "vi"
        ? sanitizePdfText(dyn?.unit || unit.name)
        : localizedEcoNames[locale][idx] || unit.name;
    const metric = idx === 1 ? "24/7" : unit.metric;
    const metricLabel =
      idx === 1
        ? locale === "en"
          ? "Owned container tractors"
          : locale === "zh"
          ? "全天候调度自有集装箱车队"
          : "Đầu kéo container chính chủ"
        : sanitizePdfText(tLoc(unit.metricLabel, locale));
    return {
      tag: sanitizePdfText(locale === "vi" ? dyn?.tag || unit.tag.vi : tLoc(unit.tag, locale)),
      name: rawName,
      role: sanitizePdfText(locale === "vi" ? dyn?.role || unit.role.vi : tLoc(unit.role, locale)),
      desc: sanitizePdfText(locale === "vi" ? dyn?.desc || unit.desc.vi : tLoc(unit.desc, locale)),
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
      shortTitle: sanitizePdfText(tLoc(svc.shortTitle, locale)),
      title: sanitizePdfText(locale === "vi" ? dbMatch?.title || svc.title.vi : tLoc(svc.title, locale)),
      shortDesc: sanitizePdfText(
        locale === "vi" ? dbMatch?.shortDesc || svc.shortDesc.vi : tLoc(svc.shortDesc, locale)
      ),
      lead: sanitizePdfText(tLoc(svc.lead, locale)),
      capabilities: svc.capabilities.map((cap, cIdx) => ({
        title: sanitizePdfText(
          locale === "vi"
            ? customFeatures?.[cIdx]?.title || cap.title.vi
            : tLoc(cap.title, locale)
        ),
        desc: sanitizePdfText(
          locale === "vi"
            ? customFeatures?.[cIdx]?.desc || cap.desc.vi
            : tLoc(cap.desc, locale)
        ),
      })),
      highlights: svc.highlights.map((h) => sanitizePdfText(tLoc(h, locale))),
      image: svc.image,
      imageCaption: sanitizePdfText(tLoc(svc.imageCaption, locale)),
    };
  });

  const whyUsItems: Array<{ title: string; desc: string }> =
    locale === "vi"
      ? (Array.isArray(whyUsData?.items) && whyUsData.items.length >= 4
          ? whyUsData.items.slice(0, 4)
          : DEFAULT_HOME_WHY_US.items
        ).map((it: any) => ({
          title: sanitizePdfText(it.title || ""),
          desc: sanitizePdfText(it.desc || ""),
        }))
      : DEFAULT_HOME_WHY_US.items.slice(0, 4).map((it) => ({
          title: sanitizePdfText(locale === "en" ? it.titleEn : it.titleZh),
          desc: sanitizePdfText(locale === "en" ? it.descEn : it.descZh),
        }));

  const p1 = sanitizePdfText(
    locale === "en"
      ? aboutData?.paragraphs?.[0]?.en || DEFAULT_ABOUT_CONTENT.paragraphs[0].en
      : locale === "zh"
      ? aboutData?.paragraphs?.[0]?.zh || DEFAULT_ABOUT_CONTENT.paragraphs[0].zh
      : aboutData?.p1 || aboutData?.paragraphs?.[0]?.vi || DEFAULT_ABOUT_CONTENT.paragraphs[0].vi
  );
  const p2 = sanitizePdfText(
    locale === "en"
      ? aboutData?.paragraphs?.[1]?.en || DEFAULT_ABOUT_CONTENT.paragraphs[1].en
      : locale === "zh"
      ? aboutData?.paragraphs?.[1]?.zh || DEFAULT_ABOUT_CONTENT.paragraphs[1].zh
      : aboutData?.p2 || aboutData?.paragraphs?.[1]?.vi || DEFAULT_ABOUT_CONTENT.paragraphs[1].vi
  );

  const openLetterParagraphs =
    locale === "en"
      ? [
          p1,
          p2,
          "With our integrated ecosystem uniting GT Logistics (parent customs hub), GT Road Fleet Division (owned container tractors), and Van Tai Co To (marine vessels & deck barges), we control every link from HS classification and C/O Form E auditing to VNACCS filing, Door-to-Door trucking, and Co To island barge deliveries.",
          "Our steadfast commitment is 100% official customs compliance, same-day vehicle release, transparent VAT invoicing, and 24/7 field readiness across Mong Cai, Huu Nghi, Tan Thanh, Chi Ma, and Hai Phong Port. We look forward to partnering in your sustainable growth!",
        ]
      : locale === "zh"
      ? [
          p1,
          p2,
          "依托 GT 物流母公司（关务与总运营中心）、GT 公路集装箱车队（自营现代牵引车队）与姑苏海运（海岛货轮及驳船）三大板块协同闭环，我们全面掌控从 HS 归类筹划、Form E 原产地证审核、VNACCS 报关到门到门陆运及姑苏海岛交付的每一项环节。",
          "GT 物流始终坚守 100% 正贸合规通关、当天查验放行、价格体系透明以及全天候驻守芒街、友谊关、新清、峙马与海防港区的服务承诺，期待成为贵司值得信赖的长期跨境供应链合作伙伴！",
        ]
      : [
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

  const pillars =
    locale === "en"
      ? [
          {
            title: "4 Border Gates & Island Reach",
            bullets: [
              "Mong Cai Gate (Bac Luan 2 & Ka Long) linked straight to Dongxing and Van Don Expressway.",
              "Huu Nghi Gate (Lang Son): industrial machinery, high-tech electronics & ASEAN bonded transit.",
              "Tan Thanh & Chi Ma Gates: green-lane agricultural quarantine & garment fabric compliance.",
              "Dedicated cargo vessels & barges from Van Don / Cam Pha to every Co To island pier.",
            ],
          },
          {
            title: "Owned Truck Fleet & Marine Barges",
            bullets: [
              "Directly owned container tractors (20ft/40ft/45ft), flatbeds, lowboys & high-side rigs.",
              "Direct Door-to-Door gate-to-factory delivery with zero intermediate transshipment.",
              "Co To vessels & barges hauling sand, stone, cement, steel rebar & heavy earthmovers.",
              "24/7 live GPS telemetry paired with 100% comprehensive cargo liability coverage.",
            ],
          },
          {
            title: "Official Customs & Complex Cargo",
            bullets: [
              "100% legal Vietnam–China trade compliance with verified VAT invoicing & C/O Form E.",
              "Out-of-gauge project machinery & electronically sealed cross-border transit cargo.",
              "Precursor chemical permits, MSDS audits & National Single Window regulatory filings.",
              "Expedited Formaldehyde & aromatic amine lab testing for hundreds of textile containers.",
            ],
          },
        ]
      : locale === "zh"
      ? [
          {
            title: "四大战略口岸与海岛全覆盖",
            bullets: [
              "芒街国际口岸（北仑二桥及卡隆）直连东兴与云屯高速动脉。",
              "友谊关国际口岸（谅山）：工业生产线、电子器件及东盟保税过境专线。",
              "新清与峙马口岸：生鲜果蔬绿色检疫通道及服装面料快速查验通关。",
              "云屯/锦普陆港直达姑苏大岛、小岛、清麟岛的全航线自航驳船。",
            ],
          },
          {
            title: "自营集卡车队与姑苏海运运力",
            bullets: [
              "直营 20/40/45 尺集装箱牵引车及平板、低平板、高栏等全套半挂特种车。",
              "口岸查验放行后门到门直抵客户厂区仓库，彻底消除二次倒箱损耗。",
              "姑苏货轮与工程驳船稳健承运砂石、水泥、钢材及挖掘机等重型机械。",
              "全车船 24/7 实时 GPS 轨迹监控，全额投保货物运输责任险。",
            ],
          },
          {
            title: "正贸清关与疑难特种货专精",
            bullets: [
              "严格遵循中越正贸法规，足额开具增值税发票并高效审理 Form E 优惠原产地证。",
              "实战精通超限大件工程机械（OOG）及海关电子封条监管跨境转关运输。",
              "专业代办前体化学品审批、MSDS 合规审核与国家单一窗口申报流程。",
              "高效跟进服装面料甲醛与芳香胺快检出证，月均放行数百个纺织货柜。",
            ],
          },
        ]
      : [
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

  const localizedCities: Record<BrochureLocale, string[]> = {
    vi: OFFICE_STATIONS.map((s) => s.city),
    en: ["Mong Cai", "Lang Son & Gates", "Hai Phong", "Co To Island"],
    zh: ["芒街总部", "谅山四大口岸", "海防港口", "姑苏群岛"],
  };

  return {
    locale,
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
    workingHours: sanitizeWorkingHours(locale),
    headquarters,
    branchLangSon,
    branchHaiPhong,
    branchCoTo,
    heroSubHeadline: sanitizePdfText(
      locale === "en"
        ? heroData?.subHeadlineEn || DEFAULT_HOME_HERO.subHeadlineEn
        : locale === "zh"
        ? heroData?.subHeadlineZh || DEFAULT_HOME_HERO.subHeadlineZh
        : heroData?.subHeadline || DEFAULT_HOME_HERO.subHeadline
    ),
    openLetterParagraphs,
    visionTitle:
      locale === "en"
        ? "STRATEGIC VISION"
        : locale === "zh"
        ? "战略愿景规划"
        : aboutData?.visionTitle || "TẦM NHÌN CHIẾN LƯỢC",
    visionText: sanitizePdfText(
      locale === "en"
        ? "To become Northern Vietnam's premier multimodal logistics enterprise, seamlessly bridging cross-border Vietnam–China trucking with Co To island marine freight."
        : locale === "zh"
        ? "立志成为越南北部领先的多式联运综合供应链企业，完美衔接中越跨境陆运干线与北部湾海岛船运服务。"
        : aboutData?.visionMission?.vision ||
            aboutData?.visionText ||
            DEFAULT_ABOUT_CONTENT.visionText
    ),
    missionTitle:
      locale === "en"
        ? "CORE MISSION"
        : locale === "zh"
        ? "企业核心使命"
        : aboutData?.missionTitle || "SỨ MỆNH PHỤNG SỰ",
    missionText: sanitizePdfText(
      locale === "en"
        ? "To simplify complex customs rules and deliver dependable specialized cargo and island barge solutions that lower freight costs and drive partner growth."
        : locale === "zh"
        ? "化繁为简打通各类海关申报难点，凭借强韧的陆海运力护航特种货物与海岛建设工程，助推合作客户降本增效。"
        : aboutData?.visionMission?.mission ||
            aboutData?.missionText ||
            DEFAULT_ABOUT_CONTENT.missionText
    ),
    stats,
    whyUsTitle: sanitizePdfText(
      locale === "en"
        ? DEFAULT_HOME_WHY_US.titleEn
        : locale === "zh"
        ? DEFAULT_HOME_WHY_US.titleZh
        : whyUsData?.heading || whyUsData?.title || DEFAULT_HOME_WHY_US.title
    ),
    whyUsDescription: sanitizePdfText(
      locale === "en"
        ? DEFAULT_HOME_WHY_US.descriptionEn
        : locale === "zh"
        ? DEFAULT_HOME_WHY_US.descriptionZh
        : whyUsData?.description || DEFAULT_HOME_WHY_US.description
    ),
    whyUsItems,
    ecosystemHeading: sanitizePdfText(
      locale === "en"
        ? "GT Closed-Loop Logistics Ecosystem"
        : locale === "zh"
        ? "GT 一体化闭合跨境物流生态链"
        : aboutData?.ecosystemHeading || DEFAULT_ABOUT_CONTENT.ecosystemHeading
    ),
    ecosystemDesc: sanitizePdfText(
      locale === "en"
        ? "Close coordination across three core units delivers end-to-end control from northern land borders to offshore islands."
        : locale === "zh"
        ? "三大核心专业板块紧密联动形成合力，实现从北部陆路口岸到偏远海岛全链条自主可控。"
        : aboutData?.ecosystemDesc || DEFAULT_ABOUT_CONTENT.ecosystemDesc
    ),
    ecosystem,
    officeStations: OFFICE_STATIONS.map((station, idx) => ({
      id: station.id,
      city: localizedCities[locale][idx] || station.city,
      role: tLoc(station.role, locale),
      address:
        locale === "vi" && idx === 0
          ? contactData?.offices?.[0]?.address || headquarters
          : locale === "vi" && idx === 1
          ? contactData?.offices?.[1]?.address || branchLangSon
          : locale === "vi" && idx === 2
          ? contactData?.offices?.[2]?.address || branchHaiPhong
          : locale === "vi" && idx === 3
          ? contactData?.offices?.[3]?.address || branchCoTo
          : tLoc(station.address, locale),
      note: tLoc(station.note, locale),
    })),
    borderGatesHeading:
      locale === "en"
        ? DEFAULT_BORDER_GATES.headingEn
        : locale === "zh"
        ? DEFAULT_BORDER_GATES.headingZh
        : borderGatesData?.heading || DEFAULT_BORDER_GATES.heading,
    borderGatesDesc:
      locale === "en"
        ? DEFAULT_BORDER_GATES.descriptionEn
        : locale === "zh"
        ? DEFAULT_BORDER_GATES.descriptionZh
        : borderGatesData?.description || DEFAULT_BORDER_GATES.description,
    borderGates,
    services,
    partners,
    pillars,
    generatedYear: String(new Date().getFullYear()),
    assets,
  };
}
