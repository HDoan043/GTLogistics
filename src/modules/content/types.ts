import type {
  BorderGate,
  EcosystemUnit,
  LocalizedText,
  OfficeStation,
  ServiceDetail,
} from "@/data/site-content";

export type { BorderGate, EcosystemUnit, LocalizedText, OfficeStation, ServiceDetail };

// Custom legal dossier row editable in Visual Studio and synced to Settings, Contact, Footer & PDF
export interface CompanyLegalItem {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
  kind?: "text" | "tel" | "email" | "url";
}

export interface GlobalCompanyConfig {
  companyName: string;
  companyNameEn: string;
  companyNameZh: string;
  tagline: string;
  taglineEn: string;
  taglineZh: string;
  footerDesc: string;
  footerDescEn: string;
  footerDescZh: string;
  taxCode: string;
  legalRep: string;
  legalRepEn?: string;
  legalRepZh?: string;
  // Separate official corporate phone from 24/7 dispatch hotline so editing one never overwrites the other
  companyPhone: string;
  hotline: string;
  zaloPhone: string;
  email: string;
  workingHours: string;
  workingHoursEn: string;
  workingHoursZh: string;
  headquarters: string;
  headquartersEn: string;
  headquartersZh: string;
  branchLangSon: string;
  branchLangSonEn?: string;
  branchLangSonZh?: string;
  branchHaiPhong: string;
  branchHaiPhongEn?: string;
  branchHaiPhongZh?: string;
  branchCoTo: string;
  branchCoToEn?: string;
  branchCoToZh?: string;
  logoUrl: string;
  profileVersion?: string;
  legalExtraItems?: CompanyLegalItem[];
  hiddenLegalKeys?: string[];
}

export interface HeroMetricCard {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
}

export interface HomeHeroCms {
  corridorLine: LocalizedText;
  headline: LocalizedText;
  subHeadline: LocalizedText;
  btnQuote: LocalizedText;
  btnCallPrefix: LocalizedText;
  btnProfile: LocalizedText;
  posterImage: string;
  videoWebm: string;
  videoMp4: string;
  metrics: HeroMetricCard[];
}

export interface HomeServiceBullet {
  id: string;
  slug: string;
  title: LocalizedText;
  desc: LocalizedText;
  href: string;
}

export interface HomeServicesCms {
  titleLead: LocalizedText;
  titleAccent: LocalizedText;
  description: LocalizedText;
  bullets: HomeServiceBullet[];
  btnDetail: LocalizedText;
  btnQuote: LocalizedText;
  imageTop: string;
  imageMain: string;
  imageCorner: string;
}

export interface BorderGateCms extends BorderGate {
  shortName?: LocalizedText;
  image?: string;
}

export interface BorderGatesCms {
  titleLead: LocalizedText;
  titleAccent: LocalizedText;
  description: LocalizedText;
  btnQuoteGate: LocalizedText;
  btnStations: LocalizedText;
  gates: BorderGateCms[];
}

export interface HomeWhyUsCms {
  titleLead: LocalizedText;
  titleAccent: LocalizedText;
  description: LocalizedText;
  bgImage: string;
  items: Array<{
    id: string;
    title: LocalizedText;
    desc: LocalizedText;
  }>;
}

export interface HomeNewsCms {
  titleLead: LocalizedText;
  titleAccent: LocalizedText;
  btnAll: LocalizedText;
  readMoreLabel: LocalizedText;
}

export interface QuotePanelCms {
  title: LocalizedText;
  description: LocalizedText;
  hotlineLabel: LocalizedText;
  slaText: LocalizedText;
  securityText: LocalizedText;
  formTitle: LocalizedText;
  formSubtitle: LocalizedText;
}

export interface AboutPartnerItem {
  id: string;
  name: string;
  category: string;
  logo: string;
}

export interface AboutPillarItem {
  id: string;
  title: LocalizedText;
  bullets: LocalizedText[];
}

export interface AboutCms {
  breadcrumb: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  btnQuote: LocalizedText;
  introHeading: LocalizedText;
  introParagraphs: LocalizedText[];
  hqLabel: LocalizedText;
  heritageMainImage: string;
  heritageInsetImage: string;
  vmHeading: LocalizedText;
  vmDesc: LocalizedText;
  visionTitle: LocalizedText;
  visionImage: string;
  visionQuote: LocalizedText;
  visionFooter: LocalizedText;
  missionTitle: LocalizedText;
  missionImage: string;
  missionQuote: LocalizedText;
  missionFooter: LocalizedText;
  ecosystemHeading: LocalizedText;
  ecosystemDesc: LocalizedText;
  ecosystemBgImage: string;
  pillarsHeading: LocalizedText;
  pillarsDesc: LocalizedText;
  pillars: AboutPillarItem[];
  partnersHeading: LocalizedText;
  partnersDesc: LocalizedText;
  partnersCountLabel: LocalizedText;
  partners: AboutPartnerItem[];
}

export interface ServiceProcessStep {
  id: string;
  step: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ServiceStackPhoto {
  src: string;
  alt: string;
  pos?: string;
}

export interface ServiceItemCms extends ServiceDetail {
  cardImage: string;
  cardPos?: string;
  stackImages: ServiceStackPhoto[];
  ctaLabel?: LocalizedText;
}

export interface ServicesPageCms {
  breadcrumb: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  processSteps: ServiceProcessStep[];
  overviewHeading: LocalizedText;
  overviewDesc: LocalizedText;
  ctaHeading: LocalizedText;
  ctaDesc: LocalizedText;
  btnQuote: LocalizedText;
  items: ServiceItemCms[];
}

export interface NewsPageCms {
  breadcrumb: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  allCategoryLabel: LocalizedText;
  readMoreLabel: LocalizedText;
}

export interface QuotePageCms {
  breadcrumb: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroTruckImage: string;
  presets: Array<{
    key: string;
    iconName: "Truck" | "FileCheck" | "ShieldCheck" | "Ship";
    label: LocalizedText;
  }>;
}

export interface ContactCms {
  breadcrumb: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  directorPhoto: string;
  ctaCallPrefix: LocalizedText;
  ctaQuoteLabel: LocalizedText;
  hotlineCardLabel: LocalizedText;
  emailCardLabel: LocalizedText;
  pdfButtonLabel: LocalizedText;
  legalHeading: LocalizedText;
  cardCompanyLabel: LocalizedText;
  cardCompanySub: LocalizedText;
  cardTaxLabel: LocalizedText;
  cardTaxSub: LocalizedText;
  cardRepLabel: LocalizedText;
  cardRepSub: LocalizedText;
  cardCompanyPhoneLabel: LocalizedText;
  cardCompanyPhoneSub: LocalizedText;
  cardHotlineLegalLabel: LocalizedText;
  cardHotlineLegalSub: LocalizedText;
  cardEmailLegalLabel: LocalizedText;
  cardEmailLegalSub: LocalizedText;
  stationsHeading: LocalizedText;
  photo1: string;
  photo2: string;
  stations: OfficeStation[];
}

export interface VisualStudioBundle {
  globalConfig: GlobalCompanyConfig;
  homeHero: HomeHeroCms;
  homeServices: HomeServicesCms;
  borderGates: BorderGatesCms;
  homeWhyUs: HomeWhyUsCms;
  ecosystemUnits: EcosystemUnit[];
  homeNews: HomeNewsCms;
  quotePanel: QuotePanelCms;
  about: AboutCms;
  servicesPage: ServicesPageCms;
  newsPage: NewsPageCms;
  quotePage: QuotePageCms;
  contact: ContactCms;
}
