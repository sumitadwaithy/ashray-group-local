/* =========================================================
   @deprecated SEO TARGET BUILDER
   SiteInventory is now the single source of truth.
   Use appInventory from siteDiscovery.ts instead.
   ========================================================= */

import { CrawlTarget } from "./seoCrawler";
import { Property, BlogPost, SEOPageType } from "../../types";

const BASE =
  typeof window !== "undefined"
    ? window.location.origin
    : "https://ashraygroup.in";

export function buildPropertyTargets(properties: Property[]): CrawlTarget[] {
  return properties.map(p => ({
    id: p.id,
    pageType: "property" as SEOPageType,
    title: p.title,
    url: p.publicUrl || p.seo?.canonicalUrl || `${BASE}/property/${p.seo?.slug}`
  }));
}

export function buildBlogTargets(blogs: BlogPost[]): CrawlTarget[] {
  return blogs.map(b => {
    const isLegal = !!b.pageType;
    return {
      id: b.id,
      pageType: (isLegal ? "legal" : "blog") as SEOPageType,
      title: b.title,
      url: b.publicUrl || (isLegal ? `${BASE}/${b.pageType}` : `${BASE}/blog/${b.slug}`)
    };
  });
}

export function buildGlobalTargets(): CrawlTarget[] {
  const pages = [
    { id: "home", url: `${BASE}/`, title: "Home" },
    { id: "property_listing", url: `${BASE}/properties`, title: "Properties" },
    { id: "global_search", url: `${BASE}/search`, title: "Global Search" },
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