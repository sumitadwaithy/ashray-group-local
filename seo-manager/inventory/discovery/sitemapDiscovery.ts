import { SiteInventoryEntry } from '../../../types';
import { normalizePath } from './helpers';
import { classifyUrl } from '../../taxonomy/PageClassifier';

const BASE =
  typeof window !== 'undefined'
    ? window.location.origin
    : 'https://ashraygroup.in';

export async function discoverFromSitemap(): Promise<SiteInventoryEntry[]> {
  try {
    const res = await fetch(`${BASE}/sitemap.xml`);
    if (!res.ok) return [];
    const xml = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'text/xml');
    const locs = doc.querySelectorAll('loc');
    const now = new Date().toISOString();
    const entries: SiteInventoryEntry[] = [];

    locs.forEach(loc => {
      const url = normalizePath(loc.textContent || '');
      if (!url) return;
      if (url === '/search') return;
      const classification = classifyUrl(url);
      const rawTitle = url.split('/').filter(Boolean).pop() || url;
      const title = classification.subcategoryLabel || rawTitle;
      entries.push({
        id: `sitemap:${url}`,
        url,
        title,
        discoveredFrom: ['sitemap'],
        source: 'sitemap' as const,
        categoryId: classification.categoryId,
        categoryLabel: classification.categoryLabel,
        subcategoryId: classification.subcategoryId,
        subcategoryLabel: classification.subcategoryLabel,
        discoveredAt: now,
      });
    });

    return entries;
  } catch {
    return [];
  }
}
