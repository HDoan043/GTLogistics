import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, CheckCircle2, Sparkles, BookOpen } from "lucide-react";
import { getCurrentAdmin } from "@/lib/auth";
import { getAllPageContents } from "@/modules/content/actions";
import { getServices } from "@/modules/services/actions";
import { ContentManagerTabs } from "@/components/admin/content/ContentManagerTabs";

export default async function AdminContentPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const [contents, services] = await Promise.all([
    getAllPageContents(),
    getServices(),
  ]);

  return (
    <div className="p-6 sm:p-10 max-w-6xl mx-auto space-y-6 bg-slate-50 text-slate-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-azure-50 text-azure-700 border border-azure-200">
              Content Studio
            </span>
            <span className="text-[11px] text-emerald-700 flex items-center gap-1 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Đồng Bộ Trực Tuyến Tức Thì
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Quản Lý & Chỉnh Sửa Nội Dung Website
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Giao diện biên tập đơn giản, trực quan: chỉ cần sửa câu chữ trong các ô bên dưới rồi bấm Lưu là website cập nhật ngay.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-azure-600 hover:bg-azure-500 text-white font-bold text-xs transition-colors shadow-md shadow-azure-600/20 whitespace-nowrap self-start sm:self-center"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Xem Website Trực Tiếp (Mở Tab Mới)</span>
        </Link>
      </div>

      {/* Khối Hướng Dẫn Dành Cho Người Dùng Mới / Low-tech */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50/80 via-white to-amber-50/60 border border-blue-200/80 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-azure-100 text-azure-700 shrink-0 mt-0.5">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
              <span>Hướng Dẫn 3 Bước Cập Nhật Nhanh (Dễ Sử Dụng)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1.5 text-[11px] text-slate-600">
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-azure-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">1</span>
                <span><strong>Chọn trang muốn sửa:</strong> Bấm vào các tab bên dưới (Trang Chủ, Giới Thiệu, Dịch Vụ, Liên Hệ...).</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-azure-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">2</span>
                <span><strong>Đổi câu chữ:</strong> Nhập tiêu đề, khẩu hiệu hoặc thông tin mới vào các ô tương ứng.</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">3</span>
                <span><strong>Bấm &quot;Lưu Thay Đổi&quot;:</strong> Nút màu xanh ở góc phải mỗi mục sẽ lập tức xuất bản lên website thật.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContentManagerTabs initialContents={contents} initialServices={services} />
    </div>
  );
}
