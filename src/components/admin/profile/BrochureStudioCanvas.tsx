"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { tLoc } from "@/data/site-content";
import { useVisualEdit } from "@/components/visual-editor/VisualEditContext";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImageOverlay } from "@/components/visual-editor/EditableImageOverlay";
import {
  EditableAddButton,
  EditableItemActions,
} from "@/components/visual-editor/EditableListControls";
import { getScopedStudioBrochureCss } from "@/modules/profile/styles";
import type { IconKey } from "@/modules/profile/icons";
import type {
  BorderGateCms,
  GlobalCompanyConfig,
  LocalizedText,
} from "@/modules/content/types";
import type {
  CompanyProfileCms,
  ProfileAssetsConfig,
  ProfileCustomPage,
  ProfileEqRingItem,
  ProfileIconCardItem,
} from "@/modules/profile/types";
import { BrochureIconSvg, CorridorBackdropSvg, HumanPictogramsRow } from "./BrochureSvgIcons";

export const PROFILE_PAGE_DEFS: Array<{ id: string; num: string; title: string }> = [
  { id: "p01", num: "01", title: "Trang Bìa Trước" },
  { id: "p02", num: "02", title: "Mục Lục" },
  { id: "p03", num: "03", title: "Thư Ngỏ Ban Giám Đốc" },
  { id: "p04", num: "04", title: "Thông Tin Doanh Nghiệp" },
  { id: "p05", num: "05", title: "Cơ Sở Pháp Lý & ĐKKD" },
  { id: "p06", num: "06", title: "Sơ Đồ Hệ Sinh Thái" },
  { id: "p07", num: "07", title: "Chỉ Số KPI & Năng Lực" },
  { id: "p08", num: "08", title: "Tầm Nhìn, Sứ Mệnh & Chiến Lược" },
  { id: "p09", num: "09", title: "Giá Trị Cốt Lõi (6 Ô)" },
  { id: "p10", num: "10", title: "Vì Sao Chọn (Ma Trận)" },
  { id: "p11", num: "11", title: "Sơ Đồ Quy Trình Chất Lượng" },
  { id: "p12", num: "12", title: "Sơ Đồ Tổ Chức & Nhân Lực" },
  { id: "p13", num: "13", title: "Thiết Bị & Đội Phương Tiện" },
  { id: "p14", num: "14", title: "Dịch Vụ 01 & 4 Cửa Khẩu" },
  { id: "p15", num: "15", title: "Dịch Vụ 02 Đường Bộ" },
  { id: "p16", num: "16", title: "Dịch Vụ 03 Hàng Đặc Thù" },
  { id: "p17", num: "17", title: "Dịch Vụ 04 Tàu Sà Lan Cô Tô" },
  { id: "p18", num: "18", title: "Đối Tác & Lời Cảm Ơn" },
  { id: "p19", num: "19", title: "Bìa Sau & Liên Hệ" },
];

const ICON_SELECT_OPTIONS: Array<{ value: IconKey; label: string }> = [
  { value: "truck", label: "Xe đầu kéo (Truck)" },
  { value: "ship", label: "Tàu & Sà lan (Ship)" },
  { value: "compass", label: "La bàn / Định hướng" },
  { value: "shield", label: "Khiên An toàn" },
  { value: "fileCheck", label: "Chứng từ Hải quan" },
  { value: "connect", label: "Kết nối mạng lưới" },
  { value: "sliders", label: "Tối ưu / Điều phối" },
  { value: "chart", label: "Biểu đồ hiệu quả" },
  { value: "award", label: "Uy tín / Giải thưởng" },
  { value: "savings", label: "Tiết kiệm chi phí" },
  { value: "zap", label: "Tốc độ / Nhanh" },
  { value: "radar", label: "Giám sát GPS 24/7" },
  { value: "wheel", label: "Lái xe / Vô lăng" },
  { value: "globe", label: "Mạng lưới toàn cầu" },
  { value: "building", label: "Doanh nghiệp" },
  { value: "clock", label: "Thời gian 24/7" },
];

function arrayMove<T>(arr: T[], idx: number, dir: -1 | 1): T[] {
  const next = [...arr];
  const target = idx + dir;
  if (target < 0 || target >= next.length) return next;
  const [picked] = next.splice(idx, 1);
  next.splice(target, 0, picked);
  return next;
}

function makeAllLoc(text: string): LocalizedText {
  return { vi: text, en: text, zh: text };
}

interface BrochureStudioCanvasProps {
  profile: CompanyProfileCms;
  globalConfig: GlobalCompanyConfig;
  websiteUrl: string;
  qrDataUrl: string;
  pageFilter: string;
  onUpdateProfile: (updater: (prev: CompanyProfileCms) => CompanyProfileCms) => void;
  onPatchGlobal: (patch: Partial<GlobalCompanyConfig>) => void;
}

interface BrochureChromeContextValue {
  pageFilter: string;
  profile: CompanyProfileCms;
  companyNameText: string;
  mstLabel: string;
  taxCode: string;
  hotline: string;
  websiteShort: string;
  onUpdateProfile: (updater: (prev: CompanyProfileCms) => CompanyProfileCms) => void;
}

const BrochureChromeContext = React.createContext<BrochureChromeContextValue | null>(null);

function RunningHeader({
  pageNumber,
  variant,
  light = false,
}: {
  pageNumber: number;
  variant: "even" | "odd";
  light?: boolean;
}) {
  const ctx = React.useContext(BrochureChromeContext);
  if (!ctx) return null;
  const { profile, onUpdateProfile } = ctx;
  const numStr = String(pageNumber).padStart(2, "0");
  const cls = light ? "running-header rh-light" : "running-header";
  if (variant === "even") {
    return (
      <header className={cls}>
        <div className="rh-pill-wrap">
          <span className="rh-edge-tab left" />
          <span className="rh-accent-bar left" />
          <span className="rh-pill">{numStr}</span>
        </div>
        <span className="rh-line" />
        <span className="rh-label">
          <strong>
            <EditableText
              value={profile.runningHeaderBrand}
              label="Tên đầu trang"
              onSaveLocalized={(val) =>
                onUpdateProfile((p) => ({ ...p, runningHeaderBrand: val }))
              }
            />
          </strong>{" "}
          <EditableText
            value={profile.runningHeaderTitle}
            label="Tiêu đề đầu trang"
            onSaveLocalized={(val) =>
              onUpdateProfile((p) => ({ ...p, runningHeaderTitle: val }))
            }
          />
        </span>
      </header>
    );
  }
  return (
    <header className={cls}>
      <span className="rh-label">
        <strong>
          <EditableText
            value={profile.runningHeaderBrand}
            label="Tên đầu trang"
            onSaveLocalized={(val) =>
              onUpdateProfile((p) => ({ ...p, runningHeaderBrand: val }))
            }
          />
        </strong>{" "}
        <EditableText
          value={profile.runningHeaderTitle}
          label="Tiêu đề đầu trang"
          onSaveLocalized={(val) =>
            onUpdateProfile((p) => ({ ...p, runningHeaderTitle: val }))
          }
        />
      </span>
      <span className="rh-line" />
      <div className="rh-pill-wrap">
        <span className="rh-edge-tab right" />
        <span className="rh-accent-bar right" />
        <span className="rh-pill">{numStr}</span>
      </div>
    </header>
  );
}

function BottomLock() {
  const ctx = React.useContext(BrochureChromeContext);
  if (!ctx) return null;
  const { companyNameText, mstLabel, taxCode, hotline, websiteShort } = ctx;
  return (
    <footer className="bottom-lock">
      <div className="bottom-lock-accent" />
      <div className="bottom-lock-navy">
        <span>
          <strong>{companyNameText}</strong> — {mstLabel} {taxCode}
        </span>
        <span>
          HOTLINE 24/7: <strong>{hotline}</strong> • {websiteShort}
        </span>
      </div>
    </footer>
  );
}

function PageFrame({
  id,
  title,
  toolbar,
  children,
}: {
  id: string;
  title: string;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(BrochureChromeContext);
  if (!ctx) return null;
  const isVisible = ctx.pageFilter === "all" || ctx.pageFilter === id;
  if (!isVisible) return null;
  return (
    <div id={`brochure-page-${id}`} data-profile-page={id} className="mb-10 flex flex-col items-center">
      <div className="w-[210mm] max-w-full flex items-center justify-between gap-3 px-2 py-2 text-xs font-bold text-slate-600">
        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-200/80 text-maritime">
          {title}
        </span>
        {toolbar && <div className="flex flex-wrap items-center gap-2">{toolbar}</div>}
      </div>
      <div className="brochure-studio-canvas">{children}</div>
    </div>
  );
}

export function BrochureStudioCanvas({
  profile,
  globalConfig,
  websiteUrl,
  qrDataUrl,
  pageFilter,
  onUpdateProfile,
  onPatchGlobal,
}: BrochureStudioCanvasProps) {
  const { locale } = useLanguage();
  const { openStructuredEditor, openDeleteConfirm } = useVisualEdit();

  const scopedCss = React.useMemo(() => getScopedStudioBrochureCss(), []);

  const g = globalConfig;
  const companyLoc: LocalizedText = {
    vi: g.companyName,
    en: g.companyNameEn,
    zh: g.companyNameZh,
  };
  const taglineLoc: LocalizedText = {
    vi: g.tagline,
    en: g.taglineEn,
    zh: g.taglineZh,
  };
  const hqLoc: LocalizedText = {
    vi: g.headquarters,
    en: g.headquartersEn,
    zh: g.headquartersZh,
  };
  const hoursLoc: LocalizedText = {
    vi: g.workingHours,
    en: g.workingHoursEn,
    zh: g.workingHoursZh,
  };
  const legalRepLoc: LocalizedText = {
    vi: g.legalRep,
    en: g.legalRepEn || g.legalRep,
    zh: g.legalRepZh || g.legalRep,
  };
  const branchLangSonLoc: LocalizedText = {
    vi: g.branchLangSon,
    en: g.branchLangSonEn || g.branchLangSon,
    zh: g.branchLangSonZh || g.branchLangSon,
  };
  const branchHaiPhongLoc: LocalizedText = {
    vi: g.branchHaiPhong,
    en: g.branchHaiPhongEn || g.branchHaiPhong,
    zh: g.branchHaiPhongZh || g.branchHaiPhong,
  };
  const branchCoToLoc: LocalizedText = {
    vi: g.branchCoTo,
    en: g.branchCoToEn || g.branchCoTo,
    zh: g.branchCoToZh || g.branchCoTo,
  };

  const companyNameText = tLoc(companyLoc, locale);
  const taglineText = tLoc(taglineLoc, locale);
  const hqText = tLoc(hqLoc, locale);
  const shortName = "GT LOGISTICS";
  const websiteShort = websiteUrl.replace(/^https?:\/\//i, "");
  const yearText = String(new Date().getFullYear());
  const mstLabel = locale === "zh" ? "税号" : locale === "en" ? "TAX ID" : "MST";
  const companyPhoneVal = g.companyPhone || g.hotline;
  const hiddenLegalSet = new Set(g.hiddenLegalKeys || []);
  const legalExtraItems = g.legalExtraItems || [];

  const logoSrc =
    profile.assets.logoTransparent && profile.assets.logoTransparent !== "/images/gt_logo.png"
      ? profile.assets.logoTransparent
      : g.logoUrl && g.logoUrl !== "/images/gt_logo.webp"
      ? g.logoUrl
      : "/images/gt_logo.png";

  const updateAsset = (key: keyof ProfileAssetsConfig, nextUrl: string) => {
    onUpdateProfile((prev) => ({
      ...prev,
      assets: { ...prev.assets, [key]: nextUrl },
    }));
    if (key === "logoTransparent") {
      onPatchGlobal({ logoUrl: nextUrl });
    }
  };

  const syncGlobalTriplet = (
    prefix:
      | "companyName"
      | "tagline"
      | "headquarters"
      | "workingHours"
      | "legalRep"
      | "branchLangSon"
      | "branchHaiPhong"
      | "branchCoTo",
    val: LocalizedText
  ) => {
    if (prefix === "companyName") {
      onPatchGlobal({ companyName: val.vi, companyNameEn: val.en, companyNameZh: val.zh });
    } else if (prefix === "tagline") {
      onPatchGlobal({ tagline: val.vi, taglineEn: val.en, taglineZh: val.zh });
    } else if (prefix === "headquarters") {
      onPatchGlobal({ headquarters: val.vi, headquartersEn: val.en, headquartersZh: val.zh });
    } else if (prefix === "legalRep") {
      onPatchGlobal({ legalRep: val.vi, legalRepEn: val.en, legalRepZh: val.zh });
    } else if (prefix === "branchLangSon") {
      onPatchGlobal({ branchLangSon: val.vi, branchLangSonEn: val.en, branchLangSonZh: val.zh });
    } else if (prefix === "branchHaiPhong") {
      onPatchGlobal({ branchHaiPhong: val.vi, branchHaiPhongEn: val.en, branchHaiPhongZh: val.zh });
    } else if (prefix === "branchCoTo") {
      onPatchGlobal({ branchCoTo: val.vi, branchCoToEn: val.en, branchCoToZh: val.zh });
    } else {
      onPatchGlobal({ workingHours: val.vi, workingHoursEn: val.en, workingHoursZh: val.zh });
    }
  };

  const chromeValue = React.useMemo<BrochureChromeContextValue>(
    () => ({
      pageFilter,
      profile,
      companyNameText,
      mstLabel,
      taxCode: g.taxCode,
      hotline: g.hotline,
      websiteShort,
      onUpdateProfile,
    }),
    [pageFilter, profile, companyNameText, mstLabel, g.taxCode, g.hotline, websiteShort, onUpdateProfile]
  );

  // Structured modal helpers
  const openAddToc = () => {
    openStructuredEditor({
      title: "Thêm mục vào Mục lục",
      fields: [
        { key: "page", label: "Số trang (VD: 20)", type: "text" },
        { key: "label", label: "Tiêu đề mục", type: "localized" },
        { key: "sub", label: "Mô tả ngắn", type: "localized" },
      ],
      initialValue: {
        id: `toc-${Date.now()}`,
        page: "20",
        label: makeAllLoc("MỤC MỚI TRONG HỒ SƠ"),
        sub: makeAllLoc("Mô tả ngắn nội dung mục này"),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, tocEntries: [...prev.tocEntries, val] })),
    });
  };

  const openAddEcoUnit = () => {
    openStructuredEditor({
      title: "Thêm đơn vị vào Sơ đồ Hệ sinh thái",
      fields: [
        { key: "tag", label: "Nhãn phân loại (Tag)", type: "localized" },
        { key: "name", label: "Tên đơn vị", type: "localized" },
        { key: "role", label: "Vai trò", type: "localized" },
        { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
        { key: "metric", label: "Chỉ số (VD: 24/7)", type: "text" },
        { key: "metricLabel", label: "Nhãn chỉ số", type: "localized" },
      ],
      initialValue: {
        id: `eco-${Date.now()}`,
        tag: makeAllLoc("Đơn vị mới"),
        name: makeAllLoc("ĐƠN VỊ THÀNH VIÊN MỚI"),
        role: makeAllLoc("Vai trò vận hành"),
        desc: makeAllLoc("Mô tả năng lực thực tế của đơn vị trong hệ sinh thái."),
        metric: "100%",
        metricLabel: makeAllLoc("Chính ngạch & đồng bộ"),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, ecosystem: [...prev.ecosystem, val] })),
    });
  };

  const openAddKpiStat = () => {
    openStructuredEditor({
      title: "Thêm ô Chỉ số KPI (Trang 07)",
      fields: [
        { key: "num", label: "Con số / Từ nổi bật", type: "localized" },
        { key: "label", label: "Tiêu đề KPI", type: "localized" },
        { key: "sub", label: "Mô tả chi tiết", type: "localizedTextarea" },
      ],
      initialValue: {
        id: `kpi-${Date.now()}`,
        num: makeAllLoc("100%"),
        unit: makeAllLoc("CHỈ SỐ"),
        label: makeAllLoc("Chỉ số vận hành mới"),
        sub: makeAllLoc("Mô tả cam kết thực tế tại cửa khẩu & tuyến biển đảo"),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, stats: [...prev.stats, val] })),
    });
  };

  const openAddCoreValue = () => {
    openStructuredEditor<ProfileIconCardItem>({
      title: "Thêm ô Giá trị cốt lõi (Trang 09)",
      fields: [
        { key: "icon", label: "Biểu tượng SVG", type: "select", options: ICON_SELECT_OPTIONS },
        { key: "title", label: "Tiêu đề giá trị", type: "localized" },
        { key: "desc", label: "Mô tả ngắn", type: "localizedTextarea" },
      ],
      initialValue: {
        id: `cv-${Date.now()}`,
        icon: "award",
        title: makeAllLoc("TRÁCH NHIỆM"),
        desc: makeAllLoc("Cam kết đồng hành cùng tiến độ xuất nhập khẩu của doanh nghiệp."),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, coreValues: [...prev.coreValues, val] })),
    });
  };

  const openAddWhyItem = () => {
    openStructuredEditor<ProfileIconCardItem>({
      title: "Thêm ô Ma trận lợi thế (Trang 10)",
      fields: [
        { key: "icon", label: "Biểu tượng SVG", type: "select", options: ICON_SELECT_OPTIONS },
        { key: "title", label: "Tiêu đề ưu thế", type: "localized" },
        { key: "desc", label: "Mô tả chi tiết", type: "localizedTextarea" },
      ],
      initialValue: {
        id: `why-${Date.now()}`,
        icon: "zap",
        title: makeAllLoc("Lợi thế cạnh tranh mới"),
        desc: makeAllLoc("Mô tả lợi thế vượt trội của GT Logistics."),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, whyMatrixItems: [...prev.whyMatrixItems, val] })),
    });
  };

  const openAddQmStep = () => {
    openStructuredEditor({
      title: "Thêm bước Sơ đồ Quy trình (Trang 11)",
      fields: [
        { key: "num", label: "Số thứ tự (VD: 05)", type: "text" },
        { key: "title", label: "Tên bước quy trình", type: "localized" },
        { key: "desc", label: "Mô tả thao tác", type: "localizedTextarea" },
      ],
      initialValue: {
        id: `qm-${Date.now()}`,
        num: `0${profile.qmSteps.length + 1}`,
        title: makeAllLoc("Nghiệm thu & Lưu hồ sơ"),
        desc: makeAllLoc("Hoàn tất chứng từ thanh toán VAT và đối soát hành trình định kỳ."),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, qmSteps: [...prev.qmSteps, val] })),
    });
  };

  const openAddOrgDept = () => {
    openStructuredEditor({
      title: "Thêm Phòng Ban vào Sơ Đồ Tổ Chức (Trang 12)",
      fields: [
        { key: "name", label: "Tên phòng ban / khối", type: "localized" },
        { key: "sub1", label: "Nhiệm vụ nhánh 1", type: "localized" },
        { key: "sub2", label: "Nhiệm vụ nhánh 2", type: "localized" },
      ],
      initialValue: {
        id: `org-${Date.now()}`,
        name: makeAllLoc("PHÒNG KHO BÃI & BỐC XẾP"),
        sub1: makeAllLoc("Kiểm đếm & Sang tải bãi"),
        sub2: makeAllLoc("Giám sát kẹp chì 24/7"),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, orgDepts: [...prev.orgDepts, val] })),
    });
  };

  const openAddEqRing = () => {
    openStructuredEditor<ProfileEqRingItem>({
      title: "Thêm mắt xích Sơ đồ Thiết bị (Trang 13)",
      fields: [
        { key: "icon", label: "Biểu tượng vòng tròn", type: "select", options: ICON_SELECT_OPTIONS },
        { key: "label", label: "Nhãn mô tả", type: "localized" },
      ],
      initialValue: {
        id: `eqr-${Date.now()}`,
        icon: "shield",
        label: makeAllLoc("Bảo hiểm hàng hóa 100%"),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, eqRings: [...prev.eqRings, val] })),
    });
  };

  const openAddEqPhoto = () => {
    openStructuredEditor({
      title: "Thêm ảnh mới vào Collage Thiết bị (Trang 13)",
      fields: [
        { key: "image", label: "Chọn / Tải ảnh mới", type: "image" },
        { key: "caption", label: "Chú thích dưới ảnh", type: "localized" },
      ],
      initialValue: {
        id: `eqg-${Date.now()}`,
        image: "/images/about/fleet_horizontal.jpg",
        caption: makeAllLoc("Hình ảnh hoạt động thực tế mới"),
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, eqGallery: [...prev.eqGallery, val] })),
    });
  };

  const openAddGate = () => {
    openStructuredEditor<BorderGateCms>({
      title: "Thêm thẻ Cửa khẩu vào Trang 14",
      fields: [
        { key: "code", label: "Mã cửa khẩu (VD: CM-LS)", type: "text" },
        { key: "name", label: "Tên cửa khẩu", type: "localized" },
        { key: "clearanceTime", label: "Nhịp thông quan", type: "localized" },
        { key: "corridor", label: "Tuyến kết nối", type: "localized" },
        { key: "summary", label: "Mô tả ngắn", type: "localizedTextarea" },
      ],
      initialValue: {
        id: `gate-${Date.now()}`,
        code: "CK-NEW",
        shortName: makeAllLoc("Cửa khẩu mới"),
        province: makeAllLoc("Quảng Ninh / Lạng Sơn"),
        name: makeAllLoc("Cửa khẩu Phục vụ Mới"),
        corridor: makeAllLoc("Kết nối trực tiếp biên giới"),
        clearanceTime: makeAllLoc("Thông quan trong ngày"),
        cargoFocus: makeAllLoc("Hàng tiêu dùng, nông sản, máy móc"),
        summary: makeAllLoc("Nhân sự túc trực làm thủ tục VNACCS và kiểm hóa trực tiếp."),
        highwayLink: makeAllLoc("Kết nối cao tốc"),
        image: "/images/about/fleet_horizontal.jpg",
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, borderGates: [...prev.borderGates, val] })),
    });
  };

  const openAddPartner = () => {
    openStructuredEditor({
      title: "Thêm Đối tác vào Trang 18",
      fields: [
        { key: "name", label: "Tên đối tác", type: "text" },
        { key: "category", label: "Ngành hàng", type: "text" },
        { key: "logo", label: "Logo đối tác", type: "image" },
      ],
      initialValue: {
        id: `pt-${Date.now()}`,
        name: "ĐỐI TÁC MỚI",
        category: "Sản xuất & XNK",
        logo: "/images/partners/neo-neon.png",
      },
      onSave: (val) =>
        onUpdateProfile((prev) => ({ ...prev, partners: [...prev.partners, val] })),
    });
  };

  const renderSvcCapBlock = (svcIdx: number, capClass: string, variant: "mini" | "cap" | "list" | "svc4") => {
    const svc = profile.services[svcIdx];
    if (!svc) return null;
    return svc.capabilities.map((cap, cIdx) => {
      const cardInner =
        variant === "mini" ? (
          <>
            <strong>
              <EditableText
                value={cap.title}
                label={`Tiêu đề năng lực #${cIdx + 1}`}
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], title: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </strong>
            <span>
              <EditableText
                value={cap.desc}
                label={`Mô tả năng lực #${cIdx + 1}`}
                multiline
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], desc: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </span>
          </>
        ) : variant === "cap" ? (
          <>
            <h3>
              <EditableText
                value={cap.title}
                label={`Tiêu đề năng lực DV2 #${cIdx + 1}`}
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], title: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </h3>
            <p>
              <EditableText
                value={cap.desc}
                label={`Mô tả năng lực DV2 #${cIdx + 1}`}
                multiline
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], desc: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </p>
          </>
        ) : variant === "list" ? (
          <>
            <strong>
              <BrochureIconSvg name="shield" size={14} color="#D95B00" />{" "}
              <EditableText
                value={cap.title}
                label={`Tiêu đề năng lực DV3 #${cIdx + 1}`}
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], title: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </strong>
            <p>
              <EditableText
                value={cap.desc}
                label={`Mô tả năng lực DV3 #${cIdx + 1}`}
                multiline
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], desc: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </p>
          </>
        ) : (
          <>
            <strong>
              <EditableText
                value={cap.title}
                label={`Tiêu đề năng lực DV4 #${cIdx + 1}`}
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], title: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </strong>
            <span>
              <EditableText
                value={cap.desc}
                label={`Mô tả năng lực DV4 #${cIdx + 1}`}
                multiline
                onSaveLocalized={(val) =>
                  onUpdateProfile((p) => {
                    const services = [...p.services];
                    const caps = [...services[svcIdx].capabilities];
                    caps[cIdx] = { ...caps[cIdx], desc: val };
                    services[svcIdx] = { ...services[svcIdx], capabilities: caps };
                    return { ...p, services };
                  })
                }
              />
            </span>
          </>
        );

      return (
        <div key={cIdx} className={`${capClass} relative group`}>
          {cardInner}
          <div className="absolute -top-2 right-1 z-30 opacity-85 group-hover:opacity-100">
            <EditableItemActions
              itemLabel={`mục năng lực ${cIdx + 1}`}
              index={cIdx}
              total={svc.capabilities.length}
              onMoveUp={() =>
                onUpdateProfile((p) => {
                  const services = [...p.services];
                  services[svcIdx] = {
                    ...services[svcIdx],
                    capabilities: arrayMove(services[svcIdx].capabilities, cIdx, -1),
                  };
                  return { ...p, services };
                })
              }
              onMoveDown={() =>
                onUpdateProfile((p) => {
                  const services = [...p.services];
                  services[svcIdx] = {
                    ...services[svcIdx],
                    capabilities: arrayMove(services[svcIdx].capabilities, cIdx, 1),
                  };
                  return { ...p, services };
                })
              }
              onDelete={() =>
                onUpdateProfile((p) => {
                  const services = [...p.services];
                  services[svcIdx] = {
                    ...services[svcIdx],
                    capabilities: services[svcIdx].capabilities.filter((_, i) => i !== cIdx),
                  };
                  return { ...p, services };
                })
              }
            />
          </div>
        </div>
      );
    });
  };

  const addServiceCap = (svcIdx: number) => {
    onUpdateProfile((p) => {
      const services = [...p.services];
      if (!services[svcIdx]) return p;
      services[svcIdx] = {
        ...services[svcIdx],
        capabilities: [
          ...services[svcIdx].capabilities,
          {
            title: makeAllLoc("Hạng mục năng lực mới"),
            desc: makeAllLoc("Mô tả chi tiết phương án xử lý nghiệp vụ."),
          },
        ],
      };
      return { ...p, services };
    });
  };

  const orgCols = Math.max(1, profile.orgDepts.length);
  const ecoCols = Math.max(1, profile.ecosystem.length);
  const specCols = Math.max(1, Math.min(5, profile.svc2Specs.length));
  const gallerySplitIdx = Math.ceil(profile.eqGallery.length * 0.57);

  return (
    <BrochureChromeContext.Provider value={chromeValue}>
      <div className="w-full py-6 px-2 sm:px-6">
        <style dangerouslySetInnerHTML={{ __html: scopedCss }} />

      {/* PAGE 01: COVER */}
      <PageFrame id="p01" title="Trang 01 — Bìa Trước">
        <section className="sheet">
          <svg className="cover-svg-layer" viewBox="0 0 794 1123" preserveAspectRatio="none" style={{ zIndex: 1 }}>
            <path d="M510,-10 C645,45 755,140 810,270 L810,-10 Z" fill="#0B1F3A" />
            <path d="M548,860 C635,840 735,868 810,940 L810,1135 L588,1135 C558,1038 548,948 548,860 Z" fill="#0B1F3A" opacity="0.96" />
            <circle cx="670" cy="540" r="340" fill="none" stroke="#005B9E" strokeWidth="58" opacity="0.10" />
            <circle cx="670" cy="540" r="245" fill="none" stroke="#38BDF8" strokeWidth="44" opacity="0.10" />
          </svg>

          <div className="cover-top-brand">
            <div className="cover-logo-wrap relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-img" src={logoSrc} alt="Logo" />
              <EditableImageOverlay
                label="Đổi Logo"
                compact
                position="bottom-right"
                currentUrl={logoSrc}
                onSelect={(u) => updateAsset("logoTransparent", u)}
              />
            </div>
            <div className="cover-year-badge">
              <span className="cover-year-dot" />
              <span>
                <EditableText
                  value={profile.coverYearPrefix}
                  label="Nhãn năm bìa"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, coverYearPrefix: val }))}
                />{" "}
                • {yearText}
              </span>
            </div>
          </div>

          <div className="cover-stage">
            <svg className="cover-svg-layer" viewBox="0 0 794 567" preserveAspectRatio="none" style={{ zIndex: 1 }}>
              <path d="M 55 82 A 315 315 0 0 0 55 485 L 106 447 A 255 255 0 0 1 106 120 Z" fill="#0B1F3A" />
              <path d="M 148 134 A 232 232 0 0 0 148 433 L 210 433 A 188 188 0 0 1 210 134 Z" fill="#D95B00" />
            </svg>

            <div className="cover-photo-hex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.coverFleet} alt="Đoàn xe đầu kéo container" />
              <EditableImageOverlay
                label="Đổi ảnh bìa"
                currentUrl={profile.assets.coverFleet}
                onSelect={(u) => updateAsset("coverFleet", u)}
              />
            </div>
          </div>

          <div className="cover-bottom">
            <div className="cover-title-group">
              <div className="cover-kicker">
                <EditableText
                  value={taglineLoc}
                  label="Slogan bìa (đồng bộ Website)"
                  syncHint="Cập nhật đồng thời toàn Website, Chân trang & Hồ sơ."
                  onSaveLocalized={(val) => syncGlobalTriplet("tagline", val)}
                />
              </div>
              <div className="cover-h1-solid">
                <EditableText
                  value={profile.coverH1Solid}
                  label="Tiêu đề bìa dòng 1"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, coverH1Solid: val }))}
                />
              </div>
              <div className="cover-h1-stroke">
                <EditableText
                  value={profile.coverH1Stroke}
                  label="Tiêu đề bìa dòng 2"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, coverH1Stroke: val }))}
                />
              </div>
              <div className="cover-rule" />
              <div className="cover-company-name">
                <EditableText
                  value={companyLoc}
                  label="Tên doanh nghiệp bìa"
                  syncHint="Đồng bộ ngay Header, Chân trang, Liên hệ & Hồ sơ."
                  onSaveLocalized={(val) => syncGlobalTriplet("companyName", val)}
                />
              </div>
              <div className="cover-address">
                <EditableText
                  value={hqLoc}
                  label="Địa chỉ trụ sở bìa"
                  multiline
                  syncHint="Đồng bộ sang Liên hệ, Chân trang & Cấu hình."
                  onSaveLocalized={(val) => syncGlobalTriplet("headquarters", val)}
                />
              </div>
              <div className="cover-meta-pills">
                <span className="cover-meta-pill tabular">
                  {mstLabel}:{" "}
                  <EditableText
                    value={g.taxCode}
                    label="Mã số thuế"
                    plainText
                    onSavePlain={(val) => onPatchGlobal({ taxCode: val })}
                  />
                </span>
                <span className="cover-meta-pill tabular">
                  Hotline 24/7:{" "}
                  <EditableText
                    value={g.hotline}
                    label="Số Hotline"
                    plainText
                    onSavePlain={(val) => onPatchGlobal({ hotline: val })}
                  />
                </span>
                <span className="cover-meta-pill">
                  <EditableText
                    value={profile.coverMetaRight}
                    label="Nhãn tuyến bìa"
                    onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, coverMetaRight: val }))}
                  />
                </span>
              </div>
            </div>

            <div className="cover-qr-card">
              <div className="cover-qr-inner">
                <div className="cover-qr-svg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img data-studio-img="true" src={qrDataUrl} alt="QR Code" className="w-full h-full object-contain" />
                </div>
                <div className="cover-qr-tag">{shortName}</div>
              </div>
            </div>
          </div>
        </section>
      </PageFrame>

      {/* PAGE 02: TOC */}
      <PageFrame
        id="p02"
        title="Trang 02 — Mục Lục"
        toolbar={<EditableAddButton label="Thêm mục vào Mục lục" onClick={openAddToc} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={2} variant="even" />
          <div className="toc-wedge-mineral" />
          <div className="toc-wedge-navy" />

          <div className="toc-banner-ribbon">
            <div className="toc-banner-title">
              <EditableText
                value={profile.tocTitle}
                label="Tiêu đề Mục lục"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, tocTitle: val }))}
              />
            </div>
            <div className="toc-banner-sub">
              <EditableText
                value={profile.tocSub}
                label="Phụ đề Mục lục"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, tocSub: val }))}
              />
            </div>
          </div>

          <div className="toc-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.tocOfficeWide} alt="TOC Hero" style={{ objectPosition: "center 45%" }} />
            <EditableImageOverlay
              label="Đổi ảnh văn phòng"
              currentUrl={profile.assets.tocOfficeWide}
              onSelect={(u) => updateAsset("tocOfficeWide", u)}
            />
            <div className="toc-hero-caption">
              <span>
                <EditableText
                  value={profile.tocHeroCaption}
                  label="Chú thích ảnh Mục lục"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, tocHeroCaption: val }))}
                />
              </span>
              <span className="tabular">{mstLabel}: {g.taxCode}</span>
            </div>
          </div>

          <div className="toc-grid">
            {profile.tocEntries.map((item, idx) => (
              <div key={item.id} className="toc-item relative group">
                <div className="pr-14">
                  <span className="toc-item-label">
                    <EditableText
                      value={item.label}
                      label={`Tên mục #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const tocEntries = [...p.tocEntries];
                          tocEntries[idx] = { ...tocEntries[idx], label: val };
                          return { ...p, tocEntries };
                        })
                      }
                    />
                  </span>
                  <span className="toc-item-sub">
                    <EditableText
                      value={item.sub}
                      label={`Mô tả mục #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const tocEntries = [...p.tocEntries];
                          tocEntries[idx] = { ...tocEntries[idx], sub: val };
                          return { ...p, tocEntries };
                        })
                      }
                    />
                  </span>
                </div>
                <span className="toc-page-pill">
                  <EditableText
                    value={item.page}
                    plainText
                    label={`Số trang mục #${idx + 1}`}
                    onSavePlain={(val) =>
                      onUpdateProfile((p) => {
                        const tocEntries = [...p.tocEntries];
                        tocEntries[idx] = { ...tocEntries[idx], page: val };
                        return { ...p, tocEntries };
                      })
                    }
                  />
                </span>
                <div className="absolute right-8 -top-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <EditableItemActions
                    itemLabel={`mục ${idx + 1}`}
                    index={idx}
                    total={profile.tocEntries.length}
                    onMoveUp={() =>
                      onUpdateProfile((p) => ({ ...p, tocEntries: arrayMove(p.tocEntries, idx, -1) }))
                    }
                    onMoveDown={() =>
                      onUpdateProfile((p) => ({ ...p, tocEntries: arrayMove(p.tocEntries, idx, 1) }))
                    }
                    onDelete={() =>
                      onUpdateProfile((p) => ({
                        ...p,
                        tocEntries: p.tocEntries.filter((_, i) => i !== idx),
                      }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 03: OPEN LETTER */}
      <PageFrame
        id="p03"
        title="Trang 03 — Thư Ngỏ"
        toolbar={
          <EditableAddButton
            label="Thêm đoạn thư ngỏ"
            onClick={() =>
              onUpdateProfile((p) => ({
                ...p,
                openLetterParagraphs: [
                  ...p.openLetterParagraphs,
                  makeAllLoc("Đoạn chia sẻ bổ sung về năng lực vận hành và cam kết đồng hành của doanh nghiệp."),
                ],
              }))
            }
          />
        }
      >
        <section className="sheet">
          <RunningHeader pageNumber={3} variant="odd" light />
          <div className="letter-backdrop">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.openLetterPort} alt="Cảng biển" style={{ objectPosition: "center center" }} />
            <EditableImageOverlay
              label="Đổi ảnh nền thư ngỏ"
              position="top-left"
              currentUrl={profile.assets.openLetterPort}
              onSelect={(u) => updateAsset("openLetterPort", u)}
            />
          </div>

          <div className="letter-ribbon">
            <h2>
              <EditableText
                value={profile.openLetterTitle}
                label="Tiêu đề Thư ngỏ"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterTitle: val }))}
              />
            </h2>
            <span>
              <EditableText
                value={profile.openLetterSub}
                label="Phụ đề Thư ngỏ"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterSub: val }))}
              />
            </span>
          </div>

          <article className="letter-card-frame">
            <div className="horizon-rule" />
            <div className="letter-body">
              <div className="letter-salutation">
                <EditableText
                  value={profile.openLetterSalutation}
                  label="Lời chào mở đầu"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterSalutation: val }))}
                />
              </div>
              <p>
                <EditableText
                  value={profile.openLetterGreeting}
                  label="Đoạn chào hỏi (__COMPANY__ = Tên công ty)"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterGreeting: val }))}
                />
              </p>

              {profile.openLetterParagraphs.map((para, idx) => (
                <div key={idx} className="relative group">
                  <p>
                    <EditableText
                      value={para}
                      label={`Đoạn thư ngỏ #${idx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const list = [...p.openLetterParagraphs];
                          list[idx] = val;
                          return { ...p, openLetterParagraphs: list };
                        })
                      }
                    />
                  </p>
                  {profile.openLetterParagraphs.length > 1 && (
                    <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      <EditableItemActions
                        itemLabel={`đoạn ${idx + 1}`}
                        index={idx}
                        total={profile.openLetterParagraphs.length}
                        onDelete={() =>
                          onUpdateProfile((p) => ({
                            ...p,
                            openLetterParagraphs: p.openLetterParagraphs.filter((_, i) => i !== idx),
                          }))
                        }
                      />
                    </div>
                  )}
                </div>
              ))}

              <div className="letter-highlight-strip">
                “{taglineText}” —{" "}
                <EditableText
                  value={profile.openLetterHighlightTail}
                  label="Cam kết nổi bật trong thư ngỏ"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterHighlightTail: val }))}
                />
              </div>

              <p>
                <EditableText
                  value={profile.openLetterClosing}
                  label="Lời chúc kết thư"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterClosing: val }))}
                />
              </p>
              <p style={{ marginBottom: 0, whiteSpace: "pre-line" }}>
                <EditableText
                  value={profile.openLetterSignOff}
                  label="Lời kết ký tên"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterSignOff: val }))}
                />
              </p>

              <div className="letter-signature">
                <div style={{ fontSize: "7.8pt", color: "#94A3B8", maxWidth: "70mm" }}>
                  <div><strong>{companyNameText}</strong></div>
                  <div>{mstLabel}: <span className="tabular">{g.taxCode}</span> • Hotline: <span className="tabular">{g.hotline}</span></div>
                </div>
                <div className="letter-sig-block">
                  <div className="letter-sig-role">
                    <EditableText
                      value={profile.openLetterRole}
                      label="Chức danh người ký"
                      onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, openLetterRole: val }))}
                    />
                  </div>
                  <div className="letter-sig-name">
                    <EditableText
                      value={legalRepLoc}
                      label="Họ tên người đại diện"
                      syncHint="Đồng bộ toàn website, Liên hệ & Footer."
                      onSaveLocalized={(val) => syncGlobalTriplet("legalRep", val)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 04: COMPANY LEGAL INFO */}
      <PageFrame id="p04" title="Trang 04 — Thông Tin Doanh Nghiệp">
        <section className="sheet">
          <RunningHeader pageNumber={4} variant="even" />
          <div className="legal-top-amber-slash" />
          <div className="legal-top-wedge" />
          <div className="legal-top-navy-corner" />

          <div className="legal-header-block">
            <h2 style={{ whiteSpace: "pre-line" }}>
              <EditableText
                value={profile.companyInfoTitle}
                label="Tiêu đề Thông tin DN"
                multiline
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, companyInfoTitle: val }))}
              />
            </h2>
            <div className="legal-header-bar" />
          </div>

          <div className="legal-navy-band">
            <div className="legal-watermark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.brandWallClose} alt="Brand Wall" style={{ objectPosition: "center center" }} />
            </div>
            <EditableImageOverlay
              label="Đổi ảnh nền khối"
              position="top-left"
              compact
              currentUrl={profile.assets.brandWallClose}
              onSelect={(u) => updateAsset("brandWallClose", u)}
            />

            <div className="legal-medallion">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-img" src={profile.assets.logoWhiteBg} alt="Emblem" />
              <EditableImageOverlay
                label="Logo"
                compact
                position="bottom-right"
                currentUrl={profile.assets.logoWhiteBg}
                onSelect={(u) => updateAsset("logoWhiteBg", u)}
              />
            </div>

            <div className="legal-grid">
              <div className="legal-field card">
                <div className="legal-field-head">
                  <span className="legal-icon-box"><BrochureIconSvg name="building" size={14} color="#38BDF8" /></span>
                  <span className="legal-field-title">
                    <EditableText
                      value={profile.companyFields.nameTitle}
                      label="Nhãn ô Tên doanh nghiệp"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, nameTitle: val },
                        }))
                      }
                    />
                  </span>
                </div>
                <div className="legal-field-val">
                  {!hiddenLegalSet.has("companyName") && (
                    <>
                      <strong>
                        <EditableText
                          value={companyLoc}
                          label="Tên công ty chính thức"
                          onSaveLocalized={(val) => syncGlobalTriplet("companyName", val)}
                        />
                      </strong>
                      <br />
                    </>
                  )}
                  {tLoc(profile.companyFields.tradeNameLabel, locale)} <strong>{shortName}</strong>
                  {!hiddenLegalSet.has("taxCode") && (
                    <>
                      <br />
                      {tLoc(profile.companyFields.taxLabel, locale)}{" "}
                      <strong className="tabular">
                        <EditableText
                          value={g.taxCode}
                          plainText
                          label="Mã số thuế"
                          onSavePlain={(val) => onPatchGlobal({ taxCode: val })}
                        />
                      </strong>
                    </>
                  )}
                </div>
              </div>

              <div className="legal-field card">
                <div className="legal-field-head">
                  <span className="legal-icon-box"><BrochureIconSvg name="mapPin" size={14} color="#38BDF8" /></span>
                  <span className="legal-field-title">
                    <EditableText
                      value={profile.companyFields.hqTitle}
                      label="Nhãn ô Trụ sở"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, hqTitle: val },
                        }))
                      }
                    />
                  </span>
                </div>
                <div className="legal-field-val">
                  <strong>{tLoc(profile.companyFields.hqLabel, locale)}</strong>{" "}
                  <EditableText
                    value={hqLoc}
                    label="Địa chỉ trụ sở chính"
                    multiline
                    onSaveLocalized={(val) => syncGlobalTriplet("headquarters", val)}
                  />
                  <br />
                  <strong>{tLoc(profile.companyFields.gatesLabel, locale)}</strong>{" "}
                  <EditableText
                    value={branchLangSonLoc}
                    label="Điểm trực Lạng Sơn"
                    onSaveLocalized={(val) => syncGlobalTriplet("branchLangSon", val)}
                  />
                </div>
              </div>

              <div className="legal-field card">
                <div className="legal-field-head">
                  <span className="legal-icon-box"><BrochureIconSvg name="phone" size={14} color="#38BDF8" /></span>
                  <span className="legal-field-title">
                    <EditableText
                      value={profile.companyFields.hotlineTitle}
                      label="Nhãn ô Hotline"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, hotlineTitle: val },
                        }))
                      }
                    />
                  </span>
                </div>
                {/* Show both corporate companyPhone (editable via onPatchGlobal) and 24/7 hotline (Test.md S2) */}
                <div className="legal-field-val">
                  {!hiddenLegalSet.has("companyPhone") && (
                    <>
                      {tLoc(profile.companyFields.companyPhoneLabel, locale)}{" "}
                      <strong className="tabular">
                        <EditableText
                          value={companyPhoneVal}
                          plainText
                          label="Số điện thoại doanh nghiệp"
                          onSavePlain={(val) => onPatchGlobal({ companyPhone: val })}
                        />
                      </strong>
                      <br />
                    </>
                  )}
                  {!hiddenLegalSet.has("hotline") && (
                    <>
                      {tLoc(profile.companyFields.dispatchLabel, locale)}{" "}
                      <strong className="tabular">
                        <EditableText
                          value={g.hotline}
                          plainText
                          label="Số Hotline"
                          onSavePlain={(val) => onPatchGlobal({ hotline: val })}
                        />
                      </strong>
                      <br />
                    </>
                  )}
                  <EditableText
                    value={hoursLoc}
                    label="Thời gian làm việc"
                    onSaveLocalized={(val) => syncGlobalTriplet("workingHours", val)}
                  />
                </div>
              </div>

              <div className="legal-field card">
                <div className="legal-field-head">
                  <span className="legal-icon-box"><BrochureIconSvg name="mail" size={14} color="#38BDF8" /></span>
                  <span className="legal-field-title">
                    <EditableText
                      value={profile.companyFields.portalTitle}
                      label="Nhãn ô Email"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, portalTitle: val },
                        }))
                      }
                    />
                  </span>
                </div>
                <div className="legal-field-val">
                  {!hiddenLegalSet.has("email") && (
                    <>
                      Email:{" "}
                      <strong>
                        <EditableText
                          value={g.email}
                          plainText
                          label="Email doanh nghiệp"
                          onSavePlain={(val) => onPatchGlobal({ email: val })}
                        />
                      </strong>
                      <br />
                    </>
                  )}
                  Website: <strong>{websiteUrl}</strong>
                </div>
              </div>

              <div className="legal-field card">
                <div className="legal-field-head">
                  <span className="legal-icon-box"><BrochureIconSvg name="globe" size={14} color="#38BDF8" /></span>
                  <span className="legal-field-title">
                    <EditableText
                      value={profile.companyFields.portsTitle}
                      label="Nhãn ô Văn phòng Cảng"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, portsTitle: val },
                        }))
                      }
                    />
                  </span>
                </div>
                <div className="legal-field-val">
                  <strong>{tLoc(profile.companyFields.haiPhongLabel, locale)}</strong>{" "}
                  <EditableText
                    value={branchHaiPhongLoc}
                    label="Văn phòng Hải Phòng"
                    onSaveLocalized={(val) => syncGlobalTriplet("branchHaiPhong", val)}
                  />
                  <br />
                  <strong>{tLoc(profile.companyFields.coToLabel, locale)}</strong>{" "}
                  <EditableText
                    value={branchCoToLoc}
                    label="Điểm trực Cô Tô"
                    onSaveLocalized={(val) => syncGlobalTriplet("branchCoTo", val)}
                  />
                </div>
              </div>

              <div className="legal-field card">
                <div className="legal-field-head">
                  <span className="legal-icon-box"><BrochureIconSvg name="userCheck" size={14} color="#38BDF8" /></span>
                  <span className="legal-field-title">
                    <EditableText
                      value={profile.companyFields.repTitle}
                      label="Nhãn ô Đại diện"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, repTitle: val },
                        }))
                      }
                    />
                  </span>
                </div>
                <div className="legal-field-val">
                  {!hiddenLegalSet.has("legalRep") && (
                    <>
                      {tLoc(profile.companyFields.directorLabel, locale)}{" "}
                      <strong>
                        <EditableText
                          value={legalRepLoc}
                          label="Người đại diện pháp luật"
                          onSaveLocalized={(val) => syncGlobalTriplet("legalRep", val)}
                        />
                      </strong>
                      <br />
                    </>
                  )}
                  {tLoc(profile.companyFields.ecosystemLabel, locale)}{" "}
                  <strong>
                    <EditableText
                      value={profile.companyFields.ecosystemValue}
                      label="Mô tả hệ sinh thái trang 04"
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          companyFields: { ...p.companyFields, ecosystemValue: val },
                        }))
                      }
                    />
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {legalExtraItems.length > 0 && (
            <div className="legal-extras-strip">
              {legalExtraItems.map((it) => (
                <div key={it.id} className="legal-extra-item">
                  <strong>{tLoc(it.label, locale)}:</strong> {tLoc(it.value, locale)}
                </div>
              ))}
            </div>
          )}

          <div className="legal-bottom-split">
            <div className="legal-bottom-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.officeWorkstations} alt="Văn phòng" style={{ objectPosition: "center 40%" }} />
              <EditableImageOverlay
                label="Đổi ảnh văn phòng đáy"
                position="top-left"
                currentUrl={profile.assets.officeWorkstations}
                onSelect={(u) => updateAsset("officeWorkstations", u)}
              />
            </div>
            <div className="legal-bottom-wedge-right" />
            <div className="legal-bottom-badge">
              <div style={{ fontSize: "7.5pt", letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.85 }}>
                <EditableText
                  value={profile.legalBadgeEyebrow}
                  label="Nhãn huy hiệu pháp lý"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, legalBadgeEyebrow: val }))}
                />
              </div>
              <div style={{ fontSize: "13pt", fontWeight: 800 }} className="tabular">{mstLabel} {g.taxCode}</div>
              <div style={{ fontSize: "7.5pt", color: "#38BDF8", fontWeight: 600 }}>
                <EditableText
                  value={profile.legalBadgeNote}
                  label="Ghi chú huy hiệu pháp lý"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, legalBadgeNote: val }))}
                />
              </div>
            </div>
          </div>
        </section>
      </PageFrame>

      {/* PAGE 05: BUSINESS LICENSE DKKD */}
      <PageFrame id="p05" title="Trang 05 — Cơ Sở Pháp Lý & ĐKKD">
        <section className="sheet">
          <RunningHeader pageNumber={5} variant="odd" />
          <div className="dkkd-header">
            <div>
              <h2>
                <EditableText
                  value={profile.dkkdTitle}
                  label="Tiêu đề Cơ sở pháp lý"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, dkkdTitle: val }))}
                />
              </h2>
              <div className="dkkd-sub">
                <EditableText
                  value={profile.dkkdSubPrefix}
                  label="Phụ đề ĐKKD"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, dkkdSubPrefix: val }))}
                />{" "}
                • {companyNameText}
              </div>
              <div className="legal-header-bar" style={{ marginTop: "2.5mm" }} />
            </div>
            <div className="dkkd-brand-card">
              <div className="dkkd-logo-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="logo-img" src={logoSrc} alt="Logo" />
              </div>
              <span className="dkkd-mst-pill tabular">{mstLabel}: {g.taxCode}</span>
            </div>
          </div>

          <div className="dkkd-bottom-band">
            <div className="dkkd-bottom-accent" />
          </div>

          <div className="dkkd-stage">
            <div className="dkkd-doc-frame page-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.dkkdPage1} alt="ĐKKD Trang 1" />
              <EditableImageOverlay
                label="Đổi ảnh ĐKKD 1"
                compact
                currentUrl={profile.assets.dkkdPage1}
                onSelect={(u) => updateAsset("dkkdPage1", u)}
              />
            </div>
            <div className="dkkd-doc-frame page-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.dkkdPage2} alt="ĐKKD Trang 2" />
              <EditableImageOverlay
                label="Đổi ảnh ĐKKD 2"
                compact
                currentUrl={profile.assets.dkkdPage2}
                onSelect={(u) => updateAsset("dkkdPage2", u)}
              />
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 06: ECOSYSTEM DIAGRAM */}
      <PageFrame
        id="p06"
        title="Trang 06 — Sơ Đồ Hệ Sinh Thái"
        toolbar={<EditableAddButton label="Thêm đơn vị vào sơ đồ" onClick={openAddEcoUnit} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={6} variant="even" />
          <div className="eco-header">
            <h2>
              <EditableText
                value={profile.ecoTitle}
                label="Tiêu đề Hệ sinh thái"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, ecoTitle: val }))}
              />
            </h2>
            <p>
              <EditableText
                value={profile.ecoDesc}
                label="Mô tả Hệ sinh thái"
                multiline
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, ecoDesc: val }))}
              />
            </p>
          </div>

          <div className="eco-hub-zone">
            <div className="eco-map-bg"><CorridorBackdropSvg /></div>

            <div
              className="eco-cards-row"
              style={{
                gridTemplateColumns: `repeat(${Math.min(4, ecoCols)}, minmax(0, 1fr))`,
                gap: ecoCols >= 4 ? "3.2mm" : "7mm",
              }}
            >
              {profile.ecosystem.map((unit, idx) => (
                <div key={unit.id || `eco-${idx}`} className="eco-card card relative group">
                  <span className="eco-card-num tabular">{String(idx + 1).padStart(2, "0")}</span>
                  <div className="pr-2 pt-2">
                    <div className="eco-card-tag">
                      <EditableText
                        value={unit.tag}
                        label={`Tag đơn vị #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const ecosystem = [...p.ecosystem];
                            ecosystem[idx] = { ...ecosystem[idx], tag: val };
                            return { ...p, ecosystem };
                          })
                        }
                      />
                    </div>
                    <div className="eco-card-name">
                      <EditableText
                        value={unit.name}
                        label={`Tên đơn vị sơ đồ #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const ecosystem = [...p.ecosystem];
                            ecosystem[idx] = { ...ecosystem[idx], name: val };
                            return { ...p, ecosystem };
                          })
                        }
                      />
                    </div>
                    <div className="eco-card-role">
                      <EditableText
                        value={unit.role}
                        label={`Vai trò đơn vị #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const ecosystem = [...p.ecosystem];
                            ecosystem[idx] = { ...ecosystem[idx], role: val };
                            return { ...p, ecosystem };
                          })
                        }
                      />
                    </div>
                    <p className="eco-card-desc">
                      <EditableText
                        value={unit.desc}
                        label={`Mô tả đơn vị #${idx + 1}`}
                        multiline
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const ecosystem = [...p.ecosystem];
                            ecosystem[idx] = { ...ecosystem[idx], desc: val };
                            return { ...p, ecosystem };
                          })
                        }
                      />
                    </p>
                  </div>
                  <div className="eco-card-metric tabular">
                    <EditableText
                      value={unit.metric}
                      plainText
                      label={`Số nổi bật #${idx + 1}`}
                      onSavePlain={(val) =>
                        onUpdateProfile((p) => {
                          const ecosystem = [...p.ecosystem];
                          ecosystem[idx] = { ...ecosystem[idx], metric: val };
                          return { ...p, ecosystem };
                        })
                      }
                    />{" "}
                    —{" "}
                    <EditableText
                      value={unit.metricLabel}
                      label={`Nhãn chỉ số #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const ecosystem = [...p.ecosystem];
                          ecosystem[idx] = { ...ecosystem[idx], metricLabel: val };
                          return { ...p, ecosystem };
                        })
                      }
                    />
                  </div>
                  <div className="absolute top-1.5 right-1.5 z-30 opacity-90 group-hover:opacity-100">
                    <EditableItemActions
                      itemLabel={`đơn vị ${idx + 1}`}
                      index={idx}
                      total={profile.ecosystem.length}
                      onMoveUp={() =>
                        onUpdateProfile((p) => ({ ...p, ecosystem: arrayMove(p.ecosystem, idx, -1) }))
                      }
                      onMoveDown={() =>
                        onUpdateProfile((p) => ({ ...p, ecosystem: arrayMove(p.ecosystem, idx, 1) }))
                      }
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          ecosystem: p.ecosystem.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <svg className="eco-circuit-svg" viewBox="0 0 672 60" preserveAspectRatio="none" aria-hidden="true">
              {ecoCols === 1 ? (
                <>
                  <line x1="336" y1="4" x2="336" y2="56" stroke="#005B9E" strokeWidth="1.8" />
                  <circle cx="336" cy="4" r="3.5" fill="#005B9E" />
                  <circle cx="336" cy="56" r="3.5" fill="#005B9E" />
                </>
              ) : (
                profile.ecosystem.map((_, idx) => {
                  const palette = ["#0B1F3A", "#005B9E", "#D95B00", "#0369A1"];
                  const startX = Math.round(672 / (2 * ecoCols) + (idx * 672) / ecoCols);
                  const offsetFromCenter = idx - (ecoCols - 1) / 2;
                  const endX = Math.round(336 + offsetFromCenter * 20);
                  const stroke = palette[idx % palette.length];
                  const dir = endX > startX ? 1 : -1;
                  return (
                    <React.Fragment key={idx}>
                      {Math.abs(startX - endX) < 3 ? (
                        <line x1={startX} y1="4" x2={endX} y2="56" stroke={stroke} strokeWidth="1.8" />
                      ) : (
                        <path
                          d={`M ${startX} 4 L ${startX} 28 Q ${startX} 34 ${startX + 6 * dir} 34 L ${endX - 6 * dir} 34 Q ${endX} 34 ${endX} 40 L ${endX} 56`}
                          fill="none"
                          stroke={stroke}
                          strokeWidth="1.6"
                        />
                      )}
                      <circle cx={startX} cy="4" r="3.5" fill={stroke} />
                      <circle cx={endX} cy="56" r="3.5" fill={stroke} />
                    </React.Fragment>
                  );
                })
              )}
            </svg>

            <div className="eco-hub-capsule">
              <span>
                {shortName} •{" "}
                <EditableText
                  value={profile.ecoHubCapsule}
                  label="Nhãn Hub trung tâm"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, ecoHubCapsule: val }))}
                />
              </span>
            </div>
          </div>

          <div className="eco-lower-split">
            <div className="eco-lower-bottom-wedge" />
            <div className="eco-lower-left-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.officePerspective} alt="Operations Floor" />
              <EditableImageOverlay
                label="Đổi ảnh trái"
                compact
                currentUrl={profile.assets.officePerspective}
                onSelect={(u) => updateAsset("officePerspective", u)}
              />
            </div>
            <div className="eco-lower-navy-stripe" />

            <div className="eco-lower-ribbon">
              <EditableText
                value={profile.ecoLowerRibbon}
                label="Dải khẩu hiệu giữa trang 06"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, ecoLowerRibbon: val }))}
              />
            </div>

            <div className="eco-quote-box">
              <div className="eco-quote-mark">“</div>
              <div className="eco-quote-text">{taglineText}</div>
              <div style={{ fontSize: "8pt", color: "var(--ink-slate)", marginTop: "2mm", lineHeight: 1.48 }}>
                <EditableText
                  value={profile.ecoQuoteSub}
                  label="Chú thích dưới slogan trang 06"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, ecoQuoteSub: val }))}
                />
              </div>
            </div>

            <div className="eco-lower-right-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.teamDetermination} alt="Drivers" style={{ objectPosition: "center 35%" }} />
              <EditableImageOverlay
                label="Đổi ảnh phải"
                compact
                currentUrl={profile.assets.teamDetermination}
                onSelect={(u) => updateAsset("teamDetermination", u)}
              />
            </div>
          </div>
        </section>
      </PageFrame>

      {/* PAGE 07: KPI & FIELD EXECUTION PILLARS */}
      <PageFrame
        id="p07"
        title="Trang 07 — Chỉ Số KPI & Năng Lực Thực Địa"
        toolbar={
          <>
            <EditableAddButton label="Thêm KPI" onClick={openAddKpiStat} />
            <EditableAddButton
              label="Thêm cột năng lực"
              onClick={() =>
                onUpdateProfile((p) => ({
                  ...p,
                  pillars: [
                    ...p.pillars,
                    {
                      id: `pil-${Date.now()}`,
                      num: `0${p.pillars.length + 1}`,
                      title: makeAllLoc("Cột năng lực mới"),
                      bullets: [makeAllLoc("Điểm mạnh vận hành mới")],
                    },
                  ],
                }))
              }
            />
          </>
        }
      >
        <section className="sheet">
          <RunningHeader pageNumber={7} variant="odd" />
          <div className="kpi-top-split">
            <div className="kpi-top-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.fleetHorizontal} alt="Fleet Yard" style={{ objectPosition: "center 54%" }} />
              <EditableImageOverlay
                label="Đổi ảnh đội xe KPI"
                compact
                currentUrl={profile.assets.fleetHorizontal}
                onSelect={(u) => updateAsset("fleetHorizontal", u)}
              />
            </div>
            <div className="kpi-top-dark">
              {profile.stats.map((st, idx) => (
                <div key={st.id} className="kpi-box relative group">
                  <div className="kpi-num tabular">
                    <EditableText
                      value={st.num}
                      label={`Số KPI #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const stats = [...p.stats];
                          stats[idx] = { ...stats[idx], num: val };
                          return { ...p, stats };
                        })
                      }
                    />
                  </div>
                  <div className="kpi-label">
                    <EditableText
                      value={st.label}
                      label={`Tiêu đề KPI #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const stats = [...p.stats];
                          stats[idx] = { ...stats[idx], label: val };
                          return { ...p, stats };
                        })
                      }
                    />
                  </div>
                  <div className="kpi-sub">
                    <EditableText
                      value={st.sub}
                      label={`Mô tả KPI #${idx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const stats = [...p.stats];
                          stats[idx] = { ...stats[idx], sub: val };
                          return { ...p, stats };
                        })
                      }
                    />
                  </div>
                  <div className="absolute top-1 right-1 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EditableItemActions
                      dark
                      itemLabel={`KPI ${idx + 1}`}
                      index={idx}
                      total={profile.stats.length}
                      onDelete={() =>
                        onUpdateProfile((p) => ({ ...p, stats: p.stats.filter((_, i) => i !== idx) }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="kpi-intro-bar">
            <div>
              <h2>
                <EditableText
                  value={profile.pillarsTitle}
                  label="Tiêu đề Năng lực thực địa"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, pillarsTitle: val }))}
                />
              </h2>
              <div style={{ fontSize: "8.5pt", color: "var(--ink-slate)" }}>
                <EditableText
                  value={profile.pillarsSubtitle}
                  label="Phụ đề Năng lực thực địa"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, pillarsSubtitle: val }))}
                />
              </div>
            </div>
            <span style={{ padding: "4px 11px", borderRadius: "9999px", background: "var(--ink-navy)", color: "#FFFFFF", fontSize: "7.5pt", fontWeight: 700 }}>
              <EditableText
                value={profile.pillarsBadge}
                label="Badge năng lực"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, pillarsBadge: val }))}
              />
            </span>
          </div>

          <div className="pillars-grid">
            {profile.pillars.map((pillar, idx) => (
              <div key={pillar.id} className="pillar-card relative group">
                <div className="pillar-head">
                  <span className="pillar-icon-ring">
                    <BrochureIconSvg name={(["compass", "truck", "fileCheck", "shield"] as IconKey[])[idx % 4]} size={15} color="#38BDF8" />
                  </span>
                  <h3 className="pillar-title">
                    <EditableText
                      value={pillar.title}
                      label={`Tên cột năng lực #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const pillars = [...p.pillars];
                          pillars[idx] = { ...pillars[idx], title: val };
                          return { ...p, pillars };
                        })
                      }
                    />
                  </h3>
                </div>
                <ul className="pillar-bullets">
                  {pillar.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start justify-between gap-1">
                      <span className="flex-1">
                        <EditableText
                          value={b}
                          label={`Ý ${bIdx + 1} của cột ${idx + 1}`}
                          multiline
                          onSaveLocalized={(val) =>
                            onUpdateProfile((p) => {
                              const pillars = [...p.pillars];
                              const bullets = [...pillars[idx].bullets];
                              bullets[bIdx] = val;
                              pillars[idx] = { ...pillars[idx], bullets };
                              return { ...p, pillars };
                            })
                          }
                        />
                      </span>
                      {pillar.bullets.length > 1 && (
                        <button
                          type="button"
                          title="Xóa ý"
                          onClick={() =>
                            onUpdateProfile((p) => {
                              const pillars = [...p.pillars];
                              pillars[idx] = {
                                ...pillars[idx],
                                bullets: pillars[idx].bullets.filter((_, i) => i !== bIdx),
                              };
                              return { ...p, pillars };
                            })
                          }
                          className="text-rose-500 hover:text-rose-700 text-[10px] font-bold px-1 shrink-0"
                        >
                          ×
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProfile((p) => {
                      const pillars = [...p.pillars];
                      pillars[idx] = {
                        ...pillars[idx],
                        bullets: [...pillars[idx].bullets, makeAllLoc("Hạng mục năng lực mới")],
                      };
                      return { ...p, pillars };
                    })
                  }
                  className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-cobalt hover:underline"
                >
                  <Plus className="w-3 h-3" /> Thêm ý
                </button>
                <div className="absolute top-1.5 right-1.5 z-30 opacity-85 group-hover:opacity-100">
                  <EditableItemActions
                    itemLabel={`cột năng lực ${idx + 1}`}
                    index={idx}
                    total={profile.pillars.length}
                    onDelete={() =>
                      onUpdateProfile((p) => ({ ...p, pillars: p.pillars.filter((_, i) => i !== idx) }))
                    }
                  />
                </div>
              </div>
            ))}

            <div className="pillar-photo-cell">
              <div className="pillar-photo-offset">
                <div className="pillar-photo-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={profile.assets.directorLeadership} alt="Leadership" style={{ objectPosition: "center 18%" }} />
                  <EditableImageOverlay
                    label="Đổi ảnh lãnh đạo"
                    compact
                    currentUrl={profile.assets.directorLeadership}
                    onSelect={(u) => updateAsset("directorLeadership", u)}
                  />
                </div>
              </div>
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 08: VISION, MISSION & STRATEGY */}
      <PageFrame
        id="p08"
        title="Trang 08 — Tầm Nhìn, Sứ Mệnh & Chiến Lược"
        toolbar={
          <EditableAddButton
            label="Thêm trụ cột chiến lược"
            onClick={() =>
              onUpdateProfile((p) => ({
                ...p,
                vmStrategies: [
                  ...p.vmStrategies,
                  {
                    id: `vm-s-${Date.now()}`,
                    title: makeAllLoc("Trụ cột chiến lược mới"),
                    desc: makeAllLoc("Nội dung định hướng phát triển bền vững mới."),
                  },
                ],
              }))
            }
          />
        }
      >
        <section className="sheet vm-sheet">
          <RunningHeader pageNumber={8} variant="even" />
          <div className="vm-left-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.fleetVertical} alt="Vertical Fleet" />
            <EditableImageOverlay
              label="Đổi ảnh dọc trái"
              currentUrl={profile.assets.fleetVertical}
              onSelect={(u) => updateAsset("fleetVertical", u)}
            />
          </div>
          <div className="vm-vertical-ribbon" />
          <div className="vm-hairline" />

          <div className="vm-right-pane">
            <h2 className="vm-heading">
              <EditableText
                value={profile.vmHeadingLead}
                label="Tiêu đề Tầm nhìn (phần 1)"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, vmHeadingLead: val }))}
              />
              <br />
              <span>
                <EditableText
                  value={profile.vmHeadingAccent}
                  label="Tiêu đề Sứ mệnh (nhấn mạnh)"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, vmHeadingAccent: val }))}
                />
              </span>
            </h2>

            <div className="vm-block">
              <div className="vm-medallion">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.boardroomConference} alt="Vision" />
                <div className="vm-medallion-ring" />
                <EditableImageOverlay
                  label="Ảnh"
                  compact
                  position="bottom-right"
                  currentUrl={profile.assets.boardroomConference}
                  onSelect={(u) => updateAsset("boardroomConference", u)}
                />
              </div>
              <div className="vm-pill-bar">
                <EditableText
                  value={profile.visionTitle}
                  label="Tiêu đề Tầm nhìn"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, visionTitle: val }))}
                />
              </div>
              <p className="vm-copy">
                <EditableText
                  value={profile.visionText}
                  label="Nội dung Tầm nhìn"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, visionText: val }))}
                />
              </p>
            </div>

            <div className="vm-block" style={{ marginTop: "14mm" }}>
              <div className="vm-medallion">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.missionMedallion} alt="Mission" style={{ objectPosition: "center 20%" }} />
                <div className="vm-medallion-ring" />
                <EditableImageOverlay
                  label="Ảnh"
                  compact
                  position="bottom-right"
                  currentUrl={profile.assets.missionMedallion}
                  onSelect={(u) => updateAsset("missionMedallion", u)}
                />
              </div>
              <div className="vm-pill-bar amber">
                <EditableText
                  value={profile.missionTitle}
                  label="Tiêu đề Sứ mệnh"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, missionTitle: val }))}
                />
              </div>
              <p className="vm-copy">
                <EditableText
                  value={profile.missionText}
                  label="Nội dung Sứ mệnh"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, missionText: val }))}
                />
              </p>
            </div>

            <div className="vm-strategy-box">
              <div className="vm-strategy-title">
                <EditableText
                  value={profile.vmStrategyTitle}
                  label="Tiêu đề Chiến lược"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, vmStrategyTitle: val }))}
                />
              </div>
              <div className="vm-strategy-grid">
                {profile.vmStrategies.map((s, idx) => (
                  <div key={s.id} className="vm-strat-item card relative group">
                    <strong>
                      <EditableText
                        value={s.title}
                        label={`Chiến lược #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const vmStrategies = [...p.vmStrategies];
                            vmStrategies[idx] = { ...vmStrategies[idx], title: val };
                            return { ...p, vmStrategies };
                          })
                        }
                      />
                    </strong>
                    <p>
                      <EditableText
                        value={s.desc}
                        label={`Mô tả chiến lược #${idx + 1}`}
                        multiline
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const vmStrategies = [...p.vmStrategies];
                            vmStrategies[idx] = { ...vmStrategies[idx], desc: val };
                            return { ...p, vmStrategies };
                          })
                        }
                      />
                    </p>
                    <div className="absolute top-1 right-1 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                      <EditableItemActions
                        itemLabel={`chiến lược ${idx + 1}`}
                        index={idx}
                        total={profile.vmStrategies.length}
                        onDelete={() =>
                          onUpdateProfile((p) => ({
                            ...p,
                            vmStrategies: p.vmStrategies.filter((_, i) => i !== idx),
                          }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 09: CORE VALUES */}
      <PageFrame
        id="p09"
        title="Trang 09 — Giá Trị Cốt Lõi"
        toolbar={<EditableAddButton label="Thêm Giá trị cốt lõi" onClick={openAddCoreValue} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={9} variant="odd" />
          <div className="cv-side-backdrop">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.officeMainFloor} alt="Office Backdrop" />
            <EditableImageOverlay
              label="Đổi ảnh nền"
              compact
              currentUrl={profile.assets.officeMainFloor}
              onSelect={(u) => updateAsset("officeMainFloor", u)}
            />
          </div>

          <div className="cv-header">
            <h2>
              <EditableText
                value={profile.coreValuesTitle}
                label="Tiêu đề Giá trị cốt lõi"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, coreValuesTitle: val }))}
              />
            </h2>
            <div className="cv-header-rule" />
          </div>

          <div className="cv-dark-panel">
            <div className="cv-grid">
              {profile.coreValues.map((v, idx) => (
                <div key={v.id} className="card relative group">
                  <div className="cv-cell-head">
                    <button
                      type="button"
                      title="Nhấn để đổi biểu tượng"
                      onClick={() =>
                        openStructuredEditor({
                          title: `Đổi biểu tượng Giá trị #${idx + 1}`,
                          fields: [{ key: "icon", label: "Biểu tượng SVG", type: "select", options: ICON_SELECT_OPTIONS }],
                          initialValue: { icon: v.icon },
                          onSave: (val) =>
                            onUpdateProfile((p) => {
                              const coreValues = [...p.coreValues];
                              coreValues[idx] = { ...coreValues[idx], icon: val.icon };
                              return { ...p, coreValues };
                            }),
                        })
                      }
                      className="cv-icon cursor-pointer hover:ring-2 hover:ring-amber-300 transition-all"
                    >
                      <BrochureIconSvg name={v.icon} size={15} color="#FFFFFF" />
                    </button>
                    <span className="cv-title">
                      <EditableText
                        value={v.title}
                        label={`Giá trị #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const coreValues = [...p.coreValues];
                            coreValues[idx] = { ...coreValues[idx], title: val };
                            return { ...p, coreValues };
                          })
                        }
                      />
                    </span>
                  </div>
                  <p className="cv-desc">
                    <EditableText
                      value={v.desc}
                      label={`Mô tả giá trị #${idx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const coreValues = [...p.coreValues];
                          coreValues[idx] = { ...coreValues[idx], desc: val };
                          return { ...p, coreValues };
                        })
                      }
                    />
                  </p>
                  <div className="absolute -top-2 right-0 z-30 opacity-85 group-hover:opacity-100">
                    <EditableItemActions
                      dark
                      itemLabel={`giá trị ${idx + 1}`}
                      index={idx}
                      total={profile.coreValues.length}
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          coreValues: p.coreValues.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="cv-arch-wrap">
              <div className="cv-arch-white-ring" />
              <div className="cv-arch-outer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.documentReview} alt="Customs Team" style={{ objectPosition: "center 22%" }} />
                <EditableImageOverlay
                  label="Đổi ảnh vòm"
                  compact
                  position="center"
                  currentUrl={profile.assets.documentReview}
                  onSelect={(u) => updateAsset("documentReview", u)}
                />
              </div>
            </div>
          </div>
        </section>
      </PageFrame>

      {/* PAGE 10: WHY CHOOSE US MATRIX */}
      <PageFrame
        id="p10"
        title="Trang 10 — Ma Trận Vì Sao Chọn"
        toolbar={<EditableAddButton label="Thêm ô vào Ma trận" onClick={openAddWhyItem} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={10} variant="even" />
          <div className="why-header">
            <h2>
              <EditableText
                value={profile.whyUsHeading}
                label="Tiêu đề Vì sao chọn"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, whyUsHeading: val }))}
              />
            </h2>
            <div className="why-rule" />
            <p>
              <EditableText
                value={profile.whyUsDescription}
                label="Mô tả Vì sao chọn"
                multiline
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, whyUsDescription: val }))}
              />
            </p>
          </div>

          <div className="why-matrix-band">
            <div className="why-matrix-grid">
              <span className="why-diamond d1" />
              <span className="why-diamond d2" />
              {profile.whyMatrixItems.map((item, idx) => (
                <div key={item.id} className="why-cell matrix-cell relative group">
                  <button
                    type="button"
                    title="Nhấn để đổi biểu tượng"
                    onClick={() =>
                      openStructuredEditor({
                        title: `Đổi biểu tượng Ưu thế #${idx + 1}`,
                        fields: [{ key: "icon", label: "Biểu tượng SVG", type: "select", options: ICON_SELECT_OPTIONS }],
                        initialValue: { icon: item.icon },
                        onSave: (val) =>
                          onUpdateProfile((p) => {
                            const whyMatrixItems = [...p.whyMatrixItems];
                            whyMatrixItems[idx] = { ...whyMatrixItems[idx], icon: val.icon };
                            return { ...p, whyMatrixItems };
                          }),
                      })
                    }
                    className="why-circle-icon cursor-pointer hover:ring-2 hover:ring-amber-300 transition-all"
                  >
                    <BrochureIconSvg name={item.icon} size={22} color="#FFFFFF" />
                  </button>
                  <div className="why-cell-title">
                    <EditableText
                      value={item.title}
                      label={`Ưu thế #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const whyMatrixItems = [...p.whyMatrixItems];
                          whyMatrixItems[idx] = { ...whyMatrixItems[idx], title: val };
                          return { ...p, whyMatrixItems };
                        })
                      }
                    />
                  </div>
                  <p className="why-cell-desc">
                    <EditableText
                      value={item.desc}
                      label={`Mô tả ưu thế #${idx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const whyMatrixItems = [...p.whyMatrixItems];
                          whyMatrixItems[idx] = { ...whyMatrixItems[idx], desc: val };
                          return { ...p, whyMatrixItems };
                        })
                      }
                    />
                  </p>
                  <div className="absolute top-1.5 right-1.5 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EditableItemActions
                      dark
                      itemLabel={`ưu thế ${idx + 1}`}
                      index={idx}
                      total={profile.whyMatrixItems.length}
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          whyMatrixItems: p.whyMatrixItems.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="why-bottom-panorama">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.whyBottomPanorama} alt="Panorama" style={{ objectPosition: "center 45%" }} />
            <div className="why-bottom-fade" />
            <EditableImageOverlay
              label="Đổi ảnh panorama"
              currentUrl={profile.assets.whyBottomPanorama}
              onSelect={(u) => updateAsset("whyBottomPanorama", u)}
            />
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 11: QUALITY & PROCESS FLOW DIAGRAM */}
      <PageFrame
        id="p11"
        title="Trang 11 — Sơ Đồ Quy Trình Chất Lượng"
        toolbar={<EditableAddButton label="Thêm bước vào Sơ đồ Quy trình" onClick={openAddQmStep} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={11} variant="odd" />
          <div className="qm-header">
            <h2>
              <EditableText
                value={profile.qmHeading}
                label="Tiêu đề Sơ đồ Quy trình"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, qmHeading: val }))}
              />
            </h2>
            <div className="why-rule" />
          </div>

          <div className="qm-band">
            <svg className="qm-connector-ring" viewBox="0 0 476 310" aria-hidden="true">
              <rect x="64" y="34" width="160" height="242" rx="34" fill="#005B9E" opacity="0.92" />
              <rect x="252" y="34" width="160" height="242" rx="34" fill="#D95B00" opacity="0.92" />
              <circle cx="238" cy="155" r="96" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" strokeDasharray="6 5" />
            </svg>

            <div className="qm-quad-grid">
              {profile.qmSteps.map((s, idx) => {
                const posCls = ["tl", "tr", "bl", "br"][idx] || (idx % 2 === 0 ? "tl" : "tr");
                return (
                  <div key={s.id} className={`quad-card ${posCls} relative group`}>
                    <span className="quad-badge">
                      <EditableText
                        value={s.num}
                        plainText
                        label={`Số bước #${idx + 1}`}
                        onSavePlain={(val) =>
                          onUpdateProfile((p) => {
                            const qmSteps = [...p.qmSteps];
                            qmSteps[idx] = { ...qmSteps[idx], num: val };
                            return { ...p, qmSteps };
                          })
                        }
                      />
                    </span>
                    <h3 className="quad-title">
                      <EditableText
                        value={s.title}
                        label={`Tên bước quy trình #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const qmSteps = [...p.qmSteps];
                            qmSteps[idx] = { ...qmSteps[idx], title: val };
                            return { ...p, qmSteps };
                          })
                        }
                      />
                    </h3>
                    <p className="quad-desc">
                      <EditableText
                        value={s.desc}
                        label={`Mô tả bước #${idx + 1}`}
                        multiline
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const qmSteps = [...p.qmSteps];
                            qmSteps[idx] = { ...qmSteps[idx], desc: val };
                            return { ...p, qmSteps };
                          })
                        }
                      />
                    </p>
                    <div className="absolute bottom-2 right-2 z-30 opacity-85 group-hover:opacity-100">
                      <EditableItemActions
                        itemLabel={`bước ${idx + 1}`}
                        index={idx}
                        total={profile.qmSteps.length}
                        onMoveUp={() =>
                          onUpdateProfile((p) => ({ ...p, qmSteps: arrayMove(p.qmSteps, idx, -1) }))
                        }
                        onMoveDown={() =>
                          onUpdateProfile((p) => ({ ...p, qmSteps: arrayMove(p.qmSteps, idx, 1) }))
                        }
                        onDelete={() =>
                          onUpdateProfile((p) => ({
                            ...p,
                            qmSteps: p.qmSteps.filter((_, i) => i !== idx),
                          }))
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="qm-center-hub">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-img" src={profile.assets.qmCenterLogo} alt="Hub Logo" />
              <EditableImageOverlay
                label="Logo"
                compact
                position="bottom-right"
                currentUrl={profile.assets.qmCenterLogo}
                onSelect={(u) => updateAsset("qmCenterLogo", u)}
              />
            </div>
          </div>

          <div className="qm-bottom-quote">
            <div className="qm-bottom-quote-bg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.qmBottomBg} alt="Quote Bg" style={{ objectPosition: "center 35%" }} />
            </div>
            <EditableImageOverlay
              label="Đổi ảnh nền châm ngôn"
              compact
              position="top-left"
              currentUrl={profile.assets.qmBottomBg}
              onSelect={(u) => updateAsset("qmBottomBg", u)}
            />
            <div className="qm-bottom-quote-inner">
              <div style={{ fontSize: "24pt", color: "var(--hero-gantry)", lineHeight: 0.7 }}>“</div>
              <div className="qm-quote-vi">
                <EditableText
                  value={profile.qmQuotePrimary}
                  label="Câu châm ngôn chính"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, qmQuotePrimary: val }))}
                />
              </div>
              <div className="qm-quote-en">
                <EditableText
                  value={profile.qmQuoteSecondary}
                  label="Câu châm ngôn phụ"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, qmQuoteSecondary: val }))}
                />
              </div>
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 12: ORGANIZATION CHART */}
      <PageFrame
        id="p12"
        title="Trang 12 — Sơ Đồ Tổ Chức & Nhân Lực"
        toolbar={<EditableAddButton label="Thêm Phòng Ban vào Sơ đồ" onClick={openAddOrgDept} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={12} variant="even" />
          <div className="org-halftone" />

          <div className="org-header">
            <h2>
              <EditableText
                value={profile.orgHeading}
                label="Tiêu đề Sơ đồ Tổ chức"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, orgHeading: val }))}
              />
            </h2>
            <div className="cv-header-rule" />
          </div>

          <div className="org-tree">
            <div className="org-director org-node">
              <strong>
                <EditableText
                  value={profile.orgDirectorTitle}
                  label="Chức danh khối Giám đốc"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, orgDirectorTitle: val }))}
                />
              </strong>
              <span>
                <EditableText
                  value={legalRepLoc}
                  label="Tên Giám đốc"
                  onSaveLocalized={(val) => syncGlobalTriplet("legalRep", val)}
                />{" "}
                •{" "}
                <EditableText
                  value={profile.orgDirectorSubTail}
                  label="Vai trò Giám đốc"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, orgDirectorSubTail: val }))}
                />
              </span>
            </div>

            {/* Dynamic tree connector SVG matching orgDepts.length */}
            <svg viewBox="0 0 680 34" width="100%" height="34" style={{ display: "block", marginBottom: "-8mm" }} aria-hidden="true">
              {orgCols === 1 ? (
                <line x1="340" y1="0" x2="340" y2="32" stroke="#44556B" strokeWidth="1.6" />
              ) : (
                <>
                  <line x1="340" y1="0" x2="340" y2="16" stroke="#44556B" strokeWidth="1.6" />
                  <path
                    d={`M ${Math.round(680 / (2 * orgCols))} 16 L ${Math.round(680 / (2 * orgCols) + ((orgCols - 1) * 680) / orgCols)} 16`}
                    stroke="#44556B"
                    strokeWidth="1.6"
                    fill="none"
                  />
                  {profile.orgDepts.map((_, idx) => {
                    const cx = Math.round(680 / (2 * orgCols) + (idx * 680) / orgCols);
                    return <line key={idx} x1={cx} y1="16" x2={cx} y2="32" stroke="#44556B" strokeWidth="1.5" />;
                  })}
                </>
              )}
            </svg>

            <div className="org-depts-grid" style={{ gridTemplateColumns: `repeat(${orgCols}, 1fr)` }}>
              {profile.orgDepts.map((d, idx) => (
                <div key={d.id} className="org-dept-col relative group">
                  <div className="org-dept-pill org-node">
                    <EditableText
                      value={d.name}
                      label={`Tên phòng ban #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const orgDepts = [...p.orgDepts];
                          orgDepts[idx] = { ...orgDepts[idx], name: val };
                          return { ...p, orgDepts };
                        })
                      }
                    />
                  </div>
                  <div className="org-arrow-down" />
                  <div className="org-sub-node org-node">
                    <EditableText
                      value={d.sub1}
                      label={`Nhánh 1 phòng ${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const orgDepts = [...p.orgDepts];
                          orgDepts[idx] = { ...orgDepts[idx], sub1: val };
                          return { ...p, orgDepts };
                        })
                      }
                    />
                  </div>
                  <div className="org-arrow-down" />
                  <div className="org-sub-node org-node">
                    <EditableText
                      value={d.sub2}
                      label={`Nhánh 2 phòng ${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const orgDepts = [...p.orgDepts];
                          orgDepts[idx] = { ...orgDepts[idx], sub2: val };
                          return { ...p, orgDepts };
                        })
                      }
                    />
                  </div>
                  <div className="absolute -top-3 right-0 z-30 opacity-85 group-hover:opacity-100">
                    <EditableItemActions
                      itemLabel={`phòng ${idx + 1}`}
                      index={idx}
                      total={profile.orgDepts.length}
                      onMoveUp={() =>
                        onUpdateProfile((p) => ({ ...p, orgDepts: arrayMove(p.orgDepts, idx, -1) }))
                      }
                      onMoveDown={() =>
                        onUpdateProfile((p) => ({ ...p, orgDepts: arrayMove(p.orgDepts, idx, 1) }))
                      }
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          orgDepts: p.orgDepts.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="org-mid-stats">
            {profile.orgStats.map((st, idx) => (
              <div key={st.id} className="org-mid-stat-pill">
                <strong className="tabular">
                  <EditableText
                    value={st.num}
                    plainText
                    label={`Con số nhân sự #${idx + 1}`}
                    onSavePlain={(val) =>
                      onUpdateProfile((p) => {
                        const orgStats = [...p.orgStats];
                        orgStats[idx] = { ...orgStats[idx], num: val };
                        return { ...p, orgStats };
                      })
                    }
                  />
                </strong>
                <span>
                  <EditableText
                    value={st.desc}
                    label={`Mô tả nhân sự #${idx + 1}`}
                    onSaveLocalized={(val) =>
                      onUpdateProfile((p) => {
                        const orgStats = [...p.orgStats];
                        orgStats[idx] = { ...orgStats[idx], desc: val };
                        return { ...p, orgStats };
                      })
                    }
                  />
                </span>
              </div>
            ))}
          </div>

          <div className="org-staff-banner">
            <div className="org-staff-copy">
              <strong>
                <EditableText
                  value={profile.orgBannerTitle}
                  label="Tiêu đề khối nhân sự"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, orgBannerTitle: val }))}
                />
              </strong>
              {profile.orgBannerBullets.map((b, bIdx) => (
                <React.Fragment key={bIdx}>
                  <br />•{" "}
                  <EditableText
                    value={b}
                    label={`Ý nhân sự #${bIdx + 1}`}
                    multiline
                    onSaveLocalized={(val) =>
                      onUpdateProfile((p) => {
                        const orgBannerBullets = [...p.orgBannerBullets];
                        orgBannerBullets[bIdx] = val;
                        return { ...p, orgBannerBullets };
                      })
                    }
                  />
                </React.Fragment>
              ))}
            </div>

            <HumanPictogramsRow />

            <div className="org-staff-copy" style={{ borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: "3mm", fontSize: "8.3pt" }}>
              <EditableText
                value={profile.orgBannerClosing}
                label="Câu kết khối nhân sự"
                multiline
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, orgBannerClosing: val }))}
              />
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 13: FLEET & EQUIPMENT COLLAGE */}
      <PageFrame
        id="p13"
        title="Trang 13 — Sơ Đồ Thiết Bị & Đội Phương Tiện"
        toolbar={
          <>
            <EditableAddButton label="Thêm vòng tròn thiết bị" onClick={openAddEqRing} />
            <EditableAddButton label="Thêm ảnh thiết bị" onClick={openAddEqPhoto} />
          </>
        }
      >
        <section className="sheet">
          <RunningHeader pageNumber={13} variant="odd" />
          <div className="eq-bg-watermark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.eqWatermark} alt="Watermark" style={{ objectPosition: "center 45%" }} />
          </div>

          <div className="eq-sheet-card">
            <div className="eq-navy-head">
              <h2>
                <EditableText
                  value={profile.eqTitle}
                  label="Tiêu đề Thiết bị"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, eqTitle: val }))}
                />
              </h2>
              <p>
                <EditableText
                  value={profile.eqDesc}
                  label="Mô tả Thiết bị"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, eqDesc: val }))}
                />
              </p>
            </div>

            <div className="eq-rings-row">
              {profile.eqRings.map((r, idx) => (
                <React.Fragment key={r.id}>
                  <div className="eq-ring-item relative group">
                    <button
                      type="button"
                      title="Nhấn để đổi biểu tượng vòng"
                      onClick={() =>
                        openStructuredEditor({
                          title: `Đổi biểu tượng Thiết bị #${idx + 1}`,
                          fields: [{ key: "icon", label: "Biểu tượng vòng tròn", type: "select", options: ICON_SELECT_OPTIONS }],
                          initialValue: { icon: r.icon },
                          onSave: (val) =>
                            onUpdateProfile((p) => {
                              const eqRings = [...p.eqRings];
                              eqRings[idx] = { ...eqRings[idx], icon: val.icon };
                              return { ...p, eqRings };
                            }),
                        })
                      }
                      className="eq-ring-svg cursor-pointer hover:scale-105 transition-transform"
                    >
                      <svg viewBox="0 0 80 80" width="76" height="76" style={{ position: "absolute", inset: 0 }}>
                        <circle cx="40" cy="40" r="35" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                        <circle cx="40" cy="40" r="35" fill="none" stroke="#D95B00" strokeWidth="3.5" strokeDasharray="135 85" strokeLinecap="round" transform="rotate(-35 40 40)" />
                      </svg>
                      <div style={{ position: "relative", zIndex: 2, color: "#0B1F3A" }}>
                        <BrochureIconSvg name={r.icon} size={24} color="#005B9E" strokeWidth={1.75} />
                      </div>
                    </button>
                    <div className="eq-ring-label">
                      <EditableText
                        value={r.label}
                        label={`Nhãn vòng thiết bị #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const eqRings = [...p.eqRings];
                            eqRings[idx] = { ...eqRings[idx], label: val };
                            return { ...p, eqRings };
                          })
                        }
                      />
                    </div>
                    <div className="absolute -top-2 right-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                      <EditableItemActions
                        itemLabel={`vòng ${idx + 1}`}
                        index={idx}
                        total={profile.eqRings.length}
                        onDelete={() =>
                          onUpdateProfile((p) => ({ ...p, eqRings: p.eqRings.filter((_, i) => i !== idx) }))
                        }
                      />
                    </div>
                  </div>
                  {idx < profile.eqRings.length - 1 && <div className="eq-ring-arrow">→</div>}
                </React.Fragment>
              ))}
            </div>

            <div className="eq-collage">
              <div className="eq-col-left">
                {profile.eqGallery.slice(0, gallerySplitIdx).map((item, idx) => (
                  <div key={item.id} className="eq-photo-box relative group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={tLoc(item.caption, locale)} />
                    <EditableImageOverlay
                      label="Đổi ảnh"
                      compact
                      position="top-left"
                      currentUrl={item.image}
                      onSelect={(u) =>
                        onUpdateProfile((p) => {
                          const eqGallery = [...p.eqGallery];
                          eqGallery[idx] = { ...eqGallery[idx], image: u };
                          return { ...p, eqGallery };
                        })
                      }
                    />
                    <div className="eq-photo-caption">
                      <EditableText
                        value={item.caption}
                        label={`Chú thích ảnh thiết bị #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const eqGallery = [...p.eqGallery];
                            eqGallery[idx] = { ...eqGallery[idx], caption: val };
                            return { ...p, eqGallery };
                          })
                        }
                      />
                    </div>
                    {profile.eqGallery.length > 2 && (
                      <div className="absolute top-1.5 right-1.5 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <EditableItemActions
                          itemLabel={`ảnh ${idx + 1}`}
                          index={idx}
                          total={profile.eqGallery.length}
                          onDelete={() =>
                            onUpdateProfile((p) => ({
                              ...p,
                              eqGallery: p.eqGallery.filter((_, i) => i !== idx),
                            }))
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="eq-col-right">
                {profile.eqGallery.slice(gallerySplitIdx).map((item, subIdx) => {
                  const idx = gallerySplitIdx + subIdx;
                  return (
                    <div key={item.id} className="eq-photo-box relative group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={tLoc(item.caption, locale)} />
                      <EditableImageOverlay
                        label="Đổi ảnh"
                        compact
                        position="top-left"
                        currentUrl={item.image}
                        onSelect={(u) =>
                          onUpdateProfile((p) => {
                            const eqGallery = [...p.eqGallery];
                            eqGallery[idx] = { ...eqGallery[idx], image: u };
                            return { ...p, eqGallery };
                          })
                        }
                      />
                      <div className="eq-photo-caption">
                        <EditableText
                          value={item.caption}
                          label={`Chú thích ảnh thiết bị #${idx + 1}`}
                          onSaveLocalized={(val) =>
                            onUpdateProfile((p) => {
                              const eqGallery = [...p.eqGallery];
                              eqGallery[idx] = { ...eqGallery[idx], caption: val };
                              return { ...p, eqGallery };
                            })
                          }
                        />
                      </div>
                      {profile.eqGallery.length > 2 && (
                        <div className="absolute top-1.5 right-1.5 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                          <EditableItemActions
                            itemLabel={`ảnh ${idx + 1}`}
                            index={idx}
                            total={profile.eqGallery.length}
                            onDelete={() =>
                              onUpdateProfile((p) => ({
                                ...p,
                                eqGallery: p.eqGallery.filter((_, i) => i !== idx),
                              }))
                            }
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 14: SERVICE 01 CUSTOMS & 4 BORDER GATES */}
      <PageFrame
        id="p14"
        title="Trang 14 — Dịch Vụ 01 & Cửa Khẩu"
        toolbar={
          <>
            <EditableAddButton label="Thêm năng lực DV1" onClick={() => addServiceCap(0)} />
            <EditableAddButton label="Thêm cửa khẩu mới" onClick={openAddGate} />
          </>
        }
      >
        <section className="sheet">
          <RunningHeader pageNumber={14} variant="even" />
          <div className="svc1-top-band">
            <div className="svc1-wedge-amber" />
            <div className="svc1-wedge-navy">
              <span className="svc1-eyebrow">
                <EditableText
                  value={profile.svc1Eyebrow}
                  label="Eyebrow Dịch vụ 01"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc1Eyebrow: val }))}
                />
              </span>
              <h2>
                <EditableText
                  value={profile.svc1Heading}
                  label="Tiêu đề Dịch vụ 01"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc1Heading: val }))}
                />
              </h2>
            </div>
          </div>

          <div className="svc1-mid-split">
            <div>
              {profile.services[0] && (
                <div className="svc1-quote-card">
                  <p>
                    <EditableText
                      value={profile.services[0].lead}
                      label="Mô tả dẫn Dịch vụ 01"
                      multiline
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const services = [...p.services];
                          services[0] = { ...services[0], lead: val };
                          return { ...p, services };
                        })
                      }
                    />
                  </p>
                </div>
              )}
              <div className="svc1-cap-pills">{renderSvcCapBlock(0, "svc1-cap-mini", "mini")}</div>
            </div>

            <div className="svc1-portrait-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.customs2} alt="Customs Portrait" style={{ objectPosition: "center 22%" }} />
              <EditableImageOverlay
                label="Đổi ảnh"
                compact
                currentUrl={profile.assets.customs2}
                onSelect={(u) => updateAsset("customs2", u)}
              />
            </div>
          </div>

          <div className="gates-section">
            <div className="gates-section-head">
              <h3>
                <EditableText
                  value={profile.svc1GatesTitle}
                  label="Tiêu đề lưới 4 Cửa khẩu"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc1GatesTitle: val }))}
                />
              </h3>
              <span style={{ fontSize: "7.5pt", fontWeight: 700, color: "var(--hero-gantry)" }}>
                <EditableText
                  value={profile.svc1GatesRegion}
                  label="Vùng cửa khẩu"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc1GatesRegion: val }))}
                />
              </span>
            </div>

            <div className="gates-grid">
              {profile.borderGates.map((gt, idx) => (
                <div key={gt.id} className="gate-card relative group">
                  <div className="gate-card-top">
                    <span className="gate-code">
                      <EditableText
                        value={gt.code}
                        plainText
                        label={`Mã cửa khẩu #${idx + 1}`}
                        onSavePlain={(val) =>
                          onUpdateProfile((p) => {
                            const borderGates = [...p.borderGates];
                            borderGates[idx] = { ...borderGates[idx], code: val };
                            return { ...p, borderGates };
                          })
                        }
                      />
                    </span>
                    <span className="gate-sla">
                      <EditableText
                        value={gt.clearanceTime}
                        label={`Thời gian thông quan #${idx + 1}`}
                        onSaveLocalized={(val) =>
                          onUpdateProfile((p) => {
                            const borderGates = [...p.borderGates];
                            borderGates[idx] = { ...borderGates[idx], clearanceTime: val };
                            return { ...p, borderGates };
                          })
                        }
                      />
                    </span>
                  </div>
                  <div className="gate-name">
                    <EditableText
                      value={gt.name}
                      label={`Tên cửa khẩu #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const borderGates = [...p.borderGates];
                          borderGates[idx] = { ...borderGates[idx], name: val };
                          return { ...p, borderGates };
                        })
                      }
                    />
                  </div>
                  <div className="gate-corridor">
                    <EditableText
                      value={gt.corridor}
                      label={`Tuyến cửa khẩu #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const borderGates = [...p.borderGates];
                          borderGates[idx] = { ...borderGates[idx], corridor: val };
                          return { ...p, borderGates };
                        })
                      }
                    />
                  </div>
                  <p className="gate-desc">
                    <EditableText
                      value={gt.summary}
                      label={`Mô tả cửa khẩu #${idx + 1}`}
                      multiline
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const borderGates = [...p.borderGates];
                          borderGates[idx] = { ...borderGates[idx], summary: val };
                          return { ...p, borderGates };
                        })
                      }
                    />
                  </p>
                  <div className="absolute top-1 right-1 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EditableItemActions
                      itemLabel={`cửa khẩu ${idx + 1}`}
                      index={idx}
                      total={profile.borderGates.length}
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          borderGates: p.borderGates.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="svc1-bottom-yard">
            <div className="svc1-yard-gallery">
              <div className="svc1-yard-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.customs1} alt="Customs 1" />
                <EditableImageOverlay
                  label="Đổi ảnh 1"
                  compact
                  currentUrl={profile.assets.customs1}
                  onSelect={(u) => updateAsset("customs1", u)}
                />
              </div>
              <div className="svc1-yard-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.customs3} alt="Customs 3" style={{ objectPosition: "center 45%" }} />
                <EditableImageOverlay
                  label="Đổi ảnh 2"
                  compact
                  currentUrl={profile.assets.customs3}
                  onSelect={(u) => updateAsset("customs3", u)}
                />
              </div>
            </div>
            <BottomLock />
          </div>
        </section>
      </PageFrame>

      {/* PAGE 15: SERVICE 02 ROAD FREIGHT */}
      <PageFrame
        id="p15"
        title="Trang 15 — Dịch Vụ 02 Đường Bộ"
        toolbar={
          <>
            <EditableAddButton label="Thêm năng lực DV2" onClick={() => addServiceCap(1)} />
            <EditableAddButton
              label="Thêm ô thông số xe"
              onClick={() =>
                onUpdateProfile((p) => ({
                  ...p,
                  svc2Specs: [
                    ...p.svc2Specs,
                    { id: `sp-${Date.now()}`, val: makeAllLoc("100%"), lbl: makeAllLoc("Thông số vận hành mới") },
                  ],
                }))
              }
            />
          </>
        }
      >
        <section className="sheet">
          <RunningHeader pageNumber={15} variant="odd" />
          <div className="svc2-top-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.fleetShowcaseWide} alt="Fleet Banner" style={{ objectPosition: "center 45%" }} />
            <EditableImageOverlay
              label="Đổi ảnh đội xe trên"
              currentUrl={profile.assets.fleetShowcaseWide}
              onSelect={(u) => updateAsset("fleetShowcaseWide", u)}
            />
          </div>

          <div className="svc2-overlap-stage">
            <div className="svc2-navy-backing" />
            <div className="svc2-inset-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.fleetVerticalSvc2} alt="Fleet Inset" style={{ objectPosition: "center 35%" }} />
              <EditableImageOverlay
                label="Ảnh"
                compact
                currentUrl={profile.assets.fleetVerticalSvc2}
                onSelect={(u) => updateAsset("fleetVerticalSvc2", u)}
              />
            </div>
            <div className="svc2-ribbon">
              <span>
                <EditableText
                  value={profile.svc2Eyebrow}
                  label="Eyebrow Dịch vụ 02"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc2Eyebrow: val }))}
                />
              </span>
              <h2 style={{ whiteSpace: "pre-line" }}>
                <EditableText
                  value={profile.svc2Heading}
                  label="Tiêu đề Dịch vụ 02"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc2Heading: val }))}
                />
              </h2>
            </div>
          </div>

          <div className="svc2-body">
            {profile.services[1] && (
              <p className="svc2-lead">
                <EditableText
                  value={profile.services[1].lead}
                  label="Mô tả dẫn Dịch vụ 02"
                  multiline
                  onSaveLocalized={(val) =>
                    onUpdateProfile((p) => {
                      const services = [...p.services];
                      services[1] = { ...services[1], lead: val };
                      return { ...p, services };
                    })
                  }
                />
              </p>
            )}

            <div className="svc2-caps-grid">{renderSvcCapBlock(1, "service-cap", "cap")}</div>

            <div className="svc2-fleet-specs" style={{ gridTemplateColumns: `repeat(${specCols}, 1fr)` }}>
              {profile.svc2Specs.map((sp, idx) => (
                <div key={sp.id} className="svc2-spec-item relative group">
                  <strong className="tabular">
                    <EditableText
                      value={sp.val}
                      label={`Số thông số xe #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const svc2Specs = [...p.svc2Specs];
                          svc2Specs[idx] = { ...svc2Specs[idx], val };
                          return { ...p, svc2Specs };
                        })
                      }
                    />
                  </strong>
                  <span>
                    <EditableText
                      value={sp.lbl}
                      label={`Nhãn thông số xe #${idx + 1}`}
                      onSaveLocalized={(val) =>
                        onUpdateProfile((p) => {
                          const svc2Specs = [...p.svc2Specs];
                          svc2Specs[idx] = { ...svc2Specs[idx], lbl: val };
                          return { ...p, svc2Specs };
                        })
                      }
                    />
                  </span>
                  <div className="absolute -top-2 right-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EditableItemActions
                      dark
                      itemLabel={`thông số ${idx + 1}`}
                      index={idx}
                      total={profile.svc2Specs.length}
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          svc2Specs: p.svc2Specs.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "4mm", fontSize: "8.2pt", color: "var(--ink-slate)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>
                <EditableText
                  value={profile.svc2FooterRoute}
                  label="Lộ trình tuyến Dịch vụ 02"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc2FooterRoute: val }))}
                />
              </span>
              <span style={{ color: "var(--cobalt-gt)", fontWeight: 700 }}>
                <EditableText
                  value={profile.svc2FooterWorkshop}
                  label="Ghi chú xưởng bảo dưỡng"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc2FooterWorkshop: val }))}
                />
              </span>
            </div>
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 16: SERVICE 03 SPECIALIZED CARGO */}
      <PageFrame
        id="p16"
        title="Trang 16 — Dịch Vụ 03 Hàng Đặc Thù"
        toolbar={<EditableAddButton label="Thêm năng lực DV3" onClick={() => addServiceCap(2)} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={16} variant="even" />
          <div className="svc3-header">
            <div>
              <span className="svc3-eyebrow">
                <EditableText
                  value={profile.svc3Eyebrow}
                  label="Eyebrow Dịch vụ 03"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc3Eyebrow: val }))}
                />
              </span>
              <h2>
                <EditableText
                  value={profile.svc3Heading}
                  label="Tiêu đề Dịch vụ 03"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc3Heading: val }))}
                />
              </h2>
              {profile.services[2] && (
                <p className="svc3-lead">
                  <EditableText
                    value={profile.services[2].lead}
                    label="Mô tả dẫn Dịch vụ 03"
                    multiline
                    onSaveLocalized={(val) =>
                      onUpdateProfile((p) => {
                        const services = [...p.services];
                        services[2] = { ...services[2], lead: val };
                        return { ...p, services };
                      })
                    }
                  />
                </p>
              )}
              <div className="svc3-list">{renderSvcCapBlock(2, "svc3-list-item", "list")}</div>
            </div>

            <div className="svc3-portrait-col">
              <div className="svc3-photo-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.oog1} alt="OOG 1" />
                <EditableImageOverlay
                  label="Đổi ảnh 1"
                  compact
                  currentUrl={profile.assets.oog1}
                  onSelect={(u) => updateAsset("oog1", u)}
                />
                <div className="svc3-portrait-caption">
                  <EditableText
                    value={profile.svc3Photo1Caption}
                    label="Chú thích ảnh 1 DV3"
                    onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc3Photo1Caption: val }))}
                  />
                </div>
              </div>
              <div className="svc3-photo-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.assets.oog4} alt="OOG 4" />
                <EditableImageOverlay
                  label="Đổi ảnh 2"
                  compact
                  currentUrl={profile.assets.oog4}
                  onSelect={(u) => updateAsset("oog4", u)}
                />
                <div className="svc3-portrait-caption">
                  <EditableText
                    value={profile.svc3Photo2Caption}
                    label="Chú thích ảnh 2 DV3"
                    onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc3Photo2Caption: val }))}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="svc3-bottom-diagonal">
            <div className="svc3-diag-amber" />
            <div className="svc3-diag-navy" />
            <div className="svc3-diag-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.oog3} alt="Oversized Cargo" style={{ objectPosition: "center 45%" }} />
              <EditableImageOverlay
                label="Đổi ảnh đáy DV3"
                currentUrl={profile.assets.oog3}
                onSelect={(u) => updateAsset("oog3", u)}
              />
            </div>
            <div className="svc3-diag-footer-bar" />
          </div>
        </section>
      </PageFrame>

      {/* PAGE 17: SERVICE 04 CO TO MARINE */}
      <PageFrame
        id="p17"
        title="Trang 17 — Dịch Vụ 04 Tàu & Sà Lan Cô Tô"
        toolbar={<EditableAddButton label="Thêm năng lực DV4" onClick={() => addServiceCap(3)} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={17} variant="odd" />
          <div className="svc4-top-grid">
            <div className="svc4-portrait-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.cotoSeaBarge} alt="Co To Marine" />
              <EditableImageOverlay
                label="Đổi ảnh tàu sà lan"
                currentUrl={profile.assets.cotoSeaBarge}
                onSelect={(u) => updateAsset("cotoSeaBarge", u)}
              />
              <span className="svc4-portrait-tag">
                <EditableText
                  value={profile.svc4Tag}
                  label="Nhãn tuyến biển đảo"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc4Tag: val }))}
                />
              </span>
            </div>

            <div className="svc4-copy-col">
              <div className="svc4-top-bar" />
              <span style={{ fontSize: "7.8pt", fontWeight: 800, color: "var(--cobalt-gt)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                <EditableText
                  value={profile.svc4Eyebrow}
                  label="Eyebrow Dịch vụ 04"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc4Eyebrow: val }))}
                />
              </span>
              <h2>
                <EditableText
                  value={profile.svc4Heading}
                  label="Tiêu đề Dịch vụ 04"
                  multiline
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc4Heading: val }))}
                />
              </h2>
              {profile.services[3] && (
                <p className="svc4-lead">
                  <EditableText
                    value={profile.services[3].lead}
                    label="Mô tả dẫn Dịch vụ 04"
                    multiline
                    onSaveLocalized={(val) =>
                      onUpdateProfile((p) => {
                        const services = [...p.services];
                        services[3] = { ...services[3], lead: val };
                        return { ...p, services };
                      })
                    }
                  />
                </p>
              )}
              <div className="svc4-caps">{renderSvcCapBlock(3, "svc4-cap-item", "svc4")}</div>
            </div>
          </div>

          <div className="svc4-mid-ribbon">
            <EditableText
              value={profile.svc4MidRibbon}
              label="Dải khẩu hiệu giữa trang 17"
              onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, svc4MidRibbon: val }))}
            />
          </div>

          <div className="svc4-bottom-gallery">
            <div className="svc4-side-navy" />
            <div className="svc4-sea-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.cotoIslandFreight} alt="Co To Freight 1" style={{ objectPosition: "center 62%" }} />
              <EditableImageOverlay
                label="Đổi ảnh 1"
                compact
                currentUrl={profile.assets.cotoIslandFreight}
                onSelect={(u) => updateAsset("cotoIslandFreight", u)}
              />
            </div>
            <div className="svc4-sea-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.cotoBargeCement} alt="Co To Freight 2" style={{ objectPosition: "center 62%" }} />
              <EditableImageOverlay
                label="Đổi ảnh 2"
                compact
                currentUrl={profile.assets.cotoBargeCement}
                onSelect={(u) => updateAsset("cotoBargeCement", u)}
              />
            </div>
            <div className="svc4-side-navy" />
          </div>

          <BottomLock />
        </section>
      </PageFrame>

      {/* PAGE 18: PARTNERS & APPRECIATION */}
      <PageFrame
        id="p18"
        title="Trang 18 — Đối Tác & Lời Cảm Ơn"
        toolbar={<EditableAddButton label="Thêm đối tác mới" onClick={openAddPartner} />}
      >
        <section className="sheet">
          <RunningHeader pageNumber={18} variant="even" />
          <div className="p17-top-banner">
            <div className="p17-banner-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.assets.partnersBanner} alt="Banner Đối tác" style={{ objectPosition: "center 82%" }} />
              <EditableImageOverlay
                label="Đổi ảnh banner"
                position="top-left"
                compact
                currentUrl={profile.assets.partnersBanner}
                onSelect={(u) => updateAsset("partnersBanner", u)}
              />
            </div>
            <div className="p17-banner-wedge" />
          </div>

          <div className="p17-partners-section">
            <h2 className="p17-title">
              <EditableText
                value={profile.partnersTitle}
                label="Tiêu đề Đối tác"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, partnersTitle: val }))}
              />
            </h2>
            <div className="why-rule" />
            <div className="p17-partners-grid">
              {profile.partners.map((pt, idx) => (
                <div key={pt.id} className="partner-card relative group">
                  <div className="partner-logo-box relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pt.logo} alt={pt.name} />
                    <EditableImageOverlay
                      label="Logo"
                      compact
                      position="center"
                      currentUrl={pt.logo}
                      onSelect={(u) =>
                        onUpdateProfile((p) => {
                          const partners = [...p.partners];
                          partners[idx] = { ...partners[idx], logo: u };
                          return { ...p, partners };
                        })
                      }
                    />
                  </div>
                  <div className="partner-name">
                    <EditableText
                      value={pt.name}
                      plainText
                      label={`Tên đối tác #${idx + 1}`}
                      onSavePlain={(val) =>
                        onUpdateProfile((p) => {
                          const partners = [...p.partners];
                          partners[idx] = { ...partners[idx], name: val };
                          return { ...p, partners };
                        })
                      }
                    />
                  </div>
                  <div className="absolute -top-2 right-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EditableItemActions
                      itemLabel={pt.name}
                      index={idx}
                      total={profile.partners.length}
                      canDelete
                      onDelete={() =>
                        onUpdateProfile((p) => ({
                          ...p,
                          partners: p.partners.filter((_, i) => i !== idx),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p17-thanks-box">
            <h3>
              <EditableText
                value={profile.thanksHeading}
                label="Tiêu đề Lời cảm ơn"
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, thanksHeading: val }))}
              />
            </h3>
            <p>
              {locale === "vi" ? "Bằng tất cả sự trân trọng, " : ""}
              <strong>{companyNameText}</strong>{" "}
              <EditableText
                value={profile.thanksPara1Suffix}
                label="Đoạn cảm ơn 1"
                multiline
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, thanksPara1Suffix: val }))}
              />
            </p>
            <p>
              <EditableText
                value={profile.thanksPara2}
                label="Đoạn cảm ơn 2"
                multiline
                onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, thanksPara2: val }))}
              />
            </p>
            <div className="p17-thankyou-sign">
              <div>
                <div style={{ fontSize: "8.2pt", fontWeight: 700, color: "var(--ink-navy)" }}>
                  <EditableText
                    value={profile.thanksHotlineTitle}
                    label="Tiêu đề tổng đài cảm ơn"
                    onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, thanksHotlineTitle: val }))}
                  />
                </div>
                <div style={{ fontSize: "9.5pt", fontWeight: 800, color: "var(--cobalt-gt)" }} className="tabular">
                  Hotline 24/7: {g.hotline} • {g.email}
                </div>
              </div>
              <div className="p17-thankyou-word">Thank you!</div>
            </div>
          </div>

          <div className="p17-bottom-wedges">
            <div className="p17-wedge-3" />
            <div className="p17-wedge-2" />
            <div className="p17-wedge-1" />
          </div>
        </section>
      </PageFrame>

      {/* DYNAMIC EXTRA PAGES ADDED BY USER */}
      {profile.customPages.map((cp: ProfileCustomPage, cpIdx: number) => {
        const pageNum = 19 + cpIdx;
        const variant = pageNum % 2 === 0 ? "even" : "odd";
        const pageId = `custom-${cp.id}`;
        return (
          <PageFrame
            key={cp.id}
            id={pageId}
            title={`Trang ${pageNum} — Trang Phụ Lục (${cp.layout === "diagram" ? "Sơ đồ" : "Thư viện ảnh"})`}
            toolbar={
              <>
                {cp.layout === "diagram" ? (
                  <EditableAddButton
                    label="Thêm bước sơ đồ"
                    onClick={() =>
                      onUpdateProfile((p) => {
                        const customPages = [...p.customPages];
                        customPages[cpIdx] = {
                          ...customPages[cpIdx],
                          steps: [
                            ...customPages[cpIdx].steps,
                            {
                              id: `st-${Date.now()}`,
                              num: `0${customPages[cpIdx].steps.length + 1}`,
                              title: makeAllLoc("Bước quy trình mới"),
                              desc: makeAllLoc("Nội dung triển khai bước tiếp theo."),
                            },
                          ],
                        };
                        return { ...p, customPages };
                      })
                    }
                  />
                ) : (
                  <EditableAddButton
                    label="Thêm ảnh trang này"
                    onClick={() =>
                      onUpdateProfile((p) => {
                        const customPages = [...p.customPages];
                        customPages[cpIdx] = {
                          ...customPages[cpIdx],
                          images: [
                            ...customPages[cpIdx].images,
                            {
                              id: `im-${Date.now()}`,
                              src: "/images/about/fleet_horizontal.jpg",
                              caption: makeAllLoc("Hình ảnh hoạt động mới"),
                            },
                          ],
                        };
                        return { ...p, customPages };
                      })
                    }
                  />
                )}
                <button
                  type="button"
                  onClick={() =>
                    openDeleteConfirm(`Trang ${pageNum}`, () =>
                      onUpdateProfile((p) => ({
                        ...p,
                        customPages: p.customPages.filter((_, i) => i !== cpIdx),
                      }))
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-300 hover:bg-rose-600 hover:text-white text-xs font-bold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa trang này</span>
                </button>
              </>
            }
          >
            <section className="sheet">
              <RunningHeader pageNumber={pageNum} variant={variant} />
              <div className="cp-header">
                <div className="cp-eyebrow">GT LOGISTICS • APPENDIX</div>
                <h2 className="cp-title">
                  <EditableText
                    value={cp.pageTitle}
                    label={`Tiêu đề trang ${pageNum}`}
                    onSaveLocalized={(val) =>
                      onUpdateProfile((p) => {
                        const customPages = [...p.customPages];
                        customPages[cpIdx] = { ...customPages[cpIdx], pageTitle: val };
                        return { ...p, customPages };
                      })
                    }
                  />
                </h2>
                <p className="cp-subtitle">
                  <EditableText
                    value={cp.subtitle}
                    label={`Phụ đề trang ${pageNum}`}
                    onSaveLocalized={(val) =>
                      onUpdateProfile((p) => {
                        const customPages = [...p.customPages];
                        customPages[cpIdx] = { ...customPages[cpIdx], subtitle: val };
                        return { ...p, customPages };
                      })
                    }
                  />
                </p>
              </div>
              <div className="cp-summary-box">
                <EditableText
                  value={cp.summary}
                  label={`Tóm tắt trang ${pageNum}`}
                  multiline
                  onSaveLocalized={(val) =>
                    onUpdateProfile((p) => {
                      const customPages = [...p.customPages];
                      customPages[cpIdx] = { ...customPages[cpIdx], summary: val };
                      return { ...p, customPages };
                    })
                  }
                />
              </div>

              {cp.layout === "diagram" ? (
                <div className="cp-diagram-grid">
                  {cp.steps.map((st, sIdx) => (
                    <div key={st.id} className="cp-step-card card relative group">
                      <span className="cp-step-num tabular">{st.num}</span>
                      <h3 className="cp-step-title">
                        <EditableText
                          value={st.title}
                          label={`Bước ${sIdx + 1} trang ${pageNum}`}
                          onSaveLocalized={(val) =>
                            onUpdateProfile((p) => {
                              const customPages = [...p.customPages];
                              const steps = [...customPages[cpIdx].steps];
                              steps[sIdx] = { ...steps[sIdx], title: val };
                              customPages[cpIdx] = { ...customPages[cpIdx], steps };
                              return { ...p, customPages };
                            })
                          }
                        />
                      </h3>
                      <p className="cp-step-desc">
                        <EditableText
                          value={st.desc}
                          label={`Mô tả bước ${sIdx + 1}`}
                          multiline
                          onSaveLocalized={(val) =>
                            onUpdateProfile((p) => {
                              const customPages = [...p.customPages];
                              const steps = [...customPages[cpIdx].steps];
                              steps[sIdx] = { ...steps[sIdx], desc: val };
                              customPages[cpIdx] = { ...customPages[cpIdx], steps };
                              return { ...p, customPages };
                            })
                          }
                        />
                      </p>
                      <div className="absolute top-1.5 right-1.5 z-30 opacity-85 group-hover:opacity-100">
                        <EditableItemActions
                          itemLabel={`bước ${sIdx + 1}`}
                          index={sIdx}
                          total={cp.steps.length}
                          onDelete={() =>
                            onUpdateProfile((p) => {
                              const customPages = [...p.customPages];
                              customPages[cpIdx] = {
                                ...customPages[cpIdx],
                                steps: customPages[cpIdx].steps.filter((_, i) => i !== sIdx),
                              };
                              return { ...p, customPages };
                            })
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="cp-gallery-grid">
                  {cp.images.map((im, iIdx) => (
                    <div key={im.id} className="cp-gallery-card relative group">
                      <div className="cp-gallery-photo">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={im.src} alt={tLoc(im.caption, locale)} />
                        <EditableImageOverlay
                          label="Đổi ảnh"
                          compact
                          currentUrl={im.src}
                          onSelect={(u) =>
                            onUpdateProfile((p) => {
                              const customPages = [...p.customPages];
                              const images = [...customPages[cpIdx].images];
                              images[iIdx] = { ...images[iIdx], src: u };
                              customPages[cpIdx] = { ...customPages[cpIdx], images };
                              return { ...p, customPages };
                            })
                          }
                        />
                      </div>
                      <div className="cp-gallery-cap">
                        <EditableText
                          value={im.caption}
                          label={`Chú thích ảnh #${iIdx + 1}`}
                          onSaveLocalized={(val) =>
                            onUpdateProfile((p) => {
                              const customPages = [...p.customPages];
                              const images = [...customPages[cpIdx].images];
                              images[iIdx] = { ...images[iIdx], caption: val };
                              customPages[cpIdx] = { ...customPages[cpIdx], images };
                              return { ...p, customPages };
                            })
                          }
                        />
                      </div>
                      <div className="absolute top-1.5 left-1.5 z-30 opacity-85 group-hover:opacity-100">
                        <EditableItemActions
                          itemLabel={`ảnh ${iIdx + 1}`}
                          index={iIdx}
                          total={cp.images.length}
                          onDelete={() =>
                            onUpdateProfile((p) => {
                              const customPages = [...p.customPages];
                              customPages[cpIdx] = {
                                ...customPages[cpIdx],
                                images: customPages[cpIdx].images.filter((_, i) => i !== iIdx),
                              };
                              return { ...p, customPages };
                            })
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <BottomLock />
            </section>
          </PageFrame>
        );
      })}

      {/* PAGE 19: BACK COVER */}
      <PageFrame id="p19" title="Trang Cuối — Bìa Sau & Liên Hệ">
        <section className="sheet">
          <div className="back-top-logo">
            <div className="back-logo-img relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-img" src={logoSrc} alt="Logo" />
            </div>
            <div className="back-slogan">
              <EditableText
                value={taglineLoc}
                label="Slogan bìa sau"
                onSaveLocalized={(val) => syncGlobalTriplet("tagline", val)}
              />
            </div>
          </div>

          <div className="back-fleet-band">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.assets.backCoverFleet} alt="Back Fleet" style={{ objectPosition: "center 65%" }} />
            <EditableImageOverlay
              label="Đổi ảnh bìa sau"
              currentUrl={profile.assets.backCoverFleet}
              onSelect={(u) => updateAsset("backCoverFleet", u)}
            />
          </div>
          <div className="horizon-rule" />

          <div className="back-bottom-contact">
            <div className="back-title-wrap">
              <div className="back-title-light">
                <EditableText
                  value={profile.backCoverTitleLight}
                  label="Tiêu đề bìa sau dòng 1"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, backCoverTitleLight: val }))}
                />
              </div>
              <div className="back-title-bold">
                <EditableText
                  value={profile.backCoverTitleBold}
                  label="Tiêu đề bìa sau dòng 2"
                  onSaveLocalized={(val) => onUpdateProfile((p) => ({ ...p, backCoverTitleBold: val }))}
                />
              </div>
            </div>

            <div className="back-info-row">
              <div>
                <div className="back-company-heading">{companyNameText}</div>
                <ul className="back-contact-list">
                  <li>
                    <span className="back-contact-icon"><BrochureIconSvg name="mapPin" size={15} color="#005B9E" /></span>
                    <span>
                      <strong>{tLoc(profile.backLabels.hq, locale)}</strong> {hqText}
                    </span>
                  </li>
                  <li>
                    <span className="back-contact-icon"><BrochureIconSvg name="compass" size={15} color="#005B9E" /></span>
                    <span>
                      <strong>{tLoc(profile.backLabels.gates, locale)}</strong> {tLoc(branchLangSonLoc, locale)}
                    </span>
                  </li>
                  {!hiddenLegalSet.has("companyPhone") && (
                    <li>
                      <span className="back-contact-icon"><BrochureIconSvg name="phone" size={15} color="#005B9E" /></span>
                      <span>
                        <strong>{tLoc(profile.backLabels.companyPhone, locale)}</strong>{" "}
                        <span className="tabular">
                          <EditableText
                            value={companyPhoneVal}
                            plainText
                            label="SĐT doanh nghiệp (Bìa sau)"
                            onSavePlain={(val) => onPatchGlobal({ companyPhone: val })}
                          />
                        </span>
                      </span>
                    </li>
                  )}
                  {!hiddenLegalSet.has("hotline") && (
                    <li>
                      <span className="back-contact-icon"><BrochureIconSvg name="phone" size={15} color="#005B9E" /></span>
                      <span>
                        <strong>{tLoc(profile.backLabels.hotline, locale)}</strong>{" "}
                        <span className="tabular">
                          <EditableText
                            value={g.hotline}
                            plainText
                            label="Hotline 24/7 (Bìa sau)"
                            onSavePlain={(val) => onPatchGlobal({ hotline: val })}
                          />
                        </span>
                      </span>
                    </li>
                  )}
                  {!hiddenLegalSet.has("taxCode") && (
                    <li>
                      <span className="back-contact-icon"><BrochureIconSvg name="tax" size={15} color="#005B9E" /></span>
                      <span>
                        <strong>{tLoc(profile.backLabels.tax, locale)}</strong>{" "}
                        <span className="tabular">{g.taxCode}</span>
                      </span>
                    </li>
                  )}
                  {!hiddenLegalSet.has("email") && (
                    <li>
                      <span className="back-contact-icon"><BrochureIconSvg name="mail" size={15} color="#005B9E" /></span>
                      <span>
                        <strong>{tLoc(profile.backLabels.email, locale)}</strong> {g.email}
                      </span>
                    </li>
                  )}
                  <li>
                    <span className="back-contact-icon"><BrochureIconSvg name="globe" size={15} color="#005B9E" /></span>
                    <span>
                      <strong>{tLoc(profile.backLabels.website, locale)}</strong> {websiteUrl}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="cover-qr-card">
                <div className="cover-qr-inner">
                  <div className="cover-qr-svg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img data-studio-img="true" src={qrDataUrl} alt="QR Code" className="w-full h-full object-contain" />
                  </div>
                  <div className="cover-qr-tag">{shortName}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </PageFrame>
      </div>
    </BrochureChromeContext.Provider>
  );
}
