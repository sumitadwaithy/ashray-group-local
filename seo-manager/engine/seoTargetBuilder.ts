/* =========================================================
   SEO TARGET BUILDER
   Converts platform data → crawl targets
========================================================= */

import { CrawlTarget } from "./seoCrawler";
import { Property, BlogPost, SEOPageType } from "../../types";

const BASE =
  typeof window !== "undefined"
    ? window.location.origin
    : "https://ashraygroup.in";

/* =========================================================
   PROPERTY TARGETS
========================================================= */

export function buildPropertyTargets(properties: Property[]): CrawlTarget[] {
  return properties.map(p => ({
    id: p.id,
    pageType: "property" as SEOPageType,
    title: p.title,
    url: p.seo?.canonicalUrl || `${BASE}/property/${p.seo?.slug}`
  }));
}

/* =========================================================
   BLOG TARGETS
========================================================= */

export function buildBlogTargets(blogs: BlogPost[]): CrawlTarget[] {
  return blogs.map(b => ({
    id: b.id,
    pageType: (b.pageType ?? "blog") as SEOPageType,
    title: b.title,
    url: `${BASE}/blog/${b.slug}`
  }));
}

/* =========================================================
   GLOBAL PAGE TARGETS
========================================================= */

export function buildGlobalTargets(): CrawlTarget[] {
  const pages = [
    { id: "home", url: `${BASE}/`, title: "Home" },
    { id: "search", url: `${BASE}/search`, title: "Search" },
    { id: "agents", url: `${BASE}/agents`, title: "Agents" },
    { id: "contact", url: `${BASE}/contact`, title: "Contact" }
  ];

  return pages.map(p => ({
    id: p.id,
    pageType: "global",
    title: p.title,
    url: p.url
  }));
}

/* =========================================================
   MASTER BUILDER
========================================================= */

export function buildAllTargets(
  properties: Property[],
  blogs: BlogPost[]
): CrawlTarget[] {
  return [
    ...buildPropertyTargets(properties),
    ...buildBlogTargets(blogs),
    ...buildGlobalTargets()
  ];
}