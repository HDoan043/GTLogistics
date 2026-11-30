import React from "react";
import { notFound } from "next/navigation";
import { getPostBySlug, getPosts } from "@/modules/posts/actions";
import { getSiteSettings } from "@/modules/settings/actions";
import { getServerLocale } from "@/lib/i18n/server";
import { NewsDetailView } from "@/components/news/NewsDetailView";
import type { SerializedPostSummary } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, locale] = await Promise.all([params, getServerLocale()]);
  const post = await getPostBySlug(slug, { incrementView: false });
  if (!post) return { title: "Bài viết không tồn tại" };

  const title =
    locale === "zh" ? post.titleZh || post.title : locale === "en" ? post.titleEn || post.title : post.title;
  const excerpt =
    locale === "zh"
      ? post.excerptZh || post.excerpt
      : locale === "en"
      ? post.excerptEn || post.excerpt
      : post.excerpt;

  return {
    title,
    description: excerpt,
    openGraph: {
      title,
      description: excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, recentRaw, settings] = await Promise.all([
    getPostBySlug(slug, { incrementView: true }),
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
    viewCount: (post.viewCount || 0) + 1,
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
