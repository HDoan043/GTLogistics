"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Check, AlertTriangle, RefreshCw, Image as ImageIcon } from "lucide-react";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { syncLocalizedAllLanguages, syncLocalizedWithBaseline } from "@/modules/content/sync";
import type { LocalizedText } from "@/modules/content/types";
import type { Locale } from "@/lib/i18n/types";

const LANG_TABS: Array<{ code: Locale; label: string }> = [
  { code: "vi", label: "Tiếng Việt" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
];

export function VisualEditorModals() {
  const {
    activeLocale,
    syncAllLocales,
    textRequest,
    closeTextEditor,
    imageRequest,
    closeImageEditor,
    structuredRequest,
    closeStructuredEditor,
    confirmDelete,
    closeDeleteConfirm,
  } = useVisualEdit();

  // Text modal state
  const [textTab, setTextTab] = useState<Locale>("vi");
  const [locDraft, setLocDraft] = useState<LocalizedText>({ vi: "", en: "", zh: "" });
  const initialLocRef = useRef<LocalizedText>({ vi: "", en: "", zh: "" });
  const [plainDraft, setPlainDraft] = useState("");

  useEffect(() => {
    if (!textRequest) return;
    setTextTab(activeLocale);
    if (textRequest.kind === "localized") {
      const snap = {
        vi: textRequest.initialLocalized?.vi || "",
        en: textRequest.initialLocalized?.en || "",
        zh: textRequest.initialLocalized?.zh || "",
      };
      initialLocRef.current = snap;
      setLocDraft(snap);
    } else {
      setPlainDraft(textRequest.initialPlain || "");
    }
  }, [textRequest, activeLocale]);

  // Structured item modal state
  const [itemDraft, setItemDraft] = useState<Record<string, any>>({});
  const initialStructRef = useRef<Record<string, any>>({});
  const [nestedImgField, setNestedImgField] = useState<string | null>(null);
  const [structuredTab, setStructuredTab] = useState<Locale>("vi");

  useEffect(() => {
    if (!structuredRequest) return;
    setStructuredTab(activeLocale);
    const cloned = JSON.parse(JSON.stringify(structuredRequest.initialValue || {}));
    initialStructRef.current = JSON.parse(JSON.stringify(cloned));
    setItemDraft(cloned);
    setNestedImgField(null);
  }, [structuredRequest, activeLocale]);

  const handleSaveText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textRequest) return;
    if (textRequest.kind === "plain") {
      textRequest.onSavePlain?.(plainDraft);
    } else {
      const synced = syncAllLocales
        ? syncLocalizedAllLanguages(initialLocRef.current, locDraft, textTab)
        : syncLocalizedWithBaseline(initialLocRef.current, locDraft);
      textRequest.onSaveLocalized?.(synced);
    }
    closeTextEditor();
  };

  const handleSaveStructured = (e: React.FormEvent) => {
    e.preventDefault();
    if (!structuredRequest) return;
    const syncedDraft: Record<string, any> = { ...itemDraft };
    for (const field of structuredRequest.fields) {
      if (field.type === "localized" || field.type === "localizedTextarea") {
        const initField = initialStructRef.current?.[field.key];
        const nextField = syncedDraft[field.key];
        if (nextField && typeof nextField === "object") {
          const baseObj =
            initField && typeof initField === "object"
              ? initField
              : { vi: String(initField || ""), en: "", zh: "" };
          const nextObj = {
            vi: String(nextField.vi || ""),
            en: String(nextField.en || ""),
            zh: String(nextField.zh || ""),
          };
          syncedDraft[field.key] = syncAllLocales
            ? syncLocalizedAllLanguages(baseObj, nextObj, structuredTab)
            : syncLocalizedWithBaseline(baseObj, nextObj);
        }
      }
    }
    structuredRequest.onSave(syncedDraft);
    closeStructuredEditor();
  };

  return (
    <>
      {/* 1. TEXT / LOCALIZED TEXT QUICK POPOVER MODAL */}
      {textRequest && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeTextEditor}
        >
          <form
            onSubmit={handleSaveText}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900"
          >
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-cobalt">
                  Chỉnh sửa trực tiếp
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-maritime">
                  {textRequest.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeTextEditor}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-maritime"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {textRequest.syncHint && (
                <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 flex items-start gap-2">
                  <RefreshCw className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                  <span>{textRequest.syncHint}</span>
                </div>
              )}

              {textRequest.kind === "localized" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
                      {LANG_TABS.map((t) => (
                        <button
                          key={t.code}
                          type="button"
                          onClick={() => setTextTab(t.code)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                            textTab === t.code
                              ? "bg-maritime text-white shadow-xs"
                              : "text-slate-600 hover:text-maritime"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {textTab !== "vi" && !locDraft[textTab] && locDraft.vi && (
                      <button
                        type="button"
                        onClick={() =>
                          setLocDraft((prev) => ({ ...prev, [textTab]: prev.vi }))
                        }
                        className="text-[11px] font-semibold text-cobalt hover:underline"
                      >
                        Chép từ Tiếng Việt
                      </button>
                    )}
                  </div>

                  {textRequest.multiline ? (
                    <textarea
                      rows={4}
                      autoFocus
                      value={locDraft[textTab] || ""}
                      onChange={(e) =>
                        setLocDraft((prev) => ({ ...prev, [textTab]: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cobalt"
                    />
                  ) : (
                    <input
                      type="text"
                      autoFocus
                      value={locDraft[textTab] || ""}
                      onChange={(e) =>
                        setLocDraft((prev) => ({ ...prev, [textTab]: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cobalt"
                    />
                  )}
                </div>
              ) : textRequest.multiline ? (
                <textarea
                  rows={4}
                  autoFocus
                  value={plainDraft}
                  onChange={(e) => setPlainDraft(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cobalt"
                />
              ) : (
                <input
                  type="text"
                  autoFocus
                  value={plainDraft}
                  onChange={(e) => setPlainDraft(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cobalt"
                />
              )}
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={closeTextEditor}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-[#D95B00] hover:bg-[#B34A00] text-white shadow-sm"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Áp dụng ngay</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. STRUCTURED ITEM ADD / EDIT MODAL */}
      {structuredRequest && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeStructuredEditor}
        >
          <form
            onSubmit={handleSaveStructured}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900"
          >
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-maritime">
                  {structuredRequest.title}
                </h3>
                {structuredRequest.subtitle && (
                  <p className="text-xs text-slate-600 mt-0.5">{structuredRequest.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={closeStructuredEditor}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-maritime"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {structuredRequest.fields.some(
              (f) => f.type === "localized" || f.type === "localizedTextarea"
            ) && (
              <div className="px-5 py-2.5 bg-slate-50/70 border-b border-slate-200 flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-semibold text-slate-500">Ngôn ngữ nhập:</span>
                <div className="inline-flex rounded-lg bg-slate-200/80 p-0.5 gap-1">
                  {LANG_TABS.map((t) => (
                    <button
                      key={t.code}
                      type="button"
                      onClick={() => setStructuredTab(t.code)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                        structuredTab === t.code
                          ? "bg-maritime text-white shadow-xs"
                          : "text-slate-600 hover:text-maritime"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-5 space-y-4 overflow-y-auto flex-1">
              {structuredRequest.fields.map((field) => {
                const val = itemDraft[field.key];
                if (field.type === "localized" || field.type === "localizedTextarea") {
                  const locObj: LocalizedText =
                    val && typeof val === "object"
                      ? val
                      : { vi: String(val || ""), en: "", zh: "" };
                  const currentVal = locObj[structuredTab] || "";
                  const onChangeLoc = (nextStr: string) =>
                    setItemDraft((prev) => ({
                      ...prev,
                      [field.key]: { ...locObj, [structuredTab]: nextStr },
                    }));

                  return (
                    <div key={field.key} className="space-y-1">
                      <label className="block text-xs font-bold text-maritime">
                        {field.label}{" "}
                        <span className="text-[10px] font-normal text-slate-500">
                          ({structuredTab.toUpperCase()})
                        </span>
                      </label>
                      {field.type === "localizedTextarea" ? (
                        <textarea
                          rows={3}
                          value={currentVal}
                          placeholder={field.placeholder}
                          onChange={(e) => onChangeLoc(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-cobalt"
                        />
                      ) : (
                        <input
                          type="text"
                          value={currentVal}
                          placeholder={field.placeholder}
                          onChange={(e) => onChangeLoc(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-cobalt"
                        />
                      )}
                    </div>
                  );
                }

                if (field.type === "image") {
                  const imgStr = String(val || "");
                  return (
                    <div key={field.key} className="space-y-1.5">
                      <label className="block text-xs font-bold text-maritime">{field.label}</label>
                      <div className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50">
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-200 shrink-0 flex items-center justify-center">
                          {imgStr ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={imgStr} alt={field.label} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-slate-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 text-[11px] font-mono text-slate-600 truncate">
                          {imgStr || "Chưa chọn ảnh"}
                        </div>
                        <button
                          type="button"
                          onClick={() => setNestedImgField(field.key)}
                          className="px-3 py-1.5 rounded-lg bg-maritime hover:bg-cobalt text-white text-xs font-semibold shrink-0"
                        >
                          Chọn / Tải ảnh
                        </button>
                      </div>
                    </div>
                  );
                }

                if (field.type === "select" && field.options) {
                  return (
                    <div key={field.key} className="space-y-1">
                      <label className="block text-xs font-bold text-maritime">{field.label}</label>
                      <select
                        value={String(val || field.options[0]?.value || "")}
                        onChange={(e) =>
                          setItemDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-cobalt"
                      >
                        {field.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                return (
                  <div key={field.key} className="space-y-1">
                    <label className="block text-xs font-bold text-maritime">{field.label}</label>
                    {field.type === "textarea" ? (
                      <textarea
                        rows={3}
                        value={String(val || "")}
                        placeholder={field.placeholder}
                        onChange={(e) =>
                          setItemDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-cobalt"
                      />
                    ) : (
                      <input
                        type="text"
                        value={String(val || "")}
                        placeholder={field.placeholder}
                        onChange={(e) =>
                          setItemDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-cobalt"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={closeStructuredEditor}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-[#D95B00] hover:bg-[#B34A00] text-white shadow-sm"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Xác nhận</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. DELETE CONFIRMATION MODAL */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-[85] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeDeleteConfirm}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xl text-slate-900"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-maritime">Xác nhận xóa mục này?</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bạn sắp xóa <strong>{confirmDelete.label}</strong> khỏi giao diện. Nhớ bấm &ldquo;Lưu &amp; Xuất bản&rdquo; sau khi hoàn tất.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeDeleteConfirm}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Giữ lại
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmDelete.onConfirm();
                  closeDeleteConfirm();
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white"
              >
                Xóa ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. IMAGE MEDIA PICKER (Direct image edits & nested image field edits) */}
      {(imageRequest || nestedImgField) && (
        <MediaPickerModal
          isOpen
          onClose={() => {
            if (nestedImgField) setNestedImgField(null);
            else closeImageEditor();
          }}
          onSelect={(url) => {
            if (nestedImgField) {
              setItemDraft((prev) => ({ ...prev, [nestedImgField]: url }));
              setNestedImgField(null);
            } else if (imageRequest) {
              imageRequest.onSelect(url);
              closeImageEditor();
            }
          }}
        />
      )}
    </>
  );
}
