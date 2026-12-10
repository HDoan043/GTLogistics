import React from "react";
import { getServices } from "@/modules/services/actions";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { ServicesView } from "@/components/services/ServicesView";
import type { SerializedService } from "@/components/home/HomeView";

import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getServerLocale();
  if (locale === "zh") {
    return buildPageMetadata({
      title: "核心物流与报关服务",
      description:
        "GT 物流四大核心业务：多口岸正规电子报关、50辆集装箱拖车队、特种超限大件及过境货物、姑苏群岛货轮与驳船专线。",
      path: "/services",
      image: "/images/services/customs-1.jpg",
    });
  }
  if (locale === "en") {
    return buildPageMetadata({
      title: "Logistics & Customs Services",
      description:
        "Four core GT Logistics solutions: multi-gate customs brokerage, 50-truck container fleet, OOG/bonded transit cargo, and Co To island vessels & barges.",
      path: "/services",
      image: "/images/services/customs-1.jpg",
    });
  }
  return buildPageMetadata({
    title: "Dịch Vụ Tiếp Vận & Hải Quan",
    description:
      "Hệ thống 4 dịch vụ cốt lõi của GT Logistics: Khai báo hải quan điện tử đa cửa khẩu, Đội 50 xe container chính chủ, Vận chuyển hàng đặc thù OOG và Tàu sà lan đi đảo Cô Tô.",
    path: "/services",
    image: "/images/services/customs-1.jpg",
  });
}

export default async function ServicesPage() {
  const [bundle, rawServices] = await Promise.all([
    getVisualStudioBundle(),
    getServices(),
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

  return <ServicesView bundle={bundle} dbServices={dbServices} />;
}
