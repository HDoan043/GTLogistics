"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, FileCheck, Truck, ShieldCheck, Ship } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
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
    src: "/images/about/fleet_showcase_wide.webp",
    pos: "object-[32%_55%]",
  },
  "van-chuyen-hang-dac-thu": {
    src: "/images/services/oog-1.webp",
    pos: "object-[50%_52%]",
  },
  "van-tai-bien-dao-co-to": {
    src: "/images/about/coto_sea_barge.webp",
    pos: "object-[50%_70%]",
  },
};

const SERVICE_STACK_PHOTOS: Record<string, Array<{ src: string; alt: string; pos?: string }>> = {
  // Service 1: 3 overlapping photos (100 : 80 : 50 area proportions) using Customs photos
  "khai-bao-hai-quan-thong-quan": [
    { src: "/images/services/customs-1.webp", alt: "Khai báo hải quan điện tử tại cửa khẩu" },
    { src: "/images/services/customs-2.webp", alt: "Chuyên viên tiếp nhận chứng từ thông quan" },
    { src: "/images/services/customs-3.webp", alt: "Quầy xử lý hồ sơ và cấp C/O Form E" },
  ],
  // Service 2: 2 overlapping photos (10 : ~8.3 area ratio, staggered corners)
  "van-tai-duong-bo-viet-trung": [
    { src: "/images/about/fleet_horizontal.jpg", alt: "Đội xe đầu kéo container chính chủ GT Logistics" },
    { src: "/images/about/team_determination.webp", alt: "Đội ngũ lái xe và điều vận tuyến cửa khẩu phía Bắc" },
  ],
  // Service 3: 3 overlapping photos (100 : 80 : 50 area proportions) using OOG oversized cargo photos
  "van-chuyen-hang-dac-thu": [
    { src: "/images/services/oog-1.webp", alt: "Vận chuyển hàng quá khổ bằng moóc sàn chuyên dụng" },
    { src: "/images/services/oog-4.webp", alt: "Moóc lùn chở cấu kiện công trình qua Lạng Sơn" },
    { src: "/images/services/oog-3.webp", alt: "Kiện hàng máy móc quá khổ bọc bạt an toàn" },
  ],
  // Service 4: 2 overlapping photos (10 : ~8.3 area ratio, staggered corners)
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
      {/* Header */}
      <section className="bg-mineral py-12 sm:py-16 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-slateink flex items-center gap-2">
              <Link href="/" className="hover:text-cobalt">
                {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
              </Link>
              <span>/</span>
              <span className="text-maritime font-semibold">
                {locale === "zh" ? "核心服务" : locale === "en" ? "Services" : "Dịch vụ"}
              </span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-maritime leading-[1.1]">
              {locale === "zh"
                ? "跨境通关、陆运车队与海岛船运服务"
                : locale === "en"
                ? "Customs Brokerage, Cross-Border Trucking & Island Barges"
                : "Dịch vụ thông quan cửa khẩu, vận tải container và tàu sà lan Cô Tô"}
            </h1>

            <p className="text-base sm:text-lg text-slateink leading-relaxed max-w-[62ch]">
              {locale === "zh"
                ? "由 GT 物流与姑苏海运直接执行，消除多级代理加价与交接延误。"
                : locale === "en"
                ? "Executed directly by GT Logistics and Van Tai Co To without third-party brokerage delays."
                : "Triển khai trực tiếp bằng nhân sự và phương tiện của hệ sinh thái GT Logistics, không qua đơn vị trung gian."}
            </p>
          </div>
        </div>
      </section>

      {/* Sequential 4-Step Clearance Workflow Banner (extended downwards as 3D stage for the 4 Service Cards) */}
      <section className="bg-maritime text-white pt-12 sm:pt-14 pb-40 sm:pb-48 lg:pb-52">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
            {processSteps.map((s, idx) => (
              <div key={s.step} className={idx === 0 ? "lg:pr-6" : "lg:px-6"}>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-6 h-6 rounded-full bg-gantry text-white text-xs font-bold flex items-center justify-center tabular-nums">
                    {s.step}
                  </span>
                  <h2 className="text-sm font-bold text-white">{s.title}</h2>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                {locale === "zh"
                  ? "四大核心物流与关务服务"
                  : locale === "en"
                  ? "Four integrated freight and customs services"
                  : "Hệ thống 4 dịch vụ tiếp vận & hải quan cốt lõi"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {locale === "zh"
                  ? "点击下方卡片快速定位对应业务的详细能力说明与报价入口。"
                  : locale === "en"
                  ? "Select a vertical service card below to jump directly to scope specifications and pricing."
                  : "Chọn từng nhóm dịch vụ bên dưới để xem chi tiết năng lực triển khai và yêu cầu báo giá."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Elevated 3D Vertical Service Cards overlapping the bottom border of the Workflow Banner onto White Paper */}
      <section className="bg-paper pb-14 sm:pb-20 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="-mt-28 sm:-mt-36 lg:-mt-40 relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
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
                  className="service-float-card group relative flex flex-col justify-end h-[430px] sm:h-[460px] bg-paper rounded-2xl overflow-hidden border border-slate-200/95"
                >
                  {/* Upper Photo with Smooth Gradient Dissolve Downward Into Solid White Base */}
                  <div className="absolute top-0 inset-x-0 h-[72%] bg-slate-900 overflow-hidden">
                    <div aria-hidden="true" className="hero-horizon-rule relative z-20 w-full" />
                    <Image
                      src={cardMedia.src}
                      alt={svcTitle}
                      fill
                      className={`object-cover hover-media-zoom ${cardMedia.pos}`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-10 bg-gradient-to-t from-white from-5% via-white/85 via-35% to-transparent"
                    />
                  </div>

                  {/* Copy Positioned Across the Gradient-to-White Transition Zone */}
                  <div className="relative z-10 p-5 sm:p-6 pt-12 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-cobalt">
                        <Icon className="w-4 h-4 text-gantry shrink-0" aria-hidden="true" />
                        <span>{tLoc(svc.shortTitle, locale)}</span>
                      </div>
                      <h3 className="text-[17px] sm:text-lg font-extrabold text-maritime group-hover:text-cobalt transition-colors leading-snug">
                        {svcTitle}
                      </h3>
                      <p className="text-[13px] sm:text-sm text-slateink leading-relaxed line-clamp-3">
                        {svcDesc}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between gap-2 text-xs font-semibold text-maritime group-hover:text-cobalt">
                      <span className="line-clamp-1">{tLoc(svc.highlights[0], locale)}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-gantry hover-arrow-nudge" aria-hidden="true" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Detailed Service Sections */}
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

          return (
            <section
              key={svc.slug}
              id={svc.anchor}
              className={`scroll-mt-24 py-16 sm:py-20 border-b border-rule relative ${
                isEven ? "bg-mineral" : "bg-paper"
              }`}
            >
              {/* Anchor compatibility for short keys */}
              <span id={svc.quoteKey} className="sr-only" aria-hidden="true" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Photo Column: Alternating 2 vs 3 Overlapping Captions-Free Photos */}
                  <div className={`lg:col-span-5 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
                    <RevealFigure>
                      {(() => {
                        const photos = SERVICE_STACK_PHOTOS[svc.slug] || [
                          { src: svc.image, alt: svcTitle },
                          { src: "/images/about/fleet_scale_wide.webp", alt: svcTitle },
                        ];
                        const isThree = photos.length >= 3;

                        if (isThree) {
                          // Area ratio ~ 100 : 80 : 50 -> linear widths: Base w-[86%], Mid w-[77%], Top w-[61%]
                          return (
                            <div className="relative pb-24 sm:pb-28 pr-2">
                              {/* Bottom (100% largest) */}
                              <div className="relative w-[86%] aspect-[4/3] rounded-xl overflow-hidden border border-rule bg-slate-200 shadow-lg z-0">
                                <Image
                                  src={photos[0].src}
                                  alt={photos[0].alt}
                                  fill
                                  loading={idx === 0 ? "eager" : "lazy"}
                                  className={`object-cover ${photos[0].pos || "object-center"}`}
                                  sizes="(max-width: 1024px) 86vw, 38vw"
                                />
                              </div>

                              {/* Middle (~80% area, offset right) */}
                              <div className="absolute top-10 sm:top-12 right-0 w-[77%] aspect-[4/3] rounded-xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_18px_42px_rgba(6,19,38,0.24)] z-10">
                                <Image
                                  src={photos[1].src}
                                  alt={photos[1].alt}
                                  fill
                                  loading="lazy"
                                  className={`object-cover ${photos[1].pos || "object-center"}`}
                                  sizes="(max-width: 1024px) 77vw, 34vw"
                                />
                              </div>

                              {/* Top (~50% area, staggered lower-left) */}
                              <div className="absolute bottom-0 left-4 sm:left-6 w-[61%] aspect-[4/3] rounded-xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_22px_50px_rgba(6,19,38,0.32)] z-20">
                                <Image
                                  src={photos[2].src}
                                  alt={photos[2].alt}
                                  fill
                                  loading="lazy"
                                  className={`object-cover ${photos[2].pos || "object-center"}`}
                                  sizes="(max-width: 1024px) 61vw, 28vw"
                                />
                              </div>
                            </div>
                          );
                        }

                        // 2-Photo Stack: Area ratio 10 : ~8.3 -> Base w-[88%], Top w-[80%] offset to lower-right corner
                        return (
                          <div className="relative pb-14 sm:pb-16">
                            <div className="relative w-[88%] aspect-[4/3] rounded-xl overflow-hidden border border-rule bg-slate-200 shadow-lg z-0">
                              <Image
                                src={photos[0].src}
                                alt={photos[0].alt}
                                fill
                                loading={idx === 0 ? "eager" : "lazy"}
                                className={`object-cover ${photos[0].pos || "object-center"}`}
                                sizes="(max-width: 1024px) 88vw, 38vw"
                              />
                            </div>

                            <div className="relative sm:absolute sm:top-14 lg:top-16 sm:right-0 -mt-10 sm:mt-0 ml-auto w-[80%] aspect-[4/3] rounded-xl overflow-hidden border-[5px] border-white bg-slate-200 shadow-[0_22px_50px_rgba(6,19,38,0.28)] z-10">
                              <Image
                                src={photos[1].src}
                                alt={photos[1].alt}
                                fill
                                loading="lazy"
                                className={`object-cover ${photos[1].pos || "object-center"}`}
                                sizes="(max-width: 1024px) 80vw, 35vw"
                              />
                            </div>
                          </div>
                        );
                      })()}
                    </RevealFigure>
                  </div>

                  {/* Detail Specification Column */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt">
                        <Icon className="w-4 h-4 text-gantry" aria-hidden="true" />
                        <span>{tLoc(svc.shortTitle, locale)}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-maritime leading-tight">
                        {svcTitle}
                      </h2>
                      <p className="text-slateink text-base leading-relaxed max-w-xl">
                        {tLoc(svc.lead, locale)}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-2">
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
                          <div key={cIdx} className="pt-4 border-t border-rule space-y-1.5">
                            <h3 className="text-sm font-bold text-maritime">{capTitle}</h3>
                            <p className="text-xs sm:text-sm text-slateink leading-relaxed max-w-[50ch]">
                              {capDesc}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-rule">
                      <ul className="space-y-1.5">
                        {svc.highlights.map((hl, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-maritime"
                          >
                            <CheckCircle2 className="w-4 h-4 text-cobalt shrink-0" aria-hidden="true" />
                            <span>{tLoc(hl, locale)}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/quote?service=${svc.quoteKey}`}
                        className="pressable group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gantry hover:bg-[#943c00] text-white text-sm font-semibold shrink-0"
                      >
                        <span>
                          {locale === "zh"
                            ? "获取此项报价"
                            : locale === "en"
                            ? "Quote this service"
                            : "Báo giá dịch vụ này"}
                        </span>
                        <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Direct Dispatch Callout */}
      <section className="bg-mineral py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-maritime text-white p-6 sm:p-10 rounded-xl shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-extrabold">
                {locale === "zh"
                  ? "需要定制跨省陆运或海岛包船方案？"
                  : locale === "en"
                  ? "Need a tailored cross-border or barge charter plan?"
                  : "Cần phương án vận chuyển riêng cho lô hàng sắp tới?"}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-[62ch]">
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
                className="pressable px-5 py-3 rounded-lg bg-gantry hover:bg-[#943c00] text-white text-sm font-semibold"
              >
                {locale === "zh" ? "在线询价" : locale === "en" ? "Request Quote" : "Gửi yêu cầu báo giá"}
              </Link>
              <a
                href={`tel:${telHref}`}
                className="pressable px-5 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-white text-sm font-semibold tabular-nums"
              >
                {displayHotline}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
