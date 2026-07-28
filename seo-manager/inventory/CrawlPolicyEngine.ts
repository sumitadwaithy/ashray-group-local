import { CrawlPolicy } from '../../types';

interface ExclusionRule {
  pattern: RegExp;
  reason: string;
}

const EXCLUSION_RULES: ExclusionRule[] = [
  { pattern: /^\/admin(\/|$)/, reason: 'Internal admin route — not public-facing' },
  { pattern: /^\/api(\/|$)/, reason: 'API endpoint — not a crawlable page' },
  { pattern: /^\/cms(\/|$)/, reason: 'CMS data directory — not a page' },
  { pattern: /^\/editor(\/|$)/, reason: 'Content editor — internal tool' },
  { pattern: /^\/settings(\/|$)/, reason: 'Application settings — internal' },
  { pattern: /^\/dashboard(\/|$)/, reason: 'Dashboard — internal route' },
  { pattern: /^\/seo-manager(\/|$)/, reason: 'SEO Manager — internal tool' },
  { pattern: /^\/debug(\/|$)/, reason: 'Debug route — not public' },
  { pattern: /^\/dev(\/|$)/, reason: 'Development route — not public' },
  { pattern: /^\/preview(\/|$)/, reason: 'Preview route — not public' },
  { pattern: /^\/private(\/|$)/, reason: 'Private route — not public' },
  { pattern: /^\/internal(\/|$)/, reason: 'Internal route — not public' },
  { pattern: /^\/_(\/|$)/, reason: 'Underscore-prefixed internal route' },
  { pattern: /^\/search(\/|$)/, reason: 'Search page — dynamic query results, not crawlable' },
];

const PUBLIC_PAGES: Record<string, string> = {
  '/': 'Home page',
  '/properties': 'Property listing',
  '/blog': 'Blog listing',
  '/agents': 'Agents page',
  '/contact': 'Contact page',
  '/client-login': 'Client portal login',
  '/faq': 'FAQs page',
  '/about': 'About page',
  '/privacy': 'Privacy policy',
  '/terms': 'Terms and conditions',
  '/refund': 'Refund policy',
  '/cookies': 'Cookie policy',
  '/disclaimer': 'Disclaimer',
};

export class CrawlPolicyEngine {
  private rules: ExclusionRule[];

  constructor(customRules?: ExclusionRule[]) {
    this.rules = [...EXCLUSION_RULES, ...(customRules || [])];
  }

  evaluate(url: string): CrawlPolicy {
    const path = this.extractPath(url);

    if (PUBLIC_PAGES[path] !== undefined) {
      return {
        isPublic: true,
        allowIndex: true,
        allowCrawl: true,
        includeInSitemap: true,
      };
    }

    if (path.startsWith('/property/')) {
      return {
        isPublic: true,
        allowIndex: true,
        allowCrawl: true,
        includeInSitemap: true,
      };
    }

    if (path.startsWith('/blog/')) {
      return {
        isPublic: true,
        allowIndex: true,
        allowCrawl: true,
        includeInSitemap: true,
      };
    }

    for (const rule of this.rules) {
      if (rule.pattern.test(path)) {
        return {
          isPublic: false,
          allowIndex: false,
          allowCrawl: false,
          includeInSitemap: false,
          exclusionReason: rule.reason,
        };
      }
    }

    return {
      isPublic: true,
      allowIndex: true,
      allowCrawl: true,
      includeInSitemap: true,
    };
  }

  isPublic(url: string): boolean {
    return this.evaluate(url).isPublic;
  }

  includeInSitemap(url: string): boolean {
    return this.evaluate(url).includeInSitemap;
  }

  getPublicPages(urls: string[]): string[] {
    return urls.filter(u => this.isPublic(u));
  }

  getExcludedPages(urls: string[]): { url: string; reason: string }[] {
    return urls
      .map(u => ({ url: u, policy: this.evaluate(u) }))
      .filter(({ policy }) => !policy.isPublic)
      .map(({ url, policy }) => ({ url, reason: policy.exclusionReason || 'Unknown' }));
  }

  addRule(pattern: RegExp, reason: string): void {
    this.rules.push({ pattern, reason });
  }

  private extractPath(url: string): string {
    try {
      return new URL(url).pathname;
    } catch {
      return url.startsWith('/') ? url : `/${url}`;
    }
  }
}

export const crawlPolicy = new CrawlPolicyEngine();
