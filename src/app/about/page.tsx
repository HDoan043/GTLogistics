import React from "react";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { AboutView } from "@/components/about/AboutView";

import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getServerLocale();
  if (locale === "zh") {
    return buildPageMetadata({
      title: "企业简介与实力矩阵",
      description:
        "了解 GT 物流的中越跨境陆运通关能力、50辆自营集装箱车队、姑苏海岛驳船及闭环物流生态体系。",
      path: "/about",
      image: "/images/about/fleet_scale_wide.webp",
    });
  }
  if (locale === "en") {
    return buildPageMetadata({
      title: "Company Profile & Capabilities",
      description:
        "Discover GT Logistics' cross-border customs clearance, 50 owned container trucks, Co To island barges, and integrated three-unit logistics ecosystem.",
      path: "/about",
      image: "/images/about/fleet_scale_wide.webp",
    });
  }
  return buildPageMetadata({
    title: "Hồ Sơ Năng Lực & Giới Thiệu",
    description:
      "Tìm hiểu năng lực tiếp vận biên mậu Việt - Trung, quy mô 50 xe đầu kéo container, đội tàu sà lan Cô Tô và hệ sinh thái khép kín của Công ty TNHH Logistics GT.",
    path: "/about",
    image: "/images/about/fleet_scale_wide.webp",
  });
}

export default async function AboutPage() {
  const bundle = await getVisualStudioBundle();
  return <AboutView bundle={bundle} />;
}
