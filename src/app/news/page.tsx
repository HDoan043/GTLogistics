import React from "react";
import { getPosts } from "@/modules/posts/actions";
import { NewsListView } from "@/components/news/NewsListView";
import type { SerializedPostSummary } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Tin Tức & Cẩm Nang Xuất Nhập Khẩu",
  description:
    "Cập nhật liên tục thông tin thị trường xuất nhập khẩu, chính sách thông quan cửa khẩu, cẩm nang nghiệp vụ và lịch trình tàu sà lan Cô Tô từ GT Logistics.",
};

export default async function NewsPage() {
  const rawPosts = await getPosts({ limit: 100, publishedOnly: true });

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

  return <NewsListView posts={posts} />;
}
