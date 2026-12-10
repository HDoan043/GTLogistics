"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Clock, Building2, FileText, UserCheck, MapPin, FileDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPANY_INFO, tLoc, cleanTel, type OfficeStation } from "@/data/site-content";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";
import { buildDefaultVisualStudioBundle } from "@/modules/content/defaults";
import {
  applyGlobalConfigToBundle,
  syncStationsToGlobalConfig,
} from "@/modules/content/sync";
import type { LocalizedText, VisualStudioBundle } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";

interface ContactViewProps {
  bundle?: VisualStudioBundle;
  settings?: Record<string, string>;
  contactData?: any;
}

export function ContactView({ bundle, settings = {} }: ContactViewProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle: studioBundle, updateBundle, openStructuredEditor } = useVisualEdit();

  const activeBundle: VisualStudioBundle =
    (isEditing && studioBundle) || bundle || buildDefaultVisualStudioBundle(settings);

  const c = activeBundle.contact;
  const g = activeBundle.globalConfig;
  const stations = c.stations;

  const [selectedStationId, setSelectedStationId] = useState(stations[0]?.id || "mong-cai");

  useEffect(() => {
    try {
      const station = new URLSearchParams(window.location.search).get("station");
      if (station && stations.some((s) => s.id === station)) {
        setSelectedStationId(station);
      }
    } catch {
      // Ignore query errors
    }
  }, [stations]);

  useEffect(() => {
    if (!stations.some((s) => s.id === selectedStationId) && stations[0]) {
      setSelectedStationId(stations[0].id);
    }
  }, [stations, selectedStationId]);

  const handleSelectStation = (id: string) => {
    setSelectedStationId(id);
    if (isEditing) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("station", id);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history restrictions
    }
  };

  const selectedStation = stations.find((s) => s.id === selectedStationId) || stations[0];

  const companyLoc: LocalizedText = {
    vi: g.companyName || COMPANY_INFO.companyName.vi,
    en: g.companyNameEn || COMPANY_INFO.companyName.en,
    zh: g.companyNameZh || COMPANY_INFO.companyName.zh,
  };
  const displayTaxCode = g.taxCode || COMPANY_INFO.taxCode;
  const displayRepLoc: LocalizedText = {
    vi: g.legalRep || COMPANY_INFO.legalRepLoc.vi,
    en: g.legalRepEn || COMPANY_INFO.legalRepLoc.en,
    zh: g.legalRepZh || COMPANY_INFO.legalRepLoc.zh,
  };
  const displayHotline = g.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayEmail = g.email || COMPANY_INFO.email;
  const displayHoursLoc: LocalizedText = {
    vi: g.workingHours || "24/7 — Hỗ trợ thông quan liên tục kể cả ngày lễ",
    en: g.workingHoursEn || "24/7 — Continuous customs & dispatch support",
    zh: g.workingHoursZh || "24/7 — 全天候通关与车船调度支持",
  };

  const updateStationAt = (idx: number, patch: Partial<OfficeStation>) => {
    updateBundle((prev) => {
      const nextStations = [...prev.contact.stations];
      nextStations[idx] = { ...nextStations[idx], ...patch };
      return syncStationsToGlobalConfig({
        ...prev,
        contact: { ...prev.contact, stations: nextStations },
      });
    });
  };

  const stationFields = [
    { key: "city", label: "Tên thành phố / Khu vực", type: "localized" as const },
    { key: "role", label: "Vai trò văn phòng / điểm trực", type: "localized" as const },
    { key: "address", label: "Địa chỉ cụ thể", type: "localizedTextarea" as const },
    { key: "note", label: "Ghi chú hoạt động / tuyến kết nối", type: "localizedTextarea" as const },
  ];

  const handleAddStation = () => {
    const newStation: OfficeStation = {
      id: `station-${Date.now()}`,
      city: { vi: "Điểm trực mới", en: "New Station", zh: "新增驻点" },
      role: { vi: "ĐIỂM TRỰC CỬA KHẨU", en: "FIELD DESK", zh: "口岸驻点" },
      address: { vi: "Nhập địa chỉ văn phòng / bến bãi", en: "Enter office address", zh: "请输入详细地址" },
      note: { vi: "Hỗ trợ khai báo & điều xe trực tiếp 24/7.", en: "Direct 24/7 dispatch support.", zh: "提供24小时现场清关与调度支持。" },
    };
    openStructuredEditor({
      title: "Thêm Văn phòng / Điểm trực mới",
      fields: stationFields,
      initialValue: newStation,
      onSave: (created) => {
        updateBundle((prev) =>
          syncStationsToGlobalConfig({
            ...prev,
            contact: { ...prev.contact, stations: [...prev.contact.stations, created] },
          })
        );
        setSelectedStationId(created.id);
      },
    });
  };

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
              <EditableText
                value={c.breadcrumb}
                label="Breadcrumb trang Liên hệ"
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, breadcrumb: val },
                  }))
                }
              />
            </span>
          </nav>

          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
              <EditableText
                value={c.heroTitle}
                label="Tiêu đề chính Hero Liên hệ"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, heroTitle: val },
                  }))
                }
              />
            </h1>

            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-[62ch]">
              <EditableText
                value={c.heroSubtitle}
                label="Mô tả Hero Liên hệ"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, heroSubtitle: val },
                  }))
                }
              />
            </p>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" />
      </section>

      {/* UNIFIED WHITE EDITORIAL STAGE (Section 01 Legal Dossier + Section 02 Station Network Connected by Continuous Silk Ribbon) */}
      <div className="relative bg-paper overflow-x-clip">
        <SilkRibbonBackdrop className="top-16 sm:top-20" />

        {/* 2. FLOATING DIRECT CONTACT BAR + CORPORATE LEGAL DOSSIER */}
        <section className="relative z-10 pb-8 sm:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Elevated Direct Contact Summary Bar */}
            <div className="-mt-8 sm:-mt-10 relative z-20 bg-maritime text-white p-6 sm:p-7 rounded-2xl shadow-[0_24px_56px_-14px_rgba(11,31,58,0.38)] border border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-white/15 items-center">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs text-slate-300">
                    <EditableText
                      value={c.hotlineCardLabel}
                      label="Nhãn Hotline thanh liên hệ"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, hotlineCardLabel: val },
                        }))
                      }
                    />
                  </div>
                  <a
                    href={`tel:${telHref}`}
                    className="text-xl sm:text-2xl font-extrabold text-white hover:text-amber-300 transition-colors tabular-nums"
                  >
                    <EditableText
                      value={displayHotline}
                      label="Hotline điều vận"
                      plainText
                      syncHint="Số Hotline dùng chung — tự động cập nhật Header, Chân trang, Nút gọi nổi, Báo giá & Hồ sơ PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { hotline: val }))
                      }
                    />
                  </a>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <EditableText
                      value={displayHoursLoc}
                      label="Giờ làm việc / Trực điều vận"
                      syncHint="Đồng bộ trực tiếp với Cài đặt Website (/admin/settings) & Hồ sơ PDF."
                      onSaveLocalized={(val) =>
                        updateBundle((prev) =>
                          applyGlobalConfigToBundle(prev, {
                            workingHours: val.vi,
                            workingHoursEn: val.en,
                            workingHoursZh: val.zh,
                          })
                        )
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="md:pl-6 flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-sky-300" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs text-slate-300">
                    <EditableText
                      value={c.emailCardLabel}
                      label="Nhãn Email thanh liên hệ"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, emailCardLabel: val },
                        }))
                      }
                    />
                  </div>
                  <a
                    href={`mailto:${displayEmail}`}
                    className="text-base sm:text-lg font-bold text-white hover:text-amber-300 transition-colors break-all"
                  >
                    <EditableText
                      value={displayEmail}
                      label="Email doanh nghiệp"
                      plainText
                      syncHint="Đồng bộ ngay sang Chân trang, Cấu hình Website & Hồ sơ PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { email: val }))
                      }
                    />
                  </a>
                </div>
              </div>

              <div className="md:pl-6 flex md:justify-end">
                <a
                  href={`/api/company-profile/pdf?download=1&lang=${locale}${g.profileVersion ? `&v=${encodeURIComponent(g.profileVersion)}` : ""}`}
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
                    <EditableText
                      value={c.pdfButtonLabel}
                      label="Nhãn nút tải PDF"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, pdfButtonLabel: val },
                        }))
                      }
                    />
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
                  <EditableText
                    value={c.legalHeading}
                    label="Tiêu đề Hồ sơ pháp nhân"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, legalHeading: val },
                      }))
                    }
                  />
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-2 relative overflow-hidden">
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-cobalt" />
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt pt-1">
                    <Building2 className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      <EditableText
                        value={c.cardCompanyLabel}
                        label="Nhãn thẻ Tên doanh nghiệp"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, cardCompanyLabel: val },
                          }))
                        }
                      />
                    </span>
                  </div>
                  <div translate="no" className="text-base sm:text-lg font-bold text-maritime">
                    <EditableText
                      value={companyLoc}
                      label="Tên doanh nghiệp chính thức"
                      syncHint="Đồng bộ ngay Header, Chân trang, Giới thiệu, Cấu hình & Hồ sơ PDF."
                      onSaveLocalized={(val) =>
                        updateBundle((prev) =>
                          applyGlobalConfigToBundle(prev, {
                            companyName: val.vi,
                            companyNameEn: val.en,
                            companyNameZh: val.zh,
                          })
                        )
                      }
                    />
                  </div>
                  <p className="text-xs text-slateink">
                    <EditableText
                      value={c.cardCompanySub}
                      label="Ghi chú thẻ Tên doanh nghiệp"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, cardCompanySub: val },
                        }))
                      }
                    />
                  </p>
                </div>

                <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-2 relative overflow-hidden">
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#D95B00]" />
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt pt-1">
                    <FileText className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      <EditableText
                        value={c.cardTaxLabel}
                        label="Nhãn thẻ Mã số thuế"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, cardTaxLabel: val },
                          }))
                        }
                      />
                    </span>
                  </div>
                  <div translate="no" className="text-xl font-extrabold text-maritime tabular-nums">
                    <EditableText
                      value={displayTaxCode}
                      label="Mã số thuế"
                      plainText
                      syncHint="Đồng bộ ngay toàn trang, Chân trang, Khung báo giá, Giới thiệu & Hồ sơ PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { taxCode: val }))
                      }
                    />
                  </div>
                  <p className="text-xs text-slateink">
                    <EditableText
                      value={c.cardTaxSub}
                      label="Ghi chú thẻ Mã số thuế"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, cardTaxSub: val },
                        }))
                      }
                    />
                  </p>
                </div>

                <div className="surface-3d-card rounded-2xl bg-paper border border-slate-200/90 p-6 space-y-2 relative overflow-hidden">
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-maritime" />
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-cobalt pt-1">
                    <UserCheck className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      <EditableText
                        value={c.cardRepLabel}
                        label="Nhãn thẻ Đại diện pháp luật"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, cardRepLabel: val },
                          }))
                        }
                      />
                    </span>
                  </div>
                  <div className="text-lg font-bold text-maritime">
                    <EditableText
                      value={displayRepLoc}
                      label="Người đại diện pháp luật"
                      syncHint="Đồng bộ ngay sang Chân trang, Cấu hình Website & Hồ sơ PDF."
                      onSaveLocalized={(val) =>
                        updateBundle((prev) =>
                          applyGlobalConfigToBundle(prev, {
                            legalRep: val.vi,
                            legalRepEn: val.en,
                            legalRepZh: val.zh,
                          })
                        )
                      }
                    />
                  </div>
                  <p className="text-xs text-slateink">
                    <EditableText
                      value={c.cardRepSub}
                      label="Chức danh người đại diện"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, cardRepSub: val },
                        }))
                      }
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. STATION NETWORK + LAYERED OVERLAPPING OFFICE PHOTOS */}
        <section className="relative z-10 pt-8 sm:pt-12 pb-16 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Illustration Column: Two Overlapping Office Photographs with Deep 3D Drop Shadows */}
              <div className="lg:col-span-5 relative py-2 sm:py-4">
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute top-8 right-4 left-6 bottom-8 rounded-2xl bg-blueprint-dots border border-slate-200/80 bg-[#F8FAFC]/70"
                />

                <div className="relative z-10 w-[88%] mr-auto rounded-2xl overflow-hidden border-[5px] border-white shadow-[0_26px_64px_-14px_rgba(6,19,38,0.34)] bg-paper -rotate-[1.2deg]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={c.photo1}
                      alt="Phòng họp điều hành nghiệp vụ xuất nhập khẩu Logistics GT"
                      fill
                      loading="lazy"
                      unoptimized={c.photo1.startsWith("/uploads/")}
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 88vw, 38vw"
                    />
                    <EditableImageOverlay
                      label="Đổi ảnh văn phòng 1"
                      currentUrl={c.photo1}
                      compact
                      onSelect={(url) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, photo1: url },
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="relative z-20 w-[88%] ml-auto -mt-12 sm:-mt-20 rounded-2xl overflow-hidden border-[6px] border-white shadow-[0_32px_72px_-16px_rgba(6,19,38,0.42)] bg-paper rotate-[1.2deg]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={c.photo2}
                      alt="Biển hiệu văn phòng Công ty TNHH Logistics GT tại Móng Cái"
                      fill
                      loading="lazy"
                      unoptimized={c.photo2.startsWith("/uploads/")}
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 88vw, 38vw"
                    />
                    <EditableImageOverlay
                      label="Đổi ảnh văn phòng 2"
                      currentUrl={c.photo2}
                      compact
                      onSelect={(url) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, photo2: url },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Right Interactive Station Pipeline Directly Over Clean White Surface */}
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
                    <EditableText
                      value={c.stationsHeading}
                      label="Tiêu đề Hệ thống văn phòng & điểm trực"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, stationsHeading: val },
                        }))
                      }
                    />
                  </h2>
                </div>

                {/* Connected Pipeline Steps Written Directly Over Background (No Side Left Border Bar) */}
                <div className="relative pl-14 space-y-6 py-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[19px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#D95B00] via-cobalt/70 to-maritime/40"
                  />
                  {stations.map((station, idx) => {
                    const active = station.id === selectedStation?.id;
                    const stepLabel = `0${idx + 1}`;
                    return (
                      <div key={station.id} className="relative flex items-start justify-between gap-3">
                        <button
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectStation(station.id)}
                          className="pressable relative flex-1 text-left group transition-all py-1.5"
                        >
                          <span
                            className={`absolute -left-14 top-1 w-10 h-10 rounded-full text-xs font-extrabold tabular-nums flex items-center justify-center transition-all ${
                              active
                                ? "bg-[#D95B00] text-white shadow-[0_8px_20px_rgba(217,91,0,0.42)] ring-4 ring-white/90 scale-105"
                                : "bg-white text-maritime border-2 border-cobalt/45 group-hover:border-[#D95B00] shadow-sm"
                            }`}
                          >
                            {stepLabel}
                          </span>

                          <span className="block space-y-1">
                            <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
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
                                  className={`font-bold text-sm sm:text-[15px] ${
                                    active ? "text-[#B34A00]" : "text-maritime group-hover:text-cobalt"
                                  }`}
                                >
                                  <EditableText
                                    value={station.city}
                                    label={`Tên điểm trực #${idx + 1}`}
                                    onSaveLocalized={(val) => updateStationAt(idx, { city: val })}
                                  />
                                </span>
                              </span>
                              <span className="text-sm font-semibold text-cobalt">
                                •{" "}
                                <EditableText
                                  value={station.role}
                                  label={`Vai trò điểm trực (${tLoc(station.city, locale)})`}
                                  onSaveLocalized={(val) => updateStationAt(idx, { role: val })}
                                />
                              </span>
                            </span>

                            <span className="block text-sm font-medium text-maritime leading-snug">
                              <EditableText
                                value={station.address}
                                label={`Địa chỉ (${tLoc(station.city, locale)})`}
                                multiline
                                syncHint={
                                  idx <= 3
                                    ? "Địa chỉ điểm trực tự động đồng bộ với Chân trang Footer, Trang Giới thiệu, Cấu hình & Hồ sơ PDF."
                                    : undefined
                                }
                                onSaveLocalized={(val) => updateStationAt(idx, { address: val })}
                              />
                            </span>
                            <span className="block text-sm text-slateink leading-relaxed">
                              <EditableText
                                value={station.note}
                                label={`Ghi chú (${tLoc(station.city, locale)})`}
                                multiline
                                onSaveLocalized={(val) => updateStationAt(idx, { note: val })}
                              />
                            </span>
                          </span>
                        </button>

                        {isEditing && (
                          <div className="pt-1 shrink-0">
                            <EditableItemActions
                              itemLabel={tLoc(station.city, locale)}
                              index={idx}
                              total={stations.length}
                              onEdit={() =>
                                openStructuredEditor({
                                  title: `Chỉnh sửa điểm trực: ${tLoc(station.city, locale)}`,
                                  subtitle: "Thay đổi địa chỉ tự động cập nhật sang Chân trang Footer & Cấu hình Website.",
                                  fields: stationFields,
                                  initialValue: station,
                                  onSave: (val) => updateStationAt(idx, val),
                                })
                              }
                              onMoveUp={() =>
                                updateBundle((prev) => {
                                  const arr = [...prev.contact.stations];
                                  [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                                  return syncStationsToGlobalConfig({
                                    ...prev,
                                    contact: { ...prev.contact, stations: arr },
                                  });
                                })
                              }
                              onMoveDown={() =>
                                updateBundle((prev) => {
                                  const arr = [...prev.contact.stations];
                                  [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
                                  return syncStationsToGlobalConfig({
                                    ...prev,
                                    contact: { ...prev.contact, stations: arr },
                                  });
                                })
                              }
                              onDelete={() =>
                                updateBundle((prev) =>
                                  syncStationsToGlobalConfig({
                                    ...prev,
                                    contact: {
                                      ...prev.contact,
                                      stations: prev.contact.stations.filter((_, i) => i !== idx),
                                    },
                                  })
                                )
                              }
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {isEditing && (
                    <div className="pt-2">
                      <EditableAddButton
                        label="Thêm văn phòng / điểm trực"
                        onClick={handleAddStation}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4. EMBEDDED QUOTE DISPATCH PANEL */}
      <section className="bg-mineral py-16 sm:py-20 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel
            hotline={displayHotline}
            taxCode={displayTaxCode}
            quotePanelData={activeBundle.quotePanel}
            servicesList={activeBundle.servicesPage.items}
          />
        </div>
      </section>
    </div>
  );
}
