"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, MapPin, PhoneCall, ArrowUpRight, FileDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import {
  COMPANY_INFO,
  OFFICE_STATIONS,
  SERVICES,
  tLoc,
  cleanTel,
  type OfficeStation,
} from "@/data/site-content";
import { DEFAULT_GLOBAL_CONFIG } from "@/modules/content/defaults";
import { applyGlobalConfigToBundle } from "@/modules/content/sync";
import type { GlobalCompanyConfig, LocalizedText } from "@/modules/content/types";
import type { HeaderServiceNavItem } from "@/components/layout/SiteHeader";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";

interface SiteFooterProps {
  companyName?: string;
  hotline?: string;
  email?: string;
  headquarters?: string;
  branchLangSon?: string;
  branchHaiPhong?: string;
  taxCode?: string;
  legalRep?: string;
  globalConfig?: GlobalCompanyConfig;
  servicesNav?: HeaderServiceNavItem[];
  officeStations?: OfficeStation[];
  embeddedInStudio?: boolean;
}

export function SiteFooter({
  companyName,
  hotline,
  email,
  headquarters,
  branchLangSon,
  branchHaiPhong,
  taxCode,
  legalRep,
  globalConfig,
  servicesNav,
  officeStations,
  embeddedInStudio = false,
}: SiteFooterProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { isEditing, bundle, updateBundle } = useVisualEdit();

  if (!embeddedInStudio && pathname?.startsWith("/admin")) {
    return null;
  }

  const activeConfig: GlobalCompanyConfig =
    (isEditing && bundle?.globalConfig) ||
    globalConfig || {
      ...DEFAULT_GLOBAL_CONFIG,
      ...(companyName ? { companyName } : {}),
      ...(hotline ? { hotline } : {}),
      ...(email ? { email } : {}),
      ...(headquarters ? { headquarters } : {}),
      ...(branchLangSon ? { branchLangSon } : {}),
      ...(branchHaiPhong ? { branchHaiPhong } : {}),
      ...(taxCode ? { taxCode } : {}),
      ...(legalRep ? { legalRep } : {}),
    };

  const activeServices: HeaderServiceNavItem[] =
    (isEditing && bundle?.servicesPage?.items) ||
    servicesNav ||
    SERVICES.map((s) => ({
      slug: s.slug,
      anchor: s.anchor,
      shortTitle: s.shortTitle,
      shortDesc: s.shortDesc,
    }));

  const rawStations: OfficeStation[] =
    (isEditing && bundle?.contact?.stations) || officeStations || OFFICE_STATIONS;

  const companyLoc: LocalizedText = {
    vi: activeConfig.companyName || COMPANY_INFO.companyName.vi,
    en: activeConfig.companyNameEn || COMPANY_INFO.companyName.en,
    zh: activeConfig.companyNameZh || COMPANY_INFO.companyName.zh,
  };
  const footerDescLoc: LocalizedText = {
    vi: activeConfig.footerDesc || DEFAULT_GLOBAL_CONFIG.footerDesc,
    en: activeConfig.footerDescEn || DEFAULT_GLOBAL_CONFIG.footerDescEn,
    zh: activeConfig.footerDescZh || DEFAULT_GLOBAL_CONFIG.footerDescZh,
  };
  const taglineLoc: LocalizedText = {
    vi: activeConfig.tagline || COMPANY_INFO.slogan.vi,
    en: activeConfig.taglineEn || COMPANY_INFO.slogan.en,
    zh: activeConfig.taglineZh || COMPANY_INFO.slogan.zh,
  };

  const displayHotline = activeConfig.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayEmail = activeConfig.email || COMPANY_INFO.email;
  const displayTaxCode = activeConfig.taxCode || COMPANY_INFO.taxCode;
  const displayRepLoc: LocalizedText = {
    vi: activeConfig.legalRep || COMPANY_INFO.legalRepLoc.vi,
    en: activeConfig.legalRepEn || COMPANY_INFO.legalRepLoc.en,
    zh: activeConfig.legalRepZh || COMPANY_INFO.legalRepLoc.zh,
  };
  const displayLogo = activeConfig.logoUrl || "/images/gt_logo.webp";

  const pdfVersionSuffix = activeConfig.profileVersion ? `&v=${encodeURIComponent(activeConfig.profileVersion)}` : "";
  const pdfHref = `/api/company-profile/pdf?download=1&lang=${locale}${pdfVersionSuffix}`;
  const pdfDownloadName =
    locale === "zh"
      ? "GT物流企业能力手册.pdf"
      : locale === "en"
      ? "GT Logistics Company Profile.pdf"
      : "Hồ sơ năng lực Logistics GT.pdf";

  const footerStations = rawStations.slice(0, 3).map((st, idx) => {
    const syncedAddress: LocalizedText =
      idx === 0
        ? {
            vi: activeConfig.headquarters || st.address.vi,
            en: activeConfig.headquartersEn || st.address.en,
            zh: activeConfig.headquartersZh || st.address.zh,
          }
        : idx === 1
        ? {
            vi: activeConfig.branchLangSon || st.address.vi,
            en: activeConfig.branchLangSonEn || st.address.en,
            zh: activeConfig.branchLangSonZh || st.address.zh,
          }
        : idx === 2
        ? {
            vi: activeConfig.branchHaiPhong || st.address.vi,
            en: activeConfig.branchHaiPhongEn || st.address.en,
            zh: activeConfig.branchHaiPhongZh || st.address.zh,
          }
        : st.address;

    return {
      id: st.id,
      city: st.city,
      address: tLoc(syncedAddress, locale),
      syncedAddress,
      idx,
    };
  });

  return (
    <footer className="relative bg-maritime text-slate-200 overflow-hidden">
      {/* Subtle Top Maritime Horizon Ribbon */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#005B9E] via-[#38BDF8] to-[#D95B00]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Legal Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3 group">
              <div className="relative shrink-0">
                <Link href="/" className="block">
                  <Image
                    src={displayLogo}
                    alt="GT Logistics"
                    width={180}
                    height={108}
                    loading="eager"
                    unoptimized={displayLogo.startsWith("/uploads/") || displayLogo.endsWith(".svg")}
                    className="h-10 sm:h-11 w-auto object-contain drop-shadow-[0_2px_10px_rgba(4,12,26,0.55)]"
                  />
                </Link>
                <EditableImageOverlay
                  label="Logo"
                  currentUrl={displayLogo}
                  compact
                  position="bottom-right"
                  onSelect={(url) =>
                    updateBundle((prev) => applyGlobalConfigToBundle(prev, { logoUrl: url }))
                  }
                />
              </div>
              <Link href="/">
                <span translate="no" className="font-display font-extrabold text-sm tracking-tight text-white">
                  <EditableText
                    value={companyLoc}
                    label="Tên doanh nghiệp (Footer)"
                    syncHint="Đồng bộ ngay Header, Liên hệ, Giới thiệu & Hồ sơ PDF."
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
                </span>
              </Link>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              <EditableText
                value={footerDescLoc}
                label="Mô tả ngắn dưới Logo (Footer)"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) =>
                    applyGlobalConfigToBundle(prev, {
                      footerDesc: val.vi,
                      footerDescEn: val.en,
                      footerDescZh: val.zh,
                    })
                  )
                }
              />
            </p>

            <dl className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[116px]">
                  {locale === "zh" ? "企业税号" : locale === "en" ? "Tax ID" : "Mã số thuế"}
                </dt>
                <dd translate="no" className="font-semibold text-white tabular-nums">
                  <EditableText
                    value={displayTaxCode}
                    label="Mã số thuế"
                    plainText
                    syncHint="Đồng bộ toàn trang, trang Liên hệ & Hồ sơ PDF."
                    onSavePlain={(val) =>
                      updateBundle((prev) => applyGlobalConfigToBundle(prev, { taxCode: val }))
                    }
                  />
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[116px]">
                  {locale === "zh"
                    ? "法定代表人"
                    : locale === "en"
                    ? "Legal Rep."
                    : "Đại diện pháp luật"}
                </dt>
                <dd className="font-medium text-white">
                  <EditableText
                    value={displayRepLoc}
                    label="Người đại diện pháp luật"
                    syncHint="Đồng bộ toàn trang, trang Liên hệ & Hồ sơ PDF."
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
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[116px]">Hotline 24/7</dt>
                <dd>
                  <a
                    href={`tel:${telHref}`}
                    className="font-semibold text-amber-300 hover:text-amber-200 tabular-nums"
                  >
                    <EditableText
                      value={displayHotline}
                      label="Số Hotline 24/7"
                      plainText
                      syncHint="Đồng bộ Header, Nút gọi nổi, Khung báo giá, Liên hệ & PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { hotline: val }))
                      }
                    />
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[116px]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${displayEmail}`}
                    className="text-white hover:text-amber-300 transition-colors"
                  >
                    <EditableText
                      value={displayEmail}
                      label="Email doanh nghiệp"
                      plainText
                      syncHint="Đồng bộ Trang Liên hệ, Cấu hình & Hồ sơ PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { email: val }))
                      }
                    />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Column 2: Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white">
              {locale === "zh" ? "核心业务板块" : locale === "en" ? "Core Services" : "Hệ thống dịch vụ"}
            </h3>
            <ul className="space-y-3 text-sm">
              {activeServices.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services#${svc.anchor}`}
                    className="text-slate-300 hover:text-white inline-flex items-start gap-1.5 group transition-colors"
                  >
                    <ArrowUpRight
                      strokeWidth={1.5}
                      className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>{tLoc(svc.shortTitle, locale)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Field Stations */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white">
              {locale === "zh"
                ? "总部与口岸驻点"
                : locale === "en"
                ? "Offices & Gate Desks"
                : "Trụ sở & Điểm trực"}
            </h3>
            <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
              {footerStations.map((st) => (
                <li key={st.id} className="flex items-start gap-2">
                  <MapPin
                    strokeWidth={1.5}
                    className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold text-white block">{tLoc(st.city, locale)}</span>
                    <span>
                      <EditableText
                        value={st.syncedAddress}
                        label={`Địa chỉ: ${tLoc(st.city, locale)}`}
                        multiline
                        syncHint="Cập nhật địa chỉ này sẽ tự động đồng bộ sang Trang Liên hệ, Cấu hình & Hồ sơ PDF."
                        onSaveLocalized={(val) => {
                          if (st.idx === 0) {
                            updateBundle((prev) =>
                              applyGlobalConfigToBundle(prev, {
                                headquarters: val.vi,
                                headquartersEn: val.en,
                                headquartersZh: val.zh,
                              })
                            );
                          } else {
                            updateBundle((prev) => {
                              const stations = prev.contact.stations.map((item, sIdx) =>
                                item.id === st.id || sIdx === st.idx
                                  ? { ...item, address: val }
                                  : item
                              );
                              const branchKey =
                                st.id === "lang-son" || st.idx === 1
                                  ? {
                                      branchLangSon: val.vi,
                                      branchLangSonEn: val.en,
                                      branchLangSonZh: val.zh,
                                    }
                                  : st.id === "hai-phong" || st.idx === 2
                                  ? {
                                      branchHaiPhong: val.vi,
                                      branchHaiPhongEn: val.en,
                                      branchHaiPhongZh: val.zh,
                                    }
                                  : st.id === "co-to" || st.idx === 3
                                  ? {
                                      branchCoTo: val.vi,
                                      branchCoToEn: val.en,
                                      branchCoToZh: val.zh,
                                    }
                                  : {};
                              return {
                                ...prev,
                                globalConfig: { ...prev.globalConfig, ...branchKey },
                                contact: { ...prev.contact, stations },
                              };
                            });
                          }
                        }}
                      />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Dispatch & Capability PDF */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-bold text-white">
              {locale === "zh"
                ? "快速调度"
                : locale === "en"
                ? "Quick Dispatch"
                : "Điều vận trực tiếp"}
            </h3>
            <div className="border border-white/15 bg-white/[0.06] rounded-xl p-4 space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <PhoneCall strokeWidth={1.5} className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>
                  {locale === "zh"
                    ? "24/7 口岸直连"
                    : locale === "en"
                    ? "24/7 Border Desk"
                    : "Trực cửa khẩu 24/7"}
                </span>
              </div>
              <a
                href={`tel:${telHref}`}
                className="block text-base font-extrabold text-amber-300 hover:text-amber-200 tabular-nums"
              >
                {displayHotline}
              </a>
            </div>
            <Link
              href="/quote"
              className="pressable w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold"
            >
              {locale === "zh" ? "立即获取报价" : locale === "en" ? "Request Quote" : "Nhận báo giá cước"}
            </Link>
            <a
              href={pdfHref}
              download={pdfDownloadName}
              className="pressable w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-slate-100 text-xs font-semibold text-center"
            >
              <FileDown strokeWidth={1.5} className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span>
                {locale === "zh"
                  ? "下载企业能力手册"
                  : locale === "en"
                  ? "Logistics GT Profile"
                  : "Hồ sơ năng lực Logistics GT"}
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 pb-20 sm:pb-4 lg:pr-44 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            <span translate="no">{tLoc(companyLoc, locale)}</span>.{" "}
            <span className="hidden md:inline text-slate-400">
              · {tLoc(taglineLoc, locale)}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-white transition-colors">
              {locale === "zh" ? "关于我们" : locale === "en" ? "Company Profile" : "Hồ sơ năng lực"}
            </Link>
            <Link href="/services" className="hover:text-white transition-colors">
              {locale === "zh" ? "核心服务" : locale === "en" ? "Services" : "Dịch vụ"}
            </Link>
            <Link href="/news" className="hover:text-white transition-colors">
              {locale === "zh" ? "通关资讯" : locale === "en" ? "Updates" : "Tin tức"}
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              {locale === "zh" ? "联系方式" : locale === "en" ? "Contact" : "Liên hệ"}
            </Link>
            <a
              href={`mailto:${displayEmail}`}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Mail strokeWidth={1.5} className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{displayEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
