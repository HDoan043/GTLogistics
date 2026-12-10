import React from "react";
import { notFound } from "next/navigation";
import { getPostBySlug, getPosts } from "@/modules/posts/actions";
import { getSiteSettings } from "@/modules/settings/actions";
import { getCurrentAdmin } from "@/lib/auth";
import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";
import { NewsDetailView } from "@/components/news/NewsDetailView";
import type { SerializedPostSummary } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, locale, admin] = await Promise.all([params, getServerLocale(), getCurrentAdmin()]);
  const post = await getPostBySlug(slug, {
    incrementView: false,
    includeUnpublished: Boolean(admin),
  });
  if (!post) return { title: "Bài viết không tồn tại" };

  const title =
    locale === "zh" ? post.titleZh || post.title : locale === "en" ? post.titleEn || post.title : post.title;
  const excerpt =
    locale === "zh"
      ? post.excerptZh || post.excerpt
      : locale === "en"
      ? post.excerptEn || post.excerpt
      : post.excerpt;

  return buildPageMetadata({
    title,
    description: excerpt,
    path: `/news/${slug}`,
    image: post.coverImage,
    type: "article",
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, admin] = await Promise.all([params, getCurrentAdmin()]);
  const isAdmin = Boolean(admin);
  const [post, recentRaw, settings] = await Promise.all([
    getPostBySlug(slug, { incrementView: !isAdmin, includeUnpublished: isAdmin }),
    getPosts({ limit: 6, publishedOnly: true }),
    getSiteSettings(),
  ]);

  if (!post) {
    notFound();
  }

  const serializedPost = {
    id: post.id,
    slug: post.slug,
    title: post.title,
    titleEn: post.titleEn,
    titleZh: post.titleZh,
    excerpt: post.excerpt,
    excerptEn: post.excerptEn,
    excerptZh: post.excerptZh,
    content: post.content,
    contentEn: post.contentEn,
    contentZh: post.contentZh,
    coverImage: post.coverImage,
    category: post.category,
    publishedAt: new Date(post.publishedAt).toISOString(),
    viewCount: isAdmin ? post.viewCount || 0 : (post.viewCount || 0) + 1,
    authorName: post.author?.fullName || null,
  };

  const relatedPosts: SerializedPostSummary[] = recentRaw
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3)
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

  return (
    <NewsDetailView
      post={serializedPost}
      relatedPosts={relatedPosts}
      hotline={settings.hotline}
    />
  );
}
