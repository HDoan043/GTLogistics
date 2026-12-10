"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileDown, Phone, Check, Video, ExternalLink } from "lucide-react";
import { useLanguage, formatDisplayDate } from "@/lib/i18n/context";
import {
  COMPANY_INFO,
  tLoc,
  localizeCategory,
  cleanTel,
  type EcosystemUnit,
} from "@/data/site-content";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import { CorridorSelector } from "@/components/home/CorridorSelector";
import { QuoteFormPanel } from "@/components/quote/QuoteFormPanel";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { buildDefaultVisualStudioBundle } from "@/modules/content/defaults";
import {
  applyGlobalConfigToBundle,
  syncServiceItemAcrossBundle,
} from "@/modules/content/sync";
import type { HeroMetricCard, HomeServiceBullet, VisualStudioBundle } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";

export interface SerializedPostSummary {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  titleZh?: string | null;
  excerpt: string;
  excerptEn?: string | null;
  excerptZh?: string | null;
  coverImage: string;
  category: string;
  publishedAt: string;
  authorName?: string | null;
}

export interface SerializedService {
  slug: string;
  title: string;
  titleEn?: string | null;
  titleZh?: string | null;
  shortDesc: string;
  shortDescEn?: string | null;
  shortDescZh?: string | null;
  bannerImage?: string | null;
}

interface HomeViewProps {
  bundle?: VisualStudioBundle;
  settings?: Record<string, string>;
  heroData?: any;
  statsData?: any[];
  whyUsData?: any;
  borderGatesData?: any;
  dbServices?: SerializedService[];
  latestPosts: SerializedPostSummary[];
}

export function HomeView({
  bundle,
  settings = {},
  dbServices = [],
  latestPosts,
}: HomeViewProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle: studioBundle, updateBundle, openStructuredEditor } = useVisualEdit();
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const activeBundle: VisualStudioBundle =
    (isEditing && studioBundle) || bundle || buildDefaultVisualStudioBundle(settings);

  const hero = activeBundle.homeHero;
  const hs = activeBundle.homeServices;
  const whyUs = activeBundle.homeWhyUs;
  const ecoUnits = activeBundle.ecosystemUnits;
  const homeNews = activeBundle.homeNews;
  const globalCfg = activeBundle.globalConfig;

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const startVideo = () => {
      vid.defaultMuted = true;
      vid.muted = true;
      vid.play().catch(() => {});
    };
    startVideo();
    vid.addEventListener("canplay", startVideo, { once: true });
    return () => {
      vid.removeEventListener("canplay", startVideo);
    };
  }, [hero.videoWebm, hero.videoMp4, hero.posterImage]);

  const displayHotline = globalCfg.hotline || settings.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const displayTaxCode = globalCfg.taxCode || settings.taxCode || COMPANY_INFO.taxCode;

  const pdfVersionSuffix = globalCfg.profileVersion ? `&v=${encodeURIComponent(globalCfg.profileVersion)}` : "";
  const pdfHref = `/api/company-profile/pdf?download=1&lang=${locale}${pdfVersionSuffix}`;
  const pdfDownloadName =
    locale === "zh"
      ? "GT物流企业能力手册.pdf"
      : locale === "en"
      ? "GT Logistics Company Profile.pdf"
      : "Hồ sơ năng lực Logistics GT.pdf";

  const handleEditHeroMedia = () => {
    openStructuredEditor({
      title: "Cập nhật Video & Ảnh bìa Hero Trang chủ",
      subtitle: "Đường dẫn video nền (.webm / .mp4) và ảnh poster hiển thị khi tải trang.",
      fields: [
        { key: "posterImage", label: "Ảnh bìa Poster Hero", type: "image" },
        { key: "videoWebm", label: "Link Video WebM (mặc định /videos/hero-logistics.webm)", type: "text" },
        { key: "videoMp4", label: "Link Video MP4 (mặc định /videos/hero-logistics.mp4)", type: "text" },
      ],
      initialValue: {
        posterImage: hero.posterImage,
        videoWebm: hero.videoWebm,
        videoMp4: hero.videoMp4,
      },
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          homeHero: {
            ...prev.homeHero,
            posterImage: val.posterImage,
            videoWebm: val.videoWebm,
            videoMp4: val.videoMp4,
          },
        })),
    });
  };

  const handleAddMetric = () => {
    const freshMetric: HeroMetricCard = {
      id: `metric-${Date.now()}`,
      value: { vi: "24/7", en: "24/7", zh: "24/7" },
      label: { vi: "Chỉ số vận hành mới", en: "New operational metric", zh: "新增核心运营指标" },
    };
    openStructuredEditor({
      title: "Thêm thẻ chỉ số Hero mới",
      fields: [
        { key: "value", label: "Giá trị nổi bật (VD: 50+, Cô Tô)", type: "localized" },
        { key: "label", label: "Mô tả ngắn bên dưới", type: "localized" },
      ],
      initialValue: freshMetric,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          homeHero: { ...prev.homeHero, metrics: [...prev.homeHero.metrics, val] },
        })),
    });
  };

  const handleAddHomeServiceBullet = () => {
    const freshBullet: HomeServiceBullet = {
      id: `home-svc-${Date.now()}`,
      slug: "",
      title: { vi: "Dịch vụ logistics mới", en: "New logistics service", zh: "新增物流服务" },
      desc: { vi: "Mô tả phạm vi triển khai thực tế", en: "Operational scope summary", zh: "现场实施与承运说明" },
      href: "/services",
    };
    openStructuredEditor({
      title: "Thêm dòng dịch vụ nổi bật (Trang chủ)",
      fields: [
        { key: "title", label: "Tên dịch vụ", type: "localized" },
        { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
        { key: "href", label: "Đường dẫn khi bấm (VD: /services)", type: "text" },
      ],
      initialValue: freshBullet,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          homeServices: {
            ...prev.homeServices,
            bullets: [...prev.homeServices.bullets, val],
          },
        })),
    });
  };

  const handleAddWhyUsPoint = () => {
    openStructuredEditor({
      title: "Thêm điểm mạnh đội xe & năng lực",
      fields: [
        { key: "title", label: "Tiêu đề điểm mạnh", type: "localized" },
        { key: "desc", label: "Mô tả chi tiết", type: "localizedTextarea" },
      ],
      initialValue: {
        id: `why-${Date.now()}`,
        title: { vi: "Chủ động tuyến vận tải mới", en: "New capability point", zh: "新增核心运力优势" },
        desc: { vi: "Cam kết tiến độ và chất lượng vận chuyển", en: "Committed schedule & integrity", zh: "稳定保障时效与安全" },
      },
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          homeWhyUs: {
            ...prev.homeWhyUs,
            items: [...prev.homeWhyUs.items, val],
          },
        })),
    });
  };

  const handleAddEcosystemUnit = () => {
    const freshEco: EcosystemUnit = {
      tag: { vi: "ĐƠN VỊ THÀNH VIÊN", en: "MEMBER UNIT", zh: "生态成员单位" },
      name: { vi: "ĐƠN VỊ VẬN TẢI MỚI", en: "NEW TRANSPORT UNIT", zh: "新增物流成员单位" },
      role: { vi: "Vai trò điều hành trong hệ sinh thái", en: "Ecosystem operational role", zh: "物流生态核心分工" },
      desc: { vi: "Mô tả năng lực phương tiện và phạm vi phụ trách.", en: "Asset scope and execution coverage.", zh: "说明自营运力及业务职责。" },
      metric: "100%",
      metricLabel: { vi: "Kiểm soát chất lượng", en: "Direct SLA control", zh: "全程自控质量" },
    };
    openStructuredEditor({
      title: "Thêm đơn vị vào Hệ sinh thái 3+ đơn vị",
      subtitle: "Thông tin Hệ sinh thái được dùng chung giữa Trang chủ, Giới thiệu và Hồ sơ năng lực PDF.",
      fields: [
        { key: "tag", label: "Nhãn phân loại", type: "localized" },
        { key: "metric", label: "Chỉ số nổi bật (VD: 50+, 24/7, 100%)", type: "text" },
        { key: "metricLabel", label: "Chú thích chỉ số (hiển thị trang Giới thiệu & PDF)", type: "localized" },
        { key: "name", label: "Tên đơn vị / công ty", type: "localized" },
        { key: "role", label: "Vai trò chuyên trách", type: "localized" },
        { key: "desc", label: "Mô tả chi tiết", type: "localizedTextarea" },
      ],
      initialValue: freshEco,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          ecosystemUnits: [...prev.ecosystemUnits, val],
        })),
    });
  };

  return (
    <div className="flex flex-col">
      {/* 1. HERO: Full-bleed Autoplay Video Stage under Overlay Transparent Navbar + Dual Ocean Wave */}
      <section className="relative overflow-hidden bg-[#061C3B] text-white">
        <div
          aria-hidden="true"
          className="hero-media-enter pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Image
            src={hero.posterImage || "/images/hero/hero-port-poster.webp"}
            alt=""
            fill
            priority
            fetchPriority="high"
            quality={65}
            sizes="100vw"
            unoptimized={(hero.posterImage || "").startsWith("/uploads/")}
            className="object-cover object-center scale-[1.02] saturate-[1.06] contrast-[1.04]"
          />
          <video
            key={`${hero.videoWebm}-${hero.videoMp4}-${hero.posterImage}`}
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={hero.posterImage || "/images/hero/hero-port-poster.webp"}
            className="relative z-[1] h-full w-full object-cover object-center scale-[1.02] saturate-[1.06] contrast-[1.04]"
          >
            <source src={hero.videoWebm || "/videos/hero-logistics.webm"} type="video/webm" />
            <source src={hero.videoMp4 || "/videos/hero-logistics.mp4"} type="video/mp4" />
          </video>
        </div>

        {/* Thin uniform translucent blue glaze preserving full video clarity */}
        <div aria-hidden="true" className="hero-scrim-overlay pointer-events-none absolute inset-0 z-[2]" />

        {isEditing && (
          <div className="absolute top-24 right-4 sm:right-8 z-30 flex flex-wrap items-center gap-2 pointer-events-auto">
            <EditableImageOverlay
              label="Đổi ảnh bìa Hero"
              currentUrl={hero.posterImage}
              onSelect={(url) =>
                updateBundle((prev) => ({
                  ...prev,
                  homeHero: { ...prev.homeHero, posterImage: url },
                }))
              }
              position="top-right"
            />
            <button
              type="button"
              onClick={handleEditHeroMedia}
              className="mt-10 sm:mt-0 sm:mr-36 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#061C3B]/90 hover:bg-[#D95B00] text-white text-[11px] font-semibold border border-amber-300/75 shadow-lg backdrop-blur-sm transition-colors"
            >
              <Video className="w-3.5 h-3.5 text-amber-300" strokeWidth={2} />
              <span>Cài đặt Video Hero</span>
            </button>
          </div>
        )}

        {/* Foreground Content Container with top clearance under overlay navbar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32 sm:pt-36 sm:pb-40 lg:pb-48 min-h-0 lg:min-h-[700px] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <p
                  translate="no"
                  className="hero-stagger-1 border-l-2 border-[#D95B00] pl-3 text-xs sm:text-sm font-medium text-sky-200/95 tracking-wide"
                >
                  <EditableText
                    value={hero.corridorLine}
                    label="Dòng cửa khẩu tuyến đầu Hero"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeHero: { ...prev.homeHero, corridorLine: val },
                      }))
                    }
                  />
                </p>

                <h1 className="hero-stagger-1 font-display text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-white leading-[1.12] sm:leading-[1.12] lg:leading-[1.12] tracking-tight drop-shadow-[0_2px_20px_rgba(6,19,38,0.72)]">
                  <EditableText
                    value={hero.headline}
                    label="Tiêu đề chính Hero Trang chủ"
                    multiline
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeHero: { ...prev.homeHero, headline: val },
                      }))
                    }
                  />
                </h1>

                <p className="hero-stagger-2 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[56ch] drop-shadow-[0_1px_12px_rgba(6,19,38,0.65)]">
                  <EditableText
                    value={hero.subHeadline}
                    label="Mô tả ngắn Hero Trang chủ"
                    multiline
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeHero: { ...prev.homeHero, subHeadline: val },
                      }))
                    }
                  />
                </p>
              </div>

              <div className="hero-stagger-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/quote"
                  className="pressable group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-lg shadow-amber-950/40 transition-colors"
                >
                  <span>
                    <EditableText
                      value={hero.btnQuote}
                      label="Nút báo giá Hero"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeHero: { ...prev.homeHero, btnQuote: val },
                        }))
                      }
                    />
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${telHref}`}
                  className="pressable inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 bg-[#07182f]/80 hover:bg-[#0d2647]/95 backdrop-blur-md text-white text-sm font-semibold shadow-lg shadow-slate-950/35 tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <EditableText
                      value={hero.btnCallPrefix}
                      label="Nhãn gọi điều vận"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeHero: { ...prev.homeHero, btnCallPrefix: val },
                        }))
                      }
                    />{" "}
                    <EditableText
                      value={displayHotline}
                      label="Hotline điều vận"
                      plainText
                      syncHint="Số Hotline dùng chung — tự động đồng bộ Header, Chân trang, Nút nổi, Báo giá, Liên hệ & PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { hotline: val }))
                      }
                    />
                  </span>
                </a>

                <a
                  href={pdfHref}
                  download={pdfDownloadName}
                  className="pressable inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold shadow-lg shadow-slate-950/25 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-sky-300 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <EditableText
                      value={hero.btnProfile}
                      label="Nhãn nút Hồ sơ năng lực PDF"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeHero: { ...prev.homeHero, btnProfile: val },
                        }))
                      }
                    />
                  </span>
                </a>
              </div>
            </div>

            {/* Right Staggered 3D Hero Capability Cards */}
            <div className="hero-stagger-4 lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {hero.metrics.map((m, i) => {
                  const staggerClass =
                    i % 4 === 0
                      ? "lg:-translate-y-2 border-white/20"
                      : i % 4 === 1
                      ? "lg:translate-y-2 border-amber-300/35"
                      : i % 4 === 2
                      ? "lg:-translate-y-1 border-white/20"
                      : "lg:translate-y-3 border-amber-300/35";
                  const valText = tLoc(m.value, locale);
                  return (
                    <div
                      key={m.id || i}
                      className={`relative rounded-xl bg-[#07182f]/80 hover:bg-[#0a2346]/90 backdrop-blur-md border p-4 sm:p-5 shadow-[0_22px_48px_-14px_rgba(4,12,26,0.72)] transition-all ${staggerClass}`}
                    >
                      {isEditing && (
                        <div className="flex justify-end mb-1.5">
                          <EditableItemActions
                            dark
                            itemLabel={`thẻ ${valText}`}
                            index={i}
                            total={hero.metrics.length}
                            onEdit={() =>
                              openStructuredEditor({
                                title: `Chỉnh sửa thẻ chỉ số Hero #${i + 1}`,
                                fields: [
                                  { key: "value", label: "Giá trị nổi bật", type: "localized" },
                                  { key: "label", label: "Chú thích bên dưới", type: "localized" },
                                ],
                                initialValue: m,
                                onSave: (updated) =>
                                  updateBundle((prev) => {
                                    const metrics = [...prev.homeHero.metrics];
                                    metrics[i] = updated;
                                    return { ...prev, homeHero: { ...prev.homeHero, metrics } };
                                  }),
                              })
                            }
                            onMoveUp={() =>
                              updateBundle((prev) => {
                                const metrics = [...prev.homeHero.metrics];
                                [metrics[i - 1], metrics[i]] = [metrics[i], metrics[i - 1]];
                                return { ...prev, homeHero: { ...prev.homeHero, metrics } };
                              })
                            }
                            onMoveDown={() =>
                              updateBundle((prev) => {
                                const metrics = [...prev.homeHero.metrics];
                                [metrics[i], metrics[i + 1]] = [metrics[i + 1], metrics[i]];
                                return { ...prev, homeHero: { ...prev.homeHero, metrics } };
                              })
                            }
                            onDelete={() =>
                              updateBundle((prev) => ({
                                ...prev,
                                homeHero: {
                                  ...prev.homeHero,
                                  metrics: prev.homeHero.metrics.filter((_, idx) => idx !== i),
                                },
                              }))
                            }
                          />
                        </div>
                      )}

                      <div
                        className={`font-display font-extrabold tracking-tight tabular-nums leading-snug ${
                          valText.length > 6
                            ? "text-lg sm:text-xl text-white"
                            : "text-2xl sm:text-3xl text-amber-300"
                        }`}
                      >
                        <EditableText
                          value={m.value}
                          label={`Chỉ số nổi bật thẻ #${i + 1}`}
                          onSaveLocalized={(val) =>
                            updateBundle((prev) => {
                              const metrics = [...prev.homeHero.metrics];
                              metrics[i] = { ...metrics[i], value: val };
                              return { ...prev, homeHero: { ...prev.homeHero, metrics } };
                            })
                          }
                        />
                      </div>
                      <div className="text-xs sm:text-[13px] text-slate-200/90 mt-1.5 leading-snug">
                        <EditableText
                          value={m.label}
                          label={`Chú thích thẻ #${i + 1}`}
                          onSaveLocalized={(val) =>
                            updateBundle((prev) => {
                              const metrics = [...prev.homeHero.metrics];
                              metrics[i] = { ...metrics[i], label: val };
                              return { ...prev, homeHero: { ...prev.homeHero, metrics } };
                            })
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {isEditing && (
                <div className="pt-2 flex justify-end">
                  <EditableAddButton dark label="Thêm thẻ chỉ số Hero" onClick={handleAddMetric} />
                </div>
              )}
            </div>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" />
      </section>

      {/* 2. CORE SERVICES: Clean Pure White Stage, Plain Uniform Bullet List + Static Multi-Layered 3D Photos Overlapping Hero Wave */}
      <section className="relative z-30 bg-paper pt-4 sm:pt-8 pb-20 sm:pb-28 overflow-x-clip">
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 lg:items-end">
            {/* Left Column: Oversized UPPERCASE Title + Restrained Uniform Bullet List Directly on White Canvas */}
            <div className="lg:col-span-6 space-y-6 lg:pb-1">
              <div className="space-y-4">
                <div
                  aria-hidden="true"
                  className="w-12 h-[3px] rounded-full bg-[#D95B00]"
                />
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold uppercase text-maritime leading-[1.12] sm:leading-[1.12] lg:leading-[1.12] tracking-tight">
                  <EditableText
                    value={hs.titleLead}
                    label="Tiêu đề Giải pháp Tiếp vận (phần 1)"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeServices: { ...prev.homeServices, titleLead: val },
                      }))
                    }
                  />{" "}
                  <span className="text-[#D95B00]">
                    <EditableText
                      value={hs.titleAccent}
                      label="Tiêu đề Giải pháp Tiếp vận (nhấn mạnh)"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeServices: { ...prev.homeServices, titleAccent: val },
                        }))
                      }
                    />
                  </span>
                </h2>
                <p className="text-slateink text-sm sm:text-base leading-relaxed max-w-[54ch]">
                  <EditableText
                    value={hs.description}
                    label="Mô tả Giải pháp tiếp vận trọn gói"
                    multiline
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeServices: { ...prev.homeServices, description: val },
                      }))
                    }
                  />
                </p>
              </div>

              {/* Uniform Checkmark Bullet List Linking Directly to Each Service */}
              <ul className="space-y-3 pt-1 text-sm sm:text-[15px] leading-relaxed">
                {hs.bullets.map((bul, idx) => {
                  const dbMatch = !isEditing && bul.slug
                    ? dbServices.find((d) => d.slug === bul.slug)
                    : null;
                  const displayTitle = dbMatch
                    ? {
                        vi: dbMatch.title || bul.title.vi,
                        en: dbMatch.titleEn || bul.title.en,
                        zh: dbMatch.titleZh || bul.title.zh,
                      }
                    : bul.title;
                  const displayDesc = dbMatch
                    ? {
                        vi: dbMatch.shortDesc || bul.desc.vi,
                        en: dbMatch.shortDescEn || bul.desc.en,
                        zh: dbMatch.shortDescZh || bul.desc.zh,
                      }
                    : bul.desc;

                  const content = (
                    <>
                      <Check
                        className="w-4 h-4 text-[#D95B00] shrink-0 mt-1 transition-transform group-hover:scale-110"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="flex-1">
                        <strong className="font-semibold text-maritime group-hover:text-[#B34A00] group-hover:underline underline-offset-4 transition-colors">
                          <EditableText
                            value={displayTitle}
                            label={`Tên dịch vụ #${idx + 1}`}
                            syncHint={
                              bul.slug
                                ? "Tên dịch vụ liên kết đồng bộ với Trang Dịch vụ & Menu Header/Footer."
                                : undefined
                            }
                            onSaveLocalized={(val) =>
                              updateBundle((prev) => {
                                const bullets = [...prev.homeServices.bullets];
                                bullets[idx] = { ...bullets[idx], title: val };
                                const next = {
                                  ...prev,
                                  homeServices: { ...prev.homeServices, bullets },
                                };
                                return bul.slug
                                  ? syncServiceItemAcrossBundle(next, "home", bul.slug)
                                  : next;
                              })
                            }
                          />
                          :
                        </strong>{" "}
                        <span className="text-slateink">
                          <EditableText
                            value={displayDesc}
                            label={`Mô tả ngắn dịch vụ #${idx + 1}`}
                            multiline
                            syncHint={
                              bul.slug
                                ? "Mô tả ngắn đồng bộ với Trang Dịch vụ & Dropdown."
                                : undefined
                            }
                            onSaveLocalized={(val) =>
                              updateBundle((prev) => {
                                const bullets = [...prev.homeServices.bullets];
                                bullets[idx] = { ...bullets[idx], desc: val };
                                const next = {
                                  ...prev,
                                  homeServices: { ...prev.homeServices, bullets },
                                };
                                return bul.slug
                                  ? syncServiceItemAcrossBundle(next, "home", bul.slug)
                                  : next;
                              })
                            }
                          />
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={bul.id || idx} className="flex items-start gap-2 justify-between">
                      {isEditing ? (
                        <div className="group flex items-start gap-2.5 flex-1">
                          {content}
                        </div>
                      ) : (
                        <Link
                          href={bul.href || "/services"}
                          className="group flex items-start gap-2.5 transition-colors flex-1"
                        >
                          {content}
                        </Link>
                      )}

                      {isEditing && (
                        <EditableItemActions
                          itemLabel={tLoc(bul.title, locale)}
                          index={idx}
                          total={hs.bullets.length}
                          onEdit={() =>
                            openStructuredEditor({
                              title: `Sửa dòng dịch vụ #${idx + 1}`,
                              fields: [
                                { key: "title", label: "Tên dịch vụ", type: "localized" },
                                { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
                                { key: "href", label: "Đường dẫn liên kết", type: "text" },
                              ],
                              initialValue: bul,
                              onSave: (val) =>
                                updateBundle((prev) => {
                                  const bullets = [...prev.homeServices.bullets];
                                  bullets[idx] = val;
                                  const next = {
                                    ...prev,
                                    homeServices: { ...prev.homeServices, bullets },
                                  };
                                  return bul.slug
                                    ? syncServiceItemAcrossBundle(next, "home", bul.slug)
                                    : next;
                                }),
                            })
                          }
                          onMoveUp={() =>
                            updateBundle((prev) => {
                              const bullets = [...prev.homeServices.bullets];
                              [bullets[idx - 1], bullets[idx]] = [bullets[idx], bullets[idx - 1]];
                              return { ...prev, homeServices: { ...prev.homeServices, bullets } };
                            })
                          }
                          onMoveDown={() =>
                            updateBundle((prev) => {
                              const bullets = [...prev.homeServices.bullets];
                              [bullets[idx], bullets[idx + 1]] = [bullets[idx + 1], bullets[idx]];
                              return { ...prev, homeServices: { ...prev.homeServices, bullets } };
                            })
                          }
                          onDelete={() =>
                            updateBundle((prev) => ({
                              ...prev,
                              homeServices: {
                                ...prev.homeServices,
                                bullets: prev.homeServices.bullets.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                        />
                      )}
                    </li>
                  );
                })}
              </ul>

              {isEditing && (
                <EditableAddButton
                  label="Thêm dịch vụ nổi bật"
                  onClick={handleAddHomeServiceBullet}
                />
              )}

              {/* Bottom CTA Row Flush with Illustration Bottom */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="pressable group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-md shadow-amber-950/15 transition-colors"
                >
                  <span>
                    <EditableText
                      value={hs.btnDetail}
                      label="Nút xem chi tiết dịch vụ"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeServices: { ...prev.homeServices, btnDetail: val },
                        }))
                      }
                    />
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-maritime hover:text-[#B34A00] transition-colors"
                >
                  <span>
                    <EditableText
                      value={hs.btnQuote}
                      label="Nút nhận báo giá khối dịch vụ"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeServices: { ...prev.homeServices, btnQuote: val },
                        }))
                      }
                    />
                  </span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Static Multi-Layered 3D Showcase Overlapping Hero Wave */}
            <div className="lg:col-span-6 relative z-30 -mt-10 sm:-mt-16 lg:-mt-28">
              <div className="relative pl-4 sm:pl-10 pr-1 pb-0">
                {/* Layer 0: Subtle Blueprint Architectural Backdrop */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-16 -right-2 left-14 bottom-4 rounded-2xl bg-blueprint-dots border border-slate-200/80 bg-[#F8FAFC]/60"
                />

                {/* Layer 1: Static SITRAK Heavy Cross-Border Fleet Frame Rising Across Hero Wave */}
                <div className="relative z-10 w-[72%] sm:w-[70%] ml-3 sm:ml-6 aspect-[4/3] rounded-2xl overflow-hidden border-[5px] border-white shadow-[0_28px_68px_-14px_rgba(6,19,38,0.40)] bg-maritime -rotate-2 -mb-6 sm:-mb-8">
                  <Image
                    src={hs.imageTop}
                    alt="Đội xe đầu kéo container chính chủ GT Logistics vận hành tuyến biên mậu"
                    fill
                    loading="lazy"
                    unoptimized={hs.imageTop.startsWith("/uploads/")}
                    className="object-cover object-[50%_55%]"
                    sizes="(max-width: 1024px) 72vw, 35vw"
                  />
                  <EditableImageOverlay
                    label="Đổi ảnh trên"
                    currentUrl={hs.imageTop}
                    compact
                    onSelect={(url) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeServices: { ...prev.homeServices, imageTop: url },
                      }))
                    }
                  />
                </div>

                {/* Layer 2: Primary Foreground 4:3 Border Customs & Transfer Showcase */}
                <div className="relative z-20 ml-auto w-[92%] sm:w-[90%] rounded-2xl overflow-hidden border-[6px] border-white shadow-[0_32px_80px_-16px_rgba(6,19,38,0.42)] bg-slate-200 rotate-[1.2deg]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={hs.imageMain}
                      alt="Hoạt động sang tải container và thông quan chính ngạch tại cửa khẩu Việt – Trung"
                      fill
                      loading="lazy"
                      unoptimized={hs.imageMain.startsWith("/uploads/")}
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 92vw, 45vw"
                    />
                    <EditableImageOverlay
                      label="Đổi ảnh chính"
                      currentUrl={hs.imageMain}
                      onSelect={(url) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeServices: { ...prev.homeServices, imageMain: url },
                        }))
                      }
                    />
                  </div>
                </div>

                {/* Layer 3: Asymmetric Protruding 1:1 Lower-Left Cô Tô Island Shipping Frame */}
                <div className="hidden sm:block absolute bottom-0 left-0 w-36 md:w-44 aspect-square rounded-2xl overflow-hidden border-[6px] border-white shadow-[0_24px_60px_rgba(6,19,38,0.34)] bg-maritime z-30 -rotate-2">
                  <Image
                    src={hs.imageCorner}
                    alt="Vận tải tàu biển và sà lan tuyến Cô Tô"
                    fill
                    loading="lazy"
                    unoptimized={hs.imageCorner.startsWith("/uploads/")}
                    className="object-cover object-center"
                    sizes="176px"
                  />
                  <EditableImageOverlay
                    label="Đổi ảnh góc"
                    currentUrl={hs.imageCorner}
                    compact
                    onSelect={(url) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeServices: { ...prev.homeServices, imageCorner: url },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BORDER GATE CORRIDOR SELECTOR */}
      <CorridorSelector borderGatesCms={activeBundle.borderGates} />

      {/* 4. MARITIME NAVY FLEET & ECOSYSTEM BAND */}
      <section className="relative z-20 -mt-12 sm:-mt-16 -mb-12 sm:-mb-16 pt-32 sm:pt-40 pb-36 sm:pb-44 text-white overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#061833]"
        >
          <Image
            src={whyUs.bgImage}
            alt=""
            fill
            loading="lazy"
            unoptimized={whyUs.bgImage.startsWith("/uploads/")}
            className="object-cover object-center opacity-35 scale-[1.03]"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(150deg, rgba(6,22,48,0.82) 0%, rgba(10,34,68,0.68) 48%, rgba(0,68,124,0.72) 100%)",
            }}
          />

          <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" edge="top" />
          <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" edge="bottom" />
        </div>

        {isEditing && (
          <div className="absolute top-14 right-4 sm:right-8 z-30">
            <EditableImageOverlay
              label="Đổi ảnh nền đội xe 50 xe"
              currentUrl={whyUs.bgImage}
              onSelect={(url) =>
                updateBundle((prev) => ({
                  ...prev,
                  homeWhyUs: { ...prev.homeWhyUs, bgImage: url },
                }))
              }
            />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Title + Connected Vertical Pipeline */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <div aria-hidden="true" className="w-12 h-[3px] rounded-full bg-[#D95B00]" />
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold uppercase text-white leading-[1.12] sm:leading-[1.12] lg:leading-[1.12] tracking-tight drop-shadow-[0_2px_12px_rgba(4,12,26,0.75)]">
                  <EditableText
                    value={whyUs.titleLead}
                    label="Tiêu đề Chủ động đội xe (dòng 1)"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeWhyUs: { ...prev.homeWhyUs, titleLead: val },
                      }))
                    }
                  />{" "}
                  <span className="text-amber-400">
                    <EditableText
                      value={whyUs.titleAccent}
                      label="Tiêu đề Chủ động đội xe (nhấn mạnh)"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({
                          ...prev,
                          homeWhyUs: { ...prev.homeWhyUs, titleAccent: val },
                        }))
                      }
                    />
                  </span>
                </h2>
                <p className="text-slate-100/95 text-sm sm:text-base leading-relaxed max-w-2xl drop-shadow-[0_1px_8px_rgba(4,12,26,0.65)]">
                  <EditableText
                    value={whyUs.description}
                    label="Mô tả chung khối đội xe 50 xe"
                    multiline
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeWhyUs: { ...prev.homeWhyUs, description: val },
                      }))
                    }
                  />
                </p>
              </div>

              {/* Connected Vertical Pipeline */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[17px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#D95B00] via-sky-300/80 to-[#D95B00]/50"
                />
                <ol className="relative pl-12 space-y-7 pt-1">
                  {whyUs.items.map((pt, idx) => (
                  <li key={pt.id || idx} className="relative group">
                    <span className="absolute -left-12 top-0.5 w-9 h-9 rounded-full bg-[#D95B00] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(217,91,0,0.45)] ring-4 ring-[#061833]/85">
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 flex-1">
                        <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug drop-shadow-[0_1px_10px_rgba(4,12,26,0.85)]">
                          <EditableText
                            value={pt.title}
                            label={`Điểm mạnh đội xe #${idx + 1}`}
                            onSaveLocalized={(val) =>
                              updateBundle((prev) => {
                                const items = [...prev.homeWhyUs.items];
                                items[idx] = { ...items[idx], title: val };
                                return { ...prev, homeWhyUs: { ...prev.homeWhyUs, items } };
                              })
                            }
                          />
                        </h3>
                        <p className="text-sm text-slate-100/90 leading-relaxed drop-shadow-[0_1px_8px_rgba(4,12,26,0.75)]">
                          <EditableText
                            value={pt.desc}
                            label={`Chi tiết điểm mạnh #${idx + 1}`}
                            multiline
                            onSaveLocalized={(val) =>
                              updateBundle((prev) => {
                                const items = [...prev.homeWhyUs.items];
                                items[idx] = { ...items[idx], desc: val };
                                return { ...prev, homeWhyUs: { ...prev.homeWhyUs, items } };
                              })
                            }
                          />
                        </p>
                      </div>

                      {isEditing && (
                        <EditableItemActions
                          dark
                          itemLabel={tLoc(pt.title, locale)}
                          index={idx}
                          total={whyUs.items.length}
                          onMoveUp={() =>
                            updateBundle((prev) => {
                              const items = [...prev.homeWhyUs.items];
                              [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
                              return { ...prev, homeWhyUs: { ...prev.homeWhyUs, items } };
                            })
                          }
                          onMoveDown={() =>
                            updateBundle((prev) => {
                              const items = [...prev.homeWhyUs.items];
                              [items[idx], items[idx + 1]] = [items[idx + 1], items[idx]];
                              return { ...prev, homeWhyUs: { ...prev.homeWhyUs, items } };
                            })
                          }
                          onDelete={() =>
                            updateBundle((prev) => ({
                              ...prev,
                              homeWhyUs: {
                                ...prev.homeWhyUs,
                                items: prev.homeWhyUs.items.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                        />
                      )}
                    </div>
                  </li>
                ))}
                </ol>
              </div>

              {isEditing && (
                <div className="pl-12">
                  <EditableAddButton
                    dark
                    label="Thêm điểm mạnh đội xe"
                    onClick={handleAddWhyUsPoint}
                  />
                </div>
              )}
            </div>

            {/* Right Column: Vertical Stack of Darker Translucent Company Cards (Shared Ecosystem) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {ecoUnits.map((unit, idx) => (
                <div
                  key={`${unit.name.vi}-${idx}`}
                  className="rounded-2xl bg-[#020A17]/88 hover:bg-[#041229]/95 backdrop-blur-md border border-white/20 p-5 sm:p-6 space-y-2.5 transition-colors shadow-[0_24px_56px_-12px_rgba(2,8,20,0.72)]"
                >
                  {isEditing && (
                    <div className="flex justify-end">
                      <EditableItemActions
                        dark
                        itemLabel={tLoc(unit.name, locale)}
                        index={idx}
                        total={ecoUnits.length}
                        onEdit={() =>
                          openStructuredEditor({
                            title: `Chỉnh sửa đơn vị: ${tLoc(unit.name, locale)}`,
                            subtitle: "Dữ liệu này đồng bộ chung giữa Trang chủ, Giới thiệu và Hồ sơ năng lực PDF.",
                            fields: [
                              { key: "tag", label: "Nhãn phân loại", type: "localized" },
                              { key: "metric", label: "Chỉ số (VD: 50+, 24/7)", type: "text" },
                              { key: "metricLabel", label: "Chú thích chỉ số", type: "localized" },
                              { key: "name", label: "Tên công ty / đơn vị", type: "localized" },
                              { key: "role", label: "Vai trò", type: "localized" },
                              { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
                            ],
                            initialValue: unit,
                            onSave: (val) =>
                              updateBundle((prev) => {
                                const nextEco = [...prev.ecosystemUnits];
                                nextEco[idx] = val;
                                return { ...prev, ecosystemUnits: nextEco };
                              }),
                          })
                        }
                        onMoveUp={() =>
                          updateBundle((prev) => {
                            const nextEco = [...prev.ecosystemUnits];
                            [nextEco[idx - 1], nextEco[idx]] = [nextEco[idx], nextEco[idx - 1]];
                            return { ...prev, ecosystemUnits: nextEco };
                          })
                        }
                        onMoveDown={() =>
                          updateBundle((prev) => {
                            const nextEco = [...prev.ecosystemUnits];
                            [nextEco[idx], nextEco[idx + 1]] = [nextEco[idx + 1], nextEco[idx]];
                            return { ...prev, ecosystemUnits: nextEco };
                          })
                        }
                        onDelete={() =>
                          updateBundle((prev) => ({
                            ...prev,
                            ecosystemUnits: prev.ecosystemUnits.filter((_, i) => i !== idx),
                          }))
                        }
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/15">
                    <span className="text-xs font-semibold text-amber-300">
                      <EditableText
                        value={unit.tag}
                        label={`Nhãn đơn vị #${idx + 1}`}
                        syncHint="Đồng bộ với trang Giới thiệu & Hồ sơ PDF."
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const nextEco = [...prev.ecosystemUnits];
                            nextEco[idx] = { ...nextEco[idx], tag: val };
                            return { ...prev, ecosystemUnits: nextEco };
                          })
                        }
                      />
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                      <EditableText
                        value={unit.metric}
                        label={`Chỉ số (${tLoc(unit.name, locale)})`}
                        plainText
                        syncHint="Đồng bộ với trang Giới thiệu & Hồ sơ PDF."
                        onSavePlain={(val) =>
                          updateBundle((prev) => {
                            const nextEco = [...prev.ecosystemUnits];
                            nextEco[idx] = { ...nextEco[idx], metric: val };
                            return { ...prev, ecosystemUnits: nextEco };
                          })
                        }
                      />
                    </span>
                  </div>
                  <div>
                    <h3 translate="no" className="text-base sm:text-lg font-bold text-white">
                      <EditableText
                        value={unit.name}
                        label={`Tên đơn vị #${idx + 1}`}
                        syncHint="Đồng bộ với trang Giới thiệu & Hồ sơ PDF."
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const nextEco = [...prev.ecosystemUnits];
                            nextEco[idx] = { ...nextEco[idx], name: val };
                            return { ...prev, ecosystemUnits: nextEco };
                          })
                        }
                      />
                    </h3>
                    <p className="text-xs text-sky-300 font-semibold mt-0.5">
                      <EditableText
                        value={unit.role}
                        label={`Vai trò (${tLoc(unit.name, locale)})`}
                        syncHint="Đồng bộ với trang Giới thiệu & Hồ sơ PDF."
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const nextEco = [...prev.ecosystemUnits];
                            nextEco[idx] = { ...nextEco[idx], role: val };
                            return { ...prev, ecosystemUnits: nextEco };
                          })
                        }
                      />
                    </p>
                  </div>
                  <p className="text-sm text-slate-200/95 leading-relaxed">
                    <EditableText
                      value={unit.desc}
                      label={`Mô tả (${tLoc(unit.name, locale)})`}
                      multiline
                      syncHint="Đồng bộ với trang Giới thiệu & Hồ sơ PDF."
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => {
                          const nextEco = [...prev.ecosystemUnits];
                          nextEco[idx] = { ...nextEco[idx], desc: val };
                          return { ...prev, ecosystemUnits: nextEco };
                        })
                      }
                    />
                  </p>
                </div>
              ))}

              {isEditing && (
                <div className="pt-1 flex justify-end">
                  <EditableAddButton
                    dark
                    label="Thêm đơn vị vào hệ sinh thái"
                    onClick={handleAddEcosystemUnit}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. LATEST OPERATIONAL UPDATES */}
      <section className="relative bg-paper pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-x-clip">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div className="space-y-4">
              <div aria-hidden="true" className="w-12 h-[3px] rounded-full bg-[#D95B00]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold uppercase text-maritime leading-[1.12] sm:leading-[1.12] lg:leading-[1.12] tracking-tight">
                <EditableText
                  value={homeNews.titleLead}
                  label="Tiêu đề Tin tức Trang chủ (phần 1)"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      homeNews: { ...prev.homeNews, titleLead: val },
                    }))
                  }
                />{" "}
                <span className="text-[#D95B00]">
                  <EditableText
                    value={homeNews.titleAccent}
                    label="Tiêu đề Tin tức Trang chủ (nhấn mạnh)"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeNews: { ...prev.homeNews, titleAccent: val },
                      }))
                    }
                  />
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {isEditing && (
                <Link
                  href="/admin/posts"
                  data-studio-allow-nav="true"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 text-[#B34A00] hover:bg-[#D95B00] hover:text-white text-xs font-bold transition-colors"
                >
                  <span>Thêm / Sửa bài viết</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              )}

              <Link
                href="/news"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-gantry transition-colors"
              >
                <span>
                  <EditableText
                    value={homeNews.btnAll}
                    label="Nhãn xem toàn bộ bài viết"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({
                        ...prev,
                        homeNews: { ...prev.homeNews, btnAll: val },
                      }))
                    }
                  />
                </span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-8">
            {latestPosts.map((post) => {
              const title =
                locale === "zh"
                  ? post.titleZh || post.title
                  : locale === "en"
                  ? post.titleEn || post.title
                  : post.title;
              const excerpt =
                locale === "zh"
                  ? post.excerptZh || post.excerpt
                  : locale === "en"
                  ? post.excerptEn || post.excerpt
                  : post.excerpt;

              return (
                <Link
                  key={post.slug}
                  href={`/news/${post.slug}`}
                  className="surface-3d-card pressable-card group rounded-2xl bg-paper border border-slate-200/85 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-slate-200 overflow-hidden">
                      <SafeMediaImage
                        src={post.coverImage}
                        alt={title}
                        fill
                        loading="lazy"
                        className="object-cover object-center hover-media-zoom"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5 sm:p-6 space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-slateink">
                        <span className="font-semibold text-cobalt">
                          {localizeCategory(post.category, locale)}
                        </span>
                        <time dateTime={post.publishedAt} className="tabular-nums">
                          {formatDisplayDate(post.publishedAt, locale)}
                        </time>
                      </div>
                      <h3 className="text-base sm:text-[17px] font-bold text-maritime group-hover:text-cobalt transition-colors leading-snug line-clamp-2">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slateink line-clamp-2 leading-relaxed">
                        {excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 text-xs font-semibold text-[#D95B00] inline-flex items-center justify-between">
                    <span>
                      <EditableText
                        value={homeNews.readMoreLabel}
                        label="Nhãn Đọc chi tiết bài viết"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            homeNews: { ...prev.homeNews, readMoreLabel: val },
                          }))
                        }
                      />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. QUOTE DISPATCH SECTION */}
      <section className="relative bg-mineral py-16 sm:py-24 overflow-x-clip">
        <SilkRibbonBackdrop />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteFormPanel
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
