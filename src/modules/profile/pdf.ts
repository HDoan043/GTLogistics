import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright";
import { loadBrochureData, type BrochureData } from "./data";
import { renderCompanyProfileHtml } from "./template";

const MAX_CONCURRENT_PAGES = 2;
const PDF_CACHE_TTL_MS = 60_000;
const PDF_CACHE_MAX_ENTRIES = 4;

let sharedBrowserPromise: Promise<Browser> | null = null;
let browserClosingPromise: Promise<void> | null = null;
let activeRenders = 0;
let currentConcurrentPages = 0;
const renderWaitQueue: Array<() => void> = [];

const pdfCache = new Map<string, { buffer: Buffer; brokenImages: number; expiresAt: number }>();
const inFlightRenders = new Map<string, Promise<{ buffer: Buffer; brokenImages: number }>>();
const inFlightBrochures = new Map<
  string,
  Promise<{ buffer: Buffer; data: BrochureData; brokenImages: number }>
>();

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

async function acquireRenderSlot(): Promise<void> {
  activeRenders += 1;
  if (currentConcurrentPages < MAX_CONCURRENT_PAGES) {
    currentConcurrentPages += 1;
    return;
  }
  await new Promise<void>((resolve) => {
    renderWaitQueue.push(resolve);
  });
}

async function releaseRenderSlot(): Promise<void> {
  const next = renderWaitQueue.shift();
  if (next) {
    next();
  } else {
    currentConcurrentPages = Math.max(0, currentConcurrentPages - 1);
  }
  activeRenders = Math.max(0, activeRenders - 1);

  if (activeRenders === 0 && sharedBrowserPromise) {
    const closingTarget = sharedBrowserPromise;
    sharedBrowserPromise = null;
    const closeTask = (async () => {
      try {
        const browser = await closingTarget;
        await browser.close();
      } catch {
        // Ignore errors when closing an already-closed browser
      }
    })();
    browserClosingPromise = closeTask;
    try {
      await closeTask;
    } finally {
      if (browserClosingPromise === closeTask) {
        browserClosingPromise = null;
      }
    }
  }
}

async function getSharedBrowser(): Promise<Browser> {
  if (browserClosingPromise) {
    await browserClosingPromise;
  }
  if (sharedBrowserPromise) {
    try {
      const existing = await sharedBrowserPromise;
      if (existing.isConnected()) {
        return existing;
      }
    } catch {
      // Previous browser launch failed or closed; relaunch cleanly
    }
    sharedBrowserPromise = null;
  }

  const launchPromise = launchChromiumBrowser();
  sharedBrowserPromise = launchPromise;
  try {
    return await launchPromise;
  } catch (err) {
    if (sharedBrowserPromise === launchPromise) {
      sharedBrowserPromise = null;
    }
    throw err;
  }
}

async function renderHtmlToPdfBuffer(html: string): Promise<{
  buffer: Buffer;
  brokenImages: number;
}> {
  await acquireRenderSlot();
  let context: BrowserContext | null = null;
  let page: Page | null = null;

  try {
    const browser = await getSharedBrowser();
    context = await browser.newContext({
      viewport: { width: 794, height: 1123 },
      deviceScaleFactor: 1,
    });
    page = await context.newPage();

    await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.emulateMedia({ media: "print" });

    // Wait boundedly for fonts + all embedded images without stalling on unreachable URLs
    const imageStats = await page.evaluate(async () => {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 2500)),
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
            new Promise<void>((resolve) => setTimeout(resolve, 3000)),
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

    const pdfUint8 = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: "0mm",
        right: "0mm",
        bottom: "0mm",
        left: "0mm",
      },
    });

    return {
      buffer: Buffer.from(pdfUint8),
      brokenImages: imageStats.broken,
    };
  } finally {
    await page?.close().catch(() => {});
    await context?.close().catch(() => {});
    await releaseRenderSlot();
  }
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
      const cacheKey = crypto.createHash("sha256").update(html).digest("hex");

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
          pending = renderHtmlToPdfBuffer(html)
            .then((rendered) => {
              if (pdfCache.size >= PDF_CACHE_MAX_ENTRIES) {
                const oldestKey = pdfCache.keys().next().value;
                if (oldestKey) pdfCache.delete(oldestKey);
              }
              pdfCache.set(cacheKey, {
                buffer: rendered.buffer,
                brokenImages: rendered.brokenImages,
                expiresAt: Date.now() + PDF_CACHE_TTL_MS,
              });
              return rendered;
            })
            .finally(() => {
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
