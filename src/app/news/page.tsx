import React from "react";
import { getPosts } from "@/modules/posts/actions";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { NewsListView } from "@/components/news/NewsListView";
import type { SerializedPostSummary } from "@/components/home/HomeView";

import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getServerLocale();
  if (locale === "zh") {
    return buildPageMetadata({
      title: "口岸新闻与通关实务指南",
      description:
        "持续更新中越外贸政策、芒街/友谊关/新清口岸通关实务、海防港衔接与姑苏群岛海运船期动态。",
      path: "/news",
    });
  }
  if (locale === "en") {
    return buildPageMetadata({
      title: "Border Trade News & Customs Guides",
      description:
        "Practical insights on northern border customs clearance, VNACCS filings, expressway freight corridors, and Co To island barge logistics from GT Logistics.",
      path: "/news",
    });
  }
  return buildPageMetadata({
    title: "Tin Tức & Cẩm Nang Xuất Nhập Khẩu",
    description:
      "Cập nhật liên tục thông tin thị trường xuất nhập khẩu, chính sách thông quan cửa khẩu, cẩm nang nghiệp vụ và lịch trình tàu sà lan Cô Tô từ GT Logistics.",
    path: "/news",
  });
}

export default async function NewsPage() {
  const [rawPosts, bundle] = await Promise.all([
    getPosts({ limit: 100, publishedOnly: true }),
    getVisualStudioBundle(),
  ]);

  const posts: SerializedPostSummary[] = [...rawPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      titleEn: p.titleEn,
      titleZh: p.titleZh,
      excerpt: p.excerpt,
      excerptEn: p.excerptEn,
      excerptZh: p.excerptZh,
      coverImage: p.coverImage,
      category: p.category,
      publishedAt: new Date(p.publishedAt).toISOString(),
      authorName: p.author?.fullName || null,
    }));

  return <NewsListView posts={posts} bundle={bundle} />;
}
