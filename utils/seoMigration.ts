import { BlogPost, Property, SeoMetadata } from '../types';
import { buildPublicUrl } from '../seo-manager/engine/publicUrl';

export interface MigrationResult {
  blogsUpdated: number;
  propertiesUpdated: number;
  skippedExisting: number;
}

function isBase64(value: string): boolean {
  return value.startsWith('data:image/') || value.startsWith('data:');
}

function defaultOgImage(): string {
  return `${buildPublicUrl('')}/og-default.jpg`;
}

function generateWebPageSchema(meta: { metaTitle: string; metaDescription: string; canonicalUrl: string }): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.metaTitle,
    description: meta.metaDescription,
    url: meta.canonicalUrl,
  });
}

function fillBlogDefaults(
  seo: Partial<SeoMetadata>,
  blog: BlogPost
): SeoMetadata {
  const url = blog.publicUrl || buildPublicUrl(blog.pageType ? `/${blog.pageType}` : `/blog/${blog.slug}`);
  const excerpt = blog.excerpt || blog.content.replace(/<[^>]*>/g, '').slice(0, 160);

  const metaTitle = seo.metaTitle || blog.title;
  const metaDescription = seo.metaDescription || excerpt || `${blog.title} - Ashray Group`;
  const canonicalUrl = seo.canonicalUrl || url;
  const robots = seo.robots || 'index, follow';

  const ogTitle = seo.ogTitle || metaTitle;
  const ogDescription = seo.ogDescription || metaDescription;
  let ogImage = seo.ogImage || blog.featuredImage || defaultOgImage();
  if (isBase64(ogImage)) ogImage = defaultOgImage();

  const twitterCard = seo.twitterCard || 'summary_large_image';
  const twitterTitle = seo.twitterTitle || ogTitle;
  const twitterDescription = seo.twitterDescription || ogDescription;
  let twitterImage = seo.twitterImage || ogImage;
  if (isBase64(twitterImage)) twitterImage = defaultOgImage();

  const focusKeywords = (seo.focusKeywords?.length ? seo.focusKeywords : [blog.title.toLowerCase()]);

  let structuredData = seo.structuredData || '';
  if (!structuredData) {
    structuredData = generateWebPageSchema({ metaTitle, metaDescription, canonicalUrl });
  }

  return {
    metaTitle,
    metaDescription,
    canonicalUrl,
    robots,
    focusKeywords,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    structuredData,
  };
}

function fillPropertyDefaults(
  seo: Partial<SeoMetadata>,
  property: Property
): SeoMetadata {
  const url = property.publicUrl || buildPublicUrl(`/property/${property.seo?.slug || property.id}`);
  const excerpt = (property.description || '').slice(0, 160);

  const metaTitle = seo.metaTitle || property.title;
  const metaDescription = seo.metaDescription || excerpt || `${property.title} - Ashray Group`;
  const canonicalUrl = seo.canonicalUrl || url;
  const robots = seo.robots || 'index, follow';

  const ogTitle = seo.ogTitle || metaTitle;
  const ogDescription = seo.ogDescription || metaDescription;
  let ogImage = seo.ogImage || property.images?.[0] || defaultOgImage();
  if (isBase64(ogImage)) ogImage = defaultOgImage();

  const twitterCard = seo.twitterCard || 'summary_large_image';
  const twitterTitle = seo.twitterTitle || ogTitle;
  const twitterDescription = seo.twitterDescription || ogDescription;
  let twitterImage = seo.twitterImage || ogImage;
  if (isBase64(twitterImage)) twitterImage = defaultOgImage();

  const focusKeywords = (seo.focusKeywords?.length ? seo.focusKeywords : [property.title.toLowerCase()]);

  let structuredData = seo.structuredData || '';
  if (!structuredData) {
    structuredData = generateWebPageSchema({ metaTitle, metaDescription, canonicalUrl });
  }

  return {
    metaTitle,
    metaDescription,
    canonicalUrl,
    robots,
    focusKeywords,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    structuredData,
  };
}

function needsMigration(seo: Partial<SeoMetadata>): boolean {
  return (
    !seo.metaTitle ||
    !seo.metaDescription ||
    !seo.canonicalUrl ||
    !seo.robots ||
    !seo.focusKeywords?.length ||
    !seo.ogTitle ||
    !seo.ogDescription ||
    !seo.ogImage ||
    !seo.twitterCard ||
    !seo.twitterTitle ||
    !seo.twitterDescription ||
    !seo.twitterImage ||
    !seo.structuredData ||
    (seo.ogImage ? isBase64(seo.ogImage) : false) ||
    (seo.twitterImage ? isBase64(seo.twitterImage) : false)
  );
}

export function migrateBlogSeo(blog: BlogPost): Partial<BlogPost> | null {
  const existing = (blog.seo || {}) as Partial<SeoMetadata>;
  if (!needsMigration(existing)) return null;
  const filled = fillBlogDefaults(existing, blog);
  return { ...blog, seo: filled };
}

export function migratePropertySeo(property: Property): Partial<Property> | null {
  const existing = (property.seo || {}) as Partial<SeoMetadata>;
  if (!needsMigration(existing)) return null;
  const filled = fillPropertyDefaults(existing, property);
  return { ...property, seo: filled };
}

export async function runMigration(
  blogs: BlogPost[],
  properties: Property[],
  updateBlog: (id: string, data: Partial<BlogPost>) => void,
  updateProperty: (id: string, data: Partial<Property>) => void
): Promise<MigrationResult> {
  const result: MigrationResult = { blogsUpdated: 0, propertiesUpdated: 0, skippedExisting: 0 };

  for (const blog of blogs) {
    const migrated = migrateBlogSeo(blog);
    if (migrated) {
      updateBlog(blog.id, migrated);
      result.blogsUpdated++;
    } else {
      result.skippedExisting++;
    }
  }

  for (const property of properties) {
    const migrated = migratePropertySeo(property);
    if (migrated) {
      updateProperty(property.id, migrated);
      result.propertiesUpdated++;
    } else {
      result.skippedExisting++;
    }
  }

  return result;
}

export function getLegacyPages(blogs: BlogPost[], properties: Property[]): { blogs: BlogPost[]; properties: Property[] } {
  const legacyBlogs = blogs.filter(b => needsMigration((b.seo || {}) as Partial<SeoMetadata>));
  const legacyProperties = properties.filter(p => needsMigration((p.seo || {}) as Partial<SeoMetadata>));
  return { blogs: legacyBlogs, properties: legacyProperties };
}
