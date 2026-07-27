import { SiteInventoryEntry } from '../../../types';
import { normalizePath } from './helpers';
import { classifyUrl } from '../../taxonomy/PageClassifier';

interface NavLink {
  path: string;
  title: string;
  source: 'navigation' | 'footer';
}

const NAV_LINKS: NavLink[] = [
  { path: '/', title: 'Home', source: 'navigation' },
  { path: '/properties', title: 'Properties', source: 'navigation' },
  { path: '/search', title: 'Global Search', source: 'navigation' },
  { path: '/blog', title: 'Blog', source: 'navigation' },
  { path: '/agents', title: 'Agents', source: 'navigation' },
  { path: '/contact', title: 'Contact', source: 'navigation' },
  { path: '/client-login', title: 'Client Login', source: 'navigation' },
  { path: '/admin', title: 'Admin Panel', source: 'navigation' },
  { path: '/', title: 'Home', source: 'footer' },
  { path: '/properties', title: 'Properties', source: 'footer' },
  { path: '/search', title: 'Global Search', source: 'footer' },
  { path: '/agents', title: 'Agents', source: 'footer' },
  { path: '/contact', title: 'Contact', source: 'footer' },
  { path: '/client-login', title: 'Client Login', source: 'footer' },
  { path: '/admin', title: 'Admin Panel', source: 'footer' },
];

export function discoverFromNavigation(): SiteInventoryEntry[] {
  const now = new Date().toISOString();
  const seen = new Map<string, SiteInventoryEntry>();

  for (const link of NAV_LINKS) {
    const url = normalizePath(link.path);
    const existing = seen.get(url);
    if (existing) {
      if (!existing.discoveredFrom.includes(link.source)) {
        existing.discoveredFrom.push(link.source);
      }
      continue;
    }
    const classification = classifyUrl(`${window.location.origin}${url}`);
    seen.set(url, {
      id: `${link.source}:${url}`,
      url,
      title: link.title,
      discoveredFrom: [link.source],
      source: link.source,
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: now,
    });
  }

  return Array.from(seen.values());
}
