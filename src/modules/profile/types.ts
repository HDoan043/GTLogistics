import type {
  AboutPartnerItem,
  AboutPillarItem,
  BorderGateCms,
  EcosystemUnit,
  GlobalCompanyConfig,
  LocalizedText,
  OfficeStation,
  ServiceItemCms,
} from "@/modules/content/types";
import type { IconKey } from "./icons";

export interface ProfileEcosystemUnit extends EcosystemUnit {
  id?: string;
}

export interface ProfileTocItem {
  id: string;
  label: LocalizedText;
  sub: LocalizedText;
  page: string;
}

export interface ProfileStatItem {
  id: string;
  num: LocalizedText;
  unit: LocalizedText;
  label: LocalizedText;
  sub: LocalizedText;
}

export interface ProfileStrategyItem {
  id: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ProfileIconCardItem {
  id: string;
  icon: IconKey;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ProfileProcessStepItem {
  id: string;
  num: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ProfileOrgDeptItem {
  id: string;
  name: LocalizedText;
  sub1: LocalizedText;
  sub2: LocalizedText;
}

export interface ProfileOrgStatItem {
  id: string;
  num: string;
  desc: LocalizedText;
}

export interface ProfileEqRingItem {
  id: string;
  icon: IconKey;
  label: LocalizedText;
}

export interface ProfileGalleryItem {
  id: string;
  image: string;
  caption: LocalizedText;
}

export interface ProfileSpecItem {
  id: string;
  val: LocalizedText;
  lbl: LocalizedText;
}

export interface ProfileCustomPage {
  id: string;
  pageTitle: LocalizedText;
  subtitle: LocalizedText;
  layout: "diagram" | "gallery";
  summary: LocalizedText;
  steps: Array<{
    id: string;
    num: string;
    title: LocalizedText;
    desc: LocalizedText;
  }>;
  images: Array<{
    id: string;
    src: string;
    caption: LocalizedText;
  }>;
}

export interface ProfileAssetsConfig {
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
}

export interface CompanyProfileCms {
  // Running header & cover
  runningHeaderBrand: LocalizedText;
  runningHeaderTitle: LocalizedText;
  coverYearPrefix: LocalizedText;
  coverH1Solid: LocalizedText;
  coverH1Stroke: LocalizedText;
  coverMetaRight: LocalizedText;

  // Page 02 TOC
  tocTitle: LocalizedText;
  tocSub: LocalizedText;
  tocHeroCaption: LocalizedText;
  tocEntries: ProfileTocItem[];

  // Page 03 Open Letter
  openLetterTitle: LocalizedText;
  openLetterSub: LocalizedText;
  openLetterSalutation: LocalizedText;
  openLetterGreeting: LocalizedText;
  openLetterParagraphs: LocalizedText[];
  openLetterHighlightTail: LocalizedText;
  openLetterClosing: LocalizedText;
  openLetterSignOff: LocalizedText;
  openLetterRole: LocalizedText;

  // Page 04 Company Info
  companyInfoTitle: LocalizedText;
  companyFields: {
    nameTitle: LocalizedText;
    tradeNameLabel: LocalizedText;
    taxLabel: LocalizedText;
    hqTitle: LocalizedText;
    hqLabel: LocalizedText;
    gatesLabel: LocalizedText;
    hotlineTitle: LocalizedText;
    // Separate corporate phone label from 24/7 dispatch hotline label (Test.md S2)
    companyPhoneLabel: LocalizedText;
    dispatchLabel: LocalizedText;
    portalTitle: LocalizedText;
    portsTitle: LocalizedText;
    haiPhongLabel: LocalizedText;
    coToLabel: LocalizedText;
    repTitle: LocalizedText;
    directorLabel: LocalizedText;
    ecosystemLabel: LocalizedText;
    ecosystemValue: LocalizedText;
  };
  legalBadgeEyebrow: LocalizedText;
  legalBadgeNote: LocalizedText;

  // Page 05 DKKD
  dkkdTitle: LocalizedText;
  dkkdSubPrefix: LocalizedText;

  // Page 06 Ecosystem
  ecoTitle: LocalizedText;
  ecoDesc: LocalizedText;
  ecosystem: ProfileEcosystemUnit[];
  ecoHubCapsule: LocalizedText;
  ecoLowerRibbon: LocalizedText;
  ecoQuoteSub: LocalizedText;

  // Page 07 KPI & Pillars
  stats: ProfileStatItem[];
  pillarsTitle: LocalizedText;
  pillarsSubtitle: LocalizedText;
  pillarsBadge: LocalizedText;
  pillars: AboutPillarItem[];

  // Page 08 Vision, Mission & Strategies
  vmHeadingLead: LocalizedText;
  vmHeadingAccent: LocalizedText;
  visionTitle: LocalizedText;
  visionText: LocalizedText;
  missionTitle: LocalizedText;
  missionText: LocalizedText;
  vmStrategyTitle: LocalizedText;
  vmStrategies: ProfileStrategyItem[];

  // Page 09 Core Values
  coreValuesTitle: LocalizedText;
  coreValues: ProfileIconCardItem[];

  // Page 10 Why Us Matrix
  whyUsHeading: LocalizedText;
  whyUsDescription: LocalizedText;
  whyMatrixItems: ProfileIconCardItem[];

  // Page 11 Quality & Process Flowchart
  qmHeading: LocalizedText;
  qmSteps: ProfileProcessStepItem[];
  qmQuotePrimary: LocalizedText;
  qmQuoteSecondary: LocalizedText;

  // Page 12 Organization Chart & Staff
  orgHeading: LocalizedText;
  orgDirectorTitle: LocalizedText;
  orgDirectorSubTail: LocalizedText;
  orgDepts: ProfileOrgDeptItem[];
  orgStats: ProfileOrgStatItem[];
  orgBannerTitle: LocalizedText;
  orgBannerBullets: LocalizedText[];
  orgBannerClosing: LocalizedText;

  // Page 13 Fleet & Marine Hardware
  eqTitle: LocalizedText;
  eqDesc: LocalizedText;
  eqRings: ProfileEqRingItem[];
  eqGallery: ProfileGalleryItem[];

  // Page 14-17 Service Sheets & Gates
  svc1Eyebrow: LocalizedText;
  svc1Heading: LocalizedText;
  svc1GatesTitle: LocalizedText;
  svc1GatesRegion: LocalizedText;
  borderGates: BorderGateCms[];

  svc2Eyebrow: LocalizedText;
  svc2Heading: LocalizedText;
  svc2Specs: ProfileSpecItem[];
  svc2FooterRoute: LocalizedText;
  svc2FooterWorkshop: LocalizedText;

  svc3Eyebrow: LocalizedText;
  svc3Heading: LocalizedText;
  svc3Photo1Caption: LocalizedText;
  svc3Photo2Caption: LocalizedText;

  svc4Tag: LocalizedText;
  svc4Eyebrow: LocalizedText;
  svc4Heading: LocalizedText;
  svc4MidRibbon: LocalizedText;

  services: ServiceItemCms[];

  // Page 18 Partners & Appreciation
  partnersTitle: LocalizedText;
  partners: AboutPartnerItem[];
  thanksHeading: LocalizedText;
  thanksPara1Suffix: LocalizedText;
  thanksPara2: LocalizedText;
  thanksHotlineTitle: LocalizedText;

  // Page 19 Back Cover
  backCoverTitleLight: LocalizedText;
  backCoverTitleBold: LocalizedText;
  backLabels: {
    hq: LocalizedText;
    gates: LocalizedText;
    companyPhone: LocalizedText;
    hotline: LocalizedText;
    tax: LocalizedText;
    email: LocalizedText;
    website: LocalizedText;
  };

  // Extra user-added pages
  customPages: ProfileCustomPage[];

  // Brochure Asset Paths
  assets: ProfileAssetsConfig;
}

export interface CompanyProfileStudioBundle {
  profile: CompanyProfileCms;
  globalConfig: GlobalCompanyConfig;
  contactStations: OfficeStation[];
  profileVersion: string;
}
