"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2, X } from "lucide-react";
import { deleteLead } from "@/modules/leads/actions";

interface DeleteLeadButtonProps {
  leadId: string;
  leadLabel: string;
}

export function DeleteLeadButton({ leadId, leadLabel }: DeleteLeadButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    setDeleting(true);
    setError(null);
    try {
      const res = await deleteLead(leadId);
      if (res.success) {
        setOpen(false);
        router.refresh();
      } else {
        setError(res.message || "Không thể xóa yêu cầu báo giá.");
      }
    } catch {
      setError("Có lỗi xảy ra khi xóa yêu cầu.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        title="Xóa yêu cầu báo giá"
        aria-label={`Xóa yêu cầu báo giá: ${leadLabel}`}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        className="px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span>Xóa</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 text-left"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`delete-lead-title-${leadId}`}
          onClick={() => !deleting && setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3
                id={`delete-lead-title-${leadId}`}
                className="text-base font-extrabold text-slate-900"
              >
                Xác nhận xóa yêu cầu báo giá
              </h3>
              <button
                type="button"
                aria-label="Đóng"
                disabled={deleting}
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Bạn có chắc chắn muốn xóa yêu cầu báo giá của{" "}
              <strong className="text-slate-900">{leadLabel}</strong>? Dữ liệu sẽ bị xóa khỏi hệ thống CRM.
            </p>

            {error && (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirm}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-bold"
              >
                {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{deleting ? "Đang xóa..." : "Xác nhận xóa"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
