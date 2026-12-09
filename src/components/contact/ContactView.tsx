"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Building2, FileText, UserCheck, MapPin, FileDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPANY_INFO, OFFICE_STATIONS, tLoc, cleanTel } from "@/data/site-content";
import { OceanWaveDivider } from "@/components/common/OceanWaveDivider";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";

interface ContactViewProps {
  settings: Record<string, string>;
  contactData: any;
}

export function ContactView({ settings, contactData }: ContactViewProps) {
  const { locale } = useLanguage();
  const [selectedStationId, setSelectedStationId] = useState(OFFICE_STATIONS[0].id);

  const displayCompany =
    locale === "vi" && settings.companyName
      ? settings.companyName
      : tLoc(COMPANY_INFO.companyName, locale);
  const displayTaxCode = settings.taxCode || contactData?.taxCode || COMPANY_INFO.taxCode;
  const displayRep = settings.legalRep || contactData?.legalRep || COMPANY_INFO.legalRep;
  const displayHotline = settings.hotline || contactData?.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayEmail = settings.email || contactData?.email || COMPANY_INFO.email;

  const stations = OFFICE_STATIONS.map((base, idx) => {
    let viAddress = base.address.vi;
    if (idx === 0 && (settings.headquarters || contactData?.offices?.[0]?.address)) {
      viAddress = settings.headquarters || contactData?.offices?.[0]?.address;
    } else if (
      idx === 1 &&
      (settings.branchLangSon || settings.borderHuuNghiTanThanh || contactData?.offices?.[1]?.address)
    ) {
      viAddress =
        settings.branchLangSon || settings.borderHuuNghiTanThanh || contactData?.offices?.[1]?.address;
    } else if (idx === 2 && (settings.branchHaiPhong || contactData?.offices?.[2]?.address)) {
      viAddress = settings.branchHaiPhong || contactData?.offices?.[2]?.address;
    } else if (idx === 3 && (settings.branchCoTo || settings.portCoTo || contactData?.offices?.[3]?.address)) {
      viAddress = settings.branchCoTo || settings.portCoTo || contactData?.offices?.[3]?.address;
    }
    return {
      ...base,
      address: {
        ...base.address,
        vi: viAddress,
      },
    };
  });

  useEffect(() => {
    try {
      const station = new URLSearchParams(window.location.search).get("station");
      if (station && OFFICE_STATIONS.some((s) => s.id === station)) {
        setSelectedStationId(station);
      }
    } catch {
      // Ignore query errors
    }
  }, []);

  const handleSelectStation = (id: string) => {
    setSelectedStationId(id);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("station", id);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history restrictions
    }
  };

  const selectedStation = stations.find((s) => s.id === selectedStationId) || stations[0];

  return (
    <div className="flex flex-col">
      {/* 1. MARITIME NAVY HERO + OCEAN WAVE */}
      <section className="relative bg-[#061C3B] text-white pt-28 pb-28 sm:pt-36 sm:pb-36 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,91,158,0.28),_transparent_62%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <span className="text-amber-300 font-semibold">
              {locale === "zh" ? "联系方式" : locale === "en" ? "Contact" : "Liên hệ"}
            </span>
          </nav>

          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
              {locale === "zh"
                ? "企业法人资质与口岸现场驻点"
                : locale === "en"
                ? "Corporate Profile & Border Station Directory"
                : "Thông tin pháp nhân và hệ thống điểm trực"}
            </h1>

            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-[62ch]">
              {locale === "zh"
                ? "直连芒街北仑二桥总指挥部、谅山口岸现场站、海防亭武港办事处及姑苏岛海运码头。"
                : locale === "en"
                ? "Direct access to Mong Cai headquarters, Lang Son border desks, Hai Phong port office, and Co To Island marine terminal."
                : "Kết nối trực tiếp trụ sở Cửa khẩu Bắc Luân 2 Móng Cái, các điểm trực Lạng Sơn, cụm cảng Hải Phòng và đầu mối Cô Tô."}
            </p>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" />
      </section>

      {/* 2. FLOATING DIRECT CONTACT BAR + CORPORATE LEGAL DOSSIER */}
      <section className="bg-paper pb-16 sm:pb-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Elevated Direct Contact Summary Bar */}
          <div className="-mt-8 sm:-mt-10 relative z-20 bg-maritime text-white p-6 sm:p-7 rounded-2xl shadow-[0_24px_56px_-14px_rgba(11,31,58,0.38)] border border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-white/15 items-center">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs text-slate-300">
                  {locale === "zh" ? "24/7 调度热线" : locale === "en" ? "24/7 Hotline" : "Hotline điều vận 24/7"}
                </div>
                <a
                  href={`tel:${telHref}`}
                  className="text-xl sm:text-2xl font-extrabold text-white hover:text-amber-300 transition-colors tabular-nums"
                >
                  {displayHotline}
                </a>
              </div>
            </div>

            <div className="md:pl-6 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-sky-300" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-slate-300">
                  {locale === "zh" ? "官方单证邮箱" : locale === "en" ? "Official Email" : "Email tiếp nhận chứng từ"}
                </div>
                <a
                  href={`mailto:${displayEmail}`}
                  className="text-base sm:text-lg font-bold text-white hover:text-amber-300 transition-colors break-all"
                >
                  {displayEmail}
                </a>
              </div>
            </div>

            <div className="md:pl-6 flex md:justify-end">
              <a
                href={`/api/company-profile/pdf?download=1&lang=${locale}`}
                download={
                  locale === "zh"
                    ? "GT物流企业能力手册.pdf"
                    : locale === "en"
                    ? "GT Logistics Company Profile.pdf"
                    : "Hồ sơ năng lực Logistics GT.pdf"
                }
                className="pressable w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <FileDown className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {locale === "zh"
                    ? "下载企业能力手册 (PDF)"
                    : locale === "en"
                    ? "Company Profile (PDF)"
                    : "Hồ sơ năng lực (PDF)"}
                </span>
              </a>
            </div>
          </div>

          {/* Corporate Legal Ledger Cards */}
          <div className="space-y-6">
            <div className="relative pt-10 sm:pt-12 space-y-3">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-display text-[104px] sm:text-[132px] font-extrabold leading-none tracking-tighter text-[#0B254A]/[0.18] absolute -top-4 sm:-top-7 -left-1 z-0 tabular-nums"
              >
                01
              </span>
              <div
                aria-hidden="true"
                className="relative z-10 w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
              />
              <h2 className="relative z-10 font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                {locale === "zh"
                  ? "工商注册与法人信息"
                  : locale === "en"
                  ? "Legal Entity Details"
                  : "Hồ sơ pháp nhân doanh nghiệp"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-2 relative overflow-hidden">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-cobalt" />
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt pt-1">
                  <Building2 className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{locale === "zh" ? "企业全称" : locale === "en" ? "Company name" : "Tên doanh nghiệp"}</span>
                </div>
                <div translate="no" className="text-base sm:text-lg font-bold text-maritime">
                  {displayCompany}
                </div>
                <p className="text-xs text-slateink">
                  {locale === "zh"
                    ? "广宁省计划与投资厅依法核准设立"
                    : locale === "en"
                    ? "Licensed by Quang Ninh Department of Planning & Investment"
                    : "Cấp phép bởi Sở KH&ĐT Tỉnh Quảng Ninh"}
                </p>
              </div>

              <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-2 relative overflow-hidden">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#D95B00]" />
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt pt-1">
                  <FileText className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{locale === "zh" ? "企业税号 (MST)" : locale === "en" ? "Tax ID (MST)" : "Mã số thuế"}</span>
                </div>
                <div translate="no" className="text-xl font-extrabold text-maritime tabular-nums">
                  {displayTaxCode}
                </div>
                <p className="text-xs text-slateink">
                  {locale === "zh"
                    ? "100% 正贸海关申报与增值税发票合规"
                    : locale === "en"
                    ? "100% official customs clearance and VAT billing"
                    : "Đầy đủ hóa đơn GTGT và chứng từ thông quan chính ngạch"}
                </p>
              </div>

              <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-2 relative overflow-hidden">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-maritime" />
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt pt-1">
                  <UserCheck className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {locale === "zh" ? "法定代表人" : locale === "en" ? "Legal representative" : "Đại diện pháp luật"}
                  </span>
                </div>
                <div className="text-lg font-bold text-maritime">{displayRep}</div>
                <p className="text-xs text-slateink">
                  {locale === "zh"
                    ? "执行董事 / 总经理"
                    : locale === "en"
                    ? "Managing Director"
                    : "Giám đốc điều hành"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATION NETWORK + FULL-HEIGHT OFFICE PHOTOS (Left stretched to match content + 4-Step Pipeline directly over photo backdrop) */}
      <section className="relative bg-mineral py-16 sm:py-24 border-b border-slate-200/80 overflow-x-clip">
        {/* Background Office Photography Underlay for Pipeline Text-on-Image Clarity */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/vietphuc/hero_office_panoramic.webp"
            alt=""
            fill
            loading="lazy"
            className="object-cover object-center opacity-25 scale-[1.02]"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(110deg, rgba(244,246,248,0.88) 0%, rgba(244,246,248,0.74) 48%, rgba(255,255,255,0.80) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Illustration Column: Stretched Vertically to Equal Full Height of Right Pipeline Content */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="relative flex-1 min-h-[240px] rounded-2xl overflow-hidden shadow-[0_24px_56px_-14px_rgba(6,19,38,0.28)] bg-paper">
                <Image
                  src="/images/vietphuc/boardroom_conference.webp"
                  alt="Phòng họp điều hành nghiệp vụ xuất nhập khẩu Logistics GT"
                  fill
                  loading="lazy"
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="relative flex-1 min-h-[240px] rounded-2xl overflow-hidden shadow-[0_28px_64px_-14px_rgba(6,19,38,0.34)] bg-paper">
                <Image
                  src="/images/vietphuc/gt_brand_wall_illuminated.webp"
                  alt="Biển hiệu văn phòng Công ty TNHH Logistics GT tại Móng Cái"
                  fill
                  loading="lazy"
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            {/* Right Interactive 4-Station Pipeline Directly Over Photo Backdrop */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="relative pt-10 sm:pt-12 space-y-3">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display text-[104px] sm:text-[132px] font-extrabold leading-none tracking-tighter text-[#0B254A]/[0.18] absolute -top-4 sm:-top-7 -left-1 z-0 tabular-nums"
                >
                  02
                </span>
                <div
                  aria-hidden="true"
                  className="relative z-10 w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
                />
                <h2 className="relative z-10 font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                  {locale === "zh"
                    ? "办公网点与口岸现场工作站"
                    : locale === "en"
                    ? "Offices & On-Site Field Stations"
                    : "Hệ thống văn phòng và điểm trực cửa khẩu"}
                </h2>
                <p className="relative z-10 text-sm sm:text-base text-maritime/80 font-medium">
                  {locale === "zh"
                    ? "点击各站点节点查看详细办公地址与现场受理范围。"
                    : locale === "en"
                    ? "Select any pipeline station to inspect its street address and field scope."
                    : "Chọn từng mốc trong hệ thống để xem địa chỉ cụ thể và phạm vi hỗ trợ trực tiếp."}
                </p>
              </div>

              {/* 4 Connected Pipeline Steps Written Directly Over Background (No Heavy Box Cards) */}
              <div className="relative pl-14 space-y-6 py-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[19px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#D95B00] via-cobalt/70 to-maritime/40"
                />
                {stations.map((station, idx) => {
                  const active = station.id === selectedStation.id;
                  const stepLabel = `0${idx + 1}`;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectStation(station.id)}
                      className={`pressable relative w-full text-left group transition-all py-1.5 pl-4 border-l-2 ${
                        active
                          ? "border-l-[#D95B00]"
                          : "border-l-transparent hover:border-l-cobalt/40"
                      }`}
                    >
                      <span
                        className={`absolute -left-14 top-1 w-10 h-10 rounded-full text-xs font-extrabold tabular-nums flex items-center justify-center transition-all ${
                          active
                            ? "bg-[#D95B00] text-white shadow-[0_8px_20px_rgba(217,91,0,0.42)] ring-4 ring-white/90 scale-105"
                            : "bg-white/95 text-maritime border-2 border-cobalt/45 group-hover:border-[#D95B00] shadow-sm"
                        }`}
                      >
                        {stepLabel}
                      </span>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className={`w-4 h-4 shrink-0 ${
                                active ? "text-[#D95B00]" : "text-cobalt"
                              }`}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span
                              translate="no"
                              className={`font-display font-extrabold text-base sm:text-lg ${
                                active ? "text-[#B34A00]" : "text-maritime group-hover:text-cobalt"
                              }`}
                            >
                              {station.city}
                            </span>
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wider text-cobalt">
                            • {tLoc(station.role, locale)}
                          </span>
                        </div>

                        <div className="text-sm font-semibold text-maritime leading-snug">
                          {tLoc(station.address, locale)}
                        </div>
                        <div className="text-xs sm:text-sm text-maritime/85 leading-relaxed">
                          {tLoc(station.note, locale)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                key={selectedStation.id}
                className="panel-swap border-t border-maritime/15 pt-4 text-sm text-maritime flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <span translate="no" className="font-bold text-[#B34A00]">
                    {selectedStation.city}:{" "}
                  </span>
                  <span className="font-medium text-maritime/90">{tLoc(selectedStation.note, locale)}</span>
                </div>
                <a
                  href={`tel:${telHref}`}
                  className="font-bold text-cobalt hover:text-gantry tabular-nums"
                >
                  {displayHotline}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EMBEDDED QUOTE DISPATCH PANEL */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel hotline={displayHotline} taxCode={displayTaxCode} />
        </div>
      </section>
    </div>
  );
}
