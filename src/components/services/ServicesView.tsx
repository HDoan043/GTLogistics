"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, FileCheck, Truck, ShieldCheck, Ship, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { COMPANY_INFO, tLoc, cleanTel } from "@/data/site-content";
import type { SerializedService } from "@/components/home/HomeView";
import { buildDefaultVisualStudioBundle } from "@/modules/content/defaults";
import { applyGlobalConfigToBundle, syncServiceItemAcrossBundle } from "@/modules/content/sync";
import type {
  ServiceItemCms,
  ServiceProcessStep,
  VisualStudioBundle,
} from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";

const ICON_MAP = {
  FileCheck,
  Truck,
  ShieldCheck,
  Ship,
};

interface ServicesViewProps {
  bundle?: VisualStudioBundle;
  settings?: Record<string, string>;
  dbServices?: SerializedService[];
  servicesDetails?: any;
}

export function ServicesView({
  bundle,
  settings = {},
  dbServices = [],
}: ServicesViewProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle: studioBundle, updateBundle, openStructuredEditor } = useVisualEdit();

  const activeBundle: VisualStudioBundle =
    (isEditing && studioBundle) || bundle || buildDefaultVisualStudioBundle(settings);

  const sp = activeBundle.servicesPage;
  const g = activeBundle.globalConfig;
  const displayHotline = g.hotline || settings.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);

  const updateServiceAt = (idx: number, updater: (prevItem: ServiceItemCms) => ServiceItemCms) => {
    updateBundle((prev) => {
      const items = [...prev.servicesPage.items];
      const updated = updater(items[idx]);
      items[idx] = updated;
      const next = { ...prev, servicesPage: { ...prev.servicesPage, items } };
      return syncServiceItemAcrossBundle(next, "services", updated.slug);
    });
  };

  const handleAddProcessStep = () => {
    const newStep: ServiceProcessStep = {
      id: `step-${Date.now()}`,
      step: String(sp.processSteps.length + 1),
      title: { vi: "Bước điều phối mới", en: "New process step", zh: "新增作业步骤" },
      desc: { vi: "Mô tả quy trình thực hiện", en: "Execution note", zh: "操作说明" },
    };
    openStructuredEditor({
      title: "Thêm bước quy trình làm việc",
      fields: [
        { key: "step", label: "Số thứ tự (VD: 5)", type: "text" },
        { key: "title", label: "Tiêu đề bước", type: "localized" },
        { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
      ],
      initialValue: newStep,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          servicesPage: {
            ...prev.servicesPage,
            processSteps: [...prev.servicesPage.processSteps, val],
          },
        })),
    });
  };

  const handleAddServiceSection = () => {
    const slug = `dich-vu-moi-${Date.now()}`;
    const newSvc: ServiceItemCms = {
      slug,
      anchor: slug,
      quoteKey: "van-tai-duong-bo",
      iconName: "Truck",
      shortTitle: { vi: "Dịch vụ tiếp vận mới", en: "New Freight Service", zh: "新增物流服务" },
      title: { vi: "Dịch vụ tiếp vận mới chuyên tuyến", en: "Dedicated Freight Solution", zh: "新增专线物流服务" },
      shortDesc: {
        vi: "Giải pháp thông quan và vận chuyển trực tiếp.",
        en: "Direct customs clearance and fleet transport.",
        zh: "口岸报关与直达运输一体化方案。",
      },
      lead: {
        vi: "Triển khai trực tiếp bởi đội ngũ GT Logistics không qua trung gian.",
        en: "Executed directly by GT Logistics without third-party brokerage.",
        zh: "由GT物流团队直接实施运作。",
      },
      capabilities: [
        {
          title: { vi: "Khai báo chính ngạch", en: "Official Customs Filing", zh: "正规报关申报" },
          desc: { vi: "Đầy đủ hóa đơn GTGT và chứng từ hợp lệ.", en: "Full VAT and legal clearance.", zh: "合规发票与全套清关单证。" },
        },
      ],
      highlights: [
        { vi: "Báo giá trực tiếp 15 phút", en: "15-min quote turnaround", zh: "15分钟内出具报价" },
      ],
      image: "/images/about/sitrak_crossborder_truck.webp",
      imageAspect: "landscape",
      imageCaption: { vi: "Đội xe GT Logistics", en: "GT Logistics Fleet", zh: "GT物流车队" },
      cardImage: "/images/about/sitrak_crossborder_truck.webp",
      cardPos: "object-center",
      stackImages: [
        { src: "/images/about/sitrak_crossborder_truck.webp", alt: "GT Logistics", pos: "object-center" },
        { src: "/images/about/fleet_horizontal.jpg", alt: "GT Logistics Fleet", pos: "object-center" },
      ],
      ctaLabel: { vi: "Báo giá dịch vụ này", en: "Quote this service", zh: "获取此项报价" },
    };

    openStructuredEditor({
      title: "Thêm nhóm dịch vụ mới",
      subtitle: "Nhóm dịch vụ sẽ xuất hiện ở cả 4 thẻ tổng quan, chi tiết dịch vụ & Dropdown Menu.",
      fields: [
        {
          key: "iconName",
          label: "Biểu tượng",
          type: "select",
          options: [
            { value: "Truck", label: "Xe đầu kéo (Truck)" },
            { value: "FileCheck", label: "Hồ sơ hải quan (FileCheck)" },
            { value: "ShieldCheck", label: "Hàng đặc thù / OOG (ShieldCheck)" },
            { value: "Ship", label: "Tàu & Sà lan (Ship)" },
          ],
        },
        { key: "shortTitle", label: "Tên ngắn (trên thẻ & menu)", type: "localized" },
        { key: "title", label: "Tiêu đề đầy đủ dịch vụ", type: "localized" },
        { key: "shortDesc", label: "Mô tả ngắn trên thẻ tổng quan", type: "localizedTextarea" },
        { key: "lead", label: "Đoạn giới thiệu đầu section", type: "localizedTextarea" },
        { key: "cardImage", label: "Ảnh thẻ tổng quan", type: "image" },
      ],
      initialValue: newSvc,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          servicesPage: {
            ...prev.servicesPage,
            items: [...prev.servicesPage.items, val],
          },
        })),
    });
  };

  return (
    <div className="flex flex-col">
      {/* 1. HERO HEADER */}
      <section
        className="relative text-white pt-28 pb-36 sm:pt-36 sm:pb-48 overflow-x-clip"
        style={{
          background: "linear-gradient(180deg, #061C3B 0%, #092650 56%, #103F79 84%, #1A5C9E 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.16),_transparent_64%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <span className="text-amber-300 font-semibold">
              <EditableText
                value={sp.breadcrumb}
                label="Breadcrumb trang Dịch vụ"
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    servicesPage: { ...prev.servicesPage, breadcrumb: val },
                  }))
                }
              />
            </span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
              <EditableText
                value={sp.heroTitle}
                label="Tiêu đề chính Hero Dịch vụ"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    servicesPage: { ...prev.servicesPage, heroTitle: val },
                  }))
                }
              />
            </h1>
            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-[62ch]">
              <EditableText
                value={sp.heroSubtitle}
                label="Mô tả Hero Dịch vụ"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    servicesPage: { ...prev.servicesPage, heroSubtitle: val },
                  }))
                }
              />
            </p>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-gentle-fade" />
      </section>

      {/* 2. STAGGERED DARK WORKFLOW CARDS + ELEVATED OVERVIEW SERVICE CARDS */}
      <section className="relative bg-paper pb-16 sm:pb-24 border-b border-slate-200/80 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="-mt-10 sm:-mt-12 relative z-20 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {sp.processSteps.map((s, idx) => (
                <div
                  key={s.id || idx}
                  className={`surface-3d-card relative rounded-2xl bg-gradient-to-br from-[#061C3B] via-[#0B254A] to-[#0E3363] border border-sky-200/20 text-white p-5 sm:p-6 space-y-2.5 shadow-[0_24px_56px_-14px_rgba(6,19,38,0.46)] ${
                    idx % 2 === 1 ? "lg:translate-y-2" : ""
                  }`}
                >
                  {isEditing && (
                    <div className="flex justify-end mb-1">
                      <EditableItemActions
                        dark
                        itemLabel={`Bước ${s.step}`}
                        index={idx}
                        total={sp.processSteps.length}
                        onMoveUp={() =>
                          updateBundle((prev) => {
                            const arr = [...prev.servicesPage.processSteps];
                            [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                            return { ...prev, servicesPage: { ...prev.servicesPage, processSteps: arr } };
                          })
                        }
                        onMoveDown={() =>
                          updateBundle((prev) => {
                            const arr = [...prev.servicesPage.processSteps];
                            [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
                            return { ...prev, servicesPage: { ...prev.servicesPage, processSteps: arr } };
                          })
                        }
                        onDelete={() =>
                          updateBundle((prev) => ({
                            ...prev,
                            servicesPage: {
                              ...prev.servicesPage,
                              processSteps: prev.servicesPage.processSteps.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#D95B00] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0 ring-2 ring-amber-400/25">
                      <EditableText
                        value={s.step}
                        label={`Số bước #${idx + 1}`}
                        plainText
                        onSavePlain={(val) =>
                          updateBundle((prev) => {
                            const arr = [...prev.servicesPage.processSteps];
                            arr[idx] = { ...arr[idx], step: val };
                            return { ...prev, servicesPage: { ...prev.servicesPage, processSteps: arr } };
                          })
                        }
                      />
                    </span>
                    <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                      <EditableText
                        value={s.title}
                        label={`Tiêu đề bước #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const arr = [...prev.servicesPage.processSteps];
                            arr[idx] = { ...arr[idx], title: val };
                            return { ...prev, servicesPage: { ...prev.servicesPage, processSteps: arr } };
                          })
                        }
                      />
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-200/90 leading-relaxed">
                    <EditableText
                      value={s.desc}
                      label={`Mô tả bước #${idx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => {
                          const arr = [...prev.servicesPage.processSteps];
                          arr[idx] = { ...arr[idx], desc: val };
                          return { ...prev, servicesPage: { ...prev.servicesPage, processSteps: arr } };
                        })
                      }
                    />
                  </p>
                </div>
              ))}
            </div>

            {isEditing && (
              <div className="flex justify-start pt-2">
                <EditableAddButton label="Thêm bước quy trình" onClick={handleAddProcessStep} />
              </div>
            )}
          </div>

          <div className="pt-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-3 max-w-2xl">
                <div
                  aria-hidden="true"
                  className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
                />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                  <EditableText
                    value={sp.overviewHeading}
                    label="Tiêu đề Hệ thống dịch vụ cốt lõi"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        servicesPage: { ...prev.servicesPage, overviewHeading: val },
                      }))
                    }
                  />
                </h2>
                <p className="text-sm sm:text-base text-slateink leading-relaxed">
                  <EditableText
                    value={sp.overviewDesc}
                    label="Mô tả ngắn chọn dịch vụ"
                    multiline
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        servicesPage: { ...prev.servicesPage, overviewDesc: val },
                      }))
                    }
                  />
                </p>
              </div>
              {isEditing && (
                <EditableAddButton label="Thêm nhóm dịch vụ mới" onClick={handleAddServiceSection} />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {sp.items.map((svc, idx) => {
                const Icon = ICON_MAP[svc.iconName] || Truck;
                const dbSvc = !isEditing ? dbServices.find((s) => s.slug === svc.slug) : null;
                const titleLoc = dbSvc
                  ? {
                      vi: dbSvc.title || svc.title.vi,
                      en: dbSvc.titleEn || svc.title.en,
                      zh: dbSvc.titleZh || svc.title.zh,
                    }
                  : svc.title;
                const descLoc = dbSvc
                  ? {
                      vi: dbSvc.shortDesc || svc.shortDesc.vi,
                      en: dbSvc.shortDescEn || svc.shortDesc.en,
                      zh: dbSvc.shortDescZh || svc.shortDesc.zh,
                    }
                  : svc.shortDesc;

                return (
                  <div key={svc.slug} className="relative">
                    <a
                      href={`#${svc.anchor}`}
                      onClick={(e) => {
                        if (isEditing) e.preventDefault();
                      }}
                      className="surface-3d-card pressable-card group relative flex flex-col justify-end h-[480px] sm:h-[520px] bg-paper rounded-2xl overflow-hidden border border-slate-200/95 shadow-[0_24px_56px_-14px_rgba(6,19,38,0.22)] hover:shadow-[0_32px_70px_-12px_rgba(6,19,38,0.34)] transition-shadow"
                    >
                      <div className="absolute top-0 inset-x-0 h-[78%] bg-slate-900 overflow-hidden">
                        <Image
                          src={svc.cardImage}
                          alt={tLoc(titleLoc, locale)}
                          fill
                          unoptimized={svc.cardImage.startsWith("/uploads/")}
                          className={`object-cover hover-media-zoom ${svc.cardPos || "object-center"}`}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 z-10 bg-gradient-to-t from-white from-5% via-white/90 via-35% to-transparent"
                        />
                      </div>

                      <div className="relative z-10 p-5 sm:p-6 pt-12 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2 text-xs font-bold text-cobalt">
                            <Icon className="w-4 h-4 text-[#D95B00] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            <span>
                              <EditableText
                                value={svc.shortTitle}
                                label={`Tên ngắn thẻ dịch vụ #${idx + 1}`}
                                syncHint="Đồng bộ ngay với Menu Header, Footer & danh sách Trang chủ."
                                onSaveLocalized={(val) =>
                                  updateServiceAt(idx, (prev) => ({ ...prev, shortTitle: val }))
                                }
                              />
                            </span>
                          </div>
                          <h3 className="text-[17px] sm:text-lg font-extrabold text-maritime group-hover:text-cobalt transition-colors leading-snug">
                            <EditableText
                              value={titleLoc}
                              label={`Tiêu đề thẻ dịch vụ #${idx + 1}`}
                              onSaveLocalized={(val) =>
                                updateServiceAt(idx, (prev) => ({ ...prev, title: val }))
                              }
                            />
                          </h3>
                          <p className="text-[13px] text-slateink leading-relaxed line-clamp-3">
                            <EditableText
                              value={descLoc}
                              label={`Mô tả ngắn thẻ dịch vụ #${idx + 1}`}
                              multiline
                              syncHint="Đồng bộ với Menu Header & danh sách Trang chủ."
                              onSaveLocalized={(val) =>
                                updateServiceAt(idx, (prev) => ({ ...prev, shortDesc: val }))
                              }
                            />
                          </p>
                        </div>

                        <div className="pt-3.5 border-t border-slate-200/85 flex items-center justify-between gap-2 text-xs font-semibold text-maritime group-hover:text-cobalt">
                          <span className="line-clamp-1">
                            {svc.highlights[0] ? tLoc(svc.highlights[0], locale) : ""}
                          </span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 text-[#D95B00] hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                      </div>
                    </a>

                    <EditableImageOverlay
                      label="Đổi ảnh thẻ"
                      compact
                      currentUrl={svc.cardImage}
                      onSelect={(url) =>
                        updateServiceAt(idx, (prev) => ({ ...prev, cardImage: url, image: url }))
                      }
                    />
                    {isEditing && (
                      <div className="absolute top-2.5 left-2.5 z-40">
                        <EditableItemActions
                          itemLabel={tLoc(svc.shortTitle, locale)}
                          index={idx}
                          total={sp.items.length}
                          onMoveUp={() =>
                            updateBundle((prev) => {
                              const items = [...prev.servicesPage.items];
                              [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
                              return { ...prev, servicesPage: { ...prev.servicesPage, items } };
                            })
                          }
                          onMoveDown={() =>
                            updateBundle((prev) => {
                              const items = [...prev.servicesPage.items];
                              [items[idx], items[idx + 1]] = [items[idx + 1], items[idx]];
                              return { ...prev, servicesPage: { ...prev.servicesPage, items } };
                            })
                          }
                          onDelete={() =>
                            updateBundle((prev) => ({
                              ...prev,
                              servicesPage: {
                                ...prev.servicesPage,
                                items: prev.servicesPage.items.filter((_, i) => i !== idx),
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
          </div>
        </div>
      </section>

      {/* 3. DETAILED SERVICE SECTIONS */}
      <div>
        {sp.items.map((svc, idx) => {
          const Icon = ICON_MAP[svc.iconName] || Truck;
          const isEven = idx % 2 === 0;
          const imageFirst = isEven;
          const sectionIndexLabel = `0${idx + 1}`;
          const photos = svc.stackImages && svc.stackImages.length > 0
            ? svc.stackImages
            : [{ src: svc.cardImage || svc.image, alt: tLoc(svc.title, locale), pos: "object-center" }];
          const isThree = photos.length >= 3;

          return (
            <section
              key={svc.slug}
              id={svc.anchor}
              className={`scroll-mt-24 py-20 sm:py-28 border-b border-slate-200/80 relative overflow-x-clip ${
                isEven ? "bg-mineral" : "bg-paper"
              }`}
            >
              <SilkRibbonBackdrop flip={idx % 2 === 1} className="opacity-25" />
              <span id={svc.quoteKey} className="sr-only" aria-hidden="true" />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                  {/* Photo Column */}
                  <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
                    <RevealFigure>
                      {isThree ? (
                        <div className="relative pb-28 sm:pb-32 pr-2">
                          <div className="relative w-[90%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_24px_56px_-12px_rgba(6,19,38,0.30)] z-0 frame-3d-tilt-left">
                            <Image
                              src={photos[0].src}
                              alt={photos[0].alt}
                              fill
                              loading={idx === 0 ? "eager" : "lazy"}
                              unoptimized={photos[0].src.startsWith("/uploads/")}
                              className={`object-cover ${photos[0].pos || "object-center"}`}
                              sizes="(max-width: 1024px) 90vw, 44vw"
                            />
                            <EditableImageOverlay
                              label="Ảnh 1"
                              compact
                              currentUrl={photos[0].src}
                              onSelect={(url) =>
                                updateServiceAt(idx, (prev) => {
                                  const stackImages = [...prev.stackImages];
                                  stackImages[0] = { ...stackImages[0], src: url };
                                  return { ...prev, stackImages };
                                })
                              }
                            />
                          </div>

                          <div className="absolute top-10 sm:top-14 right-0 w-[82%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_28px_64px_-12px_rgba(6,19,38,0.36)] z-10">
                            <Image
                              src={photos[1].src}
                              alt={photos[1].alt}
                              fill
                              loading="lazy"
                              unoptimized={photos[1].src.startsWith("/uploads/")}
                              className={`object-cover ${photos[1].pos || "object-center"}`}
                              sizes="(max-width: 1024px) 82vw, 40vw"
                            />
                            <EditableImageOverlay
                              label="Ảnh 2"
                              compact
                              currentUrl={photos[1].src}
                              onSelect={(url) =>
                                updateServiceAt(idx, (prev) => {
                                  const stackImages = [...prev.stackImages];
                                  stackImages[1] = { ...stackImages[1], src: url };
                                  return { ...prev, stackImages };
                                })
                              }
                            />
                          </div>

                          <div className="absolute bottom-0 left-4 sm:left-6 w-[66%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_32px_72px_-12px_rgba(6,19,38,0.44)] z-20">
                            <Image
                              src={photos[2].src}
                              alt={photos[2].alt}
                              fill
                              loading="lazy"
                              unoptimized={photos[2].src.startsWith("/uploads/")}
                              className={`object-cover ${photos[2].pos || "object-center"}`}
                              sizes="(max-width: 1024px) 66vw, 32vw"
                            />
                            <EditableImageOverlay
                              label="Ảnh 3"
                              compact
                              currentUrl={photos[2].src}
                              onSelect={(url) =>
                                updateServiceAt(idx, (prev) => {
                                  const stackImages = [...prev.stackImages];
                                  stackImages[2] = { ...stackImages[2], src: url };
                                  return { ...prev, stackImages };
                                })
                              }
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="relative pb-16 sm:pb-20">
                          <div className="relative w-[92%] aspect-[4/3] rounded-2xl overflow-hidden border-[4px] border-white bg-slate-200 shadow-[0_24px_56px_-12px_rgba(6,19,38,0.30)] z-0 frame-3d-tilt-right">
                            <Image
                              src={photos[0].src}
                              alt={photos[0].alt}
                              fill
                              loading={idx === 0 ? "eager" : "lazy"}
                              unoptimized={photos[0].src.startsWith("/uploads/")}
                              className={`object-cover ${photos[0].pos || "object-center"}`}
                              sizes="(max-width: 1024px) 92vw, 45vw"
                            />
                            <EditableImageOverlay
                              label="Ảnh 1"
                              compact
                              currentUrl={photos[0].src}
                              onSelect={(url) =>
                                updateServiceAt(idx, (prev) => {
                                  const stackImages = [...prev.stackImages];
                                  stackImages[0] = { ...stackImages[0], src: url };
                                  return { ...prev, stackImages };
                                })
                              }
                            />
                          </div>

                          {photos[1] && (
                            <div className="relative sm:absolute sm:top-14 lg:top-16 sm:right-0 -mt-10 sm:mt-0 ml-auto w-[84%] aspect-[4/3] rounded-2xl overflow-hidden border-[5px] border-white bg-slate-200 shadow-[0_32px_72px_-12px_rgba(6,19,38,0.42)] z-10">
                              <Image
                                src={photos[1].src}
                                alt={photos[1].alt}
                                fill
                                loading="lazy"
                                unoptimized={photos[1].src.startsWith("/uploads/")}
                                className={`object-cover ${photos[1].pos || "object-center"}`}
                                sizes="(max-width: 1024px) 84vw, 41vw"
                              />
                              <EditableImageOverlay
                                label="Ảnh 2"
                                compact
                                currentUrl={photos[1].src}
                                onSelect={(url) =>
                                  updateServiceAt(idx, (prev) => {
                                    const stackImages = [...prev.stackImages];
                                    stackImages[1] = { ...stackImages[1], src: url };
                                    return { ...prev, stackImages };
                                  })
                                }
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </RevealFigure>
                    {isEditing && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {photos.length < 3 && (
                          <EditableAddButton
                            label="Thêm ảnh vào cụm"
                            onClick={() =>
                              updateServiceAt(idx, (prev) => ({
                                ...prev,
                                stackImages: [
                                  ...(prev.stackImages || []),
                                  {
                                    src: prev.cardImage || "/images/about/fleet_horizontal.jpg",
                                    alt: prev.title.vi,
                                    pos: "object-center",
                                  },
                                ],
                              }))
                            }
                          />
                        )}
                        {photos.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateServiceAt(idx, (prev) => ({
                                ...prev,
                                stackImages: prev.stackImages.slice(0, -1),
                              }))
                            }
                            className="px-3 py-1.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white text-xs font-semibold transition-colors"
                          >
                            Bớt ảnh cuối (-1)
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Editorial Specification Column */}
                  <div
                    className={`lg:col-span-6 relative pt-8 sm:pt-10 space-y-8 ${
                      imageFirst ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none font-display text-[116px] sm:text-[148px] font-extrabold leading-none tracking-tighter text-[#0B254A]/[0.18] absolute -top-4 sm:-top-8 -left-1 z-0 tabular-nums"
                    >
                      {sectionIndexLabel}
                    </span>

                    <div className="relative z-10 space-y-3.5">
                      <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-wide text-cobalt">
                        <span className="w-7 h-[2px] bg-[#D95B00]" aria-hidden="true" />
                        <Icon className="w-4 h-4 text-[#D95B00]" strokeWidth={1.5} aria-hidden="true" />
                        <span>
                          <EditableText
                            value={svc.shortTitle}
                            label={`Nhãn ngắn dịch vụ 0${idx + 1}`}
                            syncHint="Đồng bộ ngay với thẻ dịch vụ, Trang chủ & Menu Header/Footer."
                            onSaveLocalized={(val) =>
                              updateServiceAt(idx, (prev) => ({ ...prev, shortTitle: val }))
                            }
                          />
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                        <EditableText
                          value={svc.title}
                          label={`Tiêu đề dịch vụ 0${idx + 1}`}
                          multiline
                          onSaveLocalized={(val) =>
                            updateServiceAt(idx, (prev) => ({ ...prev, title: val }))
                          }
                        />
                      </h2>
                      <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-2xl">
                        <EditableText
                          value={svc.lead}
                          label={`Mô tả tổng quan dịch vụ 0${idx + 1}`}
                          multiline
                          onSaveLocalized={(val) =>
                            updateServiceAt(idx, (prev) => ({ ...prev, lead: val }))
                          }
                        />
                      </p>
                    </div>

                    {/* Capabilities Grid */}
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-9 gap-y-7">
                      {svc.capabilities.map((cap, cIdx) => (
                        <div key={cIdx} className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <div
                              aria-hidden="true"
                              className={`w-7 h-[2px] ${
                                isEven ? "bg-cobalt/55" : "bg-[#D95B00]/65"
                              }`}
                            />
                            {isEditing && (
                              <EditableItemActions
                                itemLabel={tLoc(cap.title, locale)}
                                index={cIdx}
                                total={svc.capabilities.length}
                                onDelete={() =>
                                  updateServiceAt(idx, (prev) => ({
                                    ...prev,
                                    capabilities: prev.capabilities.filter((_, i) => i !== cIdx),
                                  }))
                                }
                              />
                            )}
                          </div>
                          <h3 className="text-base sm:text-[17px] font-bold text-maritime leading-snug">
                            <EditableText
                              value={cap.title}
                              label={`Hạng mục 0${idx + 1}.${cIdx + 1}`}
                              onSaveLocalized={(val) =>
                                updateServiceAt(idx, (prev) => {
                                  const capabilities = [...prev.capabilities];
                                  capabilities[cIdx] = { ...capabilities[cIdx], title: val };
                                  return { ...prev, capabilities };
                                })
                              }
                            />
                          </h3>
                          <p className="text-sm text-slateink leading-relaxed">
                            <EditableText
                              value={cap.desc}
                              label={`Chi tiết 0${idx + 1}.${cIdx + 1}`}
                              multiline
                              onSaveLocalized={(val) =>
                                updateServiceAt(idx, (prev) => {
                                  const capabilities = [...prev.capabilities];
                                  capabilities[cIdx] = { ...capabilities[cIdx], desc: val };
                                  return { ...prev, capabilities };
                                })
                              }
                            />
                          </p>
                        </div>
                      ))}
                    </div>

                    {isEditing && (
                      <div className="relative z-10">
                        <EditableAddButton
                          label="Thêm hạng mục năng lực"
                          onClick={() =>
                            updateServiceAt(idx, (prev) => ({
                              ...prev,
                              capabilities: [
                                ...prev.capabilities,
                                {
                                  title: { vi: "Hạng mục mới", en: "New Capability", zh: "新增专业能力" },
                                  desc: { vi: "Mô tả ngắn chi tiết nghiệp vụ.", en: "Operational detail.", zh: "说明细节。" },
                                },
                              ],
                            }))
                          }
                        />
                      </div>
                    )}

                    <div className="relative z-10 pt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/70">
                      <div className="space-y-2">
                        <ul className="space-y-1.5">
                          {svc.highlights.map((hl, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-maritime"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-cobalt shrink-0"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                              <span>
                                <EditableText
                                  value={hl}
                                  label={`Cam kết #${hIdx + 1}`}
                                  onSaveLocalized={(val) =>
                                    updateServiceAt(idx, (prev) => {
                                      const highlights = [...prev.highlights];
                                      highlights[hIdx] = val;
                                      return { ...prev, highlights };
                                    })
                                  }
                                />
                              </span>
                              {isEditing && svc.highlights.length > 1 && (
                                <EditableItemActions
                                  itemLabel={`cam kết #${hIdx + 1}`}
                                  index={hIdx}
                                  total={svc.highlights.length}
                                  onDelete={() =>
                                    updateServiceAt(idx, (prev) => ({
                                      ...prev,
                                      highlights: prev.highlights.filter((_, i) => i !== hIdx),
                                    }))
                                  }
                                />
                              )}
                            </li>
                          ))}
                        </ul>
                        {isEditing && (
                          <EditableAddButton
                            label="Thêm dòng cam kết"
                            onClick={() =>
                              updateServiceAt(idx, (prev) => ({
                                ...prev,
                                highlights: [
                                  ...prev.highlights,
                                  { vi: "Cam kết mới", en: "New highlight", zh: "新增保障承诺" },
                                ],
                              }))
                            }
                          />
                        )}
                      </div>

                      <Link
                        href={`/quote?service=${svc.quoteKey}`}
                        className="pressable group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shrink-0 transition-colors"
                      >
                        <span>
                          <EditableText
                            value={
                              svc.ctaLabel || {
                                vi: "Báo giá dịch vụ này",
                                en: "Quote this service",
                                zh: "获取此项报价",
                              }
                            }
                            label={`Nút báo giá dịch vụ 0${idx + 1}`}
                            onSaveLocalized={(val) =>
                              updateServiceAt(idx, (prev) => ({ ...prev, ctaLabel: val }))
                            }
                          />
                        </span>
                        <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. BOTTOM DIRECT DISPATCH CALLOUT */}
      <section className="bg-mineral py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-maritime text-white p-6 sm:p-10 rounded-2xl shadow-[0_24px_56px_-16px_rgba(11,31,58,0.32)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/15">
            <div className="space-y-3 max-w-2xl">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-sky-400"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-[1.2] lg:leading-[1.2] tracking-tight">
                <EditableText
                  value={sp.ctaHeading}
                  label="Tiêu đề khung kêu gọi báo giá"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      servicesPage: { ...prev.servicesPage, ctaHeading: val },
                    }))
                  }
                />
              </h2>
              <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-[62ch]">
                <EditableText
                  value={sp.ctaDesc}
                  label="Mô tả khung kêu gọi báo giá"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      servicesPage: { ...prev.servicesPage, ctaDesc: val },
                    }))
                  }
                />
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/quote"
                className="pressable px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold transition-colors"
              >
                <EditableText
                  value={sp.btnQuote}
                  label="Nút Gửi yêu cầu báo giá"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      servicesPage: { ...prev.servicesPage, btnQuote: val },
                    }))
                  }
                />
              </Link>
              <a
                href={`tel:${telHref}`}
                className="pressable inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-white text-sm font-semibold tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-300" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <EditableText
                    value={displayHotline}
                    label="Số Hotline điều vận"
                    plainText
                    syncHint="Số Hotline dùng chung — tự động đồng bộ toàn website & Hồ sơ PDF."
                    onSavePlain={(val) =>
                      updateBundle((prev) => applyGlobalConfigToBundle(prev, { hotline: val }))
                    }
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
