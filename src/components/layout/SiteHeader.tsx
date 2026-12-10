"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/types";
import { COMPANY_INFO, SERVICES, tLoc, cleanTel } from "@/data/site-content";
import { DEFAULT_GLOBAL_CONFIG } from "@/modules/content/defaults";
import { applyGlobalConfigToBundle } from "@/modules/content/sync";
import type { GlobalCompanyConfig, LocalizedText } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";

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

export interface HeaderServiceNavItem {
  slug: string;
  anchor: string;
  shortTitle: LocalizedText;
  shortDesc: LocalizedText;
}

interface SiteHeaderProps {
  companyName?: string;
  tagline?: string;
  hotline?: string;
  globalConfig?: GlobalCompanyConfig;
  servicesNav?: HeaderServiceNavItem[];
  embeddedInStudio?: boolean;
}

export function SiteHeader({
  companyName,
  tagline,
  hotline,
  globalConfig,
  servicesNav,
  embeddedInStudio = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const { isEditing, bundle, updateBundle } = useVisualEdit();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const langContainerRef = useRef<HTMLDivElement>(null);
  const langButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [clipInset, setClipInset] = useState("inset(0 66% 0 0 round 999px)");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  if (!embeddedInStudio && pathname?.startsWith("/admin")) {
    return null;
  }

  const activeConfig: GlobalCompanyConfig =
    (isEditing && bundle?.globalConfig) ||
    globalConfig || {
      ...DEFAULT_GLOBAL_CONFIG,
      ...(companyName ? { companyName } : {}),
      ...(tagline ? { tagline } : {}),
      ...(hotline ? { hotline } : {}),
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

  const displayHotline = activeConfig.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);

  const companyLoc: LocalizedText = {
    vi: activeConfig.companyName || COMPANY_INFO.companyName.vi,
    en: activeConfig.companyNameEn || COMPANY_INFO.companyName.en,
    zh: activeConfig.companyNameZh || COMPANY_INFO.companyName.zh,
  };
  const taglineLoc: LocalizedText = {
    vi: activeConfig.tagline || COMPANY_INFO.slogan.vi,
    en: activeConfig.taglineEn || COMPANY_INFO.slogan.en,
    zh: activeConfig.taglineZh || COMPANY_INFO.slogan.zh,
  };
  const displayLogo = activeConfig.logoUrl || "/images/gt_logo.webp";

  return (
    <header
      className={`${
        embeddedInStudio ? "relative -mb-20 z-40" : "fixed top-0 inset-x-0 z-50"
      } transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#061C3B]/90 backdrop-blur-md border-b border-white/10 shadow-[0_12px_32px_rgba(4,12,26,0.28)]"
          : "bg-gradient-to-b from-[#051326]/70 via-[#051326]/35 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Block (Transparent PNG/WebP Logo without Solid White Box) */}
        <div className="relative flex items-center gap-2.5 shrink-0 min-w-0 group">
          <Link href="/" className="block shrink-0">
            <Image
              src={displayLogo}
              alt="GT Logistics"
              width={180}
              height={108}
              priority
              unoptimized={displayLogo.startsWith("/uploads/") || displayLogo.endsWith(".svg")}
              className="h-10 sm:h-11 w-auto object-contain shrink-0 drop-shadow-[0_2px_10px_rgba(4,12,26,0.55)]"
            />
          </Link>
          {isEditing && (
            <div className="relative shrink-0 w-[72px] h-6 flex items-center justify-center">
              <EditableImageOverlay
                label="Đổi Logo"
                currentUrl={displayLogo}
                compact
                position="center"
                onSelect={(url) =>
                  updateBundle((prev) => applyGlobalConfigToBundle(prev, { logoUrl: url }))
                }
              />
            </div>
          )}
          <Link href="/" className="hidden sm:flex flex-col min-w-0">
            <span
              translate="no"
              className="font-display font-extrabold text-sm sm:text-[15px] tracking-tight text-white leading-tight truncate drop-shadow-sm"
            >
              <EditableText
                value={companyLoc}
                label="Tên doanh nghiệp (Header)"
                syncHint="Tên doanh nghiệp dùng chung — tự động đồng bộ Chân trang, Liên hệ, Giới thiệu & Hồ sơ PDF."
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
            <span className="text-[11px] font-medium text-sky-200/90 leading-tight truncate mt-0.5">
              <EditableText
                value={taglineLoc}
                label="Khẩu hiệu / Slogan (Header)"
                syncHint="Khẩu hiệu doanh nghiệp — đồng bộ toàn website & Hồ sơ PDF."
                onSaveLocalized={(val) =>
                  updateBundle((prev) =>
                    applyGlobalConfigToBundle(prev, {
                      tagline: val.vi,
                      taglineEn: val.en,
                      taglineZh: val.zh,
                    })
                  )
                }
              />
            </span>
          </Link>
        </div>

        {/* Primary Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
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
                        ? "text-amber-300 bg-white/10"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{tLoc(item.label, locale)}</span>
                    <ChevronDown
                      strokeWidth={1.5}
                      className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        servicesOpen ? "rotate-180 text-amber-300" : "text-white/75"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>

                  <div
                    data-open={servicesOpen ? "true" : "false"}
                    aria-hidden={!servicesOpen}
                    className="nav-popover absolute left-0 top-full pt-2 w-[360px] z-50"
                  >
                    <div className="bg-paper/95 backdrop-blur-md border border-slate-200/85 shadow-[0_20px_50px_rgba(11,31,58,0.18)] rounded-xl p-2 divide-y divide-slate-100">
                      {activeServices.map((svc) => (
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
                    ? "text-amber-300 bg-white/10"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {tLoc(item.label, locale)}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Frosted Language Switcher + CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {!embeddedInStudio && (
            <div
              ref={langContainerRef}
              role="group"
              aria-label="Language switcher"
              className="relative inline-flex items-center border border-white/25 rounded-full bg-[#061326]/45 backdrop-blur-md p-0.5 select-none"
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
                  className="pressable relative z-10 px-2.5 py-1 text-xs font-semibold text-white/85 hover:text-white rounded-full whitespace-nowrap"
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
                className="pointer-events-none absolute inset-0.5 z-20 inline-flex items-center bg-white text-maritime rounded-full shadow-sm"
              >
                {LOCALES.map((loc) => (
                  <span
                    key={loc.code}
                    className="px-2.5 py-1 text-xs font-bold whitespace-nowrap"
                  >
                    {loc.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          <Link
            href="/quote"
            className="pressable hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-md shadow-amber-950/30 whitespace-nowrap shrink-0 transition-colors"
          >
            {locale === "zh" ? "获取报价" : locale === "en" ? "Request Quote" : "Nhận báo giá"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="pressable lg:hidden w-11 h-11 flex items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="mobile-drawer lg:hidden bg-[#061C3B]/95 backdrop-blur-md border-t border-white/15 px-4 py-4 space-y-3 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain text-white"
          onKeyDown={(e) => {
            if (e.key === "Escape") setMobileOpen(false);
          }}
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm font-semibold ${
                    active ? "text-amber-300" : "text-white/90"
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
              className="pressable flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white text-sm font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-300" strokeWidth={1.5} aria-hidden="true" />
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
