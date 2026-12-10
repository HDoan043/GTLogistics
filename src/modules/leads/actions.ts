"use server";

import { prisma } from "@/lib/db";
import { LeadSchema } from "./schema";
import { checkClusterRateLimit } from "@/lib/rate-limit";
import { requireAdminRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { sendLeadNotification } from "./notifications";

const ALLOWED_LEAD_STATUSES = new Set(["NEW", "CONTACTED", "QUOTED", "CLOSED"]);

export async function submitLead(rawInput: unknown, clientIp: string = "anon") {
  // 1. Validate dữ liệu đầu vào bằng Zod trước khi tiêu thụ quota rate limit
  const parsed = LeadSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.errors[0]?.message || "Thông tin gửi lên không hợp lệ.",
    };
  }

  // 2. Kiểm tra Rate Limit chống spam hợp nhất trên toàn bộ PM2 Cluster (tối đa 5 lần gửi / 2 phút)
  const phoneKey = parsed.data.phone.replace(/[^\d+]/g, "") || "unknown";
  const [ipLimiter, phoneLimiter] = await Promise.all([
    checkClusterRateLimit(`lead_${clientIp}`, 5, 2 * 60 * 1000),
    checkClusterRateLimit(`lead_phone_${phoneKey}`, 5, 2 * 60 * 1000),
  ]);
  if (!ipLimiter.success || !phoneLimiter.success) {
    return {
      success: false,
      rateLimited: true,
      message: "Bạn đã gửi quá nhiều yêu cầu liên tiếp. Vui lòng chờ ít phút hoặc gọi hotline trực tiếp.",
    };
  }

  const data = parsed.data;

  try {
    const lead = await prisma.lead.create({
      data: {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || null,
        company: data.company || null,
        serviceType: data.serviceType,
        routeOrigin: data.routeOrigin || null,
        routeDestination: data.routeDestination || null,
        cargoDetails: data.cargoDetails || null,
        message: data.message || null,
        status: "NEW",
      },
    });

    // Bắn thông báo tức thì tới Messenger, Zalo, Telegram hoặc Webhook cấu hình
    sendLeadNotification(lead).catch((err) =>
      console.error("Lỗi gửi thông báo Lead:", err)
    );

    const referenceCode = `GT-${lead.id.slice(-6).toUpperCase()}`;

    revalidatePath("/admin/leads");
    return {
      success: true,
      message: "Yêu cầu của bạn đã được gửi thành công! Đội ngũ Logistics GT sẽ liên hệ lại trong vòng 15 phút.",
      leadId: lead.id,
      referenceCode,
    };
  } catch (error) {
    console.error("Lỗi khi lưu Lead:", error);
    return {
      success: false,
      message: "Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc kết nối qua Zalo.",
    };
  }
}

export async function getLeads(params?: { status?: string; limit?: number }) {
  const { admin } = await requireAdminRole(["ADMIN"]);
  if (!admin) return [];

  try {
    const where: Record<string, unknown> = {};
    if (params?.status && params.status !== "ALL") {
      where.status = params.status;
    }

    return await prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: params?.limit || 50,
    });
  } catch (error) {
    console.error("Lỗi tải danh sách Leads:", error);
    return [];
  }
}

export async function updateLeadStatus(id: string, status: string, notes?: string) {
  const { admin } = await requireAdminRole(["ADMIN"]);
  if (!admin) return { success: false, message: "Không có quyền quản trị." };

  if (!ALLOWED_LEAD_STATUSES.has(status)) {
    return { success: false, message: "Trạng thái báo giá không hợp lệ." };
  }

  try {
    await prisma.lead.update({
      where: { id },
      data: {
        status,
        ...(notes !== undefined ? { notes } : {}),
      },
    });

    revalidatePath("/admin/leads");
    revalidatePath("/admin/dashboard");
    return { success: true, message: "Cập nhật trạng thái khách hàng thành công!" };
  } catch (error) {
    console.error("Lỗi cập nhật trạng thái Lead:", error);
    return { success: false, message: "Không thể cập nhật trạng thái." };
  }
}

export async function deleteLead(id: string) {
  const { admin } = await requireAdminRole(["ADMIN"]);
  if (!admin) return { success: false, message: "Không có quyền quản trị." };

  try {
    await prisma.lead.delete({ where: { id } });
    revalidatePath("/admin/leads");
    revalidatePath("/admin/dashboard");
    return { success: true, message: "Đã xóa yêu cầu báo giá thành công." };
  } catch (error) {
    console.error("Lỗi xóa Lead:", error);
    return { success: false, message: "Không thể xóa yêu cầu báo giá." };
  }
}

/**
 * Gửi tin nhắn thử nghiệm từ Admin để kiểm tra kết nối Zalo/Messenger/Telegram
 */
export async function testLeadNotification() {
  const { admin } = await requireAdminRole(["ADMIN"]);
  if (!admin) return { success: false, message: "Cần quyền Quản trị viên (ADMIN)." };

  const sampleLead = {
    id: "test-" + Date.now(),
    fullName: "Nguyễn Văn Thử Nghiệm",
    phone: "0904.382.777",
    email: "khachhang.demo@gmail.com",
    company: "Công Ty TNHH Xuất Nhập Khẩu Demo",
    serviceType: "Vận tải đường bộ Việt - Trung (Container)",
    routeOrigin: "Móng Cái, Quảng Ninh",
    routeDestination: "Hà Nội",
    cargoDetails: "1 container 40 feet linh kiện điện tử",
    message: "Đây là tin nhắn thử nghiệm kiểm tra tính năng bắn thông báo tức thì về Zalo/Messenger/Telegram.",
    createdAt: new Date(),
  };

  const res = await sendLeadNotification(sampleLead);
  const channelNames: Record<string, string> = {
    discord: "Discord",
    telegram: "Telegram",
    zalo: "Zalo",
    messenger: "Messenger",
    custom: "Webhook tùy chỉnh",
  };
  const entries = Object.entries(res.results);

  if (entries.length === 0) {
    return {
      success: false,
      message:
        "Chưa có kênh nào được kích hoạt hoặc bạn đang tắt thông báo tự động. Hãy dán link Webhook / Token, bật công tắc và bấm Lưu Cấu Hình trước khi gửi thử.",
      details: res.results,
    };
  }

  const succeeded = entries.filter(([, r]) => r.success).map(([k]) => channelNames[k] || k);
  const failed = entries.filter(([, r]) => !r.success).map(([k]) => channelNames[k] || k);

  if (succeeded.length === 0) {
    return {
      success: false,
      message: `Không gửi được tới kênh: ${failed.join(", ")}. Vui lòng kiểm tra lại đường dẫn Webhook / Token đã dán và nhớ bấm Lưu Cấu Hình trước khi thử.`,
      details: res.results,
    };
  }

  return {
    success: true,
    message:
      failed.length > 0
        ? `Đã gửi thử thành công tới: ${succeeded.join(", ")} (chưa gửi được tới: ${failed.join(", ")}).`
        : `Đã gửi tin nhắn thử nghiệm thành công tới: ${succeeded.join(", ")}! Hãy kiểm tra điện thoại của bạn.`,
    details: res.results,
  };
}
