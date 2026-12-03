import React from "react";
import { getSiteSettings } from "@/modules/settings/actions";
import { getServices } from "@/modules/services/actions";
import { getPageSectionContent } from "@/modules/content/actions";
import { ServicesView } from "@/components/services/ServicesView";
import type { SerializedService } from "@/components/home/HomeView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Dịch Vụ Tiếp Vận & Hải Quan",
  description:
    "Hệ thống 4 dịch vụ cốt lõi của GT Logistics: Khai báo hải quan điện tử đa cửa khẩu, Đội 50 xe container chính chủ, Vận chuyển hàng đặc thù OOG và Tàu sà lan đi đảo Cô Tô.",
};

export default async function ServicesPage() {
  const [settings, rawServices, servicesDetails] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getPageSectionContent<any>("content_services_details", null),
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

  return (
    <ServicesView
      settings={settings}
      dbServices={dbServices}
      servicesDetails={servicesDetails}
    />
  );
}
