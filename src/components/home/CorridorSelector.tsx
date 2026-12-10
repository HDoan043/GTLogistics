"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, Truck, Route, Clock, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { BORDER_GATES, tLoc, type BorderGate } from "@/data/site-content";
import { DEFAULT_BORDER_GATES_CMS, mergeBorderGatesCms } from "@/modules/content/defaults";
import type { BorderGateCms, BorderGatesCms } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";

interface CorridorSelectorProps {
  borderGatesCms?: BorderGatesCms;
  borderGatesData?: any;
}

export function CorridorSelector({
  borderGatesCms,
  borderGatesData,
}: CorridorSelectorProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle, updateBundle, openStructuredEditor } = useVisualEdit();

  const resolvedCms: BorderGatesCms =
    (isEditing && bundle?.borderGates) ||
    borderGatesCms ||
    (borderGatesData ? mergeBorderGatesCms(borderGatesData) : DEFAULT_BORDER_GATES_CMS);

  const gatesList = resolvedCms.gates && resolvedCms.gates.length > 0 ? resolvedCms.gates : BORDER_GATES;

  const [activeId, setActiveId] = useState(gatesList[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    try {
      const gate = new URLSearchParams(window.location.search).get("gate");
      if (gate && gatesList.some((g) => g.id === gate)) {
        setActiveId(gate);
      }
    } catch {
      // Ignore URL query errors
    }
  }, [gatesList]);

  useEffect(() => {
    if (!gatesList.some((g) => g.id === activeId) && gatesList[0]) {
      setActiveId(gatesList[0].id);
    }
  }, [gatesList, activeId]);

  const selectGate = (id: string) => {
    setActiveId(id);
    if (isEditing) return;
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
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % gatesList.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + gatesList.length) % gatesList.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = gatesList.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      const targetGate = gatesList[nextIdx];
      selectGate(targetGate.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const activeIdx = Math.max(
    0,
    gatesList.findIndex((g) => g.id === activeId)
  );
  const activeGate = gatesList[activeIdx] || gatesList[0];

  const GATE_ICONS = [ShieldCheck, Truck, Route, Clock];
  const resolveShortName = (gate: BorderGateCms): string => {
    if (gate.shortName) return tLoc(gate.shortName, locale);
    if (gate.id === "mong-cai") return tLoc({ vi: "Móng Cái", en: "Mong Cai", zh: "芒街" }, locale);
    if (gate.id === "huu-nghi") return tLoc({ vi: "Hữu Nghị", en: "Huu Nghi", zh: "友谊关" }, locale);
    if (gate.id === "tan-thanh") return tLoc({ vi: "Tân Thanh", en: "Tan Thanh", zh: "新清" }, locale);
    if (gate.id === "chi-ma") return tLoc({ vi: "Chi Ma", en: "Chi Ma", zh: "峙马" }, locale);
    return tLoc(gate.name, locale);
  };

  const updateGateAt = (idx: number, patch: Partial<BorderGateCms>) => {
    updateBundle((prev) => {
      const gates = [...prev.borderGates.gates];
      gates[idx] = { ...gates[idx], ...patch };
      return { ...prev, borderGates: { ...prev.borderGates, gates } };
    });
  };

  const gateModalFields = [
    { key: "code", label: "Mã cửa khẩu (VD: QT · VN-CN)", type: "text" as const },
    { key: "shortName", label: "Tên hiển thị trên thẻ (ngắn gọn)", type: "localized" as const },
    { key: "name", label: "Tên đầy đủ cửa khẩu", type: "localized" as const },
    { key: "province", label: "Tỉnh / Khu vực", type: "localized" as const },
    { key: "clearanceTime", label: "Nhịp thông quan", type: "localized" as const },
    { key: "corridor", label: "Tuyến kết nối", type: "localized" as const },
    { key: "cargoFocus", label: "Mặt hàng thế mạnh", type: "localizedTextarea" as const },
    { key: "highwayLink", label: "Hạ tầng nối tuyến", type: "localized" as const },
    { key: "summary", label: "Mô tả chi tiết cửa khẩu", type: "localizedTextarea" as const },
    { key: "image", label: "Ảnh minh họa cửa khẩu", type: "image" as const },
  ];

  const handleOpenAddGate = () => {
    const newId = `gate-${Date.now()}`;
    const emptyGate: BorderGateCms = {
      id: newId,
      code: "CK · VN-CN",
      shortName: { vi: "Cửa khẩu mới", en: "New Border Gate", zh: "新口岸" },
      name: { vi: "Cửa khẩu mới", en: "New Border Gate", zh: "新口岸" },
      province: { vi: "Quảng Ninh / Lạng Sơn", en: "Northern Border", zh: "越北边境" },
      corridor: { vi: "Tuyến vận chuyển trực tiếp", en: "Direct corridor", zh: "直通物流干线" },
      clearanceTime: { vi: "Thông quan trong ngày", en: "Same-day clearance", zh: "当日放行" },
      cargoFocus: { vi: "Hàng công nghiệp, bách hóa & tiêu dùng", en: "Industrial & consumer goods", zh: "工业与日用百货" },
      summary: { vi: "Đội ngũ nhân sự GT Logistics túc trực trực tiếp tại cửa khẩu.", en: "GT Logistics on-site customs team.", zh: "GT物流现场关务团队直接驻守。" },
      highwayLink: { vi: "Kết nối cao tốc trực tiếp", en: "Direct expressway access", zh: "高速直联" },
      image: "/images/about/viet_china_border_transfer.webp",
    };

    openStructuredEditor({
      title: "Thêm Cửa Khẩu Mới",
      subtitle: "Điền thông tin cửa khẩu mới để hiển thị trong bộ chọn trang chủ và Hồ sơ PDF.",
      fields: gateModalFields,
      initialValue: emptyGate,
      onSave: (created) => {
        updateBundle((prev) => ({
          ...prev,
          borderGates: {
            ...prev.borderGates,
            gates: [...prev.borderGates.gates, created],
          },
        }));
        setActiveId(created.id);
      },
    });
  };

  return (
    <section className="relative bg-paper py-20 sm:py-28 overflow-x-clip">
      <SilkRibbonBackdrop flip />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 lg:items-end">
          {/* LEFT COLUMN: Asymmetric Interactive Border Gate Cards */}
          <div className="lg:col-span-6 relative pb-4 sm:pb-8">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-display text-[130px] sm:text-[180px] font-extrabold leading-none tracking-tighter text-[#0F172A]/[0.035] absolute -top-8 -left-2 z-0 tabular-nums"
            >
              0{gatesList.length}
            </span>
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-6 bottom-2 left-6 right-2 rounded-2xl bg-blueprint-dots border border-slate-200/75 bg-[#F8FAFC]/60 -z-10"
            />

            <div
              role="tablist"
              aria-label="Northern border gates"
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5"
            >
              {gatesList.map((gate, idx) => {
                const selected = gate.id === activeGate.id;
                const GateIcon = GATE_ICONS[idx % GATE_ICONS.length] || MapPin;
                const isSecondCol = idx % 2 === 1;
                const isFadeDiagonalCard = idx === 0 || idx === 3;
                const staggerClass = isSecondCol ? "sm:translate-y-5" : "sm:translate-y-0";

                const diagonalFillStyle: React.CSSProperties = {
                  background:
                    "linear-gradient(180deg, rgba(248, 250, 252, 0) 0%, rgba(226, 232, 240, 0.44) 54%, rgba(203, 213, 225, 0.88) 100%)",
                  ...(selected
                    ? { boxShadow: "0 14px 32px -6px rgba(217, 91, 0, 0.34)" }
                    : {}),
                };

                const diagonalBorderMaskStyle: React.CSSProperties = {
                  padding: selected ? "2px" : "1.5px",
                  background: selected
                    ? "linear-gradient(180deg, rgba(217, 91, 0, 0.14) 0%, rgba(245, 158, 11, 0.78) 50%, #D95B00 100%)"
                    : "linear-gradient(180deg, rgba(15, 23, 42, 0) 0%, rgba(15, 23, 42, 0.14) 55%, rgba(15, 23, 42, 0.42) 100%)",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                };

                return (
                  <div key={gate.id} className={`relative flex flex-col ${staggerClass}`}>
                    <button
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
                      style={isFadeDiagonalCard ? diagonalFillStyle : undefined}
                      className={`pressable group relative w-full flex-1 text-center rounded-lg p-5 sm:p-6 transition-all duration-300 flex flex-col items-center justify-center gap-3 min-h-[194px] text-maritime ${
                        isFadeDiagonalCard
                          ? ""
                          : `bg-slate-100/50 hover:bg-slate-100/75 backdrop-blur-[3px] ${
                              selected
                                ? "border-2 border-[#D95B00] ring-2 ring-[#D95B00]/25 shadow-[0_14px_32px_-6px_rgba(217,91,0,0.34)]"
                                : "border border-slate-300/60 shadow-[0_8px_22px_-10px_rgba(15,23,42,0.08)]"
                            }`
                      }`}
                    >
                      {isFadeDiagonalCard && (
                        <span
                          aria-hidden="true"
                          style={diagonalBorderMaskStyle}
                          className="pointer-events-none absolute inset-0 rounded-lg"
                        />
                      )}

                      <span
                        translate="no"
                        className={`absolute top-3.5 right-4 text-[11px] font-bold tabular-nums tracking-wider uppercase ${
                          selected ? "text-[#D95B00]" : "text-slate-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <span className="relative z-10 flex items-center justify-center pt-1">
                        <GateIcon
                          className={`w-10 h-10 transition-colors ${
                            selected ? "text-[#D95B00]" : "text-[#B34A00]/85 group-hover:text-[#D95B00]"
                          }`}
                          strokeWidth={1.35}
                          aria-hidden="true"
                        />
                      </span>

                      <span className="relative z-10 block space-y-1">
                        <span
                          translate="no"
                          className="block text-[11px] font-semibold uppercase tracking-wide text-[#B34A00]"
                        >
                          {gate.code}
                        </span>
                        <span translate="no" className="block font-display text-lg sm:text-xl font-extrabold leading-tight text-maritime">
                          {resolveShortName(gate)}
                        </span>
                        <span className="block text-xs leading-relaxed line-clamp-2 text-slateink max-w-[24ch] mx-auto">
                          {tLoc(gate.clearanceTime, locale)} · {tLoc(gate.province, locale)}
                        </span>
                      </span>
                    </button>

                    {isEditing && (
                      <div className="absolute top-2.5 left-2.5 z-30">
                        <EditableItemActions
                          itemLabel={`Cửa khẩu ${resolveShortName(gate)}`}
                          index={idx}
                          total={gatesList.length}
                          onEdit={() =>
                            openStructuredEditor({
                              title: `Chỉnh sửa cửa khẩu: ${resolveShortName(gate)}`,
                              fields: gateModalFields,
                              initialValue: gate,
                              onSave: (updated) => updateGateAt(idx, updated),
                            })
                          }
                          onMoveUp={() =>
                            updateBundle((prev) => {
                              const arr = [...prev.borderGates.gates];
                              [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                              return { ...prev, borderGates: { ...prev.borderGates, gates: arr } };
                            })
                          }
                          onMoveDown={() =>
                            updateBundle((prev) => {
                              const arr = [...prev.borderGates.gates];
                              [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
                              return { ...prev, borderGates: { ...prev.borderGates, gates: arr } };
                            })
                          }
                          onDelete={() =>
                            updateBundle((prev) => ({
                              ...prev,
                              borderGates: {
                                ...prev.borderGates,
                                gates: prev.borderGates.gates.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {isEditing && (
              <div className="relative z-10 mt-6 flex justify-center">
                <EditableAddButton label="Thêm cửa khẩu mới" onClick={handleOpenAddGate} />
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Oversized UPPERCASE Title + Selected Border Gate Details Directly on Background (Bottom-Aligned) */}
          <div className="lg:col-span-6 relative z-10 space-y-6">
            <div className="relative z-10 space-y-4">
              <div
                aria-hidden="true"
                className="w-12 h-[3px] rounded-full bg-[#D95B00]"
              />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold uppercase text-maritime leading-[1.12] sm:leading-[1.12] lg:leading-[1.12] tracking-tight">
                <EditableText
                  value={resolvedCms.titleLead}
                  label="Tiêu đề cửa khẩu (dòng 1)"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      borderGates: { ...prev.borderGates, titleLead: val },
                    }))
                  }
                />{" "}
                <span className="text-[#D95B00]">
                  <EditableText
                    value={resolvedCms.titleAccent}
                    label="Tiêu đề cửa khẩu (nhấn mạnh)"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        borderGates: { ...prev.borderGates, titleAccent: val },
                      }))
                    }
                  />
                </span>
              </h2>
              <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-[56ch]">
                <EditableText
                  value={resolvedCms.description}
                  label="Mô tả chung khối cửa khẩu"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      borderGates: { ...prev.borderGates, description: val },
                    }))
                  }
                />
              </p>
            </div>

            {/* Active Border Gate Unboxed Restrained Details & Single-Column Characteristic Stack */}
            <div
              key={activeGate.id}
              id={`gate-panel-${activeGate.id}`}
              role="tabpanel"
              aria-labelledby={`gate-tab-${activeGate.id}`}
              className="relative z-10 pt-5 border-t border-slate-200 space-y-4"
            >
              <div className="space-y-1.5 text-sm leading-relaxed">
                <h3 className="text-sm font-semibold text-maritime leading-relaxed">
                  <EditableText
                    value={activeGate.name}
                    label={`Tên đầy đủ (${resolveShortName(activeGate)})`}
                    onSaveLocalized={(val) => updateGateAt(activeIdx, { name: val })}
                  />{" "}
                  ·{" "}
                  <EditableText
                    value={activeGate.province}
                    label={`Tỉnh/khu vực (${resolveShortName(activeGate)})`}
                    onSaveLocalized={(val) => updateGateAt(activeIdx, { province: val })}
                  />{" "}
                  (
                  <EditableText
                    value={activeGate.code}
                    label={`Mã cửa khẩu (${resolveShortName(activeGate)})`}
                    plainText
                    onSavePlain={(val) => updateGateAt(activeIdx, { code: val })}
                  />
                  )
                </h3>
                <p className="text-sm text-slateink leading-relaxed">
                  <EditableText
                    value={activeGate.summary}
                    label={`Mô tả chi tiết (${resolveShortName(activeGate)})`}
                    multiline
                    onSaveLocalized={(val) => updateGateAt(activeIdx, { summary: val })}
                  />
                </p>
              </div>

              <dl className="space-y-2.5 pt-3 border-t border-slate-200/80 text-sm">
                <div className="flex items-start gap-2.5">
                  <Route className="w-4 h-4 text-[#D95B00] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-maritime">
                      {locale === "zh" ? "跨境通道：" : locale === "en" ? "Cross-border link: " : "Tuyến kết nối: "}
                    </dt>
                    <dd className="inline text-slateink">
                      <EditableText
                        value={activeGate.corridor}
                        label="Tuyến kết nối"
                        onSaveLocalized={(val) => updateGateAt(activeIdx, { corridor: val })}
                      />
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#D95B00] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-maritime">
                      {locale === "zh" ? "通关时效：" : locale === "en" ? "Clearance rhythm: " : "Nhịp thông quan: "}
                    </dt>
                    <dd className="inline text-slateink">
                      <EditableText
                        value={activeGate.clearanceTime}
                        label="Nhịp thông quan"
                        onSaveLocalized={(val) => updateGateAt(activeIdx, { clearanceTime: val })}
                      />
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-[#D95B00] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-maritime">
                      {locale === "zh" ? "主力货物：" : locale === "en" ? "Primary cargo: " : "Mặt hàng thế mạnh: "}
                    </dt>
                    <dd className="inline text-slateink">
                      <EditableText
                        value={activeGate.cargoFocus}
                        label="Mặt hàng thế mạnh"
                        multiline
                        onSaveLocalized={(val) => updateGateAt(activeIdx, { cargoFocus: val })}
                      />
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D95B00] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-maritime">
                      {locale === "zh" ? "衔接干线：" : locale === "en" ? "Expressway corridor: " : "Hạ tầng nối tuyến: "}
                    </dt>
                    <dd className="inline text-slateink">
                      <EditableText
                        value={activeGate.highwayLink}
                        label="Hạ tầng nối tuyến"
                        onSaveLocalized={(val) => updateGateAt(activeIdx, { highwayLink: val })}
                      />
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`/quote?gate=${activeGate.id}`}
                  className="pressable group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-md shadow-amber-950/15 transition-colors"
                >
                  <span>
                    <EditableText
                      value={resolvedCms.btnQuoteGate}
                      label="Nút báo giá tuyến cửa khẩu"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          borderGates: { ...prev.borderGates, btnQuoteGate: val },
                        }))
                      }
                    />
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-maritime hover:text-[#B34A00] transition-colors shrink-0"
                >
                  <span>
                    <EditableText
                      value={resolvedCms.btnStations}
                      label="Nút xem địa chỉ các điểm trực"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          borderGates: { ...prev.borderGates, btnStations: val },
                        }))
                      }
                    />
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
