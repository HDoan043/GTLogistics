import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PlusCircle, Edit, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth";
import { Button } from "@/components/ui/Button";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { DeletePostButton } from "@/components/admin/posts/DeletePostButton";

export default async function AdminPostsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    // Chuyển qua Route Handler xóa cookie cũ (`pwStamp` hết hạn) trước khi về `/admin/login` (M3-07/M4-01).
    redirect("/api/auth/clear-session");
  }

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { fullName: true } },
    },
  });

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-6 bg-slate-50 text-slate-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-azure-50 text-azure-700 border border-azure-200">
              Tin Tức &amp; Bài Viết
            </span>
            <span className="text-[11px] text-slate-500">
              <strong className="font-mono tabular-nums text-slate-800">{posts.length}</strong> bài đăng
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Quản Lý Bài Viết & Tin Tức
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Đăng bài mới, chỉnh sửa nội dung đa ngôn ngữ và quản lý chuyên mục trên website.
          </p>
        </div>

        <Link href="/admin/posts/new">
          <Button variant="accent" size="md" className="font-bold tap-press shadow-md shadow-gold-500/10">
            <PlusCircle className="w-4 h-4 mr-2" />
            <span>Thêm Bài Viết Mới</span>
          </Button>
        </Link>
      </div>

      {/* Danh sách bài viết dạng bảng */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            Chưa có bài viết nào trong hệ thống. Hãy bấm &quot;Thêm Bài Viết Mới&quot; để tạo bài đầu tiên.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-semibold">
                <tr>
                  <th className="py-4 px-6">Bài viết</th>
                  <th className="py-4 px-6">Lượt xem</th>
                  <th className="py-4 px-6">Ngày tạo</th>
                  <th className="py-4 px-6 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {posts.map((post) => {
                  const canManage = admin.role === "ADMIN" || post.authorId === admin.userId;
                  const hasEn = Boolean(post.titleEn?.trim() || post.contentEn?.trim());
                  const hasZh = Boolean(post.titleZh?.trim() || post.contentZh?.trim());
                  return (
                  <tr key={post.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="relative w-14 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                          <SafeMediaImage
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="max-w-xs sm:max-w-md space-y-1">
                          <div className="font-bold text-slate-900 line-clamp-1 text-sm">
                            {post.title}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1">
                            {post.excerpt}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                              {post.category}
                            </span>
                            {!post.isPublished && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300">
                                Bản nháp
                              </span>
                            )}
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              VI
                            </span>
                            <span
                              className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] border ${
                                hasEn
                                  ? "font-bold bg-azure-50 text-azure-700 border-azure-200"
                                  : "font-medium bg-slate-50 text-slate-400 border-slate-200"
                              }`}
                            >
                              EN
                            </span>
                            <span
                              className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] border ${
                                hasZh
                                  ? "font-bold bg-azure-50 text-azure-700 border-azure-200"
                                  : "font-medium bg-slate-50 text-slate-400 border-slate-200"
                              }`}
                            >
                              ZH
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono font-bold text-slate-900 tabular-nums">
                      {post.viewCount}
                    </td>
                    <td className="py-4 px-6 text-slate-500 font-mono tabular-nums">
                      {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/news/${post.slug}`}
                          target="_blank"
                          title="Xem trước bài viết trên web"
                          className="p-1.5 text-slate-500 hover:text-azure-700 rounded-lg hover:bg-azure-50 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        {canManage && (
                          <>
                            <Link
                              href={`/admin/posts/${post.id}`}
                              title="Chỉnh sửa bài viết"
                              className="p-1.5 text-slate-500 hover:text-gold-600 rounded-lg hover:bg-amber-50 transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <DeletePostButton postId={post.id} postTitle={post.title} />
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
