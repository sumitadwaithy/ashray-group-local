import { PageValidation, SiteInventoryEntry } from '../../types';

interface ValidationConfig {
  timeout: number;
  userAgent: string;
}

const DEFAULT_CONFIG: ValidationConfig = {
  timeout: 15000,
  userAgent: 'WebsiteIntelligence/1.0',
};

export class UrlValidator {
  private config: ValidationConfig;
  private cache = new Map<string, PageValidation>();

  constructor(config: Partial<ValidationConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  async validate(entry: SiteInventoryEntry): Promise<PageValidation> {
    const cached = this.cache.get(entry.url);
    if (cached) return cached;

    const url = entry.url.startsWith('/')
      ? `${window.location.origin}${entry.url}`
      : entry.url;

    const result = await this.fetchWithMetrics(url);
    this.cache.set(entry.url, result);
    return result;
  }

  async validateBatch(entries: SiteInventoryEntry[], concurrency = 4): Promise<Map<string, PageValidation>> {
    const results = new Map<string, PageValidation>();
    let index = 0;

    const worker = async () => {
      while (index < entries.length) {
        const entry = entries[index++];
        try {
          const validation = await this.validate(entry);
          results.set(entry.url, validation);
        } catch {
          results.set(entry.url, {
            httpStatus: 0,
            responseTimeMs: 0,
            canonicalUrl: '',
            metaRobots: '',
            indexable: false,
            contentType: '',
            htmlSize: 0,
            validationTimestamp: new Date().toISOString(),
          });
        }
      }
    };

    await Promise.all(Array.from({ length: concurrency }).map(() => worker()));
    return results;
  }

  isIndexable(validation: PageValidation): boolean {
    if (validation.httpStatus >= 400) return false;
    if (validation.metaRobots.includes('noindex')) return false;
    return true;
  }

  shouldSkipScore(validation: PageValidation): boolean {
    return [404, 410, 500].includes(validation.httpStatus);
  }

  getValidationSummary(validations: PageValidation[]): {
    total: number;
    valid: number;
    notFound: number;
    serverError: number;
    redirects: number;
    avgResponseTime: number;
  } {
    const notFound = validations.filter(v => v.httpStatus === 404).length;
    const serverError = validations.filter(v => v.httpStatus >= 500).length;
    const redirects = validations.filter(v => v.httpStatus >= 300 && v.httpStatus < 400).length;
    const valid = validations.filter(v => v.httpStatus === 200).length;

    const responseTimes = validations
      .filter(v => v.responseTimeMs > 0)
      .map(v => v.responseTimeMs);

    const avgResponseTime = responseTimes.length
      ? Math.round(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length)
      : 0;

    return { total: validations.length, valid, notFound, serverError, redirects, avgResponseTime };
  }

  invalidateCache(url?: string): void {
    if (url) {
      this.cache.delete(url);
    } else {
      this.cache.clear();
    }
  }

  private async fetchWithMetrics(url: string): Promise<PageValidation> {
    const start = performance.now();

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), this.config.timeout);

      const res = await fetch(url, {
        signal: controller.signal,
        redirect: 'follow',
        headers: { 'User-Agent': this.config.userAgent },
      });

      clearTimeout(timeout);
      const responseTimeMs = Math.round(performance.now() - start);
      const html = await res.text();

      let canonicalUrl = '';
      let metaRobots = '';
      let contentType = '';

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      canonicalUrl = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || url;
      metaRobots = doc.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
      contentType = res.headers.get('content-type') || '';

      const redirectTarget = res.redirected ? res.url : undefined;

      return {
        httpStatus: res.status,
        responseTimeMs,
        canonicalUrl,
        metaRobots,
        indexable: res.status === 200 && !metaRobots.includes('noindex'),
        redirectTarget,
        contentType,
        htmlSize: html.length,
        validationTimestamp: new Date().toISOString(),
      };
    } catch {
      return {
        httpStatus: 0,
        responseTimeMs: Math.round(performance.now() - start),
        canonicalUrl: '',
        metaRobots: '',
        indexable: false,
        contentType: '',
        htmlSize: 0,
        validationTimestamp: new Date().toISOString(),
      };
    }
  }
}

export { type ValidationConfig };
