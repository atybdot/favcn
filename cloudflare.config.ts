import { defineConfig, defineWorker } from "cf/config";

/**
 * Cloudflare Worker project configuration.
 *
 * This replaces `wrangler.jsonc`. The Vite plugin reads it during dev and
 * build, and `cf deploy` uploads the generated output.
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
      // Send document requests through the Worker so query-string variants can
      // be 301'd to the clean URL instead of being served the same static HTML.
      runWorkerFirst: ["/"],
    },
    domains: ["favcn.atyb.dev"],
  }),
});
