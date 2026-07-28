import { BlogPost, Property, ContentItem, SeoMetadata, SeoValidationResult, WeightedScoreResult, SeoIssueDetail } from '../../types';

export interface SeoSourceRecord {
  contentType: 'blog' | 'legal' | 'property';
  contentId: string;
  title: string;
  slug: string;
  url: string;
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterCard?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImage?: string;
    robots?: string;
    canonical?: string;
    keywords?: string[];
    schema?: string;
    structuredData?: string;
  };
  content?: string;
  publishDate?: string;
  updatedAt: string;
}

export function getSeoSourceForContentItem(
  item: ContentItem,
  blogs: BlogPost[],
  properties: Property[]
): SeoSourceRecord | null {
  const itemPath = (() => {
    try {
      return new URL(item.url, 'https://ashraygroup.in').pathname.replace(/\/$/, '') || '/';
    } catch {
      return (item.url.startsWith('/') ? item.url : `/${item.url}`).replace(/\/$/, '') || '/';
    }
  })();

  const blog = blogs.find(b =>
    b.id === item.contentId ||
    item.id.includes(b.id) ||
    item.url.includes(b.slug) ||
    Boolean(b.pageType && itemPath === `/${b.pageType}`)
  );
  if (blog) {
    return {
      contentType: blog.pageType ? 'legal' : 'blog',
      contentId: blog.id,
      title: blog.title,
      slug: blog.slug,
      url: blog.publicUrl || (blog.pageType ? `/${blog.pageType}` : `/blog/${blog.slug}`),
      seo: {
        metaTitle: blog.seo?.metaTitle,
        metaDescription: blog.seo?.metaDescription,
        ogTitle: blog.seo?.ogTitle,
        ogDescription: blog.seo?.ogDescription,
        ogImage: blog.seo?.ogImage || blog.featuredImage || undefined,
        twitterCard: blog.seo?.twitterCard,
        twitterTitle: blog.seo?.twitterTitle,
        twitterDescription: blog.seo?.twitterDescription,
        twitterImage: blog.seo?.twitterImage || blog.featuredImage || undefined,
        robots: blog.seo?.robots,
        canonical: blog.seo?.canonicalUrl || (blog.seo as any)?.canonical,
        keywords: blog.seo?.focusKeywords ?? (blog.seo as any)?.keywords ?? undefined,
        structuredData: blog.seo?.structuredData ?? (blog.seo as any)?.schema ?? undefined,
      },
      content: blog.content,
      publishDate: blog.publishDate,
      updatedAt: blog.updatedAt,
    };
  }

  const property = properties.find(p =>
    p.id === item.contentId ||
    item.id.includes(p.id) ||
    item.url.includes(p.seo?.slug || '')
  );
  if (property) {
    return {
      contentType: 'property',
      contentId: property.id,
      title: property.title,
      slug: property.seo?.slug || property.id,
      url: property.publicUrl || `/property/${property.seo?.slug || property.id}`,
      seo: {
        metaTitle: property.seo?.metaTitle,
        metaDescription: property.seo?.metaDescription,
        ogTitle: property.seo?.ogTitle,
        ogDescription: property.seo?.ogDescription,
        ogImage: property.seo?.ogImage || property.images?.[0],
        twitterCard: property.seo?.twitterCard,
        twitterTitle: property.seo?.twitterTitle,
        twitterDescription: property.seo?.twitterDescription,
        twitterImage: property.seo?.twitterImage || property.images?.[0],
        robots: property.seo?.robots,
        canonical: property.seo?.canonicalUrl,
        keywords: property.seo?.focusKeywords ?? undefined,
        structuredData: property.seo?.structuredData ?? undefined,
      },
      content: property.description,
      publishDate: property.dateAdded,
      updatedAt: property.dateAdded,
    };
  }

  return null;
}

export function buildConfiguredSeoMap(
  blogs: BlogPost[],
  properties: Property[]
): Map<string, SeoSourceRecord> {
  const map = new Map<string, SeoSourceRecord>();

  for (const blog of blogs) {
    const url = blog.publicUrl || (blog.pageType ? `/${blog.pageType}` : `/blog/${blog.slug}`);
    map.set(url, {
      contentType: blog.pageType ? 'legal' : 'blog',
      contentId: blog.id,
      title: blog.title,
      slug: blog.slug,
      url,
      seo: {
        metaTitle: blog.seo?.metaTitle,
        metaDescription: blog.seo?.metaDescription,
        ogTitle: blog.seo?.ogTitle,
        ogDescription: blog.seo?.ogDescription,
        ogImage: blog.seo?.ogImage || blog.featuredImage || undefined,
        twitterCard: blog.seo?.twitterCard,
        twitterTitle: blog.seo?.twitterTitle,
        twitterDescription: blog.seo?.twitterDescription,
        twitterImage: blog.seo?.twitterImage || blog.featuredImage || undefined,
        robots: blog.seo?.robots,
        canonical: blog.seo?.canonicalUrl,
        keywords: blog.seo?.focusKeywords ?? undefined,
        structuredData: blog.seo?.structuredData ?? undefined,
      },
      content: blog.content,
      publishDate: blog.publishDate,
      updatedAt: blog.updatedAt,
    });
  }

  for (const property of properties) {
    const url = property.publicUrl || `/property/${property.seo?.slug || property.id}`;
    map.set(url, {
      contentType: 'property',
      contentId: property.id,
      title: property.title,
      slug: property.seo?.slug || property.id,
      url,
      seo: {
        metaTitle: property.seo?.metaTitle,
        metaDescription: property.seo?.metaDescription,
        ogTitle: property.seo?.ogTitle,
        ogDescription: property.seo?.ogDescription,
        ogImage: property.seo?.ogImage || property.images?.[0],
        twitterCard: property.seo?.twitterCard,
        twitterTitle: property.seo?.twitterTitle,
        twitterDescription: property.seo?.twitterDescription,
        twitterImage: property.seo?.twitterImage || property.images?.[0],
        robots: property.seo?.robots,
        canonical: property.seo?.canonicalUrl,
        keywords: property.seo?.focusKeywords ?? undefined,
        structuredData: property.seo?.structuredData ?? undefined,
      },
      content: property.description,
      publishDate: property.dateAdded,
      updatedAt: property.dateAdded,
    });
  }

  return map;
}

export function getContentTypeDisplay(type: 'blog' | 'legal' | 'property'): string {
  switch (type) {
    case 'blog': return 'Blog Post';
    case 'legal': return 'Legal Page';
    case 'property': return 'Property';
  }
}
