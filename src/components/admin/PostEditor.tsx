"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Save,
  ArrowLeft,
  ImagePlus,
  CheckCircle2,
  AlertCircle,
  Eye,
  FileEdit,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  Undo,
  Redo,
  X,
  Check,
  Copy,
  Eraser,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SafeMediaImage } from "@/components/common/SafeMediaImage";
import { createPost, updatePost } from "@/modules/posts/actions";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import { CATEGORY_TRANSLATIONS, localizeCategory } from "@/data/site-content";

// Kho ảnh Logistics gợi ý sẵn chất lượng cao
const SUGGESTED_IMAGES = [
  {
    label: "Cảng Biển & Container Quốc Tế",
    url: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Đoàn Xe Đầu Kéo Cao Tốc",
    url: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Tàu Thủy & Cảng Biển Xanh",
    url: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Kho Hàng Hiện Đại Logistics",
    url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Chứng Từ & Khai Báo Hải Quan",
    url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Bản Đồ Vận Tải Quốc Tế",
    url: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=1200&q=80",
  },
];

interface PostEditorProps {
  initialData?: {
    id?: string;
    title: string;
    titleEn?: string;
    titleZh?: string;
    category: string;
    excerpt: string;
    excerptEn?: string;
    excerptZh?: string;
    content: string;
    contentEn?: string;
    contentZh?: string;
    coverImage: string;
    isPublished: boolean;
  };
  isEdit?: boolean;
}

type LangKey = "vi" | "en" | "zh";

const DEFAULT_VI_CONTENT = `<h2>1. Giới thiệu tổng quan nội dung</h2>
<p>Nhập nội dung bài viết tin tức, thông báo hoặc cẩm nang xuất nhập khẩu tại đây. Bạn có thể chọn bôi đen chữ để in đậm, in nghiêng, căn chỉnh lề hoặc bấm nút chèn ảnh từ kho ảnh có kèm chú thích trực quan.</p>
<h3>2. Các lưu ý nghiệp vụ quan trọng</h3>
<ul>
  <li>Điểm lưu ý thực tế số 1 trong quy trình logistics</li>
  <li>Điểm lưu ý số 2 về chứng từ thông quan hải quan chính ngạch</li>
</ul>`;

// PE-UX-01: Nhãn ngắn gọn + không dùng truncate để hiển thị đủ 1 dòng trên cả desktop (1440px) và mobile (375px)
const LANG_TABS: { key: LangKey; label: string }[] = [
  { key: "vi", label: "🇻🇳 Tiếng Việt" },
  { key: "en", label: "🇬🇧 English" },
  { key: "zh", label: "🇨🇳 中文 (Trung)" },
];

const LANG_FIELDS: Record<
  LangKey,
  {
    title: "title" | "titleEn" | "titleZh";
    excerpt: "excerpt" | "excerptEn" | "excerptZh";
    content: "content" | "contentEn" | "contentZh";
  }
> = {
  vi: { title: "title", excerpt: "excerpt", content: "content" },
  en: { title: "titleEn", excerpt: "excerptEn", content: "contentEn" },
  zh: { title: "titleZh", excerpt: "excerptZh", content: "contentZh" },
};

const LANG_COPY: Record<
  LangKey,
  {
    titleLabel: string;
    titlePlaceholder: string;
    excerptLabel: string;
    excerptPlaceholder: string;
    editorPlaceholder: string;
    dateLocale: string;
    previewDatePrefix: string;
  }
> = {
  vi: {
    titleLabel: "Tiêu Đề Bài Viết (Tiếng Việt) *",
    titlePlaceholder:
      "Ví dụ: Quy trình làm thủ tục thông quan hàng hóa qua Cửa khẩu Quốc tế Móng Cái 2026…",
    excerptLabel: "Đoạn Trích Tóm Tắt (Excerpt) *",
    excerptPlaceholder:
      "Nhập 1 - 2 câu tóm lược ngắn gọn nội dung bài viết để hiển thị trên thẻ bài và kết quả tìm kiếm…",
    editorPlaceholder: "Nhập nội dung bài viết Tiếng Việt tại đây…",
    dateLocale: "vi-VN",
    previewDatePrefix: "Ngày đăng:",
  },
  en: {
    titleLabel: "Tiêu Đề Tiếng Anh (English Title — Tùy chọn)",
    titlePlaceholder: "Nhập tiêu đề tiếng Anh (để trống sẽ tự dùng tiêu đề Tiếng Việt)…",
    excerptLabel: "Tóm Tắt Tiếng Anh (English Excerpt — Tùy chọn)",
    excerptPlaceholder:
      "Nhập 1 - 2 câu tóm tắt tiếng Anh (để trống sẽ tự dùng tóm tắt Tiếng Việt)…",
    editorPlaceholder:
      "Tùy chọn: Nhập nội dung tiếng Anh tại đây (để trống sẽ tự hiển thị bản Tiếng Việt)…",
    dateLocale: "en-US",
    previewDatePrefix: "Published:",
  },
  zh: {
    titleLabel: "Tiêu Đề Tiếng Trung (中文标题 — Tùy chọn)",
    titlePlaceholder: "Nhập tiêu đề tiếng Trung (để trống sẽ tự dùng tiêu đề Tiếng Việt)…",
    excerptLabel: "Tóm Tắt Tiếng Trung (中文摘要 — Tùy chọn)",
    excerptPlaceholder:
      "Nhập 1 - 2 câu tóm tắt tiếng Trung (để trống sẽ tự dùng tóm tắt Tiếng Việt)…",
    editorPlaceholder:
      "Tùy chọn: Nhập nội dung tiếng Trung (中文) tại đây (để trống sẽ tự hiển thị bản Tiếng Việt)…",
    dateLocale: "zh-CN",
    previewDatePrefix: "发布日期：",
  },
};

function hasMeaningfulHtml(html: string): boolean {
  if (!html) return false;
  if (/<img\b/i.test(html)) return true;
  const plainText = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\u00a0/g, " ")
    .trim();
  return plainText.length > 0;
}

function normalizeEditorHtml(html: string): string {
  return hasMeaningfulHtml(html) ? html : "";
}

function escText(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function PostEditor({ initialData, isEdit = false }: PostEditorProps) {
  const router = useRouter();
  const editorRef = useRef<HTMLDivElement>(null);
  const savedSelectionRef = useRef<Range | null>(null);

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    titleEn: initialData?.titleEn || "",
    titleZh: initialData?.titleZh || "",
    category: initialData?.category || "Tin tức ngành",
    excerpt: initialData?.excerpt || "",
    excerptEn: initialData?.excerptEn || "",
    excerptZh: initialData?.excerptZh || "",
    content: initialData?.content || DEFAULT_VI_CONTENT,
    contentEn: normalizeEditorHtml(initialData?.contentEn || ""),
    contentZh: normalizeEditorHtml(initialData?.contentZh || ""),
    coverImage:
      initialData?.coverImage ||
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
    isPublished: initialData?.isPublished ?? true,
  });

  // Ngôn ngữ đang soạn thảo: "vi" (bắt buộc) | "en" | "zh" (tùy chọn)
  const [activeLang, setActiveLang] = useState<LangKey>("vi");
  const activeLangRef = useRef<LangKey>("vi");
  activeLangRef.current = activeLang;

  // Chế độ xem: "visual" (Trực quan WYSIWYG), "preview" (Xem trước như bài thật)
  const [activeMode, setActiveMode] = useState<"visual" | "preview">("visual");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Modal chọn ảnh
  const [isCoverPickerOpen, setIsCoverPickerOpen] = useState(false);
  const [isInlinePickerOpen, setIsInlinePickerOpen] = useState(false);

  // Dialog nhập caption cho ảnh vừa chọn
  const [pendingImageUrl, setPendingImageUrl] = useState<string | null>(null);
  const [imageCaption, setImageCaption] = useState("");
  const [imageAlign, setImageAlign] = useState<"center" | "left" | "right" | "full">("center");

  // Danh sách chuyên mục chuẩn + giữ lại chuyên mục cũ nếu chưa có trong CATEGORY_TRANSLATIONS
  const categoryOptions = React.useMemo(() => {
    const base = Object.keys(CATEGORY_TRANSLATIONS);
    if (initialData?.category && !base.includes(initialData.category)) {
      return [initialData.category, ...base];
    }
    return base;
  }, [initialData?.category]);

  // Đồng bộ nội dung vào editorRef khi mount hoặc chuyển đổi tab ngôn ngữ / chế độ xem
  useEffect(() => {
    if (editorRef.current && activeMode === "visual") {
      const targetHtml = formData[LANG_FIELDS[activeLang].content];
      if (editorRef.current.innerHTML !== targetHtml) {
        editorRef.current.innerHTML = targetHtml;
      }
    }
    // Chỉ đồng bộ lại DOM khi chuyển chế độ xem hoặc chuyển tab ngôn ngữ để tránh nhảy con trỏ khi đang gõ
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, activeLang]);

  // Cập nhật nội dung ngôn ngữ đang hoạt động khi người dùng gõ trong contentEditable
  const handleEditorInput = () => {
    if (editorRef.current) {
      const contentField = LANG_FIELDS[activeLangRef.current].content;
      const normalized = normalizeEditorHtml(editorRef.current.innerHTML || "");
      setFormData((prev) => ({
        ...prev,
        [contentField]: normalized,
      }));
    }
  };

  // Chuyển tab ngôn ngữ (flush nội dung editor hiện tại trước khi đổi tab)
  const switchLanguage = (nextLang: LangKey) => {
    if (nextLang === activeLang) return;
    if (activeMode === "visual" && editorRef.current) {
      const currentField = LANG_FIELDS[activeLang].content;
      const flushed = normalizeEditorHtml(editorRef.current.innerHTML || "");
      setFormData((prev) => ({ ...prev, [currentField]: flushed }));
    }
    savedSelectionRef.current = null;
    setActiveLang(nextLang);
  };

  // Chuyển chế độ Soạn thảo <-> Xem trước (flush nội dung trước khi xem trước)
  const switchMode = (nextMode: "visual" | "preview") => {
    if (nextMode === activeMode) return;
    if (activeMode === "visual" && editorRef.current) {
      const currentField = LANG_FIELDS[activeLang].content;
      const flushed = normalizeEditorHtml(editorRef.current.innerHTML || "");
      setFormData((prev) => ({ ...prev, [currentField]: flushed }));
    }
    // PE-BUG-02: Xóa selection cũ khi rời chế độ visual vì editorRef sắp unmount
    if (nextMode !== "visual") {
      savedSelectionRef.current = null;
    }
    setActiveMode(nextMode);
  };

  // Chép bố cục & ảnh từ Tiếng Việt sang tab EN/ZH để dịch trực tiếp tại chỗ
  const handleCopyFromVietnamese = () => {
    if (activeLang === "vi") return;
    const fields = LANG_FIELDS[activeLang];
    const viContent = formData.content;
    setFormData((prev) => ({
      ...prev,
      [fields.title]: prev.title,
      [fields.excerpt]: prev.excerpt,
      [fields.content]: viContent,
    }));
    if (activeMode === "visual" && editorRef.current) {
      editorRef.current.innerHTML = viContent;
    }
    savedSelectionRef.current = null;
  };

  // Xóa trắng bản dịch tùy chọn hiện tại về rỗng ""
  const handleClearTranslation = () => {
    if (activeLang === "vi") return;
    const fields = LANG_FIELDS[activeLang];
    setFormData((prev) => ({
      ...prev,
      [fields.title]: "",
      [fields.excerpt]: "",
      [fields.content]: "",
    }));
    if (activeMode === "visual" && editorRef.current) {
      editorRef.current.innerHTML = "";
    }
    savedSelectionRef.current = null;
  };

  // Lưu vùng chọn con trỏ chuột (chỉ lưu khi selection nằm bên trong contentEditable editorRef)
  const saveCurrentSelection = () => {
    if (typeof window !== "undefined") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        if (editorRef.current && editorRef.current.contains(range.commonAncestorContainer)) {
          savedSelectionRef.current = range.cloneRange();
        }
      }
    }
  };

  // Khôi phục vùng chọn con trỏ chuột
  const restoreSavedSelection = () => {
    if (typeof window !== "undefined" && savedSelectionRef.current) {
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(savedSelectionRef.current);
      }
    }
  };

  // Thực thi lệnh định dạng văn bản (Bold, Italic, v.v.)
  const executeCommand = (command: string, value: string | undefined = undefined) => {
    if (activeMode !== "visual") return;
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(command, false, value);
      handleEditorInput();
    }
  };

  // Xử lý đổi tiêu đề (H1, H2, H3, P)
  const applyHeading = (tag: string) => {
    if (activeMode !== "visual") return;
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand("formatBlock", false, `<${tag}>`);
      handleEditorInput();
    }
  };

  // Mở modal chọn ảnh chèn vào bài viết
  const handleOpenInlineImagePicker = () => {
    saveCurrentSelection();
    setIsInlinePickerOpen(true);
  };

  // Sau khi chọn ảnh từ thư viện, mở bước điền caption
  const handleSelectInlineImage = (url: string) => {
    setIsInlinePickerOpen(false);
    setPendingImageUrl(url);
    setImageCaption("");
    setImageAlign("center");
  };

  // Xác nhận chèn ảnh kèm chú thích vào nội dung bài viết
  const confirmInsertImageWithCaption = () => {
    if (!pendingImageUrl) return;

    if (activeMode !== "visual") {
      setActiveMode("visual");
    }

    setTimeout(() => {
      if (editorRef.current) {
        // PE-BUG-02: Chỉ khôi phục selection nếu còn thuộc editorRef; nếu không (chưa focus hoặc vừa đổi tab/mode),
        // đặt caret ở cuối editorRef và dùng insertAdjacentHTML làm fallback nếu execCommand không chèn được ảnh.
        editorRef.current.focus();
        if (
          savedSelectionRef.current &&
          editorRef.current.contains(savedSelectionRef.current.commonAncestorContainer)
        ) {
          restoreSavedSelection();
        } else if (typeof window !== "undefined") {
          const sel = window.getSelection();
          if (sel) {
            const range = document.createRange();
            range.selectNodeContents(editorRef.current);
            range.collapse(false);
            sel.removeAllRanges();
            sel.addRange(range);
          }
        }

        let alignClass = "my-6 text-center max-w-full";
        let imgClass = "rounded-2xl max-w-full h-auto mx-auto shadow-xs border border-slate-200/80";

        if (imageAlign === "left") {
          alignClass = "my-4 float-left mr-6 max-w-sm text-left";
          imgClass = "rounded-2xl w-full h-auto shadow-xs border border-slate-200/80";
        } else if (imageAlign === "right") {
          alignClass = "my-4 float-right ml-6 max-w-sm text-right";
          imgClass = "rounded-2xl w-full h-auto shadow-xs border border-slate-200/80";
        } else if (imageAlign === "full") {
          alignClass = "my-6 text-center w-full";
          imgClass = "rounded-2xl w-full h-auto shadow-xs border border-slate-200/80";
        }

        const rawUrl = pendingImageUrl.trim();
        if (!/^(\/(?!\/)|https?:\/\/)/i.test(rawUrl)) {
          setPendingImageUrl(null);
          return;
        }
        const safeUrl = escText(rawUrl);
        const safeCaption = imageCaption.trim();
        const escapedCaption = escText(safeCaption);
        const activeTitle =
          formData[LANG_FIELDS[activeLangRef.current].title]?.trim() ||
          formData.title?.trim() ||
          "Ảnh minh họa";
        const escapedAlt = escText(safeCaption || activeTitle);
        const figcaptionHtml = safeCaption
          ? `<figcaption class="mt-2.5 text-xs sm:text-sm text-slate-500 italic text-center font-normal">${escapedCaption}</figcaption>`
          : "";

        const figureHtml = `<figure class="${alignClass}"><img src="${safeUrl}" alt="${escapedAlt}" class="${imgClass}" />${figcaptionHtml}</figure><p><br/></p>`;

        const beforeImgCount = editorRef.current.querySelectorAll("img").length;
        const execOk = document.execCommand("insertHTML", false, figureHtml);
        const afterImgCount = editorRef.current.querySelectorAll("img").length;
        if (!execOk || afterImgCount <= beforeImgCount) {
          editorRef.current.insertAdjacentHTML("beforeend", figureHtml);
        }
        savedSelectionRef.current = null;
        handleEditorInput();
      }
      setPendingImageUrl(null);
    }, 50);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Nâng cấp từ bản lưu ý giữ nguyên bản dịch cũ: flush WYSIWYG hiện tại cho 3 ngôn ngữ VI/EN/ZH và validate tường minh thay HTML5 `required` để tránh lỗi ẩn input khi đang ở tab khác. Nếu agent sau sửa chỗ này, giữ đồng bộ flush + chuyển về tab "vi"/"visual" khi thiếu dữ liệu bắt buộc.
    const latestFormData = { ...formData };
    if (activeMode === "visual" && editorRef.current) {
      latestFormData[LANG_FIELDS[activeLang].content] = normalizeEditorHtml(
        editorRef.current.innerHTML || ""
      );
      setFormData(latestFormData);
    }

    const viTitle = latestFormData.title.trim();
    const viExcerpt = latestFormData.excerpt.trim();
    const viContent = normalizeEditorHtml(latestFormData.content);
    const coverImage = latestFormData.coverImage.trim();

    const failValidation = (text: string, targetLang: LangKey = "vi", switchToVisual = true) => {
      if (targetLang !== activeLang) {
        savedSelectionRef.current = null;
      }
      setActiveLang(targetLang);
      if (switchToVisual) setActiveMode("visual");
      setMessage({ type: "error", text });
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    if (viTitle.length < 5) {
      failValidation("Tiêu đề Tiếng Việt phải có ít nhất 5 ký tự.");
      return;
    }
    if (viTitle.length > 200) {
      failValidation("Tiêu đề Tiếng Việt quá dài (tối đa 200 ký tự).");
      return;
    }
    if (viExcerpt.length < 10) {
      failValidation("Đoạn trích tóm tắt Tiếng Việt phải có ít nhất 10 ký tự.");
      return;
    }
    if (viExcerpt.length > 500) {
      failValidation("Đoạn trích tóm tắt Tiếng Việt quá dài (tối đa 500 ký tự).");
      return;
    }
    if (!hasMeaningfulHtml(viContent) || viContent.trim().length < 20) {
      failValidation("Nội dung bài viết Tiếng Việt phải có ít nhất 20 ký tự.");
      return;
    }
    if (!coverImage || !/^(\/(?!\/)|https?:\/\/)/i.test(coverImage)) {
      failValidation(
        "Đường dẫn ảnh bìa phải là URL http(s):// hoặc đường dẫn nội bộ hợp lệ (ví dụ: /images/...)."
      );
      return;
    }

    const enTitle = latestFormData.titleEn.trim();
    const enExcerpt = latestFormData.excerptEn.trim();
    const zhTitle = latestFormData.titleZh.trim();
    const zhExcerpt = latestFormData.excerptZh.trim();

    if (enTitle.length > 220) {
      failValidation("Tiêu đề tiếng Anh quá dài (tối đa 220 ký tự).", "en", false);
      return;
    }
    if (enExcerpt.length > 600) {
      failValidation("Tóm tắt tiếng Anh quá dài (tối đa 600 ký tự).", "en", false);
      return;
    }
    if (zhTitle.length > 220) {
      failValidation("Tiêu đề tiếng Trung quá dài (tối đa 220 ký tự).", "zh", false);
      return;
    }
    if (zhExcerpt.length > 600) {
      failValidation("Tóm tắt tiếng Trung quá dài (tối đa 600 ký tự).", "zh", false);
      return;
    }

    const payload = {
      ...latestFormData,
      title: viTitle,
      excerpt: viExcerpt,
      content: viContent,
      titleEn: enTitle,
      excerptEn: enExcerpt,
      contentEn: normalizeEditorHtml(latestFormData.contentEn),
      titleZh: zhTitle,
      excerptZh: zhExcerpt,
      contentZh: normalizeEditorHtml(latestFormData.contentZh),
      coverImage,
    };

    setLoading(true);
    let res;
    if (isEdit && initialData?.id) {
      res = await updatePost(initialData.id, payload);
    } else {
      res = await createPost(payload);
    }
    setLoading(false);

    if (res.success) {
      setMessage({ type: "success", text: res.message });
      setTimeout(() => {
        router.push("/admin/posts");
        router.refresh();
      }, 1000);
    } else {
      setMessage({ type: "error", text: res.message });
    }
  };

  const activeFields = LANG_FIELDS[activeLang];
  const activeCopy = LANG_COPY[activeLang];
  const currentTitle = formData[activeFields.title];
  const currentExcerpt = formData[activeFields.excerpt];
  const currentContent = formData[activeFields.content];
  const isCurrentEditorEmpty = !hasMeaningfulHtml(currentContent);

  const hasLangContent = (lang: LangKey) => {
    const f = LANG_FIELDS[lang];
    return Boolean(
      formData[f.title].trim() ||
        formData[f.excerpt].trim() ||
        hasMeaningfulHtml(formData[f.content])
    );
  };

  const submitLabel = !formData.isPublished
    ? "Lưu Bản Nháp"
    : isEdit
    ? "Lưu Thay Đổi"
    : "Đăng Bài Viết";

  // Dữ liệu xem trước theo ngôn ngữ đang chọn (có fallback về Tiếng Việt nếu để trống)
  const previewTitle =
    activeLang === "vi" ? formData.title : currentTitle.trim() || formData.title;
  const previewExcerpt =
    activeLang === "vi" ? formData.excerpt : currentExcerpt.trim() || formData.excerpt;
  const previewContent =
    activeLang === "vi"
      ? formData.content
      : hasMeaningfulHtml(currentContent)
      ? currentContent
      : formData.content;

  const fallbackFields: string[] = [];
  if (activeLang !== "vi") {
    if (!currentTitle.trim()) fallbackFields.push("Tiêu đề");
    if (!currentExcerpt.trim()) fallbackFields.push("Tóm tắt");
    if (!hasMeaningfulHtml(currentContent)) fallbackFields.push("Nội dung");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Thanh tác vụ trên cùng */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách bài viết</span>
        </button>

        <div className="flex items-center gap-3">
          <Button
            type="submit"
            variant="accent"
            size="md"
            isLoading={loading}
            className="font-bold shadow-md shadow-gold-500/10 tap-press"
          >
            <Save className="w-4 h-4 mr-1.5" />
            <span>{submitLabel}</span>
          </Button>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl flex items-center gap-2.5 text-xs font-semibold ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cột trái: Form nhập bài viết 3 ngôn ngữ */}
        <div className="lg:col-span-8 space-y-6">
          {/* THANH CHUYỂN NGÔN NGỮ 3 TAB (VI / EN / ZH) */}
          <div className="bg-white p-3 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {LANG_TABS.map((tab) => {
                const isActive = activeLang === tab.key;
                const filled = hasLangContent(tab.key);
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => switchLanguage(tab.key)}
                    className={`px-3 py-2.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                      isActive
                        ? "bg-azure-50 border-azure-400 text-azure-950 ring-2 ring-azure-400/25 shadow-xs"
                        : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-xs font-bold whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        filled
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      }`}
                    >
                      {filled ? "Đã nhập" : tab.key === "vi" ? "Bắt buộc" : "Chưa nhập"}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeLang !== "vi" && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <p className="text-[11px] text-slate-600 leading-snug">
                  Nếu để trống bản dịch này, website sẽ tự động hiển thị phiên bản{" "}
                  <strong className="text-slate-800">Tiếng Việt</strong> cho khách xem ngôn ngữ{" "}
                  {activeLang === "en" ? "English" : "中文"}.
                </p>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyFromVietnamese}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-azure-200 text-azure-700 hover:bg-azure-50 text-[11px] font-bold transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Chép bố cục &amp; ảnh từ Tiếng Việt</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearTranslation}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-rose-700 hover:border-rose-200 hover:bg-rose-50 text-[11px] font-bold transition-colors"
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    <span>Xóa trắng bản dịch này</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tiêu đề & Tóm tắt theo ngôn ngữ đang chọn */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                {activeCopy.titleLabel}
              </label>
              <input
                type="text"
                value={currentTitle}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    [activeFields.title]: e.target.value,
                  }))
                }
                placeholder={activeCopy.titlePlaceholder}
                className="w-full px-4 py-3 text-base font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-azure-500 placeholder:text-slate-400 placeholder:font-normal"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                {activeCopy.excerptLabel}
              </label>
              <textarea
                rows={3}
                value={currentExcerpt}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    [activeFields.excerpt]: e.target.value,
                  }))
                }
                placeholder={activeCopy.excerptPlaceholder}
                className="w-full px-4 py-2.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-azure-500 placeholder:text-slate-400 leading-relaxed"
              />
            </div>
          </div>

          {/* TRÌNH SOẠN THẢO TRỰC QUAN (WYSIWYG RICH TEXT EDITOR) */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            {/* Thanh điều hướng chế độ xem */}
            <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  Nội Dung Chi Tiết Bài Viết ({activeLang.toUpperCase()})
                </span>
                <span className="text-[11px] text-slate-500 block">
                  Soạn thảo trực quan dễ dùng như Word / Google Docs cho mọi nhân sự
                </span>
              </div>

              <div className="flex rounded-xl bg-slate-200/80 p-1 text-xs font-bold gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => switchMode("visual")}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    activeMode === "visual"
                      ? "bg-white text-azure-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  <FileEdit className="w-3.5 h-3.5 shrink-0" />
                  <span>Soạn Thảo Trực Quan</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode("preview")}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    activeMode === "preview"
                      ? "bg-white text-azure-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>Xem Trước</span>
                </button>
              </div>
            </div>

            {/* THANH CÔNG CỤ SOẠN THẢO TRỰC QUAN (STICKY TOOLBAR) */}
            {activeMode === "visual" && (
              <div className="p-3 bg-white border-b border-slate-200 flex flex-wrap items-center gap-1.5 sticky top-0 z-10 shadow-xs">
                {/* 1. Nhóm Đề Mục (Headings) */}
                <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
                  <button
                    type="button"
                    onClick={() => applyHeading("p")}
                    title="Văn bản thông thường (Paragraph)"
                    className="px-2 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    Văn bản
                  </button>
                  <button
                    type="button"
                    onClick={() => applyHeading("h1")}
                    title="Tiêu đề cấp 1 (H1)"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Heading1 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyHeading("h2")}
                    title="Tiêu đề cấp 2 (H2)"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors font-bold"
                  >
                    <Heading2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyHeading("h3")}
                    title="Tiêu đề cấp 3 (H3)"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Heading3 className="w-4 h-4" />
                  </button>
                </div>

                {/* 2. Nhóm Định Dạng Kiểu Chữ (Bold, Italic, Underline) */}
                <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
                  <button
                    type="button"
                    onClick={() => executeCommand("bold")}
                    title="In Đậm (Ctrl+B)"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("italic")}
                    title="In Nghiêng (Ctrl+I)"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("underline")}
                    title="Gạch Chân (Ctrl+U)"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Underline className="w-4 h-4" />
                  </button>
                </div>

                {/* 3. Nhóm Căn Lề (Alignments) */}
                <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
                  <button
                    type="button"
                    onClick={() => executeCommand("justifyLeft")}
                    title="Căn Trái"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <AlignLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("justifyCenter")}
                    title="Căn Giữa"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <AlignCenter className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("justifyRight")}
                    title="Căn Phải"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <AlignRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("justifyFull")}
                    title="Căn Đều 2 Bên"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <AlignJustify className="w-4 h-4" />
                  </button>
                </div>

                {/* 4. Nhóm Danh Sách & Trích Dẫn */}
                <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
                  <button
                    type="button"
                    onClick={() => executeCommand("insertUnorderedList")}
                    title="Danh sách gạch đầu dòng"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("insertOrderedList")}
                    title="Danh sách đánh số"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <ListOrdered className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyHeading("blockquote")}
                    title="Khối trích dẫn nổi bật"
                    className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Quote className="w-4 h-4" />
                  </button>
                </div>

                {/* 5. NÚT CHÈN ẢNH KÈM CHÚ THÍCH (NỔI BẬT DỄ THẤY) */}
                <button
                  type="button"
                  onClick={handleOpenInlineImagePicker}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-azure-50 border border-azure-300 text-azure-700 hover:bg-azure-100 text-xs font-bold transition-colors shadow-xs ml-1"
                  title="Chèn ảnh từ kho ảnh hệ thống kèm chú thích ảnh trực quan"
                >
                  <ImagePlus className="w-4 h-4 text-azure-600" />
                  <span>Chèn Ảnh & Chú Thích</span>
                </button>

                {/* 6. Nhóm Hoàn Tác (Undo / Redo / Clear) */}
                <div className="flex items-center gap-1 ml-auto">
                  <button
                    type="button"
                    onClick={() => executeCommand("undo")}
                    title="Hoàn tác (Ctrl+Z)"
                    className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md transition-colors"
                  >
                    <Undo className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => executeCommand("redo")}
                    title="Làm lại (Ctrl+Y)"
                    className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md transition-colors"
                  >
                    <Redo className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* VÙNG NỘI DUNG SOẠN THẢO */}
            <div className="p-6">
              {activeMode === "visual" && (
                <div
                  ref={editorRef}
                  contentEditable
                  data-placeholder={activeCopy.editorPlaceholder}
                  data-empty={isCurrentEditorEmpty ? "true" : "false"}
                  onInput={handleEditorInput}
                  onKeyUp={saveCurrentSelection}
                  onMouseUp={saveCurrentSelection}
                  className="rich-content relative min-h-[480px] p-4 bg-white rounded-xl focus:outline-none border border-slate-100 leading-relaxed text-slate-800 [&[data-empty=true]]:before:content-[attr(data-placeholder)] [&[data-empty=true]]:before:absolute [&[data-empty=true]]:before:top-4 [&[data-empty=true]]:before:left-4 [&[data-empty=true]]:before:right-4 [&[data-empty=true]]:before:text-sm [&[data-empty=true]]:before:text-slate-400 [&[data-empty=true]]:before:italic [&[data-empty=true]]:before:pointer-events-none"
                  style={{ wordBreak: "break-word" }}
                />
              )}

              {activeMode === "preview" && (
                <div className="max-w-3xl mx-auto py-4 space-y-6">
                  {fallbackFields.length > 0 && (
                    <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-wrap items-center gap-2">
                      <span className="font-bold">Hiển thị fallback Tiếng Việt:</span>
                      <span>
                        Chưa nhập mục <strong>{fallbackFields.join(", ")}</strong> cho ngôn ngữ{" "}
                        {activeLang === "en" ? "English" : "中文"}, hệ thống tự lấy bản Tiếng Việt.
                      </span>
                    </div>
                  )}

                  {/* Xem trước bài viết hoàn chỉnh theo ngôn ngữ đang chọn */}
                  <div className="space-y-2 border-b border-slate-100 pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-azure-50 text-azure-700 border border-azure-200">
                        {localizeCategory(formData.category, activeLang)}
                      </span>
                      {!formData.isPublished && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-300">
                          Bản nháp
                        </span>
                      )}
                      {activeLang !== "vi" && !currentTitle.trim() && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                          Tiêu đề dùng bản Tiếng Việt
                        </span>
                      )}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black text-slate-950">
                      {previewTitle || "Tiêu đề bài viết..."}
                    </h1>
                    <p className="text-xs text-slate-500 font-medium">
                      {activeCopy.previewDatePrefix}{" "}
                      {new Date().toLocaleDateString(activeCopy.dateLocale)}
                    </p>
                  </div>

                  {previewExcerpt && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 italic space-y-1.5">
                      {activeLang !== "vi" && !currentExcerpt.trim() && (
                        <span className="inline-block text-[10px] not-italic font-semibold px-2 py-0.5 rounded bg-slate-200/70 text-slate-600">
                          Tóm tắt dùng bản Tiếng Việt
                        </span>
                      )}
                      <p>{previewExcerpt}</p>
                    </div>
                  )}

                  {formData.coverImage && (
                    <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-200">
                      <SafeMediaImage
                        src={formData.coverImage}
                        alt={previewTitle || "Ảnh bìa xem trước"}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    {activeLang !== "vi" && !hasMeaningfulHtml(currentContent) && (
                      <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                        Nội dung chi tiết dùng bản Tiếng Việt
                      </span>
                    )}
                    <article
                      className="rich-content text-slate-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: previewContent }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cột phải: Chuyên mục, Trạng thái xuất bản & Chọn Ảnh Bìa */}
        <div className="lg:col-span-4 space-y-6">
          {/* Chuyên mục & Trạng thái hiển thị */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <div>
              <label
                htmlFor="post-category"
                className="block text-xs font-bold text-slate-800 mb-1.5"
              >
                Chuyên Mục Bài Viết
              </label>
              <select
                id="post-category"
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-xs font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-azure-500"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <div className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/70">
                <Globe className="w-3.5 h-3.5 text-azure-600 shrink-0 mt-0.5" />
                <span>
                  Tự động dịch chuyên mục:{" "}
                  <strong className="text-slate-700">
                    EN: {localizeCategory(formData.category, "en")}
                  </strong>{" "}
                  ·{" "}
                  <strong className="text-slate-700">
                    中文: {localizeCategory(formData.category, "zh")}
                  </strong>
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <span className="block text-xs font-bold text-slate-800">
                Trạng Thái Hiển Thị
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, isPublished: true }))
                  }
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    formData.isPublished
                      ? "bg-emerald-50 text-emerald-800 border-emerald-400 ring-1 ring-emerald-400/30"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  Xuất bản công khai
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, isPublished: false }))
                  }
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    !formData.isPublished
                      ? "bg-amber-50 text-amber-900 border-amber-400 ring-1 ring-amber-400/30"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  Lưu bản nháp
                </button>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {formData.isPublished
                  ? "Bài viết sẽ hiển thị công khai trên trang Tin tức & trang chủ ngay sau khi lưu."
                  : "Bản nháp được lưu trong trang Quản trị, chưa hiển thị cho khách truy cập website."}
              </p>
            </div>
          </div>

          {/* Chọn Ảnh Bìa Tuyển Chọn */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="text-xs font-bold text-slate-800">
                  Ảnh Bìa Bài Viết (Cover Image)
                </label>
                <button
                  type="button"
                  onClick={() => setIsCoverPickerOpen(true)}
                  className="text-xs font-bold text-azure-700 hover:text-azure-900 flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                >
                  <ImagePlus className="w-3.5 h-3.5 shrink-0" />
                  <span>Chọn từ kho ảnh</span>
                </button>
              </div>

              {/* Preview Ảnh bìa hiện tại */}
              <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mb-3 shadow-xs">
                {formData.coverImage ? (
                  <SafeMediaImage
                    src={formData.coverImage}
                    alt="Ảnh bìa bài viết"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-400 text-xs">
                    Chưa chọn ảnh bìa
                  </div>
                )}
              </div>

              {/* Nhập URL ảnh tùy ý (hỗ trợ cả URL https:// và đường dẫn nội bộ /uploads/..., /images/...) */}
              <input
                type="text"
                value={formData.coverImage}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, coverImage: e.target.value }))
                }
                placeholder="Nhập đường link ảnh hoặc chọn từ kho ảnh…"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-azure-500 text-slate-800"
              />
            </div>

            {/* Kho ảnh tuyển chọn nhanh */}
            <div>
              <span className="block text-xs font-bold text-slate-700 mb-2">
                Ảnh Chọn Nhanh:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {SUGGESTED_IMAGES.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, coverImage: img.url })
                    }
                    className={`relative h-20 rounded-xl overflow-hidden border-2 transition-colors duration-150 ${
                      formData.coverImage === img.url
                        ? "border-azure-600 ring-2 ring-azure-400/40"
                        : "border-transparent opacity-80 hover:opacity-100 hover:border-slate-300"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.label}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-slate-950/75 text-white text-[9px] p-1 truncate font-medium">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Chọn Ảnh Bìa từ Kho Ảnh */}
      {isCoverPickerOpen && (
        <MediaPickerModal
          isOpen={isCoverPickerOpen}
          onClose={() => setIsCoverPickerOpen(false)}
          onSelect={(url) => {
            setFormData({ ...formData, coverImage: url });
            setIsCoverPickerOpen(false);
          }}
          currentImage={formData.coverImage}
          title="Chọn Ảnh Bìa Bài Viết Từ Thư Viện"
        />
      )}

      {/* MODAL 2: Chọn Ảnh Chèn Vào Bài Viết */}
      {isInlinePickerOpen && (
        <MediaPickerModal
          isOpen={isInlinePickerOpen}
          onClose={() => setIsInlinePickerOpen(false)}
          onSelect={handleSelectInlineImage}
          title="Chọn Hoặc Tải Ảnh Chèn Vào Bài Viết"
        />
      )}

      {/* DIALOG 3: Nhập Chú Thích Ảnh & Căn Lề Trước Khi Chèn */}
      {pendingImageUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-2xl animate-in fade-in-0 zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-azure-50 border border-azure-200 text-azure-700 flex items-center justify-center font-bold">
                  <ImagePlus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">
                    Thêm Chú Thích Cho Ảnh
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Ảnh sẽ được chèn kèm chú thích rõ ràng bên dưới
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingImageUrl(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Xem trước ảnh đã chọn */}
            <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <SafeMediaImage
                src={pendingImageUrl}
                alt="Ảnh được chọn"
                fill
                className="object-cover"
              />
            </div>

            {/* Nhập Chú thích (Caption) */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Chú Thích Ảnh (Hiển thị ngay dưới ảnh)
              </label>
              <input
                type="text"
                value={imageCaption}
                onChange={(e) => setImageCaption(e.target.value)}
                placeholder="Ví dụ: Đội xe 50 container GT Logistics làm thủ tục thông quan tại Móng Cái…"
                className="w-full px-3.5 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-azure-500 placeholder:text-slate-400"
              />
            </div>

            {/* Chọn Căn lề ảnh */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Căn Chỉnh Vị Trí Ảnh
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setImageAlign("center")}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 ${
                    imageAlign === "center"
                      ? "bg-azure-50 text-azure-700 border-azure-400 ring-1 ring-azure-400/30"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                  <span>Căn Giữa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setImageAlign("left")}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 ${
                    imageAlign === "left"
                      ? "bg-azure-50 text-azure-700 border-azure-400 ring-1 ring-azure-400/30"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                  <span>Nằm Bên Trái</span>
                </button>

                <button
                  type="button"
                  onClick={() => setImageAlign("right")}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 ${
                    imageAlign === "right"
                      ? "bg-azure-50 text-azure-700 border-azure-400 ring-1 ring-azure-400/30"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <AlignRight className="w-3.5 h-3.5" />
                  <span>Nằm Bên Phải</span>
                </button>
              </div>
            </div>

            {/* Nút hành động */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPendingImageUrl(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
              >
                Hủy
              </button>
              <Button
                type="button"
                variant="accent"
                size="sm"
                onClick={confirmInsertImageWithCaption}
                className="font-bold shadow-md shadow-gold-500/10"
              >
                <Check className="w-4 h-4 mr-1.5" />
                <span>Chèn Vào Bài Viết</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
