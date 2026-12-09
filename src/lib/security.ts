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
