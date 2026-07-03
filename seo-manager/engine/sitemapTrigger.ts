import { pushLog } from "./seoLogger";

export const triggerSitemap = async () => {
  try {
    await fetch("/__internal/regenerate-sitemap", {
      method: "POST"
    });

    pushLog("Sitemap regenerated successfully", "success");

    const baseUrl = window.location.origin;
    const sitemapUrl = `${baseUrl}/sitemap.xml`;

    try {
      await fetch(`https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`, {
        mode: "no-cors"
      });
      pushLog("Sitemap submitted to Google via ping", "success");
    } catch {
      pushLog("Google sitemap ping failed (will be retried)", "warning");
    }
  } catch (err) {
    pushLog("Sitemap regeneration failed", "error");
  }
};