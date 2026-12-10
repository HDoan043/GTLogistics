"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FilePlus2,
  Globe2,
  ImagePlus,
  Loader2,
  RotateCcw,
  Save,
  Settings2,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/types";
import { tLoc } from "@/data/site-content";
import type { GlobalCompanyConfig } from "@/modules/content/types";
import { syncLocalizedAllLanguages } from "@/modules/content/sync";
import {
  restoreCompanyProfileBackup,
  saveCompanyProfileBundle,
} from "@/modules/profile/actions";
import type {
  CompanyProfileCms,
  CompanyProfileStudioBundle,
  ProfileCustomPage,
} from "@/modules/profile/types";
import { VisualEditProvider, useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { VisualEditorModals } from "@/components/visual-editor/VisualEditorModals";
import {
  BrochureStudioCanvas,
  PROFILE_PAGE_DEFS,
} from "@/components/admin/profile/BrochureStudioCanvas";

const LANG_OPTIONS: Array<{ code: Locale; label: string }> = [
  { code: "vi", label: "Tiếng Việt" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
];

const PROFILE_VIEWPORT_STORAGE_KEY = "gt_profile_studio_viewport_v1";

interface ProfileStudioShellProps {
  initialBundle: CompanyProfileStudioBundle;
  websiteUrl: string;
  qrDataUrl: string;
}

export function ProfileStudioShell({
  initialBundle,
  websiteUrl,
  qrDataUrl,
}: ProfileStudioShellProps) {
  const router = useRouter();
  const { locale, setLocale } = useLanguage();

  const [savedSnapshot, setSavedSnapshot] = useState<CompanyProfileStudioBundle>(() =>
    structuredClone(initialBundle)
  );
  const [draft, setDraft] = useState<CompanyProfileStudioBundle>(() =>
    structuredClone(initialBundle)
  );
  const [pageFilter, setPageFilter] = useState<string>("all");
  const [configDrawerOpen, setConfigDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const hasRestoredViewportRef = useRef(false);
  const isStabilizingScrollRef = useRef(false);
  const latestFilterRef = useRef(pageFilter);
  latestFilterRef.current = pageFilter;

  const saveViewportState = useCallback((filter: string, scrollY: number) => {
    try {
      sessionStorage.setItem(
        PROFILE_VIEWPORT_STORAGE_KEY,
        JSON.stringify({
          pageFilter: filter,
          scrollY: Math.max(0, Math.round(scrollY)),
        })
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, []);

  const keepScrollAcrossRefresh = useCallback((targetY: number) => {
    if (targetY <= 0) return;
    isStabilizingScrollRef.current = true;
    const snap = () => {
      window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
    };
    requestAnimationFrame(snap);
    [40, 120, 300, 600].forEach((delay, idx, arr) => {
      setTimeout(() => {
        if (Math.abs(window.scrollY - targetY) > 10) {
          snap();
        }
        if (idx === arr.length - 1) {
          isStabilizingScrollRef.current = false;
          saveViewportState(latestFilterRef.current, targetY);
        }
      }, delay);
    });
  }, [saveViewportState]);

  // Restore last viewed page & scroll position when returning to /admin/profile
  useEffect(() => {
    let timerA: ReturnType<typeof setTimeout> | null = null;
    let timerB: ReturnType<typeof setTimeout> | null = null;
    let timerC: ReturnType<typeof setTimeout> | null = null;
    try {
      const raw = sessionStorage.getItem(PROFILE_VIEWPORT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { pageFilter?: string; scrollY?: number };
        const savedFilter = parsed?.pageFilter || "all";
        const isValidFilter =
          savedFilter === "all" ||
          PROFILE_PAGE_DEFS.some((p) => p.id === savedFilter) ||
          draft.profile.customPages.some((cp) => `custom-${cp.id}` === savedFilter);
        if (isValidFilter && savedFilter !== "all") {
          setPageFilter(savedFilter);
          latestFilterRef.current = savedFilter;
        }
        const y = Number(parsed?.scrollY || 0);
        if (Number.isFinite(y) && y > 20) {
          const applyScroll = () => {
            window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
          };
          requestAnimationFrame(applyScroll);
          timerA = setTimeout(applyScroll, 90);
          timerB = setTimeout(applyScroll, 260);
        }
      }
    } catch {
      // Ignore malformed storage state
    } finally {
      timerC = setTimeout(() => {
        hasRestoredViewportRef.current = true;
      }, 280);
    }
    return () => {
      if (timerA) clearTimeout(timerA);
      if (timerB) clearTimeout(timerB);
      if (timerC) clearTimeout(timerC);
    };
    // Only run on mount when returning to /admin/profile
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track scroll position so returning from another route continues at exact previous spot
  useEffect(() => {
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const persistCurrent = () => {
      if (!hasRestoredViewportRef.current || isStabilizingScrollRef.current) return;
      if (window.location.pathname !== "/admin/profile") return;
      saveViewportState(latestFilterRef.current, window.scrollY);
    };
    const onScroll = () => {
      if (!hasRestoredViewportRef.current || isStabilizingScrollRef.current) return;
      if (window.location.pathname !== "/admin/profile") return;
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(persistCurrent, 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", persistCurrent);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", persistCurrent);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [saveViewportState]);

  const dirty = useMemo(
    () =>
      JSON.stringify({
        profile: draft.profile,
        globalConfig: draft.globalConfig,
      }) !==
      JSON.stringify({
        profile: savedSnapshot.profile,
        globalConfig: savedSnapshot.globalConfig,
      }),
    [draft.profile, draft.globalConfig, savedSnapshot.profile, savedSnapshot.globalConfig]
  );

  const updateProfile = useCallback(
    (updater: (prev: CompanyProfileCms) => CompanyProfileCms) => {
      setDraft((prev) => ({ ...prev, profile: updater(prev.profile) }));
    },
    []
  );

  const patchGlobal = useCallback((patch: Partial<GlobalCompanyConfig>) => {
    setDraft((prev) => ({
      ...prev,
      globalConfig: { ...prev.globalConfig, ...patch },
    }));
  }, []);

  const persistDraft = async (
    targetDraft: CompanyProfileStudioBundle = draft
  ): Promise<{ ok: boolean; version?: string }> => {
    const anchorY = typeof window !== "undefined" ? window.scrollY : 0;
    saveViewportState(latestFilterRef.current, anchorY);
    setToast(null);
    setSaving(true);
    try {
      const res = await saveCompanyProfileBundle(
        targetDraft.profile,
        targetDraft.globalConfig,
        targetDraft.contactStations
      );
      if (res.success) {
        const nextVersion = res.profileVersion || String(Date.now());
        const nextBundle: CompanyProfileStudioBundle = {
          ...structuredClone(targetDraft),
          profileVersion: nextVersion,
        };
        setDraft(nextBundle);
        setSavedSnapshot(structuredClone(nextBundle));
        setToast({ type: "success", text: res.message });
        keepScrollAcrossRefresh(anchorY);
        return { ok: true, version: nextVersion };
      }
      setToast({ type: "error", text: res.message });
      return { ok: false };
    } catch (err) {
      setToast({
        type: "error",
        text: "Không thể lưu Hồ sơ năng lực: " + String(err),
      });
      return { ok: false };
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setDraft(structuredClone(savedSnapshot));
    setToast({ type: "info", text: "Đã hủy các thay đổi chưa lưu." });
  };

  const handleRestoreBackup = async () => {
    const anchorY = typeof window !== "undefined" ? window.scrollY : 0;
    saveViewportState(latestFilterRef.current, anchorY);
    setToast(null);
    setRestoring(true);
    try {
      const res = await restoreCompanyProfileBackup();
      if (res.success && res.bundle) {
        setDraft(structuredClone(res.bundle));
        setSavedSnapshot(structuredClone(res.bundle));
        setToast({ type: "success", text: res.message });
        router.refresh();
        keepScrollAcrossRefresh(anchorY);
      } else {
        setToast({ type: "error", text: res.message });
      }
    } catch {
      setToast({ type: "error", text: "Không thể khôi phục bản sao lưu." });
    } finally {
      setRestoring(false);
    }
  };

  const handleChangeLocale = (nextLocale: Locale) => {
    const anchorY = typeof window !== "undefined" ? window.scrollY : 0;
    saveViewportState(latestFilterRef.current, anchorY);
    setLocale(nextLocale);
    keepScrollAcrossRefresh(anchorY);
  };

  const handleDownloadLatestPdf = async () => {
    setToast(null);
    setDownloading(true);
    try {
      let version = draft.profileVersion || String(Date.now());
      if (dirty) {
        const saved = await persistDraft(draft);
        if (!saved.ok) return;
        version = saved.version || version;
      }

      const url = `/api/company-profile/pdf?download=1&lang=${locale}&v=${encodeURIComponent(
        version
      )}&_t=${Date.now()}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = `GT-Logistics-Profile-${locale.toUpperCase()}-v${version}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
      setToast({
        type: "success",
        text: `Đã tải bản Hồ sơ năng lực PDF mới nhất (${locale.toUpperCase()}).`,
      });
    } catch (err) {
      setToast({
        type: "error",
        text: "Không thể xuất file PDF lúc này: " + String(err),
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <VisualEditProvider activeLocale={locale} syncAllLocales={true}>
      <ProfileWorkspaceInner
        draft={draft}
        locale={locale}
        setLocale={handleChangeLocale}
        pageFilter={pageFilter}
        setPageFilter={setPageFilter}
        onSelectPageFilter={(nextFilter: string) => {
          const prevFilter = pageFilter;
          setPageFilter(nextFilter);
          latestFilterRef.current = nextFilter;
          if (nextFilter === "all" && prevFilter !== "all") {
            setTimeout(() => {
              const el = document.getElementById(`brochure-page-${prevFilter}`);
              if (el) {
                el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
                saveViewportState("all", window.scrollY);
              }
            }, 40);
          } else {
            saveViewportState(nextFilter, 0);
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }
        }}
        dirty={dirty}
        saving={saving}
        downloading={downloading}
        restoring={restoring}
        toast={toast}
        setToast={setToast}
        configDrawerOpen={configDrawerOpen}
        setConfigDrawerOpen={setConfigDrawerOpen}
        websiteUrl={websiteUrl}
        qrDataUrl={qrDataUrl}
        onUpdateProfile={updateProfile}
        onPatchGlobal={patchGlobal}
        onPublish={() => void persistDraft(draft)}
        onDiscard={handleDiscard}
        onRestoreBackup={handleRestoreBackup}
        onDownloadPdf={handleDownloadLatestPdf}
      />
      <VisualEditorModals />
    </VisualEditProvider>
  );
}

interface WorkspaceInnerProps {
  draft: CompanyProfileStudioBundle;
  locale: Locale;
  setLocale: (loc: Locale) => void;
  pageFilter: string;
  setPageFilter: (p: string) => void;
  onSelectPageFilter: (nextFilter: string) => void;
  dirty: boolean;
  saving: boolean;
  downloading: boolean;
  restoring: boolean;
  toast: { type: "success" | "error" | "info"; text: string } | null;
  setToast: React.Dispatch<
    React.SetStateAction<{ type: "success" | "error" | "info"; text: string } | null>
  >;
  configDrawerOpen: boolean;
  setConfigDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  websiteUrl: string;
  qrDataUrl: string;
  onUpdateProfile: (updater: (prev: CompanyProfileCms) => CompanyProfileCms) => void;
  onPatchGlobal: (patch: Partial<GlobalCompanyConfig>) => void;
  onPublish: () => void;
  onDiscard: () => void;
  onRestoreBackup: () => void;
  onDownloadPdf: () => void;
}

function ProfileWorkspaceInner({
  draft,
  locale,
  setLocale,
  pageFilter,
  setPageFilter,
  onSelectPageFilter,
  dirty,
  saving,
  downloading,
  restoring,
  toast,
  setToast,
  configDrawerOpen,
  setConfigDrawerOpen,
  websiteUrl,
  qrDataUrl,
  onUpdateProfile,
  onPatchGlobal,
  onPublish,
  onDiscard,
  onRestoreBackup,
  onDownloadPdf,
}: WorkspaceInnerProps) {
  const { openStructuredEditor, openImageEditor } = useVisualEdit();
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [toolbarHeight, setToolbarHeight] = useState(56);

  useEffect(() => {
    const el = toolbarRef.current;
    if (!el) return;
    const syncHeight = () => setToolbarHeight(Math.ceil(el.getBoundingClientRect().height) || 56);
    syncHeight();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleAddCustomPage = () => {
    openStructuredEditor({
      title: "Thêm Trang Phụ Lục Mới vào Hồ Sơ",
      subtitle: "Trang mới sẽ xuất hiện trực tiếp trong bản xem trước và xuất ra trong file PDF.",
      fields: [
        {
          key: "layout",
          label: "Kiểu bố cục trang",
          type: "select",
          options: [
            { value: "diagram", label: "Sơ đồ quy trình / Năng lực (4 thẻ)" },
            { value: "gallery", label: "Thư viện hình ảnh thực tế (4 ảnh)" },
          ],
        },
        { key: "pageTitle", label: "Tiêu đề trang", type: "localized" },
        { key: "subtitle", label: "Phụ đề ngắn", type: "localized" },
        { key: "summary", label: "Đoạn mô tả tổng quan", type: "localizedTextarea" },
      ],
      initialValue: {
        layout: "diagram",
        pageTitle: {
          vi: "PHỤ LỤC NĂNG LỰC CHUYÊN SÂU",
          en: "PHỤ LỤC NĂNG LỰC CHUYÊN SÂU",
          zh: "PHỤ LỤC NĂNG LỰC CHUYÊN SÂU",
        },
        subtitle: {
          vi: "Thông tin bổ sung về quy trình, kho bãi hoặc hình ảnh triển khai thực tế.",
          en: "Thông tin bổ sung về quy trình, kho bãi hoặc hình ảnh triển khai thực tế.",
          zh: "Thông tin bổ sung về quy trình, kho bãi hoặc hình ảnh triển khai thực tế.",
        },
        summary: {
          vi: "Nội dung tổng quan sẽ tự động đồng bộ sang tất cả ngôn ngữ khi bạn chỉnh sửa bằng một ngôn ngữ.",
          en: "Nội dung tổng quan sẽ tự động đồng bộ sang tất cả ngôn ngữ khi bạn chỉnh sửa bằng một ngôn ngữ.",
          zh: "Nội dung tổng quan sẽ tự động đồng bộ sang tất cả ngôn ngữ khi bạn chỉnh sửa bằng một ngôn ngữ.",
        },
      },
      onSave: (val) => {
        const id = `cp-${Date.now()}`;
        const newPage: ProfileCustomPage = {
          id,
          layout: val.layout === "gallery" ? "gallery" : "diagram",
          pageTitle: val.pageTitle,
          subtitle: val.subtitle,
          summary: val.summary,
          steps: [
            {
              id: `st-${Date.now()}-1`,
              num: "01",
              title: { vi: "Bước / Hạng mục 01", en: "Bước / Hạng mục 01", zh: "Bước / Hạng mục 01" },
              desc: {
                vi: "Nhấn trực tiếp vào đây để cập nhật mô tả bước đầu tiên.",
                en: "Nhấn trực tiếp vào đây để cập nhật mô tả bước đầu tiên.",
                zh: "Nhấn trực tiếp vào đây để cập nhật mô tả bước đầu tiên.",
              },
            },
            {
              id: `st-${Date.now()}-2`,
              num: "02",
              title: { vi: "Bước / Hạng mục 02", en: "Bước / Hạng mục 02", zh: "Bước / Hạng mục 02" },
              desc: {
                vi: "Mô tả quy trình, nguồn lực hoặc tiêu chuẩn kiểm soát.",
                en: "Mô tả quy trình, nguồn lực hoặc tiêu chuẩn kiểm soát.",
                zh: "Mô tả quy trình, nguồn lực hoặc tiêu chuẩn kiểm soát.",
              },
            },
          ],
          images: [
            {
              id: `im-${Date.now()}-1`,
              src: "/images/about/fleet_horizontal.jpg",
              caption: { vi: "Hình ảnh thực tế 01", en: "Hình ảnh thực tế 01", zh: "Hình ảnh thực tế 01" },
            },
            {
              id: `im-${Date.now()}-2`,
              src: "/images/about/office_main_floor.jpg",
              caption: { vi: "Hình ảnh thực tế 02", en: "Hình ảnh thực tế 02", zh: "Hình ảnh thực tế 02" },
            },
          ],
        };
        onUpdateProfile((prev) => ({
          ...prev,
          customPages: [...prev.customPages, newPage],
        }));
        setPageFilter("all");
        setTimeout(() => {
          document
            .getElementById(`brochure-page-custom-${id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      },
    });
  };

  type TripletPrefix =
    | "companyName"
    | "tagline"
    | "headquarters"
    | "workingHours"
    | "legalRep"
    | "branchLangSon"
    | "branchHaiPhong"
    | "branchCoTo"
    | "footerDesc";

  const getGlobalTripletMap = (prefix: TripletPrefix): { vi: string; en: string; zh: string } => {
    const g = draft.globalConfig;
    switch (prefix) {
      case "companyName":
        return { vi: g.companyName, en: g.companyNameEn, zh: g.companyNameZh };
      case "tagline":
        return { vi: g.tagline, en: g.taglineEn, zh: g.taglineZh };
      case "headquarters":
        return { vi: g.headquarters, en: g.headquartersEn, zh: g.headquartersZh };
      case "workingHours":
        return { vi: g.workingHours, en: g.workingHoursEn, zh: g.workingHoursZh };
      case "legalRep":
        return { vi: g.legalRep, en: g.legalRepEn || g.legalRep, zh: g.legalRepZh || g.legalRep };
      case "branchLangSon":
        return { vi: g.branchLangSon, en: g.branchLangSonEn || g.branchLangSon, zh: g.branchLangSonZh || g.branchLangSon };
      case "branchHaiPhong":
        return { vi: g.branchHaiPhong, en: g.branchHaiPhongEn || g.branchHaiPhong, zh: g.branchHaiPhongZh || g.branchHaiPhong };
      case "branchCoTo":
        return { vi: g.branchCoTo, en: g.branchCoToEn || g.branchCoTo, zh: g.branchCoToZh || g.branchCoTo };
      case "footerDesc":
        return { vi: g.footerDesc, en: g.footerDescEn, zh: g.footerDescZh };
    }
  };

  const updateGlobalTripletField = (prefix: TripletPrefix, nextInput: string) => {
    const mapKeys = getGlobalTripletMap(prefix);
    const synced = syncLocalizedAllLanguages(mapKeys, { ...mapKeys, [locale]: nextInput }, locale);
    if (prefix === "legalRep") onPatchGlobal({ legalRep: synced.vi, legalRepEn: synced.en, legalRepZh: synced.zh });
    else if (prefix === "branchLangSon") onPatchGlobal({ branchLangSon: synced.vi, branchLangSonEn: synced.en, branchLangSonZh: synced.zh });
    else if (prefix === "branchHaiPhong") onPatchGlobal({ branchHaiPhong: synced.vi, branchHaiPhongEn: synced.en, branchHaiPhongZh: synced.zh });
    else if (prefix === "branchCoTo") onPatchGlobal({ branchCoTo: synced.vi, branchCoToEn: synced.en, branchCoToZh: synced.zh });
    else if (prefix === "footerDesc") onPatchGlobal({ footerDesc: synced.vi, footerDescEn: synced.en, footerDescZh: synced.zh });
    else if (prefix === "companyName") onPatchGlobal({ companyName: synced.vi, companyNameEn: synced.en, companyNameZh: synced.zh });
    else if (prefix === "tagline") onPatchGlobal({ tagline: synced.vi, taglineEn: synced.en, taglineZh: synced.zh });
    else if (prefix === "headquarters") onPatchGlobal({ headquarters: synced.vi, headquartersEn: synced.en, headquartersZh: synced.zh });
    else onPatchGlobal({ workingHours: synced.vi, workingHoursEn: synced.en, workingHoursZh: synced.zh });
  };

  const g = draft.globalConfig;
  const activeCompanyName =
    locale === "en" ? g.companyNameEn : locale === "zh" ? g.companyNameZh : g.companyName;
  const activeTagline =
    locale === "en" ? g.taglineEn : locale === "zh" ? g.taglineZh : g.tagline;
  const activeHq =
    locale === "en" ? g.headquartersEn : locale === "zh" ? g.headquartersZh : g.headquarters;
  const activeHours =
    locale === "en" ? g.workingHoursEn : locale === "zh" ? g.workingHoursZh : g.workingHours;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-maritime">
      {/* FIXED TOOLBAR ON DESKTOP (avoids Chromium sticky focus scroll jump), STICKY ON MOBILE */}
      <div
        ref={toolbarRef}
        data-studio-toolbar="true"
        className="sticky top-0 md:fixed md:top-0 md:left-64 md:right-0 z-50 h-auto min-h-14 bg-[#041126] text-white border-b border-white/15 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 shadow-[0_10px_30px_rgba(2,8,20,0.45)]"
      >
        {/* Left: Page selector & Add Page */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Chọn trang trong Hồ sơ"
            data-profile-page-select="true"
            value={pageFilter}
            onChange={(e) => onSelectPageFilter(e.target.value)}
            className="bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all" className="text-maritime">
              Tất cả trang ({19 + draft.profile.customPages.length} trang)
            </option>
            {PROFILE_PAGE_DEFS.map((p) => (
              <option key={p.id} value={p.id} className="text-maritime">
                Trang {p.num} — {p.title}
              </option>
            ))}
            {draft.profile.customPages.map((cp, i) => (
              <option key={cp.id} value={`custom-${cp.id}`} className="text-maritime">
                Trang {19 + i} (Phụ lục) —{" "}
                {tLoc(cp.pageTitle, locale).slice(0, 28)}
              </option>
            ))}
          </select>

          <button
            type="button"
            data-profile-action="add-custom-page"
            onClick={handleAddCustomPage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>Thêm trang mới</span>
          </button>
        </div>

        {/* Right: Language Toggle (with 1->all indicator), Global Config, Save & PDF */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-300/35 text-[11px] font-semibold text-sky-100">
            <Globe2 className="w-3 h-3 text-sky-300" />
            <span>Sửa 1 ngôn ngữ → cập nhật cả 3 bản</span>
          </div>

          <div
            role="group"
            aria-label="Ngôn ngữ đang xem & sửa"
            className="inline-flex items-center rounded-lg bg-white/10 p-0.5 border border-white/15"
          >
            {LANG_OPTIONS.map((lang) => (
              <button
                key={lang.code}
                type="button"
                data-studio-lang={lang.code}
                onClick={() => setLocale(lang.code)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                  locale === lang.code
                    ? "bg-white text-maritime shadow-xs"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            data-studio-action="global-config"
            onClick={() => setConfigDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt/40 hover:bg-cobalt/70 border border-sky-300/35 text-xs font-semibold text-white transition-colors"
          >
            <Settings2 className="w-3.5 h-3.5 text-sky-300" />
            <span>Thông tin chung</span>
          </button>

          <span
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
              dirty
                ? "bg-amber-500/20 border-amber-400/50 text-amber-200"
                : "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                dirty ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
              }`}
            />
            {dirty ? "Chưa lưu" : "Đã đồng bộ"}
          </span>

          {dirty && (
            <button
              type="button"
              data-studio-action="discard"
              onClick={onDiscard}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Hoàn tác</span>
            </button>
          )}

          <button
            type="button"
            data-studio-action="restore-backup"
            onClick={onRestoreBackup}
            disabled={restoring || saving}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 disabled:opacity-50 transition-colors"
          >
            {restoring ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <RotateCcw className="w-3.5 h-3.5" />
            )}
            <span>Khôi phục</span>
          </button>

          <button
            type="button"
            data-studio-action="publish"
            onClick={onPublish}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] disabled:opacity-60 text-white text-xs font-extrabold shadow-md transition-colors"
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>{saving ? "Đang lưu..." : "Lưu Hồ Sơ"}</span>
          </button>

          <button
            type="button"
            data-profile-action="download-pdf"
            onClick={onDownloadPdf}
            disabled={downloading || saving}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-maritime hover:bg-sky-50 disabled:opacity-60 text-xs font-extrabold shadow-sm transition-colors"
          >
            {downloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5 text-[#D95B00]" />
            )}
            <span>{downloading ? "Đang xuất..." : "Tải PDF Mới Nhất"}</span>
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="hidden md:block shrink-0" style={{ height: toolbarHeight }} />

      {/* TOAST BANNER */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[110] max-w-md animate-in fade-in slide-in-from-bottom-3">
          <div
            data-studio-toast={toast.type}
            className={`flex items-start gap-2.5 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-semibold ${
              toast.type === "success"
                ? "bg-emerald-950/95 border-emerald-400/40 text-emerald-100"
                : toast.type === "error"
                ? "bg-rose-950/95 border-rose-400/40 text-rose-100"
                : "bg-slate-900/95 border-sky-400/40 text-sky-100"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <div className="flex-1 leading-relaxed">{toast.text}</div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-white/60 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* A4 1:1 BROCHURE VISUAL CANVAS */}
      <div className="flex-1 overflow-x-auto pb-16">
        <BrochureStudioCanvas
          profile={draft.profile}
          globalConfig={draft.globalConfig}
          websiteUrl={websiteUrl}
          qrDataUrl={qrDataUrl}
          pageFilter={pageFilter}
          onUpdateProfile={onUpdateProfile}
          onPatchGlobal={onPatchGlobal}
        />
      </div>

      {/* GLOBAL CONFIG SLIDE-OVER DRAWER */}
      {configDrawerOpen && (
        <div
          className="fixed inset-0 z-[105] bg-slate-950/60 backdrop-blur-xs flex justify-end"
          onClick={() => setConfigDrawerOpen(false)}
        >
          <div
            data-global-drawer="true"
            className="w-full max-w-lg bg-white h-full overflow-y-auto p-6 shadow-2xl flex flex-col gap-5 text-maritime"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-maritime">
                  Thông Tin Chung Doanh Nghiệp ({locale.toUpperCase()})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sửa tại đây sẽ cập nhật đồng bộ sang Website, Cấu hình & toàn bộ Hồ sơ 3 ngôn ngữ.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfigDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-maritime hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Logo */}
              <div className="p-3.5 rounded-xl bg-mineral border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={draft.profile.assets.logoTransparent || g.logoUrl || "/images/gt_logo.png"}
                    alt="Logo"
                    className="w-12 h-12 rounded-lg object-contain bg-white border border-slate-200 p-1"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-maritime">Logo thương hiệu (không nền)</div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {draft.profile.assets.logoTransparent}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openImageEditor({
                      label: "Đổi Logo Hồ Sơ & Website",
                      currentUrl: draft.profile.assets.logoTransparent,
                      onSelect: (nextUrl) => {
                        onUpdateProfile((p) => ({
                          ...p,
                          assets: { ...p.assets, logoTransparent: nextUrl },
                        }));
                        onPatchGlobal({ logoUrl: nextUrl });
                      },
                    })
                  }
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-maritime text-white text-xs font-bold hover:bg-cobalt transition-colors"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  Đổi ảnh
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Tên doanh nghiệp ({locale.toUpperCase()})
                </label>
                <input
                  type="text"
                  data-drawer-field="companyName"
                  value={activeCompanyName}
                  onChange={(e) => updateGlobalTripletField("companyName", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt focus:border-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Khẩu hiệu / Slogan ({locale.toUpperCase()})
                </label>
                <input
                  type="text"
                  data-drawer-field="tagline"
                  value={activeTagline}
                  onChange={(e) => updateGlobalTripletField("tagline", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt focus:border-cobalt outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Mã số thuế</label>
                  <input
                    type="text"
                    data-drawer-field="taxCode"
                    value={g.taxCode}
                    onChange={(e) => onPatchGlobal({ taxCode: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 tabular focus:ring-2 focus:ring-cobalt outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Đại diện pháp luật ({locale.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    data-drawer-field="legalRep"
                    value={getGlobalTripletMap("legalRep")[locale]}
                    onChange={(e) => updateGlobalTripletField("legalRep", e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Hotline 24/7</label>
                  <input
                    type="text"
                    data-drawer-field="hotline"
                    value={g.hotline}
                    onChange={(e) => onPatchGlobal({ hotline: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 tabular focus:ring-2 focus:ring-cobalt outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Số Zalo điều vận</label>
                  <input
                    type="text"
                    data-drawer-field="zaloPhone"
                    value={g.zaloPhone}
                    onChange={(e) => onPatchGlobal({ zaloPhone: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 tabular focus:ring-2 focus:ring-cobalt outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email nghiệp vụ</label>
                <input
                  type="text"
                  data-drawer-field="email"
                  value={g.email}
                  onChange={(e) => onPatchGlobal({ email: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Trụ sở chính ({locale.toUpperCase()})
                </label>
                <textarea
                  rows={2}
                  data-drawer-field="headquarters"
                  value={activeHq}
                  onChange={(e) => updateGlobalTripletField("headquarters", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Chi nhánh Lạng Sơn ({locale.toUpperCase()})
                </label>
                <input
                  type="text"
                  data-drawer-field="branchLangSon"
                  value={getGlobalTripletMap("branchLangSon")[locale]}
                  onChange={(e) => updateGlobalTripletField("branchLangSon", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Văn phòng Hải Phòng ({locale.toUpperCase()})
                </label>
                <input
                  type="text"
                  data-drawer-field="branchHaiPhong"
                  value={getGlobalTripletMap("branchHaiPhong")[locale]}
                  onChange={(e) => updateGlobalTripletField("branchHaiPhong", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Điểm tuyến Cô Tô ({locale.toUpperCase()})
                </label>
                <input
                  type="text"
                  data-drawer-field="branchCoTo"
                  value={getGlobalTripletMap("branchCoTo")[locale]}
                  onChange={(e) => updateGlobalTripletField("branchCoTo", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Thời gian phục vụ ({locale.toUpperCase()})
                </label>
                <input
                  type="text"
                  data-drawer-field="workingHours"
                  value={activeHours}
                  onChange={(e) => updateGlobalTripletField("workingHours", e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Mô tả ngắn chân trang ({locale.toUpperCase()})
                </label>
                <textarea
                  rows={2}
                  data-drawer-field="footerDesc"
                  value={
                    locale === "en" ? g.footerDescEn : locale === "zh" ? g.footerDescZh : g.footerDesc
                  }
                  onChange={(e) => {
                    const prevMap = { vi: g.footerDesc, en: g.footerDescEn, zh: g.footerDescZh };
                    const synced = syncLocalizedAllLanguages(
                      prevMap,
                      { ...prevMap, [locale]: e.target.value },
                      locale
                    );
                    onPatchGlobal({
                      footerDesc: synced.vi,
                      footerDescEn: synced.en,
                      footerDescZh: synced.zh,
                    });
                  }}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-cobalt outline-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <a
                href={`/api/company-profile/pdf?lang=${locale}&v=${encodeURIComponent(
                  draft.profileVersion || "1"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cobalt hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Mở tab xem bản PDF hiện hành
              </a>
              <button
                type="button"
                onClick={() => setConfigDrawerOpen(false)}
                className="px-4 py-2 rounded-xl bg-maritime text-white text-xs font-bold hover:bg-cobalt transition-colors"
              >
                Xong & Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
