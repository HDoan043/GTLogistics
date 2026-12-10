"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { changeAdminPassword } from "@/modules/auth/actions";

interface ChangePasswordFormProps {
  adminEmail: string;
  adminName: string;
}

interface PasswordInputFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  show: boolean;
  onToggleShow: () => void;
  autoComplete: string;
  helperText?: string;
}

function PasswordInputField({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  show,
  onToggleShow,
  autoComplete,
  helperText,
}: PasswordInputFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-slate-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className="w-full pl-9 pr-16 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-azure-500 focus:bg-white font-mono"
        />
        <button
          type="button"
          onClick={onToggleShow}
          aria-label={show ? `Ẩn ${label}` : `Hiện ${label}`}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 px-1.5 py-0.5 rounded cursor-pointer"
        >
          {show ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Ẩn</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Hiện</span>
            </>
          )}
        </button>
      </div>
      {helperText && <p className="text-[11px] text-slate-500 mt-1">{helperText}</p>}
    </div>
  );
}

export function ChangePasswordForm({ adminEmail, adminName }: ChangePasswordFormProps) {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!currentPassword) {
      setFeedback({ type: "error", text: "Vui lòng nhập mật khẩu hiện tại." });
      return;
    }
    if (newPassword.length < 8) {
      setFeedback({ type: "error", text: "Mật khẩu mới phải có ít nhất 8 ký tự." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({
        type: "error",
        text: "Mật khẩu xác nhận không khớp với mật khẩu mới.",
      });
      return;
    }
    if (newPassword === currentPassword) {
      setFeedback({
        type: "error",
        text: "Mật khẩu mới phải khác mật khẩu hiện tại.",
      });
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("currentPassword", currentPassword);
      formData.append("newPassword", newPassword);
      formData.append("confirmPassword", confirmPassword);

      const res = await changeAdminPassword(formData);
      if (res.success) {
        setFeedback({ type: "success", text: res.message });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setShowCurrent(false);
        setShowNew(false);
        setShowConfirm(false);
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.message });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Không thể kết nối máy chủ để đổi mật khẩu. Vui lòng thử lại.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-azure-50 text-azure-700 border border-azure-200 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base text-slate-950">
              Bảo Mật &amp; Đổi Mật Khẩu Tài Khoản
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Cập nhật mật khẩu đăng nhập trang quản trị. Tên đăng nhập được giữ cố định để đảm bảo an toàn vận hành.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4 text-azure-600 shrink-0" />
          <div className="leading-tight">
            <span className="font-bold text-slate-800 block">{adminName}</span>
            <span className="text-[11px] text-slate-500 font-mono">{adminEmail}</span>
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

      <div className="space-y-4">
        <div className="max-w-md">
          <PasswordInputField
            id="currentPassword"
            name="currentPassword"
            label="Mật khẩu hiện tại *"
            placeholder="Nhập mật khẩu đang dùng..."
            value={currentPassword}
            onChange={setCurrentPassword}
            show={showCurrent}
            onToggleShow={() => setShowCurrent((v) => !v)}
            autoComplete="current-password"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PasswordInputField
            id="newPassword"
            name="newPassword"
            label="Mật khẩu mới *"
            placeholder="Nhập mật khẩu mới (tối thiểu 8 ký tự)..."
            value={newPassword}
            onChange={setNewPassword}
            show={showNew}
            onToggleShow={() => setShowNew((v) => !v)}
            autoComplete="new-password"
            helperText="Tối thiểu 8 ký tự, nên kết hợp chữ cái và chữ số."
          />

          <PasswordInputField
            id="confirmPassword"
            name="confirmPassword"
            label="Nhập lại mật khẩu mới *"
            placeholder="Xác nhận lại mật khẩu mới..."
            value={confirmPassword}
            onChange={setConfirmPassword}
            show={showConfirm}
            onToggleShow={() => setShowConfirm((v) => !v)}
            autoComplete="new-password"
            helperText={
              confirmPassword && confirmPassword !== newPassword
                ? "Mật khẩu nhập lại chưa khớp."
                : undefined
            }
          />
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 flex justify-end">
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={loading}
          className="font-bold tap-press cursor-pointer"
        >
          <KeyRound className="w-4 h-4 mr-2" />
          <span>{loading ? "Đang cập nhật..." : "Cập Nhật Mật Khẩu"}</span>
        </Button>
      </div>
    </form>
  );
}
