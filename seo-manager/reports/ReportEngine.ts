import {
  ReportType, ReportMeta, ReportSection, SeoReport,
  WebsiteHealthReport, HealthFinding, HealthFindingCategory,
  SiteInventoryEntry,
} from '../../types';
import { SiteInventory } from '../inventory/SiteInventory';

interface ReportConfig {
  type: ReportType;
  title: string;
  includeFindings: boolean;
  includeInventory: boolean;
}

export class ReportEngine {
  private inventory: SiteInventory;
  private healthReport: WebsiteHealthReport | null = null;

  constructor(inventory: SiteInventory) {
    this.inventory = inventory;
  }

  setHealthReport(report: WebsiteHealthReport): void {
    this.healthReport = report;
  }

  async generateReport(type: ReportType): Promise<SeoReport> {
    switch (type) {
      case 'seo_report': return this.generateSeoReport();
      case 'health_report': return this.generateHealthReport();
      case 'broken_links': return this.generateBrokenLinkReport();
      case 'metadata': return this.generateMetadataReport();
      case 'image_audit': return this.generateImageAudit();
      case 'structured_data': return this.generateStructuredDataReport();
      case 'internal_linking': return this.generateInternalLinkingReport();
      default: return this.generateSeoReport();
    }
  }

  private generateSeoReport(): SeoReport {
    const entries = this.inventory.getAllEntries();
    const findings = this.getFindingsByCategory('seo');

    const sections: ReportSection[] = [
      {
        title: 'Title Tags',
        summary: `${findings.filter(f => f.id.includes('missing_title')).length} pages missing titles, ${findings.filter(f => f.id.includes('long_title')).length} with overly long titles`,
        affectedPages: findings.filter(f => f.id.includes('title')).flatMap(f => f.affectedPages),
        recommendations: ['Ensure every page has a unique, descriptive title tag under 60 characters'],
        data: { totalEntries: entries.length, findingsCount: findings.length },
      },
      {
        title: 'Meta Descriptions',
        summary: `${findings.filter(f => f.id.includes('description')).length} pages have description issues`,
        affectedPages: findings.filter(f => f.id.includes('description')).flatMap(f => f.affectedPages),
        recommendations: ['Add compelling meta descriptions under 160 characters for every page'],
        data: {},
      },
      {
        title: 'Canonical URLs',
        summary: `${findings.filter(f => f.id.includes('canonical')).length} pages missing canonical tags`,
        affectedPages: findings.filter(f => f.id.includes('canonical')).flatMap(f => f.affectedPages),
        recommendations: ['Add self-referencing canonical URLs to all pages'],
        data: {},
      },
      {
        title: 'Heading Structure',
        summary: `${findings.filter(f => f.id.includes('h1')).length} pages missing H1 tags`,
        affectedPages: findings.filter(f => f.id.includes('h1')).flatMap(f => f.affectedPages),
        recommendations: ['Ensure every page has exactly one H1 tag'],
        data: {},
      },
    ];

    return {
      meta: this.buildMeta('seo_report', 'SEO Report', entries.length, findings.length),
      sections,
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private generateHealthReport(): SeoReport {
    const entries = this.inventory.getAllEntries();
    const findings = this.getAllFindings();

    const categorySummaries: ReportSection[] = Object.entries(
      this.groupFindingsByCategory(findings)
    ).map(([category, catFindings]) => ({
      title: this.capitalize(category.replace(/_/g, ' ')),
      summary: `${catFindings.length} issues found`,
      affectedPages: [...new Set(catFindings.flatMap(f => f.affectedPages))],
      recommendations: [...new Set(catFindings.map(f => f.recommendation))],
      data: { severityDistribution: this.getSeverityDistribution(catFindings) },
    }));

    return {
      meta: this.buildMeta('health_report', 'Website Health Report', entries.length, findings.length),
      sections: categorySummaries,
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private generateBrokenLinkReport(): SeoReport {
    const findings = this.getFindingsByCategory('broken_links');
    const entries = this.inventory.getAllEntries();
    const brokenUrls = findings.flatMap(f => f.affectedPages);

    return {
      meta: this.buildMeta('broken_links', 'Broken Link Report', entries.length, brokenUrls.length),
      sections: [
        {
          title: 'Broken Pages',
          summary: `${brokenUrls.length} broken pages detected`,
          affectedPages: brokenUrls,
          recommendations: ['Fix or redirect broken pages to working URLs', 'Set up 301 redirects for removed content'],
          data: { totalBroken: brokenUrls.length, urls: brokenUrls },
        },
      ],
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private generateMetadataReport(): SeoReport {
    const entries = this.inventory.getAllEntries();
    const findings = this.getFindingsByCategory('metadata');

    return {
      meta: this.buildMeta('metadata', 'Metadata Report', entries.length, findings.length),
      sections: [
        {
          title: 'Meta Description Issues',
          summary: `${findings.filter(f => f.id.includes('description')).length} pages with description issues`,
          affectedPages: findings.filter(f => f.id.includes('description')).flatMap(f => f.affectedPages),
          recommendations: ['Add meta descriptions to all pages', 'Keep descriptions under 160 characters'],
          data: {},
        },
        {
          title: 'Open Graph Issues',
          summary: `${findings.filter(f => f.id.includes('open_graph')).length} pages missing OG tags`,
          affectedPages: findings.filter(f => f.id.includes('open_graph')).flatMap(f => f.affectedPages),
          recommendations: ['Add Open Graph tags for social sharing'],
          data: {},
        },
        {
          title: 'Twitter Card Issues',
          summary: `${findings.filter(f => f.id.includes('twitter_card')).length} pages missing Twitter Cards`,
          affectedPages: findings.filter(f => f.id.includes('twitter_card')).flatMap(f => f.affectedPages),
          recommendations: ['Add Twitter Card meta tags'],
          data: {},
        },
      ],
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private generateImageAudit(): SeoReport {
    const entries = this.inventory.getAllEntries();
    const findings = this.getFindingsByCategory('images');
    const altTextFindings = this.getFindingsByCategory('accessibility').filter(f => f.id.includes('alt_text'));

    return {
      meta: this.buildMeta('image_audit', 'Image Audit Report', entries.length, findings.length + altTextFindings.length),
      sections: [
        {
          title: 'Missing Alt Text',
          summary: `${altTextFindings.length} pages with images missing alt text`,
          affectedPages: altTextFindings.flatMap(f => f.affectedPages),
          recommendations: ['Add descriptive alt text to all images'],
          data: {},
        },
      ],
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private generateStructuredDataReport(): SeoReport {
    const entries = this.inventory.getAllEntries();
    const findings = this.getFindingsByCategory('structured_data');

    return {
      meta: this.buildMeta('structured_data', 'Structured Data Report', entries.length, findings.length),
      sections: [
        {
          title: 'Missing Structured Data',
          summary: `${findings.length} pages missing JSON-LD structured data`,
          affectedPages: findings.flatMap(f => f.affectedPages),
          recommendations: ['Add relevant schema.org structured data to all pages'],
          data: {},
        },
      ],
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private generateInternalLinkingReport(): SeoReport {
    const entries = this.inventory.getAllEntries();
    const findings = this.getFindingsByCategory('internal_linking');

    return {
      meta: this.buildMeta('internal_linking', 'Internal Linking Report', entries.length, findings.length),
      sections: [
        {
          title: 'Orphan Pages',
          summary: `${findings.filter(f => f.id.includes('orphan')).length} orphan pages detected`,
          affectedPages: findings.filter(f => f.id.includes('orphan')).flatMap(f => f.affectedPages),
          recommendations: ['Add navigation links to orphaned pages', 'Ensure all pages are reachable within 3 clicks from homepage'],
          data: {},
        },
      ],
      health: this.healthReport || this.buildEmptyHealth(entries.length),
    };
  }

  private getFindingsByCategory(category: HealthFindingCategory): HealthFinding[] {
    if (!this.healthReport) return [];
    return this.healthReport.findings.filter(f => f.category === category);
  }

  private getAllFindings(): HealthFinding[] {
    return this.healthReport?.findings || [];
  }

  private groupFindingsByCategory(findings: HealthFinding[]): Partial<Record<HealthFindingCategory, HealthFinding[]>> {
    const groups: Partial<Record<HealthFindingCategory, HealthFinding[]>> = {};
    for (const f of findings) {
      if (!groups[f.category]) groups[f.category] = [];
      groups[f.category]!.push(f);
    }
    return groups;
  }

  private getSeverityDistribution(findings: HealthFinding[]): Record<string, number> {
    const dist: Record<string, number> = { critical: 0, high: 0, medium: 0, low: 0 };
    for (const f of findings) {
      dist[f.severity] = (dist[f.severity] || 0) + 1;
    }
    return dist;
  }

  private buildMeta(type: ReportType, title: string, pageCount: number, findingCount: number): ReportMeta {
    return {
      id: `${type}_${Date.now()}`,
      type,
      title,
      generatedAt: new Date().toISOString(),
      pageCount,
      findingCount,
    };
  }

  private buildEmptyHealth(totalPages: number): WebsiteHealthReport {
    return {
      id: `whr_${Date.now()}`,
      overall: { score: 0, label: 'poor', findingCount: 0 },
      categories: {},
      findings: [],
      totalPages,
      generatedAt: new Date().toISOString(),
      inventoryId: `inv_${Date.now()}`,
    };
  }

  private capitalize(s: string): string {
    return s.replace(/\b\w/g, c => c.toUpperCase());
  }
}
