import React from "react";
import { redirect } from "next/navigation";
import QRCode from "qrcode";
import { getCurrentAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/modules/settings/actions";
import { getCompanyProfileBundle } from "@/modules/profile/actions";
import { ProfileStudioShell } from "@/components/admin/profile/ProfileStudioShell";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminProfilePage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    // Chuyển qua Route Handler xóa cookie cũ (`pwStamp` hết hạn) trước khi về `/admin/login` (M3-07/M4-01).
    redirect("/api/auth/clear-session");
  }

  const [studioBundle, settings] = await Promise.all([
    getCompanyProfileBundle(),
    getSiteSettings(),
  ]);

  const rawUrl = settings.websiteUrl || process.env.NEXT_PUBLIC_SITE_URL || "https://logisticsgt.vn";
  const websiteUrl =
    /^https?:\/\//i.test(rawUrl) &&
    !/htc-logistics|logisticshtc|vercel\.app|160\.191\.46\.105|localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(rawUrl)
      ? rawUrl.replace(/\/+$/, "")
      : "https://logisticsgt.vn";

  const qrDataUrl = await QRCode.toDataURL(websiteUrl, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 160,
    color: { dark: "#0B1F3A", light: "#FFFFFF" },
  });

  return (
    <ProfileStudioShell
      initialBundle={studioBundle}
      websiteUrl={websiteUrl}
      qrDataUrl={qrDataUrl}
    />
  );
}
