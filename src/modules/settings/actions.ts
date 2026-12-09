"use server";

import { prisma } from "@/lib/db";
import { requireAdminRole } from "@/lib/auth";
import { DEFAULT_COMPANY_INFO } from "@/lib/constants";
import { cachedL1, invalidateL1Tags } from "@/lib/l1-cache";
import { revalidatePath, unstable_cache, revalidateTag } from "next/cache";

const getCachedSiteSettingRows = unstable_cache(
  async () => {
    return prisma.siteSetting.findMany({
      select: { key: true, value: true },
    });
  },
  ["site-settings-rows"],
  { revalidate: 300, tags: ["settings"] }
);

export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const settings = await cachedL1("settings:all", ["settings"], 120_000, () =>
      getCachedSiteSettingRows()
    );
    const result: Record<string, string> = { ...DEFAULT_COMPANY_INFO };

    for (const s of settings) {
      result[s.key] = s.value;
    }
    return result;
  } catch (err) {
    console.error("Lỗi khi tải SiteSettings:", err);
    return { ...DEFAULT_COMPANY_INFO };
  }
}

export async function updateSiteSettings(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const { admin } = await requireAdminRole(["ADMIN"]);
  if (!admin) {
    return { success: false, message: "Bạn không có quyền thay đổi cấu hình hệ thống." };
  }
  try {
    const entries = Array.from(formData.entries());

    for (const [key, value] of entries) {
      if (typeof value === "string" && !key.startsWith("$ACTION_")) {
        await prisma.siteSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        });

        // Tương thích ngược với các key cũ
        if (key === "branchLangSon") {
          await prisma.siteSetting.upsert({
            where: { key: "borderHuuNghiTanThanh" },
            update: { value },
            create: { key: "borderHuuNghiTanThanh", value },
          });
        }
        if (key === "branchCoTo") {
          await prisma.siteSetting.upsert({
            where: { key: "portCoTo" },
            update: { value },
            create: { key: "portCoTo", value },
          });
        }
        if (key === "hotline") {
          await prisma.siteSetting.upsert({
            where: { key: "hotlineDisplay" },
            update: { value },
            create: { key: "hotlineDisplay", value },
          });
        }
      }
    }

    // Đồng bộ 2 chiều: Tự động cập nhật vào khối content_contact của Trang Liên Hệ
    try {
      const contactSetting = await prisma.siteSetting.findUnique({
        where: { key: "content_contact" },
      });
      let contactObj = contactSetting?.value ? JSON.parse(contactSetting.value) : {};

      const companyName = formData.get("companyName");
      const taxCode = formData.get("taxCode");
      const legalRep = formData.get("legalRep");
      const hotline = formData.get("hotline");
      const email = formData.get("email");
      const headquarters = formData.get("headquarters");

      if (companyName) contactObj.companyName = String(companyName);
      if (taxCode) contactObj.taxCode = String(taxCode);
      if (legalRep) contactObj.legalRep = String(legalRep);
      if (hotline) contactObj.hotline = String(hotline);
      if (email) contactObj.email = String(email);
      if (headquarters) {
        if (typeof contactObj.headquarters === "object" && contactObj.headquarters !== null) {
          contactObj.headquarters.address = String(headquarters);
        } else {
          contactObj.headquarters = {
            title: "Trụ Sở Chính (Móng Cái)",
            address: String(headquarters),
          };
        }
      }

      await prisma.siteSetting.upsert({
        where: { key: "content_contact" },
        update: { value: JSON.stringify(contactObj) },
        create: {
          key: "content_contact",
          value: JSON.stringify(contactObj),
          description: "Nội dung Thông tin liên hệ & Điểm trực",
        },
      });
    } catch (syncErr) {
      console.warn("Lỗi đồng bộ sang content_contact:", syncErr);
    }

    invalidateL1Tags("settings", "content");
    revalidateTag("settings");
    revalidateTag("content");
    revalidatePath("/", "layout");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/contact");
    revalidatePath("/news");
    revalidatePath("/quote");
    return { success: true, message: "Cập nhật cấu hình website thành công!" };
  } catch (err) {
    console.error("Lỗi khi lưu cấu hình:", err);
    return { success: false, message: "Không thể lưu cấu hình. Vui lòng thử lại." };
  }
}
