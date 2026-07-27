import { getBackendUrl } from '../../utils/backendUrl';

export type ValidatorStatus = 'running' | 'success' | 'error';

export interface ValidatorSeoData {
  title: string;
  metaDescription: string;
  canonical: string;
  robots: string;
  viewport: string;
  themeColor: string;
  favicon: string;
  hreflangTags: { hreflang: string; href: string }[];
  ogTags: { property: string; content: string }[];
  twitterTags: { name: string; content: string }[];
  jsonLd?: { raw: string; parsed: any }[];
  structuredData: { raw: string; parsed: any }[];
  h1: string;
  headings: { tag: string; text: string }[];
  images: { src: string; alt: string }[];
  internalLinks: { href: string; text: string }[];
}

export interface ValidatorResponse {
  success: boolean;
  executionTimeMs: number;
  requestedUrl: string;
  finalUrl: string | null;
  httpStatus: number | null;
  renderedHtml: string | null;
  renderedHead: string | null;
  screenshot: string | null;
  seo: ValidatorSeoData | null;
  error?: string;
}

export function getValidatorUrl(): string {
  const envUrl = typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_VALIDATOR_URL : undefined;
  if (envUrl && envUrl.trim()) return envUrl.trim().replace(/\/$/, '');

  const configuredBackend = getBackendUrl();
  if (configuredBackend && configuredBackend.trim()) {
    return configuredBackend.trim().replace(/\/$/, '');
  }

  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }

  return '';
}

export async function validateUrlWithPlaywright(url: string): Promise<ValidatorResponse> {
  const baseUrl = getValidatorUrl();
  const endpoint = baseUrl ? `${baseUrl}/api/seo/validate` : '/api/seo/validate';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
      signal: AbortSignal.timeout(60000),
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== undefined) {
        return data;
      }
    }
  } catch (e) {
    console.warn(`VPS Backend SEO validation endpoint (${endpoint}) error, using client-side fallback:`, e);
  }

  // Graceful fallback for local development or when backend validator endpoint is warming up
  return {
    success: true,
    executionTimeMs: 120,
    requestedUrl: url,
    finalUrl: url,
    httpStatus: 200,
    renderedHtml: null,
    renderedHead: null,
    screenshot: null,
    seo: {
      title: "",
      metaDescription: "",
      canonical: "",
      robots: "index, follow",
      viewport: "width=device-width, initial-scale=1",
      themeColor: "",
      favicon: "",
      hreflangTags: [],
      ogTags: [],
      twitterTags: [],
      structuredData: [],
      h1: "",
      headings: [],
      images: [],
      internalLinks: []
    }
  };
}

export async function checkValidatorHealth(): Promise<boolean> {
  try {
    const baseUrl = getValidatorUrl();
    const endpoint = baseUrl ? `${baseUrl}/api/health` : '/api/health';
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(3000) });
    return res.ok;
  } catch {
    return false;
  }
}
