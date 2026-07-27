import React, { useEffect } from 'react';
import { SeoMetadata } from '../types';
import { buildPublicUrl } from '../seo-manager/engine/publicUrl';

interface SEOProps {
  metadata: SeoMetadata;
  type?: 'website' | 'article' | 'product';
}

function isBase64(url?: string): boolean {
  if (!url) return false;
  return url.startsWith('data:image/') || url.startsWith('data:');
}

const SEO: React.FC<SEOProps> = ({ metadata, type = 'website' }) => {
  useEffect(() => {
    if (!metadata) return;

    const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://ashraygroup.in';
    const currentOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://ashraygroup.in';
    const defaultOgImage = buildPublicUrl('/og-default.jpg');

    const metaTitle = metadata.metaTitle?.trim() || document.title || 'Ashray Group';
    const metaDescription = metadata.metaDescription?.trim() || 'Ashray Group is a trusted Nagpur-based real estate company offering NMRDA & NIT sanctioned plots and properties.';
    const canonicalUrl = metadata.canonicalUrl?.trim() || currentUrl;
    const robots = metadata.robots?.trim() || 'index, follow';

    const focusKeywords = metadata.focusKeywords?.length
      ? metadata.focusKeywords
      : [metaTitle.toLowerCase(), 'ashray group', 'real estate nagpur'];

    const ogTitle = metadata.ogTitle?.trim() || metaTitle;
    const ogDescription = metadata.ogDescription?.trim() || metaDescription;
    let ogImage = metadata.ogImage?.trim();
    if (!ogImage || isBase64(ogImage)) {
      ogImage = defaultOgImage;
    }

    const twitterCard = metadata.twitterCard?.trim() || 'summary_large_image';
    const twitterTitle = metadata.twitterTitle?.trim() || ogTitle;
    const twitterDescription = metadata.twitterDescription?.trim() || ogDescription;
    let twitterImage = metadata.twitterImage?.trim();
    if (!twitterImage || isBase64(twitterImage)) {
      twitterImage = ogImage;
    }

    const structuredData = metadata.structuredData?.trim() || JSON.stringify({
      '@context': 'https://schema.org',
      '@type': type === 'article' ? 'BlogPosting' : type === 'product' ? 'RealEstateListing' : 'WebPage',
      name: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
    });

    const safe = (value?: string) => value?.trim() || '';

    const ensureMeta = (selector: string, attributes: Record<string, string>) => {
      let element = document.head.querySelector(selector) as HTMLElement | null;
      if (!element) {
        element = document.createElement('meta');
        Object.entries(attributes).forEach(([key, value]) => {
          element!.setAttribute(key, value);
        });
        document.head.appendChild(element);
      }
      return element;
    };

    const ensureLink = (selector: string, attributes: Record<string, string>) => {
      let element = document.head.querySelector(selector) as HTMLLinkElement | null;
      if (!element) {
        element = document.createElement('link');
        Object.entries(attributes).forEach(([key, value]) => {
          element!.setAttribute(key, value);
        });
        document.head.appendChild(element);
      }
      return element;
    };

    // 1. Title
    document.title = metaTitle;

    // 2. Meta Description
    ensureMeta('meta[name="description"]', { name: 'description' })
      .setAttribute('content', metaDescription);

    // 3. Keywords
    ensureMeta('meta[name="keywords"]', { name: 'keywords' })
      .setAttribute('content', focusKeywords.join(', '));

    // 4. Robots
    ensureMeta('meta[name="robots"]', { name: 'robots' })
      .setAttribute('content', robots);

    // 5. Canonical Link
    ensureLink('link[rel="canonical"]', { rel: 'canonical' })
      .setAttribute('href', canonicalUrl);

    // 6. Open Graph Meta Tags
    const setOG = (property: string, content: string) => {
      ensureMeta(`meta[property="${property}"]`, { property })
        .setAttribute('content', content);
    };
    setOG('og:title', ogTitle);
    setOG('og:description', ogDescription);
    setOG('og:url', canonicalUrl);
    setOG('og:image', ogImage);
    setOG('og:type', type);

    // 7. Twitter Meta Tags
    ensureMeta('meta[name="twitter:card"]', { name: 'twitter:card' })
      .setAttribute('content', twitterCard);
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title' })
      .setAttribute('content', twitterTitle);
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description' })
      .setAttribute('content', twitterDescription);
    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image' })
      .setAttribute('content', twitterImage);

    // 8. JSON-LD Structured Data
    const existingSd = document.getElementById('structured-data');
    if (existingSd) existingSd.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data';
    script.innerHTML = structuredData;
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('structured-data');
      if (el) el.remove();
    };
  }, [metadata, type]);

  return null;
};

export default SEO;