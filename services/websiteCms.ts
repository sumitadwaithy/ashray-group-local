import { BlogPost } from "../types";
import { BrandingData, ContactData, SeoSettings } from "../BrandingContext";

export interface WebsiteSettingsPayload {
  branding: BrandingData;
  contact: ContactData;
  seo: SeoSettings;
  updatedAt?: string;
}

const CMS_API = "/api/cms.php";

async function requestJson<T>(resource: "settings" | "blogs", init?: RequestInit): Promise<T | null> {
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
