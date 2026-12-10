"use client";

import React from "react";
import { Pencil } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { tLoc } from "@/data/site-content";
import type { LocalizedText } from "@/modules/content/types";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";

interface EditableTextProps {
  value: LocalizedText | string;
  label: string;
  multiline?: boolean;
  plainText?: boolean;
  syncHint?: string;
  onSaveLocalized?: (next: LocalizedText) => void;
  onSavePlain?: (next: string) => void;
}

export function EditableText({
  value,
  label,
  multiline = false,
  plainText = false,
  syncHint,
  onSaveLocalized,
  onSavePlain,
}: EditableTextProps) {
  const { locale } = useLanguage();
  const { isEditing, openTextEditor } = useVisualEdit();

  const resolvedLocalized: LocalizedText =
    typeof value === "string"
      ? { vi: value, en: value, zh: value }
      : value || { vi: "", en: "", zh: "" };

  const displayStr = typeof value === "string" ? value : tLoc(resolvedLocalized, locale);

  if (!isEditing) {
    return <>{displayStr}</>;
  }

  const handleOpen = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (plainText || typeof value === "string") {
      openTextEditor({
        kind: "plain",
        label,
        initialPlain: typeof value === "string" ? value : resolvedLocalized.vi,
        multiline,
        syncHint,
        onSavePlain,
      });
    } else {
      openTextEditor({
        kind: "localized",
        label,
        initialLocalized: resolvedLocalized,
        multiline,
        syncHint,
        onSaveLocalized,
      });
    }
  };

  return (
    <span
      role="button"
      tabIndex={0}
      data-visual-editable="text"
      data-edit-label={label}
      title={`Bấm để sửa: ${label}`}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleOpen(e);
        }
      }}
      className="group/edit relative inline cursor-pointer rounded-sm underline decoration-amber-400/40 decoration-dashed decoration-1 underline-offset-4 hover:no-underline hover:outline-2 hover:outline-amber-400 hover:bg-amber-400/15 transition-all"
    >
      <span>{displayStr || `[Nhập ${label}]`}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-500 text-white align-middle opacity-0 group-hover/edit:opacity-100 group-focus-visible/edit:opacity-100 transition-opacity shadow-xs"
      >
        <Pencil className="w-2.5 h-2.5" strokeWidth={2.2} />
      </span>
    </span>
  );
}
