"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Truck, FileCheck, ShieldCheck, Ship } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";

interface QuoteViewProps {
  defaultService?: string;
  hotline?: string;
  taxCode?: string;
}

const SERVICE_PRESETS = [
  {
    key: "van-tai-duong-bo",
    icon: Truck,
    vi: "Vận tải đường bộ",
    en: "Road Freight",
    zh: "跨境公路运输",
  },
  {
    key: "khai-bao-hai-quan",
    icon: FileCheck,
    vi: "Khai báo hải quan",
    en: "Customs Clearance",
    zh: "正规报关清关",
  },
  {
    key: "hang-dac-thu",
    icon: ShieldCheck,
    vi: "Hàng quá khổ / quá cảnh",
    en: "OOG & Transit Cargo",
    zh: "超限与过境货物",
  },
  {
    key: "van-tai-co-to",
    icon: Ship,
    vi: "Tàu & sà lan Cô Tô",
    en: "Co To Marine Barge",
    zh: "姑苏海岛驳船",
  },
];

export function QuoteView({ defaultService, hotline, taxCode }: QuoteViewProps) {
  const { locale } = useLanguage();
  const [selectedService, setSelectedService] = useState(defaultService || "van-tai-duong-bo");

  useEffect(() => {
    if (defaultService) {
      setSelectedService(defaultService);
    }
  }, [defaultService]);

  const handlePresetSelect = (key: string) => {
    setSelectedService(key);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("service", key);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history restrictions
    }
  };

  return (
    <div className="flex flex-col">
      {/* 1. MARITIME NAVY HERO + FLEET PREVIEW + DUAL OCEAN WAVE */}
      <section className="relative bg-[#061C3B] text-white pt-28 pb-28 sm:pt-36 sm:pb-36 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,91,158,0.28),_transparent_62%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
                <Link href="/" className="hover:text-white transition-colors">
                  {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
                </Link>
                <span>/</span>
                <span className="text-amber-300 font-semibold">
                  {locale === "zh" ? "快速报价" : locale === "en" ? "Quote" : "Báo giá"}
                </span>
              </nav>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
                {locale === "zh"
                  ? "在线货物运价与报关报价申请"
                  : locale === "en"
                  ? "Request a Direct Freight & Customs Quote"
                  : "Yêu cầu báo giá vận tải và thông quan"}
              </h1>

              <p className="text-base sm:text-lg text-slate-200/95 max-w-2xl leading-relaxed">
                {locale === "zh"
                  ? "填写出发地、目的地及货物规格，15分钟内由调度团队反馈清晰运价。"
                  : locale === "en"
                  ? "Enter route and cargo specs to receive a clear fleet or barge rate card within 15 minutes."
                  : "Điền thông tin tuyến đường và mặt hàng để nhận phương án xe container hoặc tàu sà lan tối ưu trong 15 phút."}
              </p>

              {/* Quick Service Selector Presets */}
              <div className="pt-1 flex flex-wrap gap-2">
                {SERVICE_PRESETS.map((preset) => {
                  const Icon = preset.icon;
                  const active = selectedService === preset.key;
                  const label = locale === "zh" ? preset.zh : locale === "en" ? preset.en : preset.vi;
                  return (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => handlePresetSelect(preset.key)}
                      aria-pressed={active}
                      className={`pressable inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all ${
                        active
                          ? "bg-[#D95B00] border-[#D95B00] text-white shadow-sm"
                          : "bg-white/10 border-white/15 text-slate-100 hover:bg-white/20"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:block">
              <div className="frame-3d-tilt-right relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-[4px] border-white/80 shadow-[0_28px_60px_-16px_rgba(3,10,22,0.72)] bg-slate-900">
                <Image
                  src="/images/about/sitrak_crossborder_truck.webp"
                  alt="Đội xe đầu kéo container chính chủ GT Logistics phục vụ tuyến biên giới Việt - Trung"
                  fill
                  priority
                  className="object-cover object-[50%_62%]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>

        <OceanWaveDivider targetFill="#f4f6f8" tone="hero-to-light" />
      </section>

      {/* 2. EMBEDDED WAYBILL QUOTE FORM ON SOFT MINERAL BACKDROP */}
      <section className="relative bg-mineral py-14 sm:py-20 overflow-x-clip">
        <SilkRibbonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel
            defaultService={selectedService}
            compactHeader
            hotline={hotline}
            taxCode={taxCode}
          />
        </div>
      </section>
    </div>
  );
}
