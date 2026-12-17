import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import QRCode from "qrcode";
import { unstable_noStore as noStore } from "next/cache";
import { getSiteSettings } from "@/modules/settings/actions";
import { COMPANY_INFO, OFFICE_STATIONS, tLoc } from "@/data/site-content";
import type { IconKey } from "./icons";
import { getCompanyProfileBundle } from "./actions";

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
  teamDetermination: string;
  officePerspective: string;
  directorLeadership: string;
  officeMainFloor: string;
  documentReview: string;
  fleetHorizontal: string;
  boardroomConference: string;
  missionMedallion: string;
  whyBottomPanorama: string;
  qmCenterLogo: string;
  qmBottomBg: string;
  eqWatermark: string;
  fleetScaleWide: string;
  fleetShowcaseWide: string;
  fleetVertical: string;
  fleetVerticalSvc2: string;
  cotoSeaBarge: string;
  cotoIslandFreight: string;
  cotoBargeCement: string;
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
  partnersBanner: string;
  backCoverFleet: string;
  qrSvg: string;
}

export interface BrochureCustomPageData {
  id: string;
  pageNumber: number;
  pageTitle: string;
  subtitle: string;
  layout: "diagram" | "gallery";
  summary: string;
  steps: Array<{ num: string; title: string; desc: string }>;
  images: Array<{ src: string; caption: string }>;
}

export interface BrochureData {
  locale: BrochureLocale;
  companyName: string;
  shortName: string;
  tagline: string;
  taglineEn: string;
  taxCode: string;
  legalRep: string;
  // Separate corporate phone + customizable legal dossier fields (Test.md S2)
  companyPhone: string;
  hotline: string;
  email: string;
  legalExtraItems: Array<{
    id: string;
    label: string;
    value: string;
    kind: "text" | "tel" | "email" | "url";
  }>;
  hiddenLegalKeys: string[];
  websiteUrl: string;
  websiteDisplay: string;
  websiteShort: string;
  workingHours: string;
  headquarters: string;
  branchLangSon: string;
  branchHaiPhong: string;
  branchCoTo: string;

  // Running & cover
  runningHeaderBrand: string;
  runningHeaderTitle: string;
  coverYearPrefix: string;
  coverH1Solid: string;
  coverH1Stroke: string;
  coverMetaRight: string;

  // Page 02 TOC
  tocTitle: string;
  tocSub: string;
  tocHeroCaption: string;
  tocEntries: Array<{ label: string; sub: string; page: string }>;

  // Page 03 Open Letter
  openLetterTitle: string;
  openLetterSub: string;
  openLetterSalutation: string;
  openLetterGreeting: string;
  openLetterParagraphs: string[];
  openLetterHighlightTail: string;
  openLetterClosing: string;
  openLetterSignOff: string;
  openLetterRole: string;

  // Page 04 Company Info
  companyInfoTitle: string;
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
    ecosystemValue: string;
  };
  legalBadgeEyebrow: string;
  legalBadgeNote: string;

  // Page 05 DKKD
  dkkdTitle: string;
  dkkdSubPrefix: string;

  // Page 06 Ecosystem
  ecosystemHeading: string;
  ecosystemDesc: string;
  ecosystem: BrochureEcosystemUnit[];
  ecoHubCapsule: string;
  ecoLowerRibbon: string;
  ecoQuoteSub: string;

  // Page 07 KPI & Pillars
  stats: BrochureStat[];
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillarsBadge: string;
  pillars: Array<{ title: string; bullets: string[] }>;

  // Page 08 Vision Mission & Strategy
  vmHeadingLead: string;
  vmHeadingAccent: string;
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionText: string;
  vmStrategyTitle: string;
  vmStrategies: Array<{ title: string; desc: string }>;

  // Page 09 Core Values
  coreValuesTitle: string;
  coreValues: Array<{ icon: IconKey; title: string; desc: string }>;

  // Page 10 Why Us
  whyUsTitle: string;
  whyUsDescription: string;
  whyUsMatrixItems: Array<{ icon: IconKey; title: string; desc: string }>;

  // Page 11 Process Flow
  qmHeading: string;
  qmSteps: Array<{ num: string; title: string; desc: string }>;
  qmQuotePrimary: string;
  qmQuoteSecondary: string;

  // Page 12 Org Chart
  orgHeading: string;
  orgDirectorTitle: string;
  orgDirectorSubTail: string;
  orgDepts: Array<{ name: string; sub1: string; sub2: string }>;
  orgStats: Array<{ num: string; desc: string }>;
  orgBannerTitle: string;
  orgBannerBullets: string[];
  orgBannerClosing: string;

  // Page 13 Fleet & Equipment
  eqTitle: string;
  eqDesc: string;
  eqRings: Array<{ icon: IconKey; label: string }>;
  eqGallery: Array<{ image: string; caption: string }>;

  // Page 14-17 Services & Gates
  svc1Eyebrow: string;
  svc1Heading: string;
  svc1GatesTitle: string;
  svc1GatesRegion: string;
  borderGates: BrochureGate[];

  svc2Eyebrow: string;
  svc2Heading: string;
  svc2Specs: Array<{ val: string; lbl: string }>;
  svc2FooterRoute: string;
  svc2FooterWorkshop: string;

  svc3Eyebrow: string;
  svc3Heading: string;
  svc3Photo1Caption: string;
  svc3Photo2Caption: string;

  svc4Tag: string;
  svc4Eyebrow: string;
  svc4Heading: string;
  svc4MidRibbon: string;

  services: BrochureService[];

  // Page 18 Partners & Appreciation
  partnersTitle: string;
  partners: BrochurePartner[];
  thanksHeading: string;
  thanksPara1Suffix: string;
  thanksPara2: string;
  thanksHotlineTitle: string;

  // Page 19 Back Cover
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

  officeStations: Array<{
    id: string;
    city: string;
    role: string;
    address: string;
    note: string;
  }>;

  customPages: BrochureCustomPageData[];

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
  const normalizedRef =
    assetRef && /^https?:\/\//i.test(assetRef) && fallbackRef ? fallbackRef : assetRef;

  const jpgTwin = normalizedRef.toLowerCase().endsWith(".webp")
    ? normalizedRef.replace(/\.webp$/i, ".jpg")
    : "";

  let diskPath = jpgTwin ? resolveDiskPath(jpgTwin) : "";
  if (!diskPath) {
    diskPath = resolveDiskPath(normalizedRef);
  }
  if (!diskPath && fallbackRef) {
    const fbTwin = fallbackRef.toLowerCase().endsWith(".webp")
      ? fallbackRef.replace(/\.webp$/i, ".jpg")
      : "";
    diskPath = (fbTwin ? resolveDiskPath(fbTwin) : "") || resolveDiskPath(fallbackRef);
  }
  if (!diskPath) {
    throw new Error(`Missing brochure asset: ${assetRef}`);
  }

  const stat = fs.statSync(diskPath);
  const mtimeKey = `${diskPath}:${stat.mtimeMs}`;
  const cached = assetCache.get(mtimeKey);
  if (cached) return cached;

  const mime = getMimeType(diskPath);
  const base64 = fs.readFileSync(diskPath).toString("base64");
  const uri = `data:${mime};base64,${base64}`;
  if (assetCache.size > 120) {
    assetCache.clear();
  }
  assetCache.set(mtimeKey, uri);
  return uri;
}

const LIVE_FALLBACK_SITE_URL = "https://logisticsgt.vn";

function sanitizeWorkingHours(locale: BrochureLocale): string {
  if (locale === "en") return "24/7 Border Gate & Dispatch Field Operations";
  if (locale === "zh") return "口岸现场与车船运力 24/7 全天候调度值守";
  return "Trực hiện trường cửa khẩu & điều vận 24/7";
}

function isUsablePublicUrl(candidate?: string): string {
  const trimmed = (candidate || "").trim().replace(/\/+$/, "");
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return "";
  if (/htc-logistics|logisticshtc|vercel\.app|localhost/i.test(trimmed)) {
    return "";
  }
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^\[|\]$/g, "").toLowerCase();
    // Reject bare IPv4/IPv6 hosts (e.g. 160.191.47.130, 127.0.0.1, ::1) and local hostnames
    // so generated PDF text and QR codes never burn a raw server IP (M2-04).
    if (
      !host ||
      host === "localhost" ||
      host.endsWith(".local") ||
      net.isIP(host) !== 0 ||
      /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ||
      host.includes(":")
    ) {
      return "";
    }
    return `${parsed.protocol}//${parsed.host}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return "";
  }
}

function normalizeWebsite(
  settingsUrl?: string,
  envUrl?: string,
  requestOrigin?: string
): { url: string; display: string; short: string } {
  // Prioritize configured non-IP websiteUrl setting -> NEXT_PUBLIC_SITE_URL -> non-IP requestOrigin -> fallback.
  // Evaluating envUrl ahead of requestOrigin guarantees NEXT_PUBLIC_SITE_URL wins over IP Host headers (M2-04).
  const resolved =
    isUsablePublicUrl(settingsUrl) ||
    isUsablePublicUrl(envUrl) ||
    isUsablePublicUrl(requestOrigin) ||
    LIVE_FALLBACK_SITE_URL;

  return {
    url: resolved,
    display: resolved,
    short: resolved.replace(/^https?:\/\//i, ""),
  };
}

export async function loadBrochureData(options?: {
  requestOrigin?: string;
  locale?: BrochureLocale;
}): Promise<BrochureData> {
  noStore();
  const locale: BrochureLocale =
    options?.locale === "en" || options?.locale === "zh" ? options.locale : "vi";

  const [settings, studioBundle] = await Promise.all([
    getSiteSettings(),
    getCompanyProfileBundle(),
  ]);

  const g = studioBundle.globalConfig;
  const p = studioBundle.profile;
  const stations = studioBundle.contactStations;

  const companyName =
    locale === "en" ? g.companyNameEn : locale === "zh" ? g.companyNameZh : g.companyName;
  const shortName = settings.shortName || COMPANY_INFO.shortName;
  const tagline = locale === "en" ? g.taglineEn : locale === "zh" ? g.taglineZh : g.tagline;
  const taxCode = g.taxCode;
  const legalRep =
    locale === "en"
      ? g.legalRepEn || g.legalRep
      : locale === "zh"
      ? g.legalRepZh || g.legalRep
      : g.legalRep;
  const hotline = g.hotline;
  const companyPhone = g.companyPhone || g.hotline;
  const email = g.email;
  const hiddenLegalKeys = Array.isArray(g.hiddenLegalKeys) ? g.hiddenLegalKeys : [];
  const legalExtraItems = (g.legalExtraItems || [])
    .map((item) => ({
      id: item.id,
      label: tLoc(item.label, locale),
      value: tLoc(item.value, locale),
      kind: (item.kind || "text") as "text" | "tel" | "email" | "url",
    }))
    .filter((it) => it.label || it.value);
  const workingHours =
    locale === "en"
      ? g.workingHoursEn || sanitizeWorkingHours("en")
      : locale === "zh"
      ? g.workingHoursZh || sanitizeWorkingHours("zh")
      : g.workingHours || sanitizeWorkingHours("vi");

  const headquarters =
    locale === "en" ? g.headquartersEn : locale === "zh" ? g.headquartersZh : g.headquarters;
  const branchLangSon =
    locale === "en"
      ? g.branchLangSonEn || tLoc(stations[1]?.address || OFFICE_STATIONS[1].address, "en")
      : locale === "zh"
      ? g.branchLangSonZh || tLoc(stations[1]?.address || OFFICE_STATIONS[1].address, "zh")
      : g.branchLangSon;
  const branchHaiPhong =
    locale === "en"
      ? g.branchHaiPhongEn || tLoc(stations[2]?.address || OFFICE_STATIONS[2].address, "en")
      : locale === "zh"
      ? g.branchHaiPhongZh || tLoc(stations[2]?.address || OFFICE_STATIONS[2].address, "zh")
      : g.branchHaiPhong;
  const branchCoTo =
    locale === "en"
      ? g.branchCoToEn || tLoc(stations[3]?.address || OFFICE_STATIONS[3].address, "en")
      : locale === "zh"
      ? g.branchCoToZh || tLoc(stations[3]?.address || OFFICE_STATIONS[3].address, "zh")
      : g.branchCoTo;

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

  const a = p.assets;
  const logoSource =
    a.logoTransparent && a.logoTransparent !== "/images/gt_logo.png"
      ? a.logoTransparent
      : g.logoUrl && g.logoUrl !== "/images/gt_logo.webp"
      ? g.logoUrl
      : "/images/gt_logo.png";

  const assets: BrochureAssets = {
    logoTransparent: resolveAssetDataUri(logoSource, "/images/gt_logo.png"),
    logoWhiteBg: resolveAssetDataUri(a.logoWhiteBg, "/images/gt_logo_white_bg.png"),
    coverFleet: resolveAssetDataUri(a.coverFleet, "/images/about/fleet_scale_wide.webp"),
    tocOfficeWide: resolveAssetDataUri(a.tocOfficeWide, "/images/vietphuc/hero_office_panoramic.jpg"),
    openLetterPort: resolveAssetDataUri(a.openLetterPort, "/images/hero/hero-port-poster.webp"),
    brandWallClose: resolveAssetDataUri(a.brandWallClose, "/images/vietphuc/hero_fleet_6k3a8950.jpg"),
    officeWorkstations: resolveAssetDataUri(a.officeWorkstations, "/images/vietphuc/office_workstations_wide.jpg"),
    teamDetermination: resolveAssetDataUri(a.teamDetermination, "/images/about/team_determination.webp"),
    officePerspective: resolveAssetDataUri(a.officePerspective, "/images/vietphuc/office_perspective.jpg"),
    directorLeadership: resolveAssetDataUri(a.directorLeadership, "/images/vietphuc/director_leadership.jpg"),
    officeMainFloor: resolveAssetDataUri(a.officeMainFloor, "/images/vietphuc/office_main_floor.jpg"),
    documentReview: resolveAssetDataUri(a.documentReview, "/images/vietphuc/customs_document_review.jpg"),
    fleetHorizontal: resolveAssetDataUri(a.fleetHorizontal, "/images/about/fleet_horizontal.jpg"),
    boardroomConference: resolveAssetDataUri(a.boardroomConference, "/images/vietphuc/boardroom_conference.jpg"),
    missionMedallion: resolveAssetDataUri(a.missionMedallion, "/images/vietphuc/office_workstations_wide.jpg"),
    whyBottomPanorama: resolveAssetDataUri(a.whyBottomPanorama, "/images/about/fleet_horizontal.jpg"),
    qmCenterLogo: resolveAssetDataUri(a.qmCenterLogo, "/images/gt_logo_white_bg.png"),
    qmBottomBg: resolveAssetDataUri(a.qmBottomBg, "/images/vietphuc/boardroom_conference.jpg"),
    eqWatermark: resolveAssetDataUri(a.eqWatermark, "/images/about/fleet_scale_wide.webp"),
    fleetScaleWide: resolveAssetDataUri(a.fleetScaleWide, "/images/about/fleet_scale_wide.webp"),
    fleetShowcaseWide: resolveAssetDataUri(a.fleetShowcaseWide, "/images/about/fleet_showcase_wide.jpg"),
    fleetVertical: resolveAssetDataUri(a.fleetVertical, "/images/about/fleet_vertical.jpg"),
    fleetVerticalSvc2: resolveAssetDataUri(a.fleetVerticalSvc2, "/images/about/fleet_vertical.jpg"),
    cotoSeaBarge: resolveAssetDataUri(a.cotoSeaBarge, "/images/about/coto_sea_barge.webp"),
    cotoIslandFreight: resolveAssetDataUri(a.cotoIslandFreight, "/images/about/coto_island_freight.webp"),
    cotoBargeCement: resolveAssetDataUri(a.cotoBargeCement, "/images/about/coto_sea_barge.webp"),
    customs1: resolveAssetDataUri(a.customs1, "/images/services/customs-1.jpg"),
    customs2: resolveAssetDataUri(a.customs2, "/images/services/customs-2.jpg"),
    customs3: resolveAssetDataUri(a.customs3, "/images/services/customs-3.jpg"),
    oog1: resolveAssetDataUri(a.oog1, "/images/services/oog-1.jpg"),
    oog2: resolveAssetDataUri(a.oog2, "/images/services/oog-2.jpg"),
    oog3: resolveAssetDataUri(a.oog3, "/images/services/oog-3.jpg"),
    oog4: resolveAssetDataUri(a.oog4, "/images/services/oog-4.jpg"),
    oog5: resolveAssetDataUri(a.oog5, "/images/services/oog-5.jpg"),
    dkkdPage1: resolveAssetDataUri(a.dkkdPage1, "/images/profile/dkkd-page1.jpg"),
    dkkdPage2: resolveAssetDataUri(a.dkkdPage2, "/images/profile/dkkd-page2.jpg"),
    partnersBanner: resolveAssetDataUri(a.partnersBanner, "/images/about/team_determination.webp"),
    backCoverFleet: resolveAssetDataUri(a.backCoverFleet, "/images/about/fleet_scale_wide.webp"),
    qrSvg,
  };

  return {
    locale,
    companyName,
    shortName,
    tagline,
    taglineEn: g.taglineEn,
    taxCode,
    legalRep,
    companyPhone,
    hotline,
    email,
    legalExtraItems,
    hiddenLegalKeys,
    websiteUrl,
    websiteDisplay,
    websiteShort,
    workingHours,
    headquarters,
    branchLangSon,
    branchHaiPhong,
    branchCoTo,

    runningHeaderBrand: tLoc(p.runningHeaderBrand, locale),
    runningHeaderTitle: tLoc(p.runningHeaderTitle, locale),
    coverYearPrefix: tLoc(p.coverYearPrefix, locale),
    coverH1Solid: tLoc(p.coverH1Solid, locale),
    coverH1Stroke: tLoc(p.coverH1Stroke, locale),
    coverMetaRight: tLoc(p.coverMetaRight, locale),

    tocTitle: tLoc(p.tocTitle, locale),
    tocSub: tLoc(p.tocSub, locale),
    tocHeroCaption: tLoc(p.tocHeroCaption, locale),
    tocEntries: p.tocEntries.map((it) => ({
      label: tLoc(it.label, locale),
      sub: tLoc(it.sub, locale),
      page: it.page,
    })),

    openLetterTitle: tLoc(p.openLetterTitle, locale),
    openLetterSub: tLoc(p.openLetterSub, locale),
    openLetterSalutation: tLoc(p.openLetterSalutation, locale),
    openLetterGreeting: tLoc(p.openLetterGreeting, locale),
    openLetterParagraphs: p.openLetterParagraphs.map((para) => tLoc(para, locale)),
    openLetterHighlightTail: tLoc(p.openLetterHighlightTail, locale),
    openLetterClosing: tLoc(p.openLetterClosing, locale),
    openLetterSignOff: tLoc(p.openLetterSignOff, locale),
    openLetterRole: tLoc(p.openLetterRole, locale),

    companyInfoTitle: tLoc(p.companyInfoTitle, locale),
    companyFields: {
      nameTitle: tLoc(p.companyFields.nameTitle, locale),
      tradeNameLabel: tLoc(p.companyFields.tradeNameLabel, locale),
      taxLabel: tLoc(p.companyFields.taxLabel, locale),
      hqTitle: tLoc(p.companyFields.hqTitle, locale),
      hqLabel: tLoc(p.companyFields.hqLabel, locale),
      gatesLabel: tLoc(p.companyFields.gatesLabel, locale),
      hotlineTitle: tLoc(p.companyFields.hotlineTitle, locale),
      companyPhoneLabel: tLoc(p.companyFields.companyPhoneLabel, locale),
      dispatchLabel: tLoc(p.companyFields.dispatchLabel, locale),
      portalTitle: tLoc(p.companyFields.portalTitle, locale),
      portsTitle: tLoc(p.companyFields.portsTitle, locale),
      haiPhongLabel: tLoc(p.companyFields.haiPhongLabel, locale),
      coToLabel: tLoc(p.companyFields.coToLabel, locale),
      repTitle: tLoc(p.companyFields.repTitle, locale),
      directorLabel: tLoc(p.companyFields.directorLabel, locale),
      ecosystemLabel: tLoc(p.companyFields.ecosystemLabel, locale),
      ecosystemValue: tLoc(p.companyFields.ecosystemValue, locale),
    },
    legalBadgeEyebrow: tLoc(p.legalBadgeEyebrow, locale),
    legalBadgeNote: tLoc(p.legalBadgeNote, locale),

    dkkdTitle: tLoc(p.dkkdTitle, locale),
    dkkdSubPrefix: tLoc(p.dkkdSubPrefix, locale),

    ecosystemHeading: tLoc(p.ecoTitle, locale),
    ecosystemDesc: tLoc(p.ecoDesc, locale),
    ecosystem: p.ecosystem.map((u) => ({
      tag: tLoc(u.tag, locale),
      name: tLoc(u.name, locale),
      role: tLoc(u.role, locale),
      desc: tLoc(u.desc, locale),
      metric: u.metric,
      metricLabel: tLoc(u.metricLabel, locale),
    })),
    ecoHubCapsule: tLoc(p.ecoHubCapsule, locale),
    ecoLowerRibbon: tLoc(p.ecoLowerRibbon, locale),
    ecoQuoteSub: tLoc(p.ecoQuoteSub, locale),

    stats: p.stats.map((s) => ({
      num: tLoc(s.num, locale),
      unit: tLoc(s.unit, locale),
      label: tLoc(s.label, locale),
      sub: tLoc(s.sub, locale),
    })),
    pillarsTitle: tLoc(p.pillarsTitle, locale),
    pillarsSubtitle: tLoc(p.pillarsSubtitle, locale),
    pillarsBadge: tLoc(p.pillarsBadge, locale),
    pillars: p.pillars.map((pl) => ({
      title: tLoc(pl.title, locale),
      bullets: pl.bullets.map((b) => tLoc(b, locale)),
    })),

    vmHeadingLead: tLoc(p.vmHeadingLead, locale),
    vmHeadingAccent: tLoc(p.vmHeadingAccent, locale),
    visionTitle: tLoc(p.visionTitle, locale),
    visionText: tLoc(p.visionText, locale),
    missionTitle: tLoc(p.missionTitle, locale),
    missionText: tLoc(p.missionText, locale),
    vmStrategyTitle: tLoc(p.vmStrategyTitle, locale),
    vmStrategies: p.vmStrategies.map((st) => ({
      title: tLoc(st.title, locale),
      desc: tLoc(st.desc, locale),
    })),

    coreValuesTitle: tLoc(p.coreValuesTitle, locale),
    coreValues: p.coreValues.map((cv) => ({
      icon: cv.icon,
      title: tLoc(cv.title, locale),
      desc: tLoc(cv.desc, locale),
    })),

    whyUsTitle: tLoc(p.whyUsHeading, locale),
    whyUsDescription: tLoc(p.whyUsDescription, locale),
    whyUsMatrixItems: p.whyMatrixItems.map((wm) => ({
      icon: wm.icon,
      title: tLoc(wm.title, locale),
      desc: tLoc(wm.desc, locale),
    })),

    qmHeading: tLoc(p.qmHeading, locale),
    qmSteps: p.qmSteps.map((st) => ({
      num: st.num,
      title: tLoc(st.title, locale),
      desc: tLoc(st.desc, locale),
    })),
    qmQuotePrimary: tLoc(p.qmQuotePrimary, locale),
    qmQuoteSecondary: tLoc(p.qmQuoteSecondary, locale),

    orgHeading: tLoc(p.orgHeading, locale),
    orgDirectorTitle: tLoc(p.orgDirectorTitle, locale),
    orgDirectorSubTail: tLoc(p.orgDirectorSubTail, locale),
    orgDepts: p.orgDepts.map((dp) => ({
      name: tLoc(dp.name, locale),
      sub1: tLoc(dp.sub1, locale),
      sub2: tLoc(dp.sub2, locale),
    })),
    orgStats: p.orgStats.map((os) => ({
      num: os.num,
      desc: tLoc(os.desc, locale),
    })),
    orgBannerTitle: tLoc(p.orgBannerTitle, locale),
    orgBannerBullets: p.orgBannerBullets.map((b) => tLoc(b, locale)),
    orgBannerClosing: tLoc(p.orgBannerClosing, locale),

    eqTitle: tLoc(p.eqTitle, locale),
    eqDesc: tLoc(p.eqDesc, locale),
    eqRings: p.eqRings.map((r) => ({
      icon: r.icon,
      label: tLoc(r.label, locale),
    })),
    eqGallery: p.eqGallery.map((gItem) => ({
      image: resolveAssetDataUri(gItem.image, "/images/about/fleet_horizontal.jpg"),
      caption: tLoc(gItem.caption, locale),
    })),

    svc1Eyebrow: tLoc(p.svc1Eyebrow, locale),
    svc1Heading: tLoc(p.svc1Heading, locale),
    svc1GatesTitle: tLoc(p.svc1GatesTitle, locale),
    svc1GatesRegion: tLoc(p.svc1GatesRegion, locale),
    borderGates: p.borderGates.map((gt) => ({
      code: gt.code,
      province: tLoc(gt.province, locale),
      name: tLoc(gt.name, locale),
      corridor: tLoc(gt.corridor, locale),
      clearanceTime: tLoc(gt.clearanceTime, locale),
      cargoFocus: tLoc(gt.cargoFocus, locale),
      summary: tLoc(gt.summary, locale),
      highwayLink: tLoc(gt.highwayLink, locale),
    })),

    svc2Eyebrow: tLoc(p.svc2Eyebrow, locale),
    svc2Heading: tLoc(p.svc2Heading, locale),
    svc2Specs: p.svc2Specs.map((sp) => ({
      val: tLoc(sp.val, locale),
      lbl: tLoc(sp.lbl, locale),
    })),
    svc2FooterRoute: tLoc(p.svc2FooterRoute, locale),
    svc2FooterWorkshop: tLoc(p.svc2FooterWorkshop, locale),

    svc3Eyebrow: tLoc(p.svc3Eyebrow, locale),
    svc3Heading: tLoc(p.svc3Heading, locale),
    svc3Photo1Caption: tLoc(p.svc3Photo1Caption, locale),
    svc3Photo2Caption: tLoc(p.svc3Photo2Caption, locale),

    svc4Tag: tLoc(p.svc4Tag, locale),
    svc4Eyebrow: tLoc(p.svc4Eyebrow, locale),
    svc4Heading: tLoc(p.svc4Heading, locale),
    svc4MidRibbon: tLoc(p.svc4MidRibbon, locale),

    services: p.services.map((svc, idx) => ({
      indexLabel: `0${idx + 1}`,
      slug: svc.slug,
      shortTitle: tLoc(svc.shortTitle, locale),
      title: tLoc(svc.title, locale),
      shortDesc: tLoc(svc.shortDesc, locale),
      lead: tLoc(svc.lead, locale),
      capabilities: svc.capabilities.map((cap) => ({
        title: tLoc(cap.title, locale),
        desc: tLoc(cap.desc, locale),
      })),
      highlights: svc.highlights.map((h) => tLoc(h, locale)),
      image: svc.cardImage || svc.image,
      imageCaption: tLoc(svc.imageCaption, locale),
    })),

    partnersTitle: tLoc(p.partnersTitle, locale),
    partners: p.partners.map((pt) => {
      const fallbackLogo = "/images/partners/neo-neon.png";
      return {
        name: String(pt.name || "").trim(),
        category: String(pt.category || "").trim(),
        logo: resolveAssetDataUri(pt.logo || fallbackLogo, fallbackLogo),
      };
    }),
    thanksHeading: tLoc(p.thanksHeading, locale),
    thanksPara1Suffix: tLoc(p.thanksPara1Suffix, locale),
    thanksPara2: tLoc(p.thanksPara2, locale),
    thanksHotlineTitle: tLoc(p.thanksHotlineTitle, locale),

    backCoverTitleLight: tLoc(p.backCoverTitleLight, locale),
    backCoverTitleBold: tLoc(p.backCoverTitleBold, locale),
    backLabels: {
      hq: tLoc(p.backLabels.hq, locale),
      gates: tLoc(p.backLabels.gates, locale),
      companyPhone: tLoc(p.backLabels.companyPhone, locale),
      hotline: tLoc(p.backLabels.hotline, locale),
      tax: tLoc(p.backLabels.tax, locale),
      email: tLoc(p.backLabels.email, locale),
      website: tLoc(p.backLabels.website, locale),
    },

    officeStations: stations.map((st) => ({
      id: st.id,
      city: tLoc(st.city, locale),
      role: tLoc(st.role, locale),
      address: tLoc(st.address, locale),
      note: tLoc(st.note, locale),
    })),

    customPages: p.customPages.map((cp, idx) => ({
      id: cp.id,
      pageNumber: 19 + idx,
      pageTitle: tLoc(cp.pageTitle, locale),
      subtitle: tLoc(cp.subtitle, locale),
      layout: cp.layout,
      summary: tLoc(cp.summary, locale),
      steps: cp.steps.map((s) => ({
        num: s.num,
        title: tLoc(s.title, locale),
        desc: tLoc(s.desc, locale),
      })),
      images: cp.images.map((im) => ({
        src: resolveAssetDataUri(im.src, "/images/about/fleet_horizontal.jpg"),
        caption: tLoc(im.caption, locale),
      })),
    })),

    generatedYear: String(new Date().getFullYear()),
    assets,
  };
}
