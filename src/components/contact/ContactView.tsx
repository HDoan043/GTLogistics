"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Building2, FileText, UserCheck, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPANY_INFO, OFFICE_STATIONS, tLoc, cleanTel } from "@/data/site-content";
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
      {/* Header + Quick Dispatch Bar */}
      <section className="bg-mineral py-12 sm:py-16 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-slateink flex items-center gap-2">
              <Link href="/" className="hover:text-cobalt">
                {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
              </Link>
              <span>/</span>
              <span className="text-maritime font-semibold">
                {locale === "zh" ? "联系方式" : locale === "en" ? "Contact" : "Liên hệ"}
              </span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-maritime leading-[1.1]">
              {locale === "zh"
                ? "企业法人资质与口岸现场驻点"
                : locale === "en"
                ? "Corporate Profile & Border Station Directory"
                : "Thông tin pháp nhân và hệ thống điểm trực"}
            </h1>

            <p className="text-base text-slateink leading-relaxed max-w-[62ch]">
              {locale === "zh"
                ? "直连芒街北仑二桥总指挥部、谅山口岸现场站、海防亭武港办事处及姑苏岛海运码头。"
                : locale === "en"
                ? "Direct access to Mong Cai headquarters, Lang Son border desks, Hai Phong port office, and Co To Island marine terminal."
                : "Kết nối trực tiếp trụ sở Cửa khẩu Bắc Luân 2 Móng Cái, các điểm trực Lạng Sơn, cụm cảng Hải Phòng và đầu mối Cô Tô."}
            </p>
          </div>

          {/* Direct Contact Summary Bar */}
          <div className="bg-maritime text-white p-6 sm:p-7 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 md:divide-x md:divide-white/15">
            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-300">
                  {locale === "zh" ? "24/7 调度热线" : locale === "en" ? "24/7 Hotline" : "Hotline điều vận 24/7"}
                </div>
                <a
                  href={`tel:${telHref}`}
                  className="text-2xl font-extrabold text-white hover:text-amber-300 transition-colors tabular-nums"
                >
                  {displayHotline}
                </a>
              </div>
            </div>

            <div className="md:pl-8 flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-sky-300 shrink-0 mt-1" aria-hidden="true" />
              <div className="min-w-0">
                <div className="text-xs text-slate-300">
                  {locale === "zh" ? "官方单证邮箱" : locale === "en" ? "Official Email" : "Email tiếp nhận chứng từ"}
                </div>
                <a
                  href={`mailto:${displayEmail}`}
                  className="text-lg sm:text-xl font-bold text-white hover:text-amber-300 transition-colors break-all"
                >
                  {displayEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Legal Ledger */}
      <section className="bg-paper py-14 sm:py-16 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-maritime">
            {locale === "zh"
              ? "工商注册与法人信息"
              : locale === "en"
              ? "Legal Entity Details"
              : "Hồ sơ pháp nhân doanh nghiệp"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-rule divide-y md:divide-y-0 md:divide-x divide-rule">
            <div className="p-6 space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt">
                <Building2 className="w-4 h-4 text-gantry" aria-hidden="true" />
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

            <div className="p-6 space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt">
                <FileText className="w-4 h-4 text-gantry" aria-hidden="true" />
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

            <div className="p-6 space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt">
                <UserCheck className="w-4 h-4 text-gantry" aria-hidden="true" />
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
      </section>

      {/* Station Network + Office Photography */}
      <section className="bg-mineral py-16 sm:py-20 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <figure className="bg-paper border border-rule rounded-xl overflow-hidden shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/vietphuc/gt_brand_wall_illuminated.webp"
                    alt="Biển hiệu văn phòng Công ty TNHH Logistics GT tại Móng Cái"
                    fill
                    loading="lazy"
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs text-slateink bg-paper border-t border-rule">
                  {locale === "zh"
                    ? "芒街北仑二桥口岸 GT 物流总部大厅"
                    : locale === "en"
                    ? "GT Logistics HQ reception at Bac Luan 2 Gate, Mong Cai"
                    : "Khu vực tiếp nhận chứng từ tại Trụ sở chính Móng Cái"}
                </figcaption>
              </figure>

              <figure className="bg-paper border border-rule rounded-xl overflow-hidden shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/vietphuc/boardroom_conference.webp"
                    alt="Phòng họp điều hành nghiệp vụ xuất nhập khẩu Logistics GT"
                    fill
                    loading="lazy"
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs text-slateink bg-paper border-t border-rule">
                  {locale === "zh"
                    ? "日常跨境报关与车队调度早会"
                    : locale === "en"
                    ? "Daily customs and fleet dispatch briefing room"
                    : "Phòng họp giao ban nghiệp vụ thông quan và điều vận"}
                </figcaption>
              </figure>
            </div>

            {/* Interactive 4-Station Directory */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-maritime">
                  {locale === "zh"
                    ? "办公网点与口岸现场工作站"
                    : locale === "en"
                    ? "Offices & On-Site Field Stations"
                    : "Hệ thống văn phòng và điểm trực cửa khẩu"}
                </h2>
                <p className="text-sm sm:text-base text-slateink">
                  {locale === "zh"
                    ? "点击查看各区域办公地址与现场受理职责。"
                    : locale === "en"
                    ? "Select a hub to inspect its street address and field scope."
                    : "Chọn từng khu vực để xem địa chỉ cụ thể và phạm vi hỗ trợ trực tiếp."}
                </p>
              </div>

              <div className="divide-y divide-rule border border-rule rounded-xl overflow-hidden bg-paper shadow-sm">
                {stations.map((station) => {
                  const active = station.id === selectedStation.id;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectStation(station.id)}
                      className={`pressable w-full text-left p-5 flex flex-col sm:flex-row sm:items-center gap-4 ${
                        active
                          ? "bg-maritime text-white"
                          : "bg-paper text-maritime hover:bg-mineral/70"
                      }`}
                    >
                      <div className="sm:w-44 shrink-0">
                        <div className="flex items-center gap-2">
                          <MapPin
                            className={`w-4 h-4 shrink-0 ${
                              active ? "text-amber-400" : "text-gantry"
                            }`}
                            aria-hidden="true"
                          />
                          <span translate="no" className="font-bold text-base">
                            {station.city}
                          </span>
                        </div>
                        <div
                          className={`text-xs mt-0.5 pl-6 ${
                            active ? "text-amber-300" : "text-cobalt font-semibold"
                          }`}
                        >
                          {tLoc(station.role, locale)}
                        </div>
                      </div>

                      <div
                        className={`flex-1 sm:border-l sm:pl-5 space-y-1 ${
                          active ? "sm:border-white/20" : "sm:border-slate-200"
                        }`}
                      >
                        <div className="text-sm font-medium leading-snug">
                          {tLoc(station.address, locale)}
                        </div>
                        <div
                          className={`text-xs leading-relaxed ${
                            active ? "text-slate-300" : "text-slateink"
                          }`}
                        >
                          {tLoc(station.note, locale)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                key={selectedStation.id}
                className="panel-swap border-t-2 border-cobalt pt-4 text-sm text-maritime flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <span translate="no" className="font-bold">
                    {selectedStation.city}:{" "}
                  </span>
                  <span className="text-slateink">{tLoc(selectedStation.note, locale)}</span>
                </div>
                <a
                  href={`tel:${telHref}`}
                  className="font-semibold text-cobalt hover:text-gantry tabular-nums"
                >
                  {displayHotline}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Quote Dispatch Panel */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel hotline={displayHotline} taxCode={displayTaxCode} />
        </div>
      </section>
    </div>
  );
}
