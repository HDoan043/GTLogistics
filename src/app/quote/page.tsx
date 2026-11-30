import React from "react";
import { getSiteSettings } from "@/modules/settings/actions";
import { QuoteView } from "@/components/quote/QuoteView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Yêu Cầu Báo Giá Cước Trực Tuyến",
  description:
    "Nhận báo giá cước vận tải đường bộ liên vận Móng Cái, thủ tục hải quan xuất nhập khẩu, C/O Form E và tàu sà lan Cô Tô tối ưu chi phí.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string }>;
}) {
  const [settings, resolvedParams] = await Promise.all([
    getSiteSettings(),
    searchParams ? searchParams : Promise.resolve(undefined),
  ]);

  return (
    <QuoteView
      defaultService={resolvedParams?.service}
      hotline={settings.hotline}
      taxCode={settings.taxCode}
    />
  );
}
