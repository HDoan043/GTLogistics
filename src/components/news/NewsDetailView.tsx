"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Eye, PhoneCall, ArrowUpRight, ArrowLeft } from "lucide-react";
import { useLanguage, formatDisplayDate } from "@/lib/i18n/context";
import { COMPANY_INFO, localizeCategory, cleanTel } from "@/data/site-content";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import type { SerializedPostSummary } from "@/components/home/HomeView";

interface SerializedPostDetail extends SerializedPostSummary {
  content: string;
  contentEn?: string | null;
  contentZh?: string | null;
  viewCount: number;
}

interface NewsDetailViewProps {
  post: SerializedPostDetail;
  relatedPosts: SerializedPostSummary[];
  hotline?: string;
}

export function NewsDetailView({ post, relatedPosts, hotline }: NewsDetailViewProps) {
  const { locale } = useLanguage();
  const displayHotline = hotline || COMPANY_INFO.hotline;
  const telHref = cleanTel(displayHotline);

  const title =
    locale === "zh" ? post.titleZh || post.title : locale === "en" ? post.titleEn || post.title : post.title;
  const excerpt =
    locale === "zh"
      ? post.excerptZh || post.excerpt
      : locale === "en"
      ? post.excerptEn || post.excerpt
      : post.excerpt;
  const contentHtml =
    locale === "zh"
      ? post.contentZh || post.content
      : locale === "en"
      ? post.contentEn || post.content
      : post.content;

  return (
    <div className="flex flex-col">
      {/* Editorial Article Header Band */}
      <section className="bg-mineral py-10 sm:py-14 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-slateink flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-cobalt">
              {locale === "zh" ? "首页" : locale === "en" ? "Home" : "Trang chủ"}
            </Link>
            <span>/</span>
            <Link href="/news" className="hover:text-cobalt">
              {locale === "zh" ? "行业资讯" : locale === "en" ? "Updates" : "Tin tức"}
            </Link>
            <span>/</span>
            <span className="text-maritime font-semibold line-clamp-1 max-w-md min-w-0">
              {title}
            </span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slateink">
              <span className="font-semibold text-gantry">
                {localizeCategory(post.category, locale)}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <time dateTime={post.publishedAt}>
                  {formatDisplayDate(post.publishedAt, locale)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                {post.viewCount}{" "}
                {locale === "zh" ? "次阅读" : locale === "en" ? "views" : "lượt xem"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-maritime leading-tight">
              {title}
            </h1>

            <p className="text-base text-slateink leading-relaxed max-w-[65ch]">{excerpt}</p>
          </div>
        </div>
      </section>

      {/* Reading Flow + Related Sidebar */}
      <section className="bg-paper py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 space-y-7">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-rule bg-slate-200">
                <SafeMediaImage
                  src={post.coverImage}
                  alt={title}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>

              <div
                className="rich-content max-w-[64ch] text-base leading-relaxed"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              <div className="pt-6 border-t border-rule max-w-[64ch]">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt hover:text-gantry transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {locale === "zh"
                      ? "返回全部资讯"
                      : locale === "en"
                      ? "Back to all updates"
                      : "Quay lại danh sách bài viết"}
                  </span>
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
              <div className="bg-maritime text-white p-6 rounded-xl space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5 text-amber-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">
                      {locale === "zh"
                        ? "关务与运价直通热线"
                        : locale === "en"
                        ? "Customs & dispatch desk"
                        : "Tư vấn thông quan 24/7"}
                    </div>
                    <a
                      href={`tel:${telHref}`}
                      className="text-xl font-extrabold text-amber-300 tabular-nums"
                    >
                      {displayHotline}
                    </a>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {locale === "zh"
                    ? "提供 HS 编码预核、Form E 合规评估及 50 辆集装箱车队即时运费测算。"
                    : locale === "en"
                    ? "Get HS code verification, C/O Form E guidance, and 15-minute freight pricing."
                    : "Hỗ trợ tra cứu mã HS, kiểm tra hồ sơ C/O Form E và báo giá cước xe container trong 15 phút."}
                </p>
                <Link
                  href="/quote"
                  className="pressable w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-gantry hover:bg-[#943c00] text-white text-sm font-semibold"
                >
                  <span>
                    {locale === "zh" ? "提交询价单" : locale === "en" ? "Request quote" : "Nhận báo giá ngay"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="border-t-2 border-maritime pt-4 space-y-4">
                <h3 className="text-sm font-bold text-maritime">
                  {locale === "zh" ? "延伸阅读" : locale === "en" ? "Related guides" : "Bài viết liên quan"}
                </h3>
                <div className="divide-y divide-slate-200">
                  {relatedPosts.map((item) => {
                    const itemTitle =
                      locale === "zh"
                        ? item.titleZh || item.title
                        : locale === "en"
                        ? item.titleEn || item.title
                        : item.title;
                    return (
                      <Link
                        key={item.slug}
                        href={`/news/${item.slug}`}
                        className="group flex gap-3 items-start py-3.5 first:pt-0 last:pb-0"
                      >
                        <div className="relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border border-rule bg-slate-200">
                          <SafeMediaImage
                            src={item.coverImage}
                            alt={itemTitle}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-maritime group-hover:text-cobalt transition-colors line-clamp-2 leading-snug">
                            {itemTitle}
                          </h4>
                          <time
                            dateTime={item.publishedAt}
                            className="text-[11px] text-slateink mt-1 block tabular-nums"
                          >
                            {formatDisplayDate(item.publishedAt, locale)}
                          </time>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
