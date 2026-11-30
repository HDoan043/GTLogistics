import React from "react";
import { getSiteSettings } from "@/modules/settings/actions";
import { getPageSectionContent } from "@/modules/content/actions";
import { DEFAULT_ABOUT_CONTENT } from "@/modules/content/constants";
import { AboutView } from "@/components/about/AboutView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Hồ Sơ Năng Lực & Giới Thiệu",
  description:
    "Tìm hiểu năng lực tiếp vận biên mậu Việt - Trung, quy mô 50 xe đầu kéo container Việt Phúc, đội tàu sà lan Cô Tô và hệ sinh thái khép kín của Công ty TNHH Logistics GT.",
};

export default async function AboutPage() {
  const [settings, aboutData] = await Promise.all([
    getSiteSettings(),
    getPageSectionContent("content_about", DEFAULT_ABOUT_CONTENT),
  ]);

  return <AboutView settings={settings} aboutData={aboutData} />;
}
