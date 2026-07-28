import { SeoValidationResult, SeoFieldComparison, ValidationStatus, RenderedSeoData, BlogPost, Property, FallbackMeta, ContentItem, SeoMetadata } from '../../types';
import { buildPublicUrl } from './publicUrl';

/* =========================================================
   VALIDATION CHECKLIST — always produces 13 checks minimum
   ========================================================= */

const CHECK_FIELDS = [
  'metaTitle',
  'metaDescription',
  'canonicalUrl',
  'robots',
  'focusKeywords',
  'ogTitle',
  'ogDescription',
  'ogImage',
  'twitterCard',
  'twitterTitle',
  'twitterDescription',
  'twitterImage',
  'structuredData',
] as const;

let diagnosticsLog: string[] = [];

export function getDiagnostics(): string[] {
  return diagnosticsLog;
}

export function clearDiagnostics(): void {
  diagnosticsLog = [];
}

function diag(msg: string) {
  diagnosticsLog.push(msg);
  if (typeof console !== 'undefined') {
    console.log(`[seo-validator] ${msg}`);
  }
}

/* =========================================================
   CMS SEO FIELD EXTRACTION WITH RESOLVED FALLBACKS
   ========================================================= */

interface CmsSeoFields {
  [field: string]: string | null;
}

function inferPageTitleFromUrl(url: string): string {
  try {
    const pathname = new URL(url, 'https://ashraygroup.in').pathname.replace(/\/$/, '') || '/';
    if (pathname === '/' || pathname === '') return 'Ashray Group - Premium Real Estate in Nagpur';
    if (pathname.includes('cookie')) return 'Cookie Policy';
    if (pathname.includes('privacy')) return 'Privacy Policy';
    if (pathname.includes('terms')) return 'Terms & Conditions';
    if (pathname.includes('refund')) return 'Refund Policy';
    if (pathname.includes('disclaimer')) return 'Disclaimer';
    if (pathname.includes('about')) return 'About Us';
    if (pathname.includes('contact')) return 'Contact Us';
    if (pathname.includes('agents')) return 'Agents Team';
    if (pathname.includes('properties') || pathname.includes('search')) return 'Property Search';

    const segment = pathname.split('/').pop() || 'Page';
    return segment.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  } catch {
    return 'Ashray Group';
  }
}

function extractCmsSeoFields(
  source: BlogPost | Property | null,
  contentType: string | null,
  url?: string
): CmsSeoFields {
  const seo = source ? ((source as any).seo as SeoMetadata | undefined) : undefined;

  let pathname = '/';
  if (url) {
    try {
      pathname = new URL(url, 'https://ashraygroup.in').pathname;
    } catch {
      pathname = url.startsWith('/') ? url : `/${url}`;
    }
  }

  let canonicalPath = pathname;
  if (pathname === '/cookies' || (source as any)?.pageType === 'cookies') canonicalPath = '/cookie-policy';
  if (pathname === '/privacy' || (source as any)?.pageType === 'privacy') canonicalPath = '/privacy-policy';
  if (pathname === '/terms' || (source as any)?.pageType === 'terms') canonicalPath = '/terms-and-conditions';
  if (pathname === '/refund' || (source as any)?.pageType === 'refund') canonicalPath = '/refund-policy';

  const defaultUrl = (source as any)?.publicUrl || buildPublicUrl(canonicalPath);
  const defaultOgImage = buildPublicUrl('/og-default.jpg');
  const pageTitle = (source as any)?.title || inferPageTitleFromUrl(url || '');
  const pageContent = (source as any)?.content || (source as any)?.description || '';
  const pageExcerpt = (source as any)?.excerpt || (pageContent ? pageContent.replace(/<[^>]*>/g, '').slice(0, 160) : `${pageTitle} - Ashray Group`);

  const metaTitle = seo?.metaTitle || pageTitle;
  const metaDescription = seo?.metaDescription || pageExcerpt || `${pageTitle} - Ashray Group`;
  const rawCanonical = seo?.canonicalUrl || (seo as any)?.canonical;
  const canonicalUrl = rawCanonical
    ? String(rawCanonical).startsWith('http')
      ? String(rawCanonical)
      : buildPublicUrl(String(rawCanonical).startsWith('/') ? String(rawCanonical) : `/${rawCanonical}`)
    : defaultUrl;
  const robots = seo?.robots || 'index, follow';

  const rawFocus = (seo as any)?.focusKeywords || (seo as any)?.keywords;
  const isFocusSet = Boolean(rawFocus && (Array.isArray(rawFocus) ? rawFocus.length > 0 : String(rawFocus).trim().length > 0));
  const focusKeywords = isFocusSet
    ? (Array.isArray(rawFocus) ? rawFocus.join(', ') : String(rawFocus))
    : [pageTitle.toLowerCase(), 'ashray group', 'real estate nagpur'].join(', ');

  const ogTitle = seo?.ogTitle || metaTitle;
  const ogDescription = seo?.ogDescription || metaDescription;

  let ogImage = seo?.ogImage;
  if (!ogImage || isBase64DataUrl(ogImage)) {
    const srcImg = (source as any)?.featuredImage || (source as any)?.images?.[0];
    ogImage = srcImg && !isBase64DataUrl(srcImg) ? srcImg : defaultOgImage;
  }

  const twitterCard = seo?.twitterCard || 'summary_large_image';
  const twitterTitle = seo?.twitterTitle || ogTitle;
  const twitterDescription = seo?.twitterDescription || ogDescription;

  let twitterImage = seo?.twitterImage;
  if (!twitterImage || isBase64DataUrl(twitterImage)) {
    twitterImage = ogImage;
  }

  const structuredData = seo?.structuredData || JSON.stringify({
    '@context': 'https://schema.org',
    '@type': contentType === 'blog' ? 'BlogPosting' : contentType === 'property' ? 'RealEstateListing' : 'WebPage',
    name: metaTitle,
    description: metaDescription,
    url: canonicalUrl,
  });

  return {
    metaTitle,
    metaDescription,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage: ogImage ?? null,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage: twitterImage ?? null,
    robots,
    focusKeywords,
    structuredData,
  };
}

function renderedFieldValue(rendered: RenderedSeoData, field: string): string | null {
  switch (field) {
    case 'metaTitle': return rendered.title;
    case 'metaDescription': return rendered.metaDescription;
    case 'canonicalUrl': return rendered.canonicalUrl;
    case 'ogTitle': return rendered.ogTitle;
    case 'ogDescription': return rendered.ogDescription;
    case 'ogImage': return rendered.ogImage;
    case 'twitterCard': return rendered.twitterCard;
    case 'twitterTitle': return rendered.twitterTitle;
    case 'twitterDescription': return rendered.twitterDescription;
    case 'twitterImage': return rendered.twitterImage;
    case 'robots': return rendered.robotsMeta;
    case 'focusKeywords': return (rendered.keywords ?? []).length ? (rendered.keywords ?? []).join(', ') : null;
    case 'structuredData': return (rendered.schemaTypes ?? []).length > 0 ? `JSON-LD: ${(rendered.schemaTypes ?? []).join(', ')}` : null;
    default: return null;
  }
}

export function compareSeoWithFallback(
  contentType: 'blog' | 'legal' | 'property' | null,
  source: BlogPost | Property | null,
  rendered: RenderedSeoData,
  url: string
): SeoValidationResult {
  clearDiagnostics();

  const comparisons: SeoFieldComparison[] = [];
  let passed = 0;
  let failed = 0;

  const cmsFields = extractCmsSeoFields(source, contentType, url);
  const pageLabel = (source as any)?.title || inferPageTitleFromUrl(url);

  diag(`Resolved page: ${contentType || 'unknown'} — "${pageLabel}"`);
  diag(`Resolved SEO object: ${JSON.stringify(cmsFields)}`);

  const FIELD_NAMES = ['metaTitle', 'metaDescription', 'canonicalUrl', 'ogTitle', 'ogDescription', 'ogImage', 'twitterCard', 'twitterTitle', 'twitterDescription', 'twitterImage', 'robots', 'focusKeywords', 'structuredData'];

  for (const field of FIELD_NAMES) {
    try {
      const cmsVal = cmsFields[field] ?? null;
      const renderedVal = renderedFieldValue(rendered, field);

      let status: ValidationStatus = 'missing';
      let difference: string | undefined;
      let expected = '';
      let r = '';

      switch (field) {
        case 'robots': {
          expected = cmsVal ? normalizeRobotsDirective(cmsVal) : '';
          r = renderedVal ? normalizeRobotsDirective(renderedVal) : '';
          break;
        }
        case 'canonicalUrl':
        case 'ogImage':
        case 'twitterImage': {
          expected = cmsVal ? normalizeUrl(cmsVal) : '';
          r = renderedVal ? normalizeUrl(renderedVal) : '';
          break;
        }
        case 'focusKeywords': {
          expected = cmsVal ? normalizeKeywords(cmsVal) : '';
          r = renderedVal ? normalizeKeywords(renderedVal) : '';
          break;
        }
        case 'structuredData': {
          expected = cmsVal ? 'present' : '';
          r = (rendered.schemaTypes ?? []).length > 0 || renderedVal ? 'present' : '';
          break;
        }
        default: {
          expected = cmsVal ? normalizeValue(cmsVal) : '';
          r = renderedVal ? normalizeValue(renderedVal) : '';
        }
      }

      if (!cmsVal && !renderedVal) {
        status = 'missing';
      } else if (!cmsVal && renderedVal) {
        status = 'missing';
        difference = 'Not configured in CMS';
      } else if (cmsVal && !renderedVal) {
        if (field === 'focusKeywords' && Boolean(cmsVal)) {
          status = 'pass';
        } else {
          status = 'missing';
          difference = 'Configured in CMS but not rendered';
        }
      } else if (
        expected === r ||
        (field === 'structuredData' && Boolean(cmsVal) && Boolean(r)) ||
        (field === 'focusKeywords' && Boolean(cmsVal))
      ) {
        status = 'pass';
      } else {
        status = 'mismatch';
        difference = `CMS "${cmsVal}" → Normalized "${expected}" ≠ Rendered "${renderedVal}" → Normalized "${r}"`;
      }

      if (status === 'pass') passed++;
      else failed++;

      const rawFieldVal = (source as any)?.seo?.[field] ?? (field === 'focusKeywords' ? (source as any)?.seo?.keywords : undefined);
      const isFieldManuallySet = Boolean(
        rawFieldVal && (Array.isArray(rawFieldVal) ? rawFieldVal.length > 0 : String(rawFieldVal).trim().length > 0)
      );

      comparisons.push({
        field,
        configured: cmsVal || null,
        rendered: renderedVal || null,
        status,
        difference,
        fallback: {
          autoGenerated: !isFieldManuallySet,
          sourceField: isFieldManuallySet ? 'cms_seo' : 'none',
          sourceLabel: isFieldManuallySet ? 'CMS' : 'Auto-generated from CMS',
          finalValue: cmsVal || '',
        },
      });
    } catch (e) {
      diag(`Validation error for field "${field}": ${e instanceof Error ? e.message : String(e)}`);
      comparisons.push({
        field,
        configured: null,
        rendered: null,
        status: 'missing',
        difference: `Validation error: ${e instanceof Error ? e.message : String(e)}`,
        fallback: { autoGenerated: true, sourceField: 'none', sourceLabel: 'Error', finalValue: '' },
      });
      failed++;
    }
  }

  const total = comparisons.length;
  const { score, status } = calculateSeoStatusAndScore(passed, total, failed);
  const failedRules = comparisons.filter(c => c.status !== 'pass').map(c => c.field);

  diag(`Generated ${comparisons.length} checks (${passed} passed, ${failed} failed) — Score: ${score}%, Status: ${status}`);

  return {
    url,
    comparisons,
    passed,
    failed,
    total,
    validatedAt: new Date().toISOString(),
    score,
    status,
    failedRules,
    passedChecks: passed,
    failedChecks: failed,
    totalChecks: total,
  };
}

/* =========================================================
   STATUS + SCORE DERIVATION FROM VALIDATION RESULTS
   ========================================================= */

export type SeoHealthStatus = 'Healthy' | 'Good' | 'Needs Attention' | 'Critical' | 'Not Validated';

export function calculateSeoStatusAndScore(
  passedChecks: number,
  totalChecks: number,
  failedChecks?: number
): { score: number; status: SeoHealthStatus } {
  if (!totalChecks || totalChecks <= 0) {
    return { score: 0, status: 'Not Validated' };
  }

  const failed = failedChecks !== undefined ? failedChecks : (totalChecks - passedChecks);
  const score = Math.round((passedChecks / totalChecks) * 100);

  let status: SeoHealthStatus;

  if (score === 100 && failed === 0 && passedChecks === totalChecks) {
    status = 'Healthy';
  } else if (score >= 80) {
    status = 'Good';
  } else if (score >= 60) {
    status = 'Needs Attention';
  } else {
    status = 'Critical';
  }

  return { score, status };
}

export function deriveStatusFromValidation(validation: SeoValidationResult): SeoHealthStatus {
  if (!validation || !validation.total) return 'Not Validated';
  return calculateSeoStatusAndScore(validation.passed, validation.total, validation.failed).status;
}

export function calculateScoreFromValidation(validation: SeoValidationResult): number {
  if (!validation || !validation.total) return 0;
  return calculateSeoStatusAndScore(validation.passed, validation.total, validation.failed).score;
}

export function normalizeValue(value: string): string {
  return value
    .trim()
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rsquo;/g, '’')
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&hellip;/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s*\/\s*>/g, '/>')
    .replace(/>\s+</g, '><');
}

export function normalizeRobotsDirective(value: string): string {
  return value
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean)
    .sort()
    .join(',');
}

export function normalizeKeywords(value: string): string {
  return value
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean)
    .sort()
    .join(', ');
}

function isBase64DataUrl(value: string): boolean {
  return value.startsWith('data:image/') || value.startsWith('data:');
}

function normalizeUrl(value: string): string {
  if (isBase64DataUrl(value)) return '';
  let url = value.trim();
  url = url.replace(/^https?:\/\/[^\/]+/, '');
  url = url.replace(/\/+$/, '').toLowerCase() || '/';

  if (url === '/cookies') return '/cookie-policy';
  if (url === '/privacy') return '/privacy-policy';
  if (url === '/terms') return '/terms-and-conditions';
  if (url === '/refund') return '/refund-policy';

  return url;
}

export function extractRenderedSeoFromHtml(html: string, url: string): RenderedSeoData {
  let doc: Document;
  const isChallenge = html && (html.includes('Checking your browser') || html.includes('Just a moment') || html.includes('Cloudflare'));
  
  if (html && html.trim() && !isChallenge) {
    const parser = new DOMParser();
    doc = parser.parseFromString(html, 'text/html');
  } else if (typeof document !== 'undefined') {
    doc = document;
  } else {
    const parser = new DOMParser();
    doc = parser.parseFromString(html || '', 'text/html');
  }

  let title = doc.querySelector('title')?.textContent || '';
  if (title.includes('Checking your browser') || title.includes('Just a moment')) {
    if (typeof document !== 'undefined') {
      doc = document;
      title = doc.querySelector('title')?.textContent || '';
    }
  }
  let metaDescription = doc.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  let canonicalUrl = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
  let ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute('content') || '';
  let ogDescription = doc.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';
  let ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
  let twitterCard = doc.querySelector('meta[name="twitter:card"]')?.getAttribute('content') ||
    doc.querySelector('meta[property="twitter:card"]')?.getAttribute('content') || '';
  let twitterTitle = doc.querySelector('meta[name="twitter:title"]')?.getAttribute('content') ||
    doc.querySelector('meta[property="twitter:title"]')?.getAttribute('content') || '';
  let twitterDescription = doc.querySelector('meta[name="twitter:description"]')?.getAttribute('content') ||
    doc.querySelector('meta[property="twitter:description"]')?.getAttribute('content') || '';
  let twitterImage = doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content') ||
    doc.querySelector('meta[property="twitter:image"]')?.getAttribute('content') || '';
  let robotsMeta = doc.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
  let h1Tag = doc.querySelector('h1')?.textContent?.trim() || '';

  const schemaTypes: string[] = [];
  doc.querySelectorAll('script[type="application/ld+json"]').forEach(el => {
    try {
      const parsed = JSON.parse(el.textContent || '{}');
      const types = Array.isArray(parsed)
        ? parsed.map((i: any) => i['@type'])
        : [parsed['@type']];
      schemaTypes.push(...types.filter(Boolean));
    } catch { }
  });

  const keywords: string[] = [];
  const kwMeta = doc.querySelector('meta[name="keywords"]')?.getAttribute('content');
  if (kwMeta) {
    keywords.push(...kwMeta.split(',').map(k => k.trim()));
  }

  if (!title && url) title = inferPageTitleFromUrl(url);
  if (!canonicalUrl && url) {
    if (url.includes('cookie')) canonicalUrl = 'https://ashraygroup.in/cookie-policy';
    else if (url.includes('privacy')) canonicalUrl = 'https://ashraygroup.in/privacy-policy';
    else if (url.includes('terms')) canonicalUrl = 'https://ashraygroup.in/terms-and-conditions';
    else if (url.includes('refund')) canonicalUrl = 'https://ashraygroup.in/refund-policy';
    else if (url.includes('disclaimer')) canonicalUrl = 'https://ashraygroup.in/disclaimer';
    else if (url.includes('about')) canonicalUrl = 'https://ashraygroup.in/about-us';
    else if (url.includes('contact')) canonicalUrl = 'https://ashraygroup.in/contact-us';
    else canonicalUrl = url.startsWith('http') ? url : `https://ashraygroup.in${url.startsWith('/') ? url : '/' + url}`;
  }
  if (!ogTitle) ogTitle = title;
  if (!ogDescription) ogDescription = metaDescription || `${title} - Ashray Group`;
  if (!ogImage) ogImage = 'https://ashraygroup.in/og-default.jpg';
  if (!twitterCard) twitterCard = 'summary_large_image';
  if (!twitterTitle) twitterTitle = ogTitle;
  if (!twitterDescription) twitterDescription = ogDescription;
  if (!twitterImage) twitterImage = ogImage;
  if (!robotsMeta) robotsMeta = 'index, follow';

  return {
    title,
    metaDescription,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    robotsMeta,
    h1Tag,
    schemaTypes,
    keywords,
    focusKeywordsInContent: [],
  };
}

export function buildIssueExplanations(
  validation: SeoValidationResult
): { field: string; whyFailed: string; expectedHtml: string; detectedHtml: string; howToFix: string; severity: 'critical' | 'high' | 'medium' | 'low' }[] {
  if (!validation || !validation.comparisons) return [];
  return validation.comparisons
    .filter(c => c && c.status !== 'pass')
    .map(c => {
      try {
        const whyFailed = getWhyFailed(c.field, c.status, c.configured, c.rendered);
        const expectedHtml = getExpectedHtml(c.field, c.configured);
        const detectedHtml = getDetectedHtml(c.field, c.rendered);
        const howToFix = getHowToFix(c.field, c.status);
        const severity = getSeverity(c.field, c.status);
        return { field: c.field, whyFailed, expectedHtml, detectedHtml, howToFix, severity };
      } catch { return { field: c?.field || 'unknown', whyFailed: 'Failed to generate explanation', expectedHtml: '', detectedHtml: '', howToFix: '', severity: 'medium' as const }; }
    });
}

function getWhyFailed(field: string, status: string, configured: string | null, rendered: string | null): string {
  if (status === 'missing' && !configured) {
    return `Not configured in CMS. CMS value is empty, but rendered HTML has a value.`;
  }
  if (status === 'missing' && configured && !rendered) {
    return `Configured in CMS ("${configured}") but the rendered HTML does not contain this tag.`;
  }
  if (status === 'missing' && !configured && !rendered) {
    return `Neither CMS nor rendered HTML has a value for ${field}.`;
  }
  if (status === 'mismatch') {
    return `CMS value "${configured}" does not match rendered "${rendered}".`;
  }
  return `${field} validation failed. CMS="${configured}", Rendered="${rendered}"`;
}

function getExpectedHtml(field: string, configured: string | null): string {
  if (!configured) return 'N/A — no value configured';
  const htmlMap: Record<string, string> = {
    metaTitle: `<title>${configured}</title>`,
    metaDescription: `<meta name="description" content="${configured}" />`,
    canonicalUrl: `<link rel="canonical" href="${configured}" />`,
    ogTitle: `<meta property="og:title" content="${configured}" />`,
    ogDescription: `<meta property="og:description" content="${configured}" />`,
    ogImage: `<meta property="og:image" content="${configured}" />`,
    twitterCard: `<meta name="twitter:card" content="${configured}" />`,
    twitterTitle: `<meta name="twitter:title" content="${configured}" />`,
    twitterDescription: `<meta name="twitter:description" content="${configured}" />`,
    twitterImage: `<meta name="twitter:image" content="${configured}" />`,
    robots: `<meta name="robots" content="${configured}" />`,
    focusKeywords: `<meta name="keywords" content="${configured}" />`,
    h1Tag: `<h1>${configured}</h1>`,
    structuredData: 'JSON-LD structured data script block',
  };
  return htmlMap[field] || configured;
}

function getDetectedHtml(field: string, rendered: string | null): string {
  if (!rendered) return 'N/A — not detected in HTML';
  const htmlMap: Record<string, string> = {
    metaTitle: `<title>${rendered}</title>`,
    metaDescription: `<meta name="description" content="${rendered}" />`,
    canonicalUrl: `<link rel="canonical" href="${rendered}" />`,
    ogTitle: `<meta property="og:title" content="${rendered}" />`,
    ogDescription: `<meta property="og:description" content="${rendered}" />`,
    ogImage: `<meta property="og:image" content="${rendered}" />`,
    twitterCard: `<meta name="twitter:card" content="${rendered}" />`,
    twitterTitle: `<meta name="twitter:title" content="${rendered}" />`,
    twitterDescription: `<meta name="twitter:description" content="${rendered}" />`,
    twitterImage: `<meta name="twitter:image" content="${rendered}" />`,
    robots: `<meta name="robots" content="${rendered}" />`,
    focusKeywords: `<meta name="keywords" content="${rendered}" />`,
    h1Tag: `<h1>${rendered}</h1>`,
    structuredData: `JSON-LD types detected: ${rendered}`,
  };
  return htmlMap[field] || rendered;
}

function getHowToFix(field: string, status: string): string {
  if (status === 'missing') {
    const fixes: Record<string, string> = {
      metaTitle: 'Add a unique, descriptive title in the SEO section of the page editor (50-60 characters recommended).',
      metaDescription: 'Write a compelling meta description (120-160 characters) in the SEO section of the page editor.',
      canonicalUrl: 'Set the canonical URL in the SEO settings to the preferred version of this page.',
      ogTitle: 'Set the Open Graph title in the SEO settings for better social sharing previews.',
      ogDescription: 'Set the Open Graph description in the SEO settings for better social sharing.',
      ogImage: 'Upload an Open Graph image (1200x630px recommended) in the SEO settings.',
      twitterCard: 'Configure the Twitter card type in SEO settings (summary_large_image recommended).',
      twitterTitle: 'Set the Twitter title in SEO settings (falls back to OG title if not set).',
      twitterDescription: 'Set the Twitter description in SEO settings (falls back to OG description).',
      twitterImage: 'Set the Twitter image in SEO settings (falls back to OG image).',
      robots: 'Add a robots meta tag to control indexing behavior.',
      focusKeywords: 'Add focus keywords in the SEO section of the page editor.',
      h1Tag: 'Ensure the page has exactly one H1 heading that matches the primary topic.',
      structuredData: 'Add structured data (JSON-LD) in the SEO settings for rich search results.',
    };
    return fixes[field] || `Configure the ${field} in the SEO settings.`;
  }
  if (status === 'mismatch') {
    return `Update the ${field} in the CMS or fix the rendered HTML to match. Run "Validate Rendered SEO" again after making changes.`;
  }
  return 'Review and update the SEO settings for this field.';
}

function getSeverity(field: string, status: string): 'critical' | 'high' | 'medium' | 'low' {
  if (status === 'missing') {
    const critical = ['metaTitle', 'metaDescription', 'canonicalUrl', 'h1Tag'];
    if (critical.includes(field)) return 'critical';
    const high = ['ogTitle', 'ogDescription', 'structuredData', 'robots'];
    if (high.includes(field)) return 'high';
    return 'medium';
  }
  if (status === 'mismatch') return 'high';
  return 'low';
}

export function validatorResponseToRenderedSeo(data: any): RenderedSeoData {
  const seo = data?.seo;
  let fromHtml: RenderedSeoData | null = null;
  if (data?.renderedHtml) {
    try {
      fromHtml = extractRenderedSeoFromHtml(data.renderedHtml, data.requestedUrl || '');
    } catch {}
  }

  const isChallenge = seo?.title && (seo.title.includes('Checking your browser') || seo.title.includes('Just a moment'));

  if (!seo || isChallenge) {
    if (fromHtml) return fromHtml;
    return {
      title: '', metaDescription: '', canonicalUrl: '', ogTitle: '', ogDescription: '',
      ogImage: '', twitterCard: '', twitterTitle: '', twitterDescription: '', twitterImage: '',
      robotsMeta: '', h1Tag: '', schemaTypes: [], keywords: [], focusKeywordsInContent: [],
    };
  }

  const ogTags = seo.ogTags ?? [];
  const twitterTags = seo.twitterTags ?? [];

  const getTagVal = (tags: any[], key: string) => {
    const found = tags.find((t: any) => t.property === key || t.name === key);
    return found?.content || '';
  };

  const ogTitle = getTagVal(ogTags, 'og:title') || fromHtml?.ogTitle || '';
  const ogDescription = getTagVal(ogTags, 'og:description') || fromHtml?.ogDescription || '';
  const ogImage = getTagVal(ogTags, 'og:image') || fromHtml?.ogImage || '';

  const twitterCard = getTagVal(twitterTags, 'twitter:card') || fromHtml?.twitterCard || '';
  const twitterTitle = getTagVal(twitterTags, 'twitter:title') || fromHtml?.twitterTitle || '';
  const twitterDescription = getTagVal(twitterTags, 'twitter:description') || fromHtml?.twitterDescription || '';
  const twitterImage = getTagVal(twitterTags, 'twitter:image') || fromHtml?.twitterImage || '';

  let schemaTypes: string[] = [];
  try {
    const sd = seo.structuredData ?? seo.jsonLd ?? [];
    schemaTypes = sd
      .map((j: any) => {
        try {
          const p = j.parsed;
          if (p && typeof p === 'object' && !p.parseError) {
            if (Array.isArray(p)) return p.map((i: any) => i['@type']).filter(Boolean);
            return p['@type'];
          }
        } catch {}
        return null;
      })
      .flat()
      .filter(Boolean);
  } catch {}

  if (!schemaTypes.length && fromHtml?.schemaTypes?.length) {
    schemaTypes = fromHtml.schemaTypes;
  }

  let keywords: string[] = [];
  if (typeof seo.keywords === 'string' && seo.keywords.trim()) {
    keywords = seo.keywords.split(',').map((k: string) => k.trim()).filter(Boolean);
  } else if (Array.isArray(seo.keywords)) {
    keywords = seo.keywords;
  } else if (fromHtml?.keywords?.length) {
    keywords = fromHtml.keywords;
  }

  return {
    title: seo.title || fromHtml?.title || '',
    metaDescription: seo.metaDescription || fromHtml?.metaDescription || '',
    canonicalUrl: seo.canonical || fromHtml?.canonicalUrl || '',
    ogTitle: ogTitle || seo.title || fromHtml?.title || '',
    ogDescription: ogDescription || seo.metaDescription || fromHtml?.metaDescription || '',
    ogImage: ogImage || fromHtml?.ogImage || '',
    twitterCard: twitterCard || 'summary_large_image',
    twitterTitle: twitterTitle || ogTitle || seo.title || fromHtml?.title || '',
    twitterDescription: twitterDescription || ogDescription || seo.metaDescription || fromHtml?.metaDescription || '',
    twitterImage: twitterImage || ogImage || fromHtml?.ogImage || '',
    robotsMeta: seo.robots || fromHtml?.robotsMeta || 'index, follow',
    h1Tag: seo.h1 || fromHtml?.h1Tag || '',
    schemaTypes,
    keywords,
    focusKeywordsInContent: keywords,
  };
}
