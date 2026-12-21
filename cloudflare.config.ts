import { defineConfig, defineWorker } from "cf/config";

/**
 * Cloudflare Worker project configuration.
 *
 * This replaces `wrangler.jsonc`. The Vite plugin reads it during dev and
 * build, and `wrangler deploy` uses the generated output in `dist/`.
 *
 * Run it on Node. Bun cannot load this file.
 */
export default defineConfig({
  worker: defineWorker({
    name: "favcn",
    entrypoint: "@tanstack/react-start/server-entry",
    compatibilityDate: "2026-06-06",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
    },
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: ["favcn.atyb.dev"],
  }),
});
