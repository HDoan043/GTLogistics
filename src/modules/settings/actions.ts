"use server";

import { prisma } from "@/lib/db";
import { requireAdminRole } from "@/lib/auth";
import { DEFAULT_COMPANY_INFO } from "@/lib/constants";
import { cachedL1, invalidateL1Tags } from "@/lib/l1-cache";
import {
  isSafeMediaUrl,
  resolveAndVerifyPublicWebhookUrl,
  validateTelegramBotToken,
  validateTelegramChatId,
} from "@/lib/security";
import { revalidatePath, unstable_cache, revalidateTag } from "next/cache";

const ALLOWED_SITE_SETTING_KEYS = new Set([
  "companyName",
  "companyNameEn",
  "companyNameZh",
  "shortName",
  "tagline",
  "taglineEn",
  "taglineZh",
  "footerDesc",
  "footerDescEn",
  "footerDescZh",
  "taxCode",
  "legalRep",
  "legalRepEn",
  "legalRepZh",
  "hotline",
  "hotlineDisplay",
  "zaloPhone",
  "zaloUrl",
  "companyPhone",
  "phone",
  "companyLegalExtras",
  "companyHiddenLegalKeys",
  "email",
  "websiteUrl",
  "workingHours",
  "workingHoursEn",
  "workingHoursZh",
  "headquarters",
  "headquartersEn",
  "headquartersZh",
  "branchLangSon",
  "branchLangSonEn",
  "branchLangSonZh",
  "borderHuuNghiTanThanh",
  "borderChiMa",
  "branchHaiPhong",
  "branchHaiPhongEn",
  "branchHaiPhongZh",
  "branchCoTo",
  "branchCoToEn",
  "branchCoToZh",
  "portCoTo",
  "branchHanoi",
  "branchQuangNinh",
  "logoUrl",
  "siteTheme",
  "ecosystemSummary",
  "notifyLeadEnabled",
  "notifyDiscordWebhook",
  "notifyZaloWebhook",
  "notifyMessengerWebhook",
  "notifyTelegramBotToken",
  "notifyTelegramChatId",
  "notifyCustomWebhook",
]);

const WEBHOOK_URL_KEYS = [
  "notifyDiscordWebhook",
  "notifyZaloWebhook",
  "notifyMessengerWebhook",
  "notifyCustomWebhook",
] as const;

export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const { unstable_noStore: noStore } = await import("next/cache");
    noStore();
    const settings = await prisma.siteSetting.findMany({
      select: { key: true, value: true },
    });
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
    const existingRows = await prisma.siteSetting.findMany({
      select: { key: true, value: true },
    });
    const prevSettings: Record<string, string> = { ...DEFAULT_COMPANY_INFO };
    for (const r of existingRows) {
      prevSettings[r.key] = r.value;
    }

    const submitted: Record<string, string> = {};
    for (const [key, value] of Array.from(formData.entries())) {
      if (typeof value === "string" && !key.startsWith("$ACTION_") && ALLOWED_SITE_SETTING_KEYS.has(key)) {
        submitted[key] = value;
      }
    }

    for (const hookKey of WEBHOOK_URL_KEYS) {
      const val = submitted[hookKey]?.trim();
      if (val) {
        const urlCheck = await resolveAndVerifyPublicWebhookUrl(val);
        if (!urlCheck.valid) {
          return {
            success: false,
            message: "Đường dẫn Webhook không hợp lệ (chỉ chấp nhận URL HTTPS công khai, không trỏ tới địa chỉ nội bộ).",
          };
        }
        submitted[hookKey] = urlCheck.normalized || val;
      }
    }

    if (submitted.notifyTelegramBotToken?.trim() && !validateTelegramBotToken(submitted.notifyTelegramBotToken)) {
      return {
        success: false,
        message: "Mã Telegram Bot Token không đúng định dạng (ví dụ: 123456789:AAH...).",
      };
    }

    if (submitted.notifyTelegramChatId?.trim() && !validateTelegramChatId(submitted.notifyTelegramChatId)) {
      return {
        success: false,
        message: "Mã Telegram Chat ID không hợp lệ.",
      };
    }

    if (submitted.logoUrl !== undefined && submitted.logoUrl.trim() && !isSafeMediaUrl(submitted.logoUrl)) {
      return {
        success: false,
        message: "Đường dẫn Logo không hợp lệ.",
      };
    }

    if (submitted.websiteUrl !== undefined && submitted.websiteUrl.trim()) {
      const siteCheck = await resolveAndVerifyPublicWebhookUrl(submitted.websiteUrl).catch(() => ({ valid: false }));
      if (!siteCheck.valid && !/^http:\/\/(?!127\.|10\.|192\.168\.|169\.254\.|localhost)/i.test(submitted.websiteUrl.trim())) {
        return {
          success: false,
          message: "URL Website không hợp lệ.",
        };
      }
    }

    // Nếu người dùng sửa nội dung Tiếng Việt mà không sửa Tiếng Anh / Tiếng Trung tương ứng,
    // tự động cập nhật bản EN/ZH theo nội dung Tiếng Việt mới nhất để hiển thị đồng bộ trên web chính.
    const localizedTriplets: Array<[string, string, string]> = [
      ["companyName", "companyNameEn", "companyNameZh"],
      ["tagline", "taglineEn", "taglineZh"],
      ["legalRep", "legalRepEn", "legalRepZh"],
      ["headquarters", "headquartersEn", "headquartersZh"],
      ["workingHours", "workingHoursEn", "workingHoursZh"],
      ["branchLangSon", "branchLangSonEn", "branchLangSonZh"],
      ["branchHaiPhong", "branchHaiPhongEn", "branchHaiPhongZh"],
      ["branchCoTo", "branchCoToEn", "branchCoToZh"],
      ["footerDesc", "footerDescEn", "footerDescZh"],
    ];

    for (const [viKey, enKey, zhKey] of localizedTriplets) {
      if (submitted[viKey] !== undefined && submitted[viKey] !== prevSettings[viKey]) {
        const prevVi = prevSettings[viKey] || "";
        const prevEn = prevSettings[enKey] || "";
        const prevZh = prevSettings[zhKey] || "";
        if (
          (submitted[enKey] === undefined || submitted[enKey] === prevSettings[enKey]) &&
          (!prevEn.trim() || prevEn === prevVi)
        ) {
          submitted[enKey] = submitted[viKey];
        }
        if (
          (submitted[zhKey] === undefined || submitted[zhKey] === prevSettings[zhKey]) &&
          (!prevZh.trim() || prevZh === prevVi)
        ) {
          submitted[zhKey] = submitted[viKey];
        }
      }
    }

    for (const [key, value] of Object.entries(submitted)) {
      await prisma.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      });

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
        // Only mirror dispatch hotline to hotlineDisplay; never overwrite companyPhone/phone
        await prisma.siteSetting.upsert({
          where: { key: "hotlineDisplay" },
          update: { value },
          create: { key: "hotlineDisplay", value },
        });
      }
      if (key === "companyPhone") {
        // Mirror corporate legal phone to legacy `phone` key while leaving dispatch `hotline` intact
        await prisma.siteSetting.upsert({
          where: { key: "phone" },
          update: { value },
          create: { key: "phone", value },
        });
      }
      if (key === "phone" && submitted.companyPhone === undefined) {
        await prisma.siteSetting.upsert({
          where: { key: "companyPhone" },
          update: { value },
          create: { key: "companyPhone", value },
        });
      }
    }

    // Đồng bộ 2 chiều: Tự động cập nhật sang khối content_contact (pháp nhân & 4 điểm trực trên web)
    try {
      const contactSetting = await prisma.siteSetting.findUnique({
        where: { key: "content_contact" },
      });
      const contactObj = contactSetting?.value ? JSON.parse(contactSetting.value) : {};

      if (submitted.companyName) contactObj.companyName = submitted.companyName;
      if (submitted.taxCode) contactObj.taxCode = submitted.taxCode;
      if (submitted.legalRep) contactObj.legalRep = submitted.legalRep;
      if (submitted.companyPhone || submitted.phone) {
        contactObj.companyPhone = submitted.companyPhone || submitted.phone;
      }
      if (submitted.hotline) contactObj.hotline = submitted.hotline;
      if (submitted.email) contactObj.email = submitted.email;
      if (submitted.headquarters) {
        if (typeof contactObj.headquarters === "object" && contactObj.headquarters !== null) {
          contactObj.headquarters.address = submitted.headquarters;
        } else {
          contactObj.headquarters = {
            title: "Trụ Sở Chính (Móng Cái)",
            address: submitted.headquarters,
          };
        }
      }

      if (contactObj && Array.isArray(contactObj.stations)) {
        const updateStation = (
          id: string,
          fallbackIdx: number,
          viAddr?: string,
          enAddr?: string,
          zhAddr?: string
        ) => {
          const st =
            contactObj.stations.find((s: any) => s.id === id) ||
            contactObj.stations[fallbackIdx];
          if (!st?.address || typeof st.address !== "object") return;
          const prevVi = st.address.vi || "";
          const trimmedVi = (viAddr || "").trim();
          if (trimmedVi) {
            const changedVi = trimmedVi !== prevVi;
            st.address.vi = trimmedVi;
            if (enAddr && enAddr.trim()) {
              st.address.en = enAddr.trim();
            } else if (changedVi && (!st.address.en?.trim() || st.address.en === prevVi)) {
              st.address.en = trimmedVi;
            }
            if (zhAddr && zhAddr.trim()) {
              st.address.zh = zhAddr.trim();
            } else if (changedVi && (!st.address.zh?.trim() || st.address.zh === prevVi)) {
              st.address.zh = trimmedVi;
            }
          } else {
            if (enAddr && enAddr.trim()) st.address.en = enAddr.trim();
            if (zhAddr && zhAddr.trim()) st.address.zh = zhAddr.trim();
          }
        };

        updateStation(
          "mong-cai",
          0,
          submitted.headquarters,
          submitted.headquartersEn,
          submitted.headquartersZh
        );
        updateStation(
          "lang-son",
          1,
          submitted.branchLangSon || submitted.borderHuuNghiTanThanh,
          submitted.branchLangSonEn,
          submitted.branchLangSonZh
        );
        updateStation(
          "hai-phong",
          2,
          submitted.branchHaiPhong,
          submitted.branchHaiPhongEn,
          submitted.branchHaiPhongZh
        );
        updateStation(
          "co-to",
          3,
          submitted.branchCoTo || submitted.portCoTo,
          submitted.branchCoToEn,
          submitted.branchCoToZh
        );
      }

      await prisma.siteSetting.upsert({
        where: { key: "content_contact" },
        update: {
          value: JSON.stringify(contactObj),
          description: "Nội dung Thông tin liên hệ & Điểm trực",
        },
        create: {
          key: "content_contact",
          value: JSON.stringify(contactObj),
          description: "Nội dung Thông tin liên hệ & Điểm trực",
        },
      });
      await prisma.siteSetting.upsert({
        where: { key: "content_profile_version" },
        update: { value: String(Date.now()), description: "Phiên bản cache-busting PDF Hồ sơ năng lực" },
        create: {
          key: "content_profile_version",
          value: String(Date.now()),
          description: "Phiên bản cache-busting PDF Hồ sơ năng lực",
        },
      });
    } catch (syncErr) {
      console.warn("Lỗi đồng bộ sang content_contact:", syncErr);
    }

    const { clearProfilePdfCache } = await import("@/modules/profile/pdf");
    clearProfilePdfCache();

    invalidateL1Tags("settings", "content");
    revalidateTag("settings");
    revalidateTag("content");
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/contact");
    revalidatePath("/news");
    revalidatePath("/quote");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/content");
    return { success: true, message: "Cập nhật cấu hình website thành công!" };
  } catch (err) {
    console.error("Lỗi khi lưu cấu hình:", err);
    return { success: false, message: "Không thể lưu cấu hình. Vui lòng thử lại." };
  }
}
