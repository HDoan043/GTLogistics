import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const MIME_MAP: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

interface ResolvedUpload {
  status: 200 | 403 | 404;
  filePath?: string;
  size?: number;
  headers?: Record<string, string>;
}

async function resolveUploadFile(pathSegments: string[] | undefined): Promise<ResolvedUpload> {
  if (!pathSegments || pathSegments.length === 0) {
    return { status: 404 };
  }

  for (const seg of pathSegments) {
    if (!seg || seg === "." || seg === ".." || seg.includes("..") || seg.includes("\\") || seg.includes("\0")) {
      return { status: 403 };
    }
    if (seg.startsWith(".")) {
      return { status: 403 };
    }
  }

  if (pathSegments.length !== 1) {
    return { status: 404 };
  }

  const safeFilename = pathSegments[0];
  const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
  const filePath = path.resolve(uploadsDir, safeFilename);

  if (!filePath.startsWith(uploadsDir + path.sep)) {
    return { status: 403 };
  }

  if (!fs.existsSync(filePath)) {
    return { status: 404 };
  }

  const lstat = await fs.promises.lstat(filePath);
  if (lstat.isSymbolicLink() || !lstat.isFile()) {
    return { status: 403 };
  }
  const [realUploadsDir, realFilePath] = await Promise.all([
    fs.promises.realpath(uploadsDir),
    fs.promises.realpath(filePath),
  ]);
  if (!realFilePath.startsWith(realUploadsDir + path.sep)) {
    return { status: 403 };
  }

  const stat = lstat;

  const ext = path.extname(safeFilename).toLowerCase();
  const contentType = MIME_MAP[ext] || "application/octet-stream";

  const headers: Record<string, string> = {
    "Content-Type": contentType,
    "Content-Length": stat.size.toString(),
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  if (ext === ".svg") {
    headers["Content-Security-Policy"] = "default-src 'none'; style-src 'unsafe-inline'";
  }

  return { status: 200, filePath, size: stat.size, headers };
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: pathSegments } = await params;
    const resolved = await resolveUploadFile(pathSegments);
    if (resolved.status !== 200 || !resolved.filePath) {
      return new NextResponse(resolved.status === 403 ? "Access Denied" : "File Not Found", {
        status: resolved.status,
      });
    }
    const fileBuffer = await fs.promises.readFile(resolved.filePath);
    return new NextResponse(fileBuffer, { status: 200, headers: resolved.headers });
  } catch (error) {
    console.error("Lỗi đọc file uploads:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function HEAD(
  _req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: pathSegments } = await params;
    const resolved = await resolveUploadFile(pathSegments);
    if (resolved.status !== 200) {
      return new NextResponse(null, { status: resolved.status });
    }
    return new NextResponse(null, { status: 200, headers: resolved.headers });
  } catch {
    return new NextResponse(null, { status: 500 });
  }
}
