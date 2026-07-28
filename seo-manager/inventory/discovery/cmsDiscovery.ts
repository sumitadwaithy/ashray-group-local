import { SiteInventoryEntry, Property, BlogPost } from '../../../types';
import { normalizePath } from './helpers';
import { classifyUrl } from '../../taxonomy/PageClassifier';

export function discoverFromCms(
  properties: Property[],
  blogs: BlogPost[]
): SiteInventoryEntry[] {
  const now = new Date().toISOString();
  const entries: SiteInventoryEntry[] = [];

  for (const p of properties) {
    const url = normalizePath(p.publicUrl || `/property/${p.seo?.slug || p.id}`);
    const classification = classifyUrl(`${window.location.origin}${url}`);
    entries.push({
      id: `cms:property:${p.id}`,
      url,
      title: p.title,
      discoveredFrom: ['cms_property'],
      source: 'cms_property' as const,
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
    const url = normalizePath(
      b.publicUrl || (isLegal ? `/${b.pageType}` : `/blog/${b.slug}`)
    );
    const classification = classifyUrl(`${window.location.origin}${url}`);
    entries.push({
      id: `cms:blog:${b.id}`,
      url,
      title: b.title,
      discoveredFrom: [isLegal ? 'cms_legal' : 'cms_blog'],
      source: (isLegal ? 'cms_legal' : 'cms_blog') as 'cms_legal' | 'cms_blog',
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      discoveredAt: now,
    });
  }

  return entries;
}
