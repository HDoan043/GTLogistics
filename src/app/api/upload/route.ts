import { NextRequest, NextResponse } from "next/server";
import { requireAdminRole } from "@/lib/auth";
import { isDangerousSvg } from "@/lib/security";
import { getStorageStats, deleteUploadedFile } from "@/lib/storage";
import fs from "fs";
import path from "path";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, no-cache, must-revalidate" };
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

/**
 * Kiểm tra magic bytes nhị phân để đảm bảo file ảnh đúng định dạng thực tế, không giả mạo phần mở rộng.
 */
function hasValidImageMagicBytes(ext: string, buf: Buffer): boolean {
  if (ext === ".png") {
    return (
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === ".gif") {
    const head = buf.subarray(0, 6).toString("ascii");
    return head === "GIF87a" || head === "GIF89a";
  }
  if (ext === ".webp") {
    return (
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

// GET: Lấy danh sách ảnh trong public/uploads và thư viện ảnh có sẵn kèm thông tin dung lượng
export async function GET() {
  const { admin, errorStatus } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return NextResponse.json(
      { error: errorStatus === 403 ? "Forbidden" : "Unauthorized" },
      { status: errorStatus || 401, headers: NO_STORE_HEADERS }
    );
  }

  const results: { url: string; name: string; size?: number; createdAt?: string; folder: string }[] = [];
  const IMAGE_EXT = /\.(jpe?g|png|webp|gif|svg)$/i;

  const scanFolder = (
    subParts: string[],
    urlPrefix: string,
    folderLabel: string,
    recursive = false
  ) => {
    const targetDir = path.join(process.cwd(), "public", ...subParts);
    if (!fs.existsSync(targetDir)) return;

    const walk = (dir: string, relUrl: string) => {
      let entries: fs.Dirent[] = [];
      try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".") || entry.name === ".gitkeep") continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (recursive && entry.name !== "thumbs") {
            walk(fullPath, `${relUrl}/${entry.name}`);
          }
          continue;
        }
        if (!entry.isFile() || !IMAGE_EXT.test(entry.name)) continue;
        try {
          const stat = fs.statSync(fullPath);
          results.push({
            url: `${relUrl}/${entry.name}`,
            name: entry.name,
            size: stat.size,
            createdAt: stat.mtime.toISOString(),
            folder: folderLabel,
          });
        } catch {
          results.push({ url: `${relUrl}/${entry.name}`, name: entry.name, folder: folderLabel });
        }
      }
    };

    walk(targetDir, urlPrefix);
  };

  scanFolder(["uploads"], "/uploads", "uploads");
  scanFolder(["images", "hero"], "/images/hero", "hero");
  scanFolder(["images", "about"], "/images/about", "about");
  scanFolder(["images", "services"], "/images/services", "services");
  scanFolder(["images", "vietphuc"], "/images/vietphuc", "vietphuc");
  scanFolder(["images", "partners"], "/images/partners", "partners");
  scanFolder(["images"], "/images", "branding", false);

  results.sort((a, b) => {
    if (a.folder === "uploads" && b.folder !== "uploads") return -1;
    if (a.folder !== "uploads" && b.folder === "uploads") return 1;
    return a.name.localeCompare(b.name);
  });

  const storage = await getStorageStats();

  return NextResponse.json(
    { success: true, images: results, storage },
    { headers: NO_STORE_HEADERS }
  );
}

// POST: Tải ảnh mới lên public/uploads (kiểm tra magic bytes, SVG XSS và hạn mức 5GB)
export async function POST(req: NextRequest) {
  const { admin, errorStatus } = await requireAdminRole(["ADMIN", "EDITOR"]);
  if (!admin) {
    return NextResponse.json(
      { error: errorStatus === 403 ? "Forbidden" : "Unauthorized" },
      { status: errorStatus || 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredBytes = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(declaredBytes) && declaredBytes > MAX_UPLOAD_BYTES + 1024 * 1024) {
        return NextResponse.json(
          { error: "Dung lượng ảnh không hợp lệ (tối đa 15MB/file)." },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
    }

    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return NextResponse.json(
        { error: "Dữ liệu tệp tải lên không hợp lệ hoặc vượt quá giới hạn 15MB." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Không tìm thấy file tải lên." }, { status: 400, headers: NO_STORE_HEADERS });
    }

    const currentStorage = await getStorageStats();
    if (currentStorage.usedBytes + file.size > currentStorage.maxBytes) {
      return NextResponse.json(
        {
          error: `Dung lượng máy chủ sắp vượt trần cho phép (${currentStorage.usedFormatted} / ${currentStorage.maxFormatted}). Vui lòng xóa bớt ảnh cũ trong Kho Lưu Trữ để giải phóng bộ nhớ trước khi tải tiếp.`,
          storage: currentStorage,
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const validExtensions = [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"];
    const ext = path.extname(file.name).toLowerCase();
    if (!validExtensions.includes(ext)) {
      return NextResponse.json(
        { error: "Định dạng file không hỗ trợ. Vui lòng chọn ảnh PNG, JPG, JPEG, WEBP, GIF hoặc SVG." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Dung lượng ảnh không hợp lệ (tối đa 15MB/file)." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (ext === ".svg") {
      const svgText = buffer.toString("utf8");
      if (isDangerousSvg(svgText)) {
        return NextResponse.json(
          {
            error:
              "Tệp SVG chứa thẻ hoặc thuộc tính không an toàn (XSS Protection). Vui lòng sử dụng tệp SVG đồ họa thuần túy hoặc chuyển đổi sang PNG/WebP.",
          },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
    } else if (!hasValidImageMagicBytes(ext, buffer)) {
      return NextResponse.json(
        { error: "Nội dung tệp không khớp với định dạng ảnh khai báo (Invalid Magic Bytes)." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const baseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40);
    const fileName = `${Date.now()}-${baseName || "image"}${ext}`;
    const filePath = path.join(uploadsDir, fileName);

    await fs.promises.writeFile(filePath, buffer);

    const publicUrl = `/uploads/${fileName}`;
    const updatedStorage = await getStorageStats();

    return NextResponse.json(
      {
        success: true,
        url: publicUrl,
        filename: fileName,
        message: "Tải ảnh lên thành công!",
        storage: updatedStorage,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Lỗi upload ảnh:", error);
    return NextResponse.json(
      { error: "Lỗi hệ thống khi lưu ảnh." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

// DELETE: Chỉ Quản trị viên (ADMIN) được xóa ảnh khỏi máy chủ để giải phóng dung lượng đĩa
export async function DELETE(req: NextRequest) {
  const { admin, errorStatus } = await requireAdminRole(["ADMIN"]);
  if (!admin) {
    return NextResponse.json(
      { error: errorStatus === 403 ? "Forbidden" : "Unauthorized" },
      { status: errorStatus || 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const target = body.url || body.filename;

    if (!target) {
      return NextResponse.json({ error: "Thiếu thông tin file cần xóa." }, { status: 400, headers: NO_STORE_HEADERS });
    }

    if (String(target).includes("/images/vietphuc/")) {
      return NextResponse.json(
        { error: "Không thể xóa ảnh hệ thống mặc định của dự án." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const result = await deleteUploadedFile(target);
    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400, headers: NO_STORE_HEADERS });
    }

    const updatedStorage = await getStorageStats();
    return NextResponse.json(
      {
        success: true,
        message: result.message,
        storage: updatedStorage,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Lỗi xóa file:", error);
    return NextResponse.json(
      { error: "Lỗi hệ thống khi xóa file." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
