import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { defineConfig, loadEnv, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";

const CMS_DIR = path.resolve(__dirname, "public", "cms");

const ALLOWED_RESOURCES = ["settings", "blogs", "properties", "lighthouse", "leads", "agents", "seo-validations"];

const DEFAULTS: Record<string, any> = {
  blogs: [],
  properties: [],
  leads: [],
  agents: [],
  lighthouse: { reports: [], updatedAt: new Date().toISOString() },
  "seo-validations": { validations: {}, reports: {} },
  settings: {
    branding: { siteTitle: "Ashray Group", footerDescription: "", primaryLogoLight: "/logo.png", primaryLogoDark: "/logo.png", favicon: "/logo.png" },
    contact: { companyName: "", address: "", phone: "", whatsapp: "", email: "", facebook: "", instagram: "", linkedin: "", twitter: "" },
    seo: { googleAnalyticsId: "", googleAnalyticsPropertyId: "", googleSearchConsoleProperty: "" },
    admin: { profile: null, username: "admin", password: "ashray123" },
    backendUrl: "",
  },
};

function readBody(req: any): Promise<string> {
  return new Promise((resolve, reject) => {
    req.setEncoding("utf8");
    let body = "";
    req.on("data", (chunk: string) => { body += chunk; });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");

  return {
    server: {
      port: 3001,
      host: "0.0.0.0",

      configureServer(server: ViteDevServer) {
        server.middlewares.use("/api/cms.php", async (req: any, res: any) => {
          const queryIndex = req.url.indexOf("?");
          const queryString = queryIndex >= 0 ? req.url.slice(queryIndex) : "";
          const params = new URLSearchParams(queryString);
          const resource = params.get("resource");

          if (!resource || !ALLOWED_RESOURCES.includes(resource)) {
            res.statusCode = 404;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false, error: "Unknown CMS resource." }));
            return;
          }

          const filePath = path.join(CMS_DIR, `${resource}.json`);

          if (req.method === "GET") {
            if (!fs.existsSync(filePath)) {
              const data = DEFAULTS[resource];
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true, data }));
              return;
            }
            try {
              const raw = fs.readFileSync(filePath, "utf-8");
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true, data: JSON.parse(raw) }));
            } catch {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: false, error: "Failed to read CMS data." }));
            }
            return;
          }

          if (req.method === "POST") {
            try {
              const body = await readBody(req);
              const incoming = JSON.parse(body);

              if (["blogs", "properties", "leads", "agents"].includes(resource) && !Array.isArray(incoming)) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ ok: false, error: `${resource} payload must be an array.` }));
                return;
              }

              let toSave = incoming;

              if (resource === "settings") {
                let current: Record<string, any> = {};
                if (fs.existsSync(filePath)) {
                  try { current = JSON.parse(fs.readFileSync(filePath, "utf-8")); } catch {}
                }
                toSave = {
                  branding: { ...(current.branding || {}), ...(incoming.branding || {}) },
                  contact: { ...(current.contact || {}), ...(incoming.contact || {}) },
                  seo: { ...(current.seo || {}), ...(incoming.seo || {}) },
                  admin: { ...(current.admin || {}), ...(incoming.admin || {}) },
                  backendUrl: incoming.backendUrl ?? current.backendUrl ?? "",
                  updatedAt: incoming.updatedAt || new Date().toISOString(),
                };
              }

              if (!fs.existsSync(CMS_DIR)) {
                fs.mkdirSync(CMS_DIR, { recursive: true });
              }

              fs.writeFileSync(filePath, JSON.stringify(toSave, null, 2), "utf-8");
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true, data: toSave }));
            } catch (e) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: false, error: "Failed to save CMS data." }));
            }
            return;
          }

          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: false, error: "Method not allowed." }));
        });

        server.middlewares.use("/__internal/regenerate-sitemap", (req, res) => {
          if (req.method !== "POST") {
            res.statusCode = 405;
            res.end();
            return;
          }

          exec("node scripts/generate-sitemap.js", (err, stdout) => {
            if (err) {
              console.error(err);
              res.statusCode = 500;
              res.end("error");
              return;
            }

            console.log(stdout);
            res.end("ok");
          });
        });
      }
    },

    plugins: [react()],

    define: {
      "process.env.API_KEY": JSON.stringify(env.GEMINI_API_KEY),
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY),
    },

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },

    build: {
      chunkSizeWarningLimit: 1200,

      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes("node_modules")) return;

            if (id.includes("recharts")) return "charts";
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("leaflet")) return "maps";
          }
        }
      }
    }
  };
});