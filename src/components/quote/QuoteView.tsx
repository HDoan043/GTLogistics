"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Truck, FileCheck, ShieldCheck, Ship } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";
import { buildDefaultVisualStudioBundle } from "@/modules/content/defaults";
import type { VisualStudioBundle } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";

interface QuoteViewProps {
  defaultService?: string;
  defaultGate?: string;
  hotline?: string;
  taxCode?: string;
  bundle?: VisualStudioBundle;
}

const PRESET_ICONS = {
  Truck,
  FileCheck,
  ShieldCheck,
  Ship,
};

export function QuoteView({ defaultService, defaultGate, hotline, taxCode, bundle }: QuoteViewProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle: studioBundle, updateBundle, openStructuredEditor } = useVisualEdit();

  const activeBundle: VisualStudioBundle =
    (isEditing && studioBundle) || bundle || buildDefaultVisualStudioBundle();
  const qp = activeBundle.quotePage;
  const g = activeBundle.globalConfig;

  const displayHotline = g.hotline || hotline;
  const displayTaxCode = g.taxCode || taxCode;

  const [selectedService, setSelectedService] = useState(
    defaultService || qp.presets[0]?.key || "van-tai-duong-bo"
  );

  useEffect(() => {
    if (defaultService) {
      setSelectedService(defaultService);
    }
  }, [defaultService]);

  const handlePresetSelect = (key: string) => {
    setSelectedService(key);
    if (isEditing) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("service", key);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history restrictions
    }
  };

  const handleAddPreset = () => {
    openStructuredEditor({
      title: "Thêm nút chọn nhanh dịch vụ",
      fields: [
        {
          key: "key",
          label: "Mã dịch vụ liên kết trong form",
          type: "select",
          options: [
            { value: "van-tai-duong-bo", label: "Vận tải đường bộ" },
            { value: "khai-bao-hai-quan", label: "Khai báo hải quan" },
            { value: "hang-dac-thu", label: "Hàng OOG / Quá cảnh" },
            { value: "van-tai-co-to", label: "Tàu & sà lan Cô Tô" },
          ],
        },
        {
          key: "iconName",
          label: "Biểu tượng",
          type: "select",
          options: [
            { value: "Truck", label: "Xe tải (Truck)" },
            { value: "FileCheck", label: "Hải quan (FileCheck)" },
            { value: "ShieldCheck", label: "Đặc thù (ShieldCheck)" },
            { value: "Ship", label: "Tàu biển (Ship)" },
          ],
        },
        { key: "label", label: "Tên nút bấm", type: "localized" },
      ],
      initialValue: {
        key: "van-tai-duong-bo",
        iconName: "Truck" as const,
        label: { vi: "Nút dịch vụ mới", en: "New Preset", zh: "新增快捷选项" },
      },
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          quotePage: { ...prev.quotePage, presets: [...prev.quotePage.presets, val] },
        })),
    });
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
          <div className="max-w-4xl space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition-colors">
                {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
              </Link>
              <span>/</span>
              <span className="text-amber-300 font-semibold">
                <EditableText
                  value={qp.breadcrumb}
                  label="Breadcrumb trang Báo giá"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      quotePage: { ...prev.quotePage, breadcrumb: val },
                    }))
                  }
                />
              </span>
            </nav>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
              <EditableText
                value={qp.heroTitle}
                label="Tiêu đề chính Hero Báo giá"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    quotePage: { ...prev.quotePage, heroTitle: val },
                  }))
                }
              />
            </h1>

            <p className="text-base sm:text-lg text-slate-200/95 max-w-2xl leading-relaxed">
              <EditableText
                value={qp.heroSubtitle}
                label="Mô tả Hero Báo giá"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    quotePage: { ...prev.quotePage, heroSubtitle: val },
                  }))
                }
              />
            </p>

            {/* Quick Service Selector Presets */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              {qp.presets.map((preset, idx) => {
                const Icon = PRESET_ICONS[preset.iconName] || Truck;
                const active = selectedService === preset.key;
                return (
                  <div key={`${preset.key}-${idx}`} className="inline-flex items-center gap-1">
                    <button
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
                      <span>
                        <EditableText
                          value={preset.label}
                          label={`Nút chọn nhanh #${idx + 1}`}
                          onSaveLocalized={(val) =>
                            updateBundle((prev) => {
                              const presets = [...prev.quotePage.presets];
                              presets[idx] = { ...presets[idx], label: val };
                              return { ...prev, quotePage: { ...prev.quotePage, presets } };
                            })
                          }
                        />
                      </span>
                    </button>
                    {isEditing && (
                      <EditableItemActions
                        dark
                        itemLabel={preset.label.vi}
                        index={idx}
                        total={qp.presets.length}
                        onDelete={() =>
                          updateBundle((prev) => ({
                            ...prev,
                            quotePage: {
                              ...prev.quotePage,
                              presets: prev.quotePage.presets.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                      />
                    )}
                  </div>
                );
              })}

              {isEditing && (
                <EditableAddButton dark label="Thêm nút" onClick={handleAddPreset} />
              )}
            </div>
          </div>
        </div>

        <OceanWaveDivider targetFill="#f4f6f8" tone="hero-to-light" />
      </section>

      {/* 2. EMBEDDED WAYBILL QUOTE FORM */}
      <section className="relative bg-mineral py-14 sm:py-20 overflow-x-clip">
        <SilkRibbonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel
            defaultService={selectedService}
            defaultGate={defaultGate}
            compactHeader
            hotline={displayHotline}
            taxCode={displayTaxCode}
            quotePanelData={activeBundle.quotePanel}
            servicesList={activeBundle.servicesPage.items}
          />
        </div>
      </section>
    </div>
  );
}
