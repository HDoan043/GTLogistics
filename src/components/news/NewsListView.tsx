"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, ExternalLink } from "lucide-react";
import { useLanguage, formatDisplayDate } from "@/lib/i18n/context";
import { localizeCategory, tLoc } from "@/data/site-content";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { OceanWaveDivider, SilkRibbonBackdrop } from "@/components/common/OceanWaveDivider";
import type { SerializedPostSummary } from "@/components/home/HomeView";
import { buildDefaultVisualStudioBundle } from "@/modules/content/defaults";
import type { VisualStudioBundle } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";

interface NewsListViewProps {
  posts: SerializedPostSummary[];
  bundle?: VisualStudioBundle;
}

export function NewsListView({ posts, bundle }: NewsListViewProps) {
  const { locale } = useLanguage();
  const { isEditing, bundle: studioBundle, updateBundle } = useVisualEdit();

  const activeBundle: VisualStudioBundle =
    (isEditing && studioBundle) || bundle || buildDefaultVisualStudioBundle();
  const np = activeBundle.newsPage;

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const unique = new Map<string, { key: string; label: string }>();
    unique.set("all", {
      key: "all",
      label: tLoc(np.allCategoryLabel, locale),
    });
    posts.forEach((a) => {
      if (a.category) {
        unique.set(a.category, {
          key: a.category,
          label: localizeCategory(a.category, locale),
        });
      }
    });
    return Array.from(unique.values());
  }, [locale, posts, np.allCategoryLabel]);

  useEffect(() => {
    try {
      const cat = new URLSearchParams(window.location.search).get("category");
      if (cat && (cat === "all" || posts.some((a) => a.category === cat))) {
        setSelectedCategory(cat);
      }
    } catch {
      // Ignore query access restrictions
    }
  }, [posts]);

  const handleSelectCategory = (key: string) => {
    setSelectedCategory(key);
    if (isEditing) return;
    try {
      const url = new URL(window.location.href);
      if (key === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", key);
      }
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history restrictions
    }
  };

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return posts;
    return posts.filter((a) => a.category === selectedCategory);
  }, [posts, selectedCategory]);

  const leadArticle = filtered[0];
  const restArticles = filtered.slice(1);

  return (
    <div className="flex flex-col">
      {/* 1. NAVY HERO + TWIN OCEAN WAVES */}
      <section className="relative bg-[#061C3B] text-white pt-28 pb-28 sm:pt-36 sm:pb-36 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,91,158,0.28),_transparent_62%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <span className="text-amber-300 font-semibold">
              <EditableText
                value={np.breadcrumb}
                label="Breadcrumb trang Tin tức"
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    newsPage: { ...prev.newsPage, breadcrumb: val },
                  }))
                }
              />
            </span>
          </nav>

          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] lg:leading-[1.12] tracking-tight">
              <EditableText
                value={np.heroTitle}
                label="Tiêu đề chính Hero Tin tức"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    newsPage: { ...prev.newsPage, heroTitle: val },
                  }))
                }
              />
            </h1>
            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed">
              <EditableText
                value={np.heroSubtitle}
                label="Mô tả Hero Tin tức"
                multiline
                onSaveLocalized={(val) =>
                  updateBundle((prev) => ({
                    ...prev,
                    newsPage: { ...prev.newsPage, heroSubtitle: val },
                  }))
                }
              />
            </p>
          </div>
        </div>

        <OceanWaveDivider targetFill="#ffffff" tone="hero-to-light" />
      </section>

      {/* 2. CATEGORY FILTER RAIL + FEATURED LEAD + ARTICLE GRID */}
      <section className="relative bg-paper pb-16 sm:pb-24 overflow-x-clip">
        <SilkRibbonBackdrop />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="-mt-6 sm:-mt-8 flex flex-wrap items-center justify-between gap-3">
            <div
              className="surface-3d-card inline-flex flex-wrap gap-2 bg-paper border border-slate-200/90 rounded-2xl p-2"
              role="group"
              aria-label="Filter articles"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectCategory(cat.key)}
                    className={`pressable px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? "bg-maritime text-white shadow-sm"
                        : "bg-mineral text-maritime hover:bg-slate-200/70"
                    }`}
                  >
                    {cat.key === "all" ? (
                      <EditableText
                        value={np.allCategoryLabel}
                        label="Nhãn tab Tất cả bài viết"
                        onSaveLocalized={(val) =>
                          updateBundle((prev) => ({
                            ...prev,
                            newsPage: { ...prev.newsPage, allCategoryLabel: val },
                          }))
                        }
                      />
                    ) : (
                      cat.label
                    )}
                  </button>
                );
              })}
            </div>

            {isEditing && (
              <Link
                href="/admin/posts"
                data-studio-allow-nav="true"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D95B00] hover:bg-[#B34A00] text-white text-xs font-bold shadow-md transition-colors"
              >
                <span>Quản lý / Đăng / Sửa / Xóa bài viết</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div key={selectedCategory} className="panel-swap space-y-12">
            {!leadArticle && (
              <div className="surface-3d-card p-12 border border-slate-200 rounded-2xl text-center text-sm text-slateink bg-paper">
                {locale === "zh"
                  ? "暂无相关文章。"
                  : locale === "en"
                  ? "No articles found in this category yet."
                  : "Chưa có bài viết nào trong chuyên mục này."}
              </div>
            )}

            {leadArticle && (
              <Link
                href={`/news/${leadArticle.slug}`}
                className="surface-3d-card pressable-card group grid grid-cols-1 lg:grid-cols-12 border border-slate-200/90 rounded-2xl overflow-hidden bg-paper"
              >
                <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-slate-200 overflow-hidden">
                  <SafeMediaImage
                    src={leadArticle.coverImage}
                    alt={
                      locale === "zh"
                        ? leadArticle.titleZh || leadArticle.title
                        : locale === "en"
                        ? leadArticle.titleEn || leadArticle.title
                        : leadArticle.title
                    }
                    fill
                    priority
                    className="object-cover object-center hover-media-zoom"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6 bg-paper">
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-4 text-xs text-slateink">
                      <span className="font-semibold text-[#D95B00]">
                        {localizeCategory(leadArticle.category, locale)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <time dateTime={leadArticle.publishedAt}>
                          {formatDisplayDate(leadArticle.publishedAt, locale)}
                        </time>
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-maritime group-hover:text-cobalt transition-colors leading-[1.2] lg:leading-[1.2] tracking-tight">
                      {locale === "zh"
                        ? leadArticle.titleZh || leadArticle.title
                        : locale === "en"
                        ? leadArticle.titleEn || leadArticle.title
                        : leadArticle.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slateink leading-relaxed max-w-[58ch]">
                      {locale === "zh"
                        ? leadArticle.excerptZh || leadArticle.excerpt
                        : locale === "en"
                        ? leadArticle.excerptEn || leadArticle.excerpt
                        : leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-end text-sm font-semibold text-[#D95B00]">
                    <span className="inline-flex items-center gap-1.5">
                      <span>
                        <EditableText
                          value={np.readMoreLabel}
                          label="Nhãn Đọc bài viết"
                          onSaveLocalized={(val) =>
                            updateBundle((prev) => ({
                              ...prev,
                              newsPage: { ...prev.newsPage, readMoreLabel: val },
                            }))
                          }
                        />
                      </span>
                      <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {restArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {restArticles.map((post) => {
                  const postTitle =
                    locale === "zh"
                      ? post.titleZh || post.title
                      : locale === "en"
                      ? post.titleEn || post.title
                      : post.title;
                  const postExcerpt =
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
                            alt={postTitle}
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
                          <h3 className="text-base sm:text-[17px] font-bold text-maritime group-hover:text-cobalt transition-colors leading-snug">
                            {postTitle}
                          </h3>
                          <p className="text-xs sm:text-sm text-slateink line-clamp-3 leading-relaxed">
                            {postExcerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#D95B00]">
                        <span>{tLoc(np.readMoreLabel, locale)}</span>
                        <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
