import fs from "fs";
import path from "path";

// Hạn mức dung lượng tối đa dành cho ảnh và file tải lên trên máy chủ: 5 GB (5.120 MB)
export const MAX_STORAGE_BYTES = 5 * 1024 * 1024 * 1024; // 5 GB
// Ngưỡng cảnh báo màu vàng: 80% (4 GB)
export const WARN_THRESHOLD_PERCENT = 80;
// Ngưỡng nghiêm trọng màu đỏ: 95% (4.75 GB)
export const CRITICAL_THRESHOLD_PERCENT = 95;

export interface StorageStats {
  usedBytes: number;
  maxBytes: number;
  usedFormatted: string;
  maxFormatted: string;
  percent: number;
  fileCount: number;
  isNearLimit: boolean;
  isFull: boolean;
}

export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

/**
 * Tính toán dung lượng thực tế đang lưu trữ trong thư mục public/uploads
 */
export async function getStorageStats(): Promise<StorageStats> {
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  let usedBytes = 0;
  let fileCount = 0;

  if (fs.existsSync(uploadsDir)) {
    try {
      const files = await fs.promises.readdir(uploadsDir);
      for (const f of files) {
        if (f === ".gitkeep") continue;
        const filePath = path.join(uploadsDir, f);
        try {
          const stat = await fs.promises.stat(filePath);
          if (stat.isFile()) {
            usedBytes += stat.size;
            fileCount++;
          }
        } catch {
          // Bỏ qua nếu file bị lock hoặc đang thao tác
        }
      }
    } catch (err) {
      console.error("Lỗi đọc thư mục uploads:", err);
    }
  }

  const percent = Math.min(100, Math.round((usedBytes / MAX_STORAGE_BYTES) * 100));

  return {
    usedBytes,
    maxBytes: MAX_STORAGE_BYTES,
    usedFormatted: formatBytes(usedBytes),
    maxFormatted: formatBytes(MAX_STORAGE_BYTES),
    percent,
    fileCount,
    isNearLimit: percent >= WARN_THRESHOLD_PERCENT,
    isFull: percent >= CRITICAL_THRESHOLD_PERCENT,
  };
}

/**
 * Xóa an toàn một file ảnh trong public/uploads, chống tấn công Path Traversal (CWE-22)
 */
export async function deleteUploadedFile(filenameOrUrl: string): Promise<{ success: boolean; message: string }> {
  try {
    const rawStr = String(filenameOrUrl || "").trim();
    if (!rawStr || rawStr.includes("..") || rawStr.includes("\\") || rawStr.includes("\0")) {
      return { success: false, message: "Truy cập đường dẫn bị từ chối (Security Violation)." };
    }

    let safeName = rawStr;
    if (safeName.startsWith("/")) {
      if (!safeName.startsWith("/uploads/")) {
        return { success: false, message: "Chỉ được phép xóa tệp thuộc thư mục /uploads/." };
      }
      safeName = safeName.slice("/uploads/".length);
    }

    if (!safeName || safeName.includes("/") || safeName.startsWith(".")) {
      return { success: false, message: "Tên file không hợp lệ hoặc không được phép xóa." };
    }

    const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
    const targetPath = path.resolve(uploadsDir, safeName);

    // Xác minh đường dẫn tuyệt đối bắt buộc nằm bên trong thư mục uploads (kèm path.sep)
    if (!targetPath.startsWith(uploadsDir + path.sep)) {
      return { success: false, message: "Truy cập đường dẫn bị từ chối (Security Violation)." };
    }

    if (!fs.existsSync(targetPath)) {
      return { success: false, message: "File không tồn tại trên hệ thống máy chủ." };
    }

    const lstat = await fs.promises.lstat(targetPath);
    if (lstat.isSymbolicLink() || !lstat.isFile()) {
      return { success: false, message: "Truy cập đường dẫn bị từ chối (Security Violation)." };
    }

    const [realUploadsDir, realTarget] = await Promise.all([
      fs.promises.realpath(uploadsDir),
      fs.promises.realpath(targetPath),
    ]);
    if (!realTarget.startsWith(realUploadsDir + path.sep)) {
      return { success: false, message: "Truy cập đường dẫn bị từ chối (Security Violation)." };
    }

    await fs.promises.unlink(realTarget);
    return { success: true, message: `Đã xóa file ${safeName} thành công và giải phóng dung lượng.` };
  } catch (error) {
    console.error("Lỗi xóa file ảnh:", error);
    return {
      success: false,
      message: "Không thể xóa file: " + (error instanceof Error ? error.message : String(error)),
    };
  }
}
