import babel from "@rolldown/plugin-babel";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { SITE_BASE_PATH, SITE_URL } from "./src/lib/site.ts";

export default defineConfig({
  base: `${SITE_BASE_PATH}/`,
  plugins: [
    cloudflare({
      viteEnvironment: { name: "ssr" },
    }),
    tailwindcss(),
    tanstackStart({
      router: {
        basepath: SITE_BASE_PATH,
      },
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        crawlLinks: false,
        failOnError: true,
        onSuccess: ({ page }) =>
          page.path.replace(/\/+$/, "").endsWith("/showcase")
            ? { sitemap: { exclude: true } }
            : undefined,
      },
      sitemap: {
        enabled: true,
        host: SITE_URL,
      },
    }),
    viteReact(),
    babel({
      presets: [reactCompilerPreset()],
    }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
  },
});
