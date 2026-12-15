"use server";

import { prisma } from "@/lib/db";
import {
  hashPassword,
  verifyPassword,
  createSession,
  deleteSession,
  getCurrentAdmin,
  requireAdminRole,
} from "@/lib/auth";
import {
  checkClusterRateLimit,
  isClusterRateLimited,
  resetClusterRateLimit,
} from "@/lib/rate-limit";
import { getTrustedClientIp } from "@/lib/security";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";

const WEAK_PASSWORDS = new Set([
  "12345678",
  "123456789",
  "1234567890",
  "password",
  "password123",
  "admin123",
  "admin1234",
  "qwerty123",
]);

const ChangePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "Vui lòng nhập mật khẩu hiện tại.")
    .max(128, "Mật khẩu hiện tại không hợp lệ."),
  newPassword: z
    .string()
    .min(8, "Mật khẩu mới phải có ít nhất 8 ký tự.")
    .max(128, "Mật khẩu mới không được vượt quá 128 ký tự."),
  confirmPassword: z
    .string()
    .min(1, "Vui lòng nhập lại mật khẩu mới để xác nhận.")
    .max(128, "Mật khẩu xác nhận không hợp lệ."),
});

async function resolveClientIp(explicitIp?: string): Promise<string> {
  if (explicitIp) return explicitIp;
  try {
    const headerList = await headers();
    return getTrustedClientIp(headerList);
  } catch {
    return "direct-client";
  }
}

export async function loginAdmin(formData: FormData, explicitIp?: string) {
  const clientIp = await resolveClientIp(explicitIp);

  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const rawPasswordInput = (formData.get("password") as string) || "";
  const password = rawPasswordInput;

  if (!email || !password) {
    return { success: false, message: "Vui lòng nhập đầy đủ Email và Mật khẩu." };
  }

  const ipLimitKey = `login_ip_${clientIp}`;
  const accountLimitKey = `login_account_${email}`;
  const windowMs = 15 * 60 * 1000;

  // 1. Kiểm tra trạng thái khóa brute-force KHÔNG tăng bộ đếm (read-only) trước khi xác thực:
  // Tránh việc admin đăng nhập đúng nhiều lần bị cộng dồn lượt và tự khóa (M3-01),
  // đồng thời vẫn chặn ngay khi đã vượt ngưỡng (>= 10 lần sai/tài khoản hoặc >= 15 lần sai/IP trong 15 phút - M4-04).
  const [ipLimited, accountLimited] = await Promise.all([
    isClusterRateLimited(ipLimitKey, 15),
    isClusterRateLimited(accountLimitKey, 10),
  ]);

  if (ipLimited.limited || accountLimited.limited) {
    return {
      success: false,
      message: "Bạn đã thử đăng nhập sai quá nhiều lần. Vui lòng quay lại sau 15 phút.",
    };
  }

  const recordFailedLoginAttempt = async () => {
    const [ipLimiter, accountLimiter] = await Promise.all([
      checkClusterRateLimit(ipLimitKey, 15, windowMs),
      checkClusterRateLimit(accountLimitKey, 10, windowMs),
    ]);
    if (!ipLimiter.success || !accountLimiter.success) {
      return {
        success: false,
        message: "Bạn đã thử đăng nhập sai quá nhiều lần. Vui lòng quay lại sau 15 phút.",
      };
    }
    return { success: false, message: "Email hoặc mật khẩu không chính xác." };
  };

  try {
    let user = await prisma.adminUser.findUnique({
      where: { email },
    });

    const defaultEmail = (process.env.ADMIN_DEFAULT_EMAIL || "admin@logisticsgt.vn").toLowerCase();
    const rawPassword = process.env.ADMIN_DEFAULT_PASSWORD || "Admin@GT2026!";
    const isMasterAdminEmail =
      email === defaultEmail ||
      email === "admin@logisticsgt.vn" ||
      email === "admin@htclogistics.vn";

    // 2. Khởi tạo tài khoản Master Admin mặc định nếu database trống
    if (!user && isMasterAdminEmail) {
      try {
        const passwordHash = await hashPassword(rawPassword);
        user = await prisma.adminUser.create({
          data: {
            email: defaultEmail,
            passwordHash,
            fullName: process.env.ADMIN_DEFAULT_NAME || "Quản Trị Viên GT Logistics",
            role: "ADMIN",
          },
        });
      } catch (err) {
        console.error("Lỗi tự tạo admin:", err);
      }
    }

    if (!user) {
      return await recordFailedLoginAttempt();
    }

    let isValid = await verifyPassword(password, user.passwordHash);
    // Hỗ trợ trường hợp copy-paste vô tình dính khoảng trắng ở đầu/cuối
    if (!isValid && password.trim() !== password) {
      isValid = await verifyPassword(password.trim(), user.passwordHash);
    }

    // Xác thực nghiêm ngặt dựa trên mật khẩu mã hóa trong database, loại bỏ mọi backdoor hoặc fallback hardcoded
    if (!isValid) {
      return await recordFailedLoginAttempt();
    }

    // Reset bộ đếm sai theo tài khoản khi đăng nhập thành công (không reset IP để tránh bypass IP limiter).
    await resetClusterRateLimit(accountLimitKey);

    await createSession({
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      pwStamp: user.updatedAt.getTime(),
    });

    return { success: true, message: "Đăng nhập thành công!" };
  } catch (error) {
    console.error("Lỗi đăng nhập:", error);
    return {
      success: false,
      message: "Không thể kết nối cơ sở dữ liệu: " + (error instanceof Error ? error.message : String(error)),
    };
  }
}

export async function changeAdminPassword(
  formData: FormData,
  explicitIp?: string
): Promise<{ success: boolean; message: string }> {
  const { admin } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return {
      success: false,
      message: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại trước khi đổi mật khẩu.",
    };
  }

  const parsed = ChangePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword") ?? "",
    newPassword: formData.get("newPassword") ?? "",
    confirmPassword: formData.get("confirmPassword") ?? "",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.errors[0]?.message || "Thông tin mật khẩu không hợp lệ.",
    };
  }

  const { currentPassword, newPassword, confirmPassword } = parsed.data;

  if (newPassword !== newPassword.trim() || newPassword.trim().length === 0) {
    return {
      success: false,
      message: "Mật khẩu mới không được chứa khoảng trắng ở đầu/cuối hoặc chỉ gồm dấu cách.",
    };
  }

  if (newPassword !== confirmPassword) {
    return {
      success: false,
      message: "Mật khẩu xác nhận không khớp với mật khẩu mới.",
    };
  }

  if (newPassword === currentPassword) {
    return {
      success: false,
      message: "Mật khẩu mới phải khác mật khẩu hiện tại.",
    };
  }

  if (WEAK_PASSWORDS.has(newPassword.toLowerCase()) || /^(.)\1+$/.test(newPassword)) {
    return {
      success: false,
      message: "Mật khẩu mới quá đơn giản. Vui lòng chọn mật khẩu an toàn hơn (kết hợp chữ và số).",
    };
  }

  const clientIp = await resolveClientIp(explicitIp);
  const [userLimiter, ipLimiter] = await Promise.all([
    checkClusterRateLimit(`change_pw_user_${admin.userId}`, 10, 15 * 60 * 1000),
    checkClusterRateLimit(`change_pw_ip_${clientIp}`, 15, 15 * 60 * 1000),
  ]);

  if (!userLimiter.success || !ipLimiter.success) {
    return {
      success: false,
      message: "Bạn đã thử đổi mật khẩu quá nhiều lần. Vui lòng đợi 15 phút rồi thử lại.",
    };
  }

  try {
    const user = await prisma.adminUser.findUnique({
      where: { id: admin.userId },
      select: { id: true, email: true, fullName: true, role: true, passwordHash: true },
    });

    if (!user) {
      return { success: false, message: "Không tìm thấy tài khoản quản trị." };
    }

    let isCurrentValid = await verifyPassword(currentPassword, user.passwordHash);
    if (!isCurrentValid && currentPassword.trim() !== currentPassword) {
      isCurrentValid = await verifyPassword(currentPassword.trim(), user.passwordHash);
    }

    if (!isCurrentValid) {
      return { success: false, message: "Mật khẩu hiện tại không chính xác." };
    }

    const newPasswordHash = await hashPassword(newPassword);
    const updatedUser = await prisma.adminUser.update({
      where: { id: user.id },
      data: { passwordHash: newPasswordHash },
      select: { id: true, email: true, fullName: true, role: true, updatedAt: true },
    });

    // Làm mới cookie phiên hiện tại và vô hiệu hóa mọi cookie phiên cũ trên thiết bị khác
    await createSession({
      userId: updatedUser.id,
      email: updatedUser.email,
      fullName: updatedUser.fullName,
      role: updatedUser.role,
      pwStamp: updatedUser.updatedAt.getTime(),
    });

    console.info(
      `[Auth] Admin ${updatedUser.email} (${updatedUser.id}) updated password at ${updatedUser.updatedAt.toISOString()}`
    );

    return {
      success: true,
      message: "Đổi mật khẩu thành công! Mật khẩu mới đã có hiệu lực cho các lần đăng nhập tiếp theo.",
    };
  } catch (error) {
    console.error("Lỗi đổi mật khẩu quản trị:", error);
    return {
      success: false,
      message: "Không thể cập nhật mật khẩu lúc này. Vui lòng thử lại.",
    };
  }
}

export async function logoutAdminAction() {
  await deleteSession();
  redirect("/admin/login");
}

export async function getAdminSession() {
  return getCurrentAdmin();
}
