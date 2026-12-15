import React from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/modules/settings/actions";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    // Chuyển qua Route Handler xóa cookie cũ (`pwStamp` hết hạn) trước khi về `/admin/login` (M3-07/M4-01).
    redirect("/api/auth/clear-session");
  }
  if (admin.role !== "ADMIN") {
    redirect("/admin/dashboard");
  }

  const settings = await getSiteSettings();

  return (
    <div className="p-6 sm:p-10 max-w-5xl mx-auto space-y-6 bg-slate-50 text-slate-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-azure-50 text-azure-700 border border-azure-200">
              Cấu Hình Doanh Nghiệp
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Cấu Hình Thông Tin Website
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Quản lý thông tin liên hệ, trụ sở, hotline và các kênh nhận thông báo báo giá của website.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <SettingsForm initialSettings={settings} />
      </div>

      <div
        id="doi-mat-khau"
        className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 scroll-mt-6"
      >
        <ChangePasswordForm adminEmail={admin.email} adminName={admin.fullName} />
      </div>
    </div>
  );
}
