import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright";
import { loadBrochureData, type BrochureData } from "./data";
import { renderCompanyProfileHtml } from "./template";

const PDF_CACHE_TTL_MS = 30 * 60 * 1000;
const PDF_CACHE_MAX_ENTRIES = 12;
// Shared cross-worker disk cache inside .next/cache/profile-pdf avoids /tmp noexec issues
// and prevents 2 PM2 cluster workers from each doing redundant cold Chromium renders (M2-02).
const PDF_DISK_CACHE_DIR = path.join(process.cwd(), ".next", "cache", "profile-pdf");

let renderQueueTail: Promise<void> = Promise.resolve();

type PdfCacheEntry = { buffer: Buffer; brokenImages: number; expiresAt: number };
const globalPdfScope = globalThis as typeof globalThis & {
  __gtProfilePdfCache?: Map<string, PdfCacheEntry>;
};
const pdfCache =
  globalPdfScope.__gtProfilePdfCache ??
  (globalPdfScope.__gtProfilePdfCache = new Map<string, PdfCacheEntry>());
const inFlightRenders = new Map<string, Promise<{ buffer: Buffer; brokenImages: number }>>();
const inFlightBrochures = new Map<
  string,
  Promise<{ buffer: Buffer; data: BrochureData; brokenImages: number }>
>();

function setMemoryPdfCache(
  cacheKey: string,
  rendered: { buffer: Buffer; brokenImages: number }
) {
  if (PDF_CACHE_MAX_ENTRIES <= 0 || PDF_CACHE_TTL_MS <= 0) return;
  if (pdfCache.size >= PDF_CACHE_MAX_ENTRIES) {
    const oldestKey = pdfCache.keys().next().value;
    if (oldestKey) pdfCache.delete(oldestKey);
  }
  pdfCache.set(cacheKey, {
    buffer: rendered.buffer,
    brokenImages: rendered.brokenImages,
    expiresAt: Date.now() + PDF_CACHE_TTL_MS,
  });
}

async function readDiskPdfCache(cacheKey: string): Promise<Buffer | null> {
  const filePath = path.join(PDF_DISK_CACHE_DIR, `${cacheKey}.pdf`);
  try {
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile() || stat.size < 100) return null;
    const buffer = await fs.promises.readFile(filePath);
    if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") return null;
    return buffer;
  } catch {
    // Cache miss or transient read error: fall back cleanly to Chromium render
    return null;
  }
}

async function writeDiskPdfCache(cacheKey: string, buffer: Buffer): Promise<void> {
  const finalPath = path.join(PDF_DISK_CACHE_DIR, `${cacheKey}.pdf`);
  const tempPath = path.join(
    PDF_DISK_CACHE_DIR,
    `.tmp-${cacheKey}-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}.pdf`
  );
  try {
    await fs.promises.mkdir(PDF_DISK_CACHE_DIR, { recursive: true });
    // Atomic write (temp -> rename) prevents another PM2 worker from reading a partial PDF
    await fs.promises.writeFile(tempPath, buffer);
    await fs.promises.rename(tempPath, finalPath);

    // Prune oldest .pdf cache entries above PDF_CACHE_MAX_ENTRIES to keep disk usage bounded
    const entries = await fs.promises.readdir(PDF_DISK_CACHE_DIR, { withFileTypes: true });
    const pdfFiles = await Promise.all(
      entries
        .filter((e) => e.isFile() && e.name.endsWith(".pdf") && !e.name.startsWith(".tmp-"))
        .map(async (e) => {
          const full = path.join(PDF_DISK_CACHE_DIR, e.name);
          try {
            const st = await fs.promises.stat(full);
            return { name: e.name, full, mtimeMs: st.mtimeMs };
          } catch {
            return null;
          }
        })
    );
    const validFiles = pdfFiles
      .filter((item): item is { name: string; full: string; mtimeMs: number } => item !== null)
      .sort((a, b) => b.mtimeMs - a.mtimeMs);

    if (validFiles.length > PDF_CACHE_MAX_ENTRIES) {
      const toDelete = validFiles.slice(PDF_CACHE_MAX_ENTRIES);
      await Promise.all(
        toDelete
          .filter((item) => item.name !== `${cacheKey}.pdf`)
          .map((item) => fs.promises.unlink(item.full).catch(() => {}))
      );
    }
  } catch {
    await fs.promises.unlink(tempPath).catch(() => {});
  }
}

export function clearProfilePdfCache() {
  pdfCache.clear();
  inFlightBrochures.clear();
  inFlightRenders.clear();
  try {
    if (fs.existsSync(PDF_DISK_CACHE_DIR)) {
      for (const entry of fs.readdirSync(PDF_DISK_CACHE_DIR, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.endsWith(".pdf")) {
          try {
            fs.unlinkSync(path.join(PDF_DISK_CACHE_DIR, entry.name));
          } catch {
            // Ignore concurrent unlink races across PM2 workers
          }
        }
      }
    }
  } catch {
    // Ignore disk cache cleanup errors
  }
}

export const DEFAULT_OUTPUT_PREVIEW_PATH = path.resolve(
  process.cwd(),
  "description",
  "company_profile_preview.pdf"
);

function findCachedPlaywrightChromium(): string | undefined {
  const candidates = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    path.join(os.homedir(), "AppData", "Local", "ms-playwright"),
    path.join(os.homedir(), ".cache", "ms-playwright"),
    "/root/.cache/ms-playwright",
  ].filter((d): d is string => Boolean(d && fs.existsSync(d)));

  for (const baseDir of candidates) {
    try {
      const entries = fs
        .readdirSync(baseDir, { withFileTypes: true })
        .filter(
          (e) =>
            e.isDirectory() &&
            (e.name.startsWith("chromium-") || e.name.startsWith("chromium_headless_shell-"))
        )
        .map((e) => e.name)
        .sort()
        .reverse();

      for (const folder of entries) {
        const winExe = path.join(baseDir, folder, "chrome-win", "chrome.exe");
        const win64Exe = path.join(baseDir, folder, "chrome-win64", "chrome.exe");
        const linuxExe = path.join(baseDir, folder, "chrome-linux", "chrome");
        const linux64Exe = path.join(baseDir, folder, "chrome-linux64", "chrome");
        const shellExe = path.join(baseDir, folder, "chrome-headless-shell-linux64", "chrome-headless-shell");
        for (const exe of [win64Exe, winExe, linux64Exe, linuxExe, shellExe]) {
          if (fs.existsSync(exe)) return exe;
        }
      }
    } catch {
      // Ignore unreadable browser cache directories
    }
  }
  return undefined;
}

async function launchChromiumBrowser(): Promise<Browser> {
  const launchArgs = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--font-render-hinting=none",
  ];

  const envExecutable = process.env.PLAYWRIGHT_EXECUTABLE_PATH;
  if (envExecutable && fs.existsSync(envExecutable)) {
    return chromium.launch({ headless: true, executablePath: envExecutable, args: launchArgs });
  }

  try {
    const defaultExe = chromium.executablePath();
    if (defaultExe && fs.existsSync(defaultExe)) {
      return chromium.launch({ headless: true, executablePath: defaultExe, args: launchArgs });
    }
  } catch {
    // Default Playwright executable not installed; continue to fallbacks
  }

  const cachedExe = findCachedPlaywrightChromium();
  if (cachedExe) {
    return chromium.launch({ headless: true, executablePath: cachedExe, args: launchArgs });
  }

  for (const channel of ["chrome", "msedge"] as const) {
    try {
      return await chromium.launch({ headless: true, channel, args: launchArgs });
    } catch {
      // Try next system browser channel
    }
  }

  throw new Error(
    "Không tìm thấy trình duyệt Chromium/Chrome/Edge khả dụng để xuất PDF. Hãy chạy `npx playwright install chromium`."
  );
}

async function withRenderMutex<T>(fn: () => Promise<T>): Promise<T> {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const waitPrev = renderQueueTail;
  renderQueueTail = waitPrev.then(() => gate, () => gate);
  await waitPrev;
  try {
    return await fn();
  } finally {
    release();
  }
}

async function renderHtmlToPdfBuffer(html: string): Promise<{
  buffer: Buffer;
  brokenImages: number;
}> {
  return withRenderMutex(async () => {
    let browser: Browser | null = null;
    let context: BrowserContext | null = null;
    let page: Page | null = null;

    try {
      browser = await launchChromiumBrowser();
      context = await browser.newContext({
        viewport: { width: 794, height: 1123 },
        deviceScaleFactor: 1,
      });
      page = await context.newPage();

      // Use domcontentloaded bounded by 30s; if external CSS delays, fallback via commit check
      await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.emulateMedia({ media: "print" });

      // Wait boundedly for fonts + all embedded images without stalling on unreachable URLs
      const imageStats = await page.evaluate(async () => {
        await Promise.race([
          document.fonts.ready,
          new Promise<void>((resolve) => setTimeout(resolve, 1200)),
        ]);
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) => {
            if (img.complete) return Promise.resolve();
            return Promise.race([
              new Promise<void>((resolve) => {
                img.addEventListener("load", () => resolve(), { once: true });
                img.addEventListener("error", () => resolve(), { once: true });
              }),
              new Promise<void>((resolve) => setTimeout(resolve, 2500)),
            ]);
          })
        );
        const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).length;
        return { total: imgs.length, broken };
      });

      if (imageStats.broken > 0) {
        throw new Error(
          `Phát hiện ${imageStats.broken}/${imageStats.total} ảnh chưa tải hợp lệ trước khi xuất PDF.`
        );
      }

      const pdfUint8 = await Promise.race([
        page.pdf({
          format: "A4",
          printBackground: true,
          preferCSSPageSize: true,
          margin: {
            top: "0mm",
            right: "0mm",
            bottom: "0mm",
            left: "0mm",
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("PDF rendering exceeded 120s timeout.")), 120000)
        ),
      ]);

      return {
        buffer: Buffer.from(pdfUint8),
        brokenImages: imageStats.broken,
      };
    } finally {
      await Promise.race([
        page?.close().catch(() => {}),
        new Promise<void>((r) => setTimeout(r, 2000)),
      ]);
      await Promise.race([
        context?.close().catch(() => {}),
        new Promise<void>((r) => setTimeout(r, 2000)),
      ]);
      if (browser) {
        const b = browser;
        await Promise.race([
          b.close().catch(() => {}),
          new Promise<void>((r) => setTimeout(r, 3000)),
        ]);
      }
    }
  });
}

export async function generateCompanyProfilePdfBuffer(options?: {
  outputPath?: string;
  requestOrigin?: string;
  locale?: "vi" | "en" | "zh";
}): Promise<{
  buffer: Buffer;
  data: BrochureData;
  brokenImages: number;
}> {
  const locale = options?.locale === "en" || options?.locale === "zh" ? options.locale : "vi";
  const originKey = `${options?.requestOrigin || "default"}:${locale}`;
  let resultPromise = inFlightBrochures.get(originKey);

  if (!resultPromise) {
    resultPromise = (async () => {
      const data = await loadBrochureData({ requestOrigin: options?.requestOrigin, locale });
      const html = renderCompanyProfileHtml(data);
      // Key by sha256(locale + "::" + html) so any HTML/content/URL change invalidates cache immediately
      const cacheKey = crypto
        .createHash("sha256")
        .update(`${locale}::${html}`)
        .digest("hex");

      const now = Date.now();
      const cached = pdfCache.get(cacheKey);
      let result: { buffer: Buffer; brokenImages: number };

      if (cached && cached.expiresAt > now) {
        result = { buffer: cached.buffer, brokenImages: cached.brokenImages };
      } else {
        if (cached) {
          pdfCache.delete(cacheKey);
        }
        let pending = inFlightRenders.get(cacheKey);
        if (!pending) {
          pending = (async () => {
            const diskBuffer = await readDiskPdfCache(cacheKey);
            if (diskBuffer) {
              const hit = { buffer: diskBuffer, brokenImages: 0 };
              setMemoryPdfCache(cacheKey, hit);
              return hit;
            }
            const rendered = await renderHtmlToPdfBuffer(html);
            setMemoryPdfCache(cacheKey, rendered);
            await writeDiskPdfCache(cacheKey, rendered.buffer);
            return rendered;
          })().finally(() => {
            inFlightRenders.delete(cacheKey);
          });
          inFlightRenders.set(cacheKey, pending);
        }
        result = await pending;
      }

      return { buffer: result.buffer, data, brokenImages: result.brokenImages };
    })().finally(() => {
      inFlightBrochures.delete(originKey);
    });
    inFlightBrochures.set(originKey, resultPromise);
  }

  const out = await resultPromise;
  if (options?.outputPath) {
    const target = path.resolve(options.outputPath);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, out.buffer);
  }

  return out;
}
