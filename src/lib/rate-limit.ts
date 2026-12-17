import { prisma } from "@/lib/db";

interface RateLimitStore {
  count: number;
  resetTime: number;
}

const memoryStore = new Map<string, RateLimitStore>();

// Dọn dẹp các IP đã hết hạn định kỳ mỗi 5 phút để tránh rò rỉ bộ nhớ
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of memoryStore.entries()) {
      if (now > value.resetTime) {
        memoryStore.delete(key);
      }
    }
  }, 5 * 60 * 1000);
}

/**
 * Kiểm tra giới hạn số lượt request của 1 IP / identifier trong bộ nhớ cục bộ (In-Memory).
 * Thích hợp cho các trường hợp kiểm tra siêu tốc với chi phí 0ms.
 */
export function checkRateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60 * 1000
): { success: boolean; remaining: number; reset: number } {
  const now = Date.now();
  const record = memoryStore.get(identifier);

  if (!record || now > record.resetTime) {
    memoryStore.set(identifier, {
      count: 1,
      resetTime: now + windowMs,
    });
    return { success: true, remaining: limit - 1, reset: now + windowMs };
  }

  if (record.count >= limit) {
    return { success: false, remaining: 0, reset: record.resetTime };
  }

  record.count += 1;
  return { success: true, remaining: limit - record.count, reset: record.resetTime };
}

/**
 * Kiểm tra trạng thái giới hạn tần suất (READ-ONLY, KHÔNG tăng bộ đếm).
 * Dùng cho bước kiểm tra khóa trước khi xác thực mật khẩu để các lần đăng nhập đúng không tự tăng bộ đếm brute-force (M3-01).
 */
export async function isClusterRateLimited(
  identifier: string,
  limit: number = 5
): Promise<{ limited: boolean; reset: number }> {
  const now = new Date();
  try {
    const record = await prisma.rateLimitRecord.findUnique({
      where: { key: identifier },
    });
    if (record && record.expiresAt > now && record.count >= limit) {
      return { limited: true, reset: record.expiresAt.getTime() };
    }
    return { limited: false, reset: record?.expiresAt.getTime() ?? now.getTime() };
  } catch (err) {
    console.error("Lỗi đọc trạng thái DB Rate Limit (fallback in-memory):", err);
    const local = memoryStore.get(identifier);
    if (local && Date.now() <= local.resetTime && local.count >= limit) {
      return { limited: true, reset: local.resetTime };
    }
    return { limited: false, reset: now.getTime() };
  }
}

/**
 * Xóa bộ đếm giới hạn tần suất trên cả bộ nhớ worker và PostgreSQL (ví dụ sau khi đăng nhập thành công).
 */
export async function resetClusterRateLimit(identifier: string): Promise<void> {
  memoryStore.delete(identifier);
  try {
    await prisma.rateLimitRecord.deleteMany({
      where: { key: identifier },
    });
  } catch (err) {
    console.error("Lỗi xóa DB Rate Limit:", err);
  }
}

const CLUSTER_PRUNE_INTERVAL_MS = 5 * 60 * 1000;
let lastClusterPruneAt = 0;

/**
 * FIX-A2 (M4H-04): Dọn toàn cục các bản ghi RateLimitRecord quá hạn (`expiresAt < now`) định kỳ tối đa mỗi 5 phút/worker
 * để tránh tích tụ row rác trong PostgreSQL từ các key IP/SĐT không lặp lại. Bọc try/catch riêng để không làm gián đoạn luồng rate limit;
 * agent sau giữ nguyên throttle và try/catch này để tránh tăng tải DB hoặc lỗi dây chuyền.
 */
async function maybePruneExpiredClusterRecords(now: Date): Promise<void> {
  const nowMs = now.getTime();
  if (nowMs - lastClusterPruneAt < CLUSTER_PRUNE_INTERVAL_MS) {
    return;
  }
  lastClusterPruneAt = nowMs;
  try {
    await prisma.rateLimitRecord.deleteMany({
      where: { expiresAt: { lt: now } },
    });
  } catch (err) {
    console.error("Lỗi dọn các bản ghi DB Rate Limit quá hạn:", err);
  }
}

/**
 * Kiểm soát tần suất truy cập hợp nhất cho toàn bộ hệ thống cluster (PM2 Cluster Mode).
 * Ưu tiên đọc/ghi trực tiếp PostgreSQL làm nguồn chân lý chung giữa các worker để tránh lệch trạng thái in-memory (M3-01),
 * kết hợp tự dọn các bản ghi quá hạn theo chu kỳ (M4H-04) và chỉ fallback sang bộ nhớ cục bộ khi DB gặp sự cố.
 */
export async function checkClusterRateLimit(
  identifier: string,
  limit: number = 5,
  windowMs: number = 2 * 60 * 1000
): Promise<{ success: boolean; remaining: number; reset: number }> {
  try {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + windowMs);

    await maybePruneExpiredClusterRecords(now);

    const record = await prisma.rateLimitRecord.findUnique({
      where: { key: identifier },
    });

    if (!record || record.expiresAt <= now) {
      await prisma.rateLimitRecord.upsert({
        where: { key: identifier },
        update: { count: 1, expiresAt },
        create: { key: identifier, count: 1, expiresAt },
      });
      return { success: true, remaining: limit - 1, reset: expiresAt.getTime() };
    }

    if (record.count >= limit) {
      return { success: false, remaining: 0, reset: record.expiresAt.getTime() };
    }

    const updated = await prisma.rateLimitRecord.update({
      where: { key: identifier },
      data: { count: { increment: 1 } },
    });

    return {
      success: updated.count <= limit,
      remaining: Math.max(0, limit - updated.count),
      reset: record.expiresAt.getTime(),
    };
  } catch (err) {
    console.error("Lỗi đồng bộ DB Rate Limit (sử dụng fallback in-memory):", err);
    return checkRateLimit(identifier, limit, windowMs);
  }
}
