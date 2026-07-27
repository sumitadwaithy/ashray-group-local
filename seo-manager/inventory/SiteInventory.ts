import {
  SiteInventoryEntry, DiscoverySource, PageValidation,
  Property, BlogPost, CrawlPolicy
} from '../../types';
import { classifyUrl } from '../taxonomy/PageClassifier';
import { discoverFromRouter } from './discovery/routerDiscovery';
import { discoverFromCms } from './discovery/cmsDiscovery';
import { discoverFromNavigation } from './discovery/navDiscovery';
import { discoverFromSitemap } from './discovery/sitemapDiscovery';
import { BaseInventory, INVENTORY_EVENTS } from './BaseInventory';
import { crawlPolicy } from './CrawlPolicyEngine';

const BASE =
  typeof window !== 'undefined'
    ? window.location.origin
    : 'https://ashraygroup.in';

export class SiteInventory extends BaseInventory {
  private entries: Map<string, SiteInventoryEntry> = new Map();
  private excludedEntries: Map<string, SiteInventoryEntry> = new Map();

  async build(properties: Property[], blogs: BlogPost[]): Promise<this> {
    const sources = await Promise.all([
      discoverFromRouter(),
      discoverFromCms(properties, blogs),
      discoverFromNavigation(),
      discoverFromSitemap(),
    ]);

    for (const batch of sources) {
      for (const page of batch) {
        this.applyPolicyAndMerge(page);
      }
    }

    this.emit(INVENTORY_EVENTS.BUILT, {
      totalCount: this.entries.size,
      excludedCount: this.excludedEntries.size,
      timestamp: new Date().toISOString(),
    });

    return this;
  }

  private applyPolicyAndMerge(page: SiteInventoryEntry): void {
    const policy = crawlPolicy.evaluate(page.url);
    page.policy = policy;

    if (!policy.isPublic) {
      this.excludedEntries.set(page.url, page);
      return;
    }

    this.merge(page);
  }

  private merge(page: SiteInventoryEntry): void {
    const existing = this.entries.get(page.url);
    if (existing) {
      const mergedFrom = new Set([...existing.discoveredFrom, ...page.discoveredFrom]);
      existing.discoveredFrom = Array.from(mergedFrom);
      if (page.source === 'router' || page.source === 'cms_property') {
        Object.assign(existing, page, { discoveredFrom: Array.from(mergedFrom) });
      }
      return;
    }
    this.entries.set(page.url, page);
  }

  getEntry(url: string): SiteInventoryEntry | undefined {
    return this.entries.get(url);
  }

  hasEntry(url: string): boolean {
    return this.entries.has(url);
  }

  getAllEntries(): SiteInventoryEntry[] {
    return Array.from(this.entries.values());
  }

  getPublicEntries(): SiteInventoryEntry[] {
    return this.getAllEntries().filter(e => e.policy?.isPublic !== false);
  }

  getExcludedEntries(): SiteInventoryEntry[] {
    return Array.from(this.excludedEntries.values());
  }

  getCount(): number {
    return this.entries.size;
  }

  getExcludedCount(): number {
    return this.excludedEntries.size;
  }

  getDiscoveredFrom(url: string): string[] {
    return this.entries.get(url)?.discoveredFrom ?? [];
  }

  getByCategory(categoryId: string): SiteInventoryEntry[] {
    return this.getPublicEntries().filter(e => e.categoryId === categoryId);
  }

  getBySubcategory(subcategoryId: string): SiteInventoryEntry[] {
    return this.getPublicEntries().filter(e => e.subcategoryId === subcategoryId);
  }

  getUnvalidated(): SiteInventoryEntry[] {
    return this.getPublicEntries().filter(e => !e.validation);
  }

  getValidated(): SiteInventoryEntry[] {
    return this.getPublicEntries().filter(e => !!e.validation);
  }

  setValidation(url: string, validation: PageValidation): void {
    const entry = this.entries.get(url);
    if (entry) {
      entry.validation = validation;
      entry.validatedAt = validation.validationTimestamp;
      this.emit(INVENTORY_EVENTS.VALIDATED, { url, validation });
    }
  }

  getCategoryCounts(): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const entry of this.getPublicEntries()) {
      counts[entry.categoryId] = (counts[entry.categoryId] || 0) + 1;
    }
    return counts;
  }

  getTaxonomyTree(): { id: string; label: string; parentId: string | null }[] {
    const seen = new Set<string>();
    const nodes: { id: string; label: string; parentId: string | null }[] = [];
    for (const entry of this.getPublicEntries()) {
      const key = entry.categoryId;
      if (!seen.has(key)) {
        seen.add(key);
        nodes.push({ id: key, label: entry.categoryLabel, parentId: 'page' });
      }
      if (entry.subcategoryId && !seen.has(entry.subcategoryId)) {
        seen.add(entry.subcategoryId);
        nodes.push({
          id: entry.subcategoryId,
          label: entry.subcategoryLabel || entry.subcategoryId,
          parentId: entry.categoryId,
        });
      }
    }
    return nodes;
  }

  toJSON(): { entries: SiteInventoryEntry[]; excluded: SiteInventoryEntry[]; builtAt: string } {
    return {
      entries: this.getPublicEntries(),
      excluded: this.getExcludedEntries(),
      builtAt: new Date().toISOString(),
    };
  }

  getValidUrls(): string[] {
    return this.getPublicEntries()
      .filter(e => e.validation?.httpStatus === 200)
      .map(e => e.url);
  }

  getIndexableUrls(): string[] {
    return this.getPublicEntries()
      .filter(e => e.validation?.indexable !== false)
      .map(e => e.url);
  }

  getSitemapUrls(): string[] {
    return this.getPublicEntries()
      .filter(e => e.policy?.includeInSitemap !== false)
      .map(e => e.url);
  }

  findOrCreate(url: string, title: string, source: DiscoverySource): SiteInventoryEntry | null {
    const policy = crawlPolicy.evaluate(url);
    if (!policy.isPublic) return null;

    const existing = this.entries.get(url);
    if (existing) {
      if (!existing.discoveredFrom.includes(source)) {
        existing.discoveredFrom.push(source);
      }
      return existing;
    }
    const classification = classifyUrl(`${BASE}${url}`);
    const entry: SiteInventoryEntry = {
      id: `${source}:${url}`,
      url,
      title,
      discoveredFrom: [source],
      categoryId: classification.categoryId,
      categoryLabel: classification.categoryLabel,
      subcategoryId: classification.subcategoryId,
      subcategoryLabel: classification.subcategoryLabel,
      source,
      discoveredAt: new Date().toISOString(),
      policy,
    };
    this.entries.set(url, entry);
    return entry;
  }

  clear(): void {
    this.entries.clear();
    this.excludedEntries.clear();
  }
}

export { normalizePath } from './discovery/helpers';
