"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, MapPin, PhoneCall, ArrowUpRight, FileDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { COMPANY_INFO, OFFICE_STATIONS, SERVICES, tLoc, cleanTel } from "@/data/site-content";

interface SiteFooterProps {
  companyName?: string;
  hotline?: string;
  email?: string;
  headquarters?: string;
  branchLangSon?: string;
  branchHaiPhong?: string;
  taxCode?: string;
  legalRep?: string;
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
}: SiteFooterProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const displayCompany =
    locale === "vi" && companyName
      ? companyName
      : tLoc(COMPANY_INFO.companyName, locale);
  const displayHotline = hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayEmail = email || COMPANY_INFO.email;
  const displayTaxCode = taxCode || COMPANY_INFO.taxCode;
  const displayRep = legalRep || COMPANY_INFO.legalRep;

  const footerStations = [
    {
      id: OFFICE_STATIONS[0].id,
      city: OFFICE_STATIONS[0].city,
      address:
        locale === "vi" && headquarters
          ? headquarters
          : tLoc(OFFICE_STATIONS[0].address, locale),
    },
    {
      id: OFFICE_STATIONS[1].id,
      city: OFFICE_STATIONS[1].city,
      address:
        locale === "vi" && branchLangSon
          ? branchLangSon
          : tLoc(OFFICE_STATIONS[1].address, locale),
    },
    {
      id: OFFICE_STATIONS[2].id,
      city: OFFICE_STATIONS[2].city,
      address:
        locale === "vi" && branchHaiPhong
          ? branchHaiPhong
          : tLoc(OFFICE_STATIONS[2].address, locale),
    },
  ];

  return (
    <footer className="bg-maritime text-slate-200 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Company Legal Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 bg-white px-3.5 py-2 rounded-lg">
              <Image
                src="/images/gt_logo.webp"
                alt="GT Logistics"
                width={180}
                height={108}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {locale === "zh"
                ? "自营 50 辆集装箱车队与姑苏海运驳船，专注芒街、友谊关、新清、峙马四大口岸正规报关清关。"
                : locale === "en"
                ? "Direct owner of 50 container tractors and Co To Island barges, providing official border customs clearance across Northern Vietnam."
                : "Đơn vị sở hữu trực tiếp đội 50 đầu kéo container chính chủ và đội tàu sà lan Cô Tô, chuyên thông quan chính ngạch tuyến biên mậu Việt – Trung."}
            </p>

            <dl className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[110px]">
                  {locale === "zh" ? "企业税号" : locale === "en" ? "Tax ID" : "Mã số thuế"}
                </dt>
                <dd translate="no" className="font-semibold text-white tabular-nums">
                  {displayTaxCode}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[110px]">
                  {locale === "zh" ? "法定代表人" : locale === "en" ? "Legal Rep." : "Đại diện pháp luật"}
                </dt>
                <dd className="font-medium text-white">{displayRep}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[110px]">Hotline 24/7</dt>
                <dd>
                  <a
                    href={`tel:${telHref}`}
                    className="font-semibold text-amber-300 hover:text-amber-200 tabular-nums"
                  >
                    {displayHotline}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-slate-400 min-w-[110px]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${displayEmail}`}
                    className="text-white hover:text-amber-300 transition-colors"
                  >
                    {displayEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Column 2: 4 Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white">
              {locale === "zh" ? "核心业务板块" : locale === "en" ? "Core Services" : "Hệ thống dịch vụ"}
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services#${svc.anchor}`}
                    className="text-slate-300 hover:text-white inline-flex items-start gap-1.5 group transition-colors"
                  >
                    <ArrowUpRight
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
              {locale === "zh" ? "总部与口岸驻点" : locale === "en" ? "Offices & Gate Desks" : "Trụ sở & Điểm trực"}
            </h3>
            <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
              {footerStations.map((st) => (
                <li key={st.id} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-white block">{st.city}</span>
                    <span>{st.address}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Dispatch & CTA */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white">
              {locale === "zh" ? "快速调度" : locale === "en" ? "Quick Dispatch" : "Điều vận trực tiếp"}
            </h3>
            <div className="border border-white/15 bg-white/5 rounded-xl p-4 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>
                  {locale === "zh" ? "24/7 口岸直连" : locale === "en" ? "24/7 Border Desk" : "Trực cửa khẩu 24/7"}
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
              className="pressable w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gantry hover:bg-[#943c00] text-white text-sm font-semibold"
            >
              {locale === "zh" ? "立即获取报价" : locale === "en" ? "Request Quote" : "Nhận báo giá cước"}
            </Link>
            <a
              href="/api/company-profile/pdf?download=1"
              download="Hồ sơ năng lực Logistics GT.pdf"
              className="pressable w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-slate-100 text-xs font-semibold text-center"
            >
              <FileDown className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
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
        <div className="pt-6 pb-20 sm:pb-4 lg:pr-44 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            <span translate="no">{displayCompany}</span>.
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
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{displayEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
