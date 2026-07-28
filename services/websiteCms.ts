import { BlogPost, Property } from "../types";
import { BrandingData, ContactData, SeoSettings } from "../BrandingContext";
import type { LighthouseAuditResult } from "../types";

export interface AdminData {
  profile: Record<string, any> | null;
  username: string;
  password: string;
}

export interface WebsiteSettingsPayload {
  branding: BrandingData;
  contact: ContactData;
  seo: SeoSettings;
  admin?: AdminData;
  backendUrl?: string;
  updatedAt?: string;
}

const CMS_API = "/api/cms.php";
type CmsResource = "settings" | "blogs" | "properties" | "lighthouse" | "leads" | "agents" | "seo-validations";

export interface SeoValidationsData {
  validations: Record<string, any>;
  reports: Record<string, any>;
}

async function requestJson<T>(resource: CmsResource, init?: RequestInit): Promise<T | null> {
  try {
    const response = await fetch(`${CMS_API}?resource=${resource}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers || {}),
      },
    });

    if (!response.ok) return null;
    const payload = await response.json();
    return payload?.data ?? null;
  } catch {
    if (init?.method && init.method !== "GET") return null;
  }

  try {
    const fallback = await fetch(`/cms/${resource}.json`, { cache: "no-store" });
    if (!fallback.ok) return null;
    return await fallback.json();
  } catch {
    return null;
  }
}

export async function fetchWebsiteSettings(): Promise<WebsiteSettingsPayload | null> {
  return requestJson<WebsiteSettingsPayload>("settings");
}

export async function saveWebsiteSettings(settings: WebsiteSettingsPayload): Promise<boolean> {
  const saved = await requestJson<WebsiteSettingsPayload>("settings", {
    method: "POST",
    body: JSON.stringify({ ...settings, updatedAt: new Date().toISOString() }),
  });
  return Boolean(saved);
}

export async function fetchWebsiteBlogs(): Promise<BlogPost[] | null> {
  const blogs = await requestJson<BlogPost[]>("blogs");
  return Array.isArray(blogs) ? blogs : null;
}

export async function saveWebsiteBlogs(blogs: BlogPost[]): Promise<boolean> {
  const saved = await requestJson<BlogPost[]>("blogs", {
    method: "POST",
    body: JSON.stringify(blogs),
  });
  return Array.isArray(saved);
}

export async function fetchWebsiteProperties(): Promise<Property[] | null> {
  const properties = await requestJson<Property[]>("properties");
  return Array.isArray(properties) ? properties : null;
}

export async function saveWebsiteProperties(properties: Property[]): Promise<boolean> {
  const saved = await requestJson<Property[]>("properties", {
    method: "POST",
    body: JSON.stringify(properties),
  });
  return Array.isArray(saved);
}

export interface LighthouseHistoryPayload {
  reports: LighthouseAuditResult[];
  updatedAt?: string;
}

export async function fetchLighthouseHistory(): Promise<LighthouseHistoryPayload | null> {
  const history = await requestJson<LighthouseHistoryPayload | LighthouseAuditResult[]>("lighthouse");
  if (Array.isArray(history)) return { reports: history };
  if (history && Array.isArray(history.reports)) return history;
  return null;
}

export async function saveLighthouseHistory(reports: LighthouseAuditResult[]): Promise<boolean> {
  const saved = await requestJson<LighthouseHistoryPayload>("lighthouse", {
    method: "POST",
    body: JSON.stringify({ reports, updatedAt: new Date().toISOString() }),
  });
  return Boolean(saved && Array.isArray(saved.reports));
}

export async function fetchWebsiteLeads<T = any>(): Promise<T[]> {
  const leads = await requestJson<T[]>("leads");
  return Array.isArray(leads) ? leads : [];
}

export async function saveWebsiteLeads<T = any>(leads: T[]): Promise<boolean> {
  const saved = await requestJson<T[]>("leads", {
    method: "POST",
    body: JSON.stringify(leads),
  });
  return Array.isArray(saved);
}

export async function fetchWebsiteAgents<T = any>(): Promise<T[]> {
  const agents = await requestJson<T[]>("agents");
  return Array.isArray(agents) ? agents : [];
}

export async function saveWebsiteAgents<T = any>(agents: T[]): Promise<boolean> {
  const saved = await requestJson<T[]>("agents", {
    method: "POST",
    body: JSON.stringify(agents),
  });
  return Array.isArray(saved);
}

export async function fetchSeoValidations(): Promise<SeoValidationsData | null> {
  return requestJson<SeoValidationsData>("seo-validations");
}

export async function saveSeoValidations(data: SeoValidationsData): Promise<boolean> {
  const saved = await requestJson<SeoValidationsData>("seo-validations", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return Boolean(saved);
}
