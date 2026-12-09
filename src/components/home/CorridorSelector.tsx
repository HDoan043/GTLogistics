"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, Truck, Route, Clock, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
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

  const activeIdx = Math.max(
    0,
    mergedGates.findIndex((g) => g.id === activeId)
  );
  const activeGate = mergedGates[activeIdx] || mergedGates[0];
  const sectionDesc =
    locale === "zh"
      ? borderGatesData?.descriptionZh ||
        "常驻现场单证与查验团队根据实时排车情况在芒街与谅山间灵活分流，保证货物当日放行。"
      : locale === "en"
      ? borderGatesData?.descriptionEn ||
        "On-site officers in Quang Ninh and Lang Son route trucks dynamically across four gates for same-day clearance."
      : borderGatesData?.description ||
        "Nhân sự hiện trường thường trực tại Quảng Ninh và Lạng Sơn linh hoạt điều phối luồng xe để giải phóng hàng ngay trong ngày.";

  const GATE_ICONS = [ShieldCheck, Truck, Route, Clock];
  const gateShortName = (id: string) =>
    id === "mong-cai"
      ? "Móng Cái"
      : id === "huu-nghi"
      ? "Hữu Nghị"
      : id === "tan-thanh"
      ? "Tân Thanh"
      : "Chi Ma";

  return (
    <section className="relative bg-paper py-20 sm:py-28 overflow-x-clip">
      <SilkRibbonBackdrop flip />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 lg:items-end">
          {/* LEFT COLUMN: 4 Staggered Asymmetric Interactive Border Gate Cards (No Separate Photo) */}
          <div className="lg:col-span-6 relative pb-4 sm:pb-8">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-display text-[130px] sm:text-[180px] font-extrabold leading-none tracking-tighter text-[#0F172A]/[0.035] absolute -top-8 -left-2 z-0 tabular-nums"
            >
              04
            </span>
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-6 bottom-2 left-6 right-2 rounded-2xl bg-blueprint-dots border border-slate-200/75 bg-[#F8FAFC]/60 -z-10"
            />

            <div
              role="tablist"
              aria-label="Northern border gates"
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
            >
              {mergedGates.map((gate, idx) => {
                const selected = gate.id === activeGate.id;
                const GateIcon = GATE_ICONS[idx] || MapPin;
                const isSecondCol = idx % 2 === 1;
                const staggerClass = isSecondCol ? "sm:translate-y-7" : "sm:-translate-y-1";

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
                    className={`pressable group relative text-left rounded-xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between min-h-[188px] overflow-hidden ${staggerClass} ${
                      selected
                        ? "bg-maritime text-white border border-white/15 shadow-[0_26px_60px_-14px_rgba(6,19,38,0.44)] scale-[1.01]"
                        : "bg-[#F8FAFC] hover:bg-white text-maritime border border-slate-200/90 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.10)] hover:shadow-[0_22px_48px_-12px_rgba(15,23,42,0.18)]"
                    }`}
                  >
                    {selected && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] bg-[#D95B00]"
                      />
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          selected
                            ? "bg-white/10 text-amber-300"
                            : "bg-white border border-slate-200/90 text-[#B34A00] group-hover:border-[#D95B00]/40"
                        }`}
                      >
                        <GateIcon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>

                      <span
                        translate="no"
                        className={`text-[11px] font-bold tabular-nums tracking-wider uppercase ${
                          selected ? "text-amber-300" : "text-slate-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-1.5 mt-4">
                      <div
                        translate="no"
                        className={`text-[11px] font-semibold uppercase tracking-wide ${
                          selected ? "text-amber-300" : "text-[#B34A00]"
                        }`}
                      >
                        {gate.code}
                      </div>
                      <div translate="no" className="font-display text-xl font-extrabold leading-tight">
                        {gateShortName(gate.id)}
                      </div>
                      <p
                        className={`text-xs leading-relaxed line-clamp-2 ${
                          selected ? "text-slate-200/90" : "text-slateink"
                        }`}
                      >
                        {tLoc(gate.clearanceTime, locale)} · {tLoc(gate.province, locale)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Oversized UPPERCASE Title + Selected Border Gate Details Directly on Background (Bottom-Aligned) */}
          <div className="lg:col-span-6 relative z-10 space-y-6">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-display text-[120px] sm:text-[170px] font-extrabold leading-none tracking-tighter text-[#0F172A]/[0.035] absolute -top-10 right-0 z-0 tabular-nums"
            >
              0{activeIdx + 1}
            </span>

            <div className="relative z-10 space-y-4">
              <div
                aria-hidden="true"
                className="w-12 h-[3px] rounded-full bg-[#D95B00]"
              />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold uppercase text-maritime leading-[1.12] sm:leading-[1.12] lg:leading-[1.12] tracking-tight">
                {locale === "zh" ? (
                  <>
                    北部四大 <span className="text-[#D95B00]">战略口岸</span>
                  </>
                ) : locale === "en" ? (
                  <>
                    FOUR NORTHERN <span className="text-[#D95B00]">BORDER GATES</span>
                  </>
                ) : (
                  <>
                    ĐIỀU PHỐI TẠI <span className="text-[#D95B00]">4 CỬA KHẨU</span>
                  </>
                )}
              </h2>
              <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-[56ch]">
                {sectionDesc}
              </p>
            </div>

            {/* Active Border Gate Unboxed Details */}
            <div
              key={activeGate.id}
              id={`gate-panel-${activeGate.id}`}
              role="tabpanel"
              aria-labelledby={`gate-tab-${activeGate.id}`}
              className="relative z-10 pt-5 border-t border-slate-200 space-y-5"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B34A00]">
                    {tLoc(activeGate.province, locale)}
                  </span>
                  <span
                    translate="no"
                    className="text-xs font-bold text-slateink tabular-nums"
                  >
                    {activeGate.code}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-maritime leading-snug">
                  {tLoc(activeGate.name, locale)}
                </h3>
                <p className="text-sm sm:text-[15px] text-slateink leading-relaxed">
                  {tLoc(activeGate.summary, locale)}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-slate-200/80 text-sm">
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-bold text-[#B34A00]">
                    <Route className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "跨境通道" : locale === "en" ? "Cross-border link" : "Tuyến kết nối"}
                    </span>
                  </dt>
                  <dd className="font-semibold text-maritime leading-snug">
                    {tLoc(activeGate.corridor, locale)}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-bold text-[#B34A00]">
                    <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "通关时效" : locale === "en" ? "Clearance rhythm" : "Nhịp thông quan"}
                    </span>
                  </dt>
                  <dd className="font-semibold text-maritime leading-snug">
                    {tLoc(activeGate.clearanceTime, locale)}
                  </dd>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-bold text-[#B34A00]">
                    <Truck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "主力货物" : locale === "en" ? "Primary cargo" : "Mặt hàng thế mạnh"}
                    </span>
                  </dt>
                  <dd className="text-maritime font-medium leading-relaxed">
                    {tLoc(activeGate.cargoFocus, locale)}
                  </dd>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-bold text-[#B34A00]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      {locale === "zh" ? "衔接干线" : locale === "en" ? "Expressway corridor" : "Hạ tầng nối tuyến"}
                    </span>
                  </dt>
                  <dd className="text-slateink leading-relaxed">{tLoc(activeGate.highwayLink, locale)}</dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`/quote?gate=${activeGate.id}`}
                  className="pressable group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-md shadow-amber-950/15 transition-colors"
                >
                  <span>
                    {locale === "zh"
                      ? "按此口岸询价"
                      : locale === "en"
                      ? "Quote through this gate"
                      : "Báo giá tuyến cửa khẩu này"}
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-maritime hover:text-[#B34A00] transition-colors shrink-0"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
