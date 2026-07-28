import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from "react-router-dom";
import { useData } from "../contexts/DataContext";
import { LegalPageType, SeoMetadata } from "../types";
import SEO from "./SEO";
import { buildPublicUrl } from "../seo-manager/engine/publicUrl";

interface LegalPageProps {
  title: string;
  children?: React.ReactNode;
}

const LEGAL_TITLES: Record<LegalPageType, string> = {
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
  refund: "Refund Policy",
  cookies: "Cookie Policy",
  disclaimer: "Disclaimer",
  about: "About Us"
};

function buildLegalSeo(page: { seo?: SeoMetadata; title?: string; slug?: string; pageType?: string }): SeoMetadata {
  const seo = page.seo || {} as SeoMetadata;
  const legacySeo = seo as SeoMetadata & {
    canonical?: string;
    keywords?: string[] | string;
    schema?: string;
  };
  const title = page.title || '';
  const slug = page.slug || 'legal-page';
  const type = page.pageType as LegalPageType | undefined;
  const label = type ? LEGAL_TITLES[type] : title;
  const defaultUrl = buildPublicUrl(`/${slug}`);
  const defaultOgImage = buildPublicUrl('/og-default.jpg');

  const metaTitle = seo.metaTitle || label;
  const metaDescription = seo.metaDescription || `${label} - Ashray Group`;
  const rawCanonical = seo.canonicalUrl || legacySeo.canonical || defaultUrl;
  const canonicalUrl = rawCanonical.startsWith('http')
    ? rawCanonical
    : buildPublicUrl(rawCanonical.startsWith('/') ? rawCanonical : `/${rawCanonical}`);
  const robots = seo.robots || 'index, follow';
  const legacyKeywords = legacySeo.keywords;
  const focusKeywords = seo.focusKeywords?.length
    ? seo.focusKeywords
    : Array.isArray(legacyKeywords)
    ? legacyKeywords
    : typeof legacyKeywords === 'string' && legacyKeywords.trim()
    ? legacyKeywords.split(',').map(k => k.trim()).filter(Boolean)
    : [label.toLowerCase(), 'ashray group', 'legal'];
  const ogTitle = seo.ogTitle || metaTitle;
  const ogDescription = seo.ogDescription || metaDescription;
  const ogImage = (seo.ogImage && !seo.ogImage.startsWith('data:')) ? seo.ogImage : defaultOgImage;
  const twitterCard = seo.twitterCard || 'summary_large_image';
  const twitterTitle = seo.twitterTitle || ogTitle;
  const twitterDescription = seo.twitterDescription || ogDescription;
  const twitterImage = (seo.twitterImage && !seo.twitterImage.startsWith('data:')) ? seo.twitterImage : ogImage;
  const structuredData = seo.structuredData || legacySeo.schema || JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: metaTitle,
    description: metaDescription,
    url: canonicalUrl,
  });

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

export default function LegalPage({ title, children }: LegalPageProps) {
  const { type } = useParams<{ type: LegalPageType }>();
  const { getLegalPage } = useData();

  const page = type ? getLegalPage(type) : undefined;
  const content = page?.content ?? "";
  const currentTitle = page?.title || (type ? LEGAL_TITLES[type] : title);
  const currentSlug = page?.slug || type || 'legal-page';

  const seoMetadata: SeoMetadata = buildLegalSeo({
    seo: page?.seo,
    title: currentTitle,
    slug: currentSlug,
    pageType: page?.pageType,
  });

  return (
    <>
      <SEO metadata={seoMetadata} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-20 px-4 sm:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-ashray-navy mb-6">
              {currentTitle}
            </h1>

            {page?.featuredImage && (
              <img
                src={page.featuredImage}
                className="w-full max-h-[420px] object-cover rounded-xl mb-6"
                alt={page.title}
              />
            )}

            <div className="w-20 h-1 bg-ashray-red mx-auto"></div>
          </header>

          <div
            className="bg-white rounded-2xl shadow-xl shadow-ashray-navy/5 p-8 md:p-12 border border-gray-100 legal-content"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </motion.div>
    </>
  );
}
