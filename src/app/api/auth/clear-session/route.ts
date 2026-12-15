import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, LEGACY_COOKIE_NAME } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Xóa cookie phiên quản trị (bao gồm cookie cũ `pwStamp` không còn khớp DB) rồi chuyển hướng 307 về `/admin/login`.
 * Tránh vòng lặp redirect vô hạn giữa Edge Middleware (chỉ check chữ ký JWT) và Server Components (đối chiếu `pwStamp` DB).
 */
export async function GET(request: NextRequest) {
  const xfHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const rawHost = xfHost || request.headers.get("host")?.split(",")[0]?.trim();
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "http";
  const isSecure = proto === "https";

  const loginUrl = rawHost
    ? `${proto}://${rawHost}/admin/login`
    : new URL("/admin/login", request.url).toString();

  const response = NextResponse.redirect(loginUrl, 307);
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");

  const expiredCookieOptions = {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };

  response.cookies.set(COOKIE_NAME, "", expiredCookieOptions);
  response.cookies.set(LEGACY_COOKIE_NAME, "", expiredCookieOptions);

  return response;
}
