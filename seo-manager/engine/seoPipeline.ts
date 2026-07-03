/* =========================================================
   SEO PIPELINE — MASTER ORCHESTRATION
   Runs full automation cycle
========================================================= */

import { Property, BlogPost, SEOEngineState } from "../../types";

import { runFullSeoCrawl } from "./seoRunner";
import { triggerSitemap } from "./sitemapTrigger";
import { pushLog } from "./seoLogger";

/* =========================================================
   LOCAL STATE STORE (OFFLINE FIRST)
========================================================= */

let engineState: SEOEngineState = {
  pages: [],
  keywords: [],
  lastSync: undefined
};

/* =========================================================
   ACCESSORS
========================================================= */

export function getSeoState(): SEOEngineState {
  return engineState;
}

export function setSeoState(state: SEOEngineState) {
  engineState = state;
}

/* =========================================================
   KEYWORD AGGREGATION
========================================================= */

function extractKeywordsFromPages(state: SEOEngineState) {
  const map = new Map<string, any>();

  state.pages.forEach(p => {
    p.keywords?.forEach(k => {
      map.set(k.keyword, k);
    });
  });

  return Array.from(map.values());
}

/* =========================================================
   MASTER PIPELINE
========================================================= */

export async function runSeoPipeline(
  properties: Property[],
  blogs: BlogPost[]
): Promise<SEOEngineState> {

  pushLog(`SEO pipeline started — ${properties.length} properties, ${blogs.length} blogs`, 'info');

  /* 1 — Crawl + audit */
  const pages = await runFullSeoCrawl(properties, blogs);

  /* 2 — Build engine state */
  const nextState: SEOEngineState = {
    pages,
    keywords: [],
    lastSync: new Date().toISOString()
  };

  /* 3 — Aggregate keywords */
  nextState.keywords = extractKeywordsFromPages(nextState);
  pushLog(`Extracted ${nextState.keywords.length} unique keywords from pages`, 'info');

  /* 4 — Persist */
  setSeoState(nextState);

  /* 5 — Sitemap regeneration */
  await triggerSitemap();

  pushLog(`Pipeline complete at ${new Date().toLocaleTimeString()}`, 'success');

  return nextState;
}

/* =========================================================
   SINGLE PAGE RE-ANALYSIS (used by editors)
========================================================= */

export async function reanalyzeSinglePage(
  properties: Property[],
  blogs: BlogPost[],
  url: string
) {
  const state = await runSeoPipeline(properties, blogs);

  return state.pages.find(p => p.url === url);
}