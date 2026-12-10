import React from "react";
import { getServices } from "@/modules/services/actions";
import { getPosts } from "@/modules/posts/actions";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { HomeView, type SerializedPostSummary, type SerializedService } from "@/components/home/HomeView";

import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getServerLocale();
  if (locale === "zh") {
    return buildPageMetadata({
      absoluteTitle: "GT 物流有限责任公司 | 值得信赖的伙伴，可持续发展",
      description:
        "GT 物流（税号：5701750095）直接自营50辆集装箱拖车及姑苏群岛海运驳船，专注芒街、友谊关、新清与峙马口岸正贸报关。",
      path: "/",
    });
  }
  if (locale === "en") {
    return buildPageMetadata({
      absoluteTitle: "GT LOGISTICS CO., LTD | Reliable Partner, Sustainable Growth",
      description:
        "GT Logistics Co., Ltd (Tax ID: 5701750095) operates 50 owned container trucks, Co To island barges, and official customs brokerage across northern border gates.",
      path: "/",
    });
  }
  return buildPageMetadata({
    absoluteTitle: "CÔNG TY TNHH LOGISTICS GT | Tiếp vận biên mậu Việt – Trung & Hải đảo Cô Tô",
    description:
      "Công ty TNHH Logistics GT (MST: 5701750095) trực tiếp sở hữu đội 50 đầu kéo container và tàu sà lan Cô Tô, thông quan chính ngạch tại Móng Cái, Hữu Nghị, Tân Thanh, Chi Ma.",
    path: "/",
  });
}

export default async function HomePage() {
  const [bundle, rawServices, rawPosts] = await Promise.all([
    getVisualStudioBundle(),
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
      bundle={bundle}
      dbServices={dbServices}
      latestPosts={latestPosts}
    />
  );
}
