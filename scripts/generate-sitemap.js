import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

/*
  BASE URL RESOLUTION
  Priority:
  1. DEV override
  2. PROD domain
  3. fallback localhost:3000
*/
const BASE =
  process.env.VITE_DEV_SERVER_URL ||
  process.env.SITE_URL ||
  "http://localhost:3000";

/*
  STATIC ROUTES
*/
const staticPages = [
  { loc: "/", changefreq: "daily", priority: "1.0" },
  { loc: "/search", changefreq: "daily", priority: "0.8" },
  { loc: "/contact", changefreq: "monthly", priority: "0.6" }
];

/*
  CMS JSON SNAPSHOT
  (Production-grade architecture)
*/
const readJSON = (p) => {
  try {
    const full = path.resolve(p);
    if (!fs.existsSync(full)) return [];
    return JSON.parse(fs.readFileSync(full, "utf-8"));
  } catch {
    return [];
  }
};

const properties = readJSON("public/cms/properties.json");
const blogs = readJSON("public/cms/blogs.json");

/*
  DYNAMIC URLS
*/
const propertyUrls = properties.map(p => ({
  loc: `/property/${p?.seo?.slug || p?.slug || p?.id}`,
  changefreq: "weekly",
  priority: "0.7"
}));

const blogUrls = blogs.map(b => ({
  loc: `/blog/${b?.seo?.slug || b?.slug || b?.id}`,
  changefreq: "weekly",
  priority: "0.7"
}));

const allUrls = [
  ...staticPages,
  ...propertyUrls,
  ...blogUrls
];

/*
  XML BUILD
*/
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `
  <url>
    <loc>${BASE}${u.loc}</loc>
    ${u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : ""}
    ${u.priority ? `<priority>${u.priority}</priority>` : ""}
  </url>`).join("")}
</urlset>`;

/*
  WRITE
*/
const filePath = path.resolve("public", "sitemap.xml");
fs.writeFileSync(filePath, xml);

console.log("✅ Sitemap generated → public/sitemap.xml");
console.log("BASE:", BASE);