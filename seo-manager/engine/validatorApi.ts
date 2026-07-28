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

const DISCOVERY_CACHE_KEY = 'backend_discovery';
const DISCOVERY_CACHE_TTL = 5 * 60 * 1000;
const MISSING_VALIDATOR_URL_ERROR =
  'SEO validation needs a FastAPI VPS endpoint. Set the REST API Endpoint in Settings -> Cloud Relay & VPS Sync, then retry.';
const VALIDATOR_TIMEOUT_MS = 5 * 60 * 1000;

let cachedValidatorUrl: string | null = null;
let cachedValidatorUrlExpiresAt = 0;

export function getValidatorUrl(): string {
  const envUrl = typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_VALIDATOR_URL : undefined;
  if (envUrl && envUrl.trim()) return envUrl.trim().replace(/\/$/, '');

  const configuredBackend = getBackendUrl();
  if (configuredBackend && configuredBackend.trim()) {
    return configuredBackend.trim().replace(/\/$/, '');
  }

  return '';
}

function readCachedBackendUrl(): string {
  if (typeof localStorage === 'undefined') return '';

  try {
    const cached = JSON.parse(localStorage.getItem(DISCOVERY_CACHE_KEY) || 'null');
    if (cached?.url && cached.expiresAt > Date.now()) {
      return String(cached.url).replace(/\/$/, '');
    }
  } catch {}

  return '';
}

async function hasFastApiHealth(baseUrl: string): Promise<boolean> {
  if (!baseUrl) return false;

  try {
    const res = await fetch(`${baseUrl}/api/health`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return false;

    const contentType = res.headers.get('content-type') || '';
    if (contentType && !contentType.includes('application/json')) return false;

    const text = await res.text();
    if (!text || text.trim().startsWith('<')) return false;

    const data = JSON.parse(text);
    return data?.status === 'ok' || data?.service === 'ashray-backend' || data?.database;
  } catch {
    return false;
  }
}

async function resolveValidatorUrl(): Promise<string> {
  const now = Date.now();
  if (cachedValidatorUrl && cachedValidatorUrlExpiresAt > now) return cachedValidatorUrl;

  const configured = getValidatorUrl();
  const cached = readCachedBackendUrl();
  const candidates = [
    configured,
    cached,
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://localhost:8000'
      : '',
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://127.0.0.1:8000'
      : '',
  ]
    .filter(Boolean)
    .map(url => String(url).replace(/\/$/, ''));

  for (const candidate of Array.from(new Set(candidates))) {
    if (await hasFastApiHealth(candidate)) {
      cachedValidatorUrl = candidate;
      cachedValidatorUrlExpiresAt = now + DISCOVERY_CACHE_TTL;
      return candidate;
    }
  }

  return configured || cached || '';
}

export async function validateUrlWithPlaywright(url: string): Promise<ValidatorResponse> {
  const baseUrl = await resolveValidatorUrl();

  if (!baseUrl) {
    return {
      success: false,
      executionTimeMs: 0,
      requestedUrl: url,
      finalUrl: null,
      httpStatus: null,
      renderedHtml: null,
      renderedHead: null,
      screenshot: null,
      seo: null,
      error: MISSING_VALIDATOR_URL_ERROR,
    };
  }

  const endpoint = `${baseUrl}/api/seo/validate`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
      signal: AbortSignal.timeout(VALIDATOR_TIMEOUT_MS),
    });

    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    if (!res.ok) {
      throw new Error(`Validator endpoint returned HTTP ${res.status}`);
    }

    if (contentType && !contentType.includes('application/json')) {
      throw new Error(`Validator endpoint returned ${contentType || 'non-JSON'} instead of JSON`);
    }

    if (!text || text.trim().startsWith('<')) {
      throw new Error('Validator endpoint returned HTML instead of FastAPI JSON');
    }

    const data = JSON.parse(text);
    if (data && data.success !== undefined) {
      return data;
    }
    throw new Error('Validator endpoint returned an invalid response shape');
  } catch (e: any) {
    console.warn(`FastAPI SEO validation endpoint (${endpoint}) error:`, e);
    const message = e instanceof Error ? e.message : String(e);
    return {
      success: false,
      executionTimeMs: 0,
      requestedUrl: url,
      finalUrl: null,
      httpStatus: null,
      renderedHtml: null,
      renderedHead: null,
      screenshot: null,
      seo: null,
      error: message,
    };
  }
}

export async function checkValidatorHealth(): Promise<boolean> {
  const baseUrl = await resolveValidatorUrl();
  return hasFastApiHealth(baseUrl);
}
