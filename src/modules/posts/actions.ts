"use server";

import { prisma } from "@/lib/db";
import { generateSlug, sanitizeHtml } from "@/lib/security";
import { getCurrentAdmin } from "@/lib/auth";
import { PostSchema } from "./schema";
import { revalidatePath, unstable_cache, revalidateTag } from "next/cache";

const getCachedPostsList = unstable_cache(
  async (category?: string, limit?: number, publishedOnly?: boolean) => {
    const where: Record<string, unknown> = {};
    if (publishedOnly ?? true) {
      where.isPublished = true;
    }
    if (category && category !== "Tất cả") {
      where.category = category;
    }

    return await prisma.post.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take: limit || 20,
      include: {
        author: {
          select: { fullName: true, email: true },
        },
      },
    });
  },
  ["posts-list"],
  { revalidate: 180, tags: ["posts"] }
);

export async function getPosts(params?: {
  category?: string;
  limit?: number;
  publishedOnly?: boolean;
}) {
  try {
    return await getCachedPostsList(params?.category, params?.limit, params?.publishedOnly);
  } catch (error) {
    console.error("Lỗi khi tải danh sách bài viết:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string, options?: { incrementView?: boolean }) {
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: { fullName: true },
        },
      },
    });

    if (post && options?.incrementView !== false) {
      // Tăng lượt xem khi mở trang chi tiết
      await prisma.post.update({
        where: { id: post.id },
        data: { viewCount: { increment: 1 } },
      });
    }

    return post;
  } catch (error) {
    console.error("Lỗi khi tải chi tiết bài viết:", error);
    return null;
  }
}

function normalizeOptionalText(value?: string | null): string | null {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeOptionalHtml(value?: string | null): string | null {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed.length > 0 ? sanitizeHtml(trimmed) : null;
}

export async function createPost(rawInput: unknown) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { success: false, message: "Bạn cần đăng nhập quản trị viên để đăng bài." };
  }

  const parsed = PostSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, message: parsed.error.errors[0]?.message || "Dữ liệu không hợp lệ" };
  }

  const data = parsed.data;
  let slug = data.slug ? generateSlug(data.slug) : generateSlug(data.title);

  // Đảm bảo slug không trùng lặp
  const existing = await prisma.post.findUnique({ where: { slug } });
  if (existing) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  try {
    const newPost = await prisma.post.create({
      data: {
        title: data.title,
        titleEn: normalizeOptionalText(data.titleEn),
        titleZh: normalizeOptionalText(data.titleZh),
        slug,
        excerpt: data.excerpt,
        excerptEn: normalizeOptionalText(data.excerptEn),
        excerptZh: normalizeOptionalText(data.excerptZh),
        content: sanitizeHtml(data.content),
        contentEn: normalizeOptionalHtml(data.contentEn),
        contentZh: normalizeOptionalHtml(data.contentZh),
        coverImage: data.coverImage,
        category: data.category,
        isPublished: data.isPublished,
        authorId: admin.userId,
      },
    });

    revalidateTag("posts");
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${slug}`);
    revalidatePath("/admin/posts");
    return { success: true, message: "Đăng bài viết thành công!", post: newPost };
  } catch (error) {
    console.error("Lỗi tạo bài viết:", error);
    return { success: false, message: "Không thể lưu bài viết. Vui lòng thử lại." };
  }
}

export async function updatePost(id: string, rawInput: unknown) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { success: false, message: "Không có quyền thực hiện hành động này." };
  }

  const parsed = PostSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { success: false, message: parsed.error.errors[0]?.message || "Dữ liệu không hợp lệ" };
  }

  const data = parsed.data;

  try {
    const updated = await prisma.post.update({
      where: { id },
      data: {
        title: data.title,
        titleEn: normalizeOptionalText(data.titleEn),
        titleZh: normalizeOptionalText(data.titleZh),
        excerpt: data.excerpt,
        excerptEn: normalizeOptionalText(data.excerptEn),
        excerptZh: normalizeOptionalText(data.excerptZh),
        content: sanitizeHtml(data.content),
        contentEn: normalizeOptionalHtml(data.contentEn),
        contentZh: normalizeOptionalHtml(data.contentZh),
        coverImage: data.coverImage,
        category: data.category,
        isPublished: data.isPublished,
      },
    });

    revalidateTag("posts");
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${updated.slug}`);
    revalidatePath("/admin/posts");
    return { success: true, message: "Cập nhật bài viết thành công!" };
  } catch (error) {
    console.error("Lỗi cập nhật bài viết:", error);
    return { success: false, message: "Không thể cập nhật bài viết." };
  }
}

export async function deletePost(id: string) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { success: false, message: "Không có quyền xóa bài viết." };
  }

  try {
    await prisma.post.delete({ where: { id } });
    revalidateTag("posts");
    revalidatePath("/news");
    revalidatePath("/admin/posts");
    return { success: true, message: "Đã xóa bài viết thành công!" };
  } catch (error) {
    console.error("Lỗi xóa bài viết:", error);
    return { success: false, message: "Không thể xóa bài viết." };
  }
}
