"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { LocalizedText, VisualStudioBundle } from "@/modules/content/types";
import type { Locale } from "@/lib/i18n/types";

export interface TextEditRequest {
  kind: "localized" | "plain";
  label: string;
  initialLocalized?: LocalizedText;
  initialPlain?: string;
  multiline?: boolean;
  syncHint?: string;
  onSaveLocalized?: (next: LocalizedText) => void;
  onSavePlain?: (next: string) => void;
}

export interface ImageEditRequest {
  label: string;
  currentUrl: string;
  onSelect: (nextUrl: string) => void;
}

export interface StructuredFieldDef {
  key: string;
  label: string;
  type: "text" | "textarea" | "localized" | "localizedTextarea" | "image" | "select";
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
}

export interface StructuredEditRequest<T = any> {
  title: string;
  subtitle?: string;
  fields: StructuredFieldDef[];
  initialValue: T;
  onSave: (nextValue: T) => void;
}

interface VisualEditContextValue {
  isEditing: boolean;
  activeLocale: Locale;
  syncAllLocales: boolean;
  bundle: VisualStudioBundle | null;
  updateBundle: (updater: (prev: VisualStudioBundle) => VisualStudioBundle) => void;
  textRequest: TextEditRequest | null;
  openTextEditor: (req: TextEditRequest) => void;
  closeTextEditor: () => void;
  imageRequest: ImageEditRequest | null;
  openImageEditor: (req: ImageEditRequest) => void;
  closeImageEditor: () => void;
  structuredRequest: StructuredEditRequest | null;
  openStructuredEditor: <T = any>(req: StructuredEditRequest<T>) => void;
  closeStructuredEditor: () => void;
  confirmDelete: {
    label: string;
    onConfirm: () => void;
  } | null;
  openDeleteConfirm: (label: string, onConfirm: () => void) => void;
  closeDeleteConfirm: () => void;
}

const VisualEditContext = createContext<VisualEditContextValue>({
  isEditing: false,
  activeLocale: "vi",
  syncAllLocales: false,
  bundle: null,
  updateBundle: () => {},
  textRequest: null,
  openTextEditor: () => {},
  closeTextEditor: () => {},
  imageRequest: null,
  openImageEditor: () => {},
  closeImageEditor: () => {},
  structuredRequest: null,
  openStructuredEditor: () => {},
  closeStructuredEditor: () => {},
  confirmDelete: null,
  openDeleteConfirm: () => {},
  closeDeleteConfirm: () => {},
});

export function VisualEditProvider({
  children,
  bundle = null,
  activeLocale,
  onChangeBundle = () => {},
  syncAllLocales = false,
}: {
  children: React.ReactNode;
  bundle?: VisualStudioBundle | null;
  activeLocale: Locale;
  onChangeBundle?: (updater: (prev: VisualStudioBundle) => VisualStudioBundle) => void;
  syncAllLocales?: boolean;
}) {
  const [textRequest, setTextRequest] = useState<TextEditRequest | null>(null);
  const [imageRequest, setImageRequest] = useState<ImageEditRequest | null>(null);
  const [structuredRequest, setStructuredRequest] = useState<StructuredEditRequest | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ label: string; onConfirm: () => void } | null>(
    null
  );

  const openTextEditor = useCallback((req: TextEditRequest) => setTextRequest(req), []);
  const closeTextEditor = useCallback(() => setTextRequest(null), []);
  const openImageEditor = useCallback((req: ImageEditRequest) => setImageRequest(req), []);
  const closeImageEditor = useCallback(() => setImageRequest(null), []);
  const openStructuredEditor = useCallback(
    <T = any,>(req: StructuredEditRequest<T>) => setStructuredRequest(req as StructuredEditRequest),
    []
  );
  const closeStructuredEditor = useCallback(() => setStructuredRequest(null), []);
  const openDeleteConfirm = useCallback(
    (label: string, onConfirm: () => void) => setConfirmDelete({ label, onConfirm }),
    []
  );
  const closeDeleteConfirm = useCallback(() => setConfirmDelete(null), []);

  return (
    <VisualEditContext.Provider
      value={{
        isEditing: true,
        activeLocale,
        syncAllLocales,
        bundle,
        updateBundle: onChangeBundle,
        textRequest,
        openTextEditor,
        closeTextEditor,
        imageRequest,
        openImageEditor,
        closeImageEditor,
        structuredRequest,
        openStructuredEditor,
        closeStructuredEditor,
        confirmDelete,
        openDeleteConfirm,
        closeDeleteConfirm,
      }}
    >
      {children}
    </VisualEditContext.Provider>
  );
}

export function useVisualEdit() {
  return useContext(VisualEditContext);
}
