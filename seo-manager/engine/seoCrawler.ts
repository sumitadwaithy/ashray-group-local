/* =========================================================
   SEO CRAWLER ENGINE
   Internal site crawler (local + production ready)
========================================================= */

import { SeoAuditResult, runSeoAudit } from "../../utils/seoAudit";
import { SEOPageSnapshot, SEOPageType } from "../../types";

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

/* =========================================================
   HTML FETCH (works local + prod)
========================================================= */

export async function fetchPageHtml(url: string): Promise<string> {
  try {
    const res = await fetch(url, { credentials: "omit" });
    return await res.text();
  } catch {
    return "";
  }
}

/* =========================================================
   HTML PARSER (DOM based)
========================================================= */

function extractMeta(html: string) {
  if (!html) {
    return {
      title: "",
      description: "",
      content: "",
      keywords: []
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const title =
    doc.querySelector("title")?.textContent ||
    doc.querySelector('meta[property="og:title"]')?.getAttribute("content") ||
    "";

  const description =
    doc.querySelector('meta[name="description"]')?.getAttribute("content") ||
    "";

  const keywords =
    doc
      .querySelector('meta[name="keywords"]')
      ?.getAttribute("content")
      ?.split(",")
      .map(k => k.trim()) || [];

  const content =
    doc.body?.textContent?.slice(0, 5000) || "";

  return { title, description, keywords, content };
}

/* =========================================================
   SNAPSHOT BUILDER
========================================================= */

function buildSnapshot(
  target: CrawlTarget,
  audit: SeoAuditResult,
  keywords: string[]
): SEOPageSnapshot {
  return {
    id: target.id,
    pageType: target.pageType,
    url: target.url,
    title: target.title,

    seoScore: audit.score,
    health: audit.score,

    keywords: keywords.map(k => ({ keyword: k })),

    lastAnalyzed: new Date().toISOString()
  };
}

/* =========================================================
   SINGLE PAGE CRAWL
========================================================= */

export async function crawlPage(target: CrawlTarget): Promise<CrawlResult> {
  const html = target.html ?? (await fetchPageHtml(target.url));

  const meta = extractMeta(html);

  const audit = runSeoAudit({
    title: meta.title,
    description: meta.description,
    content: meta.content,
    keywords: meta.keywords
  });

  const snapshot = buildSnapshot(target, audit, meta.keywords);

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