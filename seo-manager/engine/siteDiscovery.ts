/* =========================================================
   SITE DISCOVERY ENGINE
   Discovers every crawlable page from all sources.
   Uses SiteInventory as single source of truth.
   ========================================================= */

import { SitePage, SiteInventory as SiteInventoryType, DiscoverySource, Property, BlogPost, CrawlStatus } from "../../types";
import { SiteInventory } from "../inventory/SiteInventory";
import { TAXONOMY_TREE, classifyUrl } from "./taxonomy";

const BASE =
  typeof window !== "undefined"
    ? window.location.origin
    : "https://ashraygroup.in";

/* =========================================================
   KNOWN ROUTER PATHS (from App.tsx Route definitions)
   ========================================================= */

const ROUTER_PATHS: { path: string; title: string }[] = [
  { path: "/", title: "Home" },
  { path: "/properties", title: "Properties" },
  { path: "/blog", title: "Blog" },
  { path: "/agents", title: "Agents" },
  { path: "/contact", title: "Contact" },
  { path: "/client-login", title: "Client Login" },
  { path: "/admin", title: "Admin Dashboard" },
];

/* =========================================================
   NAVIGATION LINKS (from Navbar + Footer)
   ========================================================= */

const NAV_LINKS: { path: string; title: string; source: 'navigation' | 'footer' }[] = [
  { path: "/", title: "Home", source: "navigation" },
  { path: "/properties", title: "Properties", source: "navigation" },
  { path: "/blog", title: "Blog", source: "navigation" },
  { path: "/agents", title: "Agents", source: "navigation" },
  { path: "/contact", title: "Contact", source: "navigation" },
  { path: "/client-login", title: "Client Login", source: "navigation" },
  { path: "/admin", title: "Admin Panel", source: "navigation" },
];

const FOOTER_LINKS: { path: string; title: string }[] = [
  { path: "/", title: "Home" },
  { path: "/properties", title: "Properties" },
  { path: "/agents", title: "Agents" },
  { path: "/contact", title: "Contact" },
  { path: "/client-login", title: "Client Login" },
  { path: "/admin", title: "Admin Panel" },
];

/* =========================================================
   HELPERS
   ========================================================= */

function normalizePath(url: string): string {
  try {
    const u = new URL(url, BASE);
    let path = u.pathname;
    if (path.endsWith('/') && path.length > 1) path = path.slice(0, -1);
    return path || '/';
  } catch {
    let path = url.startsWith('/') ? url : `/${url}`;
    if (path.endsWith('/') && path.length > 1) path = path.slice(0, -1);
    return path || '/';
  }
}

/* =========================================================
   SINGLE INVENTORY INSTANCE (Application-wide Singleton)
   ========================================================= */

export const appInventory = new SiteInventory();

/* =========================================================
   DISCOVERY SOURCES
   ========================================================= */

function discoverFromRouter(): SitePage[] {
  return ROUTER_PATHS.map((r) => {
    const classification = classifyUrl(`${BASE}${r.path}`);
    const now = new Date().toISOString();
    return {
      id: `router:${normalizePath(r.path)}`,
      url: normalizePath(r.path),
      title: r.title,
      source: 'router' as DiscoverySource,
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: now,
      crawlStatus: 'Pending' as CrawlStatus | 'Pending',
    };
  });
}

function discoverFromCms(properties: Property[], blogs: BlogPost[]): SitePage[] {
  const now = new Date().toISOString();
  const pages: SitePage[] = [];

  for (const p of properties) {
    const url = p.publicUrl || `/property/${p.seo?.slug || p.id}`;
    const classification = classifyUrl(`${BASE}${url}`);
    pages.push({
      id: `cms:property:${p.id}`,
      url: normalizePath(url),
      title: p.title,
      source: 'cms_property' as DiscoverySource,
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: now,
    });
  }

  for (const b of blogs) {
    if (b.trashedAt || b.deleted) continue;
    const isLegal = !!b.pageType;
    const url = b.publicUrl || (isLegal ? `/${b.pageType}` : `/blog/${b.slug}`);
    const classification = classifyUrl(`${BASE}${url}`);
    pages.push({
      id: `cms:blog:${b.id}`,
      url: normalizePath(url),
      title: b.title,
      source: (isLegal ? 'cms_legal' : 'cms_blog') as DiscoverySource,
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: now,
    });
  }

  return pages;
}

function discoverFromNavigation(): SitePage[] {
  const now = new Date().toISOString();
  const seen = new Set<string>();
  const pages: SitePage[] = [];

  for (const link of [...NAV_LINKS, ...FOOTER_LINKS.map(l => ({ ...l, source: 'footer' as const }))]) {
    const path = normalizePath(link.path);
    if (seen.has(path)) continue;
    seen.add(path);
    const classification = classifyUrl(`${BASE}${path}`);
    pages.push({
      id: `${link.source}:${path}`,
      url: path,
      title: link.title,
      source: link.source,
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: now,
    });
  }

  return pages;
}

async function discoverFromSitemap(): Promise<SitePage[]> {
  try {
    const res = await fetch(`${BASE}/sitemap.xml`);
    if (!res.ok) return [];
    const xml = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, "text/xml");
    const locs = doc.querySelectorAll("loc");
    const now = new Date().toISOString();
    const pages: SitePage[] = [];

    locs.forEach((loc) => {
      const url = normalizePath(loc.textContent || "");
      if (!url) return;
      if (url === "/search") return;
      const classification = classifyUrl(url);
      pages.push({
        id: `sitemap:${url}`,
        url,
        title: url.split("/").filter(Boolean).pop() || url,
        source: 'sitemap' as DiscoverySource,
        categoryId: classification.categoryId,
        categoryLabel: classification.categoryLabel,
        subcategoryId: classification.subcategoryId,
        subcategoryLabel: classification.subcategoryLabel,
        discoveredAt: now,
      });
    });

    return pages;
  } catch {
    return [];
  }
}

/* =========================================================
   MERGE & DEDUPLICATE
   ========================================================= */

function mergeSources(sources: SitePage[][]): SitePage[] {
  const seen = new Map<string, SitePage>();

  for (const batch of sources) {
    for (const page of batch) {
      const existing = seen.get(page.url);
      if (!existing || page.source === 'router' || page.source === 'cms_property' || page.source === 'cms_blog' || page.source === 'cms_legal') {
        seen.set(page.url, page);
      }
    }
  }

  return Array.from(seen.values());
}

/* =========================================================
   BUILD CATEGORY COUNTS
   ========================================================= */

function buildCategoryCounts(pages: SitePage[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of pages) {
    const cat = p.categoryId;
    counts[cat] = (counts[cat] || 0) + 1;
  }
  return counts;
}

/* =========================================================
   BUILD INVENTORY (MAIN ENTRY)
   Delegates to new SiteInventory singleton with CrawlPolicy filtering
   ========================================================= */

export async function buildSiteInventory(
  properties: Property[],
  blogs: BlogPost[]
): Promise<SiteInventoryType> {
  const routerPages = discoverFromRouter();
  const cmsPages = discoverFromCms(properties, blogs);
  const navPages = discoverFromNavigation();
  const sitemapPages = await discoverFromSitemap();

  const merged = mergeSources([routerPages, cmsPages, navPages, sitemapPages]);
  const categoryCounts = buildCategoryCounts(merged);

  await appInventory.build(properties, blogs);

  const validCmsUrls = new Set<string>();
  for (const p of properties) {
    validCmsUrls.add(normalizePath(p.publicUrl || `/property/${p.seo?.slug || p.id}`));
  }
  for (const b of blogs) {
    if (b.trashedAt || b.deleted) continue;
    validCmsUrls.add(normalizePath(b.publicUrl || (b.pageType ? `/${b.pageType}` : `/blog/${b.slug}`)));
  }

  const cmsCategories = new Set(['blog', 'property', 'legal']);

  const publicPages = appInventory.getPublicEntries()
    .filter(e => !cmsCategories.has(e.categoryId) || validCmsUrls.has(e.url))
    .map(e => ({
    id: e.id,
    url: e.url,
    title: e.title,
    source: e.source as DiscoverySource,
    categoryId: e.categoryId,
    categoryLabel: e.categoryLabel,
    subcategoryId: e.subcategoryId,
    subcategoryLabel: e.subcategoryLabel,
    discoveredAt: e.discoveredAt,
  }));

  return {
    pages: publicPages,
    taxonomy: TAXONOMY_TREE,
    totalCount: publicPages.length,
    categoryCounts: appInventory.getCategoryCounts(),
    builtAt: new Date().toISOString(),
  };
}

/* =========================================================
   FILTER PAGES BY CATEGORY
   ========================================================= */

export function filterInventoryByCategory(inventory: SitePage[], categoryId: string): SitePage[] {
  if (!categoryId || categoryId === 'all') return inventory;
  return inventory.filter(p => p.categoryId === categoryId);
}

/* =========================================================
   GET AVAILABLE CATEGORIES FROM INVENTORY
   ========================================================= */

export function getInventoryCategories(inventory: SiteInventoryType): { id: string; label: string; count: number }[] {
  const cats: { id: string; label: string; count: number }[] = [];
  for (const [id, count] of Object.entries(inventory.categoryCounts)) {
    const def = inventory.taxonomy.find(t => t.id === id);
    cats.push({ id, label: def?.label || id, count });
  }
  return cats.sort((a, b) => b.count - a.count);
}

/* =========================================================
   CONVERT SITE PAGES TO CRAWL TARGETS
   ========================================================= */

export function sitePagesToCrawlTargets(pages: SitePage[]): { id: string; url: string; pageType: string; title: string; html?: string }[] {
  return pages.map(p => ({
    id: p.id,
    url: p.url.startsWith('/') ? `${BASE}${p.url}` : p.url,
    pageType: p.categoryId,
    title: p.title,
  }));
}
