import { BlogPost, Property, FallbackMeta } from '../types';

export interface ResolvedSeoField {
  value: string;
  fallback: FallbackMeta;
}

export interface ResolvedSeo {
  metaTitle: ResolvedSeoField;
  metaDescription: ResolvedSeoField;
  canonicalUrl: ResolvedSeoField;
  ogTitle: ResolvedSeoField;
  ogDescription: ResolvedSeoField;
  ogImage: ResolvedSeoField;
  ogUrl: ResolvedSeoField;
  twitterCard: ResolvedSeoField;
  twitterTitle: ResolvedSeoField;
  twitterDescription: ResolvedSeoField;
  twitterImage: ResolvedSeoField;
  robots: ResolvedSeoField;
  schema: ResolvedSeoField;
}

function getExcerpt(text: string, maxLen = 160): string {
  const clean = text.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen).replace(/\s+\S*$/, '');
}

function stripHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function makePublicUrl(path: string, base: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}

function isBase64Image(url: string): boolean {
  return url.startsWith('data:image/') || url.startsWith('blob:');
}

function sanitizeImageUrl(url: string, base: string, defaultImage: string): string {
  if (!url || isBase64Image(url)) return defaultImage;
  return makePublicUrl(url, base);
}

function stripHtml(text: string): string {
  return text ? text.replace(/<[^>]*>/g, '').trim() : '';
}

export function extractPublicBase(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return 'https://ashraygroup.in';
}

export function resolveBlogSeo(
  blog: BlogPost,
  baseUrl?: string
): ResolvedSeo {
  const base = baseUrl || extractPublicBase();
  const pageUrl = blog.publicUrl || `${base}/blog/${blog.slug}`;
  const rawSeo = blog.seo || {};
  const title = blog.title || '';
  const content = blog.content || '';
  const featuredImage = blog.featuredImage || '';

  const defaultOgImage = `${base}/images/default-og.jpg`;

  const defaultCanonical = blog.seo?.canonicalUrl || pageUrl;

  // SEO Title
  const metaTitle = resolveField(
    rawSeo.metaTitle,
    stripHtml(title),
    'Page Title',
    stripHtml(title)
  );

  // Meta Description
  const metaDescription = resolveField(
    rawSeo.metaDescription,
    getExcerpt(content),
    'Page Content',
    getExcerpt(content)
  );

  // Canonical
  const canonicalUrl = resolveField(
    defaultCanonical,
    pageUrl,
    'Public URL',
    pageUrl
  );

  // OG Title
  const ogTitle = resolveField(
    rawSeo.ogTitle,
    metaTitle.value,
    'SEO Title',
    metaTitle.value
  );

  // OG Description
  const ogDescription = resolveField(
    rawSeo.ogDescription,
    metaDescription.value,
    'Meta Description',
    metaDescription.value
  );

  // OG Image
  const ogImageValue = sanitizeImageUrl(
    rawSeo.ogImage || featuredImage,
    base,
    defaultOgImage
  );
  const ogImage = resolveField(
    rawSeo.ogImage || featuredImage,
    featuredImage || defaultOgImage,
    featuredImage ? 'Featured Image' : 'Default OG Image',
    ogImageValue
  );

  // OG URL
  const ogUrl = resolveField(
    rawSeo.ogTitle ? pageUrl : undefined,
    pageUrl,
    'Public URL',
    pageUrl
  );

  // Twitter Card
  const twitterCard = resolveField(
    rawSeo.twitterCard,
    'summary_large_image',
    'Default',
    'summary_large_image'
  );

  // Twitter Title
  const twitterTitle = resolveField(
    rawSeo.twitterTitle,
    ogTitle.value,
    'og:title',
    ogTitle.value
  );

  // Twitter Description
  const twitterDescription = resolveField(
    rawSeo.twitterDescription,
    ogDescription.value,
    'og:description',
    ogDescription.value
  );

  // Twitter Image
  const twitterImageValue = sanitizeImageUrl(
    rawSeo.twitterImage || rawSeo.ogImage || featuredImage,
    base,
    defaultOgImage
  );
  const twitterImage = resolveField(
    rawSeo.twitterImage || rawSeo.ogImage || featuredImage,
    ogImage.value,
    'og:image',
    twitterImageValue
  );

  // Robots
  const robots = resolveField(
    rawSeo.robots,
    'index, follow',
    'Default',
    'index, follow'
  );

  // JSON-LD
  const schema = resolveField(
    rawSeo.structuredData || (rawSeo as any).schema || '',
    '',
    'None',
    ''
  );

  return {
    metaTitle,
    metaDescription,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    robots,
    schema,
  };
}

export function resolvePropertySeo(
  property: Property,
  baseUrl?: string
): ResolvedSeo {
  const base = baseUrl || extractPublicBase();
  const slug = property.seo?.slug || property.id;
  const pageUrl = property.publicUrl || `${base}/property/${slug}`;
  const rawSeo = property.seo || {};
  const title = property.title || '';
  const description = property.description || '';
  const images = property.images || [];
  const firstImage = images[0] || '';

  const defaultOgImage = `${base}/images/default-og.jpg`;

  // SEO Title
  const metaTitle = resolveField(
    rawSeo.metaTitle,
    stripHtml(title),
    'Page Title',
    stripHtml(title)
  );

  // Meta Description
  const metaDescription = resolveField(
    rawSeo.metaDescription,
    getExcerpt(description),
    'Property Description',
    getExcerpt(description)
  );

  // Canonical
  const defaultCanonical = rawSeo.canonicalUrl || pageUrl;
  const canonicalUrl = resolveField(
    defaultCanonical,
    pageUrl,
    'Public URL',
    pageUrl
  );

  // OG Title
  const ogTitle = resolveField(
    rawSeo.ogTitle,
    metaTitle.value,
    'SEO Title',
    metaTitle.value
  );

  // OG Description
  const ogDescription = resolveField(
    rawSeo.ogDescription,
    metaDescription.value,
    'Meta Description',
    metaDescription.value
  );

  // OG Image
  const ogImageValue = sanitizeImageUrl(
    rawSeo.ogImage || firstImage,
    base,
    defaultOgImage
  );
  const ogImage = resolveField(
    rawSeo.ogImage || firstImage,
    firstImage || defaultOgImage,
    firstImage ? 'Property Image' : 'Default OG Image',
    ogImageValue
  );

  // OG URL
  const ogUrl = resolveField(
    rawSeo.ogTitle ? pageUrl : undefined,
    pageUrl,
    'Public URL',
    pageUrl
  );

  // Twitter Card
  const twitterCard = resolveField(
    rawSeo.twitterCard,
    'summary_large_image',
    'Default',
    'summary_large_image'
  );

  // Twitter Title
  const twitterTitle = resolveField(
    rawSeo.twitterTitle,
    ogTitle.value,
    'og:title',
    ogTitle.value
  );

  // Twitter Description
  const twitterDescription = resolveField(
    rawSeo.twitterDescription,
    ogDescription.value,
    'og:description',
    ogDescription.value
  );

  // Twitter Image
  const twitterImageValue = sanitizeImageUrl(
    rawSeo.twitterImage || rawSeo.ogImage || firstImage,
    base,
    defaultOgImage
  );
  const twitterImage = resolveField(
    rawSeo.twitterImage || rawSeo.ogImage || firstImage,
    ogImage.value,
    'og:image',
    twitterImageValue
  );

  // Robots
  const robots = resolveField(
    rawSeo.robots,
    'index, follow',
    'Default',
    'index, follow'
  );

  // JSON-LD
  const schema = resolveField(
    rawSeo.structuredData || (rawSeo as any).schema || '',
    '',
    'None',
    ''
  );

  return {
    metaTitle,
    metaDescription,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    robots,
    schema,
  };
}

function resolveField(
  userValue: string | undefined | null,
  fallbackValue: string,
  fallbackLabel: string,
  finalValue: string
): ResolvedSeoField {
  const hasUserValue = userValue !== undefined && userValue !== null && userValue.trim().length > 0;
  const strippedUser = userValue ? stripHtmlEntities(userValue.trim()) : '';
  const strippedFallback = stripHtmlEntities(fallbackValue.trim());

  if (hasUserValue) {
    return {
      value: strippedUser,
      fallback: {
        autoGenerated: false,
        sourceField: 'user',
        sourceLabel: 'Manually configured',
        finalValue: strippedUser,
      },
    };
  }

  return {
    value: finalValue || strippedFallback,
    fallback: {
      autoGenerated: true,
      sourceField: fallbackLabel.toLowerCase().replace(/\s+/g, '_'),
      sourceLabel: fallbackLabel,
      finalValue: finalValue || strippedFallback,
    },
  };
}

export function getFallbackChain(field: string): string[] {
  const chains: Record<string, string[]> = {
    metaTitle: ['metaTitle', 'page title'],
    metaDescription: ['metaDescription', 'page content excerpt'],
    canonicalUrl: ['canonicalUrl', 'public URL'],
    ogTitle: ['og:title', 'SEO Title', 'page title'],
    ogDescription: ['og:description', 'Meta Description', 'page content excerpt'],
    ogImage: ['og:image', 'Featured Image', 'default OG image'],
    ogUrl: ['og:url', 'public URL'],
    twitterCard: ['twitter:card', 'default'],
    twitterTitle: ['twitter:title', 'og:title', 'SEO Title'],
    twitterDescription: ['twitter:description', 'og:description', 'Meta Description'],
    twitterImage: ['twitter:image', 'og:image', 'Featured Image'],
    robots: ['robots', 'default'],
  };
  return chains[field] || [field];
}
