import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, type Browser } from "playwright";
import { loadBrochureData, type BrochureData } from "./data";
import { renderCompanyProfileHtml } from "./template";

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

export async function generateCompanyProfilePdfBuffer(options?: {
  outputPath?: string;
  requestOrigin?: string;
}): Promise<{
  buffer: Buffer;
  data: BrochureData;
  brokenImages: number;
}> {
  const data = await loadBrochureData({ requestOrigin: options?.requestOrigin });
  const html = renderCompanyProfileHtml(data);

  const browser = await launchChromiumBrowser();
  try {
    const context = await browser.newContext({
      viewport: { width: 794, height: 1123 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    try {
      await page.setContent(html, { waitUntil: "networkidle", timeout: 20000 });
    } catch {
      await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 20000 });
    }
    await page.emulateMedia({ media: "print" });

    // Wait boundedly for Google Fonts + all embedded images
    const imageStats = await page.evaluate(async () => {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 4500)),
      ]);
      const imgs = Array.from(document.querySelectorAll("img"));
      await Promise.all(
        imgs.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          });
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

    const buffer = Buffer.from(pdfUint8);

    if (options?.outputPath) {
      const target = path.resolve(options.outputPath);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, buffer);
    }

    await context.close();
    return { buffer, data, brokenImages: imageStats.broken };
  } finally {
    await browser.close();
  }
}
