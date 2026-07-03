import React, { useEffect } from 'react';
import { SeoMetadata } from '../types';

interface SEOProps {
  metadata: SeoMetadata;
  type?: 'website' | 'article' | 'product';
  noIndex?: boolean;
}

const SEO: React.FC<SEOProps> = ({ metadata, type = 'website', noIndex = false }) => {

  useEffect(() => {
    if (!metadata?.schema) return;

    const existing = document.getElementById('structured-data');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data';
    script.innerHTML = metadata.schema;
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('structured-data');
      if (el) el.remove();
    };
  }, [metadata]);

  useEffect(() => {
    if (!metadata) return;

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

    document.title = safe(metadata.metaTitle);

    ensureMeta('meta[name="description"]', { name: 'description' })
      .setAttribute('content', safe(metadata.metaDescription));

    ensureMeta('meta[name="keywords"]', { name: 'keywords' })
      .setAttribute('content', metadata.keywords?.join(', ') || '');

    ensureMeta('meta[name="robots"]', { name: 'robots' })
      .setAttribute('content', noIndex ? 'noindex,nofollow' : 'index,follow');

    ensureLink('link[rel="canonical"]', { rel: 'canonical' })
      .setAttribute('href', safe(metadata.canonicalUrl));

    const setOG = (property: string, content: string) => {
      ensureMeta(`meta[property="${property}"]`, { property })
        .setAttribute('content', content);
    };

    setOG('og:title', safe(metadata.metaTitle));
    setOG('og:description', safe(metadata.metaDescription));
    setOG('og:url', safe(metadata.canonicalUrl));
    setOG('og:image', safe(metadata.ogImage));
    setOG('og:type', type);

    ensureMeta('meta[name="twitter:card"]', { name: 'twitter:card' })
      .setAttribute('content', 'summary_large_image');

    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title' })
      .setAttribute('content', safe(metadata.metaTitle));

    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description' })
      .setAttribute('content', safe(metadata.metaDescription));

    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image' })
      .setAttribute('content', safe(metadata.ogImage));

  }, [metadata, type, noIndex]);

  return null;
};

export default SEO;