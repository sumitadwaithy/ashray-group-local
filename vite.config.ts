import path from "path";
import { exec } from "child_process";
import { defineConfig, loadEnv, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");

  return {
    server: {
      port: 3001,
      host: "0.0.0.0",

      configureServer(server: ViteDevServer) {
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