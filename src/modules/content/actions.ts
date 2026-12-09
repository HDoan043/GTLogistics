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

const getCachedPageSectionRaw = unstable_cache(
  async (key: string) => {
    const setting = await prisma.siteSetting.findUnique({
      where: { key },
      select: { value: true },
    });
    return setting?.value ?? null;
  },
  ["page-section-content"],
  { revalidate: 300, tags: ["content", "settings"] }
);

// Hàm lấy nội dung một section (kèm fallback mặc định) - Dùng L1 cache + tag để phản ánh thay đổi ngay sau khi Admin lưu
export async function getPageSectionContent<T>(key: string, defaultValue: T): Promise<T> {
  try {
    return await cachedL1(`section:${key}`, ["content", "settings"], 120_000, async () => {
      const rawValue = await getCachedPageSectionRaw(key);
      if (!rawValue) {
        return defaultValue;
      }
      return JSON.parse(rawValue) as T;
    });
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
      const syncPairs: [string, string | undefined][] = [
        ["companyName", c.companyName],
        ["taxCode", c.taxCode],
        ["legalRep", c.legalRep],
        ["hotline", c.hotline || c.phone],
        ["hotlineDisplay", c.hotline || c.phone],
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
