import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { prisma } from "@/lib/db";

export const FALLBACK_JWT_SECRET = "gt-logistics-enterprise-secure-jwt-token-key-2026";

export const COOKIE_NAME = "gt_admin_session";
export const LEGACY_COOKIE_NAME = "htc_admin_session";

export type AdminRole = "ADMIN" | "EDITOR";

export interface AdminSession {
  userId: string;
  email: string;
  fullName: string;
  role: string;
  pwStamp?: number;
  iat?: number;
}

/**
 * Trả về khóa bí mật ký/xác thực JWT.
 * Trong môi trường production runtime, bắt buộc phải cấu hình JWT_SECRET (không chấp nhận fallback cứng).
 */
export function getJwtSecretKey(): Uint8Array | null {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret) {
    return new TextEncoder().encode(envSecret);
  }
  const isProdRuntime =
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PHASE !== "phase-production-build";
  if (isProdRuntime) {
    return null;
  }
  return new TextEncoder().encode(FALLBACK_JWT_SECRET);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(session: AdminSession): Promise<string> {
  const secretKey = getJwtSecretKey();
  if (!secretKey) {
    throw new Error("JWT_SECRET environment variable is required in production.");
  }

  const token = await new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey);

  let isSecure = false;
  try {
    const headerList = await headers();
    const proto = headerList.get("x-forwarded-proto");
    // Chỉ bật secure flag khi kết nối thực tế là HTTPS.
    // Nếu truy cập qua HTTP (ví dụ http://160.191.46.105), cờ secure phải là false để trình duyệt không loại bỏ cookie.
    isSecure = proto === "https";
  } catch {
    isSecure = false;
  }

  const cookieStore = await cookies();
  const cookieOptions = {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 ngày
  };

  cookieStore.set(COOKIE_NAME, token, cookieOptions);
  cookieStore.set(LEGACY_COOKIE_NAME, token, cookieOptions);

  return token;
}

export async function verifySession(token: string): Promise<AdminSession | null> {
  const secretKey = getJwtSecretKey();
  if (!secretKey) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload as unknown as AdminSession;
  } catch (err) {
    console.error("Lỗi xác thực JWT Session:", err);
    return null;
  }
}

export async function getCurrentAdmin(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value || cookieStore.get(LEGACY_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = await verifySession(token);
  if (!session?.userId) return null;

  try {
    const user = await prisma.adminUser.findUnique({
      where: { id: session.userId },
      select: { id: true, email: true, fullName: true, role: true, updatedAt: true },
    });
    if (!user) return null;

    // Vô hiệu hóa các token cũ ngay lập tức khi mật khẩu vừa bị thay đổi
    const currentStamp = user.updatedAt.getTime();
    if (session.pwStamp !== undefined) {
      if (session.pwStamp !== currentStamp) {
        return null;
      }
    } else if (typeof session.iat === "number" && session.iat * 1000 < currentStamp) {
      return null;
    }

    return {
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    };
  } catch (err) {
    console.error("Lỗi đối chiếu phiên quản trị với DB:", err);
    return null;
  }
}

/**
 * Kiểm tra xác thực và phân quyền RBAC thống nhất cho API routes và Server Actions.
 */
export async function requireAdminRole(
  allowedRoles: readonly AdminRole[] = ["ADMIN", "EDITOR"]
): Promise<{ admin: AdminSession | null; errorStatus: 401 | 403 | null }> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { admin: null, errorStatus: 401 };
  }
  if (!allowedRoles.includes(admin.role as AdminRole)) {
    return { admin: null, errorStatus: 403 };
  }
  return { admin, errorStatus: null };
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  cookieStore.delete(LEGACY_COOKIE_NAME);
}
