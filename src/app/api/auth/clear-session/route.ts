import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, LEGACY_COOKIE_NAME } from "@/lib/auth";

export const dynamic = "force-dynamic";

const DEFAULT_SITE_URL = "https://logisticsgtvn.com";
const STATIC_ALLOWED_HOSTS = [
  "logisticsgtvn.com",
  "www.logisticsgtvn.com",
  "160.191.47.130",
  "localhost:3000",
  "127.0.0.1:3000",
];

function resolveSafeBaseUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed;
      }
    } catch {
      // Fallback sang DEFAULT_SITE_URL nếu NEXT_PUBLIC_SITE_URL không hợp lệ
    }
  }
  return new URL(DEFAULT_SITE_URL);
}

/**
 * Xóa cookie phiên quản trị (bao gồm cookie cũ `pwStamp` không còn khớp DB) rồi chuyển hướng 307 về `/admin/login`.
 * - M3: Tránh vòng lặp redirect vô hạn giữa Edge Middleware (chỉ check chữ ký JWT) và Server Components (đối chiếu `pwStamp` DB).
 * - FIX-A1 (M3H-02 / CWE-601): Bỏ tin cậy mù quáng header `x-forwarded-host` và mọi `host` ngoài whitelist. Chỉ chấp nhận `host` thuộc allowlist (`NEXT_PUBLIC_SITE_URL` + host nội bộ/production hợp lệ), nếu không khớp sẽ fallback về `NEXT_PUBLIC_SITE_URL`. Lưu ý cho agent sau: không dùng lại `x-forwarded-host` hay nối thẳng `host` chưa kiểm chứng vào `NextResponse.redirect` để tránh tái phát Open Redirect.
 */
export async function GET(request: NextRequest) {
  const safeBaseUrl = resolveSafeBaseUrl();
  const allowedHosts = new Set<string>([
    safeBaseUrl.host.toLowerCase(),
    ...STATIC_ALLOWED_HOSTS,
  ]);

  const hostHeader = request.headers.get("host")?.split(",")[0]?.trim().toLowerCase();
  const allowedHost = hostHeader && allowedHosts.has(hostHeader) ? hostHeader : null;

  const rawProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  let reqProto: "https" | "http" = "http";
  try {
    if (new URL(request.url).protocol === "https:") {
      reqProto = "https";
    }
  } catch {
    // Giữ mặc định "http" nếu request.url không parse được
  }
  const proto: "https" | "http" =
    rawProto === "https" || rawProto === "http" ? rawProto : reqProto;

  const loginUrl = allowedHost
    ? `${proto}://${allowedHost}/admin/login`
    : new URL("/admin/login", safeBaseUrl).toString();

  const isSecure = new URL(loginUrl).protocol === "https:";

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
