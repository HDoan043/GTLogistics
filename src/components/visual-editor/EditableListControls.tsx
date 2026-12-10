"use client";

import React from "react";
import { ArrowUp, ArrowDown, Pencil, Plus, Trash2 } from "lucide-react";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";

export function EditableItemActions({
  itemLabel,
  index,
  total,
  canDelete = true,
  onEdit,
  onMoveUp,
  onMoveDown,
  onDelete,
  dark = false,
}: {
  itemLabel: string;
  index: number;
  total: number;
  canDelete?: boolean;
  onEdit?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onDelete?: () => void;
  dark?: boolean;
}) {
  const { isEditing, openDeleteConfirm } = useVisualEdit();
  if (!isEditing) return null;

  const baseBg = dark
    ? "bg-[#061C3B]/95 border-white/25 text-white"
    : "bg-white/95 border-slate-300 text-maritime";

  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      className={`pointer-events-auto inline-flex items-center gap-1 rounded-full border px-1.5 py-1 shadow-md backdrop-blur-sm ${baseBg}`}
    >
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          title={`Sửa ${itemLabel}`}
          className="p-1 rounded-full hover:bg-amber-500 hover:text-white transition-colors"
        >
          <Pencil className="w-3 h-3" strokeWidth={2} />
        </button>
      )}
      {onMoveUp && index > 0 && (
        <button
          type="button"
          onClick={onMoveUp}
          title="Di chuyển lên"
          className="p-1 rounded-full hover:bg-cobalt hover:text-white transition-colors"
        >
          <ArrowUp className="w-3 h-3" strokeWidth={2} />
        </button>
      )}
      {onMoveDown && index < total - 1 && (
        <button
          type="button"
          onClick={onMoveDown}
          title="Di chuyển xuống"
          className="p-1 rounded-full hover:bg-cobalt hover:text-white transition-colors"
        >
          <ArrowDown className="w-3 h-3" strokeWidth={2} />
        </button>
      )}
      {onDelete && canDelete && total > 1 && (
        <button
          type="button"
          onClick={() => openDeleteConfirm(itemLabel, onDelete)}
          title={`Xóa ${itemLabel}`}
          className="p-1 rounded-full text-rose-500 hover:bg-rose-600 hover:text-white transition-colors"
        >
          <Trash2 className="w-3 h-3" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}

export function EditableAddButton({
  label,
  onClick,
  dark = false,
  className = "",
}: {
  label: string;
  onClick: () => void;
  dark?: boolean;
  className?: string;
}) {
  const { isEditing } = useVisualEdit();
  if (!isEditing) return null;

  return (
    <button
      type="button"
      data-visual-editable="add"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      className={`pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-dashed transition-all shadow-xs ${
        dark
          ? "bg-white/10 border-amber-300/70 text-amber-200 hover:bg-amber-500 hover:text-white hover:border-amber-500"
          : "bg-amber-50/90 border-amber-400 text-[#B34A00] hover:bg-[#D95B00] hover:text-white hover:border-[#D95B00]"
      } ${className}`}
    >
      <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
      <span>{label}</span>
    </button>
  );
}
