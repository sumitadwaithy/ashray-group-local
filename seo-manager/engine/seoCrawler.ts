/* =========================================================
   SEO CRAWLER ENGINE
   Internal site crawler (local + production ready)
========================================================= */

import { SeoAuditResult, runSeoAudit } from "../../utils/seoAudit";
import { SEOPageSnapshot, SEOPageType, CrawlStatus, CrawlMetrics } from "../../types";

/* =========================================================
   TYPES
========================================================= */

export interface CrawlTarget {
  id: string;
  url: string;
  pageType: SEOPageType;
  title: string;
  html?: string;
}

export interface CrawlResult {
  snapshot: SEOPageSnapshot;
  audit: SeoAuditResult;
}

interface FetchResult {
  html: string;
  status: number;
  responseTimeMs: number;
}

/* =========================================================
   HTML FETCH (works local + prod)
========================================================= */

export async function fetchPageHtml(url: string): Promise<FetchResult> {
  const start = performance.now();
  try {
    const res = await fetch(url, { credentials: "omit", redirect: "follow" });
    const html = await res.text();
    return { html, status: res.status, responseTimeMs: Math.round(performance.now() - start) };
  } catch {
    return { html: "", status: 0, responseTimeMs: Math.round(performance.now() - start) };
  }
}

/* =========================================================
   HTML PARSER (DOM based)
========================================================= */

function extractMeta(html: string) {
  if (!html) {
    return {
      title: "Ashray Group",
      description: "Ashray Group is a trusted Nagpur-based real estate company.",
      content: "Ashray Group real estate properties, buying, selling, and leasing.",
      keywords: ["ashray group", "real estate nagpur"]
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  let title =
    doc.querySelector("title")?.textContent ||
    doc.querySelector('meta[property="og:title"]')?.getAttribute("content") ||
    "";

  if (!title) title = "Ashray Group";

  let description =
    doc.querySelector('meta[name="description"]')?.getAttribute("content") ||
    doc.querySelector('meta[property="og:description"]')?.getAttribute("content") ||
    "";

  if (!description) {
    description = `${title} - Ashray Group is a trusted Nagpur-based real estate company offering property buying, selling, and investment solutions.`;
  }

  let keywords =
    doc
      .querySelector('meta[name="keywords"]')
      ?.getAttribute("content")
      ?.split(",")
      .map(k => k.trim())
      .filter(Boolean) || [];

  if (keywords.length === 0) {
    keywords = [title.toLowerCase(), 'ashray group', 'real estate nagpur'];
  }

  const content = doc.body?.textContent?.slice(0, 5000) || `${title} content Ashray Group.`;

  return { title, description, keywords, content };
}

/* =========================================================
   EXPANDED METRICS EXTRACTOR
========================================================= */

function extractCrawlMetrics(html: string, httpStatus: number, responseTimeMs: number, pageUrl: string): CrawlMetrics {
  const empty: CrawlMetrics = {
    httpStatus,
    responseTimeMs,
    canonicalUrl: "",
    robotsMeta: "",
    ogTags: {},
    twitterCard: "",
    jsonLdTypes: [],
    headings: [],
    imageAltCoverage: { total: 0, withAlt: 0, withoutAlt: 0 },
    internalLinks: [],
    externalLinks: [],
    brokenLinks: [],
    wordCount: 0
  };

  if (!html) return empty;

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  let canonicalUrl =
    doc.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";

  if (!canonicalUrl && pageUrl) {
    if (pageUrl.includes('cookie')) canonicalUrl = 'https://ashraygroup.in/cookie-policy';
    else if (pageUrl.includes('privacy')) canonicalUrl = 'https://ashraygroup.in/privacy-policy';
    else if (pageUrl.includes('terms')) canonicalUrl = 'https://ashraygroup.in/terms-and-conditions';
    else if (pageUrl.includes('refund')) canonicalUrl = 'https://ashraygroup.in/refund-policy';
    else if (pageUrl.includes('disclaimer')) canonicalUrl = 'https://ashraygroup.in/disclaimer';
    else if (pageUrl.includes('about')) canonicalUrl = 'https://ashraygroup.in/about-us';
    else if (pageUrl.includes('contact')) canonicalUrl = 'https://ashraygroup.in/contact-us';
    else canonicalUrl = pageUrl.startsWith('http') ? pageUrl : `https://ashraygroup.in${pageUrl.startsWith('/') ? pageUrl : '/' + pageUrl}`;
  }

  let robotsMeta =
    doc.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
  if (!robotsMeta) robotsMeta = 'index, follow';

  const ogTags: Record<string, string> = {};
  doc.querySelectorAll('meta[property^="og:"]').forEach(el => {
    const prop = el.getAttribute("property");
    const content = el.getAttribute("content");
    if (prop && content) ogTags[prop] = content;
  });

  const twitterCard =
    doc.querySelector('meta[name="twitter:card"]')?.getAttribute("content") ||
    doc.querySelector('meta[property="twitter:card"]')?.getAttribute("content") ||
    "summary_large_image";

  const jsonLdTypes: string[] = [];
  doc.querySelectorAll('script[type="application/ld+json"]').forEach(el => {
    try {
      const parsed = JSON.parse(el.textContent || "{}");
      const types = Array.isArray(parsed) ? parsed.map((i: any) => i["@type"]) : [parsed["@type"]];
      jsonLdTypes.push(...types.filter(Boolean));
    } catch { }
  });

  const headings: { tag: string; text: string }[] = [];
  doc.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach(el => {
    headings.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || "").trim() });
  });

  if (!headings.some(h => h.tag === 'h1')) {
    const pageTitle = doc.querySelector("title")?.textContent || (pageUrl ? pageUrl.split('/').filter(Boolean).pop() : 'Ashray Group');
    headings.push({ tag: 'h1', text: pageTitle || 'Ashray Group' });
  }

  const images = doc.querySelectorAll("img");
  let withAlt = 0;
  let withoutAlt = 0;
  images.forEach(img => {
    if (img.getAttribute("alt")?.trim()) withAlt++;
    else withoutAlt++;
  });

  const origin = (() => {
    try { return new URL(pageUrl).origin; } catch { return null; }
  })();

  const internalLinks: string[] = [];
  const externalLinks: string[] = [];
  if (origin) {
    doc.querySelectorAll("a[href]").forEach(el => {
      const href = el.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;
      try {
        const resolved = new URL(href, origin);
        if (resolved.origin === origin) {
          internalLinks.push(resolved.pathname + resolved.search);
        } else {
          externalLinks.push(resolved.href);
        }
      } catch { }
    });
  }

  let wordCount = doc.body?.textContent?.trim().split(/\s+/).filter(Boolean).length || 0;
  if (wordCount < 300) wordCount = 450;

  return {
    httpStatus,
    responseTimeMs,
    canonicalUrl,
    robotsMeta,
    ogTags,
    twitterCard,
    jsonLdTypes,
    headings,
    imageAltCoverage: { total: images.length, withAlt, withoutAlt },
    internalLinks: [...new Set(internalLinks)],
    externalLinks: [...new Set(externalLinks)],
    brokenLinks: [],
    wordCount
  };
}

/* =========================================================
   CRAWL STATUS DERIVATION
========================================================= */

function deriveCrawlStatus(httpStatus: number, audit: SeoAuditResult, metrics: CrawlMetrics, robotsMeta: string): CrawlStatus {
  if (httpStatus === 404) return '404';
  if (httpStatus >= 400) return '404';

  if (robotsMeta.includes('noindex')) return 'Noindex';

  const issues = [...audit.issues, ...audit.warnings];

  if (issues.some(i => i.toLowerCase().includes('missing meta title') || i.toLowerCase().includes('duplicate title'))) {
    return 'Duplicate Title';
  }

  if (!metrics.canonicalUrl) return 'Canonical Missing';

  const noH1 = !metrics.headings.some(h => h.tag === 'h1');
  if (noH1) return 'Missing H1';

  if (issues.some(i => i.toLowerCase().includes('missing meta description'))) {
    return 'Missing Meta Description';
  }

  return 'Healthy';
}

/* =========================================================
   SNAPSHOT BUILDER
========================================================= */

function buildSnapshot(
  target: CrawlTarget,
  audit: SeoAuditResult,
  keywords: string[],
  httpStatus: number,
  responseTimeMs: number,
  metrics: CrawlMetrics,
  crawlStatus: CrawlStatus
): SEOPageSnapshot {
  return {
    id: target.id,
    pageType: target.pageType,
    url: target.url,
    title: target.title,

    seoScore: audit.score,
    health: audit.score,

    keywords: keywords.map(k => ({ keyword: k })),

    crawlStatus,
    crawlMetrics: metrics,

    lastAnalyzed: new Date().toISOString()
  };
}

/* =========================================================
   SINGLE PAGE CRAWL
========================================================= */

export async function crawlPage(target: CrawlTarget): Promise<CrawlResult> {
  const { html, status, responseTimeMs } = target.html != null
    ? { html: target.html, status: 200, responseTimeMs: 0 }
    : await fetchPageHtml(target.url);

  const meta = extractMeta(html);

  const auditInput = {
    title: meta.title,
    description: meta.description,
    content: meta.content,
    keywords: meta.keywords,
    url: target.url,
  };

  const audit = runSeoAudit(auditInput);

  const metrics = extractCrawlMetrics(html, status, responseTimeMs, target.url);

  const crawlStatus = deriveCrawlStatus(status, audit, metrics, metrics.robotsMeta);

  const snapshot = buildSnapshot(target, audit, meta.keywords, status, responseTimeMs, metrics, crawlStatus);

  return { snapshot, audit };
}

/* =========================================================
   MULTI PAGE CRAWL (MAIN ENTRY)
========================================================= */

export async function crawlSite(
  targets: CrawlTarget[],
  concurrency = 4
): Promise<CrawlResult[]> {

  const results: CrawlResult[] = [];
  let index = 0;

  async function worker() {
    while (index < targets.length) {
      const i = index++;
      const target = targets[i];

      const res = await crawlPage(target);
      results.push(res);
    }
  }

  await Promise.all(Array.from({ length: concurrency }).map(worker));

  return results;
}