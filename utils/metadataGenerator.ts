import { SeoMetadata, SEOPageSnapshot, SEOPageType } from "../types";
import { slugify } from "./slugify";

const BASE_URL = "https://ashraygroup.in";

export interface MetadataInput {
  title: string;
  locality?: string;
  type?: string;
  size?: number;
  approval?: string;
  id?: string;
  price?: number;
  slug?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  featuredImage?: string;
}

function buildCompleteSeo(partial: {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  robots?: string;
  focusKeywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  structuredData?: string;
}): SeoMetadata {
  return {
    metaTitle: partial.metaTitle,
    metaDescription: partial.metaDescription,
    canonicalUrl: partial.canonicalUrl,
    robots: partial.robots || 'index,follow',
    focusKeywords: partial.focusKeywords || [],
    ogTitle: partial.ogTitle || partial.metaTitle,
    ogDescription: partial.ogDescription || partial.metaDescription,
    ogImage: partial.ogImage || `${BASE_URL}/og-default.jpg`,
    twitterCard: partial.twitterCard || 'summary_large_image',
    twitterTitle: partial.twitterTitle || partial.ogTitle || partial.metaTitle,
    twitterDescription: partial.twitterDescription || partial.ogDescription || partial.metaDescription,
    twitterImage: partial.twitterImage || partial.ogImage || `${BASE_URL}/og-default.jpg`,
    structuredData: partial.structuredData || '',
  };
}

export function generateMetadata(input: MetadataInput): SeoMetadata {
  const { title, locality, type, size, approval, id, price, slug: slugOverride, description, keywords: keywordsOverride, canonicalUrl: canonicalOverride } = input;

  if (description) {
    const slug = slugOverride || slugify(title);
    const canonicalUrl = canonicalOverride || `${BASE_URL}/${slug}`;
    return buildCompleteSeo({
      metaTitle: title,
      metaDescription: description,
      canonicalUrl,
      focusKeywords: keywordsOverride || [title],
      ogImage: `${BASE_URL}/og-default.jpg`,
    });
  }

  const slug = slugify(`${title}-${locality}-${id}`);
  const canonicalUrl = `${BASE_URL}/property/${slug}`;
  const formattedPrice = price?.toLocaleString("en-IN") || "On Request";
  const metaTitle = `${title} | ${locality} | ₹${formattedPrice}`;
  const metaDescription = `Buy ${size} sqft ${type} in ${locality} approved by ${approval}. Best price ₹${formattedPrice}. Verified property by Ashray Group.`;
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    description: metaDescription,
    brand: { "@type": "Brand", name: "Ashray Group" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: price,
      availability: "https://schema.org/InStock",
      url: canonicalUrl
    }
  });

  return buildCompleteSeo({
    metaTitle,
    metaDescription,
    canonicalUrl,
    focusKeywords: [
      `${type} in ${locality}`,
      `${approval} plots nagpur`,
      "Nagpur real estate",
      "Ashray Group property"
    ],
    ogImage: `${BASE_URL}/og-default.jpg`,
    structuredData,
  });
}

export function generateGlobalSeo(page: "home" | "search" | "agents" | "contact" | "blog"): SeoMetadata {
  const pages: Record<string, { slug: string; title: string; desc: string }> = {
    home: {
      slug: "",
      title: "Ashray Group | Premium NMRDA & NIT Sanctioned Plots in Nagpur",
      desc: "Explore premium NMRDA and NIT approved layouts in Nagpur's fastest growing corridors. Trusted by 1000+ families."
    },
    search: {
      slug: "search",
      title: "Property for Sale in Nagpur | Verified Layouts | Ashray Group",
      desc: "Browse NMRDA plots, commercial land and investment layouts across Nagpur."
    },
    agents: {
      slug: "agents",
      title: "Nagpur Real Estate Experts | Ashray Group Sales Team",
      desc: "Connect with certified property advisors for trusted land investment in Nagpur."
    },
    contact: {
      slug: "contact",
      title: "Contact Ashray Group Nagpur | Book Site Visit",
      desc: "Speak with our property experts and schedule your personalized site visit today."
    },
    blog: {
      slug: "blog",
      title: "Insights & Updates | Ashray Group Blog",
      desc: "Read expert insights on Nagpur real estate, NMRDA plots, property investment tips, and Ashray Group updates."
    }
  };

  const data = pages[page];
  const canonicalUrl = `${BASE_URL}/${data.slug}`;

  return buildCompleteSeo({
    metaTitle: data.title,
    metaDescription: data.desc,
    canonicalUrl,
    focusKeywords: ["real estate nagpur", "nmrda plots", "land investment nagpur", "Ashray Group"],
    ogImage: `${BASE_URL}/og-default.jpg`,
  });
}

export function generateBlogMetadata(title: string, slug: string, description: string, seo?: SeoMetadata): SeoMetadata {
  const canonicalUrl = seo?.canonicalUrl || `${BASE_URL}/blog/${slug}`;

  return buildCompleteSeo({
    metaTitle: seo?.metaTitle || title,
    metaDescription: seo?.metaDescription || description,
    canonicalUrl,
    focusKeywords: seo?.focusKeywords?.length ? seo.focusKeywords : [title, "Nagpur real estate blog", "property investment tips", "Ashray Group blog"],
    ogTitle: seo?.ogTitle,
    ogDescription: seo?.ogDescription,
    ogImage: seo?.ogImage || `${BASE_URL}/og-default.jpg`,
    twitterCard: seo?.twitterCard,
    twitterTitle: seo?.twitterTitle,
    twitterDescription: seo?.twitterDescription,
    twitterImage: seo?.twitterImage || seo?.ogImage,
    structuredData: seo?.structuredData,
  });
}

export function metadataToSnapshot(
  meta: SeoMetadata,
  pageType: SEOPageType,
  title: string,
  id: string,
  metrics?: { impressions?: number; clicks?: number; sessions?: number }
): SEOPageSnapshot {
  return {
    id,
    pageType,
    url: meta.canonicalUrl,
    title,
    seoScore: undefined,
    health: undefined,
    keywords: meta.focusKeywords.map(k => ({ keyword: k })),
    impressions: metrics?.impressions,
    clicks: metrics?.clicks,
    sessions: metrics?.sessions,
    lastAnalyzed: new Date().toISOString()
  };
}
