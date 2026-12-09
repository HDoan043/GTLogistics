"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, Building2, CheckCircle2, FileDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { COMPANY_INFO, ECOSYSTEM_UNITS, tLoc, cleanTel } from "@/data/site-content";
import { DEFAULT_ABOUT_CONTENT } from "@/modules/content/constants";

interface AboutViewProps {
  settings: Record<string, string>;
  aboutData: any;
}

export function AboutView({ settings, aboutData }: AboutViewProps) {
  const { locale } = useLanguage();

  const displayHotline = settings.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayTaxCode = settings.taxCode || COMPANY_INFO.taxCode;
  const displayHq =
    locale === "vi" && settings.headquarters
      ? settings.headquarters
      : tLoc(COMPANY_INFO.headquarters, locale);

  const pdfHref = `/api/company-profile/pdf?download=1&lang=${locale}`;
  const pdfDownloadName =
    locale === "zh"
      ? "GT物流企业能力手册.pdf"
      : locale === "en"
      ? "GT Logistics Company Profile.pdf"
      : "Hồ sơ năng lực Logistics GT.pdf";

  const storyImage =
    aboutData?.storyImage && typeof aboutData.storyImage === "string"
      ? aboutData.storyImage
      : "/images/vietphuc/hero_office_panoramic.webp";

  const heritageBaseImage = storyImage.includes("gala_team_leadership")
    ? "/images/vietphuc/hero_office_panoramic.webp"
    : "/images/about/gala_team_leadership.webp";
  const heritageBaseAlt = storyImage.includes("gala_team_leadership")
    ? "Không gian văn phòng điều hành Công ty TNHH Logistics GT tại Móng Cái"
    : "Ban lãnh đạo và tập thể cán bộ nhân viên Logistics GT";
  const heritageBasePos = storyImage.includes("gala_team_leadership")
    ? "object-center"
    : "object-[50%_25%]";

  const capabilityPillars = [
    {
      title:
        locale === "zh"
          ? "覆盖口岸与海岛范围"
          : locale === "en"
          ? "Border & island coverage"
          : aboutData?.scope?.heading || "Phạm vi phủ sóng",
      bullets:
        locale === "zh"
          ? [
              "芒街国际口岸（北仑二桥及卡隆）：直通东兴及云屯高速",
              "友谊关国际口岸（谅山）：高精电子器件、机械与东盟过境",
              "新清及峙马口岸（谅山）：农产冷链、百货与服装面料",
              "姑苏群岛全境海运专线：直达姑苏大岛、小岛与清麟岛",
            ]
          : locale === "en"
          ? [
              "Mong Cai International Gate (Bac Luan 2 & Ka Long) linked to Dongxing",
              "Huu Nghi International Gate (Lang Son) for machinery, electronics, and transit",
              "Tan Thanh & Chi Ma Gates for produce quarantine and textile rolls",
              "Co To Island sea & barge runs across Greater Co To, Minor Co To, and Thanh Lan",
            ]
          : [
              "Cửa khẩu Quốc tế Móng Cái (Bắc Luân 2 & Ka Long) nối thẳng Đông Hưng và cao tốc Vân Đồn",
              "Cửa khẩu Quốc tế Hữu Nghị (Lạng Sơn) chuyên hàng điện tử, máy móc và hàng quá cảnh",
              "Cửa khẩu Tân Thanh & Chi Ma tối ưu kiểm dịch nông sản, bách hóa và vải may mặc",
              "Chuyên tuyến tàu & sà lan từ Vân Đồn / Cẩm Phả ra khắp quần đảo Cô Tô",
            ],
    },
    {
      title:
        locale === "zh"
          ? "自有陆运与海运规模"
          : locale === "en"
          ? "Fleet & vessel scale"
          : aboutData?.fleetScale?.heading || "Quy mô phương tiện vận tải",
      bullets:
        locale === "zh"
          ? [
              "直接自营 50 辆集装箱牵引车，配备 20/40/45 尺平板及低平板半挂",
              "口岸清关放行后直接点到点发往全国工厂，免除中转倒箱",
              "姑苏大吨位货轮与自航工程驳船承运建材、吊车、挖掘机与民生品",
              "100% 车辆配备 GPS 轨迹监控与货运责任险",
            ]
          : locale === "en"
          ? [
              "50 directly owned tractor units pulling 20ft, 40ft, 45ft boxes, flatbeds, and lowboys",
              "Direct Door-to-Door haulage from border yards to domestic factories",
              "High-tonnage cargo ships and deck barges carrying construction materials and machinery",
              "100% real-time GPS fleet telemetry and full cargo liability insurance",
            ]
          : [
              "Sở hữu trực tiếp 50 đầu kéo container 20ft, 40ft, 45ft, moóc sàn và moóc lùn",
              "Kéo thẳng Door-to-Door từ bãi cửa khẩu về nhà máy không qua sang tải trung gian",
              "Đội tàu biển và sà lan Cô Tô chở cát đá, xi măng, sắt thép, xe cơ giới công trình",
              "Giám sát hành trình GPS 24/7 và bảo hiểm 100% trách nhiệm hàng hóa",
            ],
    },
    {
      title:
        locale === "zh"
          ? "口岸正规通关实战能力"
          : locale === "en"
          ? "Customs clearance compliance"
          : aboutData?.customsCapability?.heading || "Năng lực thông quan hàng hóa",
      bullets:
        locale === "zh"
          ? [
              "100% 合规正贸申报，全额开具合法增值税发票",
              "深度处理超限大件工程设备、电子封条过境及危化品审批",
              "服装面料甲醛与芳香胺染料快速取样出证，保障工厂产线工期",
              "精准办理与核验东盟 Form E 原产地证，享受最优关税减免",
            ]
          : locale === "en"
          ? [
              "100% official customs compliance with valid VAT invoicing",
              "Field expertise on oversized OOG cargo, sealed transit, and chemical permits",
              "Rapid Formaldehyde lab testing coordination for garment textile imports",
              "Accurate ACFTA C/O Form E filing and audit for preferential tariffs",
            ]
          : [
              "100% chính ngạch theo pháp luật hải quan Việt – Trung, xuất hóa đơn GTGT đầy đủ",
              "Xử lý hàng quá khổ quá tải, hàng quá cảnh kẹp chì và khai báo hóa chất MSDS",
              "Kiểm định nhanh Formaldehyt và amin thơm cho hàng vải cuộn may mặc",
              "Xin cấp và thẩm tra tính hợp lệ C/O Form E hưởng ưu đãi thuế 0%",
            ],
    },
  ];

  const visionText =
    locale === "zh"
      ? "成为越南北部领先的多式联运物流企业，无缝衔接中越边境公路运输与远海岛屿驳船航运。"
      : locale === "en"
      ? "Become Northern Vietnam's leading multimodal logistics enterprise bridging cross-border road freight with offshore island shipping."
      : aboutData?.visionMission?.vision ||
        "Trở thành doanh nghiệp Logistics đa phương thức hàng đầu khu vực phía Bắc, kết nối hoàn hảo giữa vận tải đường bộ biên giới Việt – Trung và vận tải tàu, sà lan biển đảo.";

  const missionText =
    locale === "zh"
      ? "化繁为简破解复杂报关手续，为特殊监管物资与海岛建设工程提供坚实运力保障，助力客户降本增效。"
      : locale === "en"
      ? "Simplify complex customs procedures and deliver dependable freight capacity for specialized goods and island infrastructure projects."
      : aboutData?.visionMission?.mission ||
        "Đơn giản hóa mọi thủ tục hải quan phức tạp, cung cấp năng lực vận tải mạnh mẽ cho các mặt hàng đặc thù và công trình biển đảo, giúp đối tác tối ưu chi phí.";

  const partnersList: Array<{ name: string; category?: string; logo?: string }> =
    Array.isArray(aboutData?.partners) && aboutData.partners.some((p: any) => p?.logo)
      ? aboutData.partners
      : DEFAULT_ABOUT_CONTENT.partners;

  return (
    <div className="flex flex-col">
      {/* 1. HERO BAND (Extends smoothly beneath fixed overlay Navbar + Twin Ocean Wave) */}
      <section className="relative bg-[#061C3B] text-white pt-28 pb-32 sm:pt-36 sm:pb-40 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,91,158,0.34),_transparent_64%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
                <Link href="/" className="hover:text-white transition-colors">
                  {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
                </Link>
                <span>/</span>
                <span className="text-amber-300 font-semibold">
                  {locale === "zh" ? "关于我们" : locale === "en" ? "Company Profile" : "Giới thiệu"}
                </span>
              </nav>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
                {locale === "zh"
                  ? "GT 物流：陆海一体化的中越跨境供应链体系"
                  : locale === "en"
                  ? "GT Logistics: Integrated Border & Maritime Capabilities"
                  : "Hồ sơ năng lực tiếp vận biên mậu Việt – Trung và biển đảo Cô Tô"}
              </h1>

              <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-[62ch]">
                {locale === "zh"
                  ? "总部坐落于芒街北仑二桥口岸 Vinhomes Golden Avenue DLTC 39-41 号，统筹跨境报关、50 辆集装箱车队与姑苏岛海运航线。"
                  : locale === "en"
                  ? "Headquartered at Bac Luan 2 Gate in Mong Cai, uniting customs brokerage, 50 container tractors, and Co To Island marine vessels under one operational team."
                  : aboutData?.subtitle ||
                    "Với trụ sở đặt ngay cửa ngõ Bắc Luân 2 (TP. Móng Cái), Công ty TNHH Logistics GT kết nối khép kín từ thủ tục hải quan, đội 50 đầu kéo container tới tuyến tàu sà lan đảo Cô Tô."}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/quote"
                  className="pressable group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-lg shadow-amber-950/35 transition-colors"
                >
                  <span>
                    {locale === "zh" ? "获取运费方案" : locale === "en" ? "Request freight quote" : "Yêu cầu báo giá"}
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${telHref}`}
                  className="pressable inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-300" strokeWidth={1.5} aria-hidden="true" />
                  <span>{displayHotline}</span>
                </a>
                <a
                  href={pdfHref}
                  download={pdfDownloadName}
                  className="pressable inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-sky-300/35 bg-cobalt/25 hover:bg-cobalt/45 text-white text-sm font-semibold transition-colors"
                >
                  <FileDown className="w-4 h-4 text-sky-300" strokeWidth={1.5} aria-hidden="true" />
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

            <div className="lg:col-span-6 relative lg:py-2">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -top-3 -right-3 left-8 bottom-3 rounded-2xl bg-blueprint-dots-dark border border-white/15 bg-white/[0.03]"
              />
              <div className="relative z-10 frame-3d-tilt-right bg-slate-900 border-[4px] border-white/85 rounded-2xl overflow-hidden shadow-[0_28px_64px_-16px_rgba(3,10,22,0.75)]">
                <div className="relative aspect-[16/10] w-full">
                  <SafeMediaImage
                    src={storyImage}
                    alt="Không gian văn phòng điều hành Công ty TNHH Logistics GT tại Móng Cái"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" />
      </section>

      {/* 2. VỀ CÔNG TY TNHH LOGISTICS GT */}
      <section className="relative bg-paper py-16 sm:py-24 overflow-x-clip">
        <SilkRibbonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 lg:order-1">
              <RevealFigure>
                <div className="relative pb-6 pr-6 sm:pb-8 sm:pr-8">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-mineral shadow-[0_22px_52px_-16px_rgba(11,31,58,0.18)]">
                    <Image
                      src={heritageBaseImage}
                      alt={heritageBaseAlt}
                      fill
                      loading="lazy"
                      className={`object-cover ${heritageBasePos}`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  <div className="relative sm:absolute sm:-bottom-6 sm:-right-6 mt-4 sm:mt-0 w-40 sm:w-48 lg:w-52 aspect-square rounded-2xl border-[6px] border-white shadow-[0_24px_60px_rgba(6,19,38,0.24)] overflow-hidden bg-maritime z-10 ml-auto">
                    <Image
                      src="/images/vietphuc/customs_document_review.webp"
                      alt="Đội ngũ chuyên viên kiểm tra hồ sơ chứng từ xuất nhập khẩu"
                      fill
                      loading="lazy"
                      className="object-cover object-[50%_40%]"
                      sizes="208px"
                    />
                  </div>
                </div>
              </RevealFigure>
            </div>

            <div className="lg:col-span-6 lg:order-2 space-y-5">
              <div className="space-y-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
                />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                  {locale === "zh"
                    ? "关于 GT 物流有限责任公司"
                    : locale === "en"
                    ? "Built at the border gate, backed by owned assets"
                    : "Về Công ty TNHH Logistics GT"}
                </h2>
              </div>
              <p className="text-slateink text-base leading-relaxed">
                {locale === "zh"
                  ? `GT 物流有限责任公司（税号：${displayTaxCode}）以构建越南、中国与东盟之间的合规贸易通道为使命，已在越南北部确立领先的边贸物流与海岛船运地位。`
                  : locale === "en"
                  ? `Founded to serve as a dependable commercial corridor between Vietnam, China, and ASEAN, GT Logistics Co., Ltd (Tax Code: ${displayTaxCode}) is a premier cross-border logistics and island shipping operator in Northern Vietnam.`
                  : `Được thành lập với sứ mệnh trở thành cầu nối giao thương tin cậy giữa Việt Nam, Trung Quốc và khu vực ASEAN, Công ty TNHH Logistics GT (MST: ${displayTaxCode}) khẳng định vị thế hàng đầu trong tiếp vận biên mậu và vận tải biển đảo phía Bắc.`}
              </p>
              <p className="text-slateink text-base leading-relaxed">
                {locale === "zh"
                  ? "依托芒街北仑二桥总部、谅山三口岸驻场团队、50 辆自营集装箱车队及姑苏海岛驳船运力，我们让跨境陆运与海岛工程物流无缝衔接。"
                  : locale === "en"
                  ? "Combining our Bac Luan 2 headquarters, permanent Lang Son border desks (Huu Nghi, Tan Thanh, Chi Ma), 50 container tractors, and Co To marine barges, we deliver uninterrupted freight execution from border yards to island piers."
                  : "Từ trụ sở ngay cổng Cửa khẩu Bắc Luân 2 kết hợp các điểm trực tại Hữu Nghị, Tân Thanh, Chi Ma cùng năng lực 50 đầu kéo container và đội tàu sà lan Cô Tô, chúng tôi cung cấp dòng chảy vận chuyển thông suốt từ biên giới tới tận hải đảo."}
              </p>

              <div className="surface-3d-card rounded-2xl bg-mineral/80 border border-slate-200/85 p-5 flex items-start gap-3.5 text-sm text-maritime">
                <span className="w-10 h-10 rounded-xl bg-paper border border-slate-200 flex items-center justify-center shrink-0 text-cobalt">
                  <Building2 className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <div className="font-bold">
                    {locale === "zh" ? "注册总部地址" : locale === "en" ? "Registered Headquarters" : "Trụ sở chính"}
                  </div>
                  <div className="text-slateink mt-0.5 leading-relaxed">{displayHq}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED FULL-BLEED PHOTOGRAPHIC BACKDROP STAGE: Bottom half of Vision/Mission + Ecosystem + Pillars fading into Partners */}
      <div className="relative bg-mineral overflow-x-clip border-t border-slate-200/80">
        {/* Continuous Spanning Field-Operations Photography Layer (Soft Gradual Top Bleed Under Mission, Darkened Veil, Soft Taper at Pillar Titles) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[560px] md:top-[320px] lg:top-[310px] bottom-[790px] md:bottom-[740px] lg:bottom-[310px] z-0 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 8%, rgba(0,0,0,0.34) 18%, rgba(0,0,0,0.72) 29%, black 41%, black 70%, rgba(0,0,0,0.44) 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 8%, rgba(0,0,0,0.34) 18%, rgba(0,0,0,0.72) 29%, black 41%, black 70%, rgba(0,0,0,0.44) 86%, transparent 100%)",
          }}
        >
          <Image
            src="/images/about/cict_port_supervision.webp"
            alt=""
            fill
            loading="lazy"
            className="object-cover object-[50%_42%] scale-[1.03]"
            sizes="100vw"
          />
          {/* Deepened dark navy veil ensuring foreground white titles and subtitles read effortlessly over port crane photography */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(3,12,28,0.62) 0%, rgba(3,12,28,0.68) 54%, rgba(3,12,28,0.72) 100%)",
            }}
          />
        </div>

        {/* 3. TẦM NHÌN & SỨ MỆNH (Upper Vision on clean Mineral, Lower Mission gracefully layered over emerging photo gradient) */}
        <section className="relative z-10 pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-x-clip">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                {locale === "zh"
                  ? "企业愿景与使命"
                  : locale === "en"
                  ? "Vision & Mission"
                  : "Tầm nhìn & Sứ mệnh"}
              </h2>
              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                {locale === "zh"
                  ? "凝聚中越口岸通关专长与海陆自有运力，持续提升跨境供应链效率。"
                  : locale === "en"
                  ? "Guided by long-term investment in owned transport capacity and transparent border compliance."
                  : "Định hướng phát triển dài hạn gắn liền với năng lực vận tải sở hữu trực tiếp và tuân thủ chính ngạch."}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-0 items-center">
              {/* Top-Left: Clearer Borderless Vision Visual */}
              <div className="lg:col-span-6 order-1 lg:order-1 relative z-0">
                <div className="relative h-[235px] sm:h-[270px] w-full rounded-2xl overflow-hidden shadow-[0_24px_56px_-14px_rgba(6,19,38,0.34)] bg-maritime">
                  <Image
                    src="/images/about/fleet_horizontal.jpg"
                    alt="Tầm nhìn Công ty TNHH Logistics GT"
                    fill
                    loading="lazy"
                    className="object-cover object-center scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05142b]/80 via-[#05142b]/20 to-transparent"
                  />
                  <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-end text-white">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(4,12,26,0.7)]">
                      {locale === "zh" ? "战略愿景" : locale === "en" ? "Vision" : "Tầm nhìn"}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Top-Right: Editorial Quote Presentation for Vision */}
              <div className="lg:col-span-6 order-2 lg:order-2 lg:pl-10 lg:pb-8 flex flex-col justify-center">
                <blockquote className="surface-3d-card relative rounded-2xl bg-paper/95 backdrop-blur-md p-6 sm:p-8 pl-7 sm:pl-9 border-l-4 border-l-[#D95B00] shadow-[0_20px_50px_-14px_rgba(11,31,58,0.16)] space-y-4">
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-[0.6] text-[#D95B00]/80 select-none pt-1"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display text-lg sm:text-[19px] italic font-medium text-maritime leading-relaxed">
                    {visionText}
                  </p>
                  <footer className="pt-2 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-cobalt">
                    <span className="w-6 h-[2px] bg-[#D95B00]" aria-hidden="true" />
                    <span>
                      {locale === "zh"
                        ? "战略愿景 · GT 物流"
                        : locale === "en"
                        ? "Strategic Vision · GT Logistics"
                        : "Tầm nhìn chiến lược · Logistics GT"}
                    </span>
                  </footer>
                </blockquote>
              </div>

              {/* Bottom-Left: Editorial Quote Presentation for Mission */}
              <div className="lg:col-span-6 order-4 lg:order-3 lg:pr-10 lg:pt-8 flex flex-col justify-center">
                <blockquote className="surface-3d-card relative rounded-2xl bg-paper/95 backdrop-blur-md p-6 sm:p-8 pl-7 sm:pl-9 border-l-4 border-l-cobalt shadow-[0_24px_56px_-12px_rgba(4,12,26,0.32)] space-y-4">
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-[0.6] text-cobalt/80 select-none pt-1"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display text-lg sm:text-[19px] italic font-medium text-maritime leading-relaxed">
                    {missionText}
                  </p>
                  <footer className="pt-2 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-cobalt">
                    <span className="w-6 h-[2px] bg-cobalt" aria-hidden="true" />
                    <span>
                      {locale === "zh"
                        ? "核心使命 · GT 物流"
                        : locale === "en"
                        ? "Core Mission · GT Logistics"
                        : "Sứ mệnh cốt lõi · Logistics GT"}
                    </span>
                  </footer>
                </blockquote>
              </div>

              {/* Bottom-Right: Clearer Borderless Corner-Overlapping Mission Visual */}
              <div className="lg:col-span-6 order-3 lg:order-4 relative z-10 lg:-mt-10 lg:-ml-10">
                <div className="relative h-[235px] sm:h-[270px] w-full rounded-2xl overflow-hidden shadow-[0_28px_64px_-12px_rgba(4,12,26,0.45)] bg-maritime">
                  <Image
                    src="/images/about/viet_china_border_transfer.webp"
                    alt="Sứ mệnh Công ty TNHH Logistics GT"
                    fill
                    loading="lazy"
                    className="object-cover object-[50%_58%] scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05142b]/80 via-[#05142b]/20 to-transparent"
                  />
                  <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-end text-white">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(4,12,26,0.7)]">
                      {locale === "zh" ? "核心使命" : locale === "en" ? "Mission" : "Sứ mệnh"}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 3-ENTITY ECOSYSTEM SITTING DIRECTLY ON SHARED FLEET PHOTOGRAPHIC BACKDROP */}
        <section id="ecosystem" className="relative z-10 text-white py-16 sm:py-24 overflow-x-clip">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-3xl space-y-3">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-sky-400"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-[1.2] lg:leading-[1.2] tracking-tight drop-shadow-[0_2px_14px_rgba(4,12,26,0.75)]">
                {locale === "zh"
                  ? "三大核心实体组成的闭环生态"
                  : locale === "en"
                  ? "Three operating units in one closed-loop system"
                  : "Hệ sinh thái tiếp vận khép kín 3 đơn vị"}
              </h2>
              <p className="text-slate-100/95 text-sm sm:text-base leading-relaxed drop-shadow-[0_1px_10px_rgba(4,12,26,0.75)]">
                {locale === "zh"
                  ? "关务统筹、陆运车队与海岛驳船协同调度，杜绝环节脱节。"
                  : locale === "en"
                  ? "Customs governance, overland container haulage, and island marine vessels coordinated without handoff gaps."
                  : "Liên kết trực tiếp giữa công ty mẹ và hai đơn vị vận tải thành viên giúp kiểm soát đồng bộ chất lượng, giá cước và tiến độ."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/25">
              {ECOSYSTEM_UNITS.map((unit) => (
                <div
                  key={unit.name}
                  className="rounded-2xl bg-[#020A17]/[0.62] hover:bg-[#041229]/[0.76] backdrop-blur-md border border-white/25 p-6 space-y-4 flex flex-col justify-between transition-colors shadow-[0_24px_56px_-12px_rgba(2,8,20,0.68)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/15">
                      <span className="text-xs font-semibold text-amber-300">
                        {tLoc(unit.tag, locale)}
                      </span>
                      <span className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                        {unit.metric}
                      </span>
                    </div>
                    <h3 translate="no" className="text-base sm:text-lg font-bold text-white">
                      {unit.name}
                    </h3>
                    <p className="text-xs font-semibold text-sky-300">{tLoc(unit.role, locale)}</p>
                    <p className="text-sm text-slate-200 leading-relaxed">{tLoc(unit.desc, locale)}</p>
                  </div>
                  <div className="pt-3 border-t border-white/15 text-xs text-slate-300">
                    {tLoc(unit.metricLabel, locale)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. OPERATIONAL PILLARS WRITTEN DIRECTLY ON LIGHT MINERAL CANVAS (Backdrop Image Fades Softly at Pillar Titles) */}
        <section className="relative z-10 pt-14 sm:pt-20 pb-16 sm:pb-24 overflow-x-clip">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-sky-400"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-[1.2] lg:leading-[1.2] tracking-tight drop-shadow-[0_2px_14px_rgba(4,12,26,0.85)]">
                {locale === "zh"
                  ? "核心运力与合规指标"
                  : locale === "en"
                  ? "Operational scope and asset specifications"
                  : "Năng lực triển khai thực địa"}
              </h2>
              <p className="text-sm sm:text-base text-slate-100/95 leading-relaxed drop-shadow-[0_1px_10px_rgba(4,12,26,0.85)]">
                {locale === "zh"
                  ? "覆盖陆路口岸、自有车队调度及海岛重型工程驳运。"
                  : locale === "en"
                  ? "Field coverage across border gates, owned tractor dispatch, and island marine freight."
                  : "Hệ thống vận hành thực địa đồng bộ từ cửa khẩu đường bộ, đội xe container tới tuyến biển đảo Cô Tô."}
              </p>
            </div>

            {/* 3 Unboxed Columns Written Directly on Emerging Light Canvas + Subtle Dark Watermark Numbers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 pt-6">
              {capabilityPillars.map((pillar, idx) => (
                <div key={pillar.title} className="relative pt-8 space-y-5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none font-display text-[68px] sm:text-[82px] font-extrabold leading-none tracking-tighter text-[#0B254A]/[0.16] absolute -top-2 -left-1 z-0 tabular-nums"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10 space-y-2.5">
                    <div
                      aria-hidden="true"
                      className={`w-8 h-[2px] ${
                        idx === 1 ? "bg-[#D95B00]" : "bg-cobalt"
                      }`}
                    />
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-maritime leading-snug tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>

                  <ul className="relative z-10 space-y-3.5">
                    {pillar.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slateink leading-relaxed"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            idx === 1 ? "text-[#D95B00]" : "text-cobalt"
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 6. STRATEGIC PARTNERS - 24 REAL BRAND LOGOS */}
      <section className="bg-mineral py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                {locale === "zh"
                  ? "战略合作伙伴与标杆客户"
                  : locale === "en"
                  ? "Strategic Partners & Enterprise Clients"
                  : "Đối tác chiến lược & Khách hàng tiêu biểu"}
              </h2>
              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                {locale === "zh"
                  ? "长期陪伴电子智造、精密机械、新能源及大型服装纺织企业畅通中越供应链。"
                  : locale === "en"
                  ? "Trusted long-term cross-border logistics partner for leading global electronics, manufacturing, energy, and textile enterprises."
                  : "Đồng hành bền vững cùng các tập đoàn sản xuất điện tử, cơ khí chính xác, dệt may và thương mại quốc tế trên trục giao thương Việt – Trung."}
              </p>
            </div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-paper border border-slate-200 text-xs font-semibold text-maritime shrink-0 tabular-nums shadow-sm">
              {partnersList.length}{" "}
              {locale === "zh" ? "家标杆合作伙伴" : locale === "en" ? "Key Partners" : "Đối tác tiêu biểu"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {partnersList.map((pt, idx) => (
              <div
                key={`${pt.name}-${idx}`}
                title={`${pt.name}${pt.category ? ` — ${pt.category}` : ""}`}
                className="bg-paper rounded-xl border border-slate-200/85 shadow-sm hover:shadow-md p-4 flex flex-col items-center justify-center gap-2 min-h-[104px] transition-shadow"
              >
                {pt.logo ? (
                  <div className="relative w-full h-12 flex items-center justify-center">
                    <Image
                      src={pt.logo}
                      alt={pt.name}
                      fill
                      loading="lazy"
                      className="object-contain p-0.5"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px"
                    />
                  </div>
                ) : (
                  <div className="text-sm font-extrabold text-maritime text-center">{pt.name}</div>
                )}
                <span className="text-[11px] font-semibold text-slateink text-center line-clamp-1">
                  {pt.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
