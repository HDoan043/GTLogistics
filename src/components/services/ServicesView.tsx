"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, FileCheck, Truck, ShieldCheck, Ship, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { SERVICES, COMPANY_INFO, tLoc, cleanTel } from "@/data/site-content";
import type { SerializedService } from "@/components/home/HomeView";

const ICON_MAP = {
  FileCheck,
  Truck,
  ShieldCheck,
  Ship,
};

const SERVICE_CARD_MEDIA: Record<string, { src: string; pos: string }> = {
  "khai-bao-hai-quan-thong-quan": {
    src: "/images/services/customs-1.webp",
    pos: "object-[38%_46%]",
  },
  "van-tai-duong-bo-viet-trung": {
    src: "/images/about/sitrak_crossborder_truck.webp",
    pos: "object-[50%_70%]",
  },
  "van-chuyen-hang-dac-thu": {
    src: "/images/services/oog-3.webp",
    pos: "object-center",
  },
  "van-tai-bien-dao-co-to": {
    src: "/images/about/coto_sea_barge.webp",
    pos: "object-[50%_70%]",
  },
};

const SERVICE_STACK_PHOTOS: Record<string, Array<{ src: string; alt: string; pos?: string }>> = {
  "khai-bao-hai-quan-thong-quan": [
    { src: "/images/services/customs-1.webp", alt: "Khai báo hải quan điện tử tại cửa khẩu" },
    { src: "/images/vietphuc/customs_document_review.webp", alt: "Chuyên viên tiếp nhận chứng từ thông quan", pos: "object-[50%_35%]" },
    { src: "/images/services/customs-3.webp", alt: "Quầy xử lý hồ sơ và cấp C/O Form E" },
  ],
  "van-tai-duong-bo-viet-trung": [
    { src: "/images/about/fleet_horizontal.jpg", alt: "Đội xe đầu kéo container chính chủ GT Logistics" },
    { src: "/images/about/team_determination.webp", alt: "Đội ngũ lái xe và điều vận tuyến cửa khẩu phía Bắc" },
  ],
  "van-chuyen-hang-dac-thu": [
    { src: "/images/services/oog-1.webp", alt: "Vận chuyển hàng quá khổ bằng moóc sàn chuyên dụng" },
    { src: "/images/services/oog-4.webp", alt: "Moóc lùn chở cấu kiện công trình qua Lạng Sơn" },
    { src: "/images/services/oog-3.webp", alt: "Kiện hàng máy móc quá khổ bọc bạt an toàn" },
  ],
  "van-tai-bien-dao-co-to": [
    { src: "/images/about/coto_sea_barge.webp", alt: "Sà lan chở vật tư vượt biển ra đảo Cô Tô", pos: "object-[50%_68%]" },
    { src: "/images/about/coto_island_freight.webp", alt: "Tàu vận tải hàng hóa tại cầu cảng đảo Cô Tô" },
  ],
};

interface ServicesViewProps {
  settings: Record<string, string>;
  dbServices: SerializedService[];
  servicesDetails: any;
}

export function ServicesView({ settings, dbServices, servicesDetails }: ServicesViewProps) {
  const { locale } = useLanguage();
  const displayHotline = settings.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);

  const processSteps = [
    {
      step: "1",
      title:
        locale === "zh"
          ? "单证预审与税则归类"
          : locale === "en"
          ? "Document & HS audit"
          : "Rà soát chứng từ & mã HS",
      desc:
        locale === "zh"
          ? "核对商业发票、装箱单、MSDS 及 Form E 合规要件。"
          : locale === "en"
          ? "Verify Invoice, Packing List, MSDS, and C/O Form E eligibility before departure."
          : "Kiểm tra Invoice, Packing List, C/O Form E và điều kiện kiểm tra chuyên ngành.",
    },
    {
      step: "2",
      title:
        locale === "zh"
          ? "电子报关与现场查验"
          : locale === "en"
          ? "VNACCS filing & yard inspection"
          : "Khai VNACCS & kiểm hóa bãi",
      desc:
        locale === "zh"
          ? "芒街与谅山现场专员协同查验放行，消除滞留等待。"
          : locale === "en"
          ? "On-site officers handle green/yellow/red channel inspection in the same day."
          : "Truyền tờ khai điện tử và phối hợp kiểm hóa thực tế giải phóng xe trong ngày.",
    },
    {
      step: "3",
      title:
        locale === "zh"
          ? "直派拖车或驳船启运"
          : locale === "en"
          ? "50-truck haul or island barge"
          : "Điều 50 đầu kéo hoặc sà lan",
      desc:
        locale === "zh"
          ? "由 GT 物流自营集装箱拖车或姑苏工程驳船直接装运出发。"
          : locale === "en"
          ? "Direct dispatch on GT Logistics container tractors or Van Tai Co To deck barges."
          : "Đội xe 50 đầu kéo GT Logistics hoặc tàu sà lan Cô Tô tiếp nhận hàng ngay không qua trung gian.",
    },
    {
      step: "4",
      title:
        locale === "zh"
          ? "工厂车间或海岛码头交付"
          : locale === "en"
          ? "Plant or island pier delivery"
          : "Bàn giao kho nhà máy hoặc đảo",
      desc:
        locale === "zh"
          ? "全程 GPS 追踪，签收交接单与全额正规增值税发票。"
          : locale === "en"
          ? "GPS-tracked Door-to-Door arrival with signed proof of delivery and VAT invoice."
          : "Giám sát GPS suốt tuyến, bàn giao biên bản nghiệm thu và hóa đơn GTGT đầy đủ.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. HERO HEADER (Extends under fixed overlay navbar + Gentle Gradient Transition to Page Canvas) */}
      <section
        className="relative text-white pt-28 pb-36 sm:pt-36 sm:pb-48 overflow-x-clip"
        style={{
          background: "linear-gradient(180deg, #061C3B 0%, #092650 56%, #103F79 84%, #1A5C9E 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.16),_transparent_64%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <span className="text-amber-300 font-semibold">
              {locale === "zh" ? "核心服务" : locale === "en" ? "Services" : "Dịch vụ"}
            </span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
              {locale === "zh"
                ? "跨境通关、陆运车队与海岛船运服务"
                : locale === "en"
                ? "Customs Brokerage, Cross-Border Trucking & Island Barges"
                : "Dịch vụ thông quan cửa khẩu, vận tải container và tàu sà lan Cô Tô"}
            </h1>
            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-[62ch]">
              {locale === "zh"
                ? "由 GT 物流与姑苏海运直接执行，消除多级代理加价与交接延误。"
                : locale === "en"
                ? "Executed directly by GT Logistics and Van Tai Co To without third-party brokerage delays."
                : "Triển khai trực tiếp bằng nhân sự và phương tiện của hệ sinh thái GT Logistics, không qua đơn vị trung gian."}
            </p>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-gentle-fade" />
      </section>

      {/* 2. 4 STAGGERED DARK WORKFLOW CARDS + 4 ELEVATED OVERVIEW SERVICE CARDS */}
      <section className="relative bg-paper pb-16 sm:pb-24 border-b border-slate-200/80 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="-mt-10 sm:-mt-12 relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((s, idx) => (
              <div
                key={s.step}
                className={`surface-3d-card rounded-2xl bg-gradient-to-br from-[#061C3B] via-[#0B254A] to-[#0E3363] border border-sky-200/20 text-white p-5 sm:p-6 space-y-2.5 shadow-[0_24px_56px_-14px_rgba(6,19,38,0.46)] ${
                  idx % 2 === 1 ? "lg:translate-y-2" : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#D95B00] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0 ring-2 ring-amber-400/25">
                    {s.step}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug">{s.title}</h3>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-200/90 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-3 max-w-2xl">
                <div
                  aria-hidden="true"
                  className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
                />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                  {locale === "zh"
                    ? "四大核心物流与关务服务"
                    : locale === "en"
                    ? "Four integrated freight and customs services"
                    : "Hệ thống 4 dịch vụ tiếp vận & hải quan cốt lõi"}
                </h2>
                <p className="text-sm sm:text-base text-slateink leading-relaxed">
                  {locale === "zh"
                    ? "点击下方卡片快速定位对应业务的详细能力说明与报价入口。"
                    : locale === "en"
                    ? "Select a vertical service card below to jump directly to scope specifications and pricing."
                    : "Chọn từng nhóm dịch vụ bên dưới để xem chi tiết năng lực triển khai và yêu cầu báo giá."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {SERVICES.map((svc) => {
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

                const cardMedia = SERVICE_CARD_MEDIA[svc.slug] || {
                  src: svc.image,
                  pos: "object-center",
                };

                return (
                  <a
                    key={svc.slug}
                    href={`#${svc.anchor}`}
                    className="surface-3d-card pressable-card group relative flex flex-col justify-end h-[480px] sm:h-[520px] bg-paper rounded-2xl overflow-hidden border border-slate-200/95 shadow-[0_24px_56px_-14px_rgba(6,19,38,0.22)] hover:shadow-[0_32px_70px_-12px_rgba(6,19,38,0.34)] transition-shadow"
                  >
                    <div className="absolute top-0 inset-x-0 h-[78%] bg-slate-900 overflow-hidden">
                      <Image
                        src={cardMedia.src}
                        alt={svcTitle}
                        fill
                        className={`object-cover hover-media-zoom ${cardMedia.pos}`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-10 bg-gradient-to-t from-white from-5% via-white/90 via-35% to-transparent"
                      />
                    </div>

                    <div className="relative z-10 p-5 sm:p-6 pt-12 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 text-xs font-bold text-cobalt">
                          <Icon className="w-4 h-4 text-[#D95B00] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                          <span>{tLoc(svc.shortTitle, locale)}</span>
                        </div>
                        <h3 className="text-[17px] sm:text-lg font-extrabold text-maritime group-hover:text-cobalt transition-colors leading-snug">
                          {svcTitle}
                        </h3>
                        <p className="text-[13px] text-slateink leading-relaxed line-clamp-3">
                          {svcDesc}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-slate-200/85 flex items-center justify-between gap-2 text-xs font-semibold text-maritime group-hover:text-cobalt">
                        <span className="line-clamp-1">{tLoc(svc.highlights[0], locale)}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-[#D95B00] hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR DETAILED SERVICE SECTIONS: Large Watermark Number behind Heading + Open Typography Directly on Surface */}
      <div>
        {SERVICES.map((svc, idx) => {
          const Icon = ICON_MAP[svc.iconName];
          const dbSvc = dbServices.find((s) => s.slug === svc.slug);
          const customFeatures = Array.isArray(servicesDetails?.[idx]?.features)
            ? servicesDetails[idx].features
            : null;

          const svcTitle =
            locale === "zh"
              ? dbSvc?.titleZh || svc.title.zh
              : locale === "en"
              ? dbSvc?.titleEn || svc.title.en
              : dbSvc?.title || svc.title.vi;

          const isEven = idx % 2 === 0;
          const imageFirst = isEven;
          const sectionIndexLabel = `0${idx + 1}`;

          return (
            <section
              key={svc.slug}
              id={svc.anchor}
              className={`scroll-mt-24 py-20 sm:py-28 border-b border-slate-200/80 relative overflow-x-clip ${
                isEven ? "bg-mineral" : "bg-paper"
              }`}
            >
              <SilkRibbonBackdrop flip={idx % 2 === 1} className="opacity-25" />
              <span id={svc.quoteKey} className="sr-only" aria-hidden="true" />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                  {/* Photo Column: Larger Photos + Deeper Elevated Shadows */}
                  <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
                    <RevealFigure>
                      {(() => {
                        const photos = SERVICE_STACK_PHOTOS[svc.slug] || [
                          { src: svc.image, alt: svcTitle },
                          { src: "/images/about/fleet_scale_wide.webp", alt: svcTitle },
                        ];
                        const isThree = photos.length >= 3;

                        if (isThree) {
                          return (
                            <div className="relative pb-28 sm:pb-32 pr-2">
                              <div className="relative w-[90%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_24px_56px_-12px_rgba(6,19,38,0.30)] z-0 frame-3d-tilt-left">
                                <Image
                                  src={photos[0].src}
                                  alt={photos[0].alt}
                                  fill
                                  loading={idx === 0 ? "eager" : "lazy"}
                                  className={`object-cover ${photos[0].pos || "object-center"}`}
                                  sizes="(max-width: 1024px) 90vw, 44vw"
                                />
                              </div>

                              <div className="absolute top-10 sm:top-14 right-0 w-[82%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_28px_64px_-12px_rgba(6,19,38,0.36)] z-10">
                                <Image
                                  src={photos[1].src}
                                  alt={photos[1].alt}
                                  fill
                                  loading="lazy"
                                  className={`object-cover ${photos[1].pos || "object-center"}`}
                                  sizes="(max-width: 1024px) 82vw, 40vw"
                                />
                              </div>

                              <div className="absolute bottom-0 left-4 sm:left-6 w-[66%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_32px_72px_-12px_rgba(6,19,38,0.44)] z-20">
                                <Image
                                  src={photos[2].src}
                                  alt={photos[2].alt}
                                  fill
                                  loading="lazy"
                                  className={`object-cover ${photos[2].pos || "object-center"}`}
                                  sizes="(max-width: 1024px) 66vw, 32vw"
                                />
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div className="relative pb-16 sm:pb-20">
                            <div className="relative w-[92%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_24px_56px_-12px_rgba(6,19,38,0.30)] z-0 frame-3d-tilt-right">
                              <Image
                                src={photos[0].src}
                                alt={photos[0].alt}
                                fill
                                loading={idx === 0 ? "eager" : "lazy"}
                                className={`object-cover ${photos[0].pos || "object-center"}`}
                                sizes="(max-width: 1024px) 92vw, 45vw"
                              />
                            </div>

                            <div className="relative sm:absolute sm:top-14 lg:top-16 sm:right-0 -mt-10 sm:mt-0 ml-auto w-[84%] aspect-[4/3] rounded-2xl overflow-hidden border-[5px] border-white bg-slate-200 shadow-[0_32px_72px_-12px_rgba(6,19,38,0.42)] z-10">
                              <Image
                                src={photos[1].src}
                                alt={photos[1].alt}
                                fill
                                loading="lazy"
                                className={`object-cover ${photos[1].pos || "object-center"}`}
                                sizes="(max-width: 1024px) 84vw, 41vw"
                              />
                            </div>
                          </div>
                        );
                      })()}
                    </RevealFigure>
                  </div>

                  {/* Open Editorial Specification Column with Stronger Watermark Number Behind Title */}
                  <div
                    className={`lg:col-span-6 relative pt-8 sm:pt-10 space-y-8 ${
                      imageFirst ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none font-display text-[116px] sm:text-[148px] font-extrabold leading-none tracking-tighter text-[#0B254A]/[0.18] absolute -top-4 sm:-top-8 -left-1 z-0 tabular-nums"
                    >
                      {sectionIndexLabel}
                    </span>

                    <div className="relative z-10 space-y-3.5">
                      <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-wide text-cobalt">
                        <span className="w-7 h-[2px] bg-[#D95B00]" aria-hidden="true" />
                        <Icon className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                        <span>{tLoc(svc.shortTitle, locale)}</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                        {svcTitle}
                      </h2>
                      <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-2xl">
                        {tLoc(svc.lead, locale)}
                      </p>
                    </div>

                    {/* Open Airy Typography Directly on Background (No Heavy Box Cards) */}
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-9 gap-y-7">
                      {svc.capabilities.map((cap, cIdx) => {
                        const overrideFeat = customFeatures?.[cIdx];
                        const capTitle =
                          locale === "vi" && overrideFeat?.title
                            ? overrideFeat.title
                            : tLoc(cap.title, locale);
                        const capDesc =
                          locale === "vi" && overrideFeat?.desc
                            ? overrideFeat.desc
                            : tLoc(cap.desc, locale);

                        return (
                          <div key={cIdx} className="space-y-1.5">
                            <div
                              aria-hidden="true"
                              className={`w-7 h-[2px] mb-2.5 ${
                                isEven ? "bg-cobalt/55" : "bg-[#D95B00]/65"
                              }`}
                            />
                            <h3 className="text-base sm:text-[17px] font-bold text-maritime leading-snug">
                              {capTitle}
                            </h3>
                            <p className="text-sm text-slateink leading-relaxed">
                              {capDesc}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="relative z-10 pt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/70">
                      <ul className="space-y-1.5">
                        {svc.highlights.map((hl, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-maritime"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-cobalt shrink-0"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>{tLoc(hl, locale)}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/quote?service=${svc.quoteKey}`}
                        className="pressable group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shrink-0 transition-colors"
                      >
                        <span>
                          {locale === "zh"
                            ? "获取此项报价"
                            : locale === "en"
                            ? "Quote this service"
                            : "Báo giá dịch vụ này"}
                        </span>
                        <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. BOTTOM DIRECT DISPATCH CALLOUT */}
      <section className="bg-mineral py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-maritime text-white p-6 sm:p-10 rounded-2xl shadow-[0_24px_56px_-16px_rgba(11,31,58,0.32)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/15">
            <div className="space-y-3 max-w-2xl">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-sky-400"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-[1.2] lg:leading-[1.2] tracking-tight">
                {locale === "zh"
                  ? "需要定制跨省陆运或海岛包船方案？"
                  : locale === "en"
                  ? "Need a tailored cross-border or barge charter plan?"
                  : "Cần phương án vận chuyển riêng cho lô hàng sắp tới?"}
              </h2>
              <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-[62ch]">
                {locale === "zh"
                  ? `直接联系 24/7 调度热线 ${displayHotline}，15分钟内提供清晰报价。`
                  : locale === "en"
                  ? `Reach our 24/7 dispatch desk on ${displayHotline} for route advice and transparent freight pricing within 15 minutes.`
                  : `Liên hệ trực tiếp bộ phận điều vận ${displayHotline} để được khảo sát tuyến đường và báo giá chi tiết trong 15 phút.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/quote"
                className="pressable px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold transition-colors"
              >
                {locale === "zh" ? "在线询价" : locale === "en" ? "Request Quote" : "Gửi yêu cầu báo giá"}
              </Link>
              <a
                href={`tel:${telHref}`}
                className="pressable inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-white text-sm font-semibold tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-300" strokeWidth={1.5} aria-hidden="true" />
                <span>{displayHotline}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
