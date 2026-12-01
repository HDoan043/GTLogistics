"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, ShieldCheck, Truck, FileCheck, Ship, Check, Pause, Play } from "lucide-react";
import { useLanguage, formatDisplayDate } from "@/lib/i18n/context";
import {
  COMPANY_INFO,
  SERVICES,
  ECOSYSTEM_UNITS,
  tLoc,
  localizeCategory,
  cleanTel,
} from "@/data/site-content";
import { CorridorSelector } from "@/components/home/CorridorSelector";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";

const ICON_MAP = {
  FileCheck,
  Truck,
  ShieldCheck,
  Ship,
};

export interface SerializedPostSummary {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  titleZh?: string | null;
  excerpt: string;
  excerptEn?: string | null;
  excerptZh?: string | null;
  coverImage: string;
  category: string;
  publishedAt: string;
  authorName?: string | null;
}

export interface SerializedService {
  slug: string;
  title: string;
  titleEn?: string | null;
  titleZh?: string | null;
  shortDesc: string;
  shortDescEn?: string | null;
  shortDescZh?: string | null;
  bannerImage?: string | null;
}

interface HomeViewProps {
  settings: Record<string, string>;
  heroData: any;
  statsData: any[];
  whyUsData: any;
  borderGatesData: any;
  dbServices: SerializedService[];
  latestPosts: SerializedPostSummary[];
}

export function HomeView({
  settings,
  heroData,
  statsData,
  whyUsData,
  borderGatesData,
  dbServices,
  latestPosts,
}: HomeViewProps) {
  const { locale } = useLanguage();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      vid.pause();
      setVideoPaused(true);
    } else {
      vid.play().catch(() => {});
    }
  }, []);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  const displayHotline = settings.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);

  const defaultMetrics = [
    {
      value: "50+",
      label:
        locale === "zh"
          ? "自营集装箱牵引车"
          : locale === "en"
          ? "Owned container tractors"
          : "Đầu kéo container chính chủ",
    },
    {
      value: "04",
      label:
        locale === "zh"
          ? "北部战略口岸现场值守"
          : locale === "en"
          ? "Border gates staffed 24/7"
          : "Cửa khẩu trọng điểm trực 24/7",
    },
    {
      value: "100%",
      label:
        locale === "zh"
          ? "正贸报关及 Form E"
          : locale === "en"
          ? "Official customs & Form E"
          : "Thông quan chính ngạch",
    },
    {
      value: locale === "zh" ? "姑苏群岛" : "Cô Tô",
      label:
        locale === "zh"
          ? "货运轮船与工程驳船"
          : locale === "en"
          ? "Dedicated island barges"
          : "Đội tàu & sà lan biển đảo",
    },
  ];

  const heroMetrics = defaultMetrics.map((def, idx) => {
    const stat = Array.isArray(statsData) ? statsData[idx] : null;
    if (!stat) return def;
    const rawNum = stat.num ? String(stat.num).trim() : def.value;
    const value =
      idx === 2 && rawNum === "ĐỘI TÀU"
        ? locale === "zh"
          ? "姑苏群岛"
          : "Cô Tô"
        : rawNum;
    const customLabel =
      locale === "zh"
        ? stat.labelZh || def.label
        : locale === "en"
        ? stat.labelEn || def.label
        : stat.label || def.label;
    return { value, label: customLabel };
  });

  const defaultProofPoints =
    locale === "zh"
      ? [
          {
            title: "自营 50 辆拖车与海运驳船",
            desc: "自有运力直接派车，旺季运价稳定，杜绝中间倒手加价。",
          },
          {
            title: "四大口岸实时协同分流",
            desc: "根据查验排队动态在芒街、友谊关、新清、峙马间灵活调度。",
          },
          {
            title: "专攻超限设备、过境与化工品",
            desc: "成熟处理超限大件、电子封条过境、危化品单证及面料甲醛检测。",
          },
          {
            title: "当天清关放行，点到点直发",
            desc: "口岸放行后车辆直发客户工厂，大幅削减堆存与压夜成本。",
          },
        ]
      : locale === "en"
      ? [
          {
            title: "Direct ownership of 50 tractors and marine barges",
            desc: "Full asset control keeps freight rates stable through peak season with zero broker layers.",
          },
          {
            title: "Dynamic routing across four border gates",
            desc: "Switch shipments cleanly between Mong Cai, Huu Nghi, Tan Thanh, and Chi Ma based on live lane queues.",
          },
          {
            title: "Built for OOG machinery, transit, chemicals, and fabrics",
            desc: "Proven field compliance on oversized lowboy rigs, sealed ASEAN transit, MSDS filings, and lab fabric tests.",
          },
          {
            title: "Same-day customs release straight to your plant",
            desc: "Containers clear border inspection and haul directly to destination warehouses without yard storage waste.",
          },
        ]
      : [
          {
            title: "Chính chủ 50 xe container và đội tàu sà lan",
            desc: "Chủ động hoàn toàn phương tiện đường bộ lẫn đường biển, giữ cước ổn định ngay cả mùa cao điểm.",
          },
          {
            title: "Điều phối linh hoạt 4 cửa khẩu phía Bắc",
            desc: "Chuyển luồng nhanh giữa Móng Cái, Hữu Nghị, Tân Thanh và Chi Ma tùy tình trạng thông quan thực tế.",
          },
          {
            title: "Xử lý trọn gói hàng khó và hàng chuyên ngành",
            desc: "Dày dạn kinh nghiệm với hàng quá khổ quá tải, quá cảnh kẹp chì, hóa chất MSDS và kiểm định vải dệt may.",
          },
          {
            title: "Giải phóng xe trong ngày, kéo thẳng về kho",
            desc: "Thông quan nhanh tại bãi cửa khẩu và giao Door-to-Door tới nhà máy, triệt tiêu phí lưu bãi.",
          },
        ];

  const proofPoints = defaultProofPoints.map((def, idx) => {
    const dbItem = Array.isArray(whyUsData?.items) ? whyUsData.items[idx] : null;
    if (!dbItem) return def;
    return {
      title:
        locale === "zh"
          ? dbItem.titleZh || def.title
          : locale === "en"
          ? dbItem.titleEn || def.title
          : dbItem.title || def.title,
      desc:
        locale === "zh"
          ? dbItem.descZh || def.desc
          : locale === "en"
          ? dbItem.descEn || def.desc
          : dbItem.desc || def.desc,
    };
  });

  return (
    <div className="flex flex-col">
      {/* 1. HERO: Full-bleed Twilight Port Video Stage dissolving softly behind editorial typography */}
      <section className="relative overflow-hidden bg-[#061326] text-white">
        {/* Background Live Video Stage (anchored right & blended smoothly under text) */}
        <div
          aria-hidden="true"
          className="hero-media-enter pointer-events-none absolute inset-0 lg:left-[18%] overflow-hidden hero-video-blend"
        >
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/hero/hero-port-poster.webp"
            className="h-full w-full object-cover object-[70%_46%] scale-[1.03] saturate-[1.08] contrast-[1.04]"
          >
            <source src="/videos/hero-logistics.webm" type="video/webm" />
            <source src="/videos/hero-logistics.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Multi-stop directional contrast scrim ensuring crisp legibility over motion */}
        <div aria-hidden="true" className="hero-scrim-overlay pointer-events-none absolute inset-0" />

        {/* Foreground Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-14 sm:pb-12 min-h-0 lg:min-h-[630px] flex flex-col justify-between gap-6 sm:gap-10">
          {/* Top-right Video Motion Control (accessibility pause/play) */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={toggleHeroVideo}
              aria-pressed={videoPaused}
              aria-label={
                videoPaused
                  ? locale === "zh"
                    ? "播放背景视频"
                    : locale === "en"
                    ? "Play background video"
                    : "Phát video nền"
                  : locale === "zh"
                  ? "暂停背景视频"
                  : locale === "en"
                  ? "Pause background video"
                  : "Tạm dừng video nền"
              }
              className="pressable inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#061428]/70 hover:bg-[#0c2342]/90 backdrop-blur-md border border-white/20 text-xs font-medium text-slate-200 shadow-sm"
            >
              {videoPaused ? (
                <Play className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              )}
              <span>
                {videoPaused
                  ? locale === "zh"
                    ? "播放画面"
                    : locale === "en"
                    ? "Play motion"
                    : "Phát nền"
                  : locale === "zh"
                  ? "暂停画面"
                  : locale === "en"
                  ? "Pause motion"
                  : "Tạm dừng"}
              </span>
            </button>
          </div>

          {/* Left Editorial Headline & Primary Actions */}
          <div className="max-w-2xl space-y-6 my-auto">
            <div className="space-y-4">
              <h1 className="hero-stagger-1 text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.08] tracking-tight drop-shadow-[0_2px_20px_rgba(6,19,38,0.75)]">
                {locale === "zh"
                  ? "中越跨境公路运输、正规清关与姑苏海岛船运"
                  : locale === "en"
                  ? "Vietnam–China Cross-Border Freight & Co\u00A0To Island Shipping"
                  : "Vận tải liên vận Việt – Trung, hải quan chính ngạch & tàu sà lan Cô\u00A0Tô"}
              </h1>

              <p className="hero-stagger-2 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[56ch] drop-shadow-[0_1px_12px_rgba(6,19,38,0.65)]">
                {locale === "zh"
                  ? heroData?.subHeadlineZh ||
                    "在芒街、友谊关、新清、峙马四大口岸提供正贸清关与自营 50 辆集装箱车队直达运输，并运营陆地直达姑苏群岛的重型驳船航线。"
                  : locale === "en"
                  ? heroData?.subHeadlineEn ||
                    "Official customs clearance across Mong Cai, Huu Nghi, Tan Thanh, and Chi Ma paired with our 50-tractor container fleet and dedicated barges to Co To Island."
                  : heroData?.subHeadline ||
                    "Giải pháp thông quan trọn gói tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma cùng đội xe 50 đầu kéo container chính chủ và tuyến tàu sà lan ra toàn bộ quần đảo Cô Tô."}
              </p>
            </div>

            {/* Direct CTA Actions */}
            <div className="hero-stagger-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/quote"
                className="pressable group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D95B00] hover:bg-[#EA6A12] text-white text-sm font-semibold shadow-lg shadow-amber-950/40"
              >
                <span>
                  {locale === "zh"
                    ? heroData?.btnQuoteZh || "15分钟内获取运费报价"
                    : locale === "en"
                    ? heroData?.btnQuoteEn || "Get route quote in 15 mins"
                    : heroData?.btnQuote || "Nhận báo giá trong 15 phút"}
                </span>
                <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" aria-hidden="true" />
              </Link>

              <div className="hero-cta-gradient-border p-[1px] rounded-lg shadow-lg shadow-slate-950/35">
                <a
                  href={`tel:${telHref}`}
                  className="pressable w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[7px] bg-[#07182f]/85 hover:bg-[#0d2647]/95 backdrop-blur-md text-white text-sm font-semibold tabular-nums"
                >
                  <Phone className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span>
                    {locale === "zh"
                      ? `调度热线 ${displayHotline}`
                      : locale === "en"
                      ? `Call dispatch ${displayHotline}`
                      : `Gọi điều vận ${displayHotline}`}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Floating Luminous Gradient-Bordered Operational Telemetry Dock */}
          <div className="hero-stagger-4 hero-gradient-border p-[1px] rounded-2xl shadow-2xl shadow-slate-950/50">
            <div className="bg-[#061428]/80 backdrop-blur-md rounded-[15px] px-4 py-4 pr-12 sm:px-8 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 sm:gap-x-6 lg:gap-0 lg:divide-x lg:divide-white/15">
              {heroMetrics.map((m, i) => (
                <div key={i} className={i === 0 ? "lg:pr-6" : "lg:px-6"}>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200/90 mt-1 leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Architectural Gradient Horizon Border */}
        <div aria-hidden="true" className="hero-horizon-rule w-full relative z-10" />
      </section>

      {/* 2. CORE SERVICES: Clean 2x2 Architectural Grid on Paper Surface */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-rule">
            <div className="space-y-2.5 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-maritime">
                {locale === "zh"
                  ? "四大核心物流与关务解决方案"
                  : locale === "en"
                  ? "Four integrated freight and customs capabilities"
                  : "Giải pháp tiếp vận đường bộ, hải quan và biển đảo"}
              </h2>
              <p className="text-slateink text-base leading-relaxed max-w-[60ch]">
                {locale === "zh"
                  ? "从标准集装箱正贸通关到超限工程机械与海岛驳船，全程直营履约。"
                  : locale === "en"
                  ? "From routine container clearance to oversized project cargo and offshore island barge runs."
                  : "Từ lô hàng container tiêu chuẩn tới thiết bị siêu trường siêu trọng và sà lan ra đảo Cô\u00A0Tô."}
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-gantry transition-colors shrink-0"
            >
              <span>
                {locale === "zh"
                  ? "查看全部服务详情"
                  : locale === "en"
                  ? "Explore all services"
                  : "Xem chi tiết toàn bộ dịch vụ"}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-x border-b border-rule divide-y md:divide-y-0 md:grid-rows-2">
            {SERVICES.map((svc, idx) => {
              const Icon = ICON_MAP[svc.iconName];
              const dbSvc = dbServices.find((s) => s.slug === svc.slug);
              const svcTitle =
                locale === "zh"
                  ? dbSvc?.titleZh || svc.title.zh
                  : locale === "en"
                  ? dbSvc?.titleEn || svc.title.en
                  : dbSvc?.title || svc.title.vi;
              const svcDesc =
                locale === "zh"
                  ? dbSvc?.shortDescZh || svc.shortDesc.zh
                  : locale === "en"
                  ? dbSvc?.shortDescEn || svc.shortDesc.en
                  : dbSvc?.shortDesc || svc.shortDesc.vi;

              const borderClasses =
                idx === 0
                  ? "md:border-r md:border-b border-rule"
                  : idx === 1
                  ? "md:border-b border-rule"
                  : idx === 2
                  ? "md:border-r border-rule"
                  : "";

              return (
                <Link
                  key={svc.slug}
                  href={`/services#${svc.anchor}`}
                  className={`pressable-card group p-6 sm:p-8 flex flex-col justify-between gap-6 hover:bg-mineral/70 ${borderClasses}`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                    <div className="sm:col-span-5">
                      <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-rule bg-slate-200">
                        <Image
                          src={svc.image}
                          alt={svcTitle}
                          fill
                          loading="lazy"
                          className={`object-cover hover-media-zoom ${
                            svc.slug === "van-chuyen-hang-dac-thu"
                              ? "object-[50%_62%]"
                              : "object-center"
                          }`}
                          sizes="(max-width: 768px) 100vw, 240px"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-7 space-y-2.5">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt">
                        <Icon className="w-4 h-4 text-gantry" aria-hidden="true" />
                        <span>{tLoc(svc.shortTitle, locale)}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-maritime group-hover:text-cobalt transition-colors leading-snug">
                        {svcTitle}
                      </h3>
                      <p className="text-sm text-slateink leading-relaxed">{svcDesc}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-semibold text-maritime group-hover:text-cobalt">
                    <span>{tLoc(svc.highlights[0], locale)}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-gantry hover-arrow-nudge" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BORDER GATE CORRIDOR SELECTOR */}
      <CorridorSelector borderGatesData={borderGatesData} />

      {/* 4. MARITIME NAVY FLEET & ECOSYSTEM BAND */}
      <section className="bg-maritime text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                {locale === "zh"
                  ? "自有车队与生态联运实力"
                  : locale === "en"
                  ? "Owned trucks, owned barges, single accountability"
                  : "Chủ động đội 50 xe đầu kéo và tàu sà lan biển đảo"}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                {locale === "zh"
                  ? whyUsData?.descriptionZh ||
                    "GT 物流、越福物流与姑苏海运构成陆海闭环运营体，直接把控时效、运价与货物安全。"
                  : locale === "en"
                  ? whyUsData?.descriptionEn ||
                    "GT Logistics, Viet Phuc Logistics, and Van Tai Co To operate as one closed-loop network across land borders and offshore islands."
                  : whyUsData?.description ||
                    "Sự kết hợp giữa Logistics GT, Việt Phúc Logistics và Vận Tải Cô Tô giúp kiểm soát toàn trình từ bãi cửa khẩu tới nhà máy hoặc bến đảo."}
              </p>

              <ul className="space-y-3.5 pt-2">
                {proofPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-gantry text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">{pt.title}</div>
                      <div className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-0.5">
                        {pt.desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <RevealFigure>
                <figure className="border border-white/20 rounded-xl overflow-hidden bg-slate-900 shadow-lg">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/about/fleet_showcase_wide.webp"
                      alt="Toàn cảnh đội xe đầu kéo container và đội ngũ lái xe Việt Phúc Logistics"
                      fill
                      loading="lazy"
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                  <figcaption className="px-5 py-3 bg-[#07162b] border-t border-white/15 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      {locale === "zh"
                        ? "越福物流自营集装箱车队与驾驶员团队集结实景"
                        : locale === "en"
                        ? "Viet Phuc Logistics tractor fleet and driver crew at staging depot"
                        : "Đội ngũ lái xe và dàn đầu kéo container chính chủ tập kết tại bãi"}
                    </span>
                    <Link
                      href="/about"
                      className="pressable text-amber-300 hover:text-amber-200 font-semibold inline-flex items-center gap-1"
                    >
                      <span>
                        {locale === "zh" ? "查看企业档案" : locale === "en" ? "Company profile" : "Hồ sơ năng lực"}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </figcaption>
                </figure>
              </RevealFigure>
            </div>
          </div>

          {/* 3-Entity Ecosystem Open Architectural Ledger */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/20">
            {ECOSYSTEM_UNITS.map((unit) => (
              <div key={unit.name} className="space-y-3 md:pr-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/15">
                  <span className="text-xs font-semibold text-amber-300">
                    {tLoc(unit.tag, locale)}
                  </span>
                  <span className="font-display text-xl font-extrabold text-white tabular-nums">
                    {unit.metric}
                  </span>
                </div>
                <div>
                  <h3 translate="no" className="text-base font-bold text-white">
                    {unit.name}
                  </h3>
                  <p className="text-xs text-sky-300 font-medium mt-0.5">
                    {tLoc(unit.role, locale)}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {tLoc(unit.desc, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST OPERATIONAL UPDATES (Real PostgreSQL Posts) */}
      <section className="bg-paper py-16 sm:py-20 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-rule">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-maritime">
                {locale === "zh"
                  ? "通关指南与口岸动态"
                  : locale === "en"
                  ? "Border updates and customs guides"
                  : "Cẩm nang nghiệp vụ và tin tức cửa khẩu"}
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-gantry transition-colors"
            >
              <span>
                {locale === "zh" ? "浏览全部文章" : locale === "en" ? "All articles" : "Xem toàn bộ bài viết"}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            {latestPosts.map((post) => {
              const title =
                locale === "zh"
                  ? post.titleZh || post.title
                  : locale === "en"
                  ? post.titleEn || post.title
                  : post.title;
              const excerpt =
                locale === "zh"
                  ? post.excerptZh || post.excerpt
                  : locale === "en"
                  ? post.excerptEn || post.excerpt
                  : post.excerpt;

              return (
                <Link
                  key={post.slug}
                  href={`/news/${post.slug}`}
                  className="pressable-card group flex flex-col justify-between gap-4 pb-4 border-b border-rule md:border-b-0"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full bg-slate-200 rounded-lg overflow-hidden border border-rule">
                      <SafeMediaImage
                        src={post.coverImage}
                        alt={title}
                        fill
                        loading="lazy"
                        className="object-cover object-center hover-media-zoom"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slateink">
                        <span className="font-semibold text-cobalt">
                          {localizeCategory(post.category, locale)}
                        </span>
                        <time dateTime={post.publishedAt} className="tabular-nums">
                          {formatDisplayDate(post.publishedAt, locale)}
                        </time>
                      </div>
                      <h3 className="text-base font-bold text-maritime group-hover:text-cobalt transition-colors leading-snug line-clamp-2">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slateink line-clamp-2 leading-relaxed">
                        {excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-200 text-xs font-semibold text-gantry inline-flex items-center justify-between">
                    <span>
                      {locale === "zh" ? "阅读全文" : locale === "en" ? "Read guide" : "Đọc chi tiết"}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 hover-arrow-nudge" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. QUOTE DISPATCH SECTION (Live PostgreSQL + Webhook Lead Form) */}
      <section className="bg-mineral py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel hotline={displayHotline} taxCode={settings.taxCode} />
        </div>
      </section>
    </div>
  );
}
