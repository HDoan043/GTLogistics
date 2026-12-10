"use client";

import React from "react";
import { Camera } from "lucide-react";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";

interface EditableImageOverlayProps {
  label: string;
  currentUrl: string;
  onSelect: (nextUrl: string) => void;
  position?: "top-right" | "top-left" | "bottom-right" | "center";
  compact?: boolean;
}

export function EditableImageOverlay({
  label,
  currentUrl,
  onSelect,
  position = "top-right",
  compact = false,
}: EditableImageOverlayProps) {
  const { isEditing, openImageEditor } = useVisualEdit();

  if (!isEditing) return null;

  const posClass =
    position === "top-left"
      ? "top-2.5 left-2.5"
      : position === "bottom-right"
      ? "bottom-2.5 right-2.5"
      : position === "center"
      ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      : "top-2.5 right-2.5";

  return (
    <button
      type="button"
      data-visual-editable="image"
      data-edit-label={label}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        openImageEditor({ label, currentUrl, onSelect });
      }}
      title={label}
      className={`pointer-events-auto whitespace-nowrap absolute ${posClass} z-40 inline-flex items-center gap-1.5 rounded-full bg-[#061C3B]/90 hover:bg-[#D95B00] text-white border border-amber-300/75 shadow-lg backdrop-blur-sm transition-colors ${
        compact ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-[11px]"
      } font-semibold`}
    >
      <Camera className={compact ? "w-3 h-3 text-amber-300" : "w-3.5 h-3.5 text-amber-300"} strokeWidth={2} />
      <span>{label}</span>
    </button>
  );
}
