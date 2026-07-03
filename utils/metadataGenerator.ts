import { SeoMetadata, SEOPageSnapshot, SEOPageType } from "../types";
import { slugify } from "./slugify";

const BASE_URL = "https://ashraygroup.in";

/* =========================================================
   PROPERTY METADATA GENERATOR
========================================================= */

export interface MetadataInput {
  title: string;
  locality: string;
  type: string;
  size: number;
  approval: string;
  id: string;
  price: number;
}

export function generateMetadata(input: MetadataInput): SeoMetadata {
  const { title, locality, type, size, approval, id, price } = input;

  const slug = slugify(`${title}-${locality}-${id}`);
  const canonicalUrl = `${BASE_URL}/property/${slug}`;

  const formattedPrice = price?.toLocaleString("en-IN") || "On Request";

  const metaTitle = `${title} | ${locality} | ₹${formattedPrice}`;

  const metaDescription = `Buy ${size} sqft ${type} in ${locality} approved by ${approval}. Best price ₹${formattedPrice}. Verified property by Ashray Group.`;

  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    description: metaDescription,
    brand: {
      "@type": "Brand",
      name: "Ashray Group"
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: price,
      availability: "https://schema.org/InStock",
      url: canonicalUrl
    }
  });

  return {
    slug,
    metaTitle,
    metaDescription,
    canonicalUrl,
    keywords: [
      `${type} in ${locality}`,
      `${approval} plots nagpur`,
      "Nagpur real estate",
      "Ashray Group property"
    ],
    ogImage: `${BASE_URL}/og-default.jpg`,
    schema,
    lastUpdated: new Date().toISOString()
  };
}

/* =========================================================
   GLOBAL PAGE SEO GENERATOR
========================================================= */

export function generateGlobalSeo(
  page: "home" | "search" | "agents" | "contact"
): SeoMetadata {

  const pages = {
    home: {
      slug: "",
      title: "Ashray Group | Premium NMRDA & NIT Sanctioned Plots in Nagpur",
      desc: "Explore premium NMRDA and NIT approved layouts in Nagpur’s fastest growing corridors. Trusted by 1000+ families."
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
    }
  };

  const data = pages[page];
  const canonicalUrl = `${BASE_URL}/${data.slug}`;

  return {
    slug: data.slug,
    metaTitle: data.title,
    metaDescription: data.desc,
    canonicalUrl,
    keywords: [
      "real estate nagpur",
      "nmrda plots",
      "land investment nagpur",
      "Ashray Group"
    ],
    ogImage: `${BASE_URL}/og-default.jpg`,
    schema: "",
    lastUpdated: new Date().toISOString()
  };
}

/* =========================================================
   BLOG SEO GENERATOR
========================================================= */

export function generateBlogMetadata(
  title: string,
  slug: string,
  description: string
): SeoMetadata {

  const canonicalUrl = `${BASE_URL}/blog/${slug}`;

  return {
    slug,
    metaTitle: title,
    metaDescription: description,
    canonicalUrl,
    keywords: [
      title,
      "Nagpur real estate blog",
      "property investment tips",
      "Ashray Group blog"
    ],
    ogImage: `${BASE_URL}/og-default.jpg`,
    schema: "",
    lastUpdated: new Date().toISOString()
  };
}

/* =========================================================
   SEO SNAPSHOT BRIDGE (ENGINE CONNECTION)
========================================================= */

export function metadataToSnapshot(
  meta: SeoMetadata,
  pageType: SEOPageType,
  title: string,
  id: string,
  metrics?: {
    impressions?: number;
    clicks?: number;
    sessions?: number;
  }
): SEOPageSnapshot {
  return {
    id,
    pageType,
    url: meta.canonicalUrl,
    title,

    seoScore: undefined,
    health: undefined,

    keywords: (meta.keywords || []).map(k => ({ keyword: k })),

    impressions: metrics?.impressions,
    clicks: metrics?.clicks,
    sessions: metrics?.sessions,

    lastAnalyzed: meta.lastUpdated
  };
}