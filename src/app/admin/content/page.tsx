import React from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { getPosts } from "@/modules/posts/actions";
import { getServices } from "@/modules/services/actions";
import { VisualStudioShell } from "@/components/admin/visual/VisualStudioShell";
import type { SerializedPostSummary, SerializedService } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminContentPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    // Chuyển qua Route Handler xóa cookie cũ (`pwStamp` hết hạn) trước khi về `/admin/login` (M3-07/M4-01).
    redirect("/api/auth/clear-session");
  }

  const [bundle, rawPosts, rawServices] = await Promise.all([
    getVisualStudioBundle(),
    getPosts({ limit: 100, publishedOnly: true }),
    getServices(),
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

  const dbServices: SerializedService[] = rawServices.map((s) => ({
    slug: s.slug,
    title: s.title,
    titleEn: s.titleEn,
    titleZh: s.titleZh,
    shortDesc: s.shortDesc,
    shortDescEn: s.shortDescEn,
    shortDescZh: s.shortDescZh,
    bannerImage: s.bannerImage,
  }));

  return (
    <VisualStudioShell
      initialBundle={bundle}
      posts={posts}
      dbServices={dbServices}
    />
  );
}
