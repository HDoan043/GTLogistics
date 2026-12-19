import { z } from "zod";

// Nâng giới hạn bản dịch rich-text lên 100k ký tự để hỗ trợ bài viết đầy đủ kèm ảnh định dạng (trước là 12000).
const optionalTranslationText = z.string().max(100000, "Nội dung bản dịch quá dài").optional().nullable();

export const PostSchema = z.object({
  title: z.string().min(5, "Tiêu đề phải có ít nhất 5 ký tự").max(200, "Tiêu đề quá dài"),
  titleEn: z.string().max(220, "Tiêu đề tiếng Anh quá dài").optional().nullable(),
  titleZh: z.string().max(220, "Tiêu đề tiếng Trung quá dài").optional().nullable(),
  slug: z.string().optional(),
  excerpt: z.string().min(10, "Đoạn trích tóm tắt phải có ít nhất 10 ký tự").max(500, "Tóm tắt quá dài"),
  excerptEn: z.string().max(600, "Tóm tắt tiếng Anh quá dài").optional().nullable(),
  excerptZh: z.string().max(600, "Tóm tắt tiếng Trung quá dài").optional().nullable(),
  content: z.string().min(20, "Nội dung bài viết phải có ít nhất 20 ký tự"),
  contentEn: optionalTranslationText,
  contentZh: optionalTranslationText,
  coverImage: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn ảnh bìa")
    .refine(
      (v) => /^(\/(?!\/)|https?:\/\/)/i.test(v),
      "Đường dẫn ảnh bìa phải là URL http(s) hoặc đường dẫn nội bộ hợp lệ"
    ),
  category: z.string().min(2, "Vui lòng chọn chuyên mục"),
  isPublished: z.boolean().default(true),
});

export type PostInput = z.infer<typeof PostSchema>;
