/* =========================================================
   SEO RUNNER
   Orchestrates full crawl → audit → scoring pipeline
========================================================= */

import { crawlSite } from "./seoCrawler";
import { buildAllTargets } from "./seoTargetBuilder";
import { SEOPageSnapshot, Property, BlogPost } from "../../types";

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

    /* REQUIRED BY AUDIT */
    content:
      snapshot.textContent ??
      snapshot.content ??
      "",

    keywords:
      snapshot.keywords?.map(k => k.keyword) ?? [],

    /* IMPORTANT — COUNTS (your audit expects numbers) */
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

export async function runFullSeoCrawl(
  properties: Property[],
  blogs: BlogPost[]
) {
  /* 1️⃣ Build crawl targets */
  const targets = buildAllTargets(properties, blogs);

  /* 2️⃣ Crawl */
  const crawlResults = await crawlSite(targets, 4);

  /* 3️⃣ Enrich with real view data */
  const viewLookup = buildViewLookup(properties, blogs);

  pushLog(`Crawling ${targets.length} pages (properties, blogs, globals)...`, 'info');
  pushLog(`Found ${crawlResults.length} crawlable URLs`, 'success');

  /* 4️⃣ Audit + scoring */
  const enriched = crawlResults.map(result => {
    const snapshot = result.snapshot;

    const auditInput = snapshotToAuditInput(snapshot);

    const audit = runSeoAudit(auditInput);

    const score = calculateAdvancedScore(audit);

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

  pushLog(`Audit complete — avg score ${avgScore}/100 (best ${topScore}, worst ${lowScore})`, 'success');
  pushLog(`Total views across all pages: ${enriched.reduce((s, e) => s + (e.sessions ?? 0), 0).toLocaleString()}`, 'info');

  return enriched;
}