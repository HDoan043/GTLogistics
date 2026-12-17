"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Save,
  RotateCcw,
  Settings2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/types";
import type { VisualStudioBundle, GlobalCompanyConfig } from "@/modules/content/types";
import { cloneData } from "@/modules/content/defaults";
import { applyGlobalConfigToBundle } from "@/modules/content/sync";
import {
  saveVisualStudioBundle,
  restoreVisualStudioBackup,
} from "@/modules/content/actions";
import { VisualEditProvider, useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { VisualEditorModals } from "@/components/visual-editor/VisualEditorModals";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import {
  HomeView,
  type SerializedPostSummary,
  type SerializedService,
} from "@/components/home/HomeView";
import { AboutView } from "@/components/about/AboutView";
import { ServicesView } from "@/components/services/ServicesView";
import { NewsListView } from "@/components/news/NewsListView";
import { QuoteView } from "@/components/quote/QuoteView";
import { ContactView } from "@/components/contact/ContactView";

export type StudioPageKey = "home" | "about" | "services" | "news" | "quote" | "contact";

const STUDIO_PAGES: Array<{ key: StudioPageKey; label: string; route: string }> = [
  { key: "home", label: "Trang chủ", route: "/" },
  { key: "about", label: "Giới thiệu", route: "/about" },
  { key: "services", label: "Dịch vụ", route: "/services" },
  { key: "news", label: "Tin tức", route: "/news" },
  { key: "quote", label: "Báo giá", route: "/quote" },
  { key: "contact", label: "Liên hệ", route: "/contact" },
];

const LANG_OPTIONS: Array<{ code: Locale; label: string }> = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
];

interface VisualStudioShellProps {
  initialBundle: VisualStudioBundle;
  posts: SerializedPostSummary[];
  dbServices: SerializedService[];
}

export function VisualStudioShell({
  initialBundle,
  posts,
  dbServices,
}: VisualStudioShellProps) {
  const { locale, setLocale } = useLanguage();
  const [savedSnapshot, setSavedSnapshot] = useState<VisualStudioBundle>(() =>
    cloneData(initialBundle)
  );
  const [draft, setDraft] = useState<VisualStudioBundle>(() => cloneData(initialBundle));
  const [activePage, setActivePage] = useState<StudioPageKey>("home");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [configDrawerOpen, setConfigDrawerOpen] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error" | "info"; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  const handleUpdateDraft = useCallback(
    (updater: (prev: VisualStudioBundle) => VisualStudioBundle) => {
      setDraft((prev) => updater(prev));
      setDirty(true);
    },
    []
  );

  const handlePublish = async () => {
    setSaving(true);
    setToast(null);
    try {
      const res = await saveVisualStudioBundle(draft);
      if (res.success) {
        setSavedSnapshot(cloneData(draft));
        setDirty(false);
        setToast({ type: "success", text: res.message });
      } else {
        setToast({ type: "error", text: res.message });
      }
    } catch {
      setToast({ type: "error", text: "Lỗi kết nối khi lưu giao diện. Vui lòng thử lại." });
    } finally {
      setSaving(false);
    }
  };

  const handleDiscardChanges = () => {
    setDraft(cloneData(savedSnapshot));
    setDirty(false);
    setToast({ type: "info", text: "Đã hoàn tác các thay đổi chưa lưu về phiên bản đang chạy." });
  };

  const handleRestoreServerBackup = async () => {
    if (
      !window.confirm(
        "Khôi phục lại giao diện từ bản sao lưu trước lần Xuất bản gần nhất?"
      )
    ) {
      return;
    }
    setRestoring(true);
    try {
      const res = await restoreVisualStudioBackup();
      if (res.success && res.bundle) {
        setDraft(cloneData(res.bundle));
        setSavedSnapshot(cloneData(res.bundle));
        setDirty(false);
        setToast({ type: "success", text: res.message });
      } else {
        setToast({ type: "error", text: res.message });
      }
    } catch {
      setToast({ type: "error", text: "Không thể khôi phục bản sao lưu." });
    } finally {
      setRestoring(false);
    }
  };

  const handleCanvasClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest("[data-visual-editable]")) return;

    const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;
    if (anchor.dataset.studioAllowNav === "true") return;

    e.preventDefault();
    const rawHref = anchor.getAttribute("href") || "";
    const pathPart = rawHref.split("#")[0].split("?")[0];
    const matchedTab = STUDIO_PAGES.find((p) => p.route === pathPart);
    if (matchedTab) {
      setActivePage(matchedTab.key);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setToast({
      type: "info",
      text: "Bấm vào chữ có viền vàng hoặc nút Đổi ảnh để sửa trực tiếp. Dùng thanh công cụ phía trên để chuyển trang.",
    });
  };

  const activeRoute =
    STUDIO_PAGES.find((p) => p.key === activePage)?.route || "/";

  const servicesNav = draft.servicesPage.items.map((svc) => ({
    slug: svc.slug,
    anchor: svc.anchor,
    shortTitle: svc.shortTitle,
    shortDesc: svc.shortDesc,
  }));

  return (
    <VisualEditProvider
      bundle={draft}
      activeLocale={locale}
      onChangeBundle={handleUpdateDraft}
    >
      <div className="min-h-screen flex flex-col bg-mineral text-maritime">
        {/* SLIM NO-TECH STICKY VISUAL STUDIO TOOLBAR */}
        <div
          data-studio-toolbar="true"
          className="sticky top-0 z-50 h-auto min-h-14 bg-[#041126] text-white border-b border-white/15 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 shadow-[0_10px_30px_rgba(2,8,20,0.45)]"
        >
          {/* Left: Page Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1">
            {STUDIO_PAGES.map((p) => {
              const active = activePage === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  data-studio-tab={p.key}
                  onClick={() => {
                    setActivePage(p.key);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#D95B00] text-white shadow-sm"
                      : "bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Right: Language, Corporate Config, Status, Restore & Publish */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Language Toggle */}
            <div
              role="group"
              aria-label="Ngôn ngữ đang sửa"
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

            {/* Global Enterprise Info Drawer Trigger */}
            <button
              type="button"
              data-studio-action="global-config"
              onClick={() => setConfigDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt/40 hover:bg-cobalt/70 border border-sky-300/35 text-xs font-semibold text-white transition-colors"
            >
              <Settings2 className="w-3.5 h-3.5 text-sky-300" />
              <span>Cấu hình chung</span>
            </button>

            {/* Unsaved Status Badge */}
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
                onClick={handleDiscardChanges}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 transition-colors"
                title="Hủy sửa đổi vừa nhập"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Hoàn tác</span>
              </button>
            )}

            <button
              type="button"
              data-studio-action="restore-backup"
              onClick={handleRestoreServerBackup}
              disabled={restoring || saving}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 disabled:opacity-50 transition-colors"
              title="Khôi phục bản lưu trước đó"
            >
              {restoring ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
              <span>Khôi phục</span>
            </button>

            <button
              type="button"
              data-studio-action="publish"
              onClick={handlePublish}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#D95B00] hover:bg-[#B34A00] disabled:opacity-60 text-white text-xs font-extrabold shadow-md transition-colors"
            >
              {saving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>{saving ? "Đang xuất bản..." : "Lưu & Xuất bản"}</span>
            </button>

            <Link
              href={activeRoute}
              target="_blank"
              data-studio-allow-nav="true"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              title="Mở trang công khai ở tab mới"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Xem web</span>
            </Link>
          </div>
        </div>

        {/* Toast Notification Banner */}
        {toast && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[75] max-w-md w-[calc(100%-2rem)]">
            <div
              role="status"
              className={`p-3.5 rounded-xl shadow-2xl border flex items-center gap-2.5 text-xs font-bold ${
                toast.type === "success"
                  ? "bg-emerald-950/95 border-emerald-400/50 text-emerald-100"
                  : toast.type === "error"
                  ? "bg-rose-950/95 border-rose-400/50 text-rose-100"
                  : "bg-[#061C3B]/95 border-amber-300/60 text-amber-100"
              }`}
            >
              {toast.type === "error" ? (
                <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              )}
              <span className="flex-1">{toast.text}</span>
              <button type="button" onClick={() => setToast(null)} className="opacity-75 hover:opacity-100">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* 1:1 LIVE SITE RENDER CANVAS */}
        <div
          data-visual-canvas="true"
          onClickCapture={handleCanvasClickCapture}
          className="relative flex-1 flex flex-col bg-mineral text-maritime antialiased"
        >
          <SiteHeader
            embeddedInStudio
            globalConfig={draft.globalConfig}
            servicesNav={servicesNav}
          />

          <main className="flex-1">
            {activePage === "home" && (
              <HomeView
                bundle={draft}
                dbServices={dbServices}
                latestPosts={posts.slice(0, 3)}
              />
            )}
            {activePage === "about" && <AboutView bundle={draft} />}
            {activePage === "services" && (
              <ServicesView bundle={draft} dbServices={dbServices} />
            )}
            {activePage === "news" && <NewsListView posts={posts} bundle={draft} />}
            {activePage === "quote" && (
              <QuoteView
                bundle={draft}
                hotline={draft.globalConfig.hotline}
                taxCode={draft.globalConfig.taxCode}
              />
            )}
            {activePage === "contact" && <ContactView bundle={draft} />}
          </main>

          <SiteFooter
            embeddedInStudio
            globalConfig={draft.globalConfig}
            servicesNav={servicesNav}
            officeStations={draft.contact.stations}
          />

          <FloatingActions
            embeddedInStudio
            hotline={draft.globalConfig.hotline}
            zaloPhone={draft.globalConfig.zaloPhone}
          />
        </div>

        {/* SLIDE-OVER DRAWER FOR SHARED CORPORATE SETTINGS & LOGO */}
        {configDrawerOpen && (
          <GlobalConfigDrawer
            config={draft.globalConfig}
            onClose={() => setConfigDrawerOpen(false)}
            onPatch={(patch) =>
              handleUpdateDraft((prev) => applyGlobalConfigToBundle(prev, patch))
            }
          />
        )}

        {/* MODALS: Inline Text / Item / Image / Confirm */}
        <VisualEditorModals />
      </div>
    </VisualEditProvider>
  );
}

function GlobalConfigDrawer({
  config,
  onClose,
  onPatch,
}: {
  config: GlobalCompanyConfig;
  onClose: () => void;
  onPatch: (patch: Partial<GlobalCompanyConfig>) => void;
}) {
  const { openImageEditor } = useVisualEdit();
  const manualFieldsRef = useRef<Set<string>>(new Set());

  const handleViTripletChange = (
    viKey: keyof GlobalCompanyConfig,
    enKey: keyof GlobalCompanyConfig,
    zhKey: keyof GlobalCompanyConfig,
    val: string
  ) => {
    // GlobalCompanyConfig includes non-string fields (legalExtraItems, hiddenLegalKeys), so narrow dynamic string writes.
    const patch: Partial<GlobalCompanyConfig> = { [viKey]: val };
    const patchRecord = patch as Record<string, unknown>;
    if (!manualFieldsRef.current.has(String(enKey))) patchRecord[String(enKey)] = val;
    if (!manualFieldsRef.current.has(String(zhKey))) patchRecord[String(zhKey)] = val;
    onPatch(patch);
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        data-global-drawer="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white text-slate-900 h-full flex flex-col shadow-2xl border-l border-slate-200"
      >
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="text-base font-extrabold text-maritime">
              Cấu hình Doanh nghiệp &amp; Liên hệ chung
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Sửa tại đây sẽ tự động đồng bộ Header, Footer, Liên hệ, Giới thiệu, Cấu hình &amp; Hồ sơ PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto flex-1 text-xs">
          {/* Logo Picker */}
          <div className="space-y-1.5">
            <label className="block font-bold text-maritime">Logo thương hiệu</label>
            <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50">
              <div className="h-12 px-3 rounded-lg bg-[#061C3B] flex items-center justify-center shrink-0">
                <Image
                  src={config.logoUrl || "/images/gt_logo.webp"}
                  alt="Logo"
                  width={120}
                  height={60}
                  unoptimized={(config.logoUrl || "").startsWith("/uploads/") || (config.logoUrl || "").endsWith(".svg")}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div className="flex-1 min-w-0 font-mono text-[11px] text-slate-600 truncate">
                {config.logoUrl}
              </div>
              <button
                type="button"
                onClick={() =>
                  openImageEditor({
                    label: "Logo Website",
                    currentUrl: config.logoUrl,
                    onSelect: (url) => onPatch({ logoUrl: url }),
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-maritime hover:bg-cobalt text-white font-semibold shrink-0"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Đổi Logo</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <DrawerField
              label="Hotline 24/7"
              value={config.hotline}
              onChange={(v) => onPatch({ hotline: v })}
            />
            <DrawerField
              label="Số Zalo nút chat nổi"
              value={config.zaloPhone}
              onChange={(v) => onPatch({ zaloPhone: v })}
            />
            <DrawerField
              label="Mã số thuế (MST)"
              value={config.taxCode}
              onChange={(v) => onPatch({ taxCode: v })}
            />
            <DrawerField
              label="Đại diện pháp luật (VI)"
              value={config.legalRep}
              onChange={(v) => handleViTripletChange("legalRep", "legalRepEn", "legalRepZh", v)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DrawerField
              label="Legal Representative (EN)"
              value={config.legalRepEn || config.legalRep}
              onChange={(v) => {
                manualFieldsRef.current.add("legalRepEn");
                onPatch({ legalRepEn: v });
              }}
            />
            <DrawerField
              label="法定代表人 (中文)"
              value={config.legalRepZh || config.legalRep}
              onChange={(v) => {
                manualFieldsRef.current.add("legalRepZh");
                onPatch({ legalRepZh: v });
              }}
            />
          </div>

          <DrawerField
            label="Email nghiệp vụ"
            value={config.email}
            onChange={(v) => onPatch({ email: v })}
          />

          <DrawerTripletFields
            titleVi="Thời gian làm việc / trực cửa khẩu (VI)"
            titleEn="Working Hours (EN)"
            titleZh="工作与口岸值班时间 (中文)"
            viKey="workingHours"
            enKey="workingHoursEn"
            zhKey="workingHoursZh"
            config={config}
            manualFieldsRef={manualFieldsRef}
            onViChange={handleViTripletChange}
            onPatch={onPatch}
          />

          <div className="pt-3 border-t border-slate-200 space-y-3">
            <div className="font-bold text-maritime text-xs uppercase tracking-wide">
              Tên công ty &amp; Khẩu hiệu (VI / EN / 中文)
            </div>
            <DrawerField
              label="Tên công ty (Tiếng Việt)"
              value={config.companyName}
              onChange={(v) =>
                handleViTripletChange("companyName", "companyNameEn", "companyNameZh", v)
              }
            />
            <DrawerField
              label="Company Name (English)"
              value={config.companyNameEn}
              onChange={(v) => {
                manualFieldsRef.current.add("companyNameEn");
                onPatch({ companyNameEn: v });
              }}
            />
            <DrawerField
              label="公司名称 (中文)"
              value={config.companyNameZh}
              onChange={(v) => {
                manualFieldsRef.current.add("companyNameZh");
                onPatch({ companyNameZh: v });
              }}
            />
            <DrawerField
              label="Slogan / Khẩu hiệu (VI)"
              value={config.tagline}
              onChange={(v) =>
                handleViTripletChange("tagline", "taglineEn", "taglineZh", v)
              }
            />
            <DrawerField
              label="Slogan (English)"
              value={config.taglineEn}
              onChange={(v) => {
                manualFieldsRef.current.add("taglineEn");
                onPatch({ taglineEn: v });
              }}
            />
            <DrawerField
              label="企业口号 (中文)"
              value={config.taglineZh}
              onChange={(v) => {
                manualFieldsRef.current.add("taglineZh");
                onPatch({ taglineZh: v });
              }}
            />
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-3">
            <div className="font-bold text-maritime text-xs uppercase tracking-wide">
              Trụ sở chính &amp; Chi nhánh (Đồng bộ Footer &amp; Liên hệ)
            </div>
            <DrawerField
              label="Trụ sở chính Móng Cái (VI)"
              value={config.headquarters}
              onChange={(v) =>
                handleViTripletChange("headquarters", "headquartersEn", "headquartersZh", v)
              }
            />
            <DrawerField
              label="Headquarters (EN)"
              value={config.headquartersEn}
              onChange={(v) => {
                manualFieldsRef.current.add("headquartersEn");
                onPatch({ headquartersEn: v });
              }}
            />
            <DrawerField
              label="总部地址 (中文)"
              value={config.headquartersZh}
              onChange={(v) => {
                manualFieldsRef.current.add("headquartersZh");
                onPatch({ headquartersZh: v });
              }}
            />
            <DrawerTripletFields
              titleVi="Điểm trực Lạng Sơn (VI)"
              titleEn="Lang Son Border Desk (EN)"
              titleZh="谅山及口岸驻点 (中文)"
              viKey="branchLangSon"
              enKey="branchLangSonEn"
              zhKey="branchLangSonZh"
              config={config}
              manualFieldsRef={manualFieldsRef}
              onViChange={handleViTripletChange}
              onPatch={onPatch}
            />
            <DrawerTripletFields
              titleVi="Văn phòng Cảng Hải Phòng (VI)"
              titleEn="Hai Phong Port Office (EN)"
              titleZh="海防港办事处 (中文)"
              viKey="branchHaiPhong"
              enKey="branchHaiPhongEn"
              zhKey="branchHaiPhongZh"
              config={config}
              manualFieldsRef={manualFieldsRef}
              onViChange={handleViTripletChange}
              onPatch={onPatch}
            />
            <DrawerTripletFields
              titleVi="Đầu mối Biển Đảo Cô Tô (VI)"
              titleEn="Co To Island Desk (EN)"
              titleZh="姑苏群岛驻点 (中文)"
              viKey="branchCoTo"
              enKey="branchCoToEn"
              zhKey="branchCoToZh"
              config={config}
              manualFieldsRef={manualFieldsRef}
              onViChange={handleViTripletChange}
              onPatch={onPatch}
            />
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
            <span className="text-slate-600">Cài đặt thông báo Telegram / Discord / Đổi mật khẩu:</span>
            <Link
              href="/admin/settings"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold shrink-0"
            >
              Mở Cấu hình nâng cao
            </Link>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-maritime hover:bg-cobalt text-white text-xs font-bold"
          >
            Đóng &amp; Tiếp tục xem web
          </button>
        </div>
      </div>
    </div>
  );
}

function DrawerField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="block font-bold text-slate-700">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cobalt"
      />
    </div>
  );
}

function DrawerTripletFields({
  titleVi,
  titleEn,
  titleZh,
  viKey,
  enKey,
  zhKey,
  config,
  manualFieldsRef,
  onViChange,
  onPatch,
}: {
  titleVi: string;
  titleEn: string;
  titleZh: string;
  viKey: keyof GlobalCompanyConfig;
  enKey: keyof GlobalCompanyConfig;
  zhKey: keyof GlobalCompanyConfig;
  config: GlobalCompanyConfig;
  manualFieldsRef: React.MutableRefObject<Set<string>>;
  onViChange: (viKey: keyof GlobalCompanyConfig, enKey: keyof GlobalCompanyConfig, zhKey: keyof GlobalCompanyConfig, nextVi: string) => void;
  onPatch: (patch: Partial<GlobalCompanyConfig>) => void;
}) {
  const viVal = String(config[viKey] || "");
  const enVal = String(config[enKey] || config[viKey] || "");
  const zhVal = String(config[zhKey] || config[viKey] || "");
  return (
    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
      <DrawerField label={titleVi} value={viVal} onChange={(v) => onViChange(viKey, enKey, zhKey, v)} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <DrawerField
          label={titleEn}
          value={enVal}
          onChange={(v) => {
            manualFieldsRef.current.add(String(enKey));
            onPatch({ [enKey]: v } as Partial<GlobalCompanyConfig>);
          }}
        />
        <DrawerField
          label={titleZh}
          value={zhVal}
          onChange={(v) => {
            manualFieldsRef.current.add(String(zhKey));
            onPatch({ [zhKey]: v } as Partial<GlobalCompanyConfig>);
          }}
        />
      </div>
    </div>
  );
}
