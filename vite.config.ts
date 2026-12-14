import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Where your Express backend runs in development
  const backend = env.VITE_PROXY_TARGET || "http://localhost:5000";

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { "@": path.resolve(import.meta.dirname, "src") },
    },
    server: {
      // The browser talks to the Vite origin; /api is forwarded to the backend.
      // This keeps the httpOnly cookie same-origin, so no CORS/cookie headaches in dev.
      proxy: {
        "/api": { target: backend, changeOrigin: true },
      },
    },
  };
});
