"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { useLanguage, formatDisplayDate } from "@/lib/i18n/context";
import { localizeCategory } from "@/data/site-content";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import type { SerializedPostSummary } from "@/components/home/HomeView";

export function NewsListView({ posts }: { posts: SerializedPostSummary[] }) {
  const { locale } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const unique = new Map<string, { key: string; label: string }>();
    unique.set("all", {
      key: "all",
      label: locale === "zh" ? "全部文章" : locale === "en" ? "All updates" : "Tất cả",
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
  }, [locale, posts]);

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
      {/* Header & Category Tabs */}
      <section className="bg-mineral py-12 sm:py-16 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slateink flex items-center gap-2">
            <Link href="/" className="hover:text-cobalt">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <span className="text-maritime font-semibold">
              {locale === "zh" ? "行业资讯" : locale === "en" ? "Updates" : "Tin tức"}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-maritime leading-[1.1]">
                {locale === "zh"
                  ? "通关指南、口岸新闻与实务动态"
                  : locale === "en"
                  ? "Customs Guides & Border Trade Updates"
                  : "Tin tức cửa khẩu và cẩm nang xuất nhập khẩu"}
              </h1>
              <p className="text-base text-slateink leading-relaxed">
                {locale === "zh"
                  ? "分享芒街、友谊关、新清、峙马最新通关实务、海运驳船调度经验与政策变化。"
                  : locale === "en"
                  ? "Field notes on VNACCS filings, northern expressway transit, fabric inspections, and Co To barge operations."
                  : "Chia sẻ kinh nghiệm thông quan thực địa, chính sách biên mậu Việt – Trung và lịch trình tàu sà lan biển đảo."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles">
              {categories.map((cat) => {
                const active = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectCategory(cat.key)}
                    className={`pressable px-4 py-2 rounded-full text-xs font-semibold border ${
                      active
                        ? "bg-maritime text-white border-maritime"
                        : "bg-paper text-maritime border-rule hover:border-cobalt"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lead + Article Grid */}
      <section className="bg-paper py-14 sm:py-20">
        <div key={selectedCategory} className="panel-swap max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {!leadArticle && (
            <div className="p-12 border border-rule rounded-xl text-center text-sm text-slateink">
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
              className="pressable-card group grid grid-cols-1 lg:grid-cols-12 border border-rule rounded-xl overflow-hidden hover:border-cobalt bg-mineral/40 shadow-sm"
            >
              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-slate-200 overflow-hidden">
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
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-xs text-slateink">
                    <span className="font-semibold text-gantry">
                      {localizeCategory(leadArticle.category, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <time dateTime={leadArticle.publishedAt}>
                        {formatDisplayDate(leadArticle.publishedAt, locale)}
                      </time>
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-maritime group-hover:text-cobalt transition-colors leading-tight">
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

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end text-sm font-semibold text-gantry">
                  <span className="inline-flex items-center gap-1.5">
                    <span>{locale === "zh" ? "阅读全文" : locale === "en" ? "Read article" : "Đọc bài viết"}</span>
                    <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {restArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                    className="pressable-card group flex flex-col justify-between gap-4 pb-4 border-b border-rule"
                  >
                    <div className="space-y-4">
                      <div className="relative aspect-[16/10] w-full bg-slate-200 rounded-lg overflow-hidden border border-rule">
                        <SafeMediaImage
                          src={post.coverImage}
                          alt={postTitle}
                          fill
                          loading="lazy"
                          className="object-cover object-center hover-media-zoom"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slateink">
                          <span className="font-semibold text-cobalt">
                            {localizeCategory(post.category, locale)}
                          </span>
                          <time dateTime={post.publishedAt} className="tabular-nums">
                            {formatDisplayDate(post.publishedAt, locale)}
                          </time>
                        </div>
                        <h3 className="text-base font-bold text-maritime group-hover:text-cobalt transition-colors leading-snug">
                          {postTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-slateink line-clamp-3 leading-relaxed">
                          {postExcerpt}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-gantry">
                      <span>{locale === "zh" ? "阅读全文" : locale === "en" ? "Read article" : "Đọc chi tiết"}</span>
                      <ArrowUpRight className="w-4 h-4 hover-arrow-nudge" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
