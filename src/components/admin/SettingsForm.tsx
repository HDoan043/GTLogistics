"use client";

import React, { useState } from "react";
import {
  Save,
  Building2,
  Phone,
  Mail,
  MapPin,
  FileText,
  CheckCircle2,
  AlertCircle,
  BellRing,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { updateSiteSettings } from "@/modules/settings/actions";
import { testLeadNotification } from "@/modules/leads/actions";

interface SettingsFormProps {
  initialSettings: Record<string, string>;
}

function DiscordLogo() {
  return (
    <span
      className="w-9 h-9 rounded-xl bg-[#5865F2] text-white inline-flex items-center justify-center shrink-0 shadow-xs"
      aria-hidden="true"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
      </svg>
    </span>
  );
}

function TelegramLogo() {
  return (
    <span
      className="w-9 h-9 rounded-xl bg-[#26A5E4] text-white inline-flex items-center justify-center shrink-0 shadow-xs"
      aria-hidden="true"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0Zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635Z" />
      </svg>
    </span>
  );
}

function ZaloLogo() {
  return (
    <span
      className="w-9 h-9 rounded-xl bg-[#0068FF] text-white inline-flex items-center justify-center shrink-0 shadow-xs"
      aria-hidden="true"
    >
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 4C9.373 4 4 8.758 4 14.626c0 3.347 1.751 6.332 4.482 8.273L7.4 27.6a.6.6 0 0 0 .843.679l4.461-2.083c1.051.281 2.159.431 3.296.431 6.627 0 12-4.758 12-10.627C28 8.758 22.627 4 16 4Z"
          fill="white"
          fillOpacity="0.2"
        />
        <text
          x="16"
          y="18.6"
          textAnchor="middle"
          fill="white"
          fontSize="10"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.4"
        >
          Zalo
        </text>
      </svg>
    </span>
  );
}

function MessengerLogo() {
  return (
    <span
      className="w-9 h-9 rounded-xl bg-[#0084FF] text-white inline-flex items-center justify-center shrink-0 shadow-xs"
      aria-hidden="true"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.98-.87c.17-.08.36-.1.54-.05.91.25 1.88.39 2.9.39 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2Zm5.97 7.51-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.76a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.76a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z" />
      </svg>
    </span>
  );
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
  const [loading, setLoading] = useState(false);
  const [testingNotify, setTestingNotify] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(
    initialSettings.notifyLeadEnabled === "true" || initialSettings.notifyLeadEnabled === "1"
  );
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleTestNotification = async () => {
    setTestingNotify(true);
    setFeedback(null);
    try {
      const res = await testLeadNotification();
      if (res.success) {
        setFeedback({
          type: "success",
          text: res.message,
        });
      } else {
        setFeedback({
          type: "error",
          text: res.message || "Không thể gửi tin nhắn thử nghiệm.",
        });
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: "Lỗi kết nối khi gửi thử nghiệm: " + String(err),
      });
    } finally {
      setTestingNotify(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    const formData = new FormData(e.currentTarget);
    const res = await updateSiteSettings(formData);
    setLoading(false);

    if (res.success) {
      setFeedback({ type: "success", text: res.message });
    } else {
      setFeedback({ type: "error", text: res.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {feedback && (
        <div
          className={`p-4 rounded-xl flex items-center gap-2.5 text-xs font-semibold ${
            feedback.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-300"
              : "bg-rose-50 text-rose-800 border border-rose-300"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. THÔNG TIN DOANH NGHIỆP                                                 */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <h3 className="font-bold text-sm text-slate-950 border-b border-slate-200 pb-2">
          Thông Tin Doanh Nghiệp
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Tên Doanh Nghiệp *
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                name="companyName"
                defaultValue={initialSettings.companyName}
                required
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Mã Số Thuế *
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                name="taxCode"
                defaultValue={initialSettings.taxCode}
                required
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Đại Diện Pháp Luật *
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                name="legalRep"
                defaultValue={initialSettings.legalRep || "Lê Thanh Tâm"}
                required
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-semibold"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Khẩu Hiệu / Slogan
          </label>
          <input
            type="text"
            name="tagline"
            defaultValue={initialSettings.tagline}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
          />
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. KÊNH LIÊN HỆ & NÚT NỔI                                                 */}
      {/* ========================================================================= */}
      <div className="space-y-4 pt-6 border-t border-slate-200">
        <h3 className="font-bold text-sm text-slate-950 border-b border-slate-200 pb-2">
          Kênh Liên Hệ & Nút Nổi Trên Website
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Số Hotline (Hiển thị & Gọi) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-azure-600 absolute left-3 top-2.5" />
              <input
                type="text"
                name="hotline"
                defaultValue={initialSettings.hotline}
                required
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Số Điện Thoại Zalo (Nút Chat Zalo) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-blue-500 absolute left-3 top-2.5" />
              <input
                type="text"
                name="zaloPhone"
                defaultValue={initialSettings.zaloPhone}
                required
                placeholder="0904382777"
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Hòm Thư Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                name="email"
                defaultValue={initialSettings.email}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. HỆ THỐNG TRỤ SỞ & ĐIỂM TRỰC CỬA KHẨU                                   */}
      {/* ========================================================================= */}
      <div className="space-y-4 pt-6 border-t border-slate-200">
        <h3 className="font-bold text-sm text-slate-950 border-b border-slate-200 pb-2">
          Hệ Thống Trụ Sở & Điểm Trực Cửa Khẩu (Đồng Bộ Chân Trang & Liên Hệ)
        </h3>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Địa Chỉ Trụ Sở Chính (Móng Cái - Bắc Luân 2) *
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-azure-600 absolute left-3 top-2.5" />
            <input
              type="text"
              name="headquarters"
              defaultValue={initialSettings.headquarters}
              required
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Điểm Trực Lạng Sơn
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-gold-500 absolute left-3 top-2.5" />
              <input
                type="text"
                name="branchLangSon"
                defaultValue={
                  initialSettings.branchLangSon ||
                  initialSettings.borderHuuNghiTanThanh ||
                  "CK Quốc tế Móng Cái & Hữu Nghị, Tân Thanh, Chi Ma"
                }
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Văn Phòng Cảng Hải Phòng
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-azure-500 absolute left-3 top-2.5" />
              <input
                type="text"
                name="branchHaiPhong"
                defaultValue={
                  initialSettings.branchHaiPhong || "Cụm Cảng Đình Vũ, Q. Hải An, TP. Hải Phòng"
                }
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Đầu Mối Biển Đảo Cô Tô
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-emerald-500 absolute left-3 top-2.5" />
              <input
                type="text"
                name="branchCoTo"
                defaultValue={
                  initialSettings.branchCoTo ||
                  initialSettings.portCoTo ||
                  "Bến Vân Đồn / Cẩm Phả & Quần đảo Cô Tô"
                }
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. BẮN THÔNG BÁO BÁO GIÁ VỀ ĐIỆN THOẠI (HƯỚNG DẪN TỪNG BƯỚC CHO NGƯỜI MỚI) */}
      {/* ========================================================================= */}
      <div className="space-y-5 pt-6 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3 className="font-bold text-sm text-slate-950 flex items-center gap-2">
              <BellRing className="w-4 h-4 text-amber-500" />
              <span>Bắn Thông Báo Báo Giá Về Điện Thoại</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Khi khách hàng điền form Báo giá trên web, hệ thống sẽ tự động nhắn tin thông báo ngay lập tức về điện thoại qua kênh bạn chọn bên dưới.
            </p>
          </div>

          <input type="hidden" name="notifyLeadEnabled" value={notifyEnabled ? "true" : "false"} />
          <label className="inline-flex items-center gap-2.5 cursor-pointer self-start sm:self-center px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200/70 transition-colors">
            <input
              type="checkbox"
              checked={notifyEnabled}
              onChange={(e) => setNotifyEnabled(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
            />
            <span className="text-xs font-bold text-slate-900">
              {notifyEnabled ? "Đang bật nhận thông báo" : "Đang tắt thông báo"}
            </span>
          </label>
        </div>

        {/* KÊNH 1: DISCORD (NỔI BẬT KHUYÊN DÙNG) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#5865F2]/[0.04] border-2 border-[#5865F2]/30 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <DiscordLogo />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-950">Discord</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#5865F2] text-white">
                    <Sparkles className="w-3 h-3" />
                    Khuyên dùng · Miễn phí 100%
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Cài đặt nhanh nhất (chỉ mất 1 phút), đăng ký bằng Email, không cần duyệt doanh nghiệp, điện thoại reo chuông ngay khi có khách.
                </p>
              </div>
            </div>
          </div>

          {/* Hướng dẫn từng bước rõ ràng cho người không rành kỹ thuật */}
          <div className="bg-white rounded-xl border border-indigo-100 p-4 space-y-2.5">
            <div className="text-xs font-bold text-[#4752C4]">
              Hướng dẫn 3 bước lấy link dán vào bên dưới:
            </div>
            <ol className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#5865F2]/15 text-[#4752C4] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  Tải app <strong>Discord</strong> về điện thoại (hoặc mở{" "}
                  <span className="font-mono text-slate-900 font-semibold">discord.com</span> trên máy tính), đăng nhập bằng Email. Bấm dấu{" "}
                  <strong>+</strong> ở cột bên trái → chọn <strong>Tạo máy chủ riêng (Create My Own)</strong> → chọn <strong>Dành cho tôi và bạn bè</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#5865F2]/15 text-[#4752C4] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  Bấm vào tên kênh chat (ví dụ <strong>#chung</strong> hoặc <strong>#general</strong>) → bấm biểu tượng{" "}
                  <strong>Bánh răng (Chỉnh sửa kênh / Edit Channel)</strong> → chọn mục <strong>Tích hợp (Integrations)</strong> → chọn{" "}
                  <strong>Webhook</strong> → bấm <strong>Tạo Webhook mới (New Webhook)</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#5865F2]/15 text-[#4752C4] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  Bấm nút <strong>Sao chép URL Webhook (Copy Webhook URL)</strong> → quay lại trang này{" "}
                  <strong>dán vào ô bên dưới</strong> → kéo xuống bấm <strong>Lưu Cấu Hình Website</strong>.
                </span>
              </li>
            </ol>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Dán đường dẫn Webhook Discord vào đây:
            </label>
            <input
              type="text"
              name="notifyDiscordWebhook"
              defaultValue={initialSettings.notifyDiscordWebhook || ""}
              placeholder="Ví dụ: https://discord.com/api/webhooks/123456789/abcdef..."
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-indigo-200 rounded-xl text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-[#5865F2]"
            />
          </div>
        </div>

        {/* CÁC KÊNH KHÁC: TELEGRAM, ZALO, MESSENGER */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* KÊNH 2: TELEGRAM */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <TelegramLogo />
                  <div>
                    <div className="font-bold text-xs text-slate-950">Telegram</div>
                    <div className="text-[11px] text-slate-500">Miễn phí · Ổn định</div>
                  </div>
                </div>
              </div>

              <ol className="space-y-2 text-[11px] text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200/80">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Mở Telegram, gõ tìm <strong className="font-mono">@BotFather</strong> (có dấu tích xanh) → bấm <strong>Start</strong> → nhắn{" "}
                    <span className="font-mono font-semibold">/newbot</span> và đặt tên bot. Telegram sẽ gửi lại đoạn mã <strong>Token</strong> → copy dán vào <strong>Ô 1</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Bấm vào tên bot vừa tạo → nhấn <strong>Start</strong> và nhắn thử 1 câu bất kỳ (hoặc thêm bot vào nhóm chat chung của công ty).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Mở bot <strong className="font-mono">@userinfobot</strong> trên Telegram, bấm <strong>Start</strong> để xem dãy số{" "}
                    <strong>Id</strong> → copy dán vào <strong>Ô 2</strong>.
                  </span>
                </li>
              </ol>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  1. Mã Telegram Bot Token
                </label>
                <input
                  type="text"
                  name="notifyTelegramBotToken"
                  defaultValue={initialSettings.notifyTelegramBotToken || ""}
                  placeholder="Ví dụ: 7123456789:AAH..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  2. Mã Telegram Chat ID
                </label>
                <input
                  type="text"
                  name="notifyTelegramChatId"
                  defaultValue={initialSettings.notifyTelegramChatId || ""}
                  placeholder="Ví dụ: 123456789 hoặc -100..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          </div>

          {/* KÊNH 3: ZALO */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <ZaloLogo />
                  <div>
                    <div className="font-bold text-xs text-slate-950">Zalo</div>
                    <div className="text-[11px] text-slate-500">Qua Zalo OA / Make / n8n</div>
                  </div>
                </div>
              </div>

              <ol className="space-y-2 text-[11px] text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200/80">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Zalo cá nhân không có sẵn nút tạo link miễn phí như Discord, nên cần tài khoản <strong>Zalo OA</strong> hoặc dịch vụ nối tự động (<strong>Make.com / n8n</strong>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Tạo khối <strong>Custom Webhook</strong> trên Make.com / n8n nối tới Zalo của bạn, sau đó bấm <strong>Copy Webhook URL</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Dán đường dẫn vừa copy vào ô bên dưới (hệ thống sẽ gửi sẵn nội dung <span className="font-mono">message</span> &{" "}
                    <span className="font-mono">lead</span>).
                  </span>
                </li>
              </ol>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Dán link Zalo Webhook / Zalo OA URL:
              </label>
              <input
                type="text"
                name="notifyZaloWebhook"
                defaultValue={initialSettings.notifyZaloWebhook || ""}
                placeholder="https://hook.eu2.make.com/... hoặc Zalo OA"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* KÊNH 4: MESSENGER */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <MessengerLogo />
                  <div>
                    <div className="font-bold text-xs text-slate-950">Messenger</div>
                    <div className="text-[11px] text-slate-500">Qua Fanpage / Make / n8n</div>
                  </div>
                </div>
              </div>

              <ol className="space-y-2 text-[11px] text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200/80">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Kết nối Fanpage nhận tin của công ty vào công cụ tự động (<strong>Make.com / n8n / ManyChat</strong>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Tạo đầu nhận <strong>Webhook</strong> trong kịch bản và bấm <strong>Copy đường dẫn URL</strong> mà công cụ cung cấp.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Dán đường dẫn đó vào ô bên dưới, sau đó kéo xuống bấm <strong>Lưu Cấu Hình Website</strong> rồi bấm thử gửi tin.
                  </span>
                </li>
              </ol>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Dán link Messenger Webhook URL:
              </label>
              <input
                type="text"
                name="notifyMessengerWebhook"
                defaultValue={initialSettings.notifyMessengerWebhook || ""}
                placeholder="https://hook.eu2.make.com/... hoặc Graph API"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Nút gửi thử nghiệm */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="font-bold text-xs text-amber-950">Bước cuối: Kiểm tra xem điện thoại đã nhận được tin chưa</span>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Nhớ bấm nút <strong>Lưu Cấu Hình Website</strong> trước khi bấm nút Gửi Thử bên cạnh để kiểm tra các link bạn vừa dán.
            </p>
          </div>
          <button
            type="button"
            onClick={handleTestNotification}
            disabled={testingNotify}
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-colors shadow-xs shrink-0 disabled:opacity-50 flex items-center justify-center gap-1.5"
          >
            {testingNotify ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            <span>{testingNotify ? "Đang gửi thử..." : "Gửi Thử Tin Nhắn Báo Giá"}</span>
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 flex justify-end">
        <Button
          type="submit"
          variant="accent"
          size="lg"
          isLoading={loading}
          className="font-bold tap-press shadow-lg shadow-gold-500/10"
        >
          <Save className="w-4 h-4 mr-2" />
          <span>Lưu Cấu Hình Website</span>
        </Button>
      </div>
    </form>
  );
}
