"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileDown, Phone, ShieldCheck, Truck, FileCheck, Ship, Check } from "lucide-react";
import { useLanguage, formatDisplayDate } from "@/lib/i18n/context";
import {
  COMPANY_INFO,
  SERVICES,
  ECOSYSTEM_UNITS,
  tLoc,
  localizeCategory,
  cleanTel,
} from "@/data/site-content";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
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

const SERVICE_SECONDARY_IMAGES: Record<string, { src: string; alt: string; position?: string }> = {
  "khai-bao-hai-quan-thong-quan": {
    src: "/images/vietphuc/customs_document_review.webp",
    alt: "Chuyên viên GT Logistics kiểm tra hồ sơ C/O Form E và tờ khai VNACCS",
    position: "object-[50%_35%]",
  },
  "van-tai-duong-bo-viet-trung": {
    src: "/images/about/sitrak_crossborder_truck.webp",
    alt: "Xe đầu kéo container chính chủ GT Logistics vận hành tuyến biên mậu",
    position: "object-[50%_58%]",
  },
  "van-chuyen-hang-dac-thu": {
    src: "/images/services/oog-3.webp",
    alt: "Vận chuyển thiết bị công trình và hàng quá khổ quá tải bằng moóc lùn",
  },
  "van-tai-bien-dao-co-to": {
    src: "/images/about/coto_island_freight.webp",
    alt: "Hoạt động tiếp nhận và xếp dỡ hàng hóa công trình ra đảo Cô Tô",
  },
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

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const startVideo = () => {
      vid.defaultMuted = true;
      vid.muted = true;
      vid.play().catch(() => {});
    };
    startVideo();
    vid.addEventListener("canplay", startVideo, { once: true });
    return () => {
      vid.removeEventListener("canplay", startVideo);
    };
  }, []);

  const displayHotline = settings.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);

  const pdfHref = `/api/company-profile/pdf?download=1&lang=${locale}`;
  const pdfDownloadName =
    locale === "zh"
      ? "GT物流企业能力手册.pdf"
      : locale === "en"
      ? "GT Logistics Company Profile.pdf"
      : "Hồ sơ năng lực Logistics GT.pdf";

  const defaultMetrics = [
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
      value: "50+",
      label:
        locale === "zh"
          ? "自营集装箱牵引车"
          : locale === "en"
          ? "Owned container tractors"
          : "Đầu kéo container chính chủ",
    },
    {
      value:
        locale === "zh" ? "姑苏海运" : locale === "en" ? "Co To Shipping" : "Vận tải Cô Tô",
      label:
        locale === "zh"
          ? "货运轮船与工程驳船"
          : locale === "en"
          ? "Dedicated island barges"
          : "Đội tàu & sà lan biển đảo",
    },
    {
      value:
        locale === "zh" ? "过境货物" : locale === "en" ? "Transit Cargo" : "Hàng quá cảnh",
      label:
        locale === "zh"
          ? "电子封条与正贸清关"
          : locale === "en"
          ? "Sealed transit & official clearance"
          : "Kẹp chì & thông quan chính ngạch",
    },
  ];

  const heroMetrics = defaultMetrics.map((def, idx) => {
    const stat = Array.isArray(statsData) ? statsData[idx] : null;
    if (!stat) return def;

    const rawNum = stat.num ? String(stat.num).trim() : def.value;
    const normalizedLower = rawNum.toLowerCase();

    if (
      rawNum === "100%" ||
      normalizedLower.includes("quá cảnh") ||
      normalizedLower.includes("transit")
    ) {
      return {
        value:
          locale === "zh" ? "过境货物" : locale === "en" ? "Transit Cargo" : "Hàng quá cảnh",
        label:
          locale === "zh"
            ? "电子封条与正贸清关"
            : locale === "en"
            ? "Sealed transit & official clearance"
            : "Kẹp chì & thông quan chính ngạch",
      };
    }

    if (
      rawNum === "ĐỘI TÀU" ||
      rawNum === "Cô Tô" ||
      rawNum === "姑苏群岛" ||
      normalizedLower.includes("cô tô") ||
      normalizedLower.includes("co to")
    ) {
      return {
        value:
          locale === "zh" ? "姑苏海运" : locale === "en" ? "Co To Shipping" : "Vận tải Cô Tô",
        label:
          locale === "zh"
            ? stat.labelZh || "货运轮船与工程驳船"
            : locale === "en"
            ? stat.labelEn || "Dedicated island barges"
            : stat.label || "Đội tàu & sà lan biển đảo",
      };
    }

    const customLabel =
      locale === "zh"
        ? stat.labelZh || def.label
        : locale === "en"
        ? stat.labelEn || def.label
        : stat.label || def.label;

    return { value: rawNum, label: customLabel };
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
      {/* 1. HERO: Full-bleed Autoplay Video Stage under Overlay Transparent Navbar + Dual Ocean Wave */}
      <section className="relative overflow-hidden bg-[#061C3B] text-white">
        <div
          aria-hidden="true"
          className="hero-media-enter pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Image
            src="/images/hero/hero-port-poster.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            quality={65}
            sizes="100vw"
            className="object-cover object-center scale-[1.02] saturate-[1.06] contrast-[1.04]"
          />
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/hero/hero-port-poster.webp"
            className="relative z-[1] h-full w-full object-cover object-center scale-[1.02] saturate-[1.06] contrast-[1.04]"
          >
            <source src="/videos/hero-logistics.webm" type="video/webm" />
            <source src="/videos/hero-logistics.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Thin uniform translucent blue glaze preserving full video clarity */}
        <div aria-hidden="true" className="hero-scrim-overlay pointer-events-none absolute inset-0 z-[2]" />

        {/* Foreground Content Container with top clearance under overlay navbar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32 sm:pt-36 sm:pb-40 lg:pb-48 min-h-0 lg:min-h-[700px] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <p
                  translate="no"
                  className="hero-stagger-1 border-l-2 border-[#D95B00] pl-3 text-xs sm:text-sm font-medium text-sky-200/95 tracking-wide"
                >
                  {locale === "zh"
                    ? "芒街 · 友谊关 · 新清 · 峙马 · 姑苏群岛"
                    : locale === "en"
                    ? "Mong Cai · Huu Nghi · Tan Thanh · Chi Ma · Co To Island"
                    : "Móng Cái · Hữu Nghị · Tân Thanh · Chi Ma · Đảo Cô Tô"}
                </p>

                <h1 className="hero-stagger-1 font-display text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-white leading-[1.08] tracking-tight drop-shadow-[0_2px_20px_rgba(6,19,38,0.72)]">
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

              <div className="hero-stagger-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/quote"
                  className="pressable group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-lg shadow-amber-950/40 transition-colors"
                >
                  <span>
                    {locale === "zh"
                      ? heroData?.btnQuoteZh || "15分钟内获取运费报价"
                      : locale === "en"
                      ? heroData?.btnQuoteEn || "Get route quote in 15 mins"
                      : heroData?.btnQuote || "Nhận báo giá trong 15 phút"}
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${telHref}`}
                  className="pressable inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 bg-[#07182f]/80 hover:bg-[#0d2647]/95 backdrop-blur-md text-white text-sm font-semibold shadow-lg shadow-slate-950/35 tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {locale === "zh"
                      ? `调度热线 ${displayHotline}`
                      : locale === "en"
                      ? `Call dispatch ${displayHotline}`
                      : `Gọi điều vận ${displayHotline}`}
                  </span>
                </a>

                <a
                  href={pdfHref}
                  download={pdfDownloadName}
                  className="pressable inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold shadow-lg shadow-slate-950/25 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-sky-300 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {locale === "zh"
                      ? "下载企业能力手册 (PDF)"
                      : locale === "en"
                      ? "Logistics GT Profile (PDF)"
                      : "Hồ sơ năng lực Logistics GT"}
                  </span>
                </a>
              </div>
            </div>

            {/* Right 4 Staggered 3D Hero Capability Cards (04, 50+, Vận tải Cô Tô, Hàng quá cảnh) */}
            <div className="hero-stagger-4 lg:col-span-5 grid grid-cols-2 gap-3.5 sm:gap-4">
              {heroMetrics.map((m, i) => {
                const staggerClass =
                  i === 0
                    ? "lg:-translate-y-2 border-white/20"
                    : i === 1
                    ? "lg:translate-y-2 border-amber-300/35"
                    : i === 2
                    ? "lg:-translate-y-1 border-white/20"
                    : "lg:translate-y-3 border-amber-300/35";
                return (
                  <div
                    key={i}
                    className={`rounded-xl bg-[#07182f]/80 hover:bg-[#0a2346]/90 backdrop-blur-md border p-4 sm:p-5 shadow-[0_22px_48px_-14px_rgba(4,12,26,0.72)] transition-all ${staggerClass}`}
                  >
                    <div
                      className={`font-display font-extrabold tracking-tight tabular-nums leading-snug ${
                        m.value.length > 6
                          ? "text-lg sm:text-xl text-white"
                          : "text-2xl sm:text-3xl text-amber-300"
                      }`}
                    >
                      {m.value}
                    </div>
                    <div className="text-xs sm:text-[13px] text-slate-200/90 mt-1.5 leading-snug">
                      {m.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <OceanWaveDivider targetFill="#f4f6f8" tone="hero-to-light" />
      </section>

      {/* 2. CORE SERVICES: Soft Multi-Layered Alternating 3D Editorial Stage on Mineral */}
      <section className="relative bg-mineral pt-16 sm:pt-20 pb-20 sm:pb-28 overflow-x-clip">
        <SilkRibbonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-300/80">
            <div className="space-y-2.5 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-maritime tracking-tight">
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
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-16 lg:space-y-24 pt-12 sm:pt-14">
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

              const isEven = idx % 2 === 0;
              const isDarkNavy = idx === 1;
              const isCobalt = idx === 3;
              const isDarkCard = isDarkNavy || isCobalt;
              const secondaryPhoto = SERVICE_SECONDARY_IMAGES[svc.slug];

              const cardSurfaceClass = isDarkNavy
                ? "bg-maritime border border-white/15 text-white"
                : isCobalt
                ? "bg-[#04477C] border border-white/15 text-white"
                : "bg-paper border border-slate-200/90 text-maritime";

              return (
                <article
                  key={svc.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center"
                >
                  <div
                    className={`lg:col-span-7 relative ${
                      isEven ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`hidden lg:block absolute -top-4 bottom-8 rounded-2xl bg-blueprint-dots border border-cobalt/15 bg-cobalt/[0.03] ${
                        isEven ? "-left-4 right-12" : "-right-4 left-12"
                      }`}
                    />

                    <RevealFigure>
                      <div
                        className={`relative z-10 overflow-hidden rounded-2xl border-[5px] border-paper shadow-[0_24px_60px_-16px_rgba(11,31,58,0.20)] bg-slate-200 ${
                          isEven ? "frame-3d-tilt-left" : "frame-3d-tilt-right"
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={svc.image}
                            alt={svcTitle}
                            fill
                            loading="lazy"
                            className={`object-cover ${
                              svc.slug === "van-chuyen-hang-dac-thu"
                                ? "object-[50%_58%]"
                                : svc.slug === "van-tai-bien-dao-co-to"
                                ? "object-[50%_68%]"
                                : "object-center"
                            }`}
                            sizes="(max-width: 1024px) 100vw, 56vw"
                          />
                        </div>
                      </div>
                    </RevealFigure>

                    {secondaryPhoto && (
                      <div
                        className={`hidden sm:block relative z-20 -mt-16 w-44 md:w-52 rounded-xl border-4 border-paper shadow-[0_18px_40px_-10px_rgba(11,31,58,0.28)] overflow-hidden bg-slate-200 ${
                          isEven ? "ml-6 lg:ml-8" : "mr-6 lg:mr-8 ml-auto"
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={secondaryPhoto.src}
                            alt={secondaryPhoto.alt}
                            fill
                            loading="lazy"
                            className={`object-cover ${secondaryPhoto.position || "object-center"}`}
                            sizes="210px"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className={`lg:col-span-5 relative z-30 ${
                      isEven ? "lg:order-2 lg:-ml-10" : "lg:order-1 lg:-mr-10"
                    }`}
                  >
                    <div
                      className={`surface-3d-card rounded-2xl p-6 sm:p-8 space-y-5 relative overflow-hidden ${cardSurfaceClass}`}
                    >
                      <div
                        aria-hidden="true"
                        className={`h-1 inset-x-0 top-0 absolute ${
                          isDarkCard
                            ? "bg-gradient-to-r from-amber-400 via-[#D95B00] to-sky-400"
                            : "bg-gradient-to-r from-cobalt via-sky-500 to-[#D95B00]"
                        }`}
                      />

                      <div className="inline-flex items-center gap-2 text-xs font-semibold">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            isDarkCard ? "bg-white/10 text-amber-300" : "bg-mineral text-[#D95B00]"
                          }`}
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span className={isDarkCard ? "text-sky-200" : "text-cobalt"}>
                          {tLoc(svc.shortTitle, locale)}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <h3
                          className={`font-display text-xl sm:text-2xl font-bold leading-snug ${
                            isDarkCard ? "text-white" : "text-maritime"
                          }`}
                        >
                          {svcTitle}
                        </h3>
                        <p
                          className={`text-sm sm:text-[15px] leading-relaxed ${
                            isDarkCard ? "text-slate-200/95" : "text-slateink"
                          }`}
                        >
                          {svcDesc}
                        </p>
                      </div>

                      <ul
                        className={`space-y-2 pt-3 border-t text-xs sm:text-sm ${
                          isDarkCard ? "border-white/15 text-slate-200" : "border-slate-200 text-maritime"
                        }`}
                      >
                        {svc.highlights.slice(0, 2).map((hl, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isDarkCard ? "text-amber-300" : "text-[#D95B00]"
                              }`}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{tLoc(hl, locale)}</span>
                          </li>
                        ))}
                      </ul>

                      <div
                        className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                          isDarkCard ? "border-white/15" : "border-slate-200"
                        }`}
                      >
                        <Link
                          href={`/services#${svc.anchor}`}
                          className={`pressable inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                            isDarkCard
                              ? "text-amber-300 hover:text-white"
                              : "text-cobalt hover:text-gantry"
                          }`}
                        >
                          <span>
                            {locale === "zh"
                              ? "了解服务细节"
                              : locale === "en"
                              ? "Explore capability"
                              : "Xem năng lực chi tiết"}
                          </span>
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </Link>

                        <Link
                          href={`/quote?service=${svc.quoteKey}`}
                          className={`pressable px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                            isDarkCard
                              ? "bg-white/10 hover:bg-white/20 text-white"
                              : "bg-mineral hover:bg-maritime hover:text-white text-maritime"
                          }`}
                        >
                          {locale === "zh" ? "申请报价" : locale === "en" ? "Request quote" : "Nhận báo giá"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BORDER GATE CORRIDOR SELECTOR */}
      <CorridorSelector borderGatesData={borderGatesData} />

      {/* 4. MARITIME NAVY FLEET & ECOSYSTEM BAND (Hidden Gradient Underlay Bleeding Top & Bottom with Wavy Gradient Borders) */}
      <section className="relative z-20 -mt-12 sm:-mt-16 -mb-12 sm:-mb-16 pt-32 sm:pt-40 pb-36 sm:pb-44 text-white overflow-x-clip">
        {/* Background Hidden Underlay + Dual Gradient Wavy Top & Bottom Borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            background: "linear-gradient(150deg, #061833 0%, #0B254A 46%, #004E8A 100%)",
          }}
        >
          {/* Underlay Real Fleet Photography softly recessed into gradient depth */}
          <Image
            src="/images/about/fleet_horizontal.jpg"
            alt=""
            fill
            loading="lazy"
            className="object-cover object-center opacity-15 mix-blend-luminosity scale-105"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(56,189,248,0.16), transparent 60%), linear-gradient(180deg, rgba(6,24,51,0.55) 0%, rgba(11,37,74,0.35) 50%, rgba(6,24,51,0.60) 100%)",
            }}
          />

          {/* Top Wavy Gradient Bleed Transitioning From Section 3 (Corridor) */}
          <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" edge="top" />

          {/* Bottom Wavy Gradient Bleed Transitioning Into Section 5 (News) */}
          <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" edge="bottom" />
        </div>

        {/* Elevated Foreground Copy & Cards Above Hidden Gradient Fleet Background */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight drop-shadow-sm">
                {locale === "zh"
                  ? "自有车队与生态联运实力"
                  : locale === "en"
                  ? "Owned trucks, owned barges, single accountability"
                  : "Chủ động đội 50 xe đầu kéo và tàu sà lan biển đảo"}
              </h2>
              <p className="text-slate-200/95 text-base leading-relaxed">
                {locale === "zh"
                  ? whyUsData?.descriptionZh ||
                    "GT 物流全面整合口岸通关、集装箱车队直运与姑苏海运专班，实现直接把控时效、运价与货物安全。"
                  : locale === "en"
                  ? whyUsData?.descriptionEn ||
                    "GT Logistics integrates border customs clearance, owned container trucking, and Co To Island marine barges as one closed-loop network."
                  : whyUsData?.description ||
                    "Hệ sinh thái Logistics GT kết nối đồng bộ thông quan cửa khẩu, đội xe đầu kéo container và Vận Tải Cô Tô từ cửa khẩu tới nhà máy hoặc bến đảo."}
              </p>

              <ul className="space-y-3 pt-1">
                {proofPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/15 p-3.5 shadow-sm"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#D95B00] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">{pt.title}</div>
                      <div className="text-xs sm:text-sm text-slate-200/90 leading-relaxed mt-0.5">
                        {pt.desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 relative lg:py-4">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -top-3 -right-3 left-8 bottom-3 rounded-2xl bg-blueprint-dots-dark border border-white/15 bg-white/[0.04]"
              />
              <RevealFigure>
                <figure className="relative z-10 frame-3d-tilt-right border border-white/25 rounded-2xl overflow-hidden bg-slate-900 shadow-[0_28px_64px_-16px_rgba(3,10,22,0.80)]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/about/fleet_showcase_wide.webp"
                      alt="Toàn cảnh đội xe đầu kéo container và đội ngũ lái xe Logistics GT"
                      fill
                      loading="lazy"
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 bg-[#07162b]/95 backdrop-blur-md border-t border-white/15 text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      {locale === "zh"
                        ? "GT 物流自营集装箱车队与驾驶员团队集结实景"
                        : locale === "en"
                        ? "GT Logistics container tractor fleet and driver crew at staging depot"
                        : "Đội ngũ lái xe và dàn đầu kéo container chính chủ tập kết tại bãi"}
                    </span>
                    <Link
                      href="/about"
                      className="pressable text-amber-300 hover:text-amber-200 font-semibold inline-flex items-center gap-1"
                    >
                      <span>
                        {locale === "zh" ? "查看企业档案" : locale === "en" ? "Company profile" : "Hồ sơ năng lực"}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </figcaption>
                </figure>
              </RevealFigure>
            </div>
          </div>

          {/* 3-Entity Ecosystem Floating Glass Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/15">
            {ECOSYSTEM_UNITS.map((unit) => (
              <div
                key={unit.name}
                className="rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 p-6 space-y-3 transition-colors shadow-[0_18px_42px_-12px_rgba(4,12,26,0.35)]"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/15">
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
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {tLoc(unit.desc, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST OPERATIONAL UPDATES (Generous top clearance for Section 4 wavy gradient bleed) */}
      <section className="bg-paper pt-24 sm:pt-28 pb-16 sm:pb-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-maritime tracking-tight">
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
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-8">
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
                  className="surface-3d-card pressable-card group rounded-2xl bg-paper border border-slate-200/85 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-slate-200 overflow-hidden">
                      <SafeMediaImage
                        src={post.coverImage}
                        alt={title}
                        fill
                        loading="lazy"
                        className="object-cover object-center hover-media-zoom"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5 sm:p-6 space-y-2.5">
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
                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 text-xs font-semibold text-gantry inline-flex items-center justify-between">
                    <span>
                      {locale === "zh" ? "阅读全文" : locale === "en" ? "Read guide" : "Đọc chi tiết"}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. QUOTE DISPATCH SECTION */}
      <section className="relative bg-mineral py-16 sm:py-24 overflow-x-clip">
        <SilkRibbonBackdrop />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel hotline={displayHotline} taxCode={settings.taxCode} />
        </div>
      </section>
    </div>
  );
}
