import { prisma } from "@/lib/db";
import {
  resolveAndVerifyPublicWebhookUrl,
  validateTelegramBotToken,
  validateTelegramChatId,
} from "@/lib/security";

const WEBHOOK_TIMEOUT_MS = 8000;

async function safeWebhookPost(url: string, body: unknown): Promise<Response> {
  const check = await resolveAndVerifyPublicWebhookUrl(url);
  if (!check.valid || !check.normalized) {
    throw new Error(`Blocked unsafe webhook URL: ${check.reason || "invalid"}`);
  }
  return fetch(check.normalized, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    redirect: "error",
    signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
  });
}

export interface LeadNotificationPayload {
  id: string;
  fullName: string;
  phone: string;
  email?: string | null;
  company?: string | null;
  serviceType: string;
  routeOrigin?: string | null;
  routeDestination?: string | null;
  cargoDetails?: string | null;
  message?: string | null;
  createdAt: Date;
}

/**
 * Định dạng thông điệp thông báo tiếng Việt trực quan, rõ ràng
 */
function formatNotificationMessage(lead: LeadNotificationPayload): string {
  const timeStr = new Date(lead.createdAt).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const lines = [
    "🚨 [LOGISTICS GT] CÓ YÊU CẦU BÁO GIÁ MỚI!",
    "━━━━━━━━━━━━━━━━━━━━━━",
    `👤 Khách hàng: ${lead.fullName}`,
    `📞 Điện thoại: ${lead.phone}`,
    lead.email ? `✉️ Email: ${lead.email}` : null,
    lead.company ? `🏢 Doanh nghiệp: ${lead.company}` : null,
    `📦 Dịch vụ: ${lead.serviceType}`,
    lead.routeOrigin || lead.routeDestination
      ? `📍 Tuyến: ${lead.routeOrigin || "Chưa rõ"} ➔ ${lead.routeDestination || "Chưa rõ"}`
      : null,
    lead.cargoDetails ? `📋 Chi tiết hàng: ${lead.cargoDetails}` : null,
    lead.message ? `💬 Ghi chú: ${lead.message}` : null,
    `⏰ Thời gian: ${timeStr}`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    "👉 Vào trang quản trị để xem và xử lý khách hàng này ngay!",
  ];

  return lines.filter(Boolean).join("\n");
}

/**
 * Định dạng payload chuyên dụng cho Discord Webhook (Rich Embed đẹp mắt, reo chuông ngay)
 */
function formatDiscordPayload(lead: LeadNotificationPayload) {
  const timeStr = new Date(lead.createdAt).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return {
    username: "Báo Giá Logistics GT",
    avatar_url: "https://logisticsgt.vn/icon.png",
    content: "🚨 **CÓ KHÁCH HÀNG YÊU CẦU BÁO GIÁ MỚI TRÊN WEBSITE!** @everyone",
    embeds: [
      {
        title: "📦 Chi Tiết Báo Giá & Thông Tin Khách Hàng",
        color: 0x00e5ff, // Màu Cyan đặc trưng Logistics GT
        fields: [
          { name: "👤 Khách Hàng", value: lead.fullName || "Chưa rõ", inline: true },
          { name: "📞 Số Điện Thoại", value: `**[${lead.phone}](tel:${lead.phone})**`, inline: true },
          ...(lead.company ? [{ name: "🏢 Doanh Nghiệp", value: lead.company, inline: true }] : []),
          ...(lead.email ? [{ name: "✉️ Email", value: lead.email, inline: true }] : []),
          { name: "🚚 Dịch Vụ Quan Tâm", value: lead.serviceType || "Tiếp vận trọn gói", inline: false },
          ...(lead.routeOrigin || lead.routeDestination
            ? [{ name: "📍 Tuyến Vận Chuyển", value: `${lead.routeOrigin || "Chưa rõ"} ➔ ${lead.routeDestination || "Chưa rõ"}`, inline: false }]
            : []),
          ...(lead.cargoDetails ? [{ name: "📋 Chi Tiết Hàng Hóa", value: lead.cargoDetails, inline: false }] : []),
          ...(lead.message ? [{ name: "💬 Ghi Chú Của Khách", value: lead.message, inline: false }] : []),
        ],
        footer: {
          text: `Hệ thống tiếp nhận tự động Logistics GT • ${timeStr}`,
        },
        timestamp: new Date(lead.createdAt).toISOString(),
      },
    ],
  };
}

/**
 * Gửi thông báo đa kênh khi có Lead mới (Discord Webhook, Telegram Bot, Zalo Webhook, Messenger Webhook, Custom Webhook)
 */
export async function sendLeadNotification(lead: LeadNotificationPayload): Promise<{
  attempted: boolean;
  results: Record<string, { success: boolean; error?: string }>;
}> {
  const results: Record<string, { success: boolean; error?: string }> = {};

  try {
    // 1. Đọc cấu hình thông báo từ SiteSetting trong Database
    const settingsList = await prisma.siteSetting.findMany({
      where: {
        key: {
          in: [
            "notifyLeadEnabled",
            "notifyDiscordWebhook",
            "notifyZaloWebhook",
            "notifyMessengerWebhook",
            "notifyTelegramBotToken",
            "notifyTelegramChatId",
            "notifyCustomWebhook",
          ],
        },
      },
    });

    const config: Record<string, string> = {};
    for (const s of settingsList) {
      config[s.key] = s.value;
    }

    // Nếu tắt thông báo (lưu ý mặc định nếu chưa từng set hoặc đang bật mới gửi)
    if (config.notifyLeadEnabled === "false" || config.notifyLeadEnabled === "0") {
      return { attempted: false, results };
    }
    if (Object.keys(config).length === 0) {
      return { attempted: false, results };
    }

    const messageText = formatNotificationMessage(lead);

    // KÊNH 1: DISCORD WEBHOOK (Nhanh nhất, miễn phí 100%, không cần số ĐT, chuông reo tức thì)
    const discordUrl =
      config.notifyDiscordWebhook?.trim() ||
      (config.notifyCustomWebhook?.includes("discord.com/api/webhooks") ||
      config.notifyCustomWebhook?.includes("discordapp.com/api/webhooks")
        ? config.notifyCustomWebhook.trim()
        : null);

    if (discordUrl) {
      try {
        const payload = formatDiscordPayload(lead);
        const res = await safeWebhookPost(discordUrl, payload);

        if (res.ok) {
          results.discord = { success: true };
        } else {
          const errText = await res.text();
          results.discord = { success: false, error: errText };
          console.warn("Lỗi gửi webhook Discord:", errText);
        }
      } catch (err) {
        results.discord = { success: false, error: String(err) };
      }
    }

    // KÊNH 2: TELEGRAM BOT (Kênh cực kỳ ổn định, miễn phí 100%, thông báo tức thì có chuông)
    if (config.notifyTelegramBotToken && config.notifyTelegramChatId) {
      try {
        const token = config.notifyTelegramBotToken.trim();
        const chatId = config.notifyTelegramChatId.trim();
        if (!validateTelegramBotToken(token) || !validateTelegramChatId(chatId)) {
          throw new Error("Invalid Telegram Bot Token or Chat ID format");
        }
        const tgUrl = `https://api.telegram.org/bot${token}/sendMessage`;

        const res = await fetch(tgUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: messageText,
            parse_mode: "HTML",
          }),
          redirect: "error",
          signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
        });

        if (res.ok) {
          results.telegram = { success: true };
        } else {
          const errText = await res.text();
          results.telegram = { success: false, error: errText };
          console.warn("Lỗi gửi thông báo Telegram:", errText);
        }
      } catch (err) {
        results.telegram = { success: false, error: String(err) };
      }
    }

    // KÊNH 2: ZALO WEBHOOK / ZALO BOT / ZALO OA API
    if (config.notifyZaloWebhook) {
      try {
        const zaloUrl = config.notifyZaloWebhook.trim();
        const res = await safeWebhookPost(zaloUrl, {
          event_name: "new_lead_quote",
          message: messageText,
          lead: {
            id: lead.id,
            fullName: lead.fullName,
            phone: lead.phone,
            email: lead.email,
            company: lead.company,
            serviceType: lead.serviceType,
            routeOrigin: lead.routeOrigin,
            routeDestination: lead.routeDestination,
            cargoDetails: lead.cargoDetails,
            message: lead.message,
            createdAt: lead.createdAt.toISOString(),
          },
        });

        if (res.ok) {
          results.zalo = { success: true };
        } else {
          const errText = await res.text();
          results.zalo = { success: false, error: errText };
          console.warn("Lỗi gửi webhook Zalo:", errText);
        }
      } catch (err) {
        results.zalo = { success: false, error: String(err) };
      }
    }

    // KÊNH 3: FACEBOOK MESSENGER WEBHOOK / GRAPH API
    if (config.notifyMessengerWebhook) {
      try {
        const messUrl = config.notifyMessengerWebhook.trim();
        const res = await safeWebhookPost(messUrl, {
          event_name: "new_lead_quote",
          text: messageText,
          lead: {
            id: lead.id,
            fullName: lead.fullName,
            phone: lead.phone,
            serviceType: lead.serviceType,
          },
        });

        if (res.ok) {
          results.messenger = { success: true };
        } else {
          const errText = await res.text();
          results.messenger = { success: false, error: errText };
          console.warn("Lỗi gửi webhook Messenger:", errText);
        }
      } catch (err) {
        results.messenger = { success: false, error: String(err) };
      }
    }

    // KÊNH 4: CUSTOM WEBHOOK (Make.com, n8n, Zapier để bắn vào Zalo cá nhân / Fanpage / Sheets)
    if (config.notifyCustomWebhook) {
      try {
        const customUrl = config.notifyCustomWebhook.trim();
        const res = await safeWebhookPost(customUrl, {
          event: "lead.created",
          lead,
          formattedMessage: messageText,
          source: "GT Logistics Corporate Web",
        });

        if (res.ok) {
          results.customWebhook = { success: true };
        } else {
          const errText = await res.text();
          results.customWebhook = { success: false, error: errText };
        }
      } catch (err) {
        results.customWebhook = { success: false, error: String(err) };
      }
    }

    return { attempted: true, results };
  } catch (error) {
    console.error("Lỗi tổng quát trong sendLeadNotification:", error);
    return { attempted: false, results: { general: { success: false, error: String(error) } } };
  }
}
