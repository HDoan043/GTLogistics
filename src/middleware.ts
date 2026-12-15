import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const FALLBACK_JWT_SECRET = "gt-logistics-enterprise-secure-jwt-token-key-2026";

function getMiddlewareSecretKey(): Uint8Array | null {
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

const COOKIE_NAME = "gt_admin_session";
const LEGACY_COOKIE_NAME = "htc_admin_session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token =
    request.cookies.get(COOKIE_NAME)?.value ||
    request.cookies.get(LEGACY_COOKIE_NAME)?.value;

  // Xác thực token JWT
  let isAuthenticated = false;
  const secretKey = getMiddlewareSecretKey();
  if (token && secretKey) {
    try {
      await jwtVerify(token, secretKey);
      isAuthenticated = true;
    } catch {
      isAuthenticated = false;
    }
  }

  // 1. Nếu cố truy cập các trang quản trị `/admin/*` (ngoại trừ `/admin/login`) mà chưa đăng nhập
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!isAuthenticated) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 2. KHÔNG tự redirect `/admin/login` -> `/admin/dashboard` tại Edge Middleware:
  // Edge không truy vấn được Prisma để kiểm tra `pwStamp`. Nếu cookie cũ có chữ ký hợp lệ nhưng `pwStamp`
  // đã vô hiệu sau khi đổi mật khẩu, redirect tại đây sẽ lặp vô hạn với Server Component (M3-07/M4-01).
  // Việc chuyển hướng khi đã đăng nhập thực sự được kiểm tra bằng `getCurrentAdmin()` trong `src/app/admin/login/page.tsx`.

  // 3. Đính kèm Security Headers cho toàn bộ phản hồi HTTP
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: blob:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'self';"
  );

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/")) {
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  }

  const proto = request.headers.get("x-forwarded-proto");
  if (proto === "https") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images|uploads).*)",
  ],
};
