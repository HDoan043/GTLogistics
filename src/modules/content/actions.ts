"use server";

import { prisma } from "@/lib/db";
import { requireAdminRole } from "@/lib/auth";
import { cachedL1, invalidateL1Tags } from "@/lib/l1-cache";
import { revalidatePath, unstable_cache, revalidateTag } from "next/cache";
import {
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_WHY_US,
  DEFAULT_HOME_STATS,
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_BANNERS_CONTENT,
  DEFAULT_HOME_SERVICES,
  DEFAULT_BORDER_GATES,
  DEFAULT_CONTACT_CONTENT,
} from "./constants";

export async function getPageSectionContent<T>(key: string, defaultValue: T): Promise<T> {
  try {
    const { unstable_noStore: noStore } = await import("next/cache");
    noStore();
    const setting = await prisma.siteSetting.findUnique({
      where: { key },
      select: { value: true },
    });
    if (!setting?.value) {
      return defaultValue;
    }
    return JSON.parse(setting.value) as T;
  } catch (err) {
    console.error(`Lỗi đọc section ${key}:`, err);
    return defaultValue;
  }
}

// Hàm lưu nội dung một section
export async function savePageSectionContent<T>(
  key: string,
  content: T,
  description?: string
): Promise<{ success: boolean; message: string }> {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Bạn cần đăng nhập quản trị để chỉnh sửa nội dung." };
  }
  try {
    const jsonString = JSON.stringify(content);
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: jsonString, description: description || `Cấu hình ${key}` },
      create: { key, value: jsonString, description: description || `Cấu hình ${key}` },
    });

    // Đồng bộ 2 chiều: Nếu lưu content_contact thì tự động đồng bộ sang cấu hình hệ thống (Settings)
    if (key === "content_contact" && typeof content === "object" && content !== null) {
      const c = content as any;
      // Keep corporate phone (companyPhone/phone) independent from dispatch hotline
      const resolvedCompanyPhone = c.companyPhone || c.phone;
      const syncPairs: [string, string | undefined][] = [
        ["companyName", c.companyName],
        ["taxCode", c.taxCode],
        ["legalRep", c.legalRep],
        ["companyPhone", resolvedCompanyPhone],
        ["phone", resolvedCompanyPhone],
        ["hotline", c.hotline],
        ["hotlineDisplay", c.hotline],
        ["zaloPhone", c.zaloPhone],
        ["email", c.email],
        ["headquarters", typeof c.headquarters === "string" ? c.headquarters : c.headquarters?.address],
      ];

      for (const [sKey, sVal] of syncPairs) {
        if (sVal && typeof sVal === "string") {
          await prisma.siteSetting.upsert({
            where: { key: sKey },
            update: { value: sVal },
            create: { key: sKey, value: sVal },
          });
        }
      }
      revalidateTag("settings");
    }

    const { clearProfilePdfCache } = await import("@/modules/profile/pdf");
    clearProfilePdfCache();

    invalidateL1Tags("content", "settings", "services");
    revalidateTag("content");
    revalidateTag("settings");
    revalidateTag("services");
    revalidatePath("/", "page");
    revalidatePath("/about", "page");
    revalidatePath("/services", "page");
    revalidatePath("/tracking", "page");
    revalidatePath("/news", "page");
    revalidatePath("/contact", "page");
    revalidatePath("/quote", "page");
    revalidatePath("/", "layout");

    return { success: true, message: "Đã lưu thay đổi nội dung thành công!" };
  } catch (err) {
    console.error(`Lỗi lưu section ${key}:`, err);
    return {
      success: false,
      message: "Không thể lưu nội dung: " + (err instanceof Error ? err.message : String(err)),
    };
  }
}

// Lấy toàn bộ dữ liệu nội dung phục vụ trang Admin
export async function getAllPageContents() {
  const [
    hero,
    whyUs,
    stats,
    about,
    banners,
    homeServices,
    borderGates,
    contact,
    servicesDetails,
  ] = await Promise.all([
    getPageSectionContent("content_home_hero", DEFAULT_HOME_HERO),
    getPageSectionContent("content_home_why_us", DEFAULT_HOME_WHY_US),
    getPageSectionContent("content_home_stats", DEFAULT_HOME_STATS),
    getPageSectionContent("content_about", DEFAULT_ABOUT_CONTENT),
    getPageSectionContent("content_banners", DEFAULT_BANNERS_CONTENT),
    getPageSectionContent("content_home_services", DEFAULT_HOME_SERVICES),
    getPageSectionContent("content_border_gates", DEFAULT_BORDER_GATES),
    getPageSectionContent("content_contact", DEFAULT_CONTACT_CONTENT),
    getPageSectionContent("content_services_details", null),
  ]);

  return { hero, whyUs, stats, about, banners, homeServices, borderGates, contact, servicesDetails };
}

export async function getVisualStudioBundle(): Promise<import("@/modules/content/types").VisualStudioBundle> {
  const { unstable_noStore: noStore } = await import("next/cache");
  noStore();

  const {
    CMS_KEYS,
    buildGlobalConfigFromSettings,
    mergeAboutCms,
    mergeBorderGatesCms,
    mergeContactCms,
    mergeEcosystemUnitsCms,
    mergeHomeHeroCms,
    mergeHomeNewsCms,
    mergeHomeServicesCms,
    mergeHomeWhyUsCms,
    mergeNewsPageCms,
    mergeQuotePageCms,
    mergeQuotePanelCms,
    mergeServicesPageCms,
  } = await import("@/modules/content/defaults");

  const allKeys = [
    CMS_KEYS.homeHero,
    CMS_KEYS.homeStats,
    CMS_KEYS.homeServices,
    CMS_KEYS.borderGates,
    CMS_KEYS.homeWhyUs,
    CMS_KEYS.ecosystem,
    CMS_KEYS.homeNews,
    CMS_KEYS.quotePanel,
    CMS_KEYS.about,
    CMS_KEYS.servicesPage,
    CMS_KEYS.servicesDetails,
    CMS_KEYS.newsPage,
    CMS_KEYS.quotePage,
    CMS_KEYS.contact,
    CMS_KEYS.banners,
    "content_profile_version",
  ];

  const [settingRows, contentRows] = await Promise.all([
    prisma.siteSetting.findMany({
      where: { NOT: { key: { startsWith: "content_" } } },
    }).catch(() => []),
    prisma.siteSetting.findMany({
      where: { key: { in: allKeys } },
    }).catch(() => []),
  ]);

  const settings: Record<string, string> = {};
  for (const r of settingRows) {
    settings[r.key] = r.value;
  }

  const rawMap: Record<string, any> = {};
  for (const r of contentRows) {
    if (r.key === "content_profile_version") {
      settings.content_profile_version = r.value;
      continue;
    }
    try {
      rawMap[r.key] = JSON.parse(r.value);
    } catch {
      rawMap[r.key] = null;
    }
  }

  return {
    globalConfig: buildGlobalConfigFromSettings(settings),
    homeHero: mergeHomeHeroCms(rawMap[CMS_KEYS.homeHero], rawMap[CMS_KEYS.homeStats]),
    homeServices: mergeHomeServicesCms(rawMap[CMS_KEYS.homeServices]),
    borderGates: mergeBorderGatesCms(rawMap[CMS_KEYS.borderGates]),
    homeWhyUs: mergeHomeWhyUsCms(rawMap[CMS_KEYS.homeWhyUs]),
    ecosystemUnits: mergeEcosystemUnitsCms(
      rawMap[CMS_KEYS.ecosystem],
      rawMap[CMS_KEYS.about]?.ecosystem
    ),
    homeNews: mergeHomeNewsCms(rawMap[CMS_KEYS.homeNews]),
    quotePanel: mergeQuotePanelCms(rawMap[CMS_KEYS.quotePanel]),
    about: mergeAboutCms(rawMap[CMS_KEYS.about]),
    servicesPage: mergeServicesPageCms(
      rawMap[CMS_KEYS.servicesPage],
      rawMap[CMS_KEYS.servicesDetails]
    ),
    newsPage: mergeNewsPageCms(rawMap[CMS_KEYS.newsPage], rawMap[CMS_KEYS.banners]),
    quotePage: mergeQuotePageCms(rawMap[CMS_KEYS.quotePage], rawMap[CMS_KEYS.banners]),
    contact: mergeContactCms(rawMap[CMS_KEYS.contact], settings),
  };
}

export async function saveVisualStudioBundle(
  bundle: import("@/modules/content/types").VisualStudioBundle
): Promise<{ success: boolean; message: string; hasBackup?: boolean }> {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Phiên đăng nhập đã hết hạn hoặc không có quyền chỉnh sửa." };
  }

  try {
    const { CMS_KEYS } = await import("@/modules/content/defaults");
    const {
      applyGlobalConfigToBundle,
      bundleToSiteSettingsRecords,
    } = await import("@/modules/content/sync");
    const { revalidatePath, revalidateTag } = await import("next/cache");

    // 1. Auto-save safety snapshot before overwriting
    const previousBundle = await getVisualStudioBundle();
    const syncedBundle = applyGlobalConfigToBundle(bundle, bundle.globalConfig);

    const contentPairs: Array<{ key: string; value: string; description: string }> = [
      {
        key: CMS_KEYS.backupLatest,
        value: JSON.stringify(previousBundle),
        description: "Bản sao lưu gần nhất trước khi xuất bản Visual Studio",
      },
      {
        key: CMS_KEYS.homeHero,
        value: JSON.stringify(syncedBundle.homeHero),
        description: "Visual CMS Hero Trang Chủ",
      },
      {
        key: CMS_KEYS.homeServices,
        value: JSON.stringify(syncedBundle.homeServices),
        description: "Visual CMS Dịch Vụ Trang Chủ",
      },
      {
        key: CMS_KEYS.borderGates,
        value: JSON.stringify(syncedBundle.borderGates),
        description: "Visual CMS 4 Cửa Khẩu",
      },
      {
        key: CMS_KEYS.homeWhyUs,
        value: JSON.stringify(syncedBundle.homeWhyUs),
        description: "Visual CMS Năng Lực Đội Xe",
      },
      {
        key: CMS_KEYS.ecosystem,
        value: JSON.stringify(syncedBundle.ecosystemUnits),
        description: "Visual CMS Hệ Sinh Thái 3 Đơn Vị",
      },
      {
        key: CMS_KEYS.homeNews,
        value: JSON.stringify(syncedBundle.homeNews),
        description: "Visual CMS Tin Tức Trang Chủ",
      },
      {
        key: CMS_KEYS.quotePanel,
        value: JSON.stringify(syncedBundle.quotePanel),
        description: "Visual CMS Khung Báo Giá",
      },
      {
        key: CMS_KEYS.about,
        value: JSON.stringify(syncedBundle.about),
        description: "Visual CMS Trang Giới Thiệu",
      },
      {
        key: CMS_KEYS.servicesPage,
        value: JSON.stringify(syncedBundle.servicesPage),
        description: "Visual CMS Trang Dịch Vụ",
      },
      {
        key: CMS_KEYS.newsPage,
        value: JSON.stringify(syncedBundle.newsPage),
        description: "Visual CMS Trang Tin Tức",
      },
      {
        key: CMS_KEYS.quotePage,
        value: JSON.stringify(syncedBundle.quotePage),
        description: "Visual CMS Trang Báo Giá",
      },
      {
        key: CMS_KEYS.contact,
        value: JSON.stringify(syncedBundle.contact),
        description: "Visual CMS Trang Liên Hệ",
      },
    ];

    const settingPairs = bundleToSiteSettingsRecords(syncedBundle.globalConfig);
    const nextVersion = String(Date.now());

    await prisma.$transaction([
      prisma.siteSetting.upsert({
        where: { key: "content_profile_version" },
        update: { value: nextVersion, description: "Phiên bản cache-busting PDF Hồ sơ năng lực" },
        create: {
          key: "content_profile_version",
          value: nextVersion,
          description: "Phiên bản cache-busting PDF Hồ sơ năng lực",
        },
      }),
      ...contentPairs.map((pair) =>
        prisma.siteSetting.upsert({
          where: { key: pair.key },
          update: { value: pair.value, description: pair.description },
          create: pair,
        })
      ),
      ...settingPairs.map((pair) =>
        prisma.siteSetting.upsert({
          where: { key: pair.key },
          update: { value: pair.value, description: pair.description },
          create: pair,
        })
      ),
      // Sync service titles/descriptions/banners into prisma.service where matching slug exists
      ...syncedBundle.servicesPage.items.map((svc, idx) =>
        prisma.service.upsert({
          where: { slug: svc.slug },
          update: {
            title: svc.title.vi,
            titleEn: svc.title.en,
            titleZh: svc.title.zh,
            shortDesc: svc.shortDesc.vi,
            shortDescEn: svc.shortDesc.en,
            shortDescZh: svc.shortDesc.zh,
            bannerImage: svc.cardImage || svc.image,
            sortOrder: idx + 1,
          },
          create: {
            slug: svc.slug,
            title: svc.title.vi,
            titleEn: svc.title.en,
            titleZh: svc.title.zh,
            shortDesc: svc.shortDesc.vi,
            shortDescEn: svc.shortDesc.en,
            shortDescZh: svc.shortDesc.zh,
            fullContent: `<p>${svc.lead.vi}</p>`,
            fullContentEn: `<p>${svc.lead.en}</p>`,
            fullContentZh: `<p>${svc.lead.zh}</p>`,
            iconName: svc.iconName,
            bannerImage: svc.cardImage || svc.image,
            sortOrder: idx + 1,
            isFeatured: true,
          },
        })
      ),
    ]);

    const { clearProfilePdfCache } = await import("@/modules/profile/pdf");
    clearProfilePdfCache();

    invalidateL1Tags("content", "settings", "services");
    revalidateTag("content");
    revalidateTag("settings");
    revalidateTag("services");
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/news");
    revalidatePath("/quote");
    revalidatePath("/contact");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/content");

    return {
      success: true,
      message: "Đã lưu và cập nhật trực tiếp lên toàn bộ Website!",
      hasBackup: true,
    };
  } catch (error) {
    console.error("Lỗi lưu Visual Studio bundle:", error);
    return {
      success: false,
      message: "Không thể lưu thay đổi. Vui lòng thử lại.",
    };
  }
}

export async function restoreVisualStudioBackup(): Promise<{
  success: boolean;
  message: string;
  bundle?: import("@/modules/content/types").VisualStudioBundle;
}> {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return { success: false, message: "Phiên đăng nhập đã hết hạn." };
  }
  try {
    const { CMS_KEYS } = await import("@/modules/content/defaults");
    const rec = await prisma.siteSetting.findUnique({ where: { key: CMS_KEYS.backupLatest } });
    if (!rec?.value) {
      return { success: false, message: "Chưa có bản sao lưu nào trước đó." };
    }
    const backup = JSON.parse(rec.value) as import("@/modules/content/types").VisualStudioBundle;
    const saved = await saveVisualStudioBundle(backup);
    if (!saved.success) {
      return { success: false, message: saved.message };
    }
    return {
      success: true,
      message: "Đã khôi phục lại phiên bản trước khi lưu gần nhất!",
      bundle: backup,
    };
  } catch (error) {
    console.error("Lỗi khôi phục backup:", error);
    return { success: false, message: "Lỗi khi khôi phục bản sao lưu." };
  }
}
