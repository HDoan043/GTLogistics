import { cloneData } from "@/modules/content/defaults";
import type { GlobalCompanyConfig, LocalizedText, VisualStudioBundle } from "@/modules/content/types";

/**
 * When editing a localized object in Vietnamese without explicitly modifying EN or ZH,
 * updates untouched EN/ZH copies to match the new Vietnamese text so switching
 * languages on the live site immediately reflects the updated information instead of
 * showing stale defaults.
 */
export function syncLocalizedWithBaseline(
  initialLoc: LocalizedText | undefined,
  nextLoc: LocalizedText
): LocalizedText {
  const baseVi = initialLoc?.vi ?? "";
  const baseEn = initialLoc?.en ?? "";
  const baseZh = initialLoc?.zh ?? "";
  const vi = nextLoc.vi;
  let en = nextLoc.en;
  let zh = nextLoc.zh;

  if (vi !== baseVi) {
    if (!en.trim() || (en === baseEn && en === baseVi)) en = vi;
    if (!zh.trim() || (zh === baseZh && zh === baseVi)) zh = vi;
  } else {
    if (!en.trim()) en = vi;
    if (!zh.trim()) zh = vi;
  }

  return { vi, en, zh };
}

/**
 * 1-to-All language sync (used in Company Profile Studio):
 * Editing ANY single language (VI, EN, or ZH) automatically updates the other untouched
 * language variants with the new text so all downloadable PDFs stay synchronized.
 */
export function syncLocalizedAllLanguages(
  initialLoc: LocalizedText | undefined,
  nextLoc: LocalizedText,
  activeTab: "vi" | "en" | "zh"
): LocalizedText {
  const baseVi = initialLoc?.vi ?? "";
  const baseEn = initialLoc?.en ?? "";
  const baseZh = initialLoc?.zh ?? "";

  const changedVi = nextLoc.vi !== baseVi;
  const changedEn = nextLoc.en !== baseEn;
  const changedZh = nextLoc.zh !== baseZh;

  if (!changedVi && !changedEn && !changedZh) {
    return nextLoc;
  }

  const primaryVal =
    (activeTab === "en" && changedEn ? nextLoc.en : "") ||
    (activeTab === "zh" && changedZh ? nextLoc.zh : "") ||
    (activeTab === "vi" && changedVi ? nextLoc.vi : "") ||
    (changedVi ? nextLoc.vi : changedEn ? nextLoc.en : nextLoc.zh);

  const primaryBase =
    activeTab === "en" && changedEn
      ? baseEn
      : activeTab === "zh" && changedZh
        ? baseZh
        : activeTab === "vi" && changedVi
          ? baseVi
          : changedVi
            ? baseVi
            : changedEn
              ? baseEn
              : baseZh;

  return {
    vi:
      changedVi && nextLoc.vi.trim()
        ? nextLoc.vi
        : !nextLoc.vi.trim() || nextLoc.vi === primaryBase
          ? primaryVal
          : nextLoc.vi,
    en:
      changedEn && nextLoc.en.trim()
        ? nextLoc.en
        : !nextLoc.en.trim() || nextLoc.en === primaryBase
          ? primaryVal
          : nextLoc.en,
    zh:
      changedZh && nextLoc.zh.trim()
        ? nextLoc.zh
        : !nextLoc.zh.trim() || nextLoc.zh === primaryBase
          ? primaryVal
          : nextLoc.zh,
  };
}

export interface SiteSettingPair {
  key: string;
  value: string;
  description: string;
}

export function bundleToSiteSettingsRecords(cfg: GlobalCompanyConfig): SiteSettingPair[] {
  // Keep corporate legal phone distinct from dispatch hotline; mirror to legacy `phone` key only.
  const companyPhone = cfg.companyPhone?.trim() || cfg.hotline?.trim() || "";
  return [
    { key: "companyName", value: cfg.companyName, description: "Tên doanh nghiệp (VI)" },
    { key: "companyNameEn", value: cfg.companyNameEn, description: "Tên doanh nghiệp (EN)" },
    { key: "companyNameZh", value: cfg.companyNameZh, description: "Tên doanh nghiệp (ZH)" },
    { key: "tagline", value: cfg.tagline, description: "Khẩu hiệu doanh nghiệp (VI)" },
    { key: "taglineEn", value: cfg.taglineEn, description: "Khẩu hiệu doanh nghiệp (EN)" },
    { key: "taglineZh", value: cfg.taglineZh, description: "Khẩu hiệu doanh nghiệp (ZH)" },
    { key: "footerDesc", value: cfg.footerDesc, description: "Mô tả chân trang (VI)" },
    { key: "footerDescEn", value: cfg.footerDescEn, description: "Mô tả chân trang (EN)" },
    { key: "footerDescZh", value: cfg.footerDescZh, description: "Mô tả chân trang (ZH)" },
    { key: "taxCode", value: cfg.taxCode, description: "Mã số thuế doanh nghiệp" },
    { key: "legalRep", value: cfg.legalRep, description: "Người đại diện pháp luật (VI)" },
    { key: "legalRepEn", value: cfg.legalRepEn || cfg.legalRep, description: "Người đại diện pháp luật (EN)" },
    { key: "legalRepZh", value: cfg.legalRepZh || cfg.legalRep, description: "Người đại diện pháp luật (ZH)" },
    { key: "companyPhone", value: companyPhone, description: "Số điện thoại doanh nghiệp / pháp nhân" },
    { key: "phone", value: companyPhone, description: "Số điện thoại doanh nghiệp (legacy)" },
    { key: "hotline", value: cfg.hotline, description: "Số hotline điều vận" },
    { key: "zaloPhone", value: cfg.zaloPhone, description: "Số điện thoại Zalo" },
    { key: "email", value: cfg.email, description: "Email nghiệp vụ" },
    {
      key: "companyLegalExtras",
      value: JSON.stringify(cfg.legalExtraItems || []),
      description: "Các mục hồ sơ pháp nhân mở rộng",
    },
    {
      key: "companyHiddenLegalKeys",
      value: JSON.stringify(cfg.hiddenLegalKeys || []),
      description: "Các mục hồ sơ pháp nhân mặc định đang ẩn",
    },
    { key: "workingHours", value: cfg.workingHours, description: "Thời gian trực (VI)" },
    { key: "workingHoursEn", value: cfg.workingHoursEn, description: "Thời gian trực (EN)" },
    { key: "workingHoursZh", value: cfg.workingHoursZh, description: "Thời gian trực (ZH)" },
    { key: "headquarters", value: cfg.headquarters, description: "Địa chỉ trụ sở chính (VI)" },
    { key: "headquartersEn", value: cfg.headquartersEn, description: "Địa chỉ trụ sở chính (EN)" },
    { key: "headquartersZh", value: cfg.headquartersZh, description: "Địa chỉ trụ sở chính (ZH)" },
    { key: "branchLangSon", value: cfg.branchLangSon, description: "Điểm trực Lạng Sơn (VI)" },
    { key: "branchLangSonEn", value: cfg.branchLangSonEn || "", description: "Điểm trực Lạng Sơn (EN)" },
    { key: "branchLangSonZh", value: cfg.branchLangSonZh || "", description: "Điểm trực Lạng Sơn (ZH)" },
    { key: "borderHuuNghiTanThanh", value: cfg.branchLangSon, description: "Điểm trực Lạng Sơn (legacy)" },
    { key: "branchHaiPhong", value: cfg.branchHaiPhong, description: "Văn phòng Cảng Hải Phòng (VI)" },
    { key: "branchHaiPhongEn", value: cfg.branchHaiPhongEn || "", description: "Văn phòng Cảng Hải Phòng (EN)" },
    { key: "branchHaiPhongZh", value: cfg.branchHaiPhongZh || "", description: "Văn phòng Cảng Hải Phòng (ZH)" },
    { key: "branchCoTo", value: cfg.branchCoTo, description: "Đầu mối Biển Đảo Cô Tô (VI)" },
    { key: "branchCoToEn", value: cfg.branchCoToEn || "", description: "Đầu mối Biển Đảo Cô Tô (EN)" },
    { key: "branchCoToZh", value: cfg.branchCoToZh || "", description: "Đầu mối Biển Đảo Cô Tô (ZH)" },
    { key: "portCoTo", value: cfg.branchCoTo, description: "Đầu mối Biển Đảo Cô Tô (legacy)" },
    { key: "logoUrl", value: cfg.logoUrl, description: "Logo thương hiệu Website" },
  ];
}

/**
 * 2-way sync: Propagates changes made in GlobalCompanyConfig into Contact stations
 * (and guarantees single source of truth across Header, Footer, FloatingActions, About, Contact, PDF).
 */
export function applyGlobalConfigToBundle(
  bundle: VisualStudioBundle,
  patch: Partial<GlobalCompanyConfig>
): VisualStudioBundle {
  const prevCfg = bundle.globalConfig;
  const next = cloneData(bundle);
  const patched: Partial<GlobalCompanyConfig> = { ...patch };

  // When VI global strings change without an explicit EN/ZH value in the same patch,
  // propagate the new Vietnamese value to EN/ZH unless overridden explicitly.
  const triplets: Array<[keyof GlobalCompanyConfig, keyof GlobalCompanyConfig, keyof GlobalCompanyConfig]> = [
    ["companyName", "companyNameEn", "companyNameZh"],
    ["tagline", "taglineEn", "taglineZh"],
    ["footerDesc", "footerDescEn", "footerDescZh"],
    ["legalRep", "legalRepEn", "legalRepZh"],
    ["headquarters", "headquartersEn", "headquartersZh"],
    ["workingHours", "workingHoursEn", "workingHoursZh"],
    ["branchLangSon", "branchLangSonEn", "branchLangSonZh"],
    ["branchHaiPhong", "branchHaiPhongEn", "branchHaiPhongZh"],
    ["branchCoTo", "branchCoToEn", "branchCoToZh"],
  ];

  for (const [viKey, enKey, zhKey] of triplets) {
    const nextVi = patched[viKey];
    if (typeof nextVi === "string" && nextVi !== prevCfg[viKey]) {
      const prevViVal = typeof prevCfg[viKey] === "string" ? (prevCfg[viKey] as string) : "";
      const prevEnVal = typeof prevCfg[enKey] === "string" ? (prevCfg[enKey] as string) : "";
      const prevZhVal = typeof prevCfg[zhKey] === "string" ? (prevCfg[zhKey] as string) : "";
      if (patched[enKey] === undefined && (!prevEnVal.trim() || prevEnVal === prevViVal)) {
        (patched as Record<string, unknown>)[enKey] = nextVi;
      }
      if (patched[zhKey] === undefined && (!prevZhVal.trim() || prevZhVal === prevViVal)) {
        (patched as Record<string, unknown>)[zhKey] = nextVi;
      }
    }
  }

  next.globalConfig = {
    ...prevCfg,
    ...patched,
    // Deep-clone legal customization arrays and keep companyPhone/hotline decoupled
    companyPhone:
      patched.companyPhone !== undefined
        ? patched.companyPhone
        : prevCfg.companyPhone || prevCfg.hotline,
    legalExtraItems:
      patched.legalExtraItems !== undefined
        ? cloneData(patched.legalExtraItems)
        : cloneData(prevCfg.legalExtraItems || []),
    hiddenLegalKeys:
      patched.hiddenLegalKeys !== undefined
        ? [...patched.hiddenLegalKeys]
        : [...(prevCfg.hiddenLegalKeys || [])],
  };

  if (next.contact?.stations?.length > 0) {
    const stations = next.contact.stations;
    const hqIdx = stations.findIndex((s) => s.id === "mong-cai");
    const lsIdx = stations.findIndex((s) => s.id === "lang-son");
    const hpIdx = stations.findIndex((s) => s.id === "hai-phong");
    const ctIdx = stations.findIndex((s) => s.id === "co-to");

    const targetHq = hqIdx >= 0 ? hqIdx : 0;
    if (stations[targetHq]) {
      if (patched.headquarters !== undefined) {
        stations[targetHq].address.vi = next.globalConfig.headquarters;
      }
      if (patched.headquartersEn !== undefined) {
        stations[targetHq].address.en = next.globalConfig.headquartersEn;
      }
      if (patched.headquartersZh !== undefined) {
        stations[targetHq].address.zh = next.globalConfig.headquartersZh;
      }
    }

    const syncBranchStation = (
      targetIdx: number,
      viVal: string | undefined,
      enVal: string | undefined,
      zhVal: string | undefined,
      prevVi: string,
      prevEn?: string,
      prevZh?: string
    ) => {
      if (!stations[targetIdx]) return;
      if (viVal !== undefined) {
        const changed = viVal !== prevVi;
        stations[targetIdx].address.vi = viVal;
        if (enVal !== undefined) {
          stations[targetIdx].address.en = enVal;
        } else if (
          changed &&
          (!stations[targetIdx].address.en?.trim() || stations[targetIdx].address.en === prevVi)
        ) {
          stations[targetIdx].address.en = viVal;
        }
        if (zhVal !== undefined) {
          stations[targetIdx].address.zh = zhVal;
        } else if (
          changed &&
          (!stations[targetIdx].address.zh?.trim() || stations[targetIdx].address.zh === prevVi)
        ) {
          stations[targetIdx].address.zh = viVal;
        }
      } else {
        if (enVal !== undefined && enVal !== prevEn) stations[targetIdx].address.en = enVal;
        if (zhVal !== undefined && zhVal !== prevZh) stations[targetIdx].address.zh = zhVal;
      }
    };

    syncBranchStation(
      lsIdx >= 0 ? lsIdx : 1,
      patched.branchLangSon,
      patched.branchLangSonEn,
      patched.branchLangSonZh,
      prevCfg.branchLangSon,
      prevCfg.branchLangSonEn,
      prevCfg.branchLangSonZh
    );
    syncBranchStation(
      hpIdx >= 0 ? hpIdx : 2,
      patched.branchHaiPhong,
      patched.branchHaiPhongEn,
      patched.branchHaiPhongZh,
      prevCfg.branchHaiPhong,
      prevCfg.branchHaiPhongEn,
      prevCfg.branchHaiPhongZh
    );
    syncBranchStation(
      ctIdx >= 0 ? ctIdx : 3,
      patched.branchCoTo,
      patched.branchCoToEn,
      patched.branchCoToZh,
      prevCfg.branchCoTo,
      prevCfg.branchCoToEn,
      prevCfg.branchCoToZh
    );
  }

  return next;
}

/**
 * Reverse sync: When admin edits stations directly inside ContactView Visual Editor,
 * updates corresponding headquarters / branch* fields on globalConfig.
 */
export function syncStationsToGlobalConfig(bundle: VisualStudioBundle): VisualStudioBundle {
  const next = cloneData(bundle);
  const stations = next.contact?.stations || [];
  if (stations.length === 0) return next;

  const hq = stations.find((s) => s.id === "mong-cai") || stations[0];
  if (hq) {
    if (hq.address?.vi) next.globalConfig.headquarters = hq.address.vi;
    if (hq.address?.en) next.globalConfig.headquartersEn = hq.address.en;
    if (hq.address?.zh) next.globalConfig.headquartersZh = hq.address.zh;
  }

  const ls = stations.find((s) => s.id === "lang-son") || stations[1];
  if (ls?.address) {
    if (ls.address.vi) next.globalConfig.branchLangSon = ls.address.vi;
    if (ls.address.en) next.globalConfig.branchLangSonEn = ls.address.en;
    if (ls.address.zh) next.globalConfig.branchLangSonZh = ls.address.zh;
  }

  const hp = stations.find((s) => s.id === "hai-phong") || stations[2];
  if (hp?.address) {
    if (hp.address.vi) next.globalConfig.branchHaiPhong = hp.address.vi;
    if (hp.address.en) next.globalConfig.branchHaiPhongEn = hp.address.en;
    if (hp.address.zh) next.globalConfig.branchHaiPhongZh = hp.address.zh;
  }

  const ct = stations.find((s) => s.id === "co-to") || stations[3];
  if (ct?.address) {
    if (ct.address.vi) next.globalConfig.branchCoTo = ct.address.vi;
    if (ct.address.en) next.globalConfig.branchCoToEn = ct.address.en;
    if (ct.address.zh) next.globalConfig.branchCoToZh = ct.address.zh;
  }

  return next;
}

/**
 * Keeps Home Services bullets synchronized when service titles/descriptions change on ServicesPage or Home.
 */
export function syncServiceItemAcrossBundle(
  bundle: VisualStudioBundle,
  source: "home" | "services",
  slug: string
): VisualStudioBundle {
  const next = cloneData(bundle);
  const homeIdx = next.homeServices.bullets.findIndex((b) => b.slug === slug);
  const svcIdx = next.servicesPage.items.findIndex((s) => s.slug === slug);

  if (homeIdx >= 0 && svcIdx >= 0) {
    if (source === "services") {
      const svc = next.servicesPage.items[svcIdx];
      next.homeServices.bullets[homeIdx].title = { ...svc.shortTitle };
      next.homeServices.bullets[homeIdx].desc = { ...svc.shortDesc };
    } else {
      const bul = next.homeServices.bullets[homeIdx];
      next.servicesPage.items[svcIdx].shortTitle = { ...bul.title };
      next.servicesPage.items[svcIdx].shortDesc = { ...bul.desc };
    }
  }
  return next;
}
