import React from "react";
import { getVisualStudioBundle } from "@/modules/content/actions";
import { QuoteView } from "@/components/quote/QuoteView";

import { getServerLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getServerLocale();
  if (locale === "zh") {
    return buildPageMetadata({
      title: "在线货物运价与报关报价",
      description:
        "快速获取芒街/友谊关中越公路集装箱运价、正规报关及东盟 Form E、姑苏海岛驳船直达报价方案。",
      path: "/quote",
    });
  }
  if (locale === "en") {
    return buildPageMetadata({
      title: "Request a Freight & Customs Quote",
      description:
        "Get fast freight and customs clearance quotes for Mong Cai & Lang Son corridors, C/O Form E filing, and Co To island barges within 15 minutes.",
      path: "/quote",
    });
  }
  return buildPageMetadata({
    title: "Yêu Cầu Báo Giá Cước Trực Tuyến",
    description:
      "Nhận báo giá cước vận tải đường bộ liên vận Móng Cái, thủ tục hải quan xuất nhập khẩu, C/O Form E và tàu sà lan Cô Tô tối ưu chi phí.",
    path: "/quote",
  });
}

export default async function QuotePage({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string; gate?: string }>;
}) {
  const [bundle, resolvedParams] = await Promise.all([
    getVisualStudioBundle(),
    searchParams ? searchParams : Promise.resolve(undefined),
  ]);

  return (
    <QuoteView
      defaultService={resolvedParams?.service}
      defaultGate={resolvedParams?.gate}
      hotline={bundle.globalConfig.hotline}
      taxCode={bundle.globalConfig.taxCode}
      bundle={bundle}
    />
  );
}
