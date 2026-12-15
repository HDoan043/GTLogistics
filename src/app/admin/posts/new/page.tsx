import React from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { PostEditor } from "@/components/admin/PostEditor";

export default async function NewPostPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    // Chuyển qua Route Handler xóa cookie cũ (`pwStamp` hết hạn) trước khi về `/admin/login` (M3-07/M4-01).
    redirect("/api/auth/clear-session");
  }

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-brand-950 tracking-tight">
          Tạo Bài Viết Tin Tức Mới
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Soạn thảo tiêu đề, nội dung đa ngôn ngữ và chọn ảnh bìa bài viết hiển thị lên website.
        </p>
      </div>

      <PostEditor />
    </div>
  );
}
