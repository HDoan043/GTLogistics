"use server";

import { revalidatePath, revalidateTag, unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminRole } from "@/lib/auth";
import { invalidateL1Tags } from "@/lib/l1-cache";
import {
  buildGlobalConfigFromSettings,
  CMS_KEYS,
  mergeAboutCms,
  mergeBorderGatesCms,
  mergeContactCms,
  mergeEcosystemUnitsCms,
  mergeHomeWhyUsCms,
  mergeServicesPageCms,
} from "@/modules/content/defaults";
import { bundleToSiteSettingsRecords } from "@/modules/content/sync";
import type { GlobalCompanyConfig, OfficeStation } from "@/modules/content/types";
import { buildDefaultCompanyProfileCms, mergeCompanyProfileCms } from "./defaults";
import type { CompanyProfileCms, CompanyProfileStudioBundle } from "./types";

const PROFILE_CMS_KEY = "content_company_profile";
const PROFILE_BACKUP_KEY = "content_profile_backup_latest";
const PROFILE_VERSION_KEY = "content_profile_version";

export async function getCompanyProfileBundle(): Promise<CompanyProfileStudioBundle> {
  noStore();

  const keys = [
    PROFILE_CMS_KEY,
    PROFILE_VERSION_KEY,
    CMS_KEYS.contact,
    CMS_KEYS.about,
    CMS_KEYS.ecosystem,
    CMS_KEYS.homeWhyUs,
    CMS_KEYS.borderGates,
    CMS_KEYS.servicesPage,
    CMS_KEYS.servicesDetails,
  ];

  const [settingRows, contentRows] = await Promise.all([
    prisma.siteSetting
      .findMany({
        where: { NOT: { key: { startsWith: "content_" } } },
      })
      .catch(() => []),
    prisma.siteSetting
      .findMany({
        where: { key: { in: keys } },
      })
      .catch(() => []),
  ]);

  const settings: Record<string, string> = {};
  for (const r of settingRows) {
    settings[r.key] = r.value;
  }

  const rawMap: Record<string, any> = {};
  let profileVersion = "1";
  for (const r of contentRows) {
    if (r.key === PROFILE_VERSION_KEY) {
      profileVersion = r.value || "1";
      continue;
    }
    try {
      rawMap[r.key] = JSON.parse(r.value);
    } catch {
      rawMap[r.key] = null;
    }
  }

  const globalConfig = buildGlobalConfigFromSettings(settings);
  const contactMerged = mergeContactCms(rawMap[CMS_KEYS.contact], settings);

  let profile: CompanyProfileCms;
  if (rawMap[PROFILE_CMS_KEY]) {
    profile = mergeCompanyProfileCms(rawMap[PROFILE_CMS_KEY]);
  } else {
    // First-time hydration cleanly inherits existing site sections so Profile matches live website
    const def = buildDefaultCompanyProfileCms();
    const aboutCms = mergeAboutCms(rawMap[CMS_KEYS.about]);
    const ecoUnits = mergeEcosystemUnitsCms(rawMap[CMS_KEYS.ecosystem], rawMap[CMS_KEYS.about]?.ecosystem);
    const gatesCms = mergeBorderGatesCms(rawMap[CMS_KEYS.borderGates]);
    const svcsCms = mergeServicesPageCms(rawMap[CMS_KEYS.servicesPage], rawMap[CMS_KEYS.servicesDetails]);
    const whyUs = mergeHomeWhyUsCms(rawMap[CMS_KEYS.homeWhyUs]);

    profile = {
      ...def,
      ecosystem: ecoUnits,
      pillars: aboutCms.pillars,
      visionTitle: aboutCms.visionTitle,
      visionText: aboutCms.visionQuote,
      missionTitle: aboutCms.missionTitle,
      missionText: aboutCms.missionQuote,
      whyUsDescription: whyUs.description,
      borderGates: gatesCms.gates,
      services: svcsCms.items,
      partners: aboutCms.partners,
    };
  }

  return {
    profile,
    globalConfig,
    contactStations: contactMerged.stations,
    profileVersion,
  };
}

export async function saveCompanyProfileBundle(
  profile: CompanyProfileCms,
  globalConfig: GlobalCompanyConfig,
  contactStations?: OfficeStation[]
): Promise<{ success: boolean; message: string; profileVersion?: string }> {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Phiên đăng nhập đã hết hạn hoặc không có quyền chỉnh sửa." };
  }

  try {
    const previous = await getCompanyProfileBundle();
    const cleanProfile = mergeCompanyProfileCms(profile);
    const version = String(Date.now());

    // Keep global stations aligned when headquarters / branches updated
    const existingContactRow = await prisma.siteSetting.findUnique({
      where: { key: CMS_KEYS.contact },
    });
    let contactObj: Record<string, any> = {};
    if (existingContactRow?.value) {
      try {
        contactObj = JSON.parse(existingContactRow.value);
      } catch {
        contactObj = {};
      }
    }
    const baseStations = contactStations && contactStations.length > 0 ? contactStations : previous.contactStations;
    const syncedStations = baseStations.map((st, idx) => {
      if (st.id === "mong-cai" || idx === 0) {
        return {
          ...st,
          address: {
            vi: globalConfig.headquarters,
            en: globalConfig.headquartersEn,
            zh: globalConfig.headquartersZh,
          },
        };
      }
      if (st.id === "lang-son" || idx === 1) {
        const changed = globalConfig.branchLangSon !== previous.globalConfig.branchLangSon;
        return {
          ...st,
          address: {
            vi: globalConfig.branchLangSon,
            en: globalConfig.branchLangSonEn ?? (changed ? globalConfig.branchLangSon : st.address.en),
            zh: globalConfig.branchLangSonZh ?? (changed ? globalConfig.branchLangSon : st.address.zh),
          },
        };
      }
      if (st.id === "hai-phong" || idx === 2) {
        const changed = globalConfig.branchHaiPhong !== previous.globalConfig.branchHaiPhong;
        return {
          ...st,
          address: {
            vi: globalConfig.branchHaiPhong,
            en: globalConfig.branchHaiPhongEn ?? (changed ? globalConfig.branchHaiPhong : st.address.en),
            zh: globalConfig.branchHaiPhongZh ?? (changed ? globalConfig.branchHaiPhong : st.address.zh),
          },
        };
      }
      if (st.id === "co-to" || idx === 3) {
        const changed = globalConfig.branchCoTo !== previous.globalConfig.branchCoTo;
        return {
          ...st,
          address: {
            vi: globalConfig.branchCoTo,
            en: globalConfig.branchCoToEn ?? (changed ? globalConfig.branchCoTo : st.address.en),
            zh: globalConfig.branchCoToZh ?? (changed ? globalConfig.branchCoTo : st.address.zh),
          },
        };
      }
      return st;
    });

    const nextContactObj = {
      ...contactObj,
      companyName: globalConfig.companyName,
      taxCode: globalConfig.taxCode,
      legalRep: globalConfig.legalRep,
      hotline: globalConfig.hotline,
      email: globalConfig.email,
      stations: syncedStations,
    };

    const settingPairs = bundleToSiteSettingsRecords(globalConfig);

    await prisma.$transaction([
      prisma.siteSetting.upsert({
        where: { key: PROFILE_BACKUP_KEY },
        update: {
          value: JSON.stringify(previous),
          description: "Bản sao lưu Hồ sơ năng lực gần nhất",
        },
        create: {
          key: PROFILE_BACKUP_KEY,
          value: JSON.stringify(previous),
          description: "Bản sao lưu Hồ sơ năng lực gần nhất",
        },
      }),
      prisma.siteSetting.upsert({
        where: { key: PROFILE_CMS_KEY },
        update: {
          value: JSON.stringify(cleanProfile),
          description: "Dữ liệu Visual Studio Hồ sơ năng lực PDF",
        },
        create: {
          key: PROFILE_CMS_KEY,
          value: JSON.stringify(cleanProfile),
          description: "Dữ liệu Visual Studio Hồ sơ năng lực PDF",
        },
      }),
      prisma.siteSetting.upsert({
        where: { key: PROFILE_VERSION_KEY },
        update: { value: version, description: "Phiên bản cache-busting PDF Hồ sơ năng lực" },
        create: {
          key: PROFILE_VERSION_KEY,
          value: version,
          description: "Phiên bản cache-busting PDF Hồ sơ năng lực",
        },
      }),
      prisma.siteSetting.upsert({
        where: { key: CMS_KEYS.contact },
        update: {
          value: JSON.stringify(nextContactObj),
          description: "Nội dung Thông tin liên hệ & Điểm trực",
        },
        create: {
          key: CMS_KEYS.contact,
          value: JSON.stringify(nextContactObj),
          description: "Nội dung Thông tin liên hệ & Điểm trực",
        },
      }),
      ...settingPairs.map((sp) =>
        prisma.siteSetting.upsert({
          where: { key: sp.key },
          update: { value: sp.value, description: sp.description },
          create: sp,
        })
      ),
    ]);

    const { clearProfilePdfCache } = await import("./pdf");
    clearProfilePdfCache();

    invalidateL1Tags("settings", "content", "services");
    revalidateTag("settings");
    revalidateTag("content");
    revalidateTag("services");
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/news");
    revalidatePath("/quote");
    revalidatePath("/contact");
    revalidatePath("/admin/content");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/profile");

    return {
      success: true,
      message: "Đã lưu Hồ sơ năng lực & cập nhật file PDF mới nhất!",
      profileVersion: version,
    };
  } catch (err) {
    console.error("saveCompanyProfileBundle error:", err);
    return {
      success: false,
      message: "Không thể lưu Hồ sơ năng lực: " + (err instanceof Error ? err.message : String(err)),
    };
  }
}

export async function restoreCompanyProfileBackup(): Promise<{
  success: boolean;
  message: string;
  bundle?: CompanyProfileStudioBundle;
}> {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Phiên đăng nhập đã hết hạn." };
  }

  try {
    const rec = await prisma.siteSetting.findUnique({ where: { key: PROFILE_BACKUP_KEY } });
    if (!rec?.value) {
      return { success: false, message: "Chưa có bản sao lưu Hồ sơ năng lực trước đó." };
    }

    const restored = JSON.parse(rec.value) as CompanyProfileStudioBundle;
    const saveRes = await saveCompanyProfileBundle(
      restored.profile,
      restored.globalConfig,
      restored.contactStations
    );
    if (!saveRes.success) {
      return { success: false, message: saveRes.message };
    }

    const fresh = await getCompanyProfileBundle();
    return {
      success: true,
      message: "Đã khôi phục Hồ sơ năng lực về bản trước đó!",
      bundle: fresh,
    };
  } catch (err) {
    return {
      success: false,
      message: "Lỗi khôi phục: " + (err instanceof Error ? err.message : String(err)),
    };
  }
}
