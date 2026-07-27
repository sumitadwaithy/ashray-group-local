import { WeightedScoreResult, WeightedScoreCriterion, RenderedSeoData } from '../../types';
import { SeoSourceRecord } from '../inventory/SiteInventoryIntegration';

export function calculateWeightedScore(
  configured: SeoSourceRecord | null,
  rendered: RenderedSeoData,
  html: string,
  responseTimeMs: number
): WeightedScoreResult {
  const criteria: WeightedScoreCriterion[] = [];

  const configuredSeo = configured?.seo;
  const bodyText = extractBodyText(html);
  const wordCount = bodyText.split(/\s+/).filter(Boolean).length;

  const addCriterion = (
    id: string,
    label: string,
    weight: number,
    passed: boolean,
    details?: string
  ) => {
    const score = passed ? weight : 0;
    criteria.push({ id, label, weight, score, maxScore: weight, passed, details });
  };

  // 1. Title
  const titleOk = !!rendered.title && rendered.title.length >= 30 && rendered.title.length <= 60;
  addCriterion(
    'title', 'Title', 12,
    titleOk,
    titleOk ? undefined : `Title length: ${rendered.title.length} chars (target 30-60)`
  );

  // 2. Description
  const descOk = !!rendered.metaDescription && rendered.metaDescription.length >= 120 && rendered.metaDescription.length <= 160;
  addCriterion(
    'description', 'Description', 10,
    descOk,
    descOk ? undefined : `Description length: ${rendered.metaDescription.length} chars (target 120-160)`
  );

  // 3. Canonical
  const canonicalOk = !!rendered.canonicalUrl;
  addCriterion(
    'canonical', 'Canonical', 6,
    canonicalOk,
    canonicalOk ? undefined : 'No canonical URL detected'
  );

  // 4. H1
  const h1Ok = !!rendered.h1Tag;
  const h1Count = countH1Tags(html);
  const h1Valid = h1Ok && h1Count === 1;
  addCriterion(
    'h1', 'H1', 8,
    h1Valid,
    h1Valid ? undefined : h1Count === 0 ? 'No H1 tag found' : `${h1Count} H1 tags found (expected 1)`
  );

  // 5. Heading structure
  const headings = extractHeadings(html);
  const hasH2 = headings.some(h => h.tag === 'h2');
  const headingStructureOk = headings.length >= 2 && hasH2;
  addCriterion(
    'heading_structure', 'Heading Structure', 6,
    headingStructureOk,
    headingStructureOk ? undefined : `Found ${headings.length} headings, need at least 2 with an H2`
  );

  // 6. Images
  const images = extractImages(html);
  const imagesOk = images.length >= 1;
  addCriterion(
    'images', 'Images', 5,
    imagesOk,
    imagesOk ? undefined : 'No images found on page'
  );

  // 7. Alt text
  const altCoverage = getAltCoverage(html);
  const altOk = altCoverage.total > 0 && altCoverage.withAlt / altCoverage.total >= 0.8;
  addCriterion(
    'alt_text', 'Alt Text', 7,
    altOk,
    altOk ? undefined : `${altCoverage.withAlt}/${altCoverage.total} images have alt text (need ≥80%)`
  );

  // 8. Internal links
  const internalLinksCount = extractInternalLinks(html).length;
  const internalLinksOk = internalLinksCount >= 2;
  addCriterion(
    'internal_links', 'Internal Links', 6,
    internalLinksOk,
    internalLinksOk ? undefined : `Found ${internalLinksCount} internal links (need ≥2)`
  );

  // 9. Structured data
  const schemaOk = rendered.schemaTypes.length >= 1;
  addCriterion(
    'structured_data', 'Structured Data', 10,
    schemaOk,
    schemaOk ? undefined : `No structured data found (types: ${rendered.schemaTypes.join(', ') || 'none'})`
  );

  // 10. Open Graph
  const ogOk = !!rendered.ogTitle && !!rendered.ogDescription && !!rendered.ogImage;
  const ogMissing: string[] = [];
  if (!rendered.ogTitle) ogMissing.push('og:title');
  if (!rendered.ogDescription) ogMissing.push('og:description');
  if (!rendered.ogImage) ogMissing.push('og:image');
  addCriterion(
    'open_graph', 'Open Graph', 8,
    ogOk,
    ogOk ? undefined : `Missing: ${ogMissing.join(', ')}`
  );

  // 11. Twitter Card
  const twitterOk = !!rendered.twitterCard && !!rendered.twitterTitle;
  const twitterMissing: string[] = [];
  if (!rendered.twitterCard) twitterMissing.push('twitter:card');
  if (!rendered.twitterTitle) twitterMissing.push('twitter:title');
  addCriterion(
    'twitter_card', 'Twitter Card', 6,
    twitterOk,
    twitterOk ? undefined : `Missing: ${twitterMissing.join(', ')}`
  );

  // 12. Robots
  const robotsOk = !!rendered.robotsMeta;
  addCriterion(
    'robots', 'Robots', 5,
    robotsOk,
    robotsOk ? `robots: ${rendered.robotsMeta}` : 'No robots meta tag'
  );

  // 13. Performance
  const perfOk = responseTimeMs < 2000;
  addCriterion(
    'performance', 'Performance', 6,
    perfOk,
    perfOk ? `${responseTimeMs}ms response time` : `Slow: ${responseTimeMs}ms (target <2000ms)`
  );

  // 14. Accessibility
  const hasTitleAttr = checkTitleAttributes(html);
  const a11yOk = altOk && hasTitleAttr;
  addCriterion(
    'accessibility', 'Accessibility', 5,
    a11yOk,
    a11yOk ? undefined : 'Improve image alt text and link titles'
  );

  const totalScore = criteria.reduce((sum, c) => sum + c.score, 0);
  const maxTotal = criteria.reduce((sum, c) => sum + c.maxScore, 0);
  const percentage = maxTotal > 0 ? Math.round((totalScore / maxTotal) * 100) : 0;

  let label: 'poor' | 'needs_improvement' | 'good' | 'excellent';
  if (percentage >= 90) label = 'excellent';
  else if (percentage >= 70) label = 'good';
  else if (percentage >= 40) label = 'needs_improvement';
  else label = 'poor';

  return { total: totalScore, maxTotal, percentage, criteria, label };
}

function extractBodyText(html: string): string {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return doc.body?.textContent || '';
  } catch {
    return '';
  }
}

function countH1Tags(html: string): number {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return doc.querySelectorAll('h1').length;
  } catch {
    return 0;
  }
}

function extractHeadings(html: string): { tag: string; text: string }[] {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const headings: { tag: string; text: string }[] = [];
    doc.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(el => {
      headings.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || '').trim() });
    });
    return headings;
  } catch {
    return [];
  }
}

function extractImages(html: string): string[] {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return Array.from(doc.querySelectorAll('img')).map(img => img.getAttribute('src') || '');
  } catch {
    return [];
  }
}

function getAltCoverage(html: string): { total: number; withAlt: number; withoutAlt: number } {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const images = doc.querySelectorAll('img');
    let withAlt = 0;
    let withoutAlt = 0;
    images.forEach(img => {
      if (img.getAttribute('alt')?.trim()) withAlt++;
      else withoutAlt++;
    });
    return { total: images.length, withAlt, withoutAlt };
  } catch {
    return { total: 0, withAlt: 0, withoutAlt: 0 };
  }
}

function extractInternalLinks(html: string): string[] {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const links: string[] = [];
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    doc.querySelectorAll('a[href]').forEach(el => {
      const href = el.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
      try {
        const resolved = new URL(href, origin);
        if (!origin || resolved.origin === origin) {
          links.push(resolved.pathname);
        }
      } catch { }
    });
    return links;
  } catch {
    return [];
  }
}

function checkTitleAttributes(html: string): boolean {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const links = doc.querySelectorAll('a[href]');
    let withTitle = 0;
    links.forEach(link => {
      if (link.getAttribute('title')) withTitle++;
    });
    return links.length === 0 || withTitle / links.length >= 0.5;
  } catch {
    return false;
  }
}
