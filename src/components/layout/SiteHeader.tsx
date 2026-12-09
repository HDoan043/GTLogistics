"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/types";
import { COMPANY_INFO, SERVICES, tLoc, cleanTel } from "@/data/site-content";

const NAV_ITEMS = [
  { href: "/", label: { vi: "Trang chủ", en: "Home", zh: "首页" } },
  { href: "/about", label: { vi: "Giới thiệu", en: "Company", zh: "关于我们" } },
  { href: "/services", label: { vi: "Dịch vụ", en: "Services", zh: "核心服务" } },
  { href: "/news", label: { vi: "Tin tức", en: "Updates", zh: "行业资讯" } },
  { href: "/quote", label: { vi: "Báo giá", en: "Quote", zh: "快速报价" } },
  { href: "/contact", label: { vi: "Liên hệ", en: "Contact", zh: "联系方式" } },
];

const LOCALES: Array<{ code: Locale; label: string }> = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
];

interface SiteHeaderProps {
  companyName?: string;
  tagline?: string;
  hotline?: string;
}

export function SiteHeader({ companyName, tagline, hotline }: SiteHeaderProps) {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const langContainerRef = useRef<HTMLDivElement>(null);
  const langButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [clipInset, setClipInset] = useState("inset(0 66% 0 0 round 999px)");

  useEffect(() => {
    const idx = LOCALES.findIndex((l) => l.code === locale);
    const activeEl = langButtonRefs.current[idx];
    const container = langContainerRef.current;
    if (!activeEl || !container) return;

    const leftPct = (activeEl.offsetLeft / container.offsetWidth) * 100;
    const rightPct =
      100 - ((activeEl.offsetLeft + activeEl.offsetWidth) / container.offsetWidth) * 100;

    setClipInset(
      `inset(0 ${Math.max(0, rightPct).toFixed(2)}% 0 ${Math.max(0, leftPct).toFixed(2)}% round 999px)`
    );
  }, [locale]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const displayHotline = hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayCompany =
    locale === "vi" && companyName
      ? companyName
      : tLoc(COMPANY_INFO.companyName, locale);
  const displayTagline =
    locale === "vi" && tagline ? tagline : tLoc(COMPANY_INFO.slogan, locale);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b border-slate-200/75 shadow-[0_6px_26px_rgba(11,31,58,0.05)]">
      {/* Operational Corridor Top Bar */}
      <div className="bg-maritime text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate">
              {locale === "zh"
                ? "芒街北仑二桥口岸、谅山友谊、新清、峙马、海防港及姑苏岛专线"
                : locale === "en"
                ? "Mong Cai (Bac Luan 2), Huu Nghi, Tan Thanh, Chi Ma, Hai Phong & Co To Island"
                : "Bắc Luân 2 (Móng Cái), Hữu Nghị, Tân Thanh, Chi Ma, Cảng Hải Phòng & Cô Tô"}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-5 shrink-0">
            <span className="text-slate-300 whitespace-nowrap">
              {locale === "zh"
                ? "现场 24/7 值守"
                : locale === "en"
                ? "24/7 Gate Dispatch"
                : "Trực cửa khẩu 24/7"}
            </span>
            <a
              href={`tel:${telHref}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber-300 transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
              <span>{displayHotline}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Single-Row Architectural Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[70px] flex items-center justify-between gap-4">
          <Link href="/" className="pressable flex items-center gap-3 shrink-0 group">
            <Image
              src="/images/gt_logo.webp"
              alt="Logo Công ty TNHH Logistics GT"
              width={240}
              height={144}
              sizes="(max-width: 640px) 72px, 84px"
              className="h-9 sm:h-10 w-auto object-contain"
              priority
            />
            <div className="hidden xl:flex flex-col leading-tight border-l border-slate-200 pl-3">
              <span translate="no" className="font-display font-bold text-sm text-maritime tracking-tight whitespace-nowrap">
                {displayCompany}
              </span>
              <span className="text-[11px] text-slateink font-normal whitespace-nowrap">
                {displayTagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);

              if (item.href === "/services") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setServicesOpen(false);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setServicesOpen(false);
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={servicesOpen}
                      className={`pressable relative inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? "text-cobalt bg-sky-50/90"
                          : "text-maritime hover:text-cobalt hover:bg-slate-50"
                      }`}
                    >
                      <span>{tLoc(item.label, locale)}</span>
                      <ChevronDown
                        strokeWidth={1.5}
                        className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                          servicesOpen ? "rotate-180 text-cobalt" : "text-slateink"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>

                    <div
                      data-open={servicesOpen ? "true" : "false"}
                      aria-hidden={!servicesOpen}
                      className="nav-popover absolute left-0 top-full pt-2 w-[360px] z-50"
                    >
                      <div className="bg-paper/95 backdrop-blur-md border border-slate-200/80 shadow-[0_20px_50px_rgba(11,31,58,0.14)] rounded-xl p-2 divide-y divide-slate-100">
                        {SERVICES.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services#${svc.anchor}`}
                            onClick={() => setServicesOpen(false)}
                            className="pressable block px-3.5 py-2.5 rounded-lg hover:bg-slate-50 group"
                          >
                            <div className="text-sm font-semibold text-maritime group-hover:text-cobalt">
                              {tLoc(svc.shortTitle, locale)}
                            </div>
                            <div className="text-xs text-slateink mt-0.5 line-clamp-1">
                              {tLoc(svc.shortDesc, locale)}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`pressable px-3.5 py-2 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "text-cobalt bg-sky-50/90"
                      : "text-maritime hover:text-cobalt hover:bg-slate-50"
                  }`}
                >
                  {tLoc(item.label, locale)}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Pill + Primary Quote CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              ref={langContainerRef}
              role="group"
              aria-label="Language switcher"
              className="relative inline-flex items-center border border-slate-200 rounded-full bg-mineral p-0.5 select-none"
            >
              {LOCALES.map((loc, idx) => (
                <button
                  key={loc.code}
                  ref={(el) => {
                    langButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-pressed={locale === loc.code}
                  onClick={() => setLocale(loc.code)}
                  className="pressable relative z-10 px-2.5 py-1 text-xs font-semibold text-slateink hover:text-maritime rounded-full whitespace-nowrap"
                >
                  {loc.label}
                </button>
              ))}

              <div
                aria-hidden="true"
                style={{
                  clipPath: clipInset,
                  transition: "clip-path 220ms cubic-bezier(0.23, 1, 0.32, 1)",
                }}
                className="pointer-events-none absolute inset-0.5 z-20 inline-flex items-center bg-maritime text-white rounded-full"
              >
                {LOCALES.map((loc) => (
                  <span
                    key={loc.code}
                    className="px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
                  >
                    {loc.label}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/quote"
              className="pressable hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-sm whitespace-nowrap shrink-0"
            >
              {locale === "zh" ? "获取报价" : locale === "en" ? "Request Quote" : "Nhận báo giá"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="pressable lg:hidden w-11 h-11 flex items-center justify-center rounded-lg border border-slate-200 text-maritime hover:bg-mineral"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="mobile-drawer lg:hidden bg-paper border-t border-slate-200 px-4 py-4 space-y-3 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain"
          onKeyDown={(e) => {
            if (e.key === "Escape") setMobileOpen(false);
          }}
        >
          <div className="flex flex-col divide-y divide-slate-100">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm font-semibold ${
                    active ? "text-cobalt" : "text-maritime"
                  }`}
                >
                  {tLoc(item.label, locale)}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${telHref}`}
              className="pressable flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-slate-200 text-maritime text-sm font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4 text-cobalt" strokeWidth={1.5} aria-hidden="true" />
              <span>{displayHotline}</span>
            </a>
            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="pressable flex items-center justify-center py-2.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold"
            >
              {locale === "zh" ? "获取报价" : locale === "en" ? "Request Quote" : "Nhận báo giá"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
