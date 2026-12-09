"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, Truck, Route, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { BORDER_GATES, tLoc } from "@/data/site-content";

interface BorderGateOverride {
  description?: string;
  descriptionEn?: string;
  descriptionZh?: string;
  image?: string;
  gates?: Array<{
    name?: string;
    nameEn?: string;
    nameZh?: string;
    desc?: string;
    descEn?: string;
    descZh?: string;
  }>;
}

const GATE_PHOTOS: Record<string, { src: string; alt: string }> = {
  "mong-cai": {
    src: "/images/about/viet_china_border_transfer.webp",
    alt: "Đội xe container GT Logistics điều phối hàng chính ngạch tại Cửa khẩu Quốc tế Móng Cái",
  },
  "huu-nghi": {
    src: "/images/about/fleet_horizontal.jpg",
    alt: "Đoàn đầu kéo container GT Logistics tại tuyến cửa khẩu Quốc tế Hữu Nghị Lạng Sơn",
  },
  "tan-thanh": {
    src: "/images/about/sitrak_crossborder_truck.webp",
    alt: "Xe đầu kéo chuyên tuyến nông sản và máy móc tại Cửa khẩu Tân Thanh",
  },
  "chi-ma": {
    src: "/images/services/customs-2.webp",
    alt: "Nhân sự khai báo hải quan trực tiếp xử lý hồ sơ thông quan tại Cửa khẩu Chi Ma",
  },
};

export function CorridorSelector({
  borderGatesData,
}: {
  borderGatesData?: BorderGateOverride | null;
}) {
  const { locale } = useLanguage();
  const [activeId, setActiveId] = useState(BORDER_GATES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    try {
      const gate = new URLSearchParams(window.location.search).get("gate");
      if (gate && BORDER_GATES.some((g) => g.id === gate)) {
        setActiveId(gate);
      }
    } catch {
      // Ignore URL query errors
    }
  }, []);

  const selectGate = (id: string) => {
    setActiveId(id);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("gate", id);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history restrictions
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % BORDER_GATES.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + BORDER_GATES.length) % BORDER_GATES.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = BORDER_GATES.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      const targetGate = BORDER_GATES[nextIdx];
      selectGate(targetGate.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const mergedGates = BORDER_GATES.map((base, idx) => {
    const ov = borderGatesData?.gates?.[idx];
    return {
      ...base,
      name: {
        vi: ov?.name || base.name.vi,
        en: ov?.nameEn || base.name.en,
        zh: ov?.nameZh || base.name.zh,
      },
      summary: {
        vi: ov?.desc || base.summary.vi,
        en: ov?.descEn || base.summary.en,
        zh: ov?.descZh || base.summary.zh,
      },
    };
  });

  const activeGate = mergedGates.find((g) => g.id === activeId) || mergedGates[0];
  const sectionDesc =
    locale === "zh"
      ? borderGatesData?.descriptionZh ||
        "常驻现场单证与查验团队根据实时排车情况在芒街与谅山间灵活分流，保证货物当日放行。"
      : locale === "en"
      ? borderGatesData?.descriptionEn ||
        "On-site officers in Quang Ninh and Lang Son route trucks dynamically across four gates for same-day clearance."
      : borderGatesData?.description ||
        "Nhân sự hiện trường thường trực tại Quảng Ninh và Lạng Sơn linh hoạt điều phối luồng xe để giải phóng hàng ngay trong ngày.";

  const customCmsImage =
    borderGatesData?.image &&
    borderGatesData.image.trim().length > 0 &&
    borderGatesData.image.trim() !== "/images/about/fleet_horizontal.jpg"
      ? borderGatesData.image.trim()
      : null;

  const activePhoto = GATE_PHOTOS[activeGate.id] || GATE_PHOTOS["mong-cai"];
  const imageSrc = customCmsImage || activePhoto.src;

  return (
    <section className="relative bg-paper pt-16 pb-24 sm:pt-24 sm:pb-32 border-t border-slate-200/80 overflow-x-clip">
      <SilkRibbonBackdrop flip />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
          <div className="space-y-3 max-w-2xl">
            <div
              aria-hidden="true"
              className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
            />
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
              {locale === "zh"
                ? "北部四大战略陆路口岸现场调度"
                : locale === "en"
                ? "Four Northern border gates staffed 24/7"
                : "Điều phối thông quan tại 4 cửa khẩu trọng điểm phía Bắc"}
            </h2>
            <p className="text-slateink text-sm sm:text-base leading-relaxed">{sectionDesc}</p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-gantry transition-colors shrink-0"
          >
            <span>
              {locale === "zh"
                ? "查看各口岸办事处"
                : locale === "en"
                ? "View field stations"
                : "Xem địa chỉ các điểm trực"}
            </span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-center">
          {/* Gate Selector Table + Active Dossier */}
          <div className="lg:col-span-6 space-y-5">
            <div
              role="tablist"
              aria-label="Northern border gates"
              className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-mineral p-1.5 border border-slate-200/90 rounded-xl shadow-sm"
            >
              {mergedGates.map((gate, idx) => {
                const selected = gate.id === activeGate.id;
                return (
                  <button
                    key={gate.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`gate-tab-${gate.id}`}
                    type="button"
                    role="tab"
                    tabIndex={selected ? 0 : -1}
                    aria-selected={selected}
                    aria-controls={`gate-panel-${gate.id}`}
                    onClick={() => selectGate(gate.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`pressable text-left px-3 py-2.5 rounded-lg transition-all ${
                      selected
                        ? "bg-maritime text-white shadow-sm"
                        : "bg-paper text-maritime hover:bg-white/90"
                    }`}
                  >
                    <div
                      translate="no"
                      className={`text-[11px] font-semibold tabular-nums ${
                        selected ? "text-amber-300" : "text-cobalt"
                      }`}
                    >
                      {gate.code}
                    </div>
                    <div translate="no" className="text-sm font-bold mt-0.5 truncate">
                      {gate.id === "mong-cai"
                        ? "Móng Cái"
                        : gate.id === "huu-nghi"
                        ? "Hữu Nghị"
                        : gate.id === "tan-thanh"
                        ? "Tân Thanh"
                        : "Chi Ma"}
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 truncate ${
                        selected ? "text-slate-300" : "text-slateink"
                      }`}
                    >
                      {tLoc(gate.province, locale)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Gate Dossier Card */}
            <div
              key={activeGate.id}
              id={`gate-panel-${activeGate.id}`}
              role="tabpanel"
              aria-labelledby={`gate-tab-${activeGate.id}`}
              className="surface-3d-card bg-paper border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-5 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt via-sky-500 to-[#D95B00]"
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#D95B00]">
                    {tLoc(activeGate.province, locale)}
                  </span>
                  <h3 className="font-display text-xl font-bold text-maritime mt-1">
                    {tLoc(activeGate.name, locale)}
                  </h3>
                </div>
                <span
                  translate="no"
                  className="px-3 py-1 rounded-lg bg-mineral border border-slate-200 text-xs font-semibold text-maritime tabular-nums shrink-0"
                >
                  {activeGate.code}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                {tLoc(activeGate.summary, locale)}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200/80 text-sm">
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slateink">
                    <Route className="w-3.5 h-3.5 text-cobalt" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "跨境通道" : locale === "en" ? "Cross-border link" : "Tuyến kết nối"}
                    </span>
                  </dt>
                  <dd className="font-semibold text-maritime">
                    {tLoc(activeGate.corridor, locale)}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slateink">
                    <Clock className="w-3.5 h-3.5 text-gantry" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "通关时效" : locale === "en" ? "Clearance rhythm" : "Nhịp thông quan"}
                    </span>
                  </dt>
                  <dd className="font-semibold text-maritime">
                    {tLoc(activeGate.clearanceTime, locale)}
                  </dd>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slateink">
                    <Truck className="w-3.5 h-3.5 text-cobalt" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "主力货物" : locale === "en" ? "Primary cargo" : "Mặt hàng thế mạnh"}
                    </span>
                  </dt>
                  <dd className="text-maritime font-medium">
                    {tLoc(activeGate.cargoFocus, locale)}
                  </dd>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slateink">
                    <MapPin className="w-3.5 h-3.5 text-gantry" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "衔接干线" : locale === "en" ? "Expressway corridor" : "Hạ tầng nối tuyến"}
                    </span>
                  </dt>
                  <dd className="text-slateink">{tLoc(activeGate.highwayLink, locale)}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Layered 3D Border Gate Stage Photo */}
          <div className="lg:col-span-6 relative lg:py-4">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -top-3 -right-4 left-8 bottom-4 rounded-2xl bg-blueprint-dots border border-cobalt/20 bg-cobalt/[0.03]"
            />
            <RevealFigure>
              <figure className="relative z-10 frame-3d-tilt-right bg-paper border-[5px] border-paper rounded-2xl overflow-hidden shadow-[0_24px_60px_-16px_rgba(11,31,58,0.22)]">
                <div className="relative aspect-[4/3] w-full bg-slate-200">
                  <SafeMediaImage
                    src={imageSrc}
                    alt={activePhoto.alt}
                    fill
                    loading="lazy"
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="px-5 py-3.5 bg-maritime text-slate-200 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">
                    {locale === "zh"
                      ? "口岸现场集装箱车队集结：正贸报关查验与当日快速调拨发运"
                      : locale === "en"
                      ? "Border gate fleet dispatch: official container inspection and direct delivery"
                      : "Đội xe đầu kéo container chính chủ GT Logistics trực chiến điều phối tại cửa khẩu"}
                  </span>
                  <span className="text-amber-300 font-semibold tabular-nums">24/7</span>
                </figcaption>
              </figure>
            </RevealFigure>
          </div>
        </div>
      </div>
    </section>
  );
}
