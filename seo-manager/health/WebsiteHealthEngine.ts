import { SiteInventory } from '../inventory/SiteInventory';
import { UrlValidator } from '../validator/UrlValidator';
import {
  HealthFinding, HealthFindingSeverity, HealthFindingCategory,
  HealthScore, WebsiteHealthReport, SiteInventoryEntry, ContentItem
} from '../../types';

export class WebsiteHealthEngine {
  private inventory?: SiteInventory;
  private validator?: UrlValidator;
  private findings: HealthFinding[] = [];

  constructor(inventory?: SiteInventory, validator?: UrlValidator) {
    this.inventory = inventory;
    this.validator = validator;
  }

  async analyze(): Promise<WebsiteHealthReport> {
    if (!this.inventory || !this.validator) {
      return this.buildEmptyReport();
    }
    this.findings = [];
    const entries = this.inventory.getAllEntries();

    if (entries.length === 0) {
      return this.buildEmptyReport();
    }

    const validations = await this.validator.validateBatch(entries);

    for (const entry of entries) {
      const validation = validations.get(entry.url);
      if (!validation) continue;

      this.inventory.setValidation(entry.url, validation);

      if (this.validator.shouldSkipScore(validation)) continue;

      const crawlData = (entry as any).crawlMetrics || {};

      this.checkTitleEntry(entry, crawlData);
      this.checkMetaDescriptionEntry(entry, crawlData);
      this.checkCanonicalEntry(entry, validation);
      this.checkH1Entry(entry, crawlData);
      this.checkAltTextEntry(entry, crawlData);
      this.checkResponseTimeEntry(entry, validation);
      this.checkStructuredDataEntry(entry, crawlData);
      this.checkOpenGraphEntry(entry, crawlData);
      this.checkTwitterCardEntry(entry, crawlData);
      this.checkNoindexEntry(entry, validation);
    }

    this.checkDuplicateTitlesEntries(entries);
    this.checkBrokenLinks(entries, validations);
    this.checkOrphanPages(entries);

    return this.buildReport(entries.length);
  }

  analyzeContentItems(items: ContentItem[]): WebsiteHealthReport {
    this.findings = [];

    if (!items || items.length === 0) {
      return this.buildEmptyReport();
    }

    const titleMap = new Map<string, string[]>();

    for (const item of items) {
      const title = (item.seoMetaTitle || item.title || '').trim();
      const desc = (item.seoMetaDescription || '').trim();
      const canonical = (item.canonicalUrl || '').trim();

      // 1. Title Checks
      if (!title) {
        this.addFinding('missing_title', 'Missing Title Tag', `Page "${item.url}" has no title tag.`, 'high', 'seo', [item.url], 'Add a unique, descriptive title tag.');
      } else if (title.length > 60) {
        this.addFinding('long_title', 'Title Tag Too Long', `Title on "${item.url}" is ${title.length} characters.`, 'medium', 'seo', [item.url], 'Keep titles under 60 characters.');
      } else {
        const normTitle = title.toLowerCase();
        const existing = titleMap.get(normTitle) || [];
        existing.push(item.url);
        titleMap.set(normTitle, existing);
      }

      // 2. Meta Description Checks
      if (!desc) {
        this.addFinding('missing_description', 'Missing Meta Description', `Page "${item.url}" has no meta description.`, 'high', 'metadata', [item.url], 'Add a compelling meta description under 160 characters.');
      } else if (desc.length > 160) {
        this.addFinding('long_description', 'Meta Description Too Long', `Description on "${item.url}" is ${desc.length} characters.`, 'medium', 'metadata', [item.url], 'Keep meta descriptions under 160 characters.');
      }

      // 3. Canonical Checks
      if (!canonical) {
        this.addFinding('missing_canonical', 'Missing Canonical Tag', `Page "${item.url}" has no canonical URL.`, 'high', 'seo', [item.url], 'Add a self-referencing canonical URL.');
      }

      // 4. Response Time
      if (item.responseTimeMs && item.responseTimeMs > 3000) {
        this.addFinding('slow_page', 'Slow Page Load', `Page "${item.url}" loaded in ${item.responseTimeMs}ms.`, 'high', 'performance', [item.url], 'Optimize page load time under 2 seconds.');
      }

      // 5. Validation Report Failed Rules
      const report = item.validationReport;
      if (report && report.issues && report.issues.length > 0) {
        for (const issue of report.issues) {
          const cat: HealthFindingCategory =
            ['metaTitle', 'canonicalUrl', 'h1Tag'].includes(issue.field) ? 'seo' :
            ['metaDescription', 'ogTitle', 'ogDescription', 'ogImage', 'twitterCard'].includes(issue.field) ? 'metadata' :
            ['structuredData', 'schemaTypes'].includes(issue.field) ? 'structured_data' :
            ['robots', 'noIndex'].includes(issue.field) ? 'indexability' : 'seo';

          this.addFinding(
            `validation_${issue.field}`,
            `Render Mismatch: ${issue.field}`,
            issue.whyFailed || `Page "${item.url}" failed rendered validation check for ${issue.field}.`,
            issue.severity as HealthFindingSeverity || 'medium',
            cat,
            [item.url],
            issue.howToFix || `Ensure ${issue.field} renders correctly in HTML.`
          );
        }
      }
    }

    // 6. Duplicate Titles
    for (const [title, urls] of titleMap) {
      if (urls.length > 1) {
        this.addFinding(
          'duplicate_titles',
          'Duplicate Titles',
          `${urls.length} pages share the title "${title}".`,
          'high',
          'seo',
          urls,
          'Ensure every page has a unique title tag.',
          urls.length
        );
      }
    }

    return this.buildReport(items.length);
  }

  private checkTitleEntry(entry: SiteInventoryEntry, crawl: any): void {
    if (!crawl?.title) {
      this.addFinding('missing_title', 'Missing Title Tag', `Page "${entry.url}" has no title tag.`, 'high', 'seo', [entry.url], 'Add a unique, descriptive title tag.');
    }
  }

  private checkMetaDescriptionEntry(entry: SiteInventoryEntry, crawl: any): void {
    if (!crawl?.description) {
      this.addFinding('missing_description', 'Missing Meta Description', `Page "${entry.url}" has no meta description.`, 'high', 'metadata', [entry.url], 'Add a compelling meta description.');
    }
  }

  private checkCanonicalEntry(entry: SiteInventoryEntry, validation: any): void {
    if (!validation?.canonicalUrl) {
      this.addFinding('missing_canonical', 'Missing Canonical Tag', `Page "${entry.url}" has no canonical URL.`, 'high', 'seo', [entry.url], 'Add a self-referencing canonical URL.');
    }
  }

  private checkH1Entry(entry: SiteInventoryEntry, crawl: any): void {
    if (!crawl?.headings?.some((h: any) => h.tag === 'h1')) {
      this.addFinding('missing_h1', 'Missing H1 Heading', `Page "${entry.url}" has no H1 tag.`, 'high', 'seo', [entry.url], 'Add a single, descriptive H1 tag.');
    }
  }

  private checkAltTextEntry(entry: SiteInventoryEntry, crawl: any): void {
    if (crawl?.imageAltCoverage?.withoutAlt > 0) {
      this.addFinding('missing_alt_text', 'Missing Alt Text', `Images on "${entry.url}" lack alt text.`, 'medium', 'accessibility', [entry.url], 'Add descriptive alt text to all images.');
    }
  }

  private checkResponseTimeEntry(entry: SiteInventoryEntry, validation: any): void {
    if (validation?.responseTimeMs > 3000) {
      this.addFinding('slow_page', 'Slow Page Load', `Page "${entry.url}" loaded in ${validation.responseTimeMs}ms.`, 'high', 'performance', [entry.url], 'Optimize page load time.');
    }
  }

  private checkStructuredDataEntry(entry: SiteInventoryEntry, crawl: any): void {
    if (!crawl?.structuredDataTypes?.length) {
      this.addFinding('missing_structured_data', 'Missing Structured Data', `Page "${entry.url}" has no JSON-LD structured data.`, 'medium', 'structured_data', [entry.url], 'Add relevant schema.org structured data.');
    }
  }

  private checkOpenGraphEntry(entry: SiteInventoryEntry, crawl: any): void {
    const og = crawl?.ogTags || {};
    if (!og['og:title'] || !og['og:description']) {
      this.addFinding('missing_open_graph', 'Missing Open Graph Tags', `Page "${entry.url}" is missing OG tags.`, 'medium', 'metadata', [entry.url], 'Add og:title and og:description meta tags.');
    }
  }

  private checkTwitterCardEntry(entry: SiteInventoryEntry, crawl: any): void {
    if (!crawl?.twitterCard) {
      this.addFinding('missing_twitter_card', 'Missing Twitter Card', `Page "${entry.url}" has no Twitter Card meta tag.`, 'low', 'metadata', [entry.url], 'Add twitter:card meta tag.');
    }
  }

  private checkNoindexEntry(entry: SiteInventoryEntry, validation: any): void {
    if (validation?.metaRobots?.includes('noindex')) {
      this.addFinding('noindex_page', 'Noindex Page', `Page "${entry.url}" is set to noindex.`, 'medium', 'indexability', [entry.url], 'Remove noindex directive if page should be indexed.');
    }
  }

  private checkDuplicateTitlesEntries(entries: SiteInventoryEntry[]): void {
    const titleMap = new Map<string, string[]>();
    for (const entry of entries) {
      const title = entry.title?.toLowerCase().trim();
      if (!title) continue;
      const existing = titleMap.get(title) || [];
      existing.push(entry.url);
      titleMap.set(title, existing);
    }
    for (const [title, urls] of titleMap) {
      if (urls.length > 1) {
        this.addFinding('duplicate_titles', 'Duplicate Titles', `${urls.length} pages share the title "${title}".`, 'high', 'seo', urls, 'Ensure unique title tags.');
      }
    }
  }

  private checkBrokenLinks(entries: SiteInventoryEntry[], validations: Map<string, any>): void {
    const broken: string[] = [];
    for (const [url, validation] of validations) {
      if (validation?.httpStatus === 404 || validation?.httpStatus === 0) broken.push(url);
    }
    if (broken.length > 0) {
      this.addFinding('broken_links', 'Broken Links', `${broken.length} pages returned error status codes.`, 'critical', 'broken_links', broken, 'Fix or redirect broken pages.');
    }
  }

  private checkOrphanPages(entries: SiteInventoryEntry[]): void {
    const discoveredFromSources = new Map<string, Set<string>>();
    for (const entry of entries) {
      for (const source of entry.discoveredFrom) {
        if (!discoveredFromSources.has(entry.url)) discoveredFromSources.set(entry.url, new Set());
        discoveredFromSources.get(entry.url)!.add(source);
      }
    }
    const orphaned: string[] = [];
    for (const [url, sources] of discoveredFromSources) {
      if (sources.has('sitemap') && !sources.has('navigation') && !sources.has('router') && !sources.has('cms_property')) {
        orphaned.push(url);
      }
    }
    if (orphaned.length > 0) {
      this.addFinding('orphan_pages', 'Orphan Pages', `${orphaned.length} pages exist in sitemap but have no navigation link.`, 'medium', 'internal_linking', orphaned, 'Add navigation links.');
    }
  }

  private addFinding(
    id: string, title: string, description: string,
    severity: HealthFindingSeverity, category: HealthFindingCategory,
    affectedPages: string[], recommendation: string,
    affectedCount?: number
  ): void {
    this.findings.push({
      id: `${id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title,
      description,
      severity,
      category,
      affectedPages,
      affectedCount: affectedCount ?? affectedPages.length,
      recommendation,
      detectedAt: new Date().toISOString(),
    });
  }

  private buildReport(totalPages: number): WebsiteHealthReport {
    const categories = this.getCategoryScores();
    const overallScore = this.calculateOverallScore();

    return {
      id: `whr_${Date.now()}`,
      overall: overallScore,
      categories,
      findings: this.findings,
      totalPages,
      generatedAt: new Date().toISOString(),
      inventoryId: `inv_${Date.now()}`,
    };
  }

  private buildEmptyReport(): WebsiteHealthReport {
    return {
      id: `whr_${Date.now()}`,
      overall: { score: 100, label: 'good', findingCount: 0 },
      categories: {
        seo: { score: 100, label: 'good', findingCount: 0 },
        metadata: { score: 100, label: 'good', findingCount: 0 },
        structured_data: { score: 100, label: 'good', findingCount: 0 },
        performance: { score: 100, label: 'good', findingCount: 0 },
        accessibility: { score: 100, label: 'good', findingCount: 0 },
        internal_linking: { score: 100, label: 'good', findingCount: 0 },
      },
      findings: [],
      totalPages: 0,
      generatedAt: new Date().toISOString(),
      inventoryId: `inv_${Date.now()}`,
    };
  }

  private calculateOverallScore(): HealthScore {
    if (this.findings.length === 0) return { score: 100, label: 'good', findingCount: 0 };

    const severityWeights: Record<HealthFindingSeverity, number> = {
      critical: 20,
      high: 10,
      medium: 5,
      low: 2,
    };

    const deductions = this.findings.reduce((sum, f) => sum + (severityWeights[f.severity] || 3), 0);
    const score = Math.max(0, Math.min(100, 100 - deductions));

    return {
      score,
      label: score >= 80 ? 'good' : score >= 50 ? 'needs_improvement' : 'poor',
      findingCount: this.findings.length,
    };
  }

  private getCategoryScores(): Partial<Record<HealthFindingCategory, HealthScore>> {
    const categories: HealthFindingCategory[] = [
      'seo', 'performance', 'accessibility', 'indexability',
      'metadata', 'structured_data', 'broken_links', 'images',
      'internal_linking',
    ];

    const scores: Partial<Record<HealthFindingCategory, HealthScore>> = {};

    for (const cat of categories) {
      const catFindings = this.findings.filter(f => f.category === cat);
      const severityWeights: Record<HealthFindingSeverity, number> = {
        critical: 20, high: 10, medium: 5, low: 2,
      };
      const deductions = catFindings.reduce((sum, f) => sum + (severityWeights[f.severity] || 3), 0);
      const score = Math.max(0, Math.min(100, 100 - deductions));

      scores[cat] = {
        score,
        label: score >= 80 ? 'good' : score >= 50 ? 'needs_improvement' : 'poor',
        findingCount: catFindings.length,
      };
    }

    return scores;
  }
}
