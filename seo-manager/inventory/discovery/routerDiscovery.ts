import { SiteInventoryEntry } from '../../../types';
import { normalizePath } from './helpers';
import { classifyUrl } from '../../taxonomy/PageClassifier';

const ROUTER_PATHS = [
  { path: '/', title: 'Home' },
  { path: '/properties', title: 'Properties' },
  { path: '/search', title: 'Global Search' },
  { path: '/blog', title: 'Blog' },
  { path: '/agents', title: 'Agents' },
  { path: '/contact', title: 'Contact' },
  { path: '/client-login', title: 'Client Login' },
  { path: '/admin', title: 'Admin Dashboard' },
];

export function discoverFromRouter(): SiteInventoryEntry[] {
  return ROUTER_PATHS.map(r => {
    const classification = classifyUrl(`${window.location.origin}${r.path}`);
    return {
      id: `router:${normalizePath(r.path)}`,
      url: normalizePath(r.path),
      title: r.title,
      discoveredFrom: ['router'],
      source: 'router' as const,
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: new Date().toISOString(),
    };
  });
}
