// @ts-check
import { defineConfig, envField } from "astro/config";
import { loadEnv } from "vite";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// `URL` (the public site address) comes from .env.local locally and from the
// Vercel project's environment variables in production.
const { URL } = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

export default defineConfig({
  site: URL || process.env.URL,
  // Every page is prerendered to static HTML; only Astro Actions (the booking
  // and contact forms) run on demand as Vercel functions.
  output: "static",
  // The Next.js site served its sitemap at /sitemap.xml; keep that URL working
  // (e.g. for Google Search Console) now that @astrojs/sitemap writes
  // sitemap-index.xml.
  redirects: {
    "/sitemap.xml": "/sitemap-index.xml",
  },
  adapter: vercel(),
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret" }),
      RESEND_FROM_EMAIL: envField.string({ context: "server", access: "secret" }),
      RESEND_TO_EMAIL_BOOKING: envField.string({ context: "server", access: "secret" }),
      RESEND_TO_EMAIL_EVENT: envField.string({ context: "server", access: "secret" }),
    },
  },
});
