"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, Building2, CheckCircle2, FileDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { RevealFigure } from "@/components/motion/RevealFigure";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import {
  COMPANY_INFO,
  tLoc,
  cleanTel,
  localizePartnerCategory,
  type EcosystemUnit,
} from "@/data/site-content";
import { buildDefaultVisualStudioBundle } from "@/modules/content/defaults";
import { applyGlobalConfigToBundle } from "@/modules/content/sync";
import type {
  AboutPartnerItem,
  AboutPillarItem,
  LocalizedText,
  VisualStudioBundle,
} from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";

interface AboutViewProps {
  bundle?: VisualStudioBundle;
  settings?: Record<string, string>;
  aboutData?: any;
}

export function AboutView({ bundle, settings = {} }: AboutViewProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle: studioBundle, updateBundle, openStructuredEditor } = useVisualEdit();

  const activeBundle: VisualStudioBundle =
    (isEditing && studioBundle) || bundle || buildDefaultVisualStudioBundle(settings);

  const ab = activeBundle.about;
  const g = activeBundle.globalConfig;
  const ecoUnits = activeBundle.ecosystemUnits;

  const displayHotline = g.hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);
  const hqLoc: LocalizedText = {
    vi: g.headquarters || COMPANY_INFO.headquarters.vi,
    en: g.headquartersEn || COMPANY_INFO.headquarters.en,
    zh: g.headquartersZh || COMPANY_INFO.headquarters.zh,
  };

  const pdfVersionSuffix = g.profileVersion ? `&v=${encodeURIComponent(g.profileVersion)}` : "";
  const pdfHref = `/api/company-profile/pdf?download=1&lang=${locale}${pdfVersionSuffix}`;
  const pdfDownloadName =
    locale === "zh"
      ? "GT物流企业能力手册.pdf"
      : locale === "en"
      ? "GT Logistics Company Profile.pdf"
      : "Hồ sơ năng lực Logistics GT.pdf";

  const heritageBasePos = ab.heritageMainImage.includes("gala_team_leadership")
    ? "object-[50%_25%]"
    : "object-center";

  const handleAddParagraph = () => {
    openStructuredEditor({
      title: "Thêm đoạn giới thiệu mới",
      fields: [{ key: "text", label: "Nội dung đoạn văn", type: "localizedTextarea" }],
      initialValue: {
        text: {
          vi: "Bổ sung thông tin năng lực triển khai thực tế của GT Logistics.",
          en: "Additional company capability statement.",
          zh: "补充企业实操与物流能力说明。",
        },
      },
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          about: {
            ...prev.about,
            introParagraphs: [...prev.about.introParagraphs, val.text],
          },
        })),
    });
  };

  const handleAddEcosystemUnit = () => {
    const freshEco: EcosystemUnit = {
      tag: { vi: "ĐƠN VỊ THÀNH VIÊN", en: "MEMBER UNIT", zh: "生态成员单位" },
      name: { vi: "ĐƠN VỊ VẬN TẢI MỚI", en: "NEW TRANSPORT UNIT", zh: "新增物流成员单位" },
      role: { vi: "Vai trò chuyên trách", en: "Operational role", zh: "运营分工" },
      desc: { vi: "Mô tả chi tiết năng lực phương tiện và phạm vi vận hành.", en: "Operational details.", zh: "运力与业务说明。" },
      metric: "100%",
      metricLabel: { vi: "Cam kết dịch vụ", en: "Service SLA", zh: "服务标准" },
    };
    openStructuredEditor({
      title: "Thêm đơn vị vào Hệ sinh thái",
      subtitle: "Thông tin Hệ sinh thái được dùng chung trên Trang chủ, Trang Giới thiệu và Hồ sơ PDF.",
      fields: [
        { key: "tag", label: "Nhãn phân loại", type: "localized" },
        { key: "metric", label: "Chỉ số (VD: 50+, 24/7)", type: "text" },
        { key: "metricLabel", label: "Chú thích chỉ số", type: "localized" },
        { key: "name", label: "Tên công ty / đơn vị", type: "localized" },
        { key: "role", label: "Vai trò", type: "localized" },
        { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
      ],
      initialValue: freshEco,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          ecosystemUnits: [...prev.ecosystemUnits, val],
        })),
    });
  };

  const handleAddPillar = () => {
    const freshPillar: AboutPillarItem = {
      id: `pillar-${Date.now()}`,
      title: { vi: "Cột năng lực mới", en: "New Operational Pillar", zh: "新增能力维度" },
      bullets: [
        {
          vi: "Mô tả năng lực thực địa trọng tâm của doanh nghiệp.",
          en: "Core field capability description.",
          zh: "核心现场运作指标说明。",
        },
      ],
    };
    openStructuredEditor({
      title: "Thêm cột Năng lực triển khai thực địa",
      fields: [{ key: "title", label: "Tiêu đề cột", type: "localized" }],
      initialValue: freshPillar,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          about: { ...prev.about, pillars: [...prev.about.pillars, val] },
        })),
    });
  };

  const handleAddPartner = () => {
    const freshPartner: AboutPartnerItem = {
      id: `partner-${Date.now()}`,
      name: "Đối tác mới",
      category: "Sản xuất công nghiệp",
      logo: "/images/partners/goertek.png",
    };
    openStructuredEditor({
      title: "Thêm Đối tác / Khách hàng tiêu biểu",
      fields: [
        { key: "name", label: "Tên doanh nghiệp / tập đoàn", type: "text" },
        { key: "category", label: "Lĩnh vực hợp tác", type: "text" },
        { key: "logo", label: "Logo đối tác", type: "image" },
      ],
      initialValue: freshPartner,
      onSave: (val) =>
        updateBundle((prev) => ({
          ...prev,
          about: { ...prev.about, partners: [...prev.about.partners, val] },
        })),
    });
  };

  return (
    <div className="flex flex-col">
      {/* 1. HERO BAND (Extends smoothly beneath fixed overlay Navbar + Twin Ocean Wave) */}
      <section className="relative bg-[#061C3B] text-white pt-28 pb-32 sm:pt-36 sm:pb-40 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,91,158,0.34),_transparent_64%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
                <Link href="/" className="hover:text-white transition-colors">
                  {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
                </Link>
                <span>/</span>
                <span className="text-amber-300 font-semibold">
                  <EditableText
                    value={ab.breadcrumb}
                    label="Breadcrumb trang Giới thiệu"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({ ...prev, about: { ...prev.about, breadcrumb: val } }))
                    }
                  />
                </span>
              </nav>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
                <EditableText
                  value={ab.heroTitle}
                  label="Tiêu đề chính Hero Giới thiệu"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({ ...prev, about: { ...prev.about, heroTitle: val } }))
                  }
                />
              </h1>

              <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-[62ch]">
                <EditableText
                  value={ab.heroSubtitle}
                  label="Mô tả Hero Giới thiệu"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, heroSubtitle: val },
                    }))
                  }
                />
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/quote"
                  className="pressable group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] text-white text-sm font-semibold shadow-lg shadow-amber-950/35 transition-colors"
                >
                  <span>
                    <EditableText
                      value={ab.btnQuote}
                      label="Nút báo giá Giới thiệu"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({ ...prev, about: { ...prev.about, btnQuote: val } }))
                      }
                    />
                  </span>
                  <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${telHref}`}
                  className="pressable inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-300" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <EditableText
                      value={displayHotline}
                      label="Số Hotline điều vận"
                      plainText
                      syncHint="Số Hotline dùng chung toàn website & Hồ sơ PDF."
                      onSavePlain={(val) =>
                        updateBundle((prev) => applyGlobalConfigToBundle(prev, { hotline: val }))
                      }
                    />
                  </span>
                </a>
                <a
                  href={pdfHref}
                  download={pdfDownloadName}
                  className="pressable inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-sky-300/35 bg-cobalt/25 hover:bg-cobalt/45 text-white text-sm font-semibold transition-colors"
                >
                  <FileDown className="w-4 h-4 text-sky-300" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {locale === "zh"
                      ? "下载企业能力手册 (PDF)"
                      : locale === "en"
                      ? "Logistics GT Profile (PDF)"
                      : "Hồ sơ năng lực Logistics GT"}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative lg:py-2">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -top-3 -right-3 left-8 bottom-3 rounded-2xl bg-blueprint-dots-dark border border-white/15 bg-white/[0.03]"
              />
              <div className="relative z-10 frame-3d-tilt-right bg-slate-900 border-[4px] border-white/85 rounded-2xl overflow-hidden shadow-[0_28px_64px_-16px_rgba(3,10,22,0.75)]">
                <div className="relative aspect-[16/10] w-full">
                  <SafeMediaImage
                    src={ab.heroImage}
                    alt="Không gian văn phòng điều hành Công ty TNHH Logistics GT tại Móng Cái"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <EditableImageOverlay
                    label="Đổi ảnh văn phòng Hero"
                    currentUrl={ab.heroImage}
                    onSelect={(url) =>
                      updateBundle((prev) => ({
                        ...prev,
                        about: { ...prev.about, heroImage: url },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" />
      </section>

      {/* 2. VỀ CÔNG TY TNHH LOGISTICS GT */}
      <section className="relative bg-paper py-16 sm:py-24 overflow-x-clip">
        <SilkRibbonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 lg:order-1">
              <RevealFigure>
                <div className="relative pb-6 pr-6 sm:pb-8 sm:pr-8">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-mineral shadow-[0_22px_52px_-16px_rgba(11,31,58,0.18)]">
                    <Image
                      src={ab.heritageMainImage}
                      alt="Đội ngũ Logistics GT"
                      fill
                      loading="lazy"
                      unoptimized={ab.heritageMainImage.startsWith("/uploads/")}
                      className={`object-cover ${heritageBasePos}`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <EditableImageOverlay
                      label="Đổi ảnh giới thiệu chính"
                      currentUrl={ab.heritageMainImage}
                      onSelect={(url) =>
                        updateBundle((prev) => ({
                          ...prev,
                          about: { ...prev.about, heritageMainImage: url },
                        }))
                      }
                    />
                  </div>

                  <div className="relative sm:absolute sm:-bottom-6 sm:-right-6 mt-4 sm:mt-0 w-40 sm:w-48 lg:w-52 aspect-square rounded-2xl border-[6px] border-white shadow-[0_24px_60px_rgba(6,19,38,0.24)] overflow-hidden bg-maritime z-10 ml-auto">
                    <Image
                      src={ab.heritageInsetImage}
                      alt="Đội ngũ chuyên viên kiểm tra hồ sơ chứng từ xuất nhập khẩu"
                      fill
                      loading="lazy"
                      unoptimized={ab.heritageInsetImage.startsWith("/uploads/")}
                      className="object-cover object-[50%_40%]"
                      sizes="208px"
                    />
                    <EditableImageOverlay
                      label="Ảnh nhỏ"
                      compact
                      currentUrl={ab.heritageInsetImage}
                      onSelect={(url) =>
                        updateBundle((prev) => ({
                          ...prev,
                          about: { ...prev.about, heritageInsetImage: url },
                        }))
                      }
                    />
                  </div>
                </div>
              </RevealFigure>
            </div>

            <div className="lg:col-span-6 lg:order-2 space-y-5">
              <div className="space-y-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
                />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                  <EditableText
                    value={ab.introHeading}
                    label="Tiêu đề Về Công ty"
                    onSaveLocalized={(val) =>
                      updateBundle((prev) => ({ ...prev, about: { ...prev.about, introHeading: val } }))
                    }
                  />
                </h2>
              </div>

              {ab.introParagraphs.map((para, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2 justify-between">
                  <p className="text-slateink text-base leading-relaxed flex-1">
                    <EditableText
                      value={para}
                      label={`Đoạn giới thiệu #${pIdx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => {
                          const introParagraphs = [...prev.about.introParagraphs];
                          introParagraphs[pIdx] = val;
                          return { ...prev, about: { ...prev.about, introParagraphs } };
                        })
                      }
                    />
                  </p>
                  {isEditing && (
                    <EditableItemActions
                      itemLabel={`đoạn #${pIdx + 1}`}
                      index={pIdx}
                      total={ab.introParagraphs.length}
                      onMoveUp={() =>
                        updateBundle((prev) => {
                          const arr = [...prev.about.introParagraphs];
                          [arr[pIdx - 1], arr[pIdx]] = [arr[pIdx], arr[pIdx - 1]];
                          return { ...prev, about: { ...prev.about, introParagraphs: arr } };
                        })
                      }
                      onMoveDown={() =>
                        updateBundle((prev) => {
                          const arr = [...prev.about.introParagraphs];
                          [arr[pIdx], arr[pIdx + 1]] = [arr[pIdx + 1], arr[pIdx]];
                          return { ...prev, about: { ...prev.about, introParagraphs: arr } };
                        })
                      }
                      onDelete={() =>
                        updateBundle((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            introParagraphs: prev.about.introParagraphs.filter((_, i) => i !== pIdx),
                          },
                        }))
                      }
                    />
                  )}
                </div>
              ))}

              {isEditing && (
                <EditableAddButton label="Thêm đoạn giới thiệu" onClick={handleAddParagraph} />
              )}

              <div className="surface-3d-card rounded-2xl bg-mineral/80 border border-slate-200/85 p-5 flex items-start gap-3.5 text-sm text-maritime">
                <span className="w-10 h-10 rounded-xl bg-paper border border-slate-200 flex items-center justify-center shrink-0 text-cobalt">
                  <Building2 className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <div className="font-bold">
                    <EditableText
                      value={ab.hqLabel}
                      label="Nhãn Trụ sở chính"
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({ ...prev, about: { ...prev.about, hqLabel: val } }))
                      }
                    />
                  </div>
                  <div className="text-slateink mt-0.5 leading-relaxed">
                    <EditableText
                      value={hqLoc}
                      label="Địa chỉ Trụ sở chính"
                      multiline
                      syncHint="Địa chỉ Trụ sở chính tự động đồng bộ sang Chân trang Footer, Trang Liên hệ, Cấu hình & Hồ sơ PDF."
                      onSaveLocalized={(val) =>
                        updateBundle((prev) =>
                          applyGlobalConfigToBundle(prev, {
                            headquarters: val.vi,
                            headquartersEn: val.en,
                            headquartersZh: val.zh,
                          })
                        )
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED FULL-BLEED PHOTOGRAPHIC BACKDROP STAGE: Bottom half of Vision/Mission + Ecosystem + Pillars fading into Partners */}
      <div className="relative bg-mineral overflow-x-clip border-t border-slate-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[560px] md:top-[320px] lg:top-[310px] bottom-[790px] md:bottom-[740px] lg:bottom-[310px] z-0 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 8%, rgba(0,0,0,0.34) 18%, rgba(0,0,0,0.72) 29%, black 41%, black 70%, rgba(0,0,0,0.44) 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 8%, rgba(0,0,0,0.34) 18%, rgba(0,0,0,0.72) 29%, black 41%, black 70%, rgba(0,0,0,0.44) 86%, transparent 100%)",
          }}
        >
          <Image
            src={ab.ecosystemBgImage}
            alt=""
            fill
            loading="lazy"
            unoptimized={ab.ecosystemBgImage.startsWith("/uploads/")}
            className="object-cover object-[50%_42%] scale-[1.03]"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(3,12,28,0.62) 0%, rgba(3,12,28,0.68) 54%, rgba(3,12,28,0.72) 100%)",
            }}
          />
        </div>

        {/* 3. TẦM NHÌN & SỨ MỆNH */}
        <section className="relative z-10 pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-x-clip">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                <EditableText
                  value={ab.vmHeading}
                  label="Tiêu đề Tầm nhìn & Sứ mệnh"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({ ...prev, about: { ...prev.about, vmHeading: val } }))
                  }
                />
              </h2>
              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                <EditableText
                  value={ab.vmDesc}
                  label="Mô tả ngắn Tầm nhìn & Sứ mệnh"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({ ...prev, about: { ...prev.about, vmDesc: val } }))
                  }
                />
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-y-0 items-center">
              {/* Top-Left: Clearer Borderless Vision Visual */}
              <div className="lg:col-span-6 order-1 lg:order-1 relative z-0">
                <div className="relative h-[235px] sm:h-[270px] w-full rounded-2xl overflow-hidden shadow-[0_24px_56px_-14px_rgba(6,19,38,0.34)] bg-maritime">
                  <Image
                    src={ab.visionImage}
                    alt="Tầm nhìn Công ty TNHH Logistics GT"
                    fill
                    loading="lazy"
                    unoptimized={ab.visionImage.startsWith("/uploads/")}
                    className="object-cover object-center scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05142b]/80 via-[#05142b]/20 to-transparent"
                  />
                  <EditableImageOverlay
                    label="Đổi ảnh Tầm nhìn"
                    currentUrl={ab.visionImage}
                    onSelect={(url) =>
                      updateBundle((prev) => ({
                        ...prev,
                        about: { ...prev.about, visionImage: url },
                      }))
                    }
                  />
                  <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-end text-white">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(4,12,26,0.7)]">
                      <EditableText
                        value={ab.visionTitle}
                        label="Nhãn Tầm nhìn"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({ ...prev, about: { ...prev.about, visionTitle: val } }))
                        }
                      />
                    </h3>
                  </div>
                </div>
              </div>

              {/* Top-Right: Editorial Quote Presentation for Vision */}
              <div className="lg:col-span-6 order-2 lg:order-2 lg:pl-10 lg:pb-8 flex flex-col justify-center">
                <blockquote className="surface-3d-card relative rounded-2xl bg-paper/95 backdrop-blur-md p-6 sm:p-8 pl-7 sm:pl-9 border-l-4 border-l-[#D95B00] shadow-[0_20px_50px_-14px_rgba(11,31,58,0.16)] space-y-4">
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-[0.6] text-[#D95B00]/80 select-none pt-1"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display text-lg sm:text-[19px] italic font-medium text-maritime leading-relaxed">
                    <EditableText
                      value={ab.visionQuote}
                      label="Nội dung Tầm nhìn"
                      multiline
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({ ...prev, about: { ...prev.about, visionQuote: val } }))
                      }
                    />
                  </p>
                  <footer className="pt-2 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-cobalt">
                    <span className="w-6 h-[2px] bg-[#D95B00]" aria-hidden="true" />
                    <span>
                      <EditableText
                        value={ab.visionFooter}
                        label="Chữ ký chân trích dẫn Tầm nhìn"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            about: { ...prev.about, visionFooter: val },
                          }))
                        }
                      />
                    </span>
                  </footer>
                </blockquote>
              </div>

              {/* Bottom-Left: Editorial Quote Presentation for Mission */}
              <div className="lg:col-span-6 order-4 lg:order-3 lg:pr-10 lg:pt-8 flex flex-col justify-center">
                <blockquote className="surface-3d-card relative rounded-2xl bg-paper/95 backdrop-blur-md p-6 sm:p-8 pl-7 sm:pl-9 border-l-4 border-l-cobalt shadow-[0_24px_56px_-12px_rgba(4,12,26,0.32)] space-y-4">
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-[0.6] text-cobalt/80 select-none pt-1"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display text-lg sm:text-[19px] italic font-medium text-maritime leading-relaxed">
                    <EditableText
                      value={ab.missionQuote}
                      label="Nội dung Sứ mệnh"
                      multiline
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => ({ ...prev, about: { ...prev.about, missionQuote: val } }))
                      }
                    />
                  </p>
                  <footer className="pt-2 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-cobalt">
                    <span className="w-6 h-[2px] bg-cobalt" aria-hidden="true" />
                    <span>
                      <EditableText
                        value={ab.missionFooter}
                        label="Chữ ký chân trích dẫn Sứ mệnh"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            about: { ...prev.about, missionFooter: val },
                          }))
                        }
                      />
                    </span>
                  </footer>
                </blockquote>
              </div>

              {/* Bottom-Right: Clearer Borderless Corner-Overlapping Mission Visual */}
              <div className="lg:col-span-6 order-3 lg:order-4 relative z-10 lg:-mt-10 lg:-ml-10">
                <div className="relative h-[235px] sm:h-[270px] w-full rounded-2xl overflow-hidden shadow-[0_28px_64px_-12px_rgba(4,12,26,0.45)] bg-maritime">
                  <Image
                    src={ab.missionImage}
                    alt="Sứ mệnh Công ty TNHH Logistics GT"
                    fill
                    loading="lazy"
                    unoptimized={ab.missionImage.startsWith("/uploads/")}
                    className="object-cover object-[50%_58%] scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05142b]/80 via-[#05142b]/20 to-transparent"
                  />
                  <EditableImageOverlay
                    label="Đổi ảnh Sứ mệnh"
                    currentUrl={ab.missionImage}
                    onSelect={(url) =>
                      updateBundle((prev) => ({
                        ...prev,
                        about: { ...prev.about, missionImage: url },
                      }))
                    }
                  />
                  <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-end text-white">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(4,12,26,0.7)]">
                      <EditableText
                        value={ab.missionTitle}
                        label="Nhãn Sứ mệnh"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({ ...prev, about: { ...prev.about, missionTitle: val } }))
                        }
                      />
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ECOSYSTEM SITTING DIRECTLY ON SHARED PHOTOGRAPHIC BACKDROP */}
        <section id="ecosystem" className="relative z-10 text-white py-16 sm:py-24 overflow-x-clip">
          {isEditing && (
            <div className="absolute top-6 right-4 sm:right-8 z-30">
              <EditableImageOverlay
                label="Đổi ảnh nền Hệ sinh thái"
                currentUrl={ab.ecosystemBgImage}
                onSelect={(url) =>
                  updateBundle((prev) => ({
                    ...prev,
                    about: { ...prev.about, ecosystemBgImage: url },
                  }))
                }
              />
            </div>
          )}

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-3xl space-y-3">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-sky-400"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-[1.2] lg:leading-[1.2] tracking-tight drop-shadow-[0_2px_14px_rgba(4,12,26,0.75)]">
                <EditableText
                  value={ab.ecosystemHeading}
                  label="Tiêu đề Hệ sinh thái 3 đơn vị"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, ecosystemHeading: val },
                    }))
                  }
                />
              </h2>
              <p className="text-slate-100/95 text-sm sm:text-base leading-relaxed drop-shadow-[0_1px_10px_rgba(4,12,26,0.75)]">
                <EditableText
                  value={ab.ecosystemDesc}
                  label="Mô tả chung Hệ sinh thái"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, ecosystemDesc: val },
                    }))
                  }
                />
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/25">
              {ecoUnits.map((unit, idx) => (
                <div
                  key={`${unit.name.vi}-${idx}`}
                  className="rounded-2xl bg-[#020A17]/[0.62] hover:bg-[#041229]/[0.76] backdrop-blur-md border border-white/25 p-6 space-y-4 flex flex-col justify-between transition-colors shadow-[0_24px_56px_-12px_rgba(2,8,20,0.68)]"
                >
                  <div className="space-y-3">
                    {isEditing && (
                      <div className="flex justify-end">
                        <EditableItemActions
                          dark
                          itemLabel={tLoc(unit.name, locale)}
                          index={idx}
                          total={ecoUnits.length}
                          onMoveUp={() =>
                            updateBundle((prev) => {
                              const arr = [...prev.ecosystemUnits];
                              [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                              return { ...prev, ecosystemUnits: arr };
                            })
                          }
                          onMoveDown={() =>
                            updateBundle((prev) => {
                              const arr = [...prev.ecosystemUnits];
                              [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
                              return { ...prev, ecosystemUnits: arr };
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

                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/15">
                      <span className="text-xs font-semibold text-amber-300">
                        <EditableText
                          value={unit.tag}
                          label={`Nhãn đơn vị #${idx + 1}`}
                          syncHint="Đồng bộ ngay với Trang chủ & Hồ sơ năng lực PDF."
                          onSaveLocalized={(val) =>
                            updateBundle((prev) => {
                              const arr = [...prev.ecosystemUnits];
                              arr[idx] = { ...arr[idx], tag: val };
                              return { ...prev, ecosystemUnits: arr };
                            })
                          }
                        />
                      </span>
                      <span className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                        <EditableText
                          value={unit.metric}
                          label={`Chỉ số (${tLoc(unit.name, locale)})`}
                          plainText
                          syncHint="Đồng bộ với Trang chủ & Hồ sơ PDF."
                          onSavePlain={(val) =>
                            updateBundle((prev) => {
                              const arr = [...prev.ecosystemUnits];
                              arr[idx] = { ...arr[idx], metric: val };
                              return { ...prev, ecosystemUnits: arr };
                            })
                          }
                        />
                      </span>
                    </div>
                    <h3 translate="no" className="text-base sm:text-lg font-bold text-white">
                      <EditableText
                        value={unit.name}
                        label={`Tên đơn vị #${idx + 1}`}
                        syncHint="Đồng bộ với Trang chủ & Hồ sơ PDF."
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const arr = [...prev.ecosystemUnits];
                            arr[idx] = { ...arr[idx], name: val };
                            return { ...prev, ecosystemUnits: arr };
                          })
                        }
                      />
                    </h3>
                    <p className="text-xs font-semibold text-sky-300">
                      <EditableText
                        value={unit.role}
                        label={`Vai trò (${tLoc(unit.name, locale)})`}
                        syncHint="Đồng bộ với Trang chủ & Hồ sơ PDF."
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const arr = [...prev.ecosystemUnits];
                            arr[idx] = { ...arr[idx], role: val };
                            return { ...prev, ecosystemUnits: arr };
                          })
                        }
                      />
                    </p>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      <EditableText
                        value={unit.desc}
                        label={`Mô tả (${tLoc(unit.name, locale)})`}
                        multiline
                        syncHint="Đồng bộ với Trang chủ & Hồ sơ PDF."
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const arr = [...prev.ecosystemUnits];
                            arr[idx] = { ...arr[idx], desc: val };
                            return { ...prev, ecosystemUnits: arr };
                          })
                        }
                      />
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/15 text-xs text-slate-300">
                    <EditableText
                      value={unit.metricLabel}
                      label={`Chú thích chỉ số (${tLoc(unit.name, locale)})`}
                      syncHint="Đồng bộ với Trang chủ & Hồ sơ PDF."
                      onSaveLocalized={(val) =>
                        updateBundle((prev) => {
                          const arr = [...prev.ecosystemUnits];
                          arr[idx] = { ...arr[idx], metricLabel: val };
                          return { ...prev, ecosystemUnits: arr };
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {isEditing && (
              <div className="flex justify-end">
                <EditableAddButton
                  dark
                  label="Thêm đơn vị vào hệ sinh thái"
                  onClick={handleAddEcosystemUnit}
                />
              </div>
            )}
          </div>
        </section>

        {/* 5. OPERATIONAL PILLARS */}
        <section className="relative z-10 pt-14 sm:pt-20 pb-16 sm:pb-24 overflow-x-clip">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-sky-400"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-[1.2] lg:leading-[1.2] tracking-tight drop-shadow-[0_2px_14px_rgba(4,12,26,0.85)]">
                <EditableText
                  value={ab.pillarsHeading}
                  label="Tiêu đề Năng lực triển khai thực địa"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, pillarsHeading: val },
                    }))
                  }
                />
              </h2>
              <p className="text-sm sm:text-base text-slate-100/95 leading-relaxed drop-shadow-[0_1px_10px_rgba(4,12,26,0.85)]">
                <EditableText
                  value={ab.pillarsDesc}
                  label="Mô tả Năng lực triển khai thực địa"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, pillarsDesc: val },
                    }))
                  }
                />
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 pt-6">
              {ab.pillars.map((pillar, idx) => (
                <div key={pillar.id || idx} className="relative pt-8 space-y-5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none font-display text-[68px] sm:text-[82px] font-extrabold leading-none tracking-tighter text-[#0B254A]/[0.16] absolute -top-2 -left-1 z-0 tabular-nums"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        aria-hidden="true"
                        className={`w-8 h-[2px] ${idx === 1 ? "bg-[#D95B00]" : "bg-cobalt"}`}
                      />
                      {isEditing && (
                        <EditableItemActions
                          itemLabel={tLoc(pillar.title, locale)}
                          index={idx}
                          total={ab.pillars.length}
                          onMoveUp={() =>
                            updateBundle((prev) => {
                              const pillars = [...prev.about.pillars];
                              [pillars[idx - 1], pillars[idx]] = [pillars[idx], pillars[idx - 1]];
                              return { ...prev, about: { ...prev.about, pillars } };
                            })
                          }
                          onMoveDown={() =>
                            updateBundle((prev) => {
                              const pillars = [...prev.about.pillars];
                              [pillars[idx], pillars[idx + 1]] = [pillars[idx + 1], pillars[idx]];
                              return { ...prev, about: { ...prev.about, pillars } };
                            })
                          }
                          onDelete={() =>
                            updateBundle((prev) => ({
                              ...prev,
                              about: {
                                ...prev.about,
                                pillars: prev.about.pillars.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                        />
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-maritime leading-snug tracking-tight">
                      <EditableText
                        value={pillar.title}
                        label={`Tiêu đề cột năng lực #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => {
                            const pillars = [...prev.about.pillars];
                            pillars[idx] = { ...pillars[idx], title: val };
                            return { ...prev, about: { ...prev.about, pillars } };
                          })
                        }
                      />
                    </h3>
                  </div>

                  <ul className="relative z-10 space-y-3.5">
                    {pillar.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start justify-between gap-2 text-sm text-slateink leading-relaxed"
                      >
                        <div className="flex items-start gap-2.5 flex-1">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-1 ${
                              idx === 1 ? "text-[#D95B00]" : "text-cobalt"
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>
                            <EditableText
                              value={b}
                              label={`Dòng năng lực #${idx + 1}.${i + 1}`}
                              multiline
                              onSaveLocalized={(val) =>
                                updateBundle((prev) => {
                                  const pillars = [...prev.about.pillars];
                                  const bullets = [...pillars[idx].bullets];
                                  bullets[i] = val;
                                  pillars[idx] = { ...pillars[idx], bullets };
                                  return { ...prev, about: { ...prev.about, pillars } };
                                })
                              }
                            />
                          </span>
                        </div>
                        {isEditing && (
                          <EditableItemActions
                            itemLabel={`ý #${i + 1}`}
                            index={i}
                            total={pillar.bullets.length}
                            onDelete={() =>
                              updateBundle((prev) => {
                                const pillars = [...prev.about.pillars];
                                pillars[idx] = {
                                  ...pillars[idx],
                                  bullets: pillars[idx].bullets.filter((_, bi) => bi !== i),
                                };
                                return { ...prev, about: { ...prev.about, pillars } };
                              })
                            }
                          />
                        )}
                      </li>
                    ))}
                  </ul>

                  {isEditing && (
                    <div className="relative z-10">
                      <EditableAddButton
                        label="Thêm ý năng lực"
                        onClick={() =>
                          updateBundle((prev) => {
                            const pillars = [...prev.about.pillars];
                            pillars[idx] = {
                              ...pillars[idx],
                              bullets: [
                                ...pillars[idx].bullets,
                                {
                                  vi: "Nội dung năng lực mới",
                                  en: "New bullet capability",
                                  zh: "新增物流能力条目",
                                },
                              ],
                            };
                            return { ...prev, about: { ...prev.about, pillars } };
                          })
                        }
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {isEditing && (
              <EditableAddButton label="Thêm cột năng lực thực địa" onClick={handleAddPillar} />
            )}
          </div>
        </section>
      </div>

      {/* 6. STRATEGIC PARTNERS */}
      <section className="bg-mineral py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <div
                aria-hidden="true"
                className="w-10 h-[3px] rounded-full bg-gradient-to-r from-[#D95B00] to-cobalt"
              />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime leading-[1.2] lg:leading-[1.2] tracking-tight">
                <EditableText
                  value={ab.partnersHeading}
                  label="Tiêu đề Đối tác chiến lược"
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, partnersHeading: val },
                    }))
                  }
                />
              </h2>
              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                <EditableText
                  value={ab.partnersDesc}
                  label="Mô tả Đối tác chiến lược"
                  multiline
                  onSaveLocalized={(val) =>
                    updateBundle((prev) => ({
                      ...prev,
                      about: { ...prev.about, partnersDesc: val },
                    }))
                  }
                />
              </p>
            </div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-paper border border-slate-200 text-xs font-semibold text-maritime shrink-0 tabular-nums shadow-sm">
              {ab.partners.length}{" "}
              <EditableText
                value={ab.partnersCountLabel}
                label="Nhãn đếm đối tác"
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    about: { ...prev.about, partnersCountLabel: val },
                  }))
                }
              />
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {ab.partners.map((pt, idx) => (
              <div
                key={pt.id || `${pt.name}-${idx}`}
                title={`${pt.name}${
                  pt.category ? ` — ${localizePartnerCategory(pt.category, locale)}` : ""
                }`}
                className="relative bg-paper rounded-xl border border-slate-200/85 shadow-sm hover:shadow-md p-4 flex flex-col items-center justify-center gap-2 min-h-[104px] transition-shadow"
              >
                {isEditing && (
                  <div className="absolute top-1.5 right-1.5 z-20">
                    <EditableItemActions
                      itemLabel={pt.name}
                      index={idx}
                      total={ab.partners.length}
                      onEdit={() =>
                        openStructuredEditor({
                          title: `Sửa đối tác: ${pt.name}`,
                          fields: [
                            { key: "name", label: "Tên đối tác", type: "text" },
                            { key: "category", label: "Lĩnh vực", type: "text" },
                            { key: "logo", label: "Logo đối tác", type: "image" },
                          ],
                          initialValue: pt,
                          onSave: (val) =>
                            updateBundle((prev) => {
                              const partners = [...prev.about.partners];
                              partners[idx] = val;
                              return { ...prev, about: { ...prev.about, partners } };
                            }),
                        })
                      }
                      onDelete={() =>
                        updateBundle((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            partners: prev.about.partners.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                    />
                  </div>
                )}

                {pt.logo ? (
                  <div className="relative w-full h-12 flex items-center justify-center">
                    <Image
                      src={pt.logo}
                      alt={pt.name}
                      fill
                      loading="lazy"
                      unoptimized={pt.logo.startsWith("/uploads/") || pt.logo.endsWith(".svg")}
                      className="object-contain p-0.5"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px"
                    />
                  </div>
                ) : (
                  <div className="text-sm font-extrabold text-maritime text-center">{pt.name}</div>
                )}
                <span className="text-[11px] font-semibold text-slateink text-center line-clamp-1">
                  {pt.name}
                </span>
              </div>
            ))}
          </div>

          {isEditing && (
            <EditableAddButton label="Thêm đối tác mới" onClick={handleAddPartner} />
          )}
        </div>
      </section>
    </div>
  );
}
