import dns from "node:dns/promises";
import net from "node:net";

const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "hr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "del",
  "blockquote",
  "ul",
  "ol",
  "li",
  "a",
  "img",
  "figure",
  "figcaption",
  "span",
  "div",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "pre",
  "code",
]);

const VOID_TAGS = new Set(["br", "hr", "img"]);
const DROP_WITH_BODY_TAGS = new Set(["script", "style", "svg", "math", "iframe", "object", "embed", "noscript", "template"]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  "*": new Set(["class", "title"]),
  a: new Set(["href", "target", "rel"]),
  img: new Set(["src", "alt", "width", "height", "loading"]),
  td: new Set(["colspan", "rowspan"]),
  th: new Set(["colspan", "rowspan"]),
};

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
      const cp = Number.parseInt(hex, 16);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/&#(\d+);?/g, (_, dec) => {
      const cp = Number.parseInt(dec, 10);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/&colon;/gi, ":")
    .replace(/&tab;/gi, "\t")
    .replace(/&newline;/gi, "\n")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isSafeUrl(raw: string, allowRelativeHash: boolean): string | null {
  const decoded = decodeHtmlEntities(raw).replace(/[\u0000-\u001f\u007f\s]+/g, "").trim();
  if (!decoded) return null;
  if (allowRelativeHash && (decoded.startsWith("/") || decoded.startsWith("#"))) {
    return decoded.startsWith("//") ? null : raw.trim();
  }
  if (!allowRelativeHash && decoded.startsWith("/") && !decoded.startsWith("//")) {
    return raw.trim();
  }
  const lower = decoded.toLowerCase();
  if (lower.startsWith("https://") || lower.startsWith("http://")) {
    return raw.trim();
  }
  if (allowRelativeHash && (lower.startsWith("mailto:") || lower.startsWith("tel:"))) {
    return raw.trim();
  }
  return null;
}

function parseAttributes(rawAttrs: string): Array<[string, string]> {
  const attrs: Array<[string, string]> = [];
  let i = 0;
  const len = rawAttrs.length;
  while (i < len) {
    while (i < len && /[\s/]/.test(rawAttrs[i])) i++;
    if (i >= len) break;
    const nameStart = i;
    while (i < len && !/[\s=/>]/.test(rawAttrs[i])) i++;
    const name = rawAttrs.slice(nameStart, i).toLowerCase();
    if (!name) {
      i++;
      continue;
    }
    while (i < len && /\s/.test(rawAttrs[i])) i++;
    let value = "";
    if (i < len && rawAttrs[i] === "=") {
      i++;
      while (i < len && /\s/.test(rawAttrs[i])) i++;
      if (i < len && (rawAttrs[i] === '"' || rawAttrs[i] === "'")) {
        const quote = rawAttrs[i++];
        const valStart = i;
        while (i < len && rawAttrs[i] !== quote) i++;
        value = rawAttrs.slice(valStart, i);
        if (i < len && rawAttrs[i] === quote) i++;
      } else {
        const valStart = i;
        while (i < len && !/[\s>]/.test(rawAttrs[i])) i++;
        value = rawAttrs.slice(valStart, i);
      }
    }
    attrs.push([name, value]);
  }
  return attrs;
}

/**
 * Làm sạch HTML bằng cơ chế allowlist deterministic (chống bypass regex, entity encoding và event handler).
 */
export function sanitizeHtml(html: string): string {
  if (!html) return "";

  const cleaned = html.replace(/<!--[\s\S]*?-->/g, "");
  let out = "";
  let i = 0;
  let dropDepthTag: string | null = null;
  let dropDepth = 0;

  while (i < cleaned.length) {
    const lt = cleaned.indexOf("<", i);
    if (lt === -1) {
      if (!dropDepthTag) out += cleaned.slice(i);
      break;
    }
    if (lt > i && !dropDepthTag) {
      out += cleaned.slice(i, lt);
    }

    // Tìm dấu `>` đóng thẻ, tôn trọng dấu nháy trong thuộc tính
    let gt = -1;
    let quote: string | null = null;
    for (let j = lt + 1; j < cleaned.length; j++) {
      const ch = cleaned[j];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === ">") {
        gt = j;
        break;
      }
    }
    if (gt === -1) {
      break;
    }

    const inside = cleaned.slice(lt + 1, gt).trim();
    i = gt + 1;
    if (!inside) continue;

    const isClosing = inside.startsWith("/");
    const body = isClosing ? inside.slice(1).trim() : inside;
    const tagMatch = body.match(/^([a-zA-Z][a-zA-Z0-9-]*)([\s\S]*)$/);
    if (!tagMatch) continue;

    const tagName = tagMatch[1].toLowerCase();
    const rawRest = tagMatch[2] || "";

    if (dropDepthTag) {
      if (tagName === dropDepthTag) {
        if (isClosing) {
          dropDepth--;
          if (dropDepth <= 0) {
            dropDepthTag = null;
            dropDepth = 0;
          }
        } else if (!rawRest.trim().endsWith("/")) {
          dropDepth++;
        }
      }
      continue;
    }

    if (!isClosing && DROP_WITH_BODY_TAGS.has(tagName)) {
      if (!rawRest.trim().endsWith("/")) {
        dropDepthTag = tagName;
        dropDepth = 1;
      }
      continue;
    }

    if (!ALLOWED_TAGS.has(tagName)) {
      continue;
    }

    if (isClosing) {
      if (!VOID_TAGS.has(tagName)) {
        out += `</${tagName}>`;
      }
      continue;
    }

    const parsedAttrs = parseAttributes(rawRest);
    const tagAllowed = ALLOWED_ATTRS[tagName];
    const globalAllowed = ALLOWED_ATTRS["*"];
    const keptAttrs: string[] = [];
    let hasBlankTarget = false;

    for (const [attrName, attrVal] of parsedAttrs) {
      if (attrName.startsWith("on")) continue;
      if (!globalAllowed.has(attrName) && !tagAllowed?.has(attrName)) continue;

      if (attrName === "href") {
        const safe = isSafeUrl(attrVal, true);
        if (!safe) continue;
        keptAttrs.push(`href="${escapeAttr(safe)}"`);
      } else if (attrName === "src") {
        const safe = isSafeUrl(attrVal, false);
        if (!safe) continue;
        keptAttrs.push(`src="${escapeAttr(safe)}"`);
      } else if (attrName === "target") {
        if (attrVal === "_blank") {
          hasBlankTarget = true;
          keptAttrs.push(`target="_blank"`);
        }
      } else if (attrName === "colspan" || attrName === "rowspan" || attrName === "width" || attrName === "height") {
        if (/^\d+$/.test(attrVal.trim())) {
          keptAttrs.push(`${attrName}="${attrVal.trim()}"`);
        }
      } else if (attrName === "loading") {
        if (attrVal === "lazy" || attrVal === "eager") {
          keptAttrs.push(`loading="${attrVal}"`);
        }
      } else if (attrName !== "rel") {
        keptAttrs.push(`${attrName}="${escapeAttr(attrVal)}"`);
      }
    }

    if (tagName === "a" && hasBlankTarget) {
      keptAttrs.push(`rel="noopener noreferrer"`);
    }

    const attrStr = keptAttrs.length > 0 ? " " + keptAttrs.join(" ") : "";
    out += VOID_TAGS.has(tagName) ? `<${tagName}${attrStr} />` : `<${tagName}${attrStr}>`;
  }

  return out;
}

/**
 * Tạo slug chuẩn SEO từ tiêu đề tiếng Việt (bỏ dấu tiếng Việt, ký tự đặc biệt)
 */
export function generateSlug(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .replace(/[^a-z0-9 -]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function isSafeMediaUrl(raw: string): boolean {
  const trimmed = String(raw || "").trim();
  return /^(\/(?!\/)|https?:\/\/)/i.test(trimmed);
}

/**
 * Kiểm tra tệp SVG có chứa mã kịch bản, namespace bypass hoặc thực thể XSS nguy hiểm hay không.
 */
export function isDangerousSvg(svgText: string): boolean {
  if (!svgText || !/<(?:[a-z0-9_-]+:)?svg\b/i.test(svgText)) return true;

  const decoded = decodeHtmlEntities(svgText);
  const samples = [svgText, decoded];
  const dangerousPatterns = [
    /<\?\s*xml-stylesheet\b/i,
    /<!\s*(?:entity|doctype)\b/i,
    /<(?:[a-z0-9_-]+:)?(?:script|foreignobject|iframe|object|embed|animate|animatetransform|animatemotion|set|handler|listener|meta|link|base)\b/i,
    /\bon[a-z0-9_-]+\s*=/i,
    /@import\b/i,
    /expression\s*\(/i,
  ];

  for (const sample of samples) {
    if (dangerousPatterns.some((pattern) => pattern.test(sample))) {
      return true;
    }
    const compact = sample.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
    if (
      compact.includes("javascript:") ||
      compact.includes("vbscript:") ||
      compact.includes("data:text/html") ||
      compact.includes("data:image/svg") ||
      compact.includes("data:application/")
    ) {
      return true;
    }
  }
  return false;
}

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map((n) => Number.parseInt(n, 10));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127 || a >= 224) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 192 && b === 0 && (parts[2] === 0 || parts[2] === 2)) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  return false;
}

export function isPrivateOrReservedIp(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase().replace(/^\[|\]$/g, "");
  const ipType = net.isIP(ip);
  if (ipType === 4) {
    return isPrivateOrReservedIpv4(ip);
  }
  if (ipType === 6) {
    if (ip === "::" || ip === "::1") return true;
    if (ip.startsWith("::ffff:")) {
      const mapped = ip.slice("::ffff:".length);
      if (net.isIPv4(mapped)) return isPrivateOrReservedIpv4(mapped);
      return true;
    }
    if (/^(fc|fd)[0-9a-f]{2}:/.test(ip) || /^fe[89ab][0-9a-f]:/.test(ip) || ip.startsWith("ff")) {
      return true;
    }
    return false;
  }
  return true;
}

export function validateSafeWebhookUrl(raw: string): {
  valid: boolean;
  normalized?: string;
  reason?: string;
} {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return { valid: false, reason: "Empty URL" };

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: "Invalid URL syntax" };
  }

  if (parsed.protocol !== "https:") {
    return { valid: false, reason: "Only HTTPS webhook URLs are allowed" };
  }
  if (parsed.username || parsed.password) {
    return { valid: false, reason: "Embedded credentials are not allowed in URL" };
  }

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal"
  ) {
    return { valid: false, reason: "Local or internal hostnames are not allowed" };
  }

  if (net.isIP(host) !== 0 && isPrivateOrReservedIp(host)) {
    return { valid: false, reason: "Private or reserved IP addresses are not allowed" };
  }

  return { valid: true, normalized: parsed.toString() };
}

export async function resolveAndVerifyPublicWebhookUrl(raw: string): Promise<{
  valid: boolean;
  normalized?: string;
  reason?: string;
}> {
  const syntaxCheck = validateSafeWebhookUrl(raw);
  if (!syntaxCheck.valid || !syntaxCheck.normalized) return syntaxCheck;

  const hostname = new URL(syntaxCheck.normalized).hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(hostname) !== 0) {
    return syntaxCheck;
  }

  try {
    const records = await dns.lookup(hostname, { all: true });
    if (!records || records.length === 0) {
      return { valid: false, reason: "Webhook hostname could not be resolved" };
    }
    if (records.some((r) => isPrivateOrReservedIp(r.address))) {
      return { valid: false, reason: "Webhook hostname resolved to a private or reserved IP" };
    }
    return syntaxCheck;
  } catch {
    return { valid: false, reason: "DNS lookup failed for webhook hostname" };
  }
}

export function validateTelegramBotToken(raw: string): boolean {
  const trimmed = String(raw || "").trim();
  return /^\d{5,16}:[A-Za-z0-9_-]{20,100}$/.test(trimmed);
}

export function validateTelegramChatId(raw: string): boolean {
  const trimmed = String(raw || "").trim();
  return /^-?\d{3,20}$/.test(trimmed) || /^@[A-Za-z0-9_]{5,64}$/.test(trimmed);
}

/**
 * Resolve client IP without blindly trusting client-spoofable forwarding headers.
 * Only honors proxy headers when deployed behind a trusted reverse proxy (VERCEL=1 or TRUST_PROXY=1).
 */
export function getTrustedClientIp(headerGetter: { get(name: string): string | null }): string {
  const trustProxy = process.env.VERCEL === "1" || process.env.TRUST_PROXY === "1";
  if (trustProxy) {
    const realIp = headerGetter.get("x-real-ip")?.trim();
    if (realIp && net.isIP(realIp) !== 0) {
      return realIp;
    }
    const forwardedFor = headerGetter.get("x-forwarded-for");
    if (forwardedFor) {
      const ips = forwardedFor
        .split(",")
        .map((part) => part.trim())
        .filter((part) => net.isIP(part) !== 0);
      if (ips.length > 0) {
        return ips[ips.length - 1];
      }
    }
  }
  return "direct-client";
}
