import { NextRequest, NextResponse } from "next/server";
import { generateCompanyProfilePdfBuffer } from "@/modules/profile/pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const isDownload = searchParams.get("download") === "1";
    const rawLang = searchParams.get("lang")?.toLowerCase();
    const locale: "vi" | "en" | "zh" =
      rawLang === "en" ? "en" : rawLang === "zh" ? "zh" : "vi";

    const xfHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const rawHost = xfHost || request.headers.get("host")?.split(",")[0]?.trim();
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "http";
    const requestOrigin = rawHost ? `${proto}://${rawHost}` : undefined;

    const { buffer } = await generateCompanyProfilePdfBuffer({ requestOrigin, locale });
    const asciiFilename =
      locale === "zh"
        ? "GT-Logistics-Profile-ZH.pdf"
        : locale === "en"
        ? "GT-Logistics-Company-Profile.pdf"
        : "Ho-so-nang-luc-Logistics-GT.pdf";
    const utf8Filename = encodeURIComponent(
      locale === "zh"
        ? "GT物流企业能力手册.pdf"
        : locale === "en"
        ? "GT Logistics Company Profile.pdf"
        : "Hồ sơ năng lực Logistics GT.pdf"
    );
    const disposition = isDownload
      ? `attachment; filename="${asciiFilename}"; filename*=UTF-8''${utf8Filename}`
      : `inline; filename="${asciiFilename}"; filename*=UTF-8''${utf8Filename}`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": disposition,
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
        Pragma: "no-cache",
        Expires: "0",
        "Surrogate-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Lỗi khi xuất PDF Hồ sơ năng lực:", error);
    return NextResponse.json(
      { error: "Không thể tạo file PDF Hồ sơ năng lực." },
      { status: 500 }
    );
  }
}
