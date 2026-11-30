"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, Truck, Route, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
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
      ? borderGatesData?.descriptionZh || "常驻现场单证与查验团队根据实时排车情况在芒街与谅山间灵活分流，保证货物当日放行。"
      : locale === "en"
      ? borderGatesData?.descriptionEn || "On-site officers in Quang Ninh and Lang Son route trucks dynamically across four gates for same-day clearance."
      : borderGatesData?.description || "Nhân sự hiện trường thường trực tại Quảng Ninh và Lạng Sơn linh hoạt điều phối luồng xe để giải phóng hàng ngay trong ngày.";

  const imageSrc =
    borderGatesData?.image && borderGatesData.image.trim().length > 0
      ? borderGatesData.image
      : "/images/about/viet_china_border_transfer.webp";

  return (
    <section className="bg-mineral py-16 sm:py-24 border-y border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-rule">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-maritime">
              {locale === "zh"
                ? "北部四大战略陆路口岸现场调度"
                : locale === "en"
                ? "Four Northern border gates staffed 24/7"
                : "Điều phối thông quan tại 4 cửa khẩu trọng điểm phía Bắc"}
            </h2>
            <p className="text-slateink text-base leading-relaxed">
              {sectionDesc}
            </p>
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
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 items-start">
          {/* Gate Selector Table + Active Dossier */}
          <div className="lg:col-span-6 space-y-5">
            <div
              role="tablist"
              aria-label="Northern border gates"
              className="grid grid-cols-2 sm:grid-cols-4 border border-rule rounded-xl overflow-hidden bg-paper divide-x divide-y sm:divide-y-0 divide-rule"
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
                    className={`pressable text-left px-3.5 py-3 ${
                      selected
                        ? "bg-maritime text-white"
                        : "bg-paper text-maritime hover:bg-mineral/70"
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
                      className={`text-[11px] mt-0.5 ${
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
              className="panel-swap bg-paper border border-rule rounded-xl p-6 sm:p-7 space-y-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold text-gantry">
                    {tLoc(activeGate.province, locale)}
                  </div>
                  <h3 className="text-xl font-bold text-maritime mt-1">
                    {tLoc(activeGate.name, locale)}
                  </h3>
                </div>
                <span
                  translate="no"
                  className="px-3 py-1 rounded-full bg-mineral border border-rule text-xs font-semibold text-maritime tabular-nums"
                >
                  {activeGate.code}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                {tLoc(activeGate.summary, locale)}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 text-sm">
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slateink">
                    <Route className="w-3.5 h-3.5 text-cobalt" aria-hidden="true" />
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
                    <Clock className="w-3.5 h-3.5 text-gantry" aria-hidden="true" />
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
                    <Truck className="w-3.5 h-3.5 text-cobalt" aria-hidden="true" />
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
                    <MapPin className="w-3.5 h-3.5 text-gantry" aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "衔接干线" : locale === "en" ? "Expressway corridor" : "Hạ tầng nối tuyến"}
                    </span>
                  </dt>
                  <dd className="text-slateink">
                    {tLoc(activeGate.highwayLink, locale)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Real Cross-Border Transfer Photo */}
          <div className="lg:col-span-6">
            <RevealFigure>
              <figure className="bg-paper border border-rule rounded-xl overflow-hidden shadow-sm">
                <div className="relative aspect-[4/3] w-full bg-slate-200">
                  <SafeMediaImage
                    src={imageSrc}
                    alt="Sang tải container tại bãi kiểm hóa cửa khẩu biên giới Việt - Trung"
                    fill
                    loading="lazy"
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="px-5 py-3.5 bg-maritime text-slate-200 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">
                    {locale === "zh"
                      ? "口岸换装货场实景：45尺集装箱正贸查验与起重吊装"
                      : locale === "en"
                      ? "Border yard transshipment: 45ft container inspection and gantry lifting"
                      : "Thực tế bãi kiểm hóa cửa khẩu: sang tải container 45ft dưới sự giám sát trực tiếp"}
                  </span>
                  <span className="text-amber-300 font-semibold">24/7</span>
                </figcaption>
              </figure>
            </RevealFigure>
          </div>
        </div>
      </div>
    </section>
  );
}
