import React from "react";
import { getSiteSettings } from "@/modules/settings/actions";
import { getServices } from "@/modules/services/actions";
import { getPosts } from "@/modules/posts/actions";
import { getPageSectionContent } from "@/modules/content/actions";
import {
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_STATS,
  DEFAULT_HOME_WHY_US,
  DEFAULT_BORDER_GATES,
} from "@/modules/content/constants";
import { HomeView, type SerializedPostSummary, type SerializedService } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  description:
    "Công ty TNHH Logistics GT (MST: 5701750095) trực tiếp sở hữu đội 50 đầu kéo container và tàu sà lan Cô Tô, thông quan chính ngạch tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma.",
};

export default async function HomePage() {
  const [settings, heroData, statsData, whyUsData, borderGatesData, rawServices, rawPosts] =
    await Promise.all([
      getSiteSettings(),
      getPageSectionContent("content_home_hero", DEFAULT_HOME_HERO),
      getPageSectionContent("content_home_stats", DEFAULT_HOME_STATS),
      getPageSectionContent("content_home_why_us", DEFAULT_HOME_WHY_US),
      getPageSectionContent("content_border_gates", DEFAULT_BORDER_GATES),
      getServices(),
      getPosts({ limit: 3, publishedOnly: true }),
    ]);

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

  const latestPosts: SerializedPostSummary[] = rawPosts.map((p) => ({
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
    <HomeView
      settings={settings}
      heroData={heroData}
      statsData={statsData}
      whyUsData={whyUsData}
      borderGatesData={borderGatesData}
      dbServices={dbServices}
      latestPosts={latestPosts}
    />
  );
}
