"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Save,
  Building2,
  Phone,
  Mail,
  MapPin,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  BellRing,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { updateSiteSettings } from "@/modules/settings/actions";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";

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
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(
    initialSettings.notifyLeadEnabled === "true" || initialSettings.notifyLeadEnabled === "1"
  );
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [companyName, setCompanyName] = useState(initialSettings.companyName || "");
  const [companyNameEn, setCompanyNameEn] = useState(
    initialSettings.companyNameEn || "GT LOGISTICS CO., LTD"
  );
  const [companyNameZh, setCompanyNameZh] = useState(
    initialSettings.companyNameZh || "GT 物流有限责任公司"
  );
  const [tagline, setTagline] = useState(initialSettings.tagline || "");
  const [taglineEn, setTaglineEn] = useState(
    initialSettings.taglineEn ||
      "Vietnam–China Cross-Border Freight & Co To Island Shipping"
  );
  const [taglineZh, setTaglineZh] = useState(
    initialSettings.taglineZh || "中越跨境陆运 · 正规清关 · 姑苏海岛船运"
  );
  const [headquarters, setHeadquarters] = useState(initialSettings.headquarters || "");
  const [headquartersEn, setHeadquartersEn] = useState(
    initialSettings.headquartersEn ||
      "No. 39-41 Vinhomes Golden Avenue, Bac Luan 2 Gate, Mong Cai, Quang Ninh"
  );
  const [headquartersZh, setHeadquartersZh] = useState(
    initialSettings.headquartersZh ||
      "广宁省芒街市北仑二桥口岸 Vinhomes Golden Avenue DLTC 39-41 号"
  );
  const manualRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    setCompanyName(initialSettings.companyName || "");
    setCompanyNameEn(initialSettings.companyNameEn || "GT LOGISTICS CO., LTD");
    setCompanyNameZh(initialSettings.companyNameZh || "GT 物流有限责任公司");
    setTagline(initialSettings.tagline || "");
    setTaglineEn(
      initialSettings.taglineEn ||
        "Vietnam–China Cross-Border Freight & Co To Island Shipping"
    );
    setTaglineZh(
      initialSettings.taglineZh || "中越跨境陆运 · 正规清关 · 姑苏海岛船运"
    );
    setHeadquarters(initialSettings.headquarters || "");
    setHeadquartersEn(
      initialSettings.headquartersEn ||
        "No. 39-41 Vinhomes Golden Avenue, Bac Luan 2 Gate, Mong Cai, Quang Ninh"
    );
    setHeadquartersZh(
      initialSettings.headquartersZh ||
        "广宁省芒街市北仑二桥口岸 Vinhomes Golden Avenue DLTC 39-41 号"
    );
    manualRef.current.clear();
  }, [initialSettings]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    const formData = new FormData(e.currentTarget);
    const res = await updateSiteSettings(formData);
    setLoading(false);

    if (res.success) {
      setFeedback({ type: "success", text: res.message });
      router.refresh();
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
                value={companyName}
                onChange={(e) => {
                  const val = e.target.value;
                  const prevVi = companyName;
                  setCompanyName(val);
                  if (!manualRef.current.has("companyNameEn")) {
                    setCompanyNameEn((prev) => (!prev.trim() || prev === prevVi ? val : prev));
                  }
                  if (!manualRef.current.has("companyNameZh")) {
                    setCompanyNameZh((prev) => (!prev.trim() || prev === prevVi ? val : prev));
                  }
                }}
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
            <LocalizedSettingTripletGroup
              nameVi="legalRep"
              nameEn="legalRepEn"
              nameZh="legalRepZh"
              labelVi="Đại Diện Pháp Luật (VI) *"
              labelEn="Đại Diện (EN)"
              labelZh="Đại Diện (中文)"
              defaultVi={initialSettings.legalRep || "Lê Thanh Tâm"}
              defaultEn={initialSettings.legalRepEn || "Le Thanh Tam"}
              defaultZh={initialSettings.legalRepZh || "黎清心"}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Khẩu Hiệu / Slogan (Tiếng Việt)
          </label>
          <input
            type="text"
            name="tagline"
            value={tagline}
            onChange={(e) => {
              const val = e.target.value;
              const prevVi = tagline;
              setTagline(val);
              if (!manualRef.current.has("taglineEn")) {
                setTaglineEn((prev) => (!prev.trim() || prev === prevVi ? val : prev));
              }
              if (!manualRef.current.has("taglineZh")) {
                setTaglineZh((prev) => (!prev.trim() || prev === prevVi ? val : prev));
              }
            }}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Tên Doanh Nghiệp (Tiếng Anh - EN)
            </label>
            <input
              type="text"
              name="companyNameEn"
              value={companyNameEn}
              onChange={(e) => {
                manualRef.current.add("companyNameEn");
                setCompanyNameEn(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Tên Doanh Nghiệp (Tiếng Trung - 中文)
            </label>
            <input
              type="text"
              name="companyNameZh"
              value={companyNameZh}
              onChange={(e) => {
                manualRef.current.add("companyNameZh");
                setCompanyNameZh(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Khẩu Hiệu / Slogan (Tiếng Anh - EN)
            </label>
            <input
              type="text"
              name="taglineEn"
              value={taglineEn}
              onChange={(e) => {
                manualRef.current.add("taglineEn");
                setTaglineEn(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Khẩu Hiệu / Slogan (Tiếng Trung - 中文)
            </label>
            <input
              type="text"
              name="taglineZh"
              value={taglineZh}
              onChange={(e) => {
                manualRef.current.add("taglineZh");
                setTaglineZh(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
            />
          </div>
        </div>

        <SettingsLogoField defaultLogo={initialSettings.logoUrl || "/images/gt_logo.webp"} />
      </div>

      {/* ========================================================================= */}
      {/* 2. KÊNH LIÊN HỆ & NÚT NỔI                                                 */}
      {/* ========================================================================= */}
      <div className="space-y-4 pt-6 border-t border-slate-200">
        <h3 className="font-bold text-sm text-slate-950 border-b border-slate-200 pb-2">
          Kênh Liên Hệ & Nút Nổi Trên Website
        </h3>

        {/* Keep operational dispatch hotline separate from corporate legal phone so edits don't overwrite each other */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Số Hotline Liên Hệ Điều Vận (Header, Nút Gọi Nổi, Đặt Đơn) *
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
              Số Điện Thoại Doanh Nghiệp / Pháp Nhân (Chân trang, Hồ sơ Pháp nhân &amp; PDF) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-emerald-600 absolute left-3 top-2.5" />
              <input
                type="text"
                name="companyPhone"
                defaultValue={initialSettings.companyPhone || initialSettings.phone || initialSettings.hotline}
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
        <p className="text-[11px] text-slate-600 bg-azure-50/70 border border-azure-200/70 rounded-xl px-3.5 py-2.5">
          Gợi ý: Các dòng thông tin pháp nhân bổ sung hoặc ẩn/hiện trường pháp nhân mặc định có thể thêm, sửa, xóa trực tiếp trong{" "}
          <Link href="/admin/content" className="font-bold text-azure-700 hover:underline">
            Visual Studio (/admin/content)
          </Link>{" "}
          và sẽ tự động đồng bộ giữa Cấu hình, Chân trang, Trang Liên hệ &amp; Hồ sơ PDF.
        </p>
        <LocalizedSettingTripletGroup
          nameVi="workingHours"
          nameEn="workingHoursEn"
          nameZh="workingHoursZh"
          labelVi="Thời Gian Làm Việc / Trực Cửa Khẩu (Tiếng Việt - VI)"
          labelEn="Thời Gian Làm Việc (Tiếng Anh - EN)"
          labelZh="Thời Gian Làm Việc (Tiếng Trung - 中文)"
          defaultVi={
            initialSettings.workingHours ||
            "Thứ Hai – Chủ Nhật: 07:30 – 18:30 (Trực hiện trường cửa khẩu 24/7)"
          }
          defaultEn={
            initialSettings.workingHoursEn ||
            "Mon – Sun: 07:30 – 18:30 (24/7 Border Gate Dispatch)"
          }
          defaultZh={
            initialSettings.workingHoursZh ||
            "周一至周日 07:30 – 18:30（口岸现场团队 24/7 全天候值守）"
          }
        />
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
              value={headquarters}
              onChange={(e) => {
                const val = e.target.value;
                const prevVi = headquarters;
                setHeadquarters(val);
                if (!manualRef.current.has("headquartersEn")) {
                  setHeadquartersEn((prev) => (!prev.trim() || prev === prevVi ? val : prev));
                }
                if (!manualRef.current.has("headquartersZh")) {
                  setHeadquartersZh((prev) => (!prev.trim() || prev === prevVi ? val : prev));
                }
              }}
              required
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Địa Chỉ Trụ Sở (Tiếng Anh - EN)
            </label>
            <input
              type="text"
              name="headquartersEn"
              value={headquartersEn}
              onChange={(e) => {
                manualRef.current.add("headquartersEn");
                setHeadquartersEn(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Địa Chỉ Trụ Sở (Tiếng Trung - 中文)
            </label>
            <input
              type="text"
              name="headquartersZh"
              value={headquartersZh}
              onChange={(e) => {
                manualRef.current.add("headquartersZh");
                setHeadquartersZh(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white"
            />
          </div>
        </div>

        <div className="space-y-4">
          <LocalizedSettingTripletGroup
            nameVi="branchLangSon"
            nameEn="branchLangSonEn"
            nameZh="branchLangSonZh"
            labelVi="Điểm Trực Lạng Sơn (Tiếng Việt - VI)"
            labelEn="Điểm Trực Lạng Sơn (Tiếng Anh - EN)"
            labelZh="Điểm Trực Lạng Sơn (Tiếng Trung - 中文)"
            defaultVi={
              initialSettings.branchLangSon ||
              initialSettings.borderHuuNghiTanThanh ||
              "Khu vực Cửa khẩu Quốc tế Hữu Nghị, Tân Thanh, Chi Ma (Tỉnh Lạng Sơn)"
            }
            defaultEn={
              initialSettings.branchLangSonEn ||
              "Huu Nghi International Gate, Tan Thanh & Chi Ma Border Area, Lang Son Province"
            }
            defaultZh={
              initialSettings.branchLangSonZh ||
              "谅山省友谊关、新清、峙马国际口岸驻地办公室"
            }
          />
          <LocalizedSettingTripletGroup
            nameVi="branchHaiPhong"
            nameEn="branchHaiPhongEn"
            nameZh="branchHaiPhongZh"
            labelVi="Văn Phòng Cảng Hải Phòng (Tiếng Việt - VI)"
            labelEn="Văn Phòng Cảng Hải Phòng (Tiếng Anh - EN)"
            labelZh="Văn Phòng Cảng Hải Phòng (Tiếng Trung - 中文)"
            defaultVi={
              initialSettings.branchHaiPhong || "Khu vực Cụm Cảng Đình Vũ, Quận Hải An, TP. Hải Phòng"
            }
            defaultEn={
              initialSettings.branchHaiPhongEn ||
              "Dinh Vu Port Cluster, Hai An District, Hai Phong City"
            }
            defaultZh={
              initialSettings.branchHaiPhongZh || "海防市海安郡亭武港口群驻地办事处"
            }
          />
          <LocalizedSettingTripletGroup
            nameVi="branchCoTo"
            nameEn="branchCoToEn"
            nameZh="branchCoToZh"
            labelVi="Đầu Mối Biển Đảo Cô Tô (Tiếng Việt - VI)"
            labelEn="Đầu Mối Biển Đảo Cô Tô (Tiếng Anh - EN)"
            labelZh="Đầu Mối Biển Đảo Cô Tô (Tiếng Trung - 中文)"
            defaultVi={
              initialSettings.branchCoTo ||
              initialSettings.portCoTo ||
              "Khu vực cảng bến đất liền Vân Đồn / Cẩm Phả & Huyện đảo Cô Tô, Tỉnh Quảng Ninh"
            }
            defaultEn={
              initialSettings.branchCoToEn ||
              "Van Don / Cam Pha Mainland Piers & Co To Archipelago, Quang Ninh"
            }
            defaultZh={
              initialSettings.branchCoToZh || "广宁省云屯 / 锦普陆地码头及姑苏群岛驻岛联络站"
            }
          />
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

        {/* KÊNH 1: DISCORD */}
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <DiscordLogo />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-950">Discord</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Nhận thông báo trực tiếp qua kênh nội bộ Discord bằng Webhook URL.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-2.5">
            <div className="text-xs font-bold text-slate-900">
              Cách thiết lập đường dẫn Webhook:
            </div>
            <ol className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  Mở ứng dụng <strong>Discord</strong>, truy cập máy chủ làm việc của công ty hoặc tạo kênh nhận báo giá riêng.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  Vào mục <strong>Chỉnh sửa kênh (Edit Channel)</strong> → <strong>Tích hợp (Integrations)</strong> →{" "}
                  <strong>Webhook</strong> → <strong>Tạo Webhook mới (New Webhook)</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  Chọn <strong>Sao chép URL Webhook (Copy Webhook URL)</strong> rồi dán vào ô bên dưới và lưu cấu hình.
                </span>
              </li>
            </ol>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Đường dẫn Webhook Discord:
            </label>
            <input
              type="text"
              name="notifyDiscordWebhook"
              defaultValue={initialSettings.notifyDiscordWebhook || ""}
              placeholder="https://discord.com/api/webhooks/..."
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-azure-500"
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
                    <div className="text-[11px] text-slate-500">Qua Bot Telegram</div>
                  </div>
                </div>
              </div>

              <ol className="space-y-2 text-[11px] text-slate-700 leading-relaxed bg-white p-3 rounded-xl border border-slate-200/80">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Mở Telegram, tìm <strong className="font-mono">@BotFather</strong> → nhắn{" "}
                    <span className="font-mono font-semibold">/newbot</span> để nhận mã <strong>Token</strong> điền vào <strong>Ô 1</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Mở bot vừa tạo và nhấn <strong>Start</strong> (hoặc thêm bot vào nhóm chat điều vận của công ty).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Mở <strong className="font-mono">@userinfobot</strong>, nhấn <strong>Start</strong> để lấy{" "}
                    <strong>Id</strong> điền vào <strong>Ô 2</strong>.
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
                  placeholder="7123456789:AAH..."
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
                  placeholder="123456789 hoặc -100..."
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
                    Kết nối tài khoản <strong>Zalo OA</strong> hoặc dịch vụ chuyển tiếp (<strong>Make.com / n8n</strong>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Tạo điểm nhận <strong>Custom Webhook</strong> nối tới Zalo và sao chép URL Webhook.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Dán đường dẫn vào ô bên dưới để tự động nhận thông tin yêu cầu báo giá.
                  </span>
                </li>
              </ol>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Đường dẫn Zalo Webhook / Zalo OA URL:
              </label>
              <input
                type="text"
                name="notifyZaloWebhook"
                defaultValue={initialSettings.notifyZaloWebhook || ""}
                placeholder="https://hook.eu2.make.com/..."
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
                    Kết nối Fanpage nhận tin của công ty qua công cụ tự động (<strong>Make.com / n8n / ManyChat</strong>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Tạo đầu nhận <strong>Webhook</strong> và sao chép đường dẫn URL nhận thông báo.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Dán đường dẫn vào ô bên dưới và bấm <strong>Lưu Cấu Hình Website</strong>.
                  </span>
                </li>
              </ol>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Đường dẫn Messenger Webhook URL:
              </label>
              <input
                type="text"
                name="notifyMessengerWebhook"
                defaultValue={initialSettings.notifyMessengerWebhook || ""}
                placeholder="https://hook.eu2.make.com/..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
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

function SettingsLogoField({ defaultLogo }: { defaultLogo: string }) {
  const [logoUrl, setLogoUrl] = useState(defaultLogo);
  const [pickerOpen, setPickerOpen] = useState(false);
  return (
    <div className="pt-2">
      <label className="block text-xs font-bold text-slate-700 mb-1.5">
        Logo Thương Hiệu Website (Hiển thị ở Header, Chân trang & PDF)
      </label>
      <input type="hidden" name="logoUrl" value={logoUrl} />
      <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50">
        <div className="h-12 px-3 rounded-lg bg-[#061C3B] flex items-center justify-center shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoUrl} alt="Logo GT Logistics" className="h-9 w-auto object-contain" />
        </div>
        <div className="flex-1 min-w-0 text-xs font-mono text-slate-600 truncate">
          {logoUrl}
        </div>
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-maritime hover:bg-cobalt text-white text-xs font-semibold shrink-0 transition-colors"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Đổi Logo</span>
        </button>
      </div>
      {pickerOpen && (
        <MediaPickerModal
          isOpen
          onClose={() => setPickerOpen(false)}
          onSelect={(url) => setLogoUrl(url)}
        />
      )}
    </div>
  );
}

function LocalizedSettingTripletGroup({
  nameVi,
  nameEn,
  nameZh,
  labelVi,
  labelEn,
  labelZh,
  defaultVi,
  defaultEn,
  defaultZh,
}: {
  nameVi: string;
  nameEn: string;
  nameZh: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  defaultVi: string;
  defaultEn: string;
  defaultZh: string;
}) {
  const [vi, setVi] = useState(defaultVi);
  const [en, setEn] = useState(defaultEn);
  const [zh, setZh] = useState(defaultZh);
  const manualRef = useRef<Set<"en" | "zh">>(new Set());

  return (
    <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">{labelVi}</label>
        <input
          type="text"
          name={nameVi}
          value={vi}
          onChange={(e) => {
            const val = e.target.value;
            const prevVi = vi;
            setVi(val);
            if (!manualRef.current.has("en")) {
              setEn((prev) => (!prev.trim() || prev === prevVi ? val : prev));
            }
            if (!manualRef.current.has("zh")) {
              setZh((prev) => (!prev.trim() || prev === prevVi ? val : prev));
            }
          }}
          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500 font-medium"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">{labelEn}</label>
          <input
            type="text"
            name={nameEn}
            value={en}
            onChange={(e) => {
              manualRef.current.add("en");
              setEn(e.target.value);
            }}
            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">{labelZh}</label>
          <input
            type="text"
            name={nameZh}
            value={zh}
            onChange={(e) => {
              manualRef.current.add("zh");
              setZh(e.target.value);
            }}
            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-azure-500"
          />
        </div>
      </div>
    </div>
  );
}
