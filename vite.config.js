import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Runtime dependencies are pre-bundled at startup for the browser and the SSR
// environment, so a dependency first imported mid-session never makes Vite
// re-bundle (which could load a second React on the server). Not listed: React
// itself and the TanStack Start/Router framework, which its plugin bundles.
const NOT_PREBUNDLED = new Set([
  "react",
  "react-dom",
  "@tanstack/react-start",
  "@tanstack/react-router",
  "@tanstack/react-router-ssr-query",
  "tailwindcss-animate",
]);

const { dependencies } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const PREBUNDLE = Object.keys(dependencies).filter((name) => !NOT_PREBUNDLED.has(name));

// Public address of the site (canonical, hreflang, Open Graph, sitemap, robots).
// 1. VITE_SITE_URL when set (the final domain, once confirmed);
// 2. otherwise, on Vercel, the project's production URL (provisional);
// 3. otherwise http://localhost:3000 for local work.
const SITE_URL = (
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");

// Security headers, compatible with what the pages load: Google Fonts, the
// Google Maps embed on the contact pages and TanStack's inline hydration data.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://assets.calendly.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://assets.calendly.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://assets.calendly.com https://*.calendly.com",
  "frame-src https://www.google.com https://maps.google.com https://calendly.com",
  "connect-src 'self' https://calendly.com https://*.calendly.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const SECURITY_HEADERS = {
  "content-security-policy": CONTENT_SECURITY_POLICY,
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "strict-transport-security": "max-age=63072000",
};

export default defineConfig({
  // "@/..." points to src/ (same mapping as jsconfig.json).
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  define: {
    "import.meta.env.VITE_SITE_URL": JSON.stringify(SITE_URL),
  },
  optimizeDeps: { include: PREBUNDLE },
  environments: {
    ssr: {
      optimizeDeps: { include: PREBUNDLE },
    },
  },
  plugins: [
    tanstackStart({ srcDirectory: "src" }),
    // Nitro builds the server: on Vercel it detects the platform and applies its
    // `vercel` preset (Vercel Functions + static assets); locally it builds a
    // Node server in .output/ (npm start). Set NITRO_PRESET=vercel to build the
    // exact Vercel output locally (.vercel/output).
    nitro({
      routeRules: {
        "/**": { headers: SECURITY_HEADERS },
        // Availability answers are per request and must never be cached.
        "/_serverFn/**": { headers: { ...SECURITY_HEADERS, "cache-control": "no-store" } },
        "/images/**": { headers: { ...SECURITY_HEADERS, "cache-control": "public, max-age=604800" } },
      },
    }),
    react(),
  ],
});
