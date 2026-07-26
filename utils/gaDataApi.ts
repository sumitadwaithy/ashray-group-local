import { getBackendUrl } from "./backendUrl";

export interface GaReport {
  sessions: number;
  users: number;
  pageviews: number;
}

export interface SearchConsoleReport {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
  queries: Array<{ query: string; clicks: number; impressions: number; ctr: number; position: number }>;
}

export interface SeoReport {
  generatedAt: string;
  ga: GaReport;
  searchConsole: SearchConsoleReport;
}

let cachedReport: SeoReport | null = null;
let cacheExpiresAt = 0;

/**
 * Reads aggregate data from the server. Google credentials never reach the browser.
 */
export async function fetchSeoReport(force = false): Promise<SeoReport> {
  if (!force && cachedReport && Date.now() < cacheExpiresAt) return cachedReport;

  const configuredBackend = getBackendUrl().replace(/\/$/, "");
  const baseUrl = configuredBackend || window.location.origin;
  const response = await fetch(`${baseUrl}/api/seo.php`, {
    credentials: "same-origin",
    headers: { Accept: "application/json" },
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.ok) {
    throw new Error(payload?.error || "Unable to load Google analytics data.");
  }

  cachedReport = payload.data as SeoReport;
  cacheExpiresAt = Date.now() + 5 * 60 * 1000;
  return cachedReport;
}
