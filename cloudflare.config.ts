import { defineWorker } from "@cloudflare/vite-plugin/experimental-config";

/**
 * Cloudflare Worker project configuration.
 *
 * This replaces `wrangler.jsonc`. The Vite plugin reads it during dev and
 * build, and `wrangler deploy` uses the generated output in `dist/`.
 *
 * Run it on Node. Bun cannot load this file.
 */
export default defineWorker({
  name: "favcn",
  entrypoint: "@tanstack/react-start/server-entry",
  compatibilityDate: "2026-06-06",
  compatibilityFlags: ["nodejs_compat"],
  observability: {
    enabled: true,
  },
  assets: {
    // Prerendered pages are plain assets, so the asset layer answers them
    // before the Worker runs and every `?ref=...` variant would get the same
    // bytes. Route document paths through the Worker so request middleware can
    // 301 the variants back to the clean URL instead. Add each new page here;
    // the canonical for that page is its path with no trailing slash.
    htmlHandling: "drop-trailing-slash",
    runWorkerFirst: ["/", "/showcase"],
  },
  domains: ["favcn.atyb.dev"],
});
