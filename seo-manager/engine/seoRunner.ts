/* =========================================================
   SEO RUNNER
   Orchestrates full crawl → audit → scoring pipeline
========================================================= */

import { crawlSite } from "./seoCrawler";
import { buildSiteInventory, sitePagesToCrawlTargets } from "./siteDiscovery";
import { SEOPageSnapshot, Property, BlogPost, SiteInventory } from "../../types";

import { runSeoAudit } from "../../utils/seoAudit";
import { calculateAdvancedScore } from "../../utils/scoreEngine";
import { pushLog } from "./seoLogger";

/* =========================================================
   Snapshot → Audit input adapter
========================================================= */

function snapshotToAuditInput(snapshot: SEOPageSnapshot) {
  return {
    url: snapshot.url,

    title: snapshot.title ?? "",

    description:
      snapshot.description ??
      snapshot.meta?.description ??
      "",

    content:
      snapshot.textContent ??
      snapshot.content ??
      "",

    keywords:
      snapshot.keywords?.map(k => k.keyword) ?? [],

    headings: snapshot.headings?.length ?? 0,
    images: snapshot.images?.length ?? 0,

    wordCount:
      snapshot.wordCount ??
      snapshot.textContent?.split(/\s+/).length ??
      0,

    canonical:
      snapshot.canonical ??
      snapshot.meta?.canonical ??
      ""
  };
}

/* =========================================================
   FULL SEO CRAWL EXECUTION
========================================================= */

function buildViewLookup(properties: Property[], blogs: BlogPost[]) {
  const map = new Map<string, number>();
  properties.forEach(p => {
    const views = p.stats?.views ?? 0;
    map.set(p.id, views);
    const slug = p.seo?.slug;
    if (slug) map.set(slug, views);
  });
  blogs.forEach(b => {
    const views = b.views ?? 0;
    map.set(b.id, views);
    if (b.slug) map.set(b.slug, views);
  });
  return map;
}

function mapCrawlIdToPageId(crawlId: string): string[] {
  return crawlId.split(':').slice(1).join(':').split(',').map(s => s.trim());
}

export async function runFullSeoCrawl(
  properties: Property[],
  blogs: BlogPost[]
): Promise<{ snapshots: SEOPageSnapshot[]; inventory: SiteInventory }> {
  /* 1️⃣ Build site inventory */
  const inventory = await buildSiteInventory(properties, blogs);

  /* 2️⃣ Convert to crawl targets */
  const targets = sitePagesToCrawlTargets(inventory.pages);
  const crawlTargets = targets.map(t => ({ ...t, pageType: t.pageType as any }));

  /* 3️⃣ Crawl */
  const crawlResults = await crawlSite(crawlTargets, 4);

  const viewLookup = buildViewLookup(properties, blogs);

  pushLog(`Discovered ${inventory.totalCount} pages from router, CMS, sitemap, nav, footer`, 'info');
  pushLog(`Crawling ${targets.length} discovered URLs`, 'info');
  pushLog(`Crawled ${crawlResults.length} pages`, 'success');

  /* 4️⃣ Audit + scoring */
  const enriched = crawlResults.map(result => {
    const snapshot = result.snapshot;

    const auditInput = snapshotToAuditInput(snapshot);

    const audit = runSeoAudit(auditInput);

    const is404 = snapshot.crawlStatus === '404' || snapshot.crawlMetrics?.httpStatus === 404;

    const score = is404 ? { technical: 0, content: 0, structure: 0, authority: 0, ux: 0, total: 0 } : calculateAdvancedScore(audit);

    const views = viewLookup.get(snapshot.id) ?? 0;

    return {
      ...snapshot,
      sessions: views,
      impressions: Math.round(views * 3.5),
      clicks: Math.round(views * 0.08),
      audit,
      score
    };
  });

  const avgScore = Math.round(enriched.reduce((s, e) => s + (e.score?.total ?? 0), 0) / (enriched.length || 1));
  const topScore = Math.max(...enriched.map(e => e.score?.total ?? 0));
  const lowScore = Math.min(...enriched.map(e => e.score?.total ?? 0));
  const notFound = enriched.filter(e => e.crawlStatus === '404').length;

  pushLog(`Audit complete — avg score ${avgScore}/100 (best ${topScore}, worst ${lowScore})`, 'success');
  if (notFound > 0) pushLog(`${notFound} page(s) returned 404 — scores zeroed`, 'warning');
  pushLog(`Total views across all pages: ${enriched.reduce((s, e) => s + (e.sessions ?? 0), 0).toLocaleString()}`, 'info');

  return { snapshots: enriched, inventory };
}