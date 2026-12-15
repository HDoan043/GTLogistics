"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Phone, ArrowUp } from "lucide-react";
import { COMPANY_INFO, cleanTel, buildZaloUrl } from "@/data/site-content";
import { useLanguage } from "@/lib/i18n/context";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";

interface FloatingActionsProps {
  hotline?: string;
  zaloPhone?: string;
  embeddedInStudio?: boolean;
}

export function FloatingActions({
  hotline,
  zaloPhone,
  embeddedInStudio = false,
}: FloatingActionsProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { isEditing, bundle } = useVisualEdit();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!embeddedInStudio && pathname?.startsWith("/admin")) {
    return null;
  }

  const scrollToTop = () => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const displayHotline =
    (isEditing ? bundle?.globalConfig.hotline : undefined) || hotline || COMPANY_INFO.hotline;
  const activeZalo =
    (isEditing ? bundle?.globalConfig.zaloPhone : undefined) || zaloPhone || displayHotline;
  const telHref = cleanTel(displayHotline);
  const zaloHref = buildZaloUrl(activeZalo);

  const hideOnMobileFormPages =
    !embeddedInStudio &&
    (pathname === "/quote" ||
      pathname?.startsWith("/quote/") ||
      pathname === "/contact" ||
      pathname?.startsWith("/contact/"));

  return (
    // Hide fixed FloatingActions below `sm` on /quote and /contact (where Hotline is already on-page)
    // so scrollIntoView({ block: "end" }) on the full-width Submit button never collides at 375x812 (M1-07).
    <div
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))] z-40 ${
        hideOnMobileFormPages ? "hidden sm:flex" : "flex"
      } flex-col items-end gap-3`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={locale === "zh" ? "返回顶部" : locale === "en" ? "Back to top" : "Lên đầu trang"}
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        style={{
          transition:
            "opacity 180ms cubic-bezier(0.23, 1, 0.32, 1), transform 180ms cubic-bezier(0.23, 1, 0.32, 1), visibility 180ms",
        }}
        className={`pressable w-10 h-10 rounded-full border border-rule bg-paper/95 backdrop-blur-sm text-maritime hover:bg-maritime hover:text-white shadow-md flex items-center justify-center ${
          showTop
            ? "opacity-100 translate-y-0 scale-100 visible"
            : "opacity-0 translate-y-2 scale-90 invisible pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Zalo Circular Quick Action */}
      <a
        href={zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          locale === "zh" ? "Zalo 在线咨询" : locale === "en" ? "Chat on Zalo" : "Nhắn tin Zalo"
        }
        className="group relative inline-flex items-center justify-center"
      >
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex pointer-events-none absolute right-full mr-3 whitespace-nowrap px-3 py-1.5 rounded-full bg-maritime text-white text-xs font-semibold shadow-md opacity-0 translate-x-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        >
          {locale === "zh" ? "Zalo 即时咨询" : locale === "en" ? "Chat Zalo 24/7" : "Chat Zalo 24/7"}
        </span>
        <span className="pressable relative inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0068FF] hover:bg-[#0054d1] text-white shadow-lg shadow-blue-950/25 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110">
          <span
            aria-hidden="true"
            className="floating-beacon-ring absolute inset-0 rounded-full bg-[#0068FF]/60 pointer-events-none"
          />
          <span className="relative font-display text-[12px] font-extrabold tracking-tight leading-none">
            Zalo
          </span>
        </span>
      </a>

      {/* Hotline Phone Circular Quick Action */}
      <a
        href={`tel:${telHref}`}
        aria-label={`Hotline ${displayHotline}`}
        className="group relative inline-flex items-center justify-center"
      >
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex pointer-events-none absolute right-full mr-3 whitespace-nowrap px-3 py-1.5 rounded-full bg-maritime text-white text-xs font-semibold shadow-md tabular-nums opacity-0 translate-x-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        >
          {displayHotline}
        </span>
        <span className="pressable relative inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gantry hover:bg-[#943c00] text-white shadow-lg shadow-amber-950/25 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110">
          <span
            aria-hidden="true"
            className="floating-beacon-ring absolute inset-0 rounded-full bg-gantry/60 pointer-events-none"
            style={{ animationDelay: "1.2s" }}
          />
          <Phone className="relative w-5 h-5 floating-phone-wiggle" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
